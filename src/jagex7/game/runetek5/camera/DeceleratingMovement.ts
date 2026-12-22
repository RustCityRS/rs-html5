// 858 bootstrap.bsn (module 413)
import { vec3 } from '../../../glMatrix/vec3';
export class DeceleratingMovement {
    static member6087(h, i, g, e, b) {
        if (h >= i) {
            vec3.set(e, b);
            return true;
        }
        const d = i - h;
        const c = 1 - (d * d * d) / (i * i * i);
        vec3.lerp(g, b, c, e);
        return false;
    }
}
