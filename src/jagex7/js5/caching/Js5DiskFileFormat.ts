// 858 bootstrap.bpk (module 307)
import { Packet } from '../../bytepacking/Packet';

const a = 1;
const h: { id: number | undefined; crc: number | undefined; version: number | undefined; bytes: number | undefined } = {
    id: undefined,
    crc: undefined,
    version: undefined,
    bytes: undefined
};
const n = 1;
const j = 0;
const b = 0;
const o = b + 4;
const m = o + 4;
const c = m + 4;
const e = c + 4;
const k = e + 4;
const d = k;
const g = 2;

export class Js5DiskFileFormat {
    private readonly packet: Packet;
    private readonly version: number;

    private size: number;
    private tail: number;
    private cursor = d;

    constructor(buffer: ArrayBuffer | undefined, capacity?: number) {
        if (buffer === undefined) {
            if (capacity === undefined) {
                throw new Error('1804 ');
            }
            this.packet = new Packet((capacity + g) * k);
            this.packet.p1(a);
            this.packet.p4(0);
            this.writeInt(d, c, d);
            this.writeInt(d, e, d);
            this.tail = d;
        } else if (capacity === undefined) {
            this.packet = new Packet(undefined, buffer);
        } else {
            if (capacity < buffer.byteLength / k - g) {
                throw new Error('1805 ');
            }
            this.packet = new Packet((capacity + g) * k);
            this.packet.pArrayBuffer(buffer, 0, buffer.byteLength);
        }
        this.packet.setPos(0);
        this.version = this.packet.g1();
        if (this.version > a) {
            throw new Error('1806 ' + this.version);
        }
        if (this.packet.getSize() % k !== 0) {
            throw new Error('1807 ');
        }
        this.size = this.packet.g4();
        this.tail = this.readInt(d, c);
        this.packet.g4();
    }

    member3712(M: number) {
        const L = (M + g) * k;
        if (L > this.packet.getSize() || L < 0) {
            throw new Error('1808 ' + M);
        }
        const K = this.readInt(L, c);
        const J = this.packet.g4();
        if (K === j || J === j) {
            return undefined;
        }
        const I = this.readRecord(L);
        this.touch(L);
        return I;
    }

    member3713(O: number, P: number, J: number, I: number) {
        const M = (O + g) * k;
        if (M > this.packet.getSize() || M < 0) {
            throw new Error('1809 ' + O);
        }
        this.writeInt(M, b, P);
        this.packet.p4(J);
        const N = this.packet.g4();
        this.packet.setPos(this.packet.getPos() - 4);
        this.packet.p4(I);
        const L = this.packet.g4();
        const K = this.packet.g4();
        if (L !== j && K !== j) {
            this.setSize(this.size + (I - N));
        } else {
            this.setSize(this.size + I);
        }
        this.touch(M);
    }

    member3714(N: number) {
        const M = (N + g) * k;
        if (M > this.packet.getSize() || M < 0) {
            throw new Error('1810 ' + N);
        }
        const L = this.readInt(M, c);
        const K = this.packet.g4();
        if (L === j || K === j) {
            return;
        }
        const I = this.readInt(M, m);
        const J = this.size - I;
        if (J < 0) {
            throw new Error('1811 ' + I + '1811 ' + this.size + '1811 ' + J + '1811 ' + N);
        }
        this.setSize(J);
        this.unlink(M);
    }

    serialize() {
        return this.packet.getData();
    }

    getGroupCount() {
        return this.packet.getSize() / k - g;
    }

    getSize() {
        return this.size;
    }

    getFirst() {
        if (this.readInt(d, e) === d) {
            return undefined;
        } else {
            const I = this.readInt(d, e);
            this.cursor = this.readInt(I, e);
            return this.readRecord(I);
        }
    }

    getNext() {
        if (this.cursor === d) {
            return undefined;
        } else {
            const I = this.cursor;
            this.cursor = this.readInt(this.cursor, e);
            return this.readRecord(I);
        }
    }

    private writeInt(I: number, K: number, J: number) {
        if (I === d) {
            if (K === c) {
                this.tail = J;
            } else if (K === e) {
            } else {
                throw new Error('1799 ');
            }
        }
        this.packet.setPos(I + K);
        this.packet.p4(J);
    }

    private readSigned(I: number, J: number) {
        if (I === d && J !== e && J !== c) {
            throw new Error('1800 ');
        }
        this.packet.setPos(I + J);
        return this.packet.g4s();
    }

    private readInt(I: number, J: number) {
        if (I === d && J !== e && J !== c) {
            throw new Error('1801 ');
        }
        this.packet.setPos(I + J);
        return this.packet.g4();
    }

    private unlink(K: number) {
        if (K === d) {
            throw new Error('1802 ');
        }
        const J = this.readInt(K, c);
        const I = this.packet.g4();
        if (J === j || I === j) {
            return;
        }
        this.writeInt(K, c, j);
        this.packet.p4(j);
        this.writeInt(J, e, I);
        this.writeInt(I, c, J);
    }

    private insertAfter(K: number, J: number) {
        const I = this.readInt(J, e);
        this.writeInt(K, c, J);
        this.packet.p4(I);
        this.writeInt(I, c, K);
        this.writeInt(J, e, K);
    }

    private setSize(I: number) {
        if (I < 0 || I > 4294967295) {
            throw new Error('1803 ');
        }
        this.size = I;
        this.packet.setPos(n);
        this.packet.p4(this.size);
    }

    private touch(I: number) {
        this.unlink(I);
        this.insertAfter(I, this.tail);
    }

    private readRecord(I: number) {
        h.id = I / k - g;
        h.crc = this.readSigned(I, b);
        h.version = this.packet.g4s();
        h.bytes = this.packet.g4();
        return h;
    }
}
