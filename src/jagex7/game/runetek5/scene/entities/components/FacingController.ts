// 858 bootstrap.bol (module 472)
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { vec3 } from '../../../../../glMatrix/vec3';
import { FacingRotation } from './FacingRotation';
export function FacingController(o) {
    const r = {} as {
        member7615: (x?: any) => void;
        member7616: () => boolean;
        member7617: (x?: any) => void;
        member7618: (x?: any) => void;
        member7619: (y?: any, x?: any) => void;
        member7620: (x?: any) => void;
        member7621: (x?: any) => void;
        member7622: (z?: any, y?: any, x?: any, A?: any) => any;
        member7574: (x?: any) => any;
        member7575: () => any;
        member1999: () => any;
        member7577: () => any;
    };
    if (o === undefined) {
        throw new Error('900 ');
    }
    const t = o;
    let k = 0;
    r.member7615 = function (x) {
        k = AngleConversion.member4655(x);
    };
    let s = undefined;
    r.member7616 = function () {
        return s === FacingMode.member7539;
    };
    let v = undefined;
    let m = false;
    let c = null;
    let h = undefined;
    let i = false;
    const q = vec3.create();
    r.member7617 = function (x) {
        h = x;
        i = false;
    };
    r.member7618 = function (x) {
        h = x;
        i = true;
    };
    let e = undefined;
    r.member7619 = function (y, x) {
        e = [y, 0, x];
    };
    let b = undefined;
    r.member7620 = function (x) {
        b = x;
    };
    let j = undefined;
    r.member7621 = function (x) {
        j = x;
    };
    r.member7622 = function (z, y, x, A) {
        d(z, y, x, A);
        return g(y, x);
    };
    var d = function (B, z, y, C) {
        const A = b;
        b = undefined;
        if (h !== undefined) {
            var x;
            if (i) {
                x = t.npcList.getNPC(h);
            } else {
                x = t.playerList.getPlayer(h);
            }
            if (x === undefined) {
                h = undefined;
            } else {
                if (s !== FacingMode.member7539 || v !== h || m !== i) {
                    x.getPosition(q);
                    u(z, y, q);
                    s = FacingMode.member7539;
                    v = h;
                    m = i;
                }
                return;
            }
        }
        if (e !== undefined && !C) {
            u(B, y, e);
            s = FacingMode.member7540;
            e = undefined;
            return;
        }
        if (j !== undefined && !C) {
            n(y, j);
            s = FacingMode.member7542;
            j = undefined;
            return;
        }
        if (A !== undefined) {
            n(y, A);
            s = FacingMode.member7541;
            return;
        }
    };
    var u = function (A, z, x) {
        const y = {
            member7582: A,
            member7580: z,
            member7581: k,
            member7583: x
        };
        if (c === null) {
            c = FacingRotation(y);
        } else {
            c.member7579(y);
        }
    };
    var n = function (y, z) {
        const x = {
            member7580: y,
            member7581: k,
            member7584: z
        };
        if (c === null) {
            c = FacingRotation(x);
        } else {
            c.member7579(x);
        }
    };
    var g = function (z, y) {
        if (c === null) {
            return y;
        }
        if (s === FacingMode.member7539) {
            let x = undefined;
            if (i) {
                x = t.npcList.getNPC(h);
            } else {
                x = t.playerList.getPlayer(h);
            }
            if (x !== undefined) {
                x.getPosition(q);
                return c.member7578(q, z, y);
            }
            return c.member7578(undefined, z, y);
        }
        return c.rotate();
    };
    r.member7574 = function (x) {
        if (c !== null) {
            c.member7574(x);
        }
        return x;
    };
    r.member7575 = function () {
        if (c !== null) {
            return c.member7575();
        } else {
            return 0;
        }
    };
    r.member1999 = function () {
        if (c === null) {
            return true;
        }
        return c.member1999();
    };
    r.member7577 = function () {
        if (c === null) {
            return false;
        }
        return c.member7577();
    };
    return r;
}
