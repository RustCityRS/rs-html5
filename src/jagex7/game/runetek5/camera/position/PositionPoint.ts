// 858 bootstrap.bdb (module 576)
import { vec3 } from '../../../../glMatrix/vec3';
import { MapConstants } from '../../../../constants/MapConstants';
export function PositionPoint() {
    const i = {} as {
        member8811: (n?: any) => void;
        member8819: (n?: any) => void;
        member8872: (n?: any) => void;
        member8817: () => any;
        setDestination: (n?: any) => void;
        getPosition: (n?: any) => void;
        member7721: (n?: any) => void;
        stop: () => void;
        ready: () => boolean;
        member8821: (q?: any, o?: any, n?: any, t?: any) => any;
        member6102: (n?: any) => void;
    };
    let k = false;
    const h = vec3.create();
    i.member8811 = function (n) {
        vec3.set(h, n);
    };
    const e = vec3.create();
    i.member8819 = function (n) {
        vec3.set(e, n);
    };
    const c = i.member8819;
    let level = -1;
    const g = vec3.create();
    const j = vec3.create();
    let b = false;
    i.member8872 = function (n) {
        b = n;
    };
    i.member8817 = function () {
        if (!m()) {
            return undefined;
        }
        return {
            member7582: h,
            member8818: e,
            member8746: g
        };
    };
    i.setDestination = function (n) {
        k = true;
        vec3.set(n.position, e);
        if (level === -1) {
            vec3.set(n.position, h);
            vec3.identity(g);
        }
        level = n.level;
    };
    i.getPosition = function (n) {
        vec3.set(h, n);
    };
    i.member7721 = function (n) {
        n.level = level;
        i.getPosition(n.position);
    };
    i.stop = function () {
        vec3.set(h, e);
        vec3.identity(g);
    };
    i.ready = function () {
        return k;
    };
    var m = i.ready;
    i.member8821 = function (q, o, n, t) {
        if (!m() || !b) {
            return;
        }
        if (q === undefined) {
            return;
        }
        if (!n) {
            return;
        }
        c(j);
        let s = level;
        if (o.isLinkBelow(j[0] >> MapConstants.TILE_BITS, j[2] >> MapConstants.TILE_BITS)) {
            s = level + 1;
        }
        let r = q.member4086(s, j[0], j[2], true, t);
        if (r === -1) {
            return undefined;
        }
        r += MapConstants.FINE_PER_TILE;
        if (j[1] < r) {
            e[1] = r;
        }
    };
    i.member6102 = function (n) {
        k = true;
        n.gFloatArray(e);
    };
    return i;
}
