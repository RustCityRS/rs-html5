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

export interface ClientSocket {
    readonly CONNECTING: typeof CONNECTING;
    readonly OPEN: typeof OPEN;
    readonly CLOSED: typeof CLOSED;
    getStatus(): SocketStatus;
    available(): number;
    read(destination: Packet, length: number): number;
    write(data: ArrayBuffer): void;
    writeBytes(data: ArrayBuffer, length: number): void;
    flush(): void;
    close(): void;
    detach(): void;
    getStats(): SocketStats;
}

export function ClientSocket({ url, protocol, outBufferSize, bufferWrites = true }: ClientSocketOptions): ClientSocket {
    let status: SocketStatus = CONNECTING;
    let input: SocketReadBuffer | undefined = SocketReadBuffer();
    let output: SocketWriteBuffer | undefined = SocketWriteBuffer({ size: outBufferSize });
    let writesFromServer = 0;
    let readsFromClient = 0;
    let writesFromClient = 0;
    let totalBytesRead = 0;
    let totalBytesWritten = 0;
    let sendTime = 0;

    let socket: WebSocket | undefined = new WebSocket(url, protocol);
    socket.binaryType = 'arraybuffer';
    socket.onopen = () => {
        status = OPEN;
        input!.reset();
        output!.reset();
    };
    socket.onmessage = ({ data }: MessageEvent<ArrayBuffer>) => {
        if (!input) return;
        input.append(data);
        writesFromServer++;
        totalBytesRead += data.byteLength;
    };
    socket.onerror = close;
    socket.onclose = close;

    function close(): void {
        // Unread bytes remain available after the server closes the stream.
        if (input && input.available() === 0) {
            input.reset();
            input = undefined;
        }
        output?.reset();
        output = undefined;
        socket?.close();
        detach();
    }

    function detach(): void {
        socket = undefined;
        status = CLOSED;
    }

    function available(): number {
        return input ? input.available() : -1;
    }

    function read(destination: Packet, length: number): number {
        if (!input) return -1;
        readsFromClient++;
        const count = Math.min(input.available(), length);
        input.getData(destination, count);
        if (status === CLOSED && input.available() === 0) {
            input.reset();
            input = undefined;
        }
        return count;
    }

    function write(data: ArrayBuffer): void {
        if (status === CLOSED) return;
        if (bufferWrites) output!.append(data, data.byteLength);
        else socket!.send(data);
    }

    function writeBytes(data: ArrayBuffer, length: number): void {
        if (status === CLOSED) return;
        if (!bufferWrites) throw new Error('1779 ');
        output!.append(data, length);
    }

    function flush(): void {
        if (status === CLOSED) return;
        const length = output!.available();
        if (length === 0) return;

        const frame = new Packet(length);
        output!.getData(frame, length);
        const start = Date.now();
        socket!.send(frame.getData());
        sendTime += Date.now() - start;
        writesFromClient++;
        totalBytesWritten += length;
    }

    function getStats(): SocketStats {
        return {
            available: available(),
            writesFromServer,
            readsFromClient,
            writesFromClient,
            sendTime,
            averageSendTime: sendTime / writesFromClient,
            bufferedAmount: socket === undefined ? 0 : socket.bufferedAmount,
            totalBytesRead,
            totalBytesWritten
        };
    }

    return {
        CONNECTING,
        OPEN,
        CLOSED,
        getStatus: () => status,
        available,
        read,
        write,
        writeBytes,
        close,
        detach,
        flush,
        getStats
    };
}
