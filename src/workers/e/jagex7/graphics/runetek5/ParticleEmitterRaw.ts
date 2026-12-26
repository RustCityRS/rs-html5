import type { Packet } from '../../bytepacking/Packet';
// 783 obf: e.edd.a
let method_6107: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 783 obf: e.edd.g
const field_7954 = 0;
// 783 obf: e.edd.h
const field_7955 = 1;
// 783 obf: e.edd.j
const field_7956 = 0;
// 783 obf: e.edd.k
const field_7957 = 1;
// 783 obf: e.edd.i
const field_7958 = 2;
// 783 obf: e.edd.l
const field_7959 = -2;
// 783 obf: e.edd.e
const field_7960 = -1;
// 783 obf: e.edd.d
const field_7961 = -1;
// 783 obf: e.edd.c
const field_7962 = 2048 / (2 * Math.PI);
// 783 obf: e.edd
export class ParticleEmitterRaw {
    // 783 obf: e.edd._ha
    myID: unknown;
    // 783 obf: e.edd.type
    readonly type: number;
    // 783 obf: e.edd._nvn
    field_7325!: number;
    // 783 obf: e.edd._nvq
    field_7326!: number;
    // 783 obf: e.edd._nvr
    field_7327!: number;
    // 783 obf: e.edd._nvs
    field_7328!: number;
    // 783 obf: e.edd._bat
    field_7329: number;
    // 783 obf: e.edd._lat
    field_7125!: number;
    // 783 obf: e.edd._lav
    field_7126!: number;
    // 783 obf: e.edd._nta
    field_7330: number;
    // 783 obf: e.edd._ntc
    field_7331: number | undefined;
    // 783 obf: e.edd._law
    field_7127: number | undefined;
    // 783 obf: e.edd._lax
    field_7128: number;
    // 783 obf: e.edd._lbc
    field_7131!: number;
    // 783 obf: e.edd._lbe
    field_7132!: number;
    // 783 obf: e.edd._lbf
    field_7133: number | undefined;
    // 783 obf: e.edd._lbh
    field_7134: number;
    // 783 obf: e.edd._nvu
    field_7332!: number;
    // 783 obf: e.edd._nvv
    field_7333!: number;
    // 783 obf: e.edd._ntd
    field_7334: boolean;
    // 783 obf: e.edd._ntf
    field_7335: number | undefined;
    // 783 obf: e.edd._ntg
    field_7336: number;
    // 783 obf: e.edd._lbp
    field_7140: number;
    // 783 obf: e.edd._cnm
    field_7176: number;
    // 783 obf: e.edd._laq
    field_7123!: number;
    // 783 obf: e.edd._las
    field_7124!: number;
    // 783 obf: e.edd._nvw
    field_7337!: number;
    // 783 obf: e.edd._nvx
    field_7338!: number;
    // 783 obf: e.edd._nth
    field_7339: number;
    // 783 obf: e.edd._nti
    field_7340: number;
    // 783 obf: e.edd._lap
    field_7122: number;
    // 783 obf: e.edd._ntj
    field_7341: boolean;
    // 783 obf: e.edd.loop
    loop: boolean;
    // 783 obf: e.edd._ntk
    field_7342: number;
    // 783 obf: e.edd._gen
    field_7193: number;
    // 783 obf: e.edd._ntm
    field_7343: number;
    // 783 obf: e.edd._ntn
    field_7344: boolean;
    // 783 obf: e.edd._lby
    field_7146: number;
    // 783 obf: e.edd._lbz
    field_7147: number;
    // 783 obf: e.edd._lca
    field_7148: number;
    // 783 obf: e.edd._lbu
    field_7144: number;
    // 783 obf: e.edd._lbw
    field_7145: number;
    // 783 obf: e.edd._nto
    field_7345: boolean;
    // 783 obf: e.edd._ntq
    field_7346: boolean;
    // 783 obf: e.edd._nts
    field_7347: boolean;
    // 783 obf: e.edd._hyn
    field_7143: boolean;
    // 783 obf: e.edd._ldb
    field_7115: number[] | undefined;

    // 783 obf: e.edd.<init>
    constructor(arg0: Packet);
    // 783 obf: e.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_7954;

        this.field_7329 = field_7956;

        this.field_7330 = field_7956;
        this.field_7331 = undefined;
        this.field_7127 = undefined;
        this.field_7128 = 100;

        this.field_7133 = undefined;
        this.field_7134 = 100;

        this.field_7334 = true;
        this.field_7335 = undefined;
        this.field_7336 = 100;
        this.field_7140 = 100;
        this.field_7176 = -1;

        this.field_7339 = -2;
        this.field_7340 = -2;
        this.field_7122 = 0;
        this.field_7341 = true;
        this.loop = true;
        this.field_7342 = -1;
        this.field_7193 = -1;
        this.field_7343 = 0;
        this.field_7344 = true;
        this.field_7146 = 0;
        this.field_7147 = 0;
        this.field_7148 = 0;
        this.field_7144 = 0;
        this.field_7145 = 0;
        this.field_7345 = true;
        this.field_7346 = false;
        this.field_7347 = true;
        this.field_7143 = false;
        this.field_7115 = undefined;

