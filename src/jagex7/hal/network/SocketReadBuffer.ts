// 858 h.gue, bootstrap.bmh (module 214)
import type { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';

/** A JS5 read can span multiple WebSocket frames or consume part of one. */
export class SocketReadBuffer {
    private frames = new ArrayQueue<ArrayBuffer>(false);
    private offset = 0;
    private remainingBytes = 0;

    available(): number {
        return this.remainingBytes;
    }

    append(frame: ArrayBuffer): void {
        this.frames.member2698(frame);
        this.remainingBytes += frame.byteLength;
    }

    getData(destination: Packet, length: number): void {
        if (length > this.remainingBytes) {
            throw new Error('886 ');
        }

        let remaining = length;
        while (remaining > 0) {
            const frame: ArrayBuffer = this.frames.member2700();
            const count = Math.min(frame.byteLength - this.offset, remaining);
            destination.pArrayBuffer(frame, this.offset, count);
            remaining -= count;
            this.offset += count;
            if (this.offset === frame.byteLength) {
                this.frames.member2699();
                this.offset = 0;
            }
        }
        this.remainingBytes -= length;
    }

    reset(): void {
        this.frames = new ArrayQueue<ArrayBuffer>(false);
        this.offset = 0;
        this.remainingBytes = 0;
    }
}
