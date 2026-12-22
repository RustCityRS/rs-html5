// 858 bootstrap.bxi (module 561)
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineQuadraticSegment } from './BSplineQuadraticSegment';
const c = new Float64Array(3);
const b = new Float64Array(3);
export function BSplineCubicSegment(o) {
    const j = {} as {
        setControlPoint: (r?: any, s?: any) => void;
        getControlPoint: (r?: any, s?: any) => void;
        member8773: () => any[];
        member8774: (s?: any, r?: any) => any;
        getWorldPosition: (param?: any, out?: any) => void;
        getWorldDistance: () => number;
        getDistanceUpTo: (progress?: any) => number;
        getParameterFromWorldDistance: (distance?: any) => number;
    };
    const controlPoints = new Array(4);
    let arcLengths = null;
    let worldLength = -1;
    let i = null;
    const d = function () {
        worldLength = -1;
        arcLengths = null;
        i = null;
    };
    j.setControlPoint = function (r, s) {
        vec3.set(s, controlPoints[r]);
        d();
    };
    j.getControlPoint = function (r, s) {
        vec3.set(controlPoints[r], s);
    };
    j.member8773 = function () {
        return controlPoints;
    };
    j.member8774 = function (s, r) {
        if (i === null) {
            g();
        }
        return i.getWorldPosition(s, r);
    };
    j.getWorldPosition = function (param, out) {
        const tSquared = param * param;
        const tCubed = param * tSquared;
        for (let s = 0; s < 3; s++) {
            const tan1 = 3 * (controlPoints[1][s] - controlPoints[0][s]);
            const tan2 = 3 * (controlPoints[2][s] - controlPoints[1][s]) - tan1;
            const tan3 = controlPoints[3][s] - controlPoints[0][s] - tan1 - tan2;
            out[s] = tan3 * tCubed + tan2 * tSquared + tan1 * param + controlPoints[0][s];
        }
    };
    const k = j.getWorldPosition;
    j.getWorldDistance = function () {
        if (worldLength === -1) {
            calculateWorldLength();
        }
        return worldLength;
    };
    j.getDistanceUpTo = function (progress) {
        if (worldLength === -1) {
            calculateWorldLength();
        }
        if (progress <= 0) {
            return 0;
        }
        if (progress >= 1) {
            return worldLength;
        }
        const cappedProgress = progress * arcLengths.length;
        const currentSegment = Math.floor(cappedProgress);
        const currentSegmentProgress = cappedProgress - currentSegment;
        let t = 0;
        for (let r = 0; r < currentSegment; r++) {
            t += arcLengths[r];
        }
        t += arcLengths[currentSegment] * currentSegmentProgress;
        return t;
    };
    j.getParameterFromWorldDistance = function (distance) {
        if (worldLength === -1) {
            calculateWorldLength();
        }
        if (distance <= 0) {
            return 0;
        } else if (distance >= worldLength) {
            return 1;
        }
        let s = 0;
        let t = arcLengths[0];
        for (let r = 1; r < arcLengths.length; r++) {
            if (distance < t) {
                var u = (distance - s) / (t - s);
                var y = (r - 1) / arcLengths.length;
                const x = r / arcLengths.length;
                return y + (x - y) * u;
            }
            s = t;
            t += arcLengths[r];
        }
        var u = (distance - s) / (t - s);
        var y = (arcLengths.length - 1) / arcLengths.length;
        return y + (1 - y) * u;
    };
    var calculateWorldLength = function () {
        const s = 20;
        let x = 0;
        k(0, c);
        for (var r = 1; r <= s; r++) {
            k(r / s, b);
            x += vec3.distance(c, b);
            vec3.set(b, c);
        }
        let t = Math.floor(x / s);
        if (t < s) {
            t = s;
        }
        arcLengths = new Array(t);
        k(0, c);
        let v = 0;
        for (var r = 1; r <= t; r++) {
            k(r / t, b);
            const u = vec3.distance(c, b);
            v += u;
            arcLengths[r - 1] = u;
            vec3.set(b, c);
        }
        worldLength = v;
    };
    var g = function () {
        i = BSplineQuadraticSegment();
        for (let r = 0; r < 3; r++) {
            for (let s = 0; s < 3; s++) {
                c[s] = 3 * (controlPoints[r + 1][s] - controlPoints[r][s]);
            }
            i.setControlPoint(r, c);
        }
    };
    if (o !== undefined) {
        if (o.member8778 !== undefined) {
            if (o.member8778.length !== 4) {
                throw new Error('1527 ' + o.member8778.length + '1527 ');
            }
            for (var m = 0; m < 4; m++) {
                controlPoints[m] = vec3.create(o.member8778[m]);
            }
        } else if (o.packet !== undefined) {
            for (var m = 0; m < 4; m++) {
                controlPoints[m] = vec3.member321(o.packet);
            }
        } else {
            throw new Error('1528 ');
        }
    } else {
        throw new Error('1529 ');
    }
    o = undefined;
    return j;
}
