import type { Packet } from '../../bytepacking/Packet';
// 831 obf: d.edd.a
let method_6323: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 831 obf: d.edd.g
const field_8334 = 0;
// 831 obf: d.edd.h
const field_8335 = 1;
// 831 obf: d.edd.j
const field_8336 = 0;
// 831 obf: d.edd.k
const field_8337 = 1;
// 831 obf: d.edd.i
const field_8338 = 2;
// 831 obf: d.edd.l
const field_8339 = -2;
// 831 obf: d.edd.e
const field_8340 = -1;
// 831 obf: d.edd.d
const field_8341 = -1;
// 831 obf: d.edd.c
const field_8342 = 2048 / (2 * Math.PI);
// 831 obf: d.edd
export class ParticleEmitterRaw {
    // 831 obf: d.edd._he
    myID: unknown;
    // 831 obf: d.edd.type
    readonly type: number;
    // 831 obf: d.edd._nvn
    field_7700!: number;
    // 831 obf: d.edd._nvq
    field_7701!: number;
    // 831 obf: d.edd._nvr
    field_7702!: number;
    // 831 obf: d.edd._nvs
    field_7703!: number;
    // 831 obf: d.edd._bat
    field_7704: number;
    // 831 obf: d.edd._lat
    field_7505!: number;
    // 831 obf: d.edd._lav
    field_7506!: number;
    // 831 obf: d.edd._nta
    field_7705: number;
    // 831 obf: d.edd._ntc
    field_7706: number | undefined;
    // 831 obf: d.edd._law
    field_7507: number | undefined;
    // 831 obf: d.edd._lax
    field_7508: number;
    // 831 obf: d.edd._lbc
    field_7511!: number;
    // 831 obf: d.edd._lbe
    field_7512!: number;
    // 831 obf: d.edd._lbf
    field_7513: number | undefined;
    // 831 obf: d.edd._lbh
    field_7514: number;
    // 831 obf: d.edd._nvu
    field_7707!: number;
    // 831 obf: d.edd._nvv
    field_7708!: number;
    // 831 obf: d.edd._ntd
    field_7709: boolean;
    // 831 obf: d.edd._ntf
    field_7710: number | undefined;
    // 831 obf: d.edd._ntg
    field_7711: number;
    // 831 obf: d.edd._lbp
    field_7520: number;
    // 831 obf: d.edd._cnm
    field_7556: number;
    // 831 obf: d.edd._laq
    field_7503!: number;
    // 831 obf: d.edd._las
    field_7504!: number;
    // 831 obf: d.edd._nvw
    field_7712!: number;
    // 831 obf: d.edd._nvx
    field_7713!: number;
    // 831 obf: d.edd._nth
    field_7714: number;
    // 831 obf: d.edd._nti
    field_7715: number;
    // 831 obf: d.edd._lap
    field_7502: number;
    // 831 obf: d.edd._ntj
    field_7716: boolean;
    // 831 obf: d.edd.loop
    loop: boolean;
    // 831 obf: d.edd._ntk
    field_7717: number;
    // 831 obf: d.edd._gen
    field_7573: number;
    // 831 obf: d.edd._ntm
    field_7718: number;
    // 831 obf: d.edd._ntn
    field_7719: boolean;
    // 831 obf: d.edd._lby
    field_7526: number;
    // 831 obf: d.edd._lbz
    field_7527: number;
    // 831 obf: d.edd._lca
    field_7528: number;
    // 831 obf: d.edd._lbu
    field_7524: number;
    // 831 obf: d.edd._lbw
    field_7525: number;
    // 831 obf: d.edd._nto
    field_7720: boolean;
    // 831 obf: d.edd._ntq
    field_7721: boolean;
    // 831 obf: d.edd._nts
    field_7722: boolean;
    // 831 obf: d.edd._ilu
    field_7523: boolean;
    // 831 obf: d.edd._ldb
    field_7495: number[] | undefined;

    // 831 obf: d.edd.<init>
    constructor(arg0: Packet);
    // 831 obf: d.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_8334;

        this.field_7704 = field_8336;

        this.field_7705 = field_8336;
        this.field_7706 = undefined;
        this.field_7507 = undefined;
        this.field_7508 = 100;

        this.field_7513 = undefined;
        this.field_7514 = 100;

        this.field_7709 = true;
        this.field_7710 = undefined;
        this.field_7711 = 100;
        this.field_7520 = 100;
        this.field_7556 = -1;

        this.field_7714 = -2;
        this.field_7715 = -2;
        this.field_7502 = 0;
        this.field_7716 = true;
        this.loop = true;
        this.field_7717 = -1;
        this.field_7573 = -1;
        this.field_7718 = 0;
        this.field_7719 = true;
        this.field_7526 = 0;
        this.field_7527 = 0;
        this.field_7528 = 0;
        this.field_7524 = 0;
        this.field_7525 = 0;
        this.field_7720 = true;
        this.field_7721 = false;
        this.field_7722 = true;
        this.field_7523 = false;
        this.field_7495 = undefined;

