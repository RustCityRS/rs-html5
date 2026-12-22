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
export function Js5NetQueue() {
    const urgent = new ArrayQueue(false);
    const prefetch = new ArrayQueue(false);
    const urgentSent = new IndexedList();
    const prefetchSent = new IndexedList();

    let socket: ClientSocket | null = null;
    let lastRead: number;
    let errors = 0;
    const outbound = new Packet(6);
    const header = new Packet(BLOCK_HEADER_SIZE);
    const containerHeader = new Packet(CONTAINER_HEADER_SIZE);
    let current: Js5NetQueueRequest | undefined;
    let currentQueue: IndexedList | undefined;
    let blockPosition = 0;

    function requeue(sent: IndexedList, waiting: ArrayQueue): void {
        for (let request = sent.getFirst(); request !== undefined; request = sent.getNext()) {
            sent.remove();
            request.reset();
            waiting.member2698(request);
        }
    }

    function setSocket(stream: ClientSocket, loggedIn: boolean): void {
        socket = stream;
        lastRead = Date.now();
        outbound.setPos(0);
        outbound.p1(Message.INIT);
        outbound.p3(3);
        stream.write(outbound.getData());
        // Only overwrite the first byte of the second control message.
        outbound.setPos(0);
        outbound.p1(loggedIn ? Message.INIT_LOGGED_IN : Message.INIT_LOGGED_OUT);
        stream.write(outbound.getData());
        stream.flush();

        header.setPos(0);
        current = undefined;
        currentQueue = undefined;
        requeue(urgentSent, urgent);
        requeue(prefetchSent, prefetch);
    }

    function requestGroup(
        archiveId: number,
        groupId: number,
        footerLength: number,
        isUrgent: boolean,
        callback: Js5GroupCallback,
        options?: Js5GroupOptions,
        priority?: number
    ): boolean {
        if (isUrgent ? isUrgentQueueFull() : isPrefetchQueueFull()) return false;
        const request = new Js5NetQueueRequest({ archiveId, groupId, footerLength, isUrgent, callback, options, priority });
        (isUrgent ? urgent : prefetch).member2698(request);
        return true;
    }

    function getUrgentSize(): number {
        return urgent.getLength() + urgentSent.getSize();
    }
    function getPrefetchSize(): number {
        return prefetch.getLength() + prefetchSent.getSize();
    }
    function isUrgentQueueFull(): boolean {
        return getUrgentSize() >= MAX_URGENT_SIZE;
    }
    function isPrefetchQueueFull(): boolean {
        return getPrefetchSize() >= MAX_PREFETCH_SIZE;
    }

    function close(): void {
        errors++;
        socket?.close();
        socket = null;
    }

    function resetErrors(): void {
        errors = 0;
    }
    function clearSocket(): void {
        socket = null;
    }

    function sendRequests(stream: ClientSocket, waiting: ArrayQueue, sent: IndexedList, messageType: number): void {
        let request: Js5NetQueueRequest | undefined;
        while ((request = waiting.member2699()) != null) {
            outbound.setPos(0);
            outbound.p1((messageType & 0xf) | ((request.priority & 0xf) << 4));
            outbound.p1(request.archiveId);
            outbound.p4(request.groupId);
            stream.write(outbound.getData());
            sent.member2038(request);
        }
    }

    function readBlockHeader(stream: ClientSocket, available: number): void {
        stream.read(header, Math.min(BLOCK_HEADER_SIZE - header.getPos(), available));
        if (header.getPos() < BLOCK_HEADER_SIZE) return;

        header.setPos(0);
        const archiveId = header.g1();
        const descriptor = header.g4();
        const groupId = descriptor & 0x7fffffff;
        const sent = (descriptor & PREFETCH_FLAG) !== 0 ? prefetchSent : urgentSent;
        for (let request = sent.getFirst(); request !== undefined; request = sent.getNext()) {
            if (request.archiveId === archiveId && request.groupId === groupId) {
                current = request;
                currentQueue = sent;
                break;
            }
        }
        if (!current) throw new Error('867 ' + archiveId + '867 ' + groupId);
        blockPosition = BLOCK_HEADER_SIZE;
        header.setPos(0);
        containerHeader.setPos(0);
    }

    function readContainerHeader(stream: ClientSocket, request: Js5NetQueueRequest, available: number): void {
        stream.read(containerHeader, Math.min(CONTAINER_HEADER_SIZE - containerHeader.getPos(), available));
        if (containerHeader.getPos() < CONTAINER_HEADER_SIZE) return;

        containerHeader.setPos(0);
        const compression = containerHeader.g1();
        const size = containerHeader.g4s();
        // Compressed groups carry a further four-byte uncompressed length.
        const headerSize = compression === Js5Compression.COMPRESSION_NONE ? CONTAINER_HEADER_SIZE : CONTAINER_HEADER_SIZE + 4;
        request.allocate(size + headerSize + request.footerLength);
        request.packet!.p1(compression);
        request.packet!.p4(size);
        blockPosition += CONTAINER_HEADER_SIZE;
    }

    function readBlock(stream: ClientSocket, available: number): void {
        if (!current) return readBlockHeader(stream, available);
        const packet = current.packet;
        if (packet === null) return readContainerHeader(stream, current, available);

        const end = packet.getSize() - current.footerLength;
        const length = Math.min(BLOCK_SIZE - blockPosition, end - packet.getPos(), available);
        stream.read(packet, length);
        blockPosition += length;
        if (packet.getPos() === end) {
            currentQueue!.remove();
            current.complete();
        } else if (blockPosition === BLOCK_SIZE) {
            // Leave the partial packet on the sent list for the next block.
            blockPosition = 0;
        } else {
            return;
        }
        current = undefined;
        currentQueue = undefined;
    }

    function service(): boolean {
        if (lastRead < Date.now() - IDLE_TIMEOUT) {
            socket?.close();
            socket = null;
        }
        if (!socket) return getUrgentSize() === 0 && getPrefetchSize() === 0;

        sendRequests(socket, urgent, urgentSent, Message.REQUEST_GROUP_URGENT);
        sendRequests(socket, prefetch, prefetchSent, Message.REQUEST_GROUP_PREFETCH);
        socket.flush();
        try {
            for (let i = 0; i < MAX_READS; i++) {
                const available = socket.available();
                if (available <= 0) break;
                lastRead = Date.now();
                readBlock(socket, available);
            }
        } catch {
            socket?.close();
            socket = null;
            current = undefined;
            currentQueue = undefined;
            header.setPos(0);
            containerHeader.setPos(0);
        }
        return true;
    }

    return {
        setSocket,
        requestGroup,
        isUrgentQueueFull,
        isPrefetchQueueFull,
        getUrgentSize,
        getPrefetchSize,
        close,
        resetErrors,
        clearSocket,
        service
    };
}
