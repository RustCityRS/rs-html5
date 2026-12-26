import type { Packet } from '../../bytepacking/Packet';
// 780 obf: e.edd.a
let method_6080: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 780 obf: e.edd.g
const field_7926 = 0;
// 780 obf: e.edd.h
const field_7927 = 1;
// 780 obf: e.edd.j
const field_7928 = 0;
// 780 obf: e.edd.k
const field_7929 = 1;
// 780 obf: e.edd.i
const field_7930 = 2;
// 780 obf: e.edd.l
const field_7931 = -2;
// 780 obf: e.edd.e
const field_7932 = -1;
// 780 obf: e.edd.d
const field_7933 = -1;
// 780 obf: e.edd.c
const field_7934 = 2048 / (2 * Math.PI);
// 780 obf: e.edd
export class ParticleEmitterRaw {
    // 780 obf: e.edd._gv
    myID: unknown;
    // 780 obf: e.edd.type
    readonly type: number;
    // 780 obf: e.edd._nvn
    field_7294!: number;
    // 780 obf: e.edd._nvq
    field_7295!: number;
    // 780 obf: e.edd._nvr
    field_7296!: number;
    // 780 obf: e.edd._nvs
    field_7297!: number;
    // 780 obf: e.edd._bat
    field_7298: number;
    // 780 obf: e.edd._lat
    field_7096!: number;
    // 780 obf: e.edd._lav
    field_7097!: number;
    // 780 obf: e.edd._nta
    field_7299: number;
    // 780 obf: e.edd._ntc
    field_7300: number | undefined;
    // 780 obf: e.edd._law
    field_7098: number | undefined;
    // 780 obf: e.edd._lax
    field_7099: number;
    // 780 obf: e.edd._lbc
    field_7102!: number;
    // 780 obf: e.edd._lbe
    field_7103!: number;
    // 780 obf: e.edd._lbf
    field_7104: number | undefined;
    // 780 obf: e.edd._lbh
    field_7105: number;
    // 780 obf: e.edd._nvu
    field_7301!: number;
    // 780 obf: e.edd._nvv
    field_7302!: number;
    // 780 obf: e.edd._ntd
    field_7303: boolean;
    // 780 obf: e.edd._ntf
    field_7304: number | undefined;
    // 780 obf: e.edd._ntg
    field_7305: number;
    // 780 obf: e.edd._lbp
    field_7111: number;
    // 780 obf: e.edd._cnm
    field_7147: number;
    // 780 obf: e.edd._laq
    field_7094!: number;
    // 780 obf: e.edd._las
    field_7095!: number;
    // 780 obf: e.edd._nvw
    field_7306!: number;
    // 780 obf: e.edd._nvx
    field_7307!: number;
    // 780 obf: e.edd._nth
    field_7308: number;
    // 780 obf: e.edd._nti
    field_7309: number;
    // 780 obf: e.edd._lap
    field_7093: number;
    // 780 obf: e.edd._ntj
    field_7310: boolean;
    // 780 obf: e.edd.loop
    loop: boolean;
    // 780 obf: e.edd._ntk
    field_7311: number;
    // 780 obf: e.edd._gen
    field_7163: number;
    // 780 obf: e.edd._ntm
    field_7312: number;
    // 780 obf: e.edd._ntn
    field_7313: boolean;
    // 780 obf: e.edd._lby
    field_7117: number;
    // 780 obf: e.edd._lbz
    field_7118: number;
    // 780 obf: e.edd._lca
    field_7119: number;
    // 780 obf: e.edd._lbu
    field_7115: number;
    // 780 obf: e.edd._lbw
    field_7116: number;
    // 780 obf: e.edd._nto
    field_7314: boolean;
    // 780 obf: e.edd._ntq
    field_7315: boolean;
    // 780 obf: e.edd._nts
    field_7316: boolean;
    // 780 obf: e.edd._hzj
    field_7114: boolean;
    // 780 obf: e.edd._ldb
    field_7086: number[] | undefined;

    // 780 obf: e.edd.<init>
    constructor(arg0: Packet);
    // 780 obf: e.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_7926;

        this.field_7298 = field_7928;

        this.field_7299 = field_7928;
        this.field_7300 = undefined;
        this.field_7098 = undefined;
        this.field_7099 = 100;

        this.field_7104 = undefined;
        this.field_7105 = 100;

        this.field_7303 = true;
        this.field_7304 = undefined;
        this.field_7305 = 100;
        this.field_7111 = 100;
        this.field_7147 = -1;

        this.field_7308 = -2;
        this.field_7309 = -2;
        this.field_7093 = 0;
        this.field_7310 = true;
        this.loop = true;
        this.field_7311 = -1;
        this.field_7163 = -1;
        this.field_7312 = 0;
        this.field_7313 = true;
        this.field_7117 = 0;
        this.field_7118 = 0;
        this.field_7119 = 0;
        this.field_7115 = 0;
        this.field_7116 = 0;
        this.field_7314 = true;
        this.field_7315 = false;
        this.field_7316 = true;
        this.field_7114 = false;
        this.field_7086 = undefined;

