// 858 f.eaj, g.fdd, bootstrap.bdk (module 29)
import { EffectType } from './EffectType';
export class EffectList {
    member296: boolean = false;
    stringDirty: boolean = true;
    flagsDirty: boolean = true;
    str: string = '';
    declare flags: Uint32Array;
    declare effectList$0: any[];
    constructor(c?: any) {
        this.flags = new Uint32Array(((EffectType.effectCount / 32) | 0) + 1);
        this.effectList$0 = new Array(EffectType.effectCount);
        this.reset();
        if (c !== undefined) {
            for (let b = 0; b < c.length; b++) {
                this.enable(c[b]);
            }
        }
    }
    copyState(c) {
        for (let b = 0; b < this.effectList$0.length; b++) {
            c.effectList$0[b] = this.effectList$0[b];
        }
    }
    member303(c) {
        const e = this.getFlags();
        const d = c.getFlags();
        for (let b = 0; b < e.length; b++) {
            if (e[b] !== d[b]) {
                return false;
            }
        }
        return true;
    }
    computeFlags() {
        for (var b = 0; b < this.flags.length; b++) {
            this.flags[b] = 0;
        }
        for (var b = 0; b < this.effectList$0.length; b++) {
            const c = (b / 32) | 0;
            const d = b - c * 32;
            if (this.isEnabled(b)) {
                this.flags[c] |= 1 << d;
            }
        }
    }
    toString() {
        if (this.stringDirty) {
            this.str = this.effectList$0.join('');
            this.stringDirty = false;
        }
        return this.str;
    }
    getFlags() {
        if (this.flagsDirty) {
            this.computeFlags();
            this.flagsDirty = false;
        }
        return this.flags;
    }
    fromString(c) {
        for (let b = 0; b < c.length; b++) {
            const d = c.charAt(b);
            if (d === '1') {
                this.effectList$0[b] = 1;
            } else {
                this.effectList$0[b] = 0;
            }
        }
        return true;
    }
    derive(d, c?: any) {
        const e = new EffectList();
        for (var b = 0; b < this.effectList$0.length; b++) {
            e.effectList$0[b] = this.effectList$0[b];
        }
        if (d !== undefined) {
            for (var b = 0; b < d.length; b++) {
                e.enable(d[b]);
            }
        }
        if (c === true) {
            e.member296 = true;
        }
        return e;
    }
    enable(b) {
        this.effectList$0[b] = 1;
        this.stringDirty = true;
        this.flagsDirty = true;
    }
    disable(b) {
        this.effectList$0[b] = 0;
        this.stringDirty = true;
        this.flagsDirty = true;
    }
    isEnabled(b) {
        if (this.effectList$0[b] === 1) {
            return true;
        }
        return false;
    }
    isDisabled(b) {
        if (this.effectList$0[b] === 0) {
            return true;
        }
        return false;
    }
    reset() {
        for (let b = 0; b < this.effectList$0.length; b++) {
            this.disable(b);
        }
    }
}
