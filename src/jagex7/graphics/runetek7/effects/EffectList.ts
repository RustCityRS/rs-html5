import { EffectType } from './EffectType';

// Candidate method: _jwm = copyState
// Candidate method: _jwp = computeFlags
// Candidate method: _jwq = fromString
// Candidate method: _jwr = derive

// 780 obf: bootstrap.ln
export class EffectList {
    // 780 obf: bootstrap.ln._jwg
    field_472: boolean;
    // 780 obf: bootstrap.ln._jwi
    private field_473: boolean;
    // 780 obf: bootstrap.ln._jwj
    private field_474: boolean;
    // 780 obf: bootstrap.ln._eki
    method_33: string;
    // 780 obf: bootstrap.ln.flags
    flags: Uint32Array;
    // 780 obf: bootstrap.ln._jwl
    readonly field_269: number[];

    // 780 obf: bootstrap.ln.<init>
    constructor(arg0?: number[]) {
        this.field_472 = false;
        this.field_473 = true;
        this.field_474 = true;
        this.method_33 = '';
        this.flags = new Uint32Array((EffectType.field_319 / 32) | 0);
        this.field_269 = new Array<number>(EffectType.field_319);
        this.method_179();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 780 obf: bootstrap.ln._jwm
    method_253(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.field_269.length; var1++) {
            arg0.field_269[var1] = this.field_269[var1];
        }
    }

    // 780 obf: bootstrap.ln._jwn
    method_254(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.ln._jwp
    method_255(): void {
        for (let var1 = 0; var1 < this.flags.length; var1++) {
            this.flags[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_269.length; var2++) {
            const var3 = (var2 / 32) | 0;
            const var4 = var2 - var3 * 32;
            if (this.isEnabled(var2)) {
                this.flags[var3] |= 1 << var4;
            }
        }
    }

    // 780 obf: bootstrap.ln.toString
    toString(): string {
        if (this.field_473) {
            this.method_33 = this.field_269.join('');
            this.field_473 = false;
        }
        return this.method_33;
    }

    // 780 obf: bootstrap.ln._baf
    getFlags(): Uint32Array {
        if (this.field_474) {
            this.method_255();
            this.field_474 = false;
        }
        return this.flags;
    }

    // 780 obf: bootstrap.ln._jwq
    method_256(arg0: string): boolean {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0.charAt(var1);
            if (var2 === '1') {
                this.field_269[var1] = 1;
            } else {
                this.field_269[var1] = 0;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.ln._jwr
    method_257(arg0: number[], arg1?: boolean): EffectList {
        const var1 = new EffectList();
        for (let var2 = 0; var2 < this.field_269.length; var2++) {
            var1.field_269[var2] = this.field_269[var2];
        }
        if (arg0 !== undefined) {
            for (let var3 = 0; var3 < arg0.length; var3++) {
                var1.enable(arg0[var3]);
            }
        }
        if (arg1 === true) {
            var1.field_472 = true;
        }
        return var1;
    }

    // 780 obf: bootstrap.ln.enable
    enable(arg0: number): void {
        this.field_269[arg0] = 1;
        this.field_473 = true;
        this.field_474 = true;
    }

    // 780 obf: bootstrap.ln.disable
    disable(arg0: number): void {
        this.field_269[arg0] = 0;
        this.field_473 = true;
        this.field_474 = true;
    }

    // 780 obf: bootstrap.ln._jws
    isEnabled(arg0: number): boolean {
        if (this.field_269[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.ln._jwt
    method_164(arg0: number): boolean {
        if (this.field_269[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.ln._bkr
    method_179(): void {
        for (let var1 = 0; var1 < this.field_269.length; var1++) {
            this.disable(var1);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
