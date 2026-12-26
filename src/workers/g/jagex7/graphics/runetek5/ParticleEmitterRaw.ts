import type { Packet } from '../../bytepacking/Packet';
// 858 obf: g.flb.a
let method_5996: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 858 obf: g.flb.g
const field_7841 = 0;
// 858 obf: g.flb.h
const field_7842 = 1;
// 858 obf: g.flb.j
const field_7843 = 0;
// 858 obf: g.flb.k
const field_7844 = 1;
// 858 obf: g.flb.i
const field_7845 = 2;
// 858 obf: g.flb.l
const field_7846 = -2;
// 858 obf: g.flb.e
const field_7847 = -1;
// 858 obf: g.flb.d
const field_7848 = -1;
// 858 obf: g.flb.c
const field_7849 = 2048 / (2 * Math.PI);
// 858 obf: g.flb
export class ParticleEmitterRaw {
    // 858 obf: g.flb._hw
    myID: unknown;
    // 858 obf: g.flb.type
    readonly type: number;
    // 858 obf: g.flb._nvn
    field_7208!: number;
    // 858 obf: g.flb._nvq
    field_7209!: number;
    // 858 obf: g.flb._nvr
    field_7210!: number;
    // 858 obf: g.flb._nvs
    field_7211!: number;
    // 858 obf: g.flb._bat
    field_7186: number;
    // 858 obf: g.flb._lat
    field_7023!: number;
    // 858 obf: g.flb._lav
    field_7024!: number;
    // 858 obf: g.flb._nta
    field_7212: number;
    // 858 obf: g.flb._ntc
    field_7213: number | undefined;
    // 858 obf: g.flb._law
    field_7025: number | undefined;
    // 858 obf: g.flb._lax
    field_7026: number;
    // 858 obf: g.flb._lbc
    field_7029!: number;
    // 858 obf: g.flb._lbe
    field_7030!: number;
    // 858 obf: g.flb._lbf
    field_7031: number | undefined;
    // 858 obf: g.flb._lbh
    field_7032: number;
    // 858 obf: g.flb._nvu
    field_7214!: number;
    // 858 obf: g.flb._nvv
    field_7215!: number;
    // 858 obf: g.flb._ntd
    field_7216: boolean;
    // 858 obf: g.flb._ntf
    field_7217: number | undefined;
    // 858 obf: g.flb._ntg
    field_7218: number;
    // 858 obf: g.flb._lbp
    field_7038: number;
    // 858 obf: g.flb._cnm
    field_7219: number;
    // 858 obf: g.flb._laq
    field_7021!: number;
    // 858 obf: g.flb._las
    field_7022!: number;
    // 858 obf: g.flb._nvw
    field_7220!: number;
    // 858 obf: g.flb._nvx
    field_7221!: number;
    // 858 obf: g.flb._nth
    field_7222: number;
    // 858 obf: g.flb._nti
    field_7223: number;
    // 858 obf: g.flb._lap
    field_7020: number;
    // 858 obf: g.flb._ntj
    field_7224: boolean;
    // 858 obf: g.flb.loop
    loop: boolean;
    // 858 obf: g.flb._ntk
    field_7225: number;
    // 858 obf: g.flb._gen
    field_7138: number;
    // 858 obf: g.flb._ntm
    field_7226: number;
    // 858 obf: g.flb._ntn
    field_7227: boolean;
    // 858 obf: g.flb._lby
    field_7044: number;
    // 858 obf: g.flb._lbz
    field_7045: number;
    // 858 obf: g.flb._lca
    field_7046: number;
    // 858 obf: g.flb._lbu
    field_7042: number;
    // 858 obf: g.flb._lbw
    field_7043: number;
    // 858 obf: g.flb._nto
    field_7228: boolean;
    // 858 obf: g.flb._ntq
    field_7229: boolean;
    // 858 obf: g.flb._nts
    field_7230: boolean;
    // 858 obf: g.flb._cyg
    field_7041: boolean;
    // 858 obf: g.flb._ldb
    field_7013: number[] | undefined;

    // 858 obf: g.flb.<init>
    constructor(arg0: Packet);
    // 858 obf: g.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_7841;

        this.field_7186 = field_7843;

        this.field_7212 = field_7843;
        this.field_7213 = undefined;
        this.field_7025 = undefined;
        this.field_7026 = 100;

        this.field_7031 = undefined;
        this.field_7032 = 100;

        this.field_7216 = true;
        this.field_7217 = undefined;
        this.field_7218 = 100;
        this.field_7038 = 100;
        this.field_7219 = -1;

        this.field_7222 = -2;
        this.field_7223 = -2;
        this.field_7020 = 0;
        this.field_7224 = true;
        this.loop = true;
        this.field_7225 = -1;
        this.field_7138 = -1;
        this.field_7226 = 0;
        this.field_7227 = true;
        this.field_7044 = 0;
        this.field_7045 = 0;
        this.field_7046 = 0;
        this.field_7042 = 0;
        this.field_7043 = 0;
        this.field_7228 = true;
        this.field_7229 = false;
        this.field_7230 = true;
        this.field_7041 = false;
        this.field_7013 = undefined;

