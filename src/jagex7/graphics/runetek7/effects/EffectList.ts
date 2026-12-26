import { EffectType } from './EffectType';

// Candidate method: _jwy = copyState
// Candidate method: _jxd = computeFlags
// Candidate method: _jxe = fromString
// Candidate method: _jxg = derive

// 783 obf: bootstrap.bpm
export class EffectList {
    // 783 obf: bootstrap.bpm._jwr
    field_877: boolean;
    // 783 obf: bootstrap.bpm._jwt
    private field_878: boolean;
    // 783 obf: bootstrap.bpm._jwv
    private field_879: boolean;
    // 783 obf: bootstrap.bpm._ejr
    method_593: string;
    // 783 obf: bootstrap.bpm.flags
    flags: Uint32Array;
    // 783 obf: bootstrap.bpm._jww
    readonly field_831: number[];
    // 783 obf: bootstrap.bpm.<init>
    constructor(arg0?: number[]) {
        this.field_877 = false;
        this.field_878 = true;
        this.field_879 = true;
        this.method_593 = '';
        this.flags = new Uint32Array((EffectType.field_427 / 32) | 0);
        this.field_831 = new Array<number>(EffectType.field_427);
        this.method_388();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 783 obf: bootstrap.bpm._jwy
    method_674(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.field_831.length; var1++) {
            arg0.field_831[var1] = this.field_831[var1];
        }
    }

    // 783 obf: bootstrap.bpm._jxa
    method_675(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.bpm._jxd
    method_676(): void {
        for (let var1 = 0; var1 < this.flags.length; var1++) {
            this.flags[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_831.length; var2++) {
            const var3 = (var2 / 32) | 0;
            const var4 = var2 - var3 * 32;
            if (this.isEnabled(var2)) {
                this.flags[var3] |= 1 << var4;
            }
        }
    }

    // 783 obf: bootstrap.bpm.toString
    toString(): string {
        if (this.field_878) {
            this.method_593 = this.field_831.join('');
            this.field_878 = false;
        }
        return this.method_593;
    }

    // 783 obf: bootstrap.bpm._zy
    getFlags(): Uint32Array {
        if (this.field_879) {
            this.method_676();
            this.field_879 = false;
        }
        return this.flags;
    }

    // 783 obf: bootstrap.bpm._jxe
    method_677(arg0: string): boolean {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charAt(var1);
            if (var2 === '1') {
                this.field_831[var1] = 1;
            } else {
                this.field_831[var1] = 0;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.bpm._jxg
    method_678(arg0: number[], arg1?: boolean): EffectList {
        const var1 = new EffectList();
        for (let var2 = 0; var2 < this.field_831.length; var2++) {
            var1.field_831[var2] = this.field_831[var2];
        }
        if (arg0 !== undefined) {
            for (let var3 = 0; var3 < arg0.length; var3++) {
                var1.enable(arg0[var3]);
            }
        }
        if (arg1 === true) {
            var1.field_877 = true;
        }
        return var1;
    }

    // 783 obf: bootstrap.bpm.enable
    enable(arg0: number): void {
        this.field_831[arg0] = 1;
        this.field_878 = true;
        this.field_879 = true;
    }

    // 783 obf: bootstrap.bpm.disable
    disable(arg0: number): void {
        this.field_831[arg0] = 0;
        this.field_878 = true;
        this.field_879 = true;
    }

    // 783 obf: bootstrap.bpm._jxh
    isEnabled(arg0: number): boolean {
        if (this.field_831[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.bpm._jxi
    method_673(arg0: number): boolean {
        if (this.field_831[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.bpm._bki
    method_388(): void {
        for (let var1 = 0; var1 < this.field_831.length; var1++) {
            this.disable(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
