import type { Packet } from '../../../../bytepacking/Packet';

// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.bno
export class BASType {
    // 822 obf: bootstrap.bno._hg
    readonly myList: unknown;
    // 822 obf: bootstrap.bno._he
    readonly myID: number;
    // 822 obf: bootstrap.bno._kb
    ready: number;
    // 822 obf: bootstrap.bno._oer
    private randomreadyanim: number[] | null;
    // 822 obf: bootstrap.bno._oet
    private randomreadyanim_weight: number[] | null;
    // 822 obf: bootstrap.bno._oev
    private randomreadyanim_totalweight: number;
    // 822 obf: bootstrap.bno._oew
    private field_4110: number;
    // 822 obf: bootstrap.bno._oey
    private field_4111: number;
    // 822 obf: bootstrap.bno._oez
    private field_4112: number;
    // 822 obf: bootstrap.bno._ofa
    private field_4113: number;
    // 822 obf: bootstrap.bno._ofb
    private field_4114: number;
    // 822 obf: bootstrap.bno._ofd
    private field_4115: number;
    // 822 obf: bootstrap.bno._ofe
    private field_4116: number;
    // 822 obf: bootstrap.bno._ofg
    private field_4117: number;
    // 822 obf: bootstrap.bno._ofh
    private field_4118: number;
    // 822 obf: bootstrap.bno._ofj
    private field_4119: number;
    // 822 obf: bootstrap.bno._ofk
    private field_4120: number;
    // 822 obf: bootstrap.bno._ofm
    private field_4121: number;
    // 822 obf: bootstrap.bno._ofo
    private field_4122: number;
    // 822 obf: bootstrap.bno._ofq
    private field_4123: number;
    // 822 obf: bootstrap.bno._ofs
    private field_4124: number;
    // 822 obf: bootstrap.bno._ofu
    private field_4125: number;
    // 822 obf: bootstrap.bno._ofw
    private field_4126: number;
    // 822 obf: bootstrap.bno._ofx
    private field_4127: number;
    // 822 obf: bootstrap.bno._ofz
    private field_4128: number;
    // 822 obf: bootstrap.bno._ogb
    private field_4129: number;
    // 822 obf: bootstrap.bno._ogd
    private field_4130: number;
    // 822 obf: bootstrap.bno._oge
    private field_4131: number;
    // 822 obf: bootstrap.bno._ogf
    private field_4132: number;
    // 822 obf: bootstrap.bno._ogg
    private field_4133: number;
    // 822 obf: bootstrap.bno._ogh
    field_4134: number;
    // 822 obf: bootstrap.bno._ogj
    field_2965: number;
    // 822 obf: bootstrap.bno._ogk
    field_2932: number;
    // 822 obf: bootstrap.bno._ogl
    field_2952: boolean;
    // 822 obf: bootstrap.bno.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1390 ');
        }
        this.myList = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.field_4110 = -1;
        this.field_4111 = -1;
        this.field_4112 = -1;
        this.field_4113 = -1;
        this.field_4114 = -1;
        this.field_4115 = -1;
        this.field_4116 = -1;
        this.field_4117 = -1;
        this.field_4118 = -1;
        this.field_4119 = -1;
        this.field_4120 = -1;
        this.field_4121 = -1;
        this.field_4122 = -1;
        this.field_4123 = -1;
        this.field_4124 = -1;
        this.field_4125 = -1;
        this.field_4126 = -1;
        this.field_4127 = -1;
        this.field_4128 = -1;
        this.field_4129 = -1;
        this.field_4130 = 0;
        this.field_4131 = 0;
        this.field_4132 = 0;
        this.field_4133 = 0;
        this.field_4134 = -1;
        this.field_2965 = -1;
        this.field_2932 = -1;
        this.field_2952 = true;
    }

    // 822 obf: bootstrap.bno._ogn
    method_3948(): number {
        return this.ready;
    }

    // 822 obf: bootstrap.bno._ogo
    method_3946(): number[] | null {
        return this.randomreadyanim;
    }

    // 822 obf: bootstrap.bno._ogq
    method_3947(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 822 obf: bootstrap.bno._ogr
    method_1716(): number {
        return this.field_4110;
    }

    // 822 obf: bootstrap.bno._ogs
    method_1717(): number {
        return this.field_4111;
    }

    // 822 obf: bootstrap.bno._ogu
    method_1718(): number {
        return this.field_4112;
    }

    // 822 obf: bootstrap.bno._ogw
    method_1719(): number {
        return this.field_4113;
    }

    // 822 obf: bootstrap.bno._ogy
    method_1720(): number {
        return this.field_4114;
    }

    // 822 obf: bootstrap.bno._oha
    method_1721(): number {
        return this.field_4115;
    }

    // 822 obf: bootstrap.bno._ohc
    method_1730(): number {
        return this.field_4116;
    }

    // 822 obf: bootstrap.bno._ohe
    method_1731(): number {
        return this.field_4117;
    }

    // 822 obf: bootstrap.bno._ohf
    method_1722(): number {
        return this.field_4118;
    }

    // 822 obf: bootstrap.bno._ohg
    method_1723(): number {
        return this.field_4119;
    }

    // 822 obf: bootstrap.bno._ohi
    method_1724(): number {
        return this.field_4120;
    }

    // 822 obf: bootstrap.bno._ohj
    method_1725(): number {
        return this.field_4121;
    }

    // 822 obf: bootstrap.bno._ohk
    method_1732(): number {
        return this.field_4122;
    }

    // 822 obf: bootstrap.bno._ohl
    method_1733(): number {
        return this.field_4123;
    }

    // 822 obf: bootstrap.bno._ohm
    method_1726(): number {
        return this.field_4124;
    }

    // 822 obf: bootstrap.bno._ohn
    method_1727(): number {
        return this.field_4125;
    }

    // 822 obf: bootstrap.bno._oho
    method_1728(): number {
        return this.field_4126;
    }

    // 822 obf: bootstrap.bno._ohq
    method_1729(): number {
        return this.field_4127;
    }

    // 822 obf: bootstrap.bno._ohr
    method_1734(): number {
        return this.field_4128;
    }

    // 822 obf: bootstrap.bno._oht
    method_1735(): number {
        return this.field_4129;
    }

    // 822 obf: bootstrap.bno._ohu
    method_1712(): number {
        return this.field_4130;
    }

    // 822 obf: bootstrap.bno._ohw
    method_1713(): number {
        return this.field_4131;
    }

    // 822 obf: bootstrap.bno._ohx
    method_1714(): number {
        return this.field_4132;
    }

    // 822 obf: bootstrap.bno._ohy
    method_1715(): number {
        return this.field_4133;
    }

    // 822 obf: bootstrap.bno._fyl
    method_1665(): number {
        return this.field_2932;
    }

    // 822 obf: bootstrap.bno.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1391 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2447(arg0, var1);
        }
    }

    // 822 obf: bootstrap.bno._ye
    method_2447(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.field_4112 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_4124 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.field_4125 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.field_4126 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.field_4127 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.field_4118 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.field_4119 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.field_4120 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.field_4121 = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.field_4130 = arg0.g1() * 4;
            this.field_4131 = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.method_116();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.method_116();
        } else if (arg1 === 33) {
            arg0.method_572();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.method_116();
        } else if (arg1 === 36) {
            arg0.method_572();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.field_4110 = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.field_4111 = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.field_4113 = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.field_4114 = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.field_4115 = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_4134 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_2965 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.field_2932 = arg0.method_116();
        } else if (arg1 === 46) {
            this.field_4128 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_4129 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_4122 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_4123 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_4116 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_4117 = arg0.gSmart2or4null();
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
            this.field_2952 = false;
        } else if (arg1 === 54) {
            this.field_4132 = arg0.g1() << 2;
            this.field_4133 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 822 obf: bootstrap.bno._oia
    method_1711(): number {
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
