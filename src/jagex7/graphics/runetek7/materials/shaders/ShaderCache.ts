// 858 f.dnh, g.esq, bootstrap.byl (module 64)
import { ShaderType } from './ShaderType';
export class ShaderCache {
    declare member419: any[];
    declare member420: any[];
    constructor() {
        this.clear();
    }
    clear() {
        this.member419 = new Array(ShaderType.member417());
        this.member420 = new Array(0);
    }
    getShader(e, d) {
        const c = d.getFlags();
        let g = this.member419[e];
        if (g === undefined) {
            return undefined;
        }
        for (let b = 0; b < c.length; b++) {
            g = g[c[b]];
            if (g == undefined) {
                return undefined;
            }
        }
        return g;
    }
    addShader(e, d, h) {
        const c = d.getFlags();
        let g = this.member419[e];
        if (g === undefined) {
            g = this.member419[e] = {};
        }
        for (var b = 0; b < c.length - 1; b++) {
            if (g[c[b]] === undefined) {
                g = g[c[b]] = {};
            } else {
                g = g[c[b]];
            }
        }
        g[c[b]] = h;
        this.member420.push(h);
    }
    getShaders() {
        return this.member420;
    }
}
