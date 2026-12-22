// 858 h.gue, bootstrap.bmh (module 214)
import type { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';

export interface SocketReadBuffer {
    available(): number;
    append(frame: ArrayBuffer): void;
    getData(destination: Packet, length: number): void;
    reset(): void;
}

/** A JS5 read can span multiple WebSocket frames or consume part of one. */
export function SocketReadBuffer(): SocketReadBuffer {
    let frames = new ArrayQueue(false);
    let offset = 0;
    let available = 0;

    function append(frame: ArrayBuffer): void {
        frames.member2698(frame);
        available += frame.byteLength;
    }

    function getData(destination: Packet, length: number): void {
        if (length > available) throw new Error('886 ');

        let remaining = length;
        while (remaining > 0) {
            const frame: ArrayBuffer = frames.member2700();
            const count = Math.min(frame.byteLength - offset, remaining);
            destination.pArrayBuffer(frame, offset, count);
            remaining -= count;
            offset += count;
            if (offset === frame.byteLength) {
                frames.member2699();
                offset = 0;
            }
        }
        available -= length;
    }

    function reset(): void {
        frames = new ArrayQueue(false);
        offset = 0;
        available = 0;
    }

    return { available: () => available, append, getData, reset };
}
