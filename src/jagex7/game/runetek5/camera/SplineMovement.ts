// 858 bootstrap.hz (module 563)
import { CameraMovement } from './CameraMovement';
import { vec3 } from '../../../glMatrix/vec3';
const SplineMovementEntries = {
    member8794: 0,
    member8795: 1,
    member8796: 2
};
export const SplineMovement = SplineMovementEntries as typeof SplineMovementEntries & {
    member8797: (h?: any, d?: any, e?: any, c?: any, g?: any) => any;
    member8798: (m?: any, k?: any, b?: any, c?: any, o?: any, j?: any) => any;
};
SplineMovement.member8797 = function (h, d, e, c, g) {
    let b = h / d;
    if (b < 0) {
        b = 0;
    }
    if (b > 1) {
        b = 1;
    }
    let i = e + (c - e) * b;
    if (g !== undefined) {
        i = (i * d) / g;
    }
    return i;
};
SplineMovement.member8798 = function (m, k, b, c, o, j) {
    if (j[0] === CameraMovement.member4747) {
        return vec3.length(o);
    }
    const g = vec3.length(o);
    const h = vec3.length(j);
    const i = k - m;
    const d = c / h;
    const n = c / (2 * d);
    let e = c;
    if (n > i) {
        e -= h * b;
        if (e < 0) {
            e = 0;
        }
    } else if (c < g) {
        e += h * b;
        if (e > g) {
            e = g;
        }
    }
    return e;
};
