// 858 d.ccj, f.efh, g.elo, h.gpr, bootstrap.bqk (module 1)
export interface HeapBlock {
    byteLength: number;
    wordOffset: number;
    poolSize: boolean;
}

interface BlockPool {
    blockSize: number;
    blocks: HeapBlock[];
    used: number;
}

export interface PackedField {
    type: typeof BufferHeap.member10 | typeof BufferHeap.member12 | typeof BufferHeap.member13;
    member38: number;
    member36?: number;
    buffer?: Float32Array | Uint32Array | Int32Array;
    wordOffset?: number;
    member40?: number;
    member41?: number;
    member42?: number;
}

type ArrayLayout = Record<string, PackedField | number> & { member35?: number };

export class BufferHeap {
    static FLOAT32_MIN = -3.4 * Math.pow(10, 38);
    static FLOAT32_MAX = 3.4 * Math.pow(10, 38);

    static readonly INT32_MAX: number = 2147483648 - 1;
    static readonly INT32_MIN: number = -2147483648;
    static readonly UINT32_MAX: number = 4294967296 - 1;
    static readonly UINT32_MIN: number = 0;

    static readonly BOOLEAN_FALSE = 0;

    static readonly BOOLEAN_TRUE: number = 1;

    static member10: { member11: typeof Float32Array };
    static member12: { member11: typeof Int32Array };
    static member13: { member11: typeof Uint32Array };
    static buffer: ArrayBuffer | undefined;
    static floats: Float32Array | undefined;
    static ints: Int32Array | undefined;
    static uints: Uint32Array | undefined;

    static init(v: number) {
        q = v;
        r = BufferHeap.buffer = new ArrayBuffer(q);
        o = BufferHeap.floats = new Float32Array(r);
        m = BufferHeap.ints = new Int32Array(r);
        j = BufferHeap.uints = new Uint32Array(r);
        for (let t = 0; t < i.length; t++) {
            let x = c / i[t];
            if (x < 1) {
                x = 1;
            }
            e[t] = {
                blockSize: i[t],
                blocks: new Array(x),
                used: 0
            };
        }
        const u = new Float32Array(2);
        u[0] = BufferHeap.FLOAT32_MIN;
        u[1] = BufferHeap.FLOAT32_MAX;
        BufferHeap.FLOAT32_MIN = u[0];
        BufferHeap.FLOAT32_MAX = u[1];
    }

    static allocate(x: number): HeapBlock {
        if (x > a) {
            throw new Error('924 ' + x);
        }
        if (x + k > q) {
            throw new Error('925 ');
        }
        let t = 0;
        let v = i[t];
        while (v < x) {
            v = i[++t];
        }
        const u = e[t];
        if (u.used === u.blocks.length) {
            let z = c / v;
            if (z < 1) {
                z = 1;
            }
            u.blocks = u.blocks.concat(new Array(z));
        }
        const y = (u.blocks[u.used++] = {
            byteLength: v,
            wordOffset: k / 4,
            poolSize: true
        });
        k += v;
        return y;
    }

    static destruct(t: HeapBlock) {
        t.poolSize = false;
    }

    static member34(x: Record<string, PackedField>, u?: ArrayLayout) {
        let v = 0;
        if (u !== undefined) {
            v += 4;
            v += u.member35 * 8;
        }
        let z = v;
        for (const t in x) {
            const y = x[t];
            y.wordOffset = z / 4;
            if (y.member36 === undefined) {
                z += 4;
            } else {
                z += y.member36 * 4;
            }
            if (y.type === n) {
                y.buffer = o;
            } else if (y.type === h) {
                y.buffer = m;
            } else if (y.type === g) {
                y.buffer = j;
            }
        }
        return z;
    }

    static member37(v: Record<string, PackedField>, y: HeapBlock) {
        for (const u in v) {
            const x = v[u];
            if (x.member36 === undefined) {
                x.buffer[y.wordOffset + x.wordOffset] = x.member38;
            } else {
                for (let t = 0; t < x.member36; t++) {
                    x.buffer[y.wordOffset + x.wordOffset + t] = x.member38;
                }
            }
        }
    }

    static member39(u: ArrayLayout) {
        let x = 0;
        for (const t in u) {
            const v = u[t];
            if (typeof v === 'number') {
                continue;
            }
            v.member40 = x++;
            v.member41 = 1 + 2 * v.member40;
            v.member42 = 1 + 2 * v.member40 + 1;
            if (v.type === n) {
                v.buffer = o;
            } else if (v.type === h) {
                v.buffer = m;
            } else if (v.type === g) {
                v.buffer = j;
            }
        }
        u.member35 = x;
    }

    static member43(u: number, y: ArrayLayout) {
        let x = u;
        for (const v in y) {
            const z = y[v];
            if (typeof z !== 'number' && z.member36 !== undefined) {
                z.wordOffset = x / 4;
                x += z.member36 * 4;
            }
        }
        const A = b(x);
        j[A.wordOffset] = y.member35;
        let t = 0;
        for (const v in y) {
            const z = y[v];
            if (typeof z !== 'number' && z.member36 !== undefined) {
                j[A.wordOffset + 1 + t * 2] = z.wordOffset;
                j[A.wordOffset + 1 + t * 2 + 1] = z.member36;
                t++;
            }
        }
        return A;
    }

    static member44(v: ArrayLayout, y: HeapBlock) {
        for (const u in v) {
            const x = v[u];
            if (typeof x !== 'number' && x.member36 !== undefined) {
                for (let t = 0; t < x.member36; t++) {
                    x.buffer[y.wordOffset + x.wordOffset + t] = x.member38;
                }
            }
        }
    }
}

const n = (BufferHeap.member10 = {
    member11: Float32Array
});
const h = (BufferHeap.member12 = {
    member11: Int32Array
});
const g = (BufferHeap.member13 = {
    member11: Uint32Array
});
const a = 16777216;
const i = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, a]);
const c = 524288;
let q: number;
let r: ArrayBuffer | undefined;
let k = 0;
let o: Float32Array | undefined;
let m: Int32Array | undefined;
let j: Uint32Array | undefined;
const e = new Array<BlockPool>(i.length);
const b = BufferHeap.allocate;
