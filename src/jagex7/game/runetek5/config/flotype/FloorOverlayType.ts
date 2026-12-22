// 858 bootstrap.ev (module 747)
import { ColourUtils } from '../../../../math/colour/ColourUtils';
const a = 74;
export const FloorOverlayType = function (i) {
    const r = {} as {
        getRGBA: () => number;
        getMaterialID: () => number;
        getMaterialScale: () => number;
        getColour: () => number;
        getPriority: () => number;
        getSmoothEdges: () => boolean;
        serialize: typeof h;
        decode: typeof n;
    };
    let u;
    let b = -1;
    if (i.myID !== undefined && i.myList !== undefined) {
        b = i.myID;
        u = i.myList;
    } else {
        throw new Error('1102 ');
    }
    let q = 0;
    r.getRGBA = function () {
        return q;
    };
    let y = -1;
    r.getMaterialID = function () {
        return y;
    };
    let x = 1;
    r.getMaterialScale = function () {
        return x;
    };
    let c = 0;
    r.getColour = function () {
        return c;
    };
    let priority = 8;
    r.getPriority = function () {
        return priority;
    };
    let smoothedges = false;
    r.getSmoothEdges = function () {
        return smoothedges;
    };
    let hardshadows = true;
    let e = 0;
    let g = 64;
    let j = 255;
    let z = 63;
    let d = 0;
    let k = 64;
    const h = function () {
        return {
            myID: b,
            rgba: q,
            member1671: c,
            textureID: y,
            textureScale: x,
            priority,
            smoothEdges: smoothedges,
            hardShadows$0: hardshadows
        };
    };
    r.serialize = h;
    const n = function (packet) {
        while (true) {
            const A = packet.g1();
            if (A === undefined) {
                throw new Error('1103 ');
                break;
            }
            if (A === 0) {
                break;
            }
            m(packet, A);
        }
    };
    r.decode = n;
    var m = function (packet, C) {
        if (C === 1) {
            const B = packet.g3();
            if (B === 16711935) {
                q = 0;
            } else {
                q = o(B);
            }
        } else if (C === 2) {
            y = packet.g1();
        } else if (C === 3) {
            y = packet.g2();
            if (y === 65535) {
                y = -1;
            }
        } else if (C === 5) {
        } else if (C === 7) {
            const A = packet.g3();
            if (A === 16711935) {
                c = 0;
            } else {
                c = o(A);
            }
        } else if (C === 8) {
        } else if (C === 9) {
            x = packet.g2() / 128;
        } else if (C === 10) {
            hardshadows = false;
        } else if (C === 11) {
            priority = packet.g1();
        } else if (C === 12) {
            smoothedges = true;
        } else if (C === 13) {
            e = packet.g3();
        } else if (C === 14) {
            g = packet.g1() * 4;
        } else if (C === 16) {
            j = packet.g1();
        } else if (C === 20) {
            z = packet.g2();
        } else if (C === 21) {
            d = packet.g1();
        } else if (C === 22) {
            k = packet.g2();
        }
    };
    var o = function (B) {
        let A = ColourUtils.member1443(B);
        A = (((A & 127) * a) / 127) | (A & ~127);
        return (ColourUtils.member1441(A) << 8) | 255;
    };
    i = undefined;
    return r;
};
