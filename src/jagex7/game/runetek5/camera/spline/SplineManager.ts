// 858 bootstrap.byp (module 580)
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubic } from './BSplineCubic';

export class SplineManager {
    static member8942: number;
    static member8943: number;

    static member8944(i: number, h: number) {
        if (i >= 0 && i < SplineManager.member8942) {
            if (h < 2) {
                throw new Error('1343 ' + h);
            }
            c[i] = undefined;
            g[i] = h;
        }
    }

    static member8945(m: number, k: number, h: Float64Array, j: Float64Array, i: number) {
        if (m < 0 || m >= SplineManager.member8942) {
            return;
        }
        if (k < 0 || k >= g[m]) {
            return;
        }
        if (c[m] !== undefined) {
            vec3.subtract(j, h, d);
            vec3.subtract(h, d, j);
            c[m].appendSegment(h, j, i);
            return;
        }
        if (b[m] === undefined) {
            b[m] = [vec3.create(h), vec3.create(j), i];
        } else {
            vec3.subtract(j, h, d);
            vec3.subtract(h, d, j);
            c[m] = new BSplineCubic({
                controlPoints: [b[m][0], b[m][1], j, h],
                startAngle: b[m][2],
                endAngle: i
            });
            b[m] = undefined;
        }
    }

    static member8946(h: number) {
        return g[h];
    }

    static member8947(h: number) {
        return c[h];
    }
}
SplineManager.member8942 = 2;
const e = SplineManager.member8942;
SplineManager.member8943 = 65535;
const d = vec3.create();
const c = new Array<BSplineCubic | undefined>(e);
const b = new Array<[Float32Array, Float32Array, number] | undefined>(e);
const g: number[] = [];
