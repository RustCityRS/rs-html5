// 858 h.ghv, bootstrap.byn (module 213)
import { Packet } from '../../bytepacking/Packet';

/** Ring buffer for combining outgoing packets into a single WebSocket send. */
export class SocketWriteBuffer {
    private readonly size: number;
    private readonly buffer: Packet;

    private readPosition = 0;
    private writePosition = 0;
    private remainingBytes = 0;

    constructor({ size }: { size: number }) {
        this.size = size;
        this.buffer = new Packet(size);
    }

    available(): number {
        return this.remainingBytes;
    }

    append(source: ArrayBuffer, length: number): void {
        if (length > this.size) {
            throw new Error('1787 ' + length);
        }
        if (length > this.size - this.remainingBytes) {
            throw new Error('1788 ');
        }

        if (this.writePosition >= this.readPosition && this.writePosition + length > this.size) {
            const tail = this.size - this.writePosition;
            this.buffer.pArrayBuffer(source, 0, tail);
            this.buffer.setPos(0);
            this.buffer.pArrayBuffer(source, tail, length - tail);
            this.writePosition = length - tail;
        } else {
            this.buffer.pArrayBuffer(source, 0, length);
            this.writePosition += length;
        }
        this.remainingBytes += length;
    }

    getData(destination: Packet, length: number): void {
        if (length > this.remainingBytes) {
            throw new Error('1789 ');
        }

        const source = this.buffer.getData();
        if (this.readPosition > this.writePosition && this.readPosition + length > this.size) {
            const tail = this.size - this.readPosition;
            destination.pArrayBuffer(source, this.readPosition, tail);
            destination.pArrayBuffer(source, 0, length - tail);
            this.readPosition = length - tail;
        } else {
            destination.pArrayBuffer(source, this.readPosition, length);
            this.readPosition += length;
        }
        this.remainingBytes -= length;
    }

    reset(): void {
        this.readPosition = this.writePosition = this.remainingBytes = 0;
        this.buffer.setPos(0);
    }
}
