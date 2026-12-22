// 858 f.dgo, g.fsa, bootstrap.cab (module 65)
import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';
export class ShaderHistory {
    list: any[] = new Array(0);
    constructor(m?: any) {
        if (m !== undefined) {
            try {
                let c = 0;
                while (true) {
                    let i = m.indexOf(':', c);
                    const j = parseInt(m.substring(c, i));
                    c = i + 1;
                    i = m.indexOf(':', c);
                    const d = new EffectList();
                    const n = d.fromString(m.substring(c, i));
                    c = i + 1;
                    const g = m.indexOf(',', c);
                    const k = parseInt(m.substring(c, g));
                    c = g + 1;
                    if (!isNaN(j) && n) {
                        this.addShader(ShaderType.getById(j), d, k);
                    }
                    if (c >= m.length) {
                        break;
                    }
                }
            } catch (h) {}
        }
    }
    getRecents() {
        return this.list;
    }
    getSize() {
        return this.list.length;
    }
    addShader(e, d, c) {
        this.list.push(new a(e, d, c));
    }
    member428(d) {
        for (let c = 0; c < this.list.length; c++) {
            const e = this.list[c];
            if (e.member425.isEnabled(d)) {
                this.list.splice(c, 1);
                c--;
            }
        }
    }
    member429(e) {
        for (let c = 0; c < this.list.length; c++) {
            const d = this.list[c];
            if (d.member426 < e) {
                this.list.splice(c, 1);
                c--;
            }
        }
    }
    member430() {
        let e = '';
        for (let c = 0; c < this.list.length; c++) {
            const d = this.list[c];
            e += d.member424.id + ':' + d.member425.toString() + ':' + d.member426 + ',';
        }
        return e;
    }
}
var a = function (d, c, e) {
    this.member424 = d;
    this.member425 = c;
    this.member426 = e;
};
