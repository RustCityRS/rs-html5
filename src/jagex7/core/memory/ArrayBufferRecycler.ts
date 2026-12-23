// 858 f.edg, g.ffk, bootstrap.brs (module 69)
export class ArrayBufferRecycler {
    static init(s: number[], t: number[]) {
        q = s;
        m = new Array(q.length);
        for (let r = 0; r < q.length; r++) {
            m[r] = {
                cache: new Array(t[r]),
                available: 0
            };
        }
    }

    static member488(u: number) {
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

    static member489(t: ArrayBuffer) {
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
let m: { cache: ArrayBuffer[]; available: number }[];
let q: number[] | undefined;
