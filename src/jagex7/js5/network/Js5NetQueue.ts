// 858 h.fyo, bootstrap.bfl (module 221)
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType as Message } from './Js5NetMessageType';
import { Js5NetQueueRequest, type Js5GroupCallback, type Js5GroupOptions } from './Js5NetQueueRequest';

const MAX_URGENT_SIZE = 100;
const MAX_PREFETCH_SIZE = 20;
const IDLE_TIMEOUT = 30_000;
const MAX_READS = 500;
const BLOCK_SIZE = 512;
const BLOCK_HEADER_SIZE = 5;
const CONTAINER_HEADER_SIZE = 5;
const PREFETCH_FLAG = 0x80000000;

/** Multiplexed JS5 requests. Each 512-byte block identifies its own group. */
export class Js5NetQueue {
    private readonly urgent = new ArrayQueue<Js5NetQueueRequest>(false);
    private readonly prefetch = new ArrayQueue<Js5NetQueueRequest>(false);
    private readonly urgentSent = new IndexedList<Js5NetQueueRequest>();
    private readonly prefetchSent = new IndexedList<Js5NetQueueRequest>();

    private socket: ClientSocket | null = null;
    private lastRead: number;
    private errors = 0;

    private readonly outbound = new Packet(6);
    private readonly header = new Packet(BLOCK_HEADER_SIZE);
    private readonly containerHeader = new Packet(CONTAINER_HEADER_SIZE);

    private current: Js5NetQueueRequest | undefined;
    private currentQueue: IndexedList<Js5NetQueueRequest> | undefined;
    private blockPosition = 0;

    private requeue(sent: IndexedList<Js5NetQueueRequest>, waiting: ArrayQueue<Js5NetQueueRequest>): void {
        for (let request = sent.getFirst(); request !== undefined; request = sent.getNext()) {
            sent.remove();
            request.reset();
            waiting.member2698(request);
        }
    }

    setSocket(stream: ClientSocket, loggedIn: boolean): void {
        this.socket = stream;
        this.lastRead = Date.now();
        this.outbound.setPos(0);
        this.outbound.p1(Message.INIT);
        this.outbound.p3(3);
        stream.write(this.outbound.getData());
        // Only overwrite the first byte of the second control message.
        this.outbound.setPos(0);
        this.outbound.p1(loggedIn ? Message.INIT_LOGGED_IN : Message.INIT_LOGGED_OUT);
        stream.write(this.outbound.getData());
        stream.flush();

        this.header.setPos(0);
        this.current = undefined;
        this.currentQueue = undefined;
        this.requeue(this.urgentSent, this.urgent);
        this.requeue(this.prefetchSent, this.prefetch);
    }

    requestGroup(
        archiveId: number,
        groupId: number,
        footerLength: number,
        isUrgent: boolean,
        callback: Js5GroupCallback,
        options?: Js5GroupOptions,
        priority?: number
    ): boolean {
        if (isUrgent ? this.isUrgentQueueFull() : this.isPrefetchQueueFull()) {
            return false;
        }
        const request = new Js5NetQueueRequest({ archiveId, groupId, footerLength, isUrgent, callback, options, priority });
        (isUrgent ? this.urgent : this.prefetch).member2698(request);
        return true;
    }

    getUrgentSize(): number {
        return this.urgent.getLength() + this.urgentSent.getSize();
    }

    getPrefetchSize(): number {
        return this.prefetch.getLength() + this.prefetchSent.getSize();
    }

    isUrgentQueueFull(): boolean {
        return this.getUrgentSize() >= MAX_URGENT_SIZE;
    }

    isPrefetchQueueFull(): boolean {
        return this.getPrefetchSize() >= MAX_PREFETCH_SIZE;
    }

    close(): void {
        this.errors++;
        this.socket?.close();
        this.socket = null;
    }

    resetErrors(): void {
        this.errors = 0;
    }

    clearSocket(): void {
        this.socket = null;
    }

