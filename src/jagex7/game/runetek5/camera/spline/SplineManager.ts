// 858 bootstrap.byp (module 580)
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';
export class SplineManager {
    declare static member8942: number;
    declare static member8943: number;
    static member8944(i, h) {
        if (i >= 0 && i < SplineManager.member8942) {
            if (h < 2) {
                throw new Error('1343 ' + h);
            }
            c[i] = undefined;
            g[i] = h;
        }
    }
    static member8945(m, k, h, j, i) {
        if (m < 0 || m >= SplineManager.member8942) {
            return;
        }
        if (k < 0 || k >= g[m]) {
            return;
        }
        if (c[m] !== undefined) {
            vec3.subtract(j, h, d);
            vec3.subtract(h, d, j);
            c[m].member8779(h, j, i);
            return;
        }
        if (b[m] === undefined) {
            b[m] = [vec3.create(h), vec3.create(j), i];
        } else {
            vec3.subtract(j, h, d);
            vec3.subtract(h, d, j);
            c[m] = BSplineCubic({
                member8778: [b[m][0], b[m][1], j, h],
                member8792: b[m][2],
                member8793: i
            });
            b[m] = undefined;
        }
    }
    static member8946(h) {
        return g[h];
    }
    static member8947(h) {
        return c[h];
    }
}
SplineManager.member8942 = 2;
const e = SplineManager.member8942;
SplineManager.member8943 = 65535;
var d = vec3.create();
var c = new Array(e);
var b = new Array(e);
var g = new Array();
