import { EffectType } from './EffectType';

// Candidate method: _kdx = copyState
// Candidate method: _kec = computeFlags
// Candidate method: _kee = fromString
// Candidate method: _kef = derive

// 822 obf: bootstrap.kh
export class EffectList {
    // 822 obf: bootstrap.kh._kdt
    field_447: boolean;
    // 822 obf: bootstrap.kh._kdu
    private field_448: boolean;
    // 822 obf: bootstrap.kh._kdv
    private field_449: boolean;
    // 822 obf: bootstrap.kh._eox
    method_236: string;
    // 822 obf: bootstrap.kh.flags
    flags: Uint32Array;
    // 822 obf: bootstrap.kh._kdw
    readonly effectList$0: number[];
    // 822 obf: bootstrap.kh.<init>
    constructor(arg0?: number[]) {
        this.field_447 = false;
        this.field_448 = true;
        this.field_449 = true;
        this.method_236 = '';
        this.flags = new Uint32Array(((EffectType.field_156 / 32) | 0) + 1);
        this.effectList$0 = new Array<number>(EffectType.field_156);
        this.method_33();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 822 obf: bootstrap.kh._kdx
    method_264(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            arg0.effectList$0[var1] = this.effectList$0[var1];
        }
    }

    // 822 obf: bootstrap.kh._kdz
    method_265(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.kh._kec
    method_266(): void {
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

    // 822 obf: bootstrap.kh.toString
    toString(): string {
        if (this.field_448) {
            this.method_236 = this.effectList$0.join('');
            this.field_448 = false;
        }
        return this.method_236;
    }

    // 822 obf: bootstrap.kh._bah
    getFlags(): Uint32Array {
        if (this.field_449) {
            this.method_266();
            this.field_449 = false;
        }
        return this.flags;
    }

    // 822 obf: bootstrap.kh._kee
    method_267(arg0: string): boolean {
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

    // 822 obf: bootstrap.kh._kef
    method_268(arg0: number[], arg1?: boolean): EffectList {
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
            var1.field_447 = true;
        }
        return var1;
    }

    // 822 obf: bootstrap.kh.enable
    enable(arg0: number): void {
        this.effectList$0[arg0] = 1;
        this.field_448 = true;
        this.field_449 = true;
    }

    // 822 obf: bootstrap.kh.disable
    disable(arg0: number): void {
        this.effectList$0[arg0] = 0;
        this.field_448 = true;
        this.field_449 = true;
    }

    // 822 obf: bootstrap.kh._keg
    isEnabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.kh._kei
    method_269(arg0: number): boolean {
        if (this.effectList$0[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.kh._bkr
    method_33(): void {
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
