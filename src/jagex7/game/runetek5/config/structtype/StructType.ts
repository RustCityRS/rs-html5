// 858 bootstrap.bpj (module 778)
export function StructType(j) {
    const e = {} as { decode: typeof b; getParam: typeof h; member2915: typeof i };
    let c;
    let g = -1;
    if (j.myID !== undefined && j.myList !== undefined) {
        g = j.myID;
        c = j.myList;
    } else {
        throw new Error('1086 ');
    }
    let d = null;
    const b = function (packet) {
        while (true) {
            const k = packet.g1();
            if (k === undefined) {
                throw new Error('1087 ');
                break;
            }
            if (k === 0) {
                break;
            }
            a(packet, k);
        }
    };
    e.decode = b;
    var a = function (packet, m) {
        if (m === 249) {
            const n = packet.g1();
            if (d === null) {
                d = {};
            }
            for (let o = 0; o < n; o++) {
                const k = packet.g1() === 1;
                const q = packet.g3();
                if (k) {
                    d[q] = packet.gjstr();
                } else {
                    d[q] = packet.g4s();
                }
            }
        }
    };
    const h = function (n, m) {
        if (d === null) {
            return m;
        }
        const k = d[n];
        if (k === undefined) {
            return m;
        } else {
            return k;
        }
    };
    e.getParam = h;
    const i = function (n, m) {
        if (d === null) {
            return m;
        }
        const k = d[n];
        if (k === undefined) {
            return m;
        } else {
            return k;
        }
    };
    e.member2915 = i;
    j = undefined;
    return e;
}
