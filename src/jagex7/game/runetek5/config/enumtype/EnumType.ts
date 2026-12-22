// 858 bootstrap.cau (module 769)
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';
export function EnumType(g) {
    const t = {} as {
        getInputType: () => any;
        getLegacyInputType: () => any;
        getOutputType: () => any;
        getLegacyOutputType: () => any;
        getOutputCount: typeof j;
        decode: typeof o;
        member9335: typeof i;
        member9333: typeof h;
        member9336: typeof e;
        member9338: typeof b;
    };
    let x;
    let a = -1;
    if (g.myID !== undefined && g.myList !== undefined) {
        a = g.myID;
        x = g.myList;
    } else {
        throw new Error('1790 ');
    }
    let byID;
    t.getInputType = function () {
        return byID;
    };
    let m;
    t.getLegacyInputType = function () {
        return m;
    };
    let d;
    t.getOutputType = function () {
        return d;
    };
    let v;
    t.getLegacyOutputType = function () {
        return v;
    };
    let z = 0;
    let y = 'null';
    let u = null;
    let A = null;
    let c = 0;
    t.getOutputCount = function () {
        return c;
    };
    let r = null;
    const o = function (packet) {
        while (true) {
            const B = packet.g1();
            if (B === undefined) {
                throw new Error('1791 ');
                break;
            }
            if (B === 0) {
                break;
            }
            n(packet, B);
        }
    };
    t.decode = o;
    var n = function (packet, D) {
        if (D === 1) {
            m = CP1252.decodeChar(packet.g1());
        } else if (D === 2) {
            v = CP1252.decodeChar(packet.g1());
        } else if (D === 3) {
            y = packet.gjstr();
        } else if (D === 4) {
            z = packet.g4s();
        } else if (D === 5 || D === 6) {
            c = packet.g2();
            u = {};
            for (var G = 0; G < c; G++) {
                var F = packet.g4s();
                var E;
                if (D === 5) {
                    E = packet.gjstr();
                } else {
                    E = packet.g4s();
                }
                u[F] = E;
            }
        } else if (D === 7 || D === 8) {
            const B = packet.g2();
            c = packet.g2();
            A = new Array(B);
            for (var G = 0; G < c; G++) {
                var F = packet.g2();
                if (D === 7) {
                    A[F] = packet.gjstr();
                } else {
                    A[F] = packet.g4s();
                }
            }
        } else if (D === 101) {
            var C = packet.gSmart1or2();
            byID = ScriptVarType.getByID(C);
            if (byID !== null) {
                m = byID.legacyChar.charCodeAt(0);
            } else {
                console.log('Null input type: ' + C);
            }
        } else if (D === 102) {
            var C = packet.gSmart1or2();
            d = ScriptVarType.getByID(C);
            if (d !== null) {
                v = d.legacyChar.charCodeAt(0);
            } else {
                console.log('Null output type: ' + C);
            }
        }
    };
    const i = function (C) {
        const B = k(C);
        if (B === undefined) {
            return z;
        } else {
            return B;
        }
    };
    t.member9335 = i;
    const h = function (C) {
        const B = k(C);
        if (B === undefined) {
            return y;
        } else {
            return B;
        }
    };
    t.member9333 = h;
    var k = function (B) {
        if (A !== null) {
            if (B < 0 || B >= A.length) {
                return undefined;
            } else {
                return A[B];
            }
        } else if (u !== null) {
            return u[B];
        } else {
            return undefined;
        }
    };
    const e = function (B) {
        if (c === 0) {
            return false;
        }
        if (r === null) {
            s();
        }
        return r[B] !== undefined;
    };
    t.member9336 = e;
    const b = function (B) {
        if (c === 0) {
            return undefined;
        }
        if (r === null) {
            s();
        }
        return r[B];
    };
    t.member9338 = b;
    const j = function () {
        return c;
    };
    t.getOutputCount = j;
    var s = function () {
        r = {};
        if (A !== null) {
            for (let E = 0; E < A.length; E++) {
                if (A[E] === undefined) {
                    continue;
                }
                var C = A[E];
                var D = r[C];
                if (D === undefined) {
                    D = new Array(0);
                    r[C] = D;
                }
                D[D.length] = E;
            }
        } else if (u !== null) {
            for (let B in u) {
                var C = u[B];
                var D = r[C];
                if (D === undefined) {
                    D = new Array(0);
                    r[C] = D;
                }
                D[D.length] = B;
            }
        } else {
            throw new Error('1792 ');
        }
    };
    g = undefined;
    return t;
}