        method_6080.call(this, arg0);
    }

    // 780 obf: e.edd._ntu
    method_5595(): number {
        return this.field_7294;
    }

    // 780 obf: e.edd._ntw
    method_5596(): number {
        return this.field_7295;
    }

    // 780 obf: e.edd._ntx
    method_5597(): number {
        return this.field_7296;
    }

    // 780 obf: e.edd._ntz
    method_5598(): number {
        return this.field_7297;
    }

    // 780 obf: e.edd._nua
    method_5599(): number {
        return this.field_7096;
    }

    // 780 obf: e.edd._nub
    method_5600(): number {
        return this.field_7097;
    }

    // 780 obf: e.edd._nud
    method_5601(): number {
        return this.field_7299;
    }

    // 780 obf: e.edd._nue
    method_5602(): number | undefined {
        return this.field_7300;
    }

    // 780 obf: e.edd._ldq
    method_5289(): number | undefined {
        return this.field_7098;
    }

    // 780 obf: e.edd._lds
    method_5290(): number {
        return this.field_7099;
    }

    // 780 obf: e.edd._leb
    method_5296(): number {
        return this.field_7102;
    }

    // 780 obf: e.edd._led
    method_5297(): number {
        return this.field_7103;
    }

    // 780 obf: e.edd._ldy
    method_5294(): number | undefined {
        return this.field_7104;
    }

    // 780 obf: e.edd._lea
    method_5295(): number {
        return this.field_7105;
    }

    // 780 obf: e.edd._nug
    method_5603(): number {
        return this.field_7301;
    }

    // 780 obf: e.edd._nui
    method_5604(): number {
        return this.field_7302;
    }

    // 780 obf: e.edd._nuk
    method_5605(): boolean {
        return this.field_7303;
    }

    // 780 obf: e.edd._nul
    method_5606(): number | undefined {
        return this.field_7304;
    }

    // 780 obf: e.edd._nuo
    method_5607(): number {
        return this.field_7305;
    }

    // 780 obf: e.edd._lei
    method_5301(): number {
        return this.field_7111;
    }

    // 780 obf: e.edd._nuq
    getMaterial(): number {
        return this.field_7147;
    }

    // 780 obf: e.edd._nur
    method_5608(): number {
        return this.field_7094;
    }

    // 780 obf: e.edd._nus
    method_5609(): number {
        return this.field_7095;
    }

    // 780 obf: e.edd._nuu
    method_5610(): number {
        return this.field_7306;
    }

    // 780 obf: e.edd._nuw
    method_5611(): number {
        return this.field_7307;
    }

    // 780 obf: e.edd._ldk
    method_5286(): number {
        return this.field_7093;
    }

    // 780 obf: e.edd._nuy
    method_5612(): boolean {
        return this.field_7313;
    }

    // 780 obf: e.edd._nva
    method_5613(): number {
        return this.field_7115;
    }

    // 780 obf: e.edd._nvc
    method_5614(): number {
        return this.field_7116;
    }

    // 780 obf: e.edd._nvd
    method_5615(): number {
        return this.field_7117;
    }

    // 780 obf: e.edd._nve
    method_5616(): number {
        return this.field_7118;
    }

    // 780 obf: e.edd._nvg
    method_5617(): number {
        return this.field_7119;
    }

    // 780 obf: e.edd._nvi
    method_5618(): boolean {
        return this.field_7314;
    }

    // 780 obf: e.edd._nvj
    method_5619(): boolean {
        return this.field_7114;
    }

    // 780 obf: e.edd._nvl
    method_5620(): number[] | undefined {
        return this.field_7086;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: e.edd.a
method_6080 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7294 = arg0.g2() / field_7934;
            this.field_7295 = arg0.g2() / field_7934;
            this.field_7296 = arg0.g2() / field_7934;
            this.field_7297 = arg0.g2() / field_7934;
        } else if (var1 === 2) {
            this.field_7298 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7096 = arg0.g4s();
            this.field_7097 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7299 = arg0.g1();
            this.field_7300 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7102 = this.field_7103 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7301 = arg0.g4s();
            this.field_7302 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7094 = arg0.g2();
            this.field_7095 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7306 = arg0.g2();
            this.field_7307 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7086 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7086[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7308 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7309 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7093 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7147 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7310 = arg0.g1() === 1;
            this.field_7311 = arg0.g2();
            this.field_7163 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7304 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7312 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7305 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7111 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7098 = arg0.g4s();
            if (this.field_7098 === -1) {
                this.field_7098 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7099 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7303 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7313 = false;
        } else if (var1 === 27) {
            this.field_7104 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7105 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_7115 = this.field_7116 = arg0.g2s() / field_7934;
            } else {
                this.field_7115 = arg0.g2s() / field_7934;
                this.field_7116 = arg0.g2s() / field_7934;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7102 = arg0.g2();
            this.field_7103 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7314 = false;
        } else if (var1 === 33) {
            this.field_7315 = true;
        } else if (var1 === 34) {
            this.field_7316 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7117 = this.field_7118 = arg0.g2s() / field_7934;
            } else {
                this.field_7117 = arg0.g2s() / field_7934;
                this.field_7118 = arg0.g2s() / field_7934;
                this.field_7119 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7114 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
