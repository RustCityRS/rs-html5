import { EffectType } from './EffectType';

// Candidate method: _jzm = copyState
// Candidate method: _jzq = computeFlags
// Candidate method: _jzs = fromString
// Candidate method: _jzt = derive

// 789 obf: bootstrap.bjy
export class EffectList {
    // 789 obf: bootstrap.bjy._jzg
    field_625: boolean;
    // 789 obf: bootstrap.bjy._jzh
    private field_626: boolean;
    // 789 obf: bootstrap.bjy._jzj
    private field_627: boolean;
    // 789 obf: bootstrap.bjy._emc
    method_380: string;
    // 789 obf: bootstrap.bjy.flags
    flags: Uint32Array;
    // 789 obf: bootstrap.bjy._jzk
    readonly effectList$0: number[];

    // 789 obf: bootstrap.bjy.<init>
    constructor(arg0?: number[]) {
        this.field_625 = false;
        this.field_626 = true;
        this.field_627 = true;
        this.method_380 = '';
        this.flags = new Uint32Array(((EffectType.field_624 / 32) | 0) + 1);
        this.effectList$0 = new Array<number>(EffectType.field_624);
        this.method_444();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 789 obf: bootstrap.bjy._jzm
    method_445(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            arg0.effectList$0[var1] = this.effectList$0[var1];
        }
    }

    // 789 obf: bootstrap.bjy._jzn
    method_446(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.bjy._jzq
    method_447(): void {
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

    // 789 obf: bootstrap.bjy.toString
    toString(): string {
        if (this.field_626) {
            this.method_380 = this.effectList$0.join('');
            this.field_626 = false;
        }
        return this.method_380;
    }

    // 789 obf: bootstrap.bjy._zr
    getFlags(): Uint32Array {
        if (this.field_627) {
            this.method_447();
            this.field_627 = false;
        }
        return this.flags;
    }

    // 789 obf: bootstrap.bjy._jzs
    method_448(arg0: string): boolean {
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

    // 789 obf: bootstrap.bjy._jzt
    method_449(arg0: number[], arg1?: boolean): EffectList {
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
            var1.field_625 = true;
        }
        return var1;
    }

    // 789 obf: bootstrap.bjy.enable
    enable(arg0: number): void {
        this.effectList$0[arg0] = 1;
        this.field_626 = true;
        this.field_627 = true;
    }

    // 789 obf: bootstrap.bjy.disable
    disable(arg0: number): void {
        this.effectList$0[arg0] = 0;
        this.field_626 = true;
        this.field_627 = true;
    }

    // 789 obf: bootstrap.bjy._jzu
    isEnabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.bjy._jzw
    method_450(arg0: number): boolean {
        if (this.effectList$0[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.bjy._bkh
    method_444(): void {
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
