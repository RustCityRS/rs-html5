import type { Packet } from '../../bytepacking/Packet';
// 858 obf: f.edd.a
let method_5147: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 858 obf: f.edd.g
const field_6546 = 0;
// 858 obf: f.edd.h
const field_6547 = 1;
// 858 obf: f.edd.j
const field_6548 = 0;
// 858 obf: f.edd.k
const field_6549 = 1;
// 858 obf: f.edd.i
const field_6550 = 2;
// 858 obf: f.edd.l
const field_6551 = -2;
// 858 obf: f.edd.e
const field_6552 = -1;
// 858 obf: f.edd.d
const field_6553 = -1;
// 858 obf: f.edd.c
const field_6554 = 2048 / (2 * Math.PI);
// 858 obf: f.edd
export class ParticleEmitterRaw {
    // 858 obf: f.edd._hw
    myID: unknown;
    // 858 obf: f.edd.type
    readonly type: number;
    // 858 obf: f.edd._nvn
    field_5912!: number;
    // 858 obf: f.edd._nvq
    field_5913!: number;
    // 858 obf: f.edd._nvr
    field_5914!: number;
    // 858 obf: f.edd._nvs
    field_5915!: number;
    // 858 obf: f.edd._bat
    field_5916: number;
    // 858 obf: f.edd._lat
    field_5712!: number;
    // 858 obf: f.edd._lav
    field_5713!: number;
    // 858 obf: f.edd._nta
    field_5917: number;
    // 858 obf: f.edd._ntc
    field_5918: number | undefined;
    // 858 obf: f.edd._law
    field_5714: number | undefined;
    // 858 obf: f.edd._lax
    field_5715: number;
    // 858 obf: f.edd._lbc
    field_5718!: number;
    // 858 obf: f.edd._lbe
    field_5719!: number;
    // 858 obf: f.edd._lbf
    field_5720: number | undefined;
    // 858 obf: f.edd._lbh
    field_5721: number;
    // 858 obf: f.edd._nvu
    field_5919!: number;
    // 858 obf: f.edd._nvv
    field_5920!: number;
    // 858 obf: f.edd._ntd
    field_5921: boolean;
    // 858 obf: f.edd._ntf
    field_5922: number | undefined;
    // 858 obf: f.edd._ntg
    field_5923: number;
    // 858 obf: f.edd._lbp
    field_5727: number;
    // 858 obf: f.edd._cnm
    field_5763: number;
    // 858 obf: f.edd._laq
    field_5710!: number;
    // 858 obf: f.edd._las
    field_5711!: number;
    // 858 obf: f.edd._nvw
    field_5924!: number;
    // 858 obf: f.edd._nvx
    field_5925!: number;
    // 858 obf: f.edd._nth
    field_5926: number;
    // 858 obf: f.edd._nti
    field_5927: number;
    // 858 obf: f.edd._lap
    field_5709: number;
    // 858 obf: f.edd._ntj
    field_5928: boolean;
    // 858 obf: f.edd.loop
    loop: boolean;
    // 858 obf: f.edd._ntk
    field_5929: number;
    // 858 obf: f.edd._gen
    field_5780: number;
    // 858 obf: f.edd._ntm
    field_5930: number;
    // 858 obf: f.edd._ntn
    field_5931: boolean;
    // 858 obf: f.edd._lby
    field_5733: number;
    // 858 obf: f.edd._lbz
    field_5734: number;
    // 858 obf: f.edd._lca
    field_5735: number;
    // 858 obf: f.edd._lbu
    field_5731: number;
    // 858 obf: f.edd._lbw
    field_5732: number;
    // 858 obf: f.edd._nto
    field_5932: boolean;
    // 858 obf: f.edd._ntq
    field_5933: boolean;
    // 858 obf: f.edd._nts
    field_5934: boolean;
    // 858 obf: f.edd._cyg
    field_5730: boolean;
    // 858 obf: f.edd._ldb
    field_5702: number[] | undefined;

    // 858 obf: f.edd.<init>
    constructor(arg0: Packet);
    // 858 obf: f.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_6546;

        this.field_5916 = field_6548;

        this.field_5917 = field_6548;
        this.field_5918 = undefined;
        this.field_5714 = undefined;
        this.field_5715 = 100;

        this.field_5720 = undefined;
        this.field_5721 = 100;

        this.field_5921 = true;
        this.field_5922 = undefined;
        this.field_5923 = 100;
        this.field_5727 = 100;
        this.field_5763 = -1;

        this.field_5926 = -2;
        this.field_5927 = -2;
        this.field_5709 = 0;
        this.field_5928 = true;
        this.loop = true;
        this.field_5929 = -1;
        this.field_5780 = -1;
        this.field_5930 = 0;
        this.field_5931 = true;
        this.field_5733 = 0;
        this.field_5734 = 0;
        this.field_5735 = 0;
        this.field_5731 = 0;
        this.field_5732 = 0;
        this.field_5932 = true;
        this.field_5933 = false;
        this.field_5934 = true;
        this.field_5730 = false;
        this.field_5702 = undefined;

