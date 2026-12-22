// 858 d.ccj, f.efh, g.elo, h.gpr, bootstrap.bqk (module 1)
export class BufferHeap {
    declare static FLOAT32_MIN: any;
    declare static FLOAT32_MAX: any;
    declare static INT32_MAX: any;
    declare static INT32_MIN: number;
    declare static UINT32_MAX: any;
    declare static UINT32_MIN: number;
    static readonly BOOLEAN_FALSE = 0;
    declare static BOOLEAN_TRUE: number;
    declare static member10: any;
    declare static member12: any;
    declare static member13: any;
    declare static buffer: ArrayBuffer;
    declare static floats: Float32Array;
    declare static ints: Int32Array;
    declare static uints: Uint32Array;
    static init(v) {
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
    static allocate(x) {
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
    static destruct(t) {
        t.poolSize = false;
    }
    static member34(x, u?: any) {
        let v = 0;
        if (u !== undefined) {
            v += 4;
            v += u.member35 * 8;
        }
        let z = v;
        for (let t in x) {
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
    static member37(v, y) {
        for (let u in v) {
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
    static member39(u) {
        let x = 0;
        for (let t in u) {
            const v = u[t];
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
    static member43(u, y) {
        let x = u;
        for (var v in y) {
            var z = y[v];
            if (z.member36 !== undefined) {
                z.wordOffset = x / 4;
                x += z.member36 * 4;
            }
        }
        const A = b(x);
        j[A.wordOffset] = y.member35;
        let t = 0;
        for (var v in y) {
            var z = y[v];
            if (z.member36 !== undefined) {
                j[A.wordOffset + 1 + t * 2] = z.wordOffset;
                j[A.wordOffset + 1 + t * 2 + 1] = z.member36;
                t++;
            }
        }
        return A;
    }
    static member44(v, y) {
        for (let u in v) {
            const x = v[u];
            if (x.member36 !== undefined) {
                for (let t = 0; t < x.member36; t++) {
                    x.buffer[y.wordOffset + x.wordOffset + t] = x.member38;
                }
            }
        }
    }
}
const s = false;
var n = (BufferHeap.member10 = {
    member11: Float32Array
});
var h = (BufferHeap.member12 = {
    member11: Int32Array
});
var g = (BufferHeap.member13 = {
    member11: Uint32Array
});
BufferHeap.FLOAT32_MIN = -3.4 * Math.pow(10, 38);
BufferHeap.FLOAT32_MAX = 3.4 * Math.pow(10, 38);
BufferHeap.INT32_MAX = 2147483648 - 1;
BufferHeap.INT32_MIN = -2147483648;
BufferHeap.UINT32_MAX = 4294967296 - 1;
BufferHeap.UINT32_MIN = 0;
BufferHeap.BOOLEAN_TRUE = 1;
var a = 16777216;
var i = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, a]);
var c = 524288;
var q;
var r = (BufferHeap.buffer = undefined);
var k = 0;
var o = (BufferHeap.floats = undefined);
var m = (BufferHeap.ints = undefined);
var j = (BufferHeap.uints = undefined);
var e = new Array(i.length);
var b = BufferHeap.allocate;
