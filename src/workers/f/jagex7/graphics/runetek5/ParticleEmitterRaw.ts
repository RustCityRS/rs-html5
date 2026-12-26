import type { Packet } from '../../bytepacking/Packet';
// 855 obf: f.edd.a
let method_6335: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 855 obf: f.edd.g
const field_8262 = 0;
// 855 obf: f.edd.h
const field_8263 = 1;
// 855 obf: f.edd.j
const field_8264 = 0;
// 855 obf: f.edd.k
const field_8265 = 1;
// 855 obf: f.edd.i
const field_8266 = 2;
// 855 obf: f.edd.l
const field_8267 = -2;
// 855 obf: f.edd.e
const field_8268 = -1;
// 855 obf: f.edd.d
const field_8269 = -1;
// 855 obf: f.edd.c
const field_8270 = 2048 / (2 * Math.PI);
// 855 obf: f.edd
export class ParticleEmitterRaw {
    // 855 obf: f.edd._he
    myID: unknown;
    // 855 obf: f.edd.type
    readonly type: number;
    // 855 obf: f.edd._nvn
    field_7629!: number;
    // 855 obf: f.edd._nvq
    field_7630!: number;
    // 855 obf: f.edd._nvr
    field_7631!: number;
    // 855 obf: f.edd._nvs
    field_7632!: number;
    // 855 obf: f.edd._bat
    field_7633: number;
    // 855 obf: f.edd._lat
    field_7430!: number;
    // 855 obf: f.edd._lav
    field_7431!: number;
    // 855 obf: f.edd._nta
    field_7634: number;
    // 855 obf: f.edd._ntc
    field_7635: number | undefined;
    // 855 obf: f.edd._law
    field_7432: number | undefined;
    // 855 obf: f.edd._lax
    field_7433: number;
    // 855 obf: f.edd._lbc
    field_7436!: number;
    // 855 obf: f.edd._lbe
    field_7437!: number;
    // 855 obf: f.edd._lbf
    field_7438: number | undefined;
    // 855 obf: f.edd._lbh
    field_7439: number;
    // 855 obf: f.edd._nvu
    field_7636!: number;
    // 855 obf: f.edd._nvv
    field_7637!: number;
    // 855 obf: f.edd._ntd
    field_7638: boolean;
    // 855 obf: f.edd._ntf
    field_7639: number | undefined;
    // 855 obf: f.edd._ntg
    field_7640: number;
    // 855 obf: f.edd._lbp
    field_7445: number;
    // 855 obf: f.edd._cnm
    field_7481: number;
    // 855 obf: f.edd._laq
    field_7428!: number;
    // 855 obf: f.edd._las
    field_7429!: number;
    // 855 obf: f.edd._nvw
    field_7641!: number;
    // 855 obf: f.edd._nvx
    field_7642!: number;
    // 855 obf: f.edd._nth
    field_7643: number;
    // 855 obf: f.edd._nti
    field_7644: number;
    // 855 obf: f.edd._lap
    field_7427: number;
    // 855 obf: f.edd._ntj
    field_7645: boolean;
    // 855 obf: f.edd.loop
    loop: boolean;
    // 855 obf: f.edd._ntk
    field_7646: number;
    // 855 obf: f.edd._gen
    field_7498: number;
    // 855 obf: f.edd._ntm
    field_7647: number;
    // 855 obf: f.edd._ntn
    field_7648: boolean;
    // 855 obf: f.edd._lby
    field_7451: number;
    // 855 obf: f.edd._lbz
    field_7452: number;
    // 855 obf: f.edd._lca
    field_7453: number;
    // 855 obf: f.edd._lbu
    field_7449: number;
    // 855 obf: f.edd._lbw
    field_7450: number;
    // 855 obf: f.edd._nto
    field_7649: boolean;
    // 855 obf: f.edd._ntq
    field_7650: boolean;
    // 855 obf: f.edd._nts
    field_7651: boolean;
    // 855 obf: f.edd._ikf
    field_7448: boolean;
    // 855 obf: f.edd._ldb
    field_7420: number[] | undefined;

    // 855 obf: f.edd.<init>
    constructor(arg0: Packet);
    // 855 obf: f.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_8262;

        this.field_7633 = field_8264;

        this.field_7634 = field_8264;
        this.field_7635 = undefined;
        this.field_7432 = undefined;
        this.field_7433 = 100;

        this.field_7438 = undefined;
        this.field_7439 = 100;

        this.field_7638 = true;
        this.field_7639 = undefined;
        this.field_7640 = 100;
        this.field_7445 = 100;
        this.field_7481 = -1;

        this.field_7643 = -2;
        this.field_7644 = -2;
        this.field_7427 = 0;
        this.field_7645 = true;
        this.loop = true;
        this.field_7646 = -1;
        this.field_7498 = -1;
        this.field_7647 = 0;
        this.field_7648 = true;
        this.field_7451 = 0;
        this.field_7452 = 0;
        this.field_7453 = 0;
        this.field_7449 = 0;
        this.field_7450 = 0;
        this.field_7649 = true;
        this.field_7650 = false;
        this.field_7651 = true;
        this.field_7448 = false;
        this.field_7420 = undefined;