        method_6107.call(this, arg0);
    }

    // 783 obf: e.edd._ntu
    method_5623(): number {
        return this.field_7325;
    }

    // 783 obf: e.edd._ntw
    method_5624(): number {
        return this.field_7326;
    }

    // 783 obf: e.edd._ntx
    method_5625(): number {
        return this.field_7327;
    }

    // 783 obf: e.edd._ntz
    method_5626(): number {
        return this.field_7328;
    }

    // 783 obf: e.edd._nua
    method_5627(): number {
        return this.field_7125;
    }

    // 783 obf: e.edd._nub
    method_5628(): number {
        return this.field_7126;
    }

    // 783 obf: e.edd._nud
    method_5629(): number {
        return this.field_7330;
    }

    // 783 obf: e.edd._nue
    method_5630(): number | undefined {
        return this.field_7331;
    }

    // 783 obf: e.edd._ldq
    method_5319(): number | undefined {
        return this.field_7127;
    }

    // 783 obf: e.edd._lds
    method_5320(): number {
        return this.field_7128;
    }

    // 783 obf: e.edd._leb
    method_5326(): number {
        return this.field_7131;
    }

    // 783 obf: e.edd._led
    method_5327(): number {
        return this.field_7132;
    }

    // 783 obf: e.edd._ldy
    method_5324(): number | undefined {
        return this.field_7133;
    }

    // 783 obf: e.edd._lea
    method_5325(): number {
        return this.field_7134;
    }

    // 783 obf: e.edd._nug
    method_5631(): number {
        return this.field_7332;
    }

    // 783 obf: e.edd._nui
    method_5632(): number {
        return this.field_7333;
    }

    // 783 obf: e.edd._nuk
    method_5633(): boolean {
        return this.field_7334;
    }

    // 783 obf: e.edd._nul
    method_5634(): number | undefined {
        return this.field_7335;
    }

    // 783 obf: e.edd._nuo
    method_5635(): number {
        return this.field_7336;
    }

    // 783 obf: e.edd._lei
    method_5331(): number {
        return this.field_7140;
    }

    // 783 obf: e.edd._nuq
    getMaterial(): number {
        return this.field_7176;
    }

    // 783 obf: e.edd._nur
    method_5636(): number {
        return this.field_7123;
    }

    // 783 obf: e.edd._nus
    method_5637(): number {
        return this.field_7124;
    }

    // 783 obf: e.edd._nuu
    method_5638(): number {
        return this.field_7337;
    }

    // 783 obf: e.edd._nuw
    method_5639(): number {
        return this.field_7338;
    }

    // 783 obf: e.edd._ldk
    method_5316(): number {
        return this.field_7122;
    }

    // 783 obf: e.edd._nuy
    method_5640(): boolean {
        return this.field_7344;
    }

    // 783 obf: e.edd._nva
    method_5641(): number {
        return this.field_7144;
    }

    // 783 obf: e.edd._nvc
    method_5642(): number {
        return this.field_7145;
    }

    // 783 obf: e.edd._nvd
    method_5643(): number {
        return this.field_7146;
    }

    // 783 obf: e.edd._nve
    method_5644(): number {
        return this.field_7147;
    }

    // 783 obf: e.edd._nvg
    method_5645(): number {
        return this.field_7148;
    }

    // 783 obf: e.edd._nvi
    method_5646(): boolean {
        return this.field_7345;
    }

    // 783 obf: e.edd._nvj
    method_5647(): boolean {
        return this.field_7143;
    }

    // 783 obf: e.edd._nvl
    method_5648(): number[] | undefined {
        return this.field_7115;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: e.edd.a
method_6107 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7325 = arg0.g2() / field_7962;
            this.field_7326 = arg0.g2() / field_7962;
            this.field_7327 = arg0.g2() / field_7962;
            this.field_7328 = arg0.g2() / field_7962;
        } else if (var1 === 2) {
            this.field_7329 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7125 = arg0.g4s();
            this.field_7126 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7330 = arg0.g1();
            this.field_7331 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7131 = this.field_7132 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7332 = arg0.g4s();
            this.field_7333 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7123 = arg0.g2();
            this.field_7124 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7337 = arg0.g2();
            this.field_7338 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7115 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7115[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7339 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7340 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7122 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7176 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7341 = arg0.g1() === 1;
            this.field_7342 = arg0.g2();
            this.field_7193 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7335 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7343 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7336 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7140 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7127 = arg0.g4s();
            if (this.field_7127 === -1) {
                this.field_7127 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7128 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7334 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7344 = false;
        } else if (var1 === 27) {
            this.field_7133 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7134 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_7144 = this.field_7145 = arg0.g2s() / field_7962;
            } else {
                this.field_7144 = arg0.g2s() / field_7962;
                this.field_7145 = arg0.g2s() / field_7962;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7131 = arg0.g2();
            this.field_7132 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7345 = false;
        } else if (var1 === 33) {
            this.field_7346 = true;
        } else if (var1 === 34) {
            this.field_7347 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7146 = this.field_7147 = arg0.g2s() / field_7962;
            } else {
                this.field_7146 = arg0.g2s() / field_7962;
                this.field_7147 = arg0.g2s() / field_7962;
                this.field_7148 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7143 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