        method_5147.call(this, arg0);
    }

    // 858 obf: f.edd._ntu
    method_4657(): number {
        return this.field_5912;
    }

    // 858 obf: f.edd._ntw
    method_4658(): number {
        return this.field_5913;
    }

    // 858 obf: f.edd._ntx
    method_4659(): number {
        return this.field_5914;
    }

    // 858 obf: f.edd._ntz
    method_4660(): number {
        return this.field_5915;
    }

    // 858 obf: f.edd._nua
    method_4661(): number {
        return this.field_5712;
    }

    // 858 obf: f.edd._nub
    method_4662(): number {
        return this.field_5713;
    }

    // 858 obf: f.edd._nud
    method_4663(): number {
        return this.field_5917;
    }

    // 858 obf: f.edd._nue
    method_4664(): number | undefined {
        return this.field_5918;
    }

    // 858 obf: f.edd._ldq
    method_4349(): number | undefined {
        return this.field_5714;
    }

    // 858 obf: f.edd._lds
    method_4350(): number {
        return this.field_5715;
    }

    // 858 obf: f.edd._leb
    method_4356(): number {
        return this.field_5718;
    }

    // 858 obf: f.edd._led
    method_4357(): number {
        return this.field_5719;
    }

    // 858 obf: f.edd._ldy
    method_4354(): number | undefined {
        return this.field_5720;
    }

    // 858 obf: f.edd._lea
    method_4355(): number {
        return this.field_5721;
    }

    // 858 obf: f.edd._nug
    method_4665(): number {
        return this.field_5919;
    }

    // 858 obf: f.edd._nui
    method_4666(): number {
        return this.field_5920;
    }

    // 858 obf: f.edd._nuk
    method_4667(): boolean {
        return this.field_5921;
    }

    // 858 obf: f.edd._nul
    method_4668(): number | undefined {
        return this.field_5922;
    }

    // 858 obf: f.edd._nuo
    method_4669(): number {
        return this.field_5923;
    }

    // 858 obf: f.edd._lei
    method_4361(): number {
        return this.field_5727;
    }

    // 858 obf: f.edd._nuq
    getMaterial(): number {
        return this.field_5763;
    }

    // 858 obf: f.edd._nur
    method_4670(): number {
        return this.field_5710;
    }

    // 858 obf: f.edd._nus
    method_4671(): number {
        return this.field_5711;
    }

    // 858 obf: f.edd._nuu
    method_4672(): number {
        return this.field_5924;
    }

    // 858 obf: f.edd._nuw
    method_4673(): number {
        return this.field_5925;
    }

    // 858 obf: f.edd._ldk
    method_4346(): number {
        return this.field_5709;
    }

    // 858 obf: f.edd._nuy
    method_4674(): boolean {
        return this.field_5931;
    }

    // 858 obf: f.edd._nva
    method_4675(): number {
        return this.field_5731;
    }

    // 858 obf: f.edd._nvc
    method_4676(): number {
        return this.field_5732;
    }

    // 858 obf: f.edd._nvd
    method_4677(): number {
        return this.field_5733;
    }

    // 858 obf: f.edd._nve
    method_4678(): number {
        return this.field_5734;
    }

    // 858 obf: f.edd._nvg
    method_4679(): number {
        return this.field_5735;
    }

    // 858 obf: f.edd._nvi
    method_4680(): boolean {
        return this.field_5932;
    }

    // 858 obf: f.edd._nvj
    method_4681(): boolean {
        return this.field_5730;
    }

    // 858 obf: f.edd._nvl
    method_4682(): number[] | undefined {
        return this.field_5702;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.edd.a
method_5147 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_5912 = arg0.g2() / field_6554;
            this.field_5913 = arg0.g2() / field_6554;
            this.field_5914 = arg0.g2() / field_6554;
            this.field_5915 = arg0.g2() / field_6554;
        } else if (var1 === 2) {
            this.field_5916 = arg0.g1();
        } else if (var1 === 3) {
            this.field_5712 = arg0.g4s();
            this.field_5713 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_5917 = arg0.g1();
            this.field_5918 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_5718 = this.field_5719 = arg0.g2();
        } else if (var1 === 6) {
            this.field_5919 = arg0.g4s();
            this.field_5920 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_5710 = arg0.g2();
            this.field_5711 = arg0.g2();
        } else if (var1 === 8) {
            this.field_5924 = arg0.g2();
            this.field_5925 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_5702 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_5702[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_5926 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_5927 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_5709 = arg0.g2();
        } else if (var1 === 15) {
            this.field_5763 = arg0.g2();
        } else if (var1 === 16) {
            this.field_5928 = arg0.g1() === 1;
            this.field_5929 = arg0.g2();
            this.field_5780 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_5922 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_5930 = arg0.g1();
        } else if (var1 === 20) {
            this.field_5923 = arg0.g1();
        } else if (var1 === 21) {
            this.field_5727 = arg0.g1();
        } else if (var1 === 22) {
            this.field_5714 = arg0.g4s();
            if (this.field_5714 === -1) {
                this.field_5714 = undefined;
            }
        } else if (var1 === 23) {
            this.field_5715 = arg0.g1();
        } else if (var1 === 24) {
            this.field_5921 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_5931 = false;
        } else if (var1 === 27) {
            this.field_5720 = arg0.g2();
        } else if (var1 === 28) {
            this.field_5721 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_5731 = this.field_5732 = arg0.g2s() / field_6554;
            } else {
                this.field_5731 = arg0.g2s() / field_6554;
                this.field_5732 = arg0.g2s() / field_6554;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_5718 = arg0.g2();
            this.field_5719 = arg0.g2();
        } else if (var1 === 32) {
            this.field_5932 = false;
        } else if (var1 === 33) {
            this.field_5933 = true;
        } else if (var1 === 34) {
            this.field_5934 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_5733 = this.field_5734 = arg0.g2s() / field_6554;
            } else {
                this.field_5733 = arg0.g2s() / field_6554;
                this.field_5734 = arg0.g2s() / field_6554;
                this.field_5735 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_5730 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
