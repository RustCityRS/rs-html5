// 858 bootstrap.bia (module 500)
import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

export class ScreenSpace {
    static member8220(d: Float32Array, h: World | null, g?: boolean) {
        if (h === null) {
            d[0] = d[1] = d[2] = -1;
            return;
        }
        b[0] = d[0];
        b[1] = d[1];
        b[2] = d[2];
        b[3] = 1;
        const j = h.getViewMatrix();
        const e = h.getViewProjectionMatrix();
        const i = j[14] + j[2] * d[0] + j[6] * d[1] + j[10] * d[2];
        mat4.multiplyVec4(e, b);
        d[0] = b[0] / b[3];
        d[1] = -b[1] / b[3];
        d[2] = g ? -i : i;
    }

    static member8223(d: Float32Array) {
        if (d[0] < -1 || d[0] > 1 || d[1] < -1 || d[1] > 1 || d[2] > 0) {
            return false;
        }
        return true;
    }
}
const b = new Float32Array(4);
