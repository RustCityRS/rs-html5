import { EffectType } from './EffectType';

// 783 obf: g.fdd
export class EffectList {
    // 783 obf: g.fdd._qhf
    field_8414: boolean;
    // 783 obf: g.fdd._qhg
    private stringDirty: boolean;
    // 783 obf: g.fdd._qhh
    private flagsDirty: boolean;
    // 783 obf: g.fdd._eja
    str: string;
    // 783 obf: g.fdd.flags
    private readonly flags: Uint32Array;
    // 783 obf: g.fdd._ejo
    readonly effectList$0: number[];
    // 783 obf: g.fdd.<init>
    constructor(arg0?: number[]) {
        this.field_8414 = false;
        this.stringDirty = true;
        this.flagsDirty = true;
        this.str = '';
        this.flags = new Uint32Array(((EffectType.effectCount / 32) | 0) + 1);
        this.effectList$0 = new Array<number>(EffectType.effectCount);
        this.reset();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 783 obf: g.fdd._qhj
    copyState(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            arg0.effectList$0[var1] = this.effectList$0[var1];
        }
    }

    // 783 obf: g.fdd._qhl
    method_6237(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 783 obf: g.fdd._qho
    computeFlags(): void {
        for (let var1 = 0; var1 < this.flags.length; var1++) {
            this.flags[var1] = 0;
        }
        for (let var2 = 0; var2 < this.effectList$0.length; var2++) {
            const var3 = (var2 / 32) | 0;
            const var4 = var2 - var3 * 32;
            if (this.isEnabled(var2)) {
                this.flags[var3] |= 1 << var4;
            }
        }
    }

    // 783 obf: g.fdd.toString
    toString(): string {
        if (this.stringDirty) {
            this.str = this.effectList$0.join('');
            this.stringDirty = false;
        }
        return this.str;
    }

    // 783 obf: g.fdd._bga
    getFlags(): Uint32Array {
        if (this.flagsDirty) {
            this.computeFlags();
            this.flagsDirty = false;
        }
        return this.flags;
    }

    // 783 obf: g.fdd._qhp
    fromString(arg0: string): boolean {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charAt(var1);
            if (var2 === '1') {
                this.effectList$0[var1] = 1;
            } else {
                this.effectList$0[var1] = 0;
            }
        }
        return true;
    }

    // 783 obf: g.fdd._qhq
    derive(arg0: number[], arg1?: boolean): EffectList {
        const var1 = new EffectList();
        for (let var2 = 0; var2 < this.effectList$0.length; var2++) {
            var1.effectList$0[var2] = this.effectList$0[var2];
        }
        if (arg0 !== undefined) {
            for (let var3 = 0; var3 < arg0.length; var3++) {
                var1.enable(arg0[var3]);
            }
        }
        if (arg1 === true) {
            var1.field_8414 = true;
        }
        return var1;
    }

    // 783 obf: g.fdd.enable
    enable(arg0: number): void {
        this.effectList$0[arg0] = 1;
        this.stringDirty = true;
        this.flagsDirty = true;
    }

    // 783 obf: g.fdd.disable
    disable(arg0: number): void {
        this.effectList$0[arg0] = 0;
        this.stringDirty = true;
        this.flagsDirty = true;
    }

    // 783 obf: g.fdd._xv
    isEnabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 783 obf: g.fdd._qhr
    isDisabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 783 obf: g.fdd._yh
    reset(): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            this.disable(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
