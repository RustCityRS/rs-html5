// 858 bootstrap.bww (module 768)
import { HitmarkConstants } from './HitmarkConstants';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
export function HitmarkType(q) {
    const A = {} as {
        member10311: () => boolean;
        member7507: (N?: any) => void;
        getDamageFont: () => number;
        getRGB: () => any;
        getStickTime$0: () => any;
        getScrollToOffsetX: () => number;
        getScrollToOffsetY: () => number;
        getFadeOut: () => number;
        getReplaceMode: () => any;
        getDamageOffsetY: () => number;
        getGraphicOffsetX: () => number;
        getGraphicOffsetY: () => number;
        decode: (O?: any) => void;
        member3608: (P?: any) => string;
        member10317: (O?: any) => any;
        member10318: (O?: any) => any;
        member10319: (O?: any) => any;
        member10320: (O?: any) => any;
        isMultiMark: () => boolean;
        getMultiMark: () => any;
    };
    let G;
    let b;
    if (q.myID !== undefined && q.myList !== undefined) {
        b = q.myID;
        G = q.myList;
    } else {
        throw new Error('1008 ');
    }
    let o = false;
    A.member10311 = function () {
        return o;
    };
    A.member7507 = function (N) {
        o = N;
    };
    let I = -1;
    A.getDamageFont = function () {
        return I;
    };
    let v = HitmarkConstants.member7588;
    A.getRGB = function () {
        return v;
    };
    let c = HitmarkConstants.member7589;
    A.getStickTime$0 = function () {
        return c;
    };
    let C = -1;
    let y = -1;
    let E = -1;
    let K = -1;
    let n = 0;
    A.getScrollToOffsetX = function () {
        return n;
    };
    let m = 0;
    A.getScrollToOffsetY = function () {
        return m;
    };
    let e = -1;
    A.getFadeOut = function () {
        return e;
    };
    let u = '';
    let s = HitmarkConstants.member7585;
    A.getReplaceMode = function () {
        return s;
    };
    let h = 0;
    A.getDamageOffsetY = function () {
        return h;
    };
    let B = 0;
    let z = 0;
    A.getGraphicOffsetX = function () {
        return B;
    };
    A.getGraphicOffsetY = function () {
        return z;
    };
    let k = null;
    let j = -1;
    let g = -1;
    let r = 1;
    let D = 1;
    A.decode = function (packet) {
        while (true) {
            const N = packet.g1();
            if (N === undefined) {
                throw new Error('1009 ');
                break;
            }
            if (N === 0) {
                break;
            }
            t(packet, N);
        }
    };
    const x = A.decode;
    var t = function (packet, N) {
        if (N === 1) {
            I = packet.gSmart2or4null();
        } else if (N === 2) {
            v = packet.g3();
            o = true;
        } else if (N === 3) {
            C = packet.gSmart2or4null();
        } else if (N === 4) {
            E = packet.gSmart2or4null();
        } else if (N === 5) {
            y = packet.gSmart2or4null();
        } else if (N === 6) {
            K = packet.gSmart2or4null();
        } else if (N === 7) {
            n = packet.g2s();
        } else if (N === 8) {
            u = packet.gjstr(true);
        } else if (N === 9) {
            c = packet.g2();
        } else if (N === 10) {
            m = packet.g2s();
        } else if (N === 11) {
            e = 0;
        } else if (N === 12) {
            s = packet.g1();
        } else if (N === 13) {
            h = packet.g2s();
        } else if (N === 14) {
            e = packet.g2();
        } else if (N === 16) {
            B = packet.g2s();
            z = packet.g2s();
        } else if (N === 17 || N === 18) {
            g = packet.g2();
            if (g === 65535) {
                g = -1;
            }
            j = packet.g2();
            if (j === 65535) {
                j = -1;
            }
            let O = -1;
            if (N === 18) {
                O = packet.g2();
                if (O === 65535) {
                    O = -1;
                }
            }
            const Q = packet.g1();
            k = new Array(Q + 2);
            for (let P = 0; P <= Q; P++) {
                k[P] = packet.g2();
                if (k[P] === 65535) {
                    k[P] = -1;
                }
            }
            k[Q + 1] = O;
        } else if (N === 19) {
            r = packet.g2s();
        } else if (N === 20) {
            D = packet.g2s();
        }
    };
    A.member3608 = function (P) {
        let O = u;
        P = Math.floor((P * r) / D);
        while (true) {
            const N = O.indexOf('%1');
            if (N < 0) {
                break;
            }
            O = O.slice(0, N) + String(P) + O.slice(N + 2);
        }
        return O;
    };
    const d = A.member3608;
    A.member10317 = function (O) {
        if (C < 0) {
            return null;
        }
        var N = G.member8636(C);
        if (N === null) {
            i(O);
            var N = G.member8636(C);
        }
        return N;
    };
    const a = A.member10317;
    A.member10318 = function (O) {
        if (y < 0) {
            return null;
        }
        var N = G.member8636(y);
        if (N === null) {
            i(O);
            var N = G.member8636(y);
        }
        return N;
    };
    const M = A.member10318;
    A.member10319 = function (O) {
        if (E < 0) {
            return null;
        }
        var N = G.member8636(E);
        if (N === null) {
            i(O);
            var N = G.member8636(E);
        }
        return N;
    };
    const L = A.member10319;
    A.member10320 = function (O) {
        if (K < 0) {
            return null;
        }
        var N = G.member8636(K);
        if (N === null) {
            i(O);
            var N = G.member8636(K);
        }
        return N;
    };
    const J = A.member10320;
    A.isMultiMark = function () {
        return k !== null;
    };
    const H = A.isMultiMark;
    A.getMultiMark = function () {
        if (k === null || G.getVarValueProvider() === null) {
            return this;
        }
        let Q = -1;
        if (g !== -1) {
            const varBitType = G.getVarTypeProvider().getVarBitType(g);
            if (varBitType !== null && varBitType !== undefined) {
                Q = G.getVarValueProvider().getVarBitValue(varBitType);
            }
        } else if (j !== -1) {
            const varType = G.getVarTypeProvider().getVarType(VarDomainType.PLAYER, j);
            if (varType !== null && varType !== undefined) {
                Q = G.getVarValueProvider().getVarValue(varType);
            }
        }
        if (Q < 0 || Q >= k.length - 1) {
            const O = k[k.length - 1];
            if (O !== -1) {
                return G.list(O);
            } else {
                return undefined;
            }
        }
        if (k[Q] === -1) {
            return undefined;
        }
        return G.list(k[Q]);
    };
    const F = A.getMultiMark;
    var i = function (O) {
        const T = G.getResourceProvider();
        if (C >= 0 && G.member8636(C) === null) {
            const file = T.getFile(Js5Archive.JS5_SPRITES, C, 0, Js5FetchPriority.member840);
            if (file !== null) {
                const W = RAWDecoder.loadSpriteGroup(file);
                var V = W[0].getRGBA();
                var Y = new Texture2D(O, W[0].getWidth(), W[0].getHeight(), V, false);
                Y.uploadState();
                G.member8637(Y, C);
            }
        }
        if (y >= 0 && G.member8636(y) === null) {
            const P = T.getFile(Js5Archive.JS5_SPRITES, y, 0, Js5FetchPriority.member840);
            if (P !== null) {
                const X = RAWDecoder.loadSpriteGroup(P);
                var V = X[0].getRGBA();
                var Y = new Texture2D(O, X[0].getWidth(), X[0].getHeight(), V, false);
                Y.uploadState();
                G.member8637(Y, y);
            }
        }
        if (E >= 0 && G.member8636(E) === null) {
            const N = T.getFile(Js5Archive.JS5_SPRITES, E, 0, Js5FetchPriority.member840);
            if (N !== null) {
                const Q = RAWDecoder.loadSpriteGroup(N);
                var V = Q[0].getRGBA();
                var Y = new Texture2D(O, Q[0].getWidth(), Q[0].getHeight(), V, false);
                Y.uploadState();
                G.member8637(Y, E);
            }
        }
        if (K >= 0 && G.member8636(K) === null) {
            const R = T.getFile(Js5Archive.JS5_SPRITES, K, 0, Js5FetchPriority.member840);
            if (R !== null) {
                const S = RAWDecoder.loadSpriteGroup(R);
                var V = S[0].getRGBA();
                var Y = new Texture2D(O, S[0].getWidth(), S[0].getHeight(), V, false);
                Y.uploadState();
                G.member8637(Y, K);
            }
        }
    };
    q = undefined;
    return A;
}
