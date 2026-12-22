// 858 bootstrap.cd (module 468)
import { quat4 } from '../../../../../glMatrix/quat4';
import { AngleUtils } from '../../../../../math/AngleUtils';
import { vec3 } from '../../../../../glMatrix/vec3';
export function FacingRotation(m) {
    const v = {} as {
        member7574: (y?: any) => void;
        member7575: () => number;
        member7576: () => number;
        member7577: () => boolean;
        member7578: (y?: any, A?: any, z?: any) => any;
        rotate: () => any;
        member1999: () => boolean;
        member7579: (y?: any) => any;
    };
    const n = quat4.create();
    const s = quat4.create();
    v.member7574 = function (y) {
        quat4.set(s, y);
    };
    v.member7575 = function () {
        quat4.multiplyVec3(s, t, u);
        return AngleUtils.member4432(u[0], u[2]);
    };
    let o = 0;
    let i = 0;
    v.member7576 = function () {
        return i;
    };
    let e = 0;
    let c = true;
    v.member7577 = function () {
        return c;
    };
    const g = vec3.create();
    const q = vec3.create();
    const h = quat4.create();
    const b = vec3.create([0, 1, 0]);
    var t = vec3.create([0, 0, -1]);
    var u = vec3.create();
    const d = function (A, _arg1?: unknown) {
        quat4.multiplyVec3(n, t, u);
        const y = AngleUtils.member4432(u[0], u[2]);
        let z = A - y;
        while (z > Math.PI) {
            z -= Math.PI * 2;
        }
        while (z <= -Math.PI) {
            z += Math.PI * 2;
        }
        quat4.fromAngleAxis(b, z, s);
        quat4.multiply(s, n);
        c = z < 0;
        o = Math.abs(z / e);
        i = 0;
    };
    v.member7578 = function (y, A, z) {
        if (A === undefined && z === undefined) {
            throw new Error('1712 ');
        }
        if (e > 0) {
            let C = false;
            if (y !== undefined) {
                if (q[0] - g[0] !== y[0] - A[0] || q[2] - g[2] !== y[2] - A[2]) {
                    vec3.set(y, q);
                    vec3.set(A, g);
                    C = true;
                }
            } else if (g[0] !== A[0] || g[2] !== A[2]) {
                vec3.set(A, g);
                C = true;
            }
            if (C) {
                if (q[0] !== g[0] || q[2] !== g[2]) {
                    quat4.set(z, n);
                    const B = AngleUtils.member4432(q[0] - g[0], q[2] - g[2]);
                    d(B);
                }
            }
        }
        return x();
    };
    const k = v.member7578;
    v.rotate = function () {
        if (r()) {
            return s;
        }
        i++;
        const y = i / o;
        if (y > 1) {
            return s;
        }
        quat4.slerp(n, s, y, h);
        return h;
    };
    var x = v.rotate;
    v.member1999 = function () {
        return i >= o;
    };
    var r = v.member1999;
    v.member7579 = function (y) {
        if (y.member7580 === undefined || y.member7581 === undefined) {
            throw new Error('1713 ');
        }
        quat4.set(y.member7580, n);
        e = y.member7581;
        if (e <= 0) {
            quat4.set(y.member7580, s);
            e = 0;
            return v;
        }
        if (y.member7582 !== undefined && y.member7583 !== undefined) {
            vec3.set(y.member7583, q);
            vec3.set(y.member7582, g);
            if (q[0] === g[0] && q[2] === g[2]) {
                quat4.set(y.member7580, s);
                return;
            }
            y.member7584 = AngleUtils.member4432(q[0] - g[0], q[2] - g[2]);
        }
        if (y.member7584 !== undefined) {
            d(y.member7584, e);
        } else {
            throw new Error('1714 ');
        }
    };
    const j = v.member7579;
    j(m);
    m = undefined;
    return v;
}
