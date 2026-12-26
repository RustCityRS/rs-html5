import { EffectType } from './EffectType';

// Candidate method: _kkd = copyState
// Candidate method: _kkh = computeFlags
// Candidate method: _kki = fromString
// Candidate method: _kkk = derive

// 831 obf: bootstrap.biz
export class EffectList {
    // 831 obf: bootstrap.biz._kjv
    field_969: boolean;
    // 831 obf: bootstrap.biz._kjx
    private field_970: boolean;
    // 831 obf: bootstrap.biz._kjz
    private field_971: boolean;
    // 831 obf: bootstrap.biz._epg
    method_170: string;
    // 831 obf: bootstrap.biz.flags
    flags: Uint32Array;
    // 831 obf: bootstrap.biz._kkb
    readonly effectList$0: number[];
    // 831 obf: bootstrap.biz.<init>
    constructor(arg0?: number[]) {
        this.field_969 = false;
        this.field_970 = true;
        this.field_971 = true;
        this.method_170 = '';
        this.flags = new Uint32Array(((EffectType.field_694 / 32) | 0) + 1);
        this.effectList$0 = new Array<number>(EffectType.field_694);
        this.method_154();
        if (arg0 !== undefined) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                this.enable(arg0[var1]);
            }
        }
    }

    // 831 obf: bootstrap.biz._kkd
    method_387(arg0: EffectList): void {
        for (let var1 = 0; var1 < this.effectList$0.length; var1++) {
            arg0.effectList$0[var1] = this.effectList$0[var1];
        }
    }

    // 831 obf: bootstrap.biz._kkf
    method_388(arg0: EffectList): boolean {
        const var1 = this.getFlags();
        const var2 = arg0.getFlags();
        for (let var3 = 0; var3 < var1.length; var3++) {
            if (var1[var3] !== var2[var3]) {
                return false;
            }
        }
        return true;
    }

    // 831 obf: bootstrap.biz._kkh
    method_389(): void {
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

    // 831 obf: bootstrap.biz.toString
    toString(): string {
        if (this.field_970) {
            this.method_170 = this.effectList$0.join('');
            this.field_970 = false;
        }
        return this.method_170;
    }

    // 831 obf: bootstrap.biz._bax
    getFlags(): Uint32Array {
        if (this.field_971) {
            this.method_389();
            this.field_971 = false;
        }
        return this.flags;
    }

    // 831 obf: bootstrap.biz._kki
    method_390(arg0: string): boolean {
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

    // 831 obf: bootstrap.biz._kkk
    method_391(arg0: number[], arg1?: boolean): EffectList {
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
            var1.field_969 = true;
        }
        return var1;
    }

    // 831 obf: bootstrap.biz.enable
    enable(arg0: number): void {
        this.effectList$0[arg0] = 1;
        this.field_970 = true;
        this.field_971 = true;
    }

    // 831 obf: bootstrap.biz.disable
    disable(arg0: number): void {
        this.effectList$0[arg0] = 0;
        this.field_970 = true;
        this.field_971 = true;
    }

    // 831 obf: bootstrap.biz._kkl
    isEnabled(arg0: number): boolean {
        if (this.effectList$0[arg0] === 1) {
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.biz._kkm
    method_386(arg0: number): boolean {
        if (this.effectList$0[arg0] === 0) {
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.biz._bfn
    method_154(): void {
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
