// 858 f.dgo, g.fsa, bootstrap.cab (module 65)
import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

export class ShaderHistory {
    readonly list: ShaderHistoryEntry[] = [];

    constructor(source?: string) {
        if (source !== undefined) {
            try {
                let c = 0;
                while (true) {
                    let i = source.indexOf(':', c);
                    const j = parseInt(source.substring(c, i));
                    c = i + 1;
                    i = source.indexOf(':', c);
                    const d = new EffectList();
                    const n = d.fromString(source.substring(c, i));
                    c = i + 1;
                    const g = source.indexOf(',', c);
                    const k = parseInt(source.substring(c, g));
                    c = g + 1;
                    if (!isNaN(j) && n) {
                        this.addShader(ShaderType.getById(j), d, k);
                    }
                    if (c >= source.length) {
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

    addShader(e: { id: number }, d: EffectList, c: number) {
        this.list.push(new ShaderHistoryEntry(e, d, c));
    }

    member428(d: number) {
        for (let c = 0; c < this.list.length; c++) {
            const e = this.list[c];
            if (e.member425.isEnabled(d)) {
                this.list.splice(c, 1);
                c--;
            }
        }
    }

    member429(e: number) {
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

class ShaderHistoryEntry {
    constructor(
        readonly member424: { id: number },
        readonly member425: EffectList,
        readonly member426: number
    ) {}
}
