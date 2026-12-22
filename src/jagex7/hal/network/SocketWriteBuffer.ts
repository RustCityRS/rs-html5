// 858 h.ghv, bootstrap.byn (module 213)
import { Packet } from '../../bytepacking/Packet';

export interface SocketWriteBuffer {
    available(): number;
    append(source: ArrayBuffer, length: number): void;
    getData(destination: Packet, length: number): void;
    reset(): void;
}

/** Ring buffer for combining outgoing packets into a single WebSocket send. */
export function SocketWriteBuffer({ size }: { size: number }): SocketWriteBuffer {
    if (size === undefined) throw new Error('1786 ');

    const buffer = new Packet(size);
    let readPosition = 0;
    let writePosition = 0;
    let available = 0;

    function append(source: ArrayBuffer, length: number): void {
        if (length > size) throw new Error('1787 ' + length);
        if (length > size - available) throw new Error('1788 ');

        if (writePosition >= readPosition && writePosition + length > size) {
            const tail = size - writePosition;
            buffer.pArrayBuffer(source, 0, tail);
            buffer.setPos(0);
            buffer.pArrayBuffer(source, tail, length - tail);
            writePosition = length - tail;
        } else {
            buffer.pArrayBuffer(source, 0, length);
            writePosition += length;
        }
        available += length;
    }

    function getData(destination: Packet, length: number): void {
        if (length > available) throw new Error('1789 ');

        const source = buffer.getData();
        if (readPosition > writePosition && readPosition + length > size) {
            const tail = size - readPosition;
            destination.pArrayBuffer(source, readPosition, tail);
            destination.pArrayBuffer(source, 0, length - tail);
            readPosition = length - tail;
        } else {
            destination.pArrayBuffer(source, readPosition, length);
            readPosition += length;
        }
        available -= length;
    }

    function reset(): void {
        readPosition = writePosition = available = 0;
        buffer.setPos(0);
    }

    return { available: () => available, append, getData, reset };
}
