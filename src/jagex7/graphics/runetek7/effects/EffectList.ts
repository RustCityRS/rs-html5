import { EffectType } from './EffectType';

// Candidate method: _kia = copyState
// Candidate method: _kif = computeFlags
// Candidate method: _kig = fromString
// Candidate method: _kii = derive

// 855 obf: bootstrap.btn
export class EffectList {
    // 855 obf: bootstrap.btn._khu
    field_692: boolean;
    // 855 obf: bootstrap.btn._khw
    private field_693: boolean;
    // 855 obf: bootstrap.btn._khx
    private field_694: boolean;
    // 855 obf: bootstrap.btn._elp
    method_321: string;
    // 855 obf: bootstrap.btn.flags
    flags: Uint32Array;
    // 855 obf: bootstrap.btn._khy
    readonly effectList$0: number[];
    // 855 obf: bootstrap.btn.<init>
    constructor(arg0?: number[]) {
        this.field_692 = false;
        this.field_693 = true;
        this.field_694 = true;
        this.method_321 = '';
        this.flags = new Uint32Array(((EffectType.field_657 / 32) | 0) + 1);
        this.effectList$0 = new Array<number>(EffectType.field_657);
        this.method_380();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 855 obf: bootstrap.btn._kia
    method_383(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            arg0.effectList$0[var1] = this.effectList$0[var1];
        }
    }

    // 855 obf: bootstrap.btn._kic
    method_384(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.btn._kif
    method_385(): void {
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

    // 855 obf: bootstrap.btn.toString
    toString(): string {
        if (this.field_693) {
            this.method_321 = this.effectList$0.join('');
            this.field_693 = false;
        }
        return this.method_321;
    }

    // 855 obf: bootstrap.btn._bag
    getFlags(): Uint32Array {
        if (this.field_694) {
            this.method_385();
            this.field_694 = false;
        }
        return this.flags;
    }

    // 855 obf: bootstrap.btn._kig
    method_386(arg0: string): boolean {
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

    // 855 obf: bootstrap.btn._kii
    method_387(arg0: number[], arg1?: boolean): EffectList {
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
            var1.field_692 = true;
        }
        return var1;
    }

    // 855 obf: bootstrap.btn.enable
    enable(arg0: number): void {
        this.effectList$0[arg0] = 1;
        this.field_693 = true;
        this.field_694 = true;
    }

    // 855 obf: bootstrap.btn.disable
    disable(arg0: number): void {
        this.effectList$0[arg0] = 0;
        this.field_693 = true;
        this.field_694 = true;
    }

    // 855 obf: bootstrap.btn._kik
    isEnabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.btn._kim
    method_388(arg0: number): boolean {
        if (this.effectList$0[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.btn._bel
    method_380(): void {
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
