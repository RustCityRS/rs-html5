// 858 h.gdd, bootstrap.xw (module 215)
import { Packet } from '../../bytepacking/Packet';
import { SocketReadBuffer } from './SocketReadBuffer';
import { SocketWriteBuffer } from './SocketWriteBuffer';

export interface ClientSocketOptions {
    url: string;
    protocol?: string;
    inBufferSize: number;
    outBufferSize: number;
    bufferWrites?: boolean;
}

export interface SocketStats {
    available: number;
    writesFromServer: number;
    readsFromClient: number;
    writesFromClient: number;
    sendTime: number;
    averageSendTime: number;
    bufferedAmount: number;
    totalBytesRead: number;
    totalBytesWritten: number;
}

// The client uses its own status codes for both JS5 and game traffic.
const CONNECTING = 1;
const OPEN = 2;
const CLOSED = 3;
type SocketStatus = typeof CONNECTING | typeof OPEN | typeof CLOSED;

export class ClientSocket {
    readonly CONNECTING = CONNECTING;
    readonly OPEN = OPEN;
    readonly CLOSED = CLOSED;

    private status: SocketStatus = CONNECTING;
    private input: SocketReadBuffer | undefined = new SocketReadBuffer();
    private output: SocketWriteBuffer | undefined;
    private socket: WebSocket | undefined;

    private readonly bufferWrites: boolean;

    private writesFromServer = 0;
    private readsFromClient = 0;
    private writesFromClient = 0;
    private totalBytesRead = 0;
    private totalBytesWritten = 0;
    private sendTime = 0;

    constructor({ url, protocol, outBufferSize, bufferWrites = true }: ClientSocketOptions) {
        this.bufferWrites = bufferWrites;
        this.output = new SocketWriteBuffer({ size: outBufferSize });
        const socket = (this.socket = new WebSocket(url, protocol));
        socket.binaryType = 'arraybuffer';
        socket.onopen = () => {
            this.status = OPEN;
            this.input!.reset();
            this.output!.reset();
        };
        socket.onmessage = ({ data }: MessageEvent<ArrayBuffer>) => {
            if (!this.input) {
                return;
            }
            this.input.append(data);
            this.writesFromServer++;
            this.totalBytesRead += data.byteLength;
        };
        socket.onerror = socket.onclose = () => this.close();
    }

    getStatus(): SocketStatus {
        return this.status;
    }

    close(): void {
        // Unread bytes remain available after the server closes the stream.
        if (this.input && this.input.available() === 0) {
            this.input.reset();
            this.input = undefined;
        }
        this.output?.reset();
        this.output = undefined;
        this.socket?.close();
        this.detach();
    }

    detach(): void {
        this.socket = undefined;
        this.status = CLOSED;
    }

    available(): number {
        return this.input ? this.input.available() : -1;
    }

    read(destination: Packet, length: number): number {
        if (!this.input) {
            return -1;
        }
        this.readsFromClient++;
        const count = Math.min(this.input.available(), length);
        this.input.getData(destination, count);
        if (this.status === CLOSED && this.input.available() === 0) {
            this.input.reset();
            this.input = undefined;
        }
        return count;
    }

    write(data: ArrayBuffer): void {
        if (this.status === CLOSED) {
            return;
        }
        if (this.bufferWrites) {
            this.output!.append(data, data.byteLength);
        } else {
            this.socket!.send(data);
        }
    }

    writeBytes(data: ArrayBuffer, length: number): void {
        if (this.status === CLOSED) {
            return;
        }
        if (!this.bufferWrites) {
            throw new Error('1779 ');
        }
        this.output!.append(data, length);
    }

    flush(): void {
        if (this.status === CLOSED) {
            return;
        }
        const length = this.output!.available();
        if (length === 0) {
            return;
        }

        const frame = new Packet(length);
        this.output!.getData(frame, length);
        const start = Date.now();
        this.socket!.send(frame.getData());
        this.sendTime += Date.now() - start;
        this.writesFromClient++;
        this.totalBytesWritten += length;
    }

    getStats(): SocketStats {
        return {
            available: this.available(),
            writesFromServer: this.writesFromServer,
            readsFromClient: this.readsFromClient,
            writesFromClient: this.writesFromClient,
            sendTime: this.sendTime,
            averageSendTime: this.sendTime / this.writesFromClient,
            bufferedAmount: this.socket === undefined ? 0 : this.socket.bufferedAmount,
            totalBytesRead: this.totalBytesRead,
            totalBytesWritten: this.totalBytesWritten
        };
    }
}
