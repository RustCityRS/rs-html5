import type { Packet } from '../../../../bytepacking/Packet';

// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.bsz
export class BASType {
    // 831 obf: bootstrap.bsz._hf
    readonly myList: unknown;
    // 831 obf: bootstrap.bsz._he
    readonly myID: number;
    // 831 obf: bootstrap.bsz._kb
    ready: number;
    // 831 obf: bootstrap.bsz._oks
    private randomreadyanim: number[] | null;
    // 831 obf: bootstrap.bsz._okt
    private randomreadyanim_weight: number[] | null;
    // 831 obf: bootstrap.bsz._okv
    private randomreadyanim_totalweight: number;
    // 831 obf: bootstrap.bsz._okx
    private field_4153: number;
    // 831 obf: bootstrap.bsz._okz
    private field_4154: number;
    // 831 obf: bootstrap.bsz._ola
    private field_4155: number;
    // 831 obf: bootstrap.bsz._olc
    private field_4156: number;
    // 831 obf: bootstrap.bsz._ole
    private field_4157: number;
    // 831 obf: bootstrap.bsz._olg
    private field_4158: number;
    // 831 obf: bootstrap.bsz._olh
    private field_4159: number;
    // 831 obf: bootstrap.bsz._oli
    private field_4160: number;
    // 831 obf: bootstrap.bsz._olk
    private field_4161: number;
    // 831 obf: bootstrap.bsz._olm
    private field_4162: number;
    // 831 obf: bootstrap.bsz._oln
    private field_4163: number;
    // 831 obf: bootstrap.bsz._olp
    private field_4164: number;
    // 831 obf: bootstrap.bsz._olr
    private field_4165: number;
    // 831 obf: bootstrap.bsz._olt
    private field_4166: number;
    // 831 obf: bootstrap.bsz._olv
    private field_4167: number;
    // 831 obf: bootstrap.bsz._olw
    private field_4168: number;
    // 831 obf: bootstrap.bsz._olx
    private field_4169: number;
    // 831 obf: bootstrap.bsz._olz
    private field_4170: number;
    // 831 obf: bootstrap.bsz._oma
    private field_4171: number;
    // 831 obf: bootstrap.bsz._omc
    private field_4172: number;
    // 831 obf: bootstrap.bsz._omd
    private field_4173: number;
    // 831 obf: bootstrap.bsz._omf
    private field_4174: number;
    // 831 obf: bootstrap.bsz._omh
    private field_4175: number;
    // 831 obf: bootstrap.bsz._omj
    private field_4176: number;
    // 831 obf: bootstrap.bsz._omk
    field_4177: number;
    // 831 obf: bootstrap.bsz._omm
    field_3107: number;
    // 831 obf: bootstrap.bsz._omn
    field_3074: number;
    // 831 obf: bootstrap.bsz._omp
    field_3094: boolean;
    // 831 obf: bootstrap.bsz.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('653 ');
        }
        this.myList = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.field_4153 = -1;
        this.field_4154 = -1;
        this.field_4155 = -1;
        this.field_4156 = -1;
        this.field_4157 = -1;
        this.field_4158 = -1;
        this.field_4159 = -1;
        this.field_4160 = -1;
        this.field_4161 = -1;
        this.field_4162 = -1;
        this.field_4163 = -1;
        this.field_4164 = -1;
        this.field_4165 = -1;
        this.field_4166 = -1;
        this.field_4167 = -1;
        this.field_4168 = -1;
        this.field_4169 = -1;
        this.field_4170 = -1;
        this.field_4171 = -1;
        this.field_4172 = -1;
        this.field_4173 = 0;
        this.field_4174 = 0;
        this.field_4175 = 0;
        this.field_4176 = 0;
        this.field_4177 = -1;
        this.field_3107 = -1;
        this.field_3074 = -1;
        this.field_3094 = true;
    }

    // 831 obf: bootstrap.bsz._omq
    method_2710(): number {
        return this.ready;
    }

    // 831 obf: bootstrap.bsz._oms
    method_2708(): number[] | null {
        return this.randomreadyanim;
    }

    // 831 obf: bootstrap.bsz._omt
    method_2709(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 831 obf: bootstrap.bsz._omv
    method_1713(): number {
        return this.field_4153;
    }

    // 831 obf: bootstrap.bsz._omw
    method_1714(): number {
        return this.field_4154;
    }

    // 831 obf: bootstrap.bsz._omx
    method_1715(): number {
        return this.field_4155;
    }

    // 831 obf: bootstrap.bsz._omz
    method_1716(): number {
        return this.field_4156;
    }

    // 831 obf: bootstrap.bsz._onb
    method_1717(): number {
        return this.field_4157;
    }

    // 831 obf: bootstrap.bsz._ond
    method_1718(): number {
        return this.field_4158;
    }

    // 831 obf: bootstrap.bsz._onf
    method_1727(): number {
        return this.field_4159;
    }

    // 831 obf: bootstrap.bsz._onh
    method_1728(): number {
        return this.field_4160;
    }

    // 831 obf: bootstrap.bsz._onj
    method_1719(): number {
        return this.field_4161;
    }

    // 831 obf: bootstrap.bsz._onk
    method_1720(): number {
        return this.field_4162;
    }

    // 831 obf: bootstrap.bsz._onm
    method_1721(): number {
        return this.field_4163;
    }

    // 831 obf: bootstrap.bsz._onn
    method_1722(): number {
        return this.field_4164;
    }

    // 831 obf: bootstrap.bsz._onp
    method_1729(): number {
        return this.field_4165;
    }

    // 831 obf: bootstrap.bsz._onq
    method_1730(): number {
        return this.field_4166;
    }

    // 831 obf: bootstrap.bsz._onr
    method_1723(): number {
        return this.field_4167;
    }

    // 831 obf: bootstrap.bsz._ont
    method_1724(): number {
        return this.field_4168;
    }

    // 831 obf: bootstrap.bsz._onu
    method_1725(): number {
        return this.field_4169;
    }

    // 831 obf: bootstrap.bsz._onw
    method_1726(): number {
        return this.field_4170;
    }

    // 831 obf: bootstrap.bsz._onx
    method_1731(): number {
        return this.field_4171;
    }

    // 831 obf: bootstrap.bsz._onz
    method_1732(): number {
        return this.field_4172;
    }

    // 831 obf: bootstrap.bsz._oob
    method_1709(): number {
        return this.field_4173;
    }

    // 831 obf: bootstrap.bsz._ood
    method_1710(): number {
        return this.field_4174;
    }

    // 831 obf: bootstrap.bsz._oof
    method_1711(): number {
        return this.field_4175;
    }

    // 831 obf: bootstrap.bsz._ooh
    method_1712(): number {
        return this.field_4176;
    }

    // 831 obf: bootstrap.bsz._fzj
    method_1672(): number {
        return this.field_3074;
    }

    // 831 obf: bootstrap.bsz.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('654 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1983(arg0, var1);
        }
    }

    // 831 obf: bootstrap.bsz._zb
    method_1983(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.field_4155 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_4167 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.field_4168 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.field_4169 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.field_4170 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.field_4161 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.field_4162 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.field_4163 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.field_4164 = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.field_4173 = arg0.g1() * 4;
            this.field_4174 = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.method_226();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.method_226();
        } else if (arg1 === 33) {
            arg0.method_227();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.method_226();
        } else if (arg1 === 36) {
            arg0.method_227();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.field_4153 = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.field_4154 = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.field_4156 = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.field_4157 = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.field_4158 = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_4177 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_3107 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.field_3074 = arg0.method_226();
        } else if (arg1 === 46) {
            this.field_4171 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_4172 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_4165 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_4166 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_4159 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_4160 = arg0.gSmart2or4null();
        } else if (arg1 === 52) {
            const var3 = arg0.g1();
            this.randomreadyanim = new Array<number>(var3);
            this.randomreadyanim_weight = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.randomreadyanim[var4] = arg0.gSmart2or4null();
                const var5 = arg0.g1();
                this.randomreadyanim_weight[var4] = var5;
                this.randomreadyanim_totalweight += var5;
            }
        } else if (arg1 === 53) {
            this.field_3094 = false;
        } else if (arg1 === 54) {
            this.field_4175 = arg0.g1() << 2;
            this.field_4176 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 831 obf: bootstrap.bsz._ooi
    method_1708(): number {
        if (this.ready !== -1) {
            return this.ready;
        }
        if (this.randomreadyanim !== null) {
            let var1 = Math.floor(Math.random() * this.randomreadyanim_totalweight);
            let var2 = 0;
            while (var1 >= this.randomreadyanim_weight![var2]) {
                var1 -= this.randomreadyanim_weight![var2];
                var2++;
            }
            return this.randomreadyanim[var2];
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
