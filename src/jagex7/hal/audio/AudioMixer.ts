// 858 bootstrap.gg (module 263)
import { AudioBuss } from './AudioBuss';
export function AudioMixer() {
    const c = {} as {
        hasResourceAllocator: () => boolean;
        member3253: () => any;
        init: (h?: any) => boolean;
        updateData: () => void;
        addBuss: (h?: any, j?: any, m?: any, k?: any) => any;
        member3274: (h?: any) => boolean;
        member3275: typeof e;
    };
    let b = false;
    c.hasResourceAllocator = function () {
        return b;
    };
    const g = new Array(0);
    let d;
    c.member3253 = function () {
        return d;
    };
    c.init = function (h) {
        d = h;
        b = true;
        return true;
    };
    c.updateData = function () {
        for (let h = 0; h < g.length; h++) {
            const i = g[h];
            i.updateData();
        }
    };
    c.addBuss = function (h, j, m, k) {
        if (e(h) !== undefined) {
            console.log('Audio Mixer Error: Attempting to add a buss with Id: ' + h + ' but a buss with this Id already exists!');
            return null;
        }
        let n = undefined;
        if (j !== undefined) {
            n = e(j);
        }
        const o = AudioBuss();
        const i = d.member3273(n);
        o.init(h, m, i, c, k, n);
        g.push(o);
        return o;
    };
    c.member3274 = function (h) {
        return false;
    };
    var e = function (i) {
        for (let h = 0; h < g.length; h++) {
            const j = g[h];
            if (j.getID() === i) {
                return g[h];
            }
        }
        return undefined;
    };
    c.member3275 = e;
    return c;
}
