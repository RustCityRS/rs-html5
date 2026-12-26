import { EffectType } from './EffectType';

// 858 obf: bootstrap.bdk
export class EffectList {
    // 858 obf: bootstrap.bdk._khu
    field_291: boolean;
    // 858 obf: bootstrap.bdk._khv
    private stringDirty: boolean;
    // 858 obf: bootstrap.bdk._khw
    private flagsDirty: boolean;
    // 858 obf: bootstrap.bdk._emd
    str: string;
    // 858 obf: bootstrap.bdk.flags
    flags: Uint32Array;
    // 858 obf: bootstrap.bdk._khy
    readonly effectList$0: number[];
    // 858 obf: bootstrap.bdk.<init>
    constructor(arg0?: number[]) {
        this.field_291 = false;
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

    // 858 obf: bootstrap.bdk._kia
    copyState(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            arg0.effectList$0[var1] = this.effectList$0[var1];
        }
    }

    // 858 obf: bootstrap.bdk._kib
    method_151(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 858 obf: bootstrap.bdk._kie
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

    // 858 obf: bootstrap.bdk.toString
    toString(): string {
        if (this.stringDirty) {
            this.str = this.effectList$0.join('');
            this.stringDirty = false;
        }
        return this.str;
    }

    // 858 obf: bootstrap.bdk._baj
    getFlags(): Uint32Array {
        if (this.flagsDirty) {
            this.computeFlags();
            this.flagsDirty = false;
        }
        return this.flags;
    }

    // 858 obf: bootstrap.bdk._kig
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

    // 858 obf: bootstrap.bdk._kii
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
            var1.field_291 = true;
        }
        return var1;
    }

    // 858 obf: bootstrap.bdk.enable
    enable(arg0: number): void {
        this.effectList$0[arg0] = 1;
        this.stringDirty = true;
        this.flagsDirty = true;
    }

    // 858 obf: bootstrap.bdk.disable
    disable(arg0: number): void {
        this.effectList$0[arg0] = 0;
        this.stringDirty = true;
        this.flagsDirty = true;
    }

    // 858 obf: bootstrap.bdk._kik
    isEnabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.bdk._kim
    isDisabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.bdk._bff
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