        method_6335.call(this, arg0);
    }

    // 855 obf: f.edd._ntu
    method_5852(): number {
        return this.field_7629;
    }

    // 855 obf: f.edd._ntw
    method_5853(): number {
        return this.field_7630;
    }

    // 855 obf: f.edd._ntx
    method_5854(): number {
        return this.field_7631;
    }

    // 855 obf: f.edd._ntz
    method_5855(): number {
        return this.field_7632;
    }

    // 855 obf: f.edd._nua
    method_5856(): number {
        return this.field_7430;
    }

    // 855 obf: f.edd._nub
    method_5857(): number {
        return this.field_7431;
    }

    // 855 obf: f.edd._nud
    method_5858(): number {
        return this.field_7634;
    }

    // 855 obf: f.edd._nue
    method_5859(): number | undefined {
        return this.field_7635;
    }

    // 855 obf: f.edd._ldq
    method_5549(): number | undefined {
        return this.field_7432;
    }

    // 855 obf: f.edd._lds
    method_5550(): number {
        return this.field_7433;
    }

    // 855 obf: f.edd._leb
    method_5556(): number {
        return this.field_7436;
    }

    // 855 obf: f.edd._led
    method_5557(): number {
        return this.field_7437;
    }

    // 855 obf: f.edd._ldy
    method_5554(): number | undefined {
        return this.field_7438;
    }

    // 855 obf: f.edd._lea
    method_5555(): number {
        return this.field_7439;
    }

    // 855 obf: f.edd._nug
    method_5860(): number {
        return this.field_7636;
    }

    // 855 obf: f.edd._nui
    method_5861(): number {
        return this.field_7637;
    }

    // 855 obf: f.edd._nuk
    method_5862(): boolean {
        return this.field_7638;
    }

    // 855 obf: f.edd._nul
    method_5863(): number | undefined {
        return this.field_7639;
    }

    // 855 obf: f.edd._nuo
    method_5864(): number {
        return this.field_7640;
    }

    // 855 obf: f.edd._lei
    method_5561(): number {
        return this.field_7445;
    }

    // 855 obf: f.edd._nuq
    getMaterial(): number {
        return this.field_7481;
    }

    // 855 obf: f.edd._nur
    method_5865(): number {
        return this.field_7428;
    }

    // 855 obf: f.edd._nus
    method_5866(): number {
        return this.field_7429;
    }

    // 855 obf: f.edd._nuu
    method_5867(): number {
        return this.field_7641;
    }

    // 855 obf: f.edd._nuw
    method_5868(): number {
        return this.field_7642;
    }

    // 855 obf: f.edd._ldk
    method_5546(): number {
        return this.field_7427;
    }

    // 855 obf: f.edd._nuy
    method_5869(): boolean {
        return this.field_7648;
    }

    // 855 obf: f.edd._nva
    method_5870(): number {
        return this.field_7449;
    }

    // 855 obf: f.edd._nvc
    method_5871(): number {
        return this.field_7450;
    }

    // 855 obf: f.edd._nvd
    method_5872(): number {
        return this.field_7451;
    }

    // 855 obf: f.edd._nve
    method_5873(): number {
        return this.field_7452;
    }

    // 855 obf: f.edd._nvg
    method_5874(): number {
        return this.field_7453;
    }

    // 855 obf: f.edd._nvi
    method_5875(): boolean {
        return this.field_7649;
    }

    // 855 obf: f.edd._nvj
    method_5876(): boolean {
        return this.field_7448;
    }

    // 855 obf: f.edd._nvl
    method_5877(): number[] | undefined {
        return this.field_7420;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.edd.a
method_6335 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7629 = arg0.g2() / field_8270;
            this.field_7630 = arg0.g2() / field_8270;
            this.field_7631 = arg0.g2() / field_8270;
            this.field_7632 = arg0.g2() / field_8270;
        } else if (var1 === 2) {
            this.field_7633 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7430 = arg0.g4s();
            this.field_7431 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7634 = arg0.g1();
            this.field_7635 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7436 = this.field_7437 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7636 = arg0.g4s();
            this.field_7637 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7428 = arg0.g2();
            this.field_7429 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7641 = arg0.g2();
            this.field_7642 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7420 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7420[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7643 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7644 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7427 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7481 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7645 = arg0.g1() === 1;
            this.field_7646 = arg0.g2();
            this.field_7498 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7639 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7647 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7640 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7445 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7432 = arg0.g4s();
            if (this.field_7432 === -1) {
                this.field_7432 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7433 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7638 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7648 = false;
        } else if (var1 === 27) {
            this.field_7438 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7439 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_7449 = this.field_7450 = arg0.g2s() / field_8270;
            } else {
                this.field_7449 = arg0.g2s() / field_8270;
                this.field_7450 = arg0.g2s() / field_8270;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7436 = arg0.g2();
            this.field_7437 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7649 = false;
        } else if (var1 === 33) {
            this.field_7650 = true;
        } else if (var1 === 34) {
            this.field_7651 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7451 = this.field_7452 = arg0.g2s() / field_8270;
            } else {
                this.field_7451 = arg0.g2s() / field_8270;
                this.field_7452 = arg0.g2s() / field_8270;
                this.field_7453 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7448 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
