import type { Packet } from '../../bytepacking/Packet';
// 858 obf: bootstrap.de.a
let method_2909: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 858 obf: bootstrap.de.g
const field_2598 = 0;
// 858 obf: bootstrap.de.h
const field_2599 = 1;
// 858 obf: bootstrap.de.j
const field_2600 = 0;
// 858 obf: bootstrap.de.k
const field_2601 = 1;
// 858 obf: bootstrap.de.i
const field_2602 = 2;
// 858 obf: bootstrap.de.m
const field_2603 = -2;
// 858 obf: bootstrap.de.e
const field_2604 = -1;
// 858 obf: bootstrap.de.c
const field_2605 = -1;
// 858 obf: bootstrap.de.d
const field_2606 = 2048 / (2 * Math.PI);
// 858 obf: bootstrap.de
export class ParticleEmitterRaw {
    // 858 obf: bootstrap.de._gz
    myID: unknown;
    // 858 obf: bootstrap.de.type
    type: number;
    // 858 obf: bootstrap.de._ilt
    field_43!: number;
    // 858 obf: bootstrap.de._ilv
    field_44!: number;
    // 858 obf: bootstrap.de._ilw
    field_45!: number;
    // 858 obf: bootstrap.de._ilx
    field_46!: number;
    // 858 obf: bootstrap.de._vp
    field_47: number;
    // 858 obf: bootstrap.de._ilz
    field_48!: number;
    // 858 obf: bootstrap.de._imb
    field_49!: number;
    // 858 obf: bootstrap.de._iid
    field_50: number;
    // 858 obf: bootstrap.de._iie
    field_51: number | undefined;
    // 858 obf: bootstrap.de._iig
    field_52: number | undefined;
    // 858 obf: bootstrap.de._iii
    field_53: number;
    // 858 obf: bootstrap.de._imc
    field_54!: number;
    // 858 obf: bootstrap.de._imd
    field_55!: number;
    // 858 obf: bootstrap.de._iij
    field_56: number | undefined;
    // 858 obf: bootstrap.de._iik
    field_57: number;
    // 858 obf: bootstrap.de._ime
    field_58!: number;
    // 858 obf: bootstrap.de._imf
    field_59!: number;
    // 858 obf: bootstrap.de._iil
    field_60: boolean;
    // 858 obf: bootstrap.de._iim
    field_61: number | undefined;
    // 858 obf: bootstrap.de._iio
    field_62: number;
    // 858 obf: bootstrap.de._iiq
    field_63: number;
    // 858 obf: bootstrap.de._iis
    field_64: number;
    // 858 obf: bootstrap.de._imi
    field_65!: number;
    // 858 obf: bootstrap.de._imk
    field_66!: number;
    // 858 obf: bootstrap.de._iml
    field_67!: number;
    // 858 obf: bootstrap.de._imn
    field_68!: number;
    // 858 obf: bootstrap.de._iiu
    field_69: number;
    // 858 obf: bootstrap.de._iiv
    field_70: number;
    // 858 obf: bootstrap.de._iix
    field_71: number;
    // 858 obf: bootstrap.de._iiz
    field_72: boolean;
    // 858 obf: bootstrap.de.loop
    loop: boolean;
    // 858 obf: bootstrap.de._ija
    field_73: number;
    // 858 obf: bootstrap.de._eml
    field_74: number;
    // 858 obf: bootstrap.de._ijc
    field_75: number;
    // 858 obf: bootstrap.de._ijd
    field_76: boolean;
    // 858 obf: bootstrap.de._ije
    field_77: number;
    // 858 obf: bootstrap.de._ijf
    field_78: number;
    // 858 obf: bootstrap.de._ijh
    field_79: number;
    // 858 obf: bootstrap.de._ijj
    field_80: number;
    // 858 obf: bootstrap.de._ijl
    field_81: number;
    // 858 obf: bootstrap.de._ijm
    field_82: boolean;
    // 858 obf: bootstrap.de._ijo
    field_83: boolean;
    // 858 obf: bootstrap.de._ijq
    field_84: boolean;
    // 858 obf: bootstrap.de._ijs
    field_85: boolean;
    // 858 obf: bootstrap.de._iju
    field_86: number[] | undefined;

