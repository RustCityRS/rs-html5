// 858 bootstrap.vn (module 516)
import { BuildMode } from '../../game/runetek5/scene/BuildMode';
import { IndexedList } from '../../datastructure/IndexedList';
import { MapConstants } from '../../constants/MapConstants';
export function SceneRequestList(s) {
    const g = {} as {
        member4472: () => any;
        member8374: (u?: any) => void;
        changeMainState: (x?: any, v?: any) => void;
        member8375: (u?: any) => boolean;
        member8377: (u?: any) => void;
        member8378: (u?: any) => any;
        member8379: (x?: any) => any;
        member8380: () => void;
        member8382: (x?: any, B?: any) => void;
        mainLogic: () => void;
        mainDraw: () => void;
        toString: () => string;
        getFirst: () => any;
        getNext: () => any;
        remove: () => any;
    };
    let client;
    let m;
    let q = BuildMode.NORMAL;
    g.member4472 = function () {
        return q;
    };
    g.member8374 = function (u) {
        q = u;
    };
    const c = new IndexedList();
    let t;
    let o;
    let r;
    let n;
    g.changeMainState = function (x, v) {
        for (let u = c.getFirst(); u !== undefined; u = c.getNext()) {
            u.destroy();
        }
        c.reset();
        ((t = 0), (o = 0), (r = 0), (n = 0));
    };
    const k = g.changeMainState;
    g.member8375 = function (u) {
        const position = u.position;
        return position[0] >= t && position[0] <= o && position[2] >= r && position[2] <= n;
    };
    const i = g.member8375;
    const j = function (x) {
        const u = m ? new Array() : null;
        for (let v = c.getFirst(); v !== undefined; v = c.getNext()) {
            if (x.equals(v.member8376())) {
                if (m) {
                    u.push(v);
                } else {
                    return v;
                }
            }
        }
        return u;
    };
    g.member8377 = function (u) {
        if (!m) {
            if (j(u.member8376()) !== null) {
                throw new Error('1567 ');
            }
        }
        c.member2038(u);
    };
    const d = g.member8377;
    g.member8378 = function (u) {
        return j(u);
    };
    g.member8379 = function (x) {
        const u = m ? [] : null;
        for (let v = c.getFirst(); v !== undefined; v = c.getNext()) {
            if (x.equals(v.member8376())) {
                c.remove();
                v.destroy();
                if (m) {
                    u.push(v);
                } else {
                    return v;
                }
            }
        }
        return u;
    };
    g.member8380 = function () {
        if (q === BuildMode.member4426) {
            return;
        }
        const worldOrigin = client.mainLogicManager.getWorldOrigin();
        const mapSize = client.mainLogicManager.getMapSize();
        t = worldOrigin.x * MapConstants.FINE_PER_TILE;
        o = (worldOrigin.x + mapSize) * MapConstants.FINE_PER_TILE;
        r = worldOrigin.z * MapConstants.FINE_PER_TILE;
        n = (worldOrigin.z + mapSize) * MapConstants.FINE_PER_TILE;
        for (let x = c.getFirst(); x !== undefined; x = c.getNext()) {
            if (!i(x.member8376())) {
                c.remove();
                x.destroy();
            }
        }
    };
    const h = g.member8380;
    g.member8382 = function (x, B) {
        const level = x.level;
        const A = B.level;
        const position = x.position;
        const y = B.position;
        for (let z = c.getFirst(); z !== undefined; z = c.getNext()) {
            const v = z.member8376();
            if (v.level < level || v.level > A) {
                continue;
            }
            const D = v.position;
            if (D[0] < position[0] || D[2] < position[2]) {
                continue;
            }
            if (D[0] > y[0] || D[2] > y[2]) {
                continue;
            }
            c.remove();
            z.destroy();
        }
    };
    const e = g.member8382;
    g.mainLogic = function () {};
    g.mainDraw = function () {
        for (let u = c.getFirst(); u !== undefined; u = c.getNext()) {
            if (i(u.member8376())) {
                u.build();
            }
        }
    };
    g.toString = function () {
        let u = '[\n';
        for (let v = c.getFirst(); v !== undefined; v = c.getNext()) {
            u += v.toString();
            u += '\n';
        }
        u += ']\n';
        return u;
    };
    g.getFirst = function () {
        return c.getFirst();
    };
    g.getNext = function () {
        return c.getNext();
    };
    g.remove = function () {
        return c.remove();
    };
    if (s.client !== undefined) {
        client = s.client;
        m = s.member8383 !== undefined && s.member8383;
        h();
    }
    s = undefined;
    return g;
}
