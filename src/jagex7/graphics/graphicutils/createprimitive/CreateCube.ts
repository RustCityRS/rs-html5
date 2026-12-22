// 858 f.dou, bootstrap.bvc (module 179)
import { ModelRaw } from '../../runetek7/model/ModelRaw';
export function CreateCube(r) {
    const c = {} as {
        member1881: () => any;
        member1882: () => any;
        member1883: () => any;
        getRGBA: () => any;
        member2005: (s?: any) => void;
        member1884: () => any;
        member2006: (u?: any, y?: any, x?: any, v?: any) => void;
        member2008: () => any;
    };
    let e;
    c.member1881 = function () {
        return e;
    };
    let o;
    c.member1882 = function () {
        return o;
    };
    let g;
    c.member1883 = function () {
        return g;
    };
    let n;
    c.getRGBA = function () {
        return n;
    };
    c.member2005 = function (s) {
        n = s;
    };
    let i = undefined;
    c.member1884 = function () {
        return i;
    };
    c.member2006 = function (u, y, x, v) {
        if (i === undefined) {
            i = new Array(8);
            for (let t = 0; t < 8; t++) {
                i[t] = v;
            }
            return;
        }
        let s;
        if (y) {
            if (u) {
                s = x ? 6 : 7;
            } else {
                s = x ? 5 : 4;
            }
        } else if (u) {
            s = x ? 2 : 3;
        } else {
            s = x ? 1 : 0;
        }
        i[s] = v;
    };
    if (r.position !== undefined && r.size !== undefined && r.rgba !== undefined) {
        n = r.rgba;
        let k = -1;
        if (r.member2007 !== undefined) {
            k = r.member2007;
        }
        const m = r.position[0];
        const j = r.position[1];
        const b = r.position[2];
        const d = r.size[0] / 2;
        const h = r.size[1] / 2;
        const q = r.size[2] / 2;
        e = new Array(8);
        o = new Array(8);
        e[0] = [m - d, j - h, b - q];
        o[0] = k;
        e[1] = [m - d, j - h, b + q];
        o[1] = k;
        e[2] = [m + d, j - h, b + q];
        o[2] = k;
        e[3] = [m + d, j - h, b - q];
        o[3] = k;
        e[4] = [m - d, j + h, b - q];
        o[4] = k;
        e[5] = [m - d, j + h, b + q];
        o[5] = k;
        e[6] = [m + d, j + h, b + q];
        o[6] = k;
        e[7] = [m + d, j + h, b - q];
        o[7] = k;
        g = new Array(12);
        g[0] = [0, 1, 2];
        g[1] = [0, 2, 3];
        g[2] = [0, 7, 4];
        g[3] = [0, 3, 7];
        g[4] = [3, 6, 7];
        g[5] = [3, 2, 6];
        g[6] = [2, 5, 6];
        g[7] = [2, 1, 5];
        g[8] = [1, 4, 5];
        g[9] = [1, 0, 4];
        g[10] = [4, 6, 5];
        g[11] = [4, 7, 6];
    } else {
        throw new Error('902 ');
    }
    c.member2008 = function () {
        return ModelRaw({
            member1880: c
        });
    };
    r = undefined;
    return c;
}
