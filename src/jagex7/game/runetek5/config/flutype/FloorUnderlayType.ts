// 858 bootstrap.bsh (module 713)
export function FloorUnderlayType(m) {
    const g = {} as {
        getRGBA: () => number;
        getMaterialID: () => number;
        getMaterialScale: () => number;
        serialize: typeof i;
        decode: typeof b;
    };
    let d;
    let j = -1;
    if (m.myID !== undefined && m.myList !== undefined) {
        j = m.myID;
        d = m.myList;
    } else {
        throw new Error('1350 ');
    }
    let k = 0;
    g.getRGBA = function () {
        return k;
    };
    let h = -1;
    g.getMaterialID = function () {
        return h;
    };
    let e = 1;
    g.getMaterialScale = function () {
        return e;
    };
    let c = true;
    const i = function () {
        return {
            myID: j,
            rgba: k,
            textureID: h,
            textureScale: e,
            hardShadows$0: c
        };
    };
    g.serialize = i;
    const b = function (packet) {
        while (true) {
            const n = packet.g1();
            if (n === undefined) {
                throw new Error('1351 ');
                break;
            }
            if (n === 0) {
                break;
            }
            a(packet, n);
        }
    };
    g.decode = b;
    var a = function (packet, o) {
        if (o === 1) {
            const n = packet.g3();
            if (n === 16711935) {
                k = 0;
            } else {
                k = (n << 8) | 255;
            }
        } else if (o === 2) {
            h = packet.g2();
            if (h === 65535) {
                h = -1;
            }
        } else if (o === 3) {
            e = packet.g2() / 128;
        } else if (o === 4) {
            c = false;
        } else if (o === 5) {
        }
    };
    m = undefined;
    return g;
}
