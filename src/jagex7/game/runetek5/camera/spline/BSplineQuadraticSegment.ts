// 858 bootstrap.pk (module 560)
import { vec3 } from '../../../../glMatrix/vec3';
export function BSplineQuadraticSegment() {
    const c = {} as {
        getControlPoint: (e?: any, g?: any) => void;
        setControlPoint: (e?: any, g?: any) => void;
        getWorldPosition: (k?: any, j?: any) => void;
    };
    const controlPoints = new Array(3);
    for (let d = 0; d < 3; d++) {
        controlPoints[d] = vec3.create();
    }
    c.getControlPoint = function (e, g) {
        vec3.set(controlPoints[e], g);
    };
    c.setControlPoint = function (e, g) {
        vec3.set(g, controlPoints[e]);
    };
    c.getWorldPosition = function (k, j) {
        const i = (1 - k) * (1 - k);
        const h = 2 * k * (1 - k);
        const g = k * k;
        for (let e = 0; e < 3; e++) {
            j[e] = controlPoints[0][e] * i + controlPoints[1][e] * h + controlPoints[2][e] * g;
        }
    };
    return c;
}