        method_6323.call(this, arg0);
    }

    // 831 obf: d.edd._ntu
    method_5833(): number {
        return this.field_7700;
    }

    // 831 obf: d.edd._ntw
    method_5834(): number {
        return this.field_7701;
    }

    // 831 obf: d.edd._ntx
    method_5835(): number {
        return this.field_7702;
    }

    // 831 obf: d.edd._ntz
    method_5836(): number {
        return this.field_7703;
    }

    // 831 obf: d.edd._nua
    method_5837(): number {
        return this.field_7505;
    }

    // 831 obf: d.edd._nub
    method_5838(): number {
        return this.field_7506;
    }

    // 831 obf: d.edd._nud
    method_5839(): number {
        return this.field_7705;
    }

    // 831 obf: d.edd._nue
    method_5840(): number | undefined {
        return this.field_7706;
    }

    // 831 obf: d.edd._ldq
    method_5531(): number | undefined {
        return this.field_7507;
    }

    // 831 obf: d.edd._lds
    method_5532(): number {
        return this.field_7508;
    }

    // 831 obf: d.edd._leb
    method_5538(): number {
        return this.field_7511;
    }

    // 831 obf: d.edd._led
    method_5539(): number {
        return this.field_7512;
    }

    // 831 obf: d.edd._ldy
    method_5536(): number | undefined {
        return this.field_7513;
    }

    // 831 obf: d.edd._lea
    method_5537(): number {
        return this.field_7514;
    }

    // 831 obf: d.edd._nug
    method_5841(): number {
        return this.field_7707;
    }

    // 831 obf: d.edd._nui
    method_5842(): number {
        return this.field_7708;
    }

    // 831 obf: d.edd._nuk
    method_5843(): boolean {
        return this.field_7709;
    }

    // 831 obf: d.edd._nul
    method_5844(): number | undefined {
        return this.field_7710;
    }

    // 831 obf: d.edd._nuo
    method_5845(): number {
        return this.field_7711;
    }

    // 831 obf: d.edd._lei
    method_5543(): number {
        return this.field_7520;
    }

    // 831 obf: d.edd._nuq
    getMaterial(): number {
        return this.field_7556;
    }

    // 831 obf: d.edd._nur
    method_5846(): number {
        return this.field_7503;
    }

    // 831 obf: d.edd._nus
    method_5847(): number {
        return this.field_7504;
    }

    // 831 obf: d.edd._nuu
    method_5848(): number {
        return this.field_7712;
    }

    // 831 obf: d.edd._nuw
    method_5849(): number {
        return this.field_7713;
    }

    // 831 obf: d.edd._ldk
    method_5528(): number {
        return this.field_7502;
    }

    // 831 obf: d.edd._nuy
    method_5850(): boolean {
        return this.field_7719;
    }

    // 831 obf: d.edd._nva
    method_5851(): number {
        return this.field_7524;
    }

    // 831 obf: d.edd._nvc
    method_5852(): number {
        return this.field_7525;
    }

    // 831 obf: d.edd._nvd
    method_5853(): number {
        return this.field_7526;
    }

    // 831 obf: d.edd._nve
    method_5854(): number {
        return this.field_7527;
    }

    // 831 obf: d.edd._nvg
    method_5855(): number {
        return this.field_7528;
    }

    // 831 obf: d.edd._nvi
    method_5856(): boolean {
        return this.field_7720;
    }

    // 831 obf: d.edd._nvj
    method_5857(): boolean {
        return this.field_7523;
    }

    // 831 obf: d.edd._nvl
    method_5858(): number[] | undefined {
        return this.field_7495;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.edd.a
method_6323 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7700 = arg0.g2() / field_8342;
            this.field_7701 = arg0.g2() / field_8342;
            this.field_7702 = arg0.g2() / field_8342;
            this.field_7703 = arg0.g2() / field_8342;
        } else if (var1 === 2) {
            this.field_7704 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7505 = arg0.g4s();
            this.field_7506 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7705 = arg0.g1();
            this.field_7706 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7511 = this.field_7512 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7707 = arg0.g4s();
            this.field_7708 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7503 = arg0.g2();
            this.field_7504 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7712 = arg0.g2();
            this.field_7713 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7495 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7495[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7714 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7715 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7502 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7556 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7716 = arg0.g1() === 1;
            this.field_7717 = arg0.g2();
            this.field_7573 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7710 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7718 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7711 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7520 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7507 = arg0.g4s();
            if (this.field_7507 === -1) {
                this.field_7507 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7508 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7709 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7719 = false;
        } else if (var1 === 27) {
            this.field_7513 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7514 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_7524 = this.field_7525 = arg0.g2s() / field_8342;
            } else {
                this.field_7524 = arg0.g2s() / field_8342;
                this.field_7525 = arg0.g2s() / field_8342;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7511 = arg0.g2();
            this.field_7512 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7720 = false;
        } else if (var1 === 33) {
            this.field_7721 = true;
        } else if (var1 === 34) {
            this.field_7722 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7526 = this.field_7527 = arg0.g2s() / field_8342;
            } else {
                this.field_7526 = arg0.g2s() / field_8342;
                this.field_7527 = arg0.g2s() / field_8342;
                this.field_7528 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7523 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
