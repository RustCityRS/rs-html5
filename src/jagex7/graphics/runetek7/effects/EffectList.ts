import { EffectType } from './EffectType';

// Candidate method: _khn = copyState
// Candidate method: _khs = computeFlags
// Candidate method: _kht = fromString
// Candidate method: _khu = derive

// 854 obf: bootstrap.ji
export class EffectList {
    // 854 obf: bootstrap.ji._khg
    field_369: boolean;
    // 854 obf: bootstrap.ji._khh
    private field_370: boolean;
    // 854 obf: bootstrap.ji._khj
    private field_371: boolean;
    // 854 obf: bootstrap.ji._ems
    method_33: string;
    // 854 obf: bootstrap.ji.flags
    flags: Uint32Array;
    // 854 obf: bootstrap.ji._khl
    readonly effectList$0: number[];

    // 854 obf: bootstrap.ji.<init>
    constructor(arg0?: number[]) {
        this.field_369 = false;
        this.field_370 = true;
        this.field_371 = true;
        this.method_33 = '';
        this.flags = new Uint32Array(((EffectType.field_336 / 32) | 0) + 1);
        this.effectList$0 = new Array<number>(EffectType.field_336);
        this.method_64();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 854 obf: bootstrap.ji._khn
    method_245(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            arg0.effectList$0[var1] = this.effectList$0[var1];
        }
    }

    // 854 obf: bootstrap.ji._khp
    method_246(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 854 obf: bootstrap.ji._khs
    method_247(): void {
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

    // 854 obf: bootstrap.ji.toString
    toString(): string {
        if (this.field_370) {
            this.method_33 = this.effectList$0.join('');
            this.field_370 = false;
        }
        return this.method_33;
    }

    // 854 obf: bootstrap.ji._bam
    getFlags(): Uint32Array {
        if (this.field_371) {
            this.method_247();
            this.field_371 = false;
        }
        return this.flags;
    }

    // 854 obf: bootstrap.ji._kht
    method_248(arg0: string): boolean {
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

    // 854 obf: bootstrap.ji._khu
    method_249(arg0: number[], arg1?: boolean): EffectList {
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
            var1.field_369 = true;
        }
        return var1;
    }

    // 854 obf: bootstrap.ji.enable
    enable(arg0: number): void {
        this.effectList$0[arg0] = 1;
        this.field_370 = true;
        this.field_371 = true;
    }

    // 854 obf: bootstrap.ji.disable
    disable(arg0: number): void {
        this.effectList$0[arg0] = 0;
        this.field_370 = true;
        this.field_371 = true;
    }

    // 854 obf: bootstrap.ji._khw
    isEnabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.ji._khy
    method_250(arg0: number): boolean {
        if (this.effectList$0[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.ji._beq
    method_64(): void {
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