    private sendRequests(
        stream: ClientSocket,
        waiting: ArrayQueue<Js5NetQueueRequest>,
        sent: IndexedList<Js5NetQueueRequest>,
        messageType: number
    ): void {
        let request: Js5NetQueueRequest | undefined;
        while ((request = waiting.member2699()) != null) {
            this.outbound.setPos(0);
            this.outbound.p1((messageType & 0xf) | ((request.priority & 0xf) << 4));
            this.outbound.p1(request.archiveId);
            this.outbound.p4(request.groupId);
            stream.write(this.outbound.getData());
            sent.member2038(request);
        }
    }

    private readBlockHeader(stream: ClientSocket, available: number): void {
        stream.read(this.header, Math.min(BLOCK_HEADER_SIZE - this.header.getPos(), available));
        if (this.header.getPos() < BLOCK_HEADER_SIZE) {
            return;
        }

        this.header.setPos(0);
        const archiveId = this.header.g1();
        const descriptor = this.header.g4();
        const groupId = descriptor & 0x7fffffff;
        const sent = (descriptor & PREFETCH_FLAG) !== 0 ? this.prefetchSent : this.urgentSent;
        for (let request = sent.getFirst(); request !== undefined; request = sent.getNext()) {
            if (request.archiveId === archiveId && request.groupId === groupId) {
                this.current = request;
                this.currentQueue = sent;
                break;
            }
        }
        if (!this.current) {
            throw new Error('867 ' + archiveId + '867 ' + groupId);
        }
        this.blockPosition = BLOCK_HEADER_SIZE;
        this.header.setPos(0);
        this.containerHeader.setPos(0);
    }

    private readContainerHeader(stream: ClientSocket, request: Js5NetQueueRequest, available: number): void {
        stream.read(this.containerHeader, Math.min(CONTAINER_HEADER_SIZE - this.containerHeader.getPos(), available));
        if (this.containerHeader.getPos() < CONTAINER_HEADER_SIZE) {
            return;
        }

        this.containerHeader.setPos(0);
        const compression = this.containerHeader.g1();
        const size = this.containerHeader.g4s();
        // Compressed groups carry a further four-byte uncompressed length.
        const headerSize = compression === Js5Compression.COMPRESSION_NONE ? CONTAINER_HEADER_SIZE : CONTAINER_HEADER_SIZE + 4;
        request.allocate(size + headerSize + request.footerLength);
        request.packet!.p1(compression);
        request.packet!.p4(size);
        this.blockPosition += CONTAINER_HEADER_SIZE;
    }

    private readBlock(stream: ClientSocket, available: number): void {
        if (!this.current) {
            return this.readBlockHeader(stream, available);
        }
        const packet = this.current.packet;
        if (packet === null) {
            return this.readContainerHeader(stream, this.current, available);
        }

        const end = packet.getSize() - this.current.footerLength;
        const length = Math.min(BLOCK_SIZE - this.blockPosition, end - packet.getPos(), available);
        stream.read(packet, length);
        this.blockPosition += length;
        if (packet.getPos() === end) {
            this.currentQueue!.remove();
            this.current.complete();
        } else if (this.blockPosition === BLOCK_SIZE) {
            // Leave the partial packet on the sent list for the next block.
            this.blockPosition = 0;
        } else {
            return;
        }
        this.current = undefined;
        this.currentQueue = undefined;
    }

    service(): boolean {
        if (this.lastRead < Date.now() - IDLE_TIMEOUT) {
            this.socket?.close();
            this.socket = null;
        }
        if (!this.socket) {
            return this.getUrgentSize() === 0 && this.getPrefetchSize() === 0;
        }

        this.sendRequests(this.socket, this.urgent, this.urgentSent, Message.REQUEST_GROUP_URGENT);
        this.sendRequests(this.socket, this.prefetch, this.prefetchSent, Message.REQUEST_GROUP_PREFETCH);
        this.socket.flush();
        try {
            for (let i = 0; i < MAX_READS; i++) {
                const available = this.socket.available();
                if (available <= 0) {
                    break;
                }
                this.lastRead = Date.now();
                this.readBlock(this.socket, available);
            }
        } catch {
            this.socket?.close();
            this.socket = null;
            this.current = undefined;
            this.currentQueue = undefined;
            this.header.setPos(0);
            this.containerHeader.setPos(0);
        }
        return true;
    }
}
