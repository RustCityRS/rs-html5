// 858 f.edg, g.ffk, bootstrap.brs (module 69)
export class ArrayBufferRecycler {
    static init(s, t) {
        q = s;
        m = new Array(q.length);
        for (let r = 0; r < q.length; r++) {
            m[r] = {
                cache: new Array(t[r]),
                available: 0
            };
        }
    }
    static member488(u) {
        if (q === undefined) {
            return new ArrayBuffer(u);
        }
        for (let r = 0; r < q.length; r++) {
            if (q[r] >= u) {
                const t = m[r];
                if (t.available > 0) {
                    const s = t.cache[--t.available];
                    delete t.cache[t.available];
                    return s;
                } else {
                    return new ArrayBuffer(q[r]);
                }
            }
        }
        throw new Error('1021 ' + u);
    }
    static member489(t) {
        if (q === undefined) {
            return;
        }
        for (let r = 0; r < q.length; r++) {
            if (t.byteLength === q[r]) {
                const s = m[r];
                if (s.available < s.cache.length) {
                    s.cache[s.available++] = t;
                }
                return;
            }
        }
        throw new Error('1022 ' + t.byteLength);
    }
}
var m;
var q;
const c = ArrayBufferRecycler.init;
const g = ArrayBufferRecycler.member488;
const e = ArrayBufferRecycler.member489;
let a = null;
let d = null;
const b = 1000;
const h = 1001;
const k = function (r) {
    d = r;
};
const j = function (r) {
    if (a === null) {
        a = new Array(1);
        a[0] = r;
    } else {
        a[a.length] = r;
    }
};
const n = function (y) {
    const z = y.data.messageType;
    if (z === b) {
    } else if (z === h) {
        const x = y.data.suppliedBuffers;
        for (let r = 0; r < x.length; r++) {
            const v = x[r].size;
            for (let u = 0; u < q.length; u++) {
                if (v === q[u]) {
                    const t = m[u];
                    for (let s = 0; s < x[r].buffers.length; s++) {
                        t.cache[t.available++] = x[r].buffers[s];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('1023 ' + z);
    }
};
const o = function () {};