        method_5996.call(this, arg0);
    }

    // 858 obf: g.flb._ntu
    method_5567(): number {
        return this.field_7208;
    }

    // 858 obf: g.flb._ntw
    method_5568(): number {
        return this.field_7209;
    }

    // 858 obf: g.flb._ntx
    method_5569(): number {
        return this.field_7210;
    }

    // 858 obf: g.flb._ntz
    method_5570(): number {
        return this.field_7211;
    }

    // 858 obf: g.flb._nua
    method_5571(): number {
        return this.field_7023;
    }

    // 858 obf: g.flb._nub
    method_5572(): number {
        return this.field_7024;
    }

    // 858 obf: g.flb._nud
    method_5573(): number {
        return this.field_7212;
    }

    // 858 obf: g.flb._nue
    method_5574(): number | undefined {
        return this.field_7213;
    }

    // 858 obf: g.flb._ldq
    method_5288(): number | undefined {
        return this.field_7025;
    }

    // 858 obf: g.flb._lds
    method_5289(): number {
        return this.field_7026;
    }

    // 858 obf: g.flb._leb
    method_5295(): number {
        return this.field_7029;
    }

    // 858 obf: g.flb._led
    method_5296(): number {
        return this.field_7030;
    }

    // 858 obf: g.flb._ldy
    method_5293(): number | undefined {
        return this.field_7031;
    }

    // 858 obf: g.flb._lea
    method_5294(): number {
        return this.field_7032;
    }

    // 858 obf: g.flb._nug
    method_5575(): number {
        return this.field_7214;
    }

    // 858 obf: g.flb._nui
    method_5576(): number {
        return this.field_7215;
    }

    // 858 obf: g.flb._nuk
    method_5577(): boolean {
        return this.field_7216;
    }

    // 858 obf: g.flb._nul
    method_5578(): number | undefined {
        return this.field_7217;
    }

    // 858 obf: g.flb._nuo
    method_5579(): number {
        return this.field_7218;
    }

    // 858 obf: g.flb._lei
    method_5300(): number {
        return this.field_7038;
    }

    // 858 obf: g.flb._nuq
    getMaterial(): number {
        return this.field_7219;
    }

    // 858 obf: g.flb._nur
    method_5580(): number {
        return this.field_7021;
    }

    // 858 obf: g.flb._nus
    method_5581(): number {
        return this.field_7022;
    }

    // 858 obf: g.flb._nuu
    method_5582(): number {
        return this.field_7220;
    }

    // 858 obf: g.flb._nuw
    method_5583(): number {
        return this.field_7221;
    }

    // 858 obf: g.flb._ldk
    method_5285(): number {
        return this.field_7020;
    }

    // 858 obf: g.flb._nuy
    method_5584(): boolean {
        return this.field_7227;
    }

    // 858 obf: g.flb._nva
    method_5585(): number {
        return this.field_7042;
    }

    // 858 obf: g.flb._nvc
    method_5586(): number {
        return this.field_7043;
    }

    // 858 obf: g.flb._nvd
    method_5587(): number {
        return this.field_7044;
    }

    // 858 obf: g.flb._nve
    method_5588(): number {
        return this.field_7045;
    }

    // 858 obf: g.flb._nvg
    method_5589(): number {
        return this.field_7046;
    }

    // 858 obf: g.flb._nvi
    method_5590(): boolean {
        return this.field_7228;
    }

    // 858 obf: g.flb._nvj
    method_5591(): boolean {
        return this.field_7041;
    }

    // 858 obf: g.flb._nvl
    method_5592(): number[] | undefined {
        return this.field_7013;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: g.flb.a
method_5996 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7208 = arg0.g2() / field_7849;
            this.field_7209 = arg0.g2() / field_7849;
            this.field_7210 = arg0.g2() / field_7849;
            this.field_7211 = arg0.g2() / field_7849;
        } else if (var1 === 2) {
            this.field_7186 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7023 = arg0.g4s();
            this.field_7024 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7212 = arg0.g1();
            this.field_7213 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7029 = this.field_7030 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7214 = arg0.g4s();
            this.field_7215 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7021 = arg0.g2();
            this.field_7022 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7220 = arg0.g2();
            this.field_7221 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7013 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7013[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7222 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7223 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7020 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7219 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7224 = arg0.g1() === 1;
            this.field_7225 = arg0.g2();
            this.field_7138 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7217 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7226 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7218 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7038 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7025 = arg0.g4s();
            if (this.field_7025 === -1) {
                this.field_7025 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7026 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7216 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7227 = false;
        } else if (var1 === 27) {
            this.field_7031 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7032 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_7042 = this.field_7043 = arg0.g2s() / field_7849;
            } else {
                this.field_7042 = arg0.g2s() / field_7849;
                this.field_7043 = arg0.g2s() / field_7849;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7029 = arg0.g2();
            this.field_7030 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7228 = false;
        } else if (var1 === 33) {
            this.field_7229 = true;
        } else if (var1 === 34) {
            this.field_7230 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7044 = this.field_7045 = arg0.g2s() / field_7849;
            } else {
                this.field_7044 = arg0.g2s() / field_7849;
                this.field_7045 = arg0.g2s() / field_7849;
                this.field_7046 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7041 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