    // 858 obf: bootstrap.de.<init>
    constructor(arg0: Packet);
    // 858 obf: bootstrap.de.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1149 ');
        }
        this.type = field_2598;

        this.field_47 = field_2600;

        this.field_50 = field_2600;
        this.field_51 = undefined;
        this.field_52 = undefined;
        this.field_53 = 100;

        this.field_56 = undefined;
        this.field_57 = 100;

        this.field_60 = true;
        this.field_61 = undefined;
        this.field_62 = 100;
        this.field_63 = 100;
        this.field_64 = -1;

        this.field_69 = -2;
        this.field_70 = -2;
        this.field_71 = 0;
        this.field_72 = true;
        this.loop = true;
        this.field_73 = -1;
        this.field_74 = -1;
        this.field_75 = 0;
        this.field_76 = true;
        this.field_77 = 0;
        this.field_78 = 0;
        this.field_79 = 0;
        this.field_80 = 0;
        this.field_81 = 0;
        this.field_82 = true;
        this.field_83 = false;
        this.field_84 = true;
        this.field_85 = false;
        this.field_86 = undefined;

        method_2909.call(this, arg0);
    }

    // 858 obf: bootstrap.de._ijv
    method_41(): number {
        return this.field_43;
    }

    // 858 obf: bootstrap.de._ijw
    method_42(): number {
        return this.field_44;
    }

    // 858 obf: bootstrap.de._ijx
    method_43(): number {
        return this.field_45;
    }

    // 858 obf: bootstrap.de._ijy
    method_44(): number {
        return this.field_46;
    }

    // 858 obf: bootstrap.de._ijz
    method_45(): number {
        return this.field_48;
    }

    // 858 obf: bootstrap.de._ika
    method_46(): number {
        return this.field_49;
    }

    // 858 obf: bootstrap.de._ikb
    method_47(): number {
        return this.field_50;
    }

    // 858 obf: bootstrap.de._ikc
    method_48(): number | undefined {
        return this.field_51;
    }

    // 858 obf: bootstrap.de._ikd
    method_49(): number | undefined {
        return this.field_52;
    }

    // 858 obf: bootstrap.de._ikf
    method_50(): number {
        return this.field_53;
    }

    // 858 obf: bootstrap.de._ikh
    method_51(): number {
        return this.field_54;
    }

    // 858 obf: bootstrap.de._iki
    method_52(): number {
        return this.field_55;
    }

    // 858 obf: bootstrap.de._ikj
    method_53(): number | undefined {
        return this.field_56;
    }

    // 858 obf: bootstrap.de._ikk
    method_54(): number {
        return this.field_57;
    }

    // 858 obf: bootstrap.de._ikm
    method_55(): number {
        return this.field_58;
    }

    // 858 obf: bootstrap.de._ikn
    method_56(): number {
        return this.field_59;
    }

    // 858 obf: bootstrap.de._ikp
    method_57(): boolean {
        return this.field_60;
    }

    // 858 obf: bootstrap.de._ikr
    method_58(): number | undefined {
        return this.field_61;
    }

    // 858 obf: bootstrap.de._iks
    method_59(): number {
        return this.field_62;
    }

    // 858 obf: bootstrap.de._iku
    method_60(): number {
        return this.field_63;
    }

    // 858 obf: bootstrap.de._ikv
    getMaterial(): number {
        return this.field_64;
    }

    // 858 obf: bootstrap.de._ikx
    method_61(): number {
        return this.field_65;
    }

    // 858 obf: bootstrap.de._iky
    method_62(): number {
        return this.field_66;
    }

    // 858 obf: bootstrap.de._ikz
    method_63(): number {
        return this.field_67;
    }

    // 858 obf: bootstrap.de._ilb
    method_64(): number {
        return this.field_68;
    }

    // 858 obf: bootstrap.de._ild
    method_65(): number {
        return this.field_71;
    }

    // 858 obf: bootstrap.de._ile
    method_66(): boolean {
        return this.field_76;
    }

    // 858 obf: bootstrap.de._ilf
    method_67(): number {
        return this.field_80;
    }

    // 858 obf: bootstrap.de._ilh
    method_68(): number {
        return this.field_81;
    }

    // 858 obf: bootstrap.de._ilj
    method_69(): number {
        return this.field_77;
    }

    // 858 obf: bootstrap.de._ill
    method_70(): number {
        return this.field_78;
    }

    // 858 obf: bootstrap.de._iln
    method_71(): number {
        return this.field_79;
    }

    // 858 obf: bootstrap.de._ilp
    method_72(): boolean {
        return this.field_82;
    }

    // 858 obf: bootstrap.de._ilq
    method_73(): boolean {
        return this.field_85;
    }

    // 858 obf: bootstrap.de._ils
    method_74(): number[] | undefined {
        return this.field_86;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.de.a
method_2909 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_43 = arg0.g2() / field_2606;
            this.field_44 = arg0.g2() / field_2606;
            this.field_45 = arg0.g2() / field_2606;
            this.field_46 = arg0.g2() / field_2606;
        } else if (var1 === 2) {
            this.field_47 = arg0.g1();
        } else if (var1 === 3) {
            this.field_48 = arg0.g4s();
            this.field_49 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_50 = arg0.g1();
            this.field_51 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_54 = this.field_55 = arg0.g2();
        } else if (var1 === 6) {
            this.field_58 = arg0.g4s();
            this.field_59 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_65 = arg0.g2();
            this.field_66 = arg0.g2();
        } else if (var1 === 8) {
            this.field_67 = arg0.g2();
            this.field_68 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_86 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_86[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_69 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_70 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_71 = arg0.g2();
        } else if (var1 === 15) {
            this.field_64 = arg0.g2();
        } else if (var1 === 16) {
            this.field_72 = arg0.g1() === 1;
            this.field_73 = arg0.g2();
            this.field_74 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_61 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_75 = arg0.g1();
        } else if (var1 === 20) {
            this.field_62 = arg0.g1();
        } else if (var1 === 21) {
            this.field_63 = arg0.g1();
        } else if (var1 === 22) {
            this.field_52 = arg0.g4s();
            if (this.field_52 === -1) {
                this.field_52 = undefined;
            }
        } else if (var1 === 23) {
            this.field_53 = arg0.g1();
        } else if (var1 === 24) {
            this.field_60 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_76 = false;
        } else if (var1 === 27) {
            this.field_56 = arg0.g2();
        } else if (var1 === 28) {
            this.field_57 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_80 = this.field_81 = arg0.g2s() / field_2606;
            } else {
                this.field_80 = arg0.g2s() / field_2606;
                this.field_81 = arg0.g2s() / field_2606;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_54 = arg0.g2();
            this.field_55 = arg0.g2();
        } else if (var1 === 32) {
            this.field_82 = false;
        } else if (var1 === 33) {
            this.field_83 = true;
        } else if (var1 === 34) {
            this.field_84 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_77 = this.field_78 = arg0.g2s() / field_2606;
            } else {
                this.field_77 = arg0.g2s() / field_2606;
                this.field_78 = arg0.g2s() / field_2606;
                this.field_79 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_85 = true;
        } else {
            throw new Error('1150 ' + var1);
        }
    }
};
