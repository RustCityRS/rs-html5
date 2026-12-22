// 858 bootstrap.blp (module 574)
import { vec3 } from '../../../../glMatrix/vec3';
export function LookatPoint() {
    const g = {} as {
        member6091: (j?: any) => void;
        member6099: (j?: any) => void;
        member6097: () => any;
        member8869: (j?: any) => void;
        member6098: (j?: any) => void;
        member6100: (j?: any) => void;
        member6101: () => number;
        stop: () => void;
        ready: () => boolean;
        member6102: (j?: any) => void;
    };
    let e = false;
    const d = vec3.create();
    g.member6091 = function (j) {
        vec3.set(d, j);
    };
    const c = vec3.create();
    g.member6099 = function (j) {
        vec3.set(c, j);
    };
    let level = -1;
    const b = vec3.create();
    g.member6097 = function () {
        if (!h()) {
            return undefined;
        }
        return {
            member8744: d,
            member8745: c,
            member8746: b
        };
    };
    g.member8869 = function (j) {
        e = true;
        c.set(j.position);
        if (level === -1) {
            vec3.set(j.position, d);
            vec3.identity(b);
        }
        level = j.level;
    };
    g.member6098 = function (j) {
        vec3.set(d, j);
    };
    g.member6100 = function (j) {
        j.level = level;
        g.member6091(j.position);
    };
    g.member6101 = function () {
        return 0;
    };
    g.stop = function () {
        vec3.set(d, c);
        vec3.identity(b);
    };
    g.ready = function () {
        return e;
    };
    var h = g.ready;
    g.member6102 = function (j) {
        e = true;
        j.gFloatArray(c);
    };
    return g;
}
