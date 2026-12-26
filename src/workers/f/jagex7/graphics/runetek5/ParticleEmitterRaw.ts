import type { Packet } from '../../bytepacking/Packet';
// 854 obf: f.edd.a
let method_6330: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 854 obf: f.edd.g
const field_8270 = 0;
// 854 obf: f.edd.h
const field_8271 = 1;
// 854 obf: f.edd.j
const field_8272 = 0;
// 854 obf: f.edd.k
const field_8273 = 1;
// 854 obf: f.edd.i
const field_8274 = 2;
// 854 obf: f.edd.l
const field_8275 = -2;
// 854 obf: f.edd.e
const field_8276 = -1;
// 854 obf: f.edd.d
const field_8277 = -1;
// 854 obf: f.edd.c
const field_8278 = 2048 / (2 * Math.PI);
// 854 obf: f.edd
export class ParticleEmitterRaw {
    // 854 obf: f.edd._hh
    myID: unknown;
    // 854 obf: f.edd.type
    readonly type: number;
    // 854 obf: f.edd._nvn
    field_7637!: number;
    // 854 obf: f.edd._nvq
    field_7638!: number;
    // 854 obf: f.edd._nvr
    field_7639!: number;
    // 854 obf: f.edd._nvs
    field_7640!: number;
    // 854 obf: f.edd._bat
    field_7641: number;
    // 854 obf: f.edd._lat
    field_7439!: number;
    // 854 obf: f.edd._lav
    field_7440!: number;
    // 854 obf: f.edd._nta
    field_7642: number;
    // 854 obf: f.edd._ntc
    field_7643: number | undefined;
    // 854 obf: f.edd._law
    field_7441: number | undefined;
    // 854 obf: f.edd._lax
    field_7442: number;
    // 854 obf: f.edd._lbc
    field_7445!: number;
    // 854 obf: f.edd._lbe
    field_7446!: number;
    // 854 obf: f.edd._lbf
    field_7447: number | undefined;
    // 854 obf: f.edd._lbh
    field_7448: number;
    // 854 obf: f.edd._nvu
    field_7644!: number;
    // 854 obf: f.edd._nvv
    field_7645!: number;
    // 854 obf: f.edd._ntd
    field_7646: boolean;
    // 854 obf: f.edd._ntf
    field_7647: number | undefined;
    // 854 obf: f.edd._ntg
    field_7648: number;
    // 854 obf: f.edd._lbp
    field_7454: number;
    // 854 obf: f.edd._cnm
    field_7490: number;
    // 854 obf: f.edd._laq
    field_7437!: number;
    // 854 obf: f.edd._las
    field_7438!: number;
    // 854 obf: f.edd._nvw
    field_7649!: number;
    // 854 obf: f.edd._nvx
    field_7650!: number;
    // 854 obf: f.edd._nth
    field_7651: number;
    // 854 obf: f.edd._nti
    field_7652: number;
    // 854 obf: f.edd._lap
    field_7436: number;
    // 854 obf: f.edd._ntj
    field_7653: boolean;
    // 854 obf: f.edd.loop
    loop: boolean;
    // 854 obf: f.edd._ntk
    field_7654: number;
    // 854 obf: f.edd._gen
    field_7505: number;
    // 854 obf: f.edd._ntm
    field_7655: number;
    // 854 obf: f.edd._ntn
    field_7656: boolean;
    // 854 obf: f.edd._lby
    field_7460: number;
    // 854 obf: f.edd._lbz
    field_7461: number;
    // 854 obf: f.edd._lca
    field_7462: number;
    // 854 obf: f.edd._lbu
    field_7458: number;
    // 854 obf: f.edd._lbw
    field_7459: number;
    // 854 obf: f.edd._nto
    field_7657: boolean;
    // 854 obf: f.edd._ntq
    field_7658: boolean;
    // 854 obf: f.edd._nts
    field_7659: boolean;
    // 854 obf: f.edd._ijs
    field_7457: boolean;
    // 854 obf: f.edd._ldb
    field_7429: number[] | undefined;

    // 854 obf: f.edd.<init>
    constructor(arg0: Packet);
    // 854 obf: f.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_8270;

        this.field_7641 = field_8272;

        this.field_7642 = field_8272;
        this.field_7643 = undefined;
        this.field_7441 = undefined;
        this.field_7442 = 100;

        this.field_7447 = undefined;
        this.field_7448 = 100;

        this.field_7646 = true;
        this.field_7647 = undefined;
        this.field_7648 = 100;
        this.field_7454 = 100;
        this.field_7490 = -1;

        this.field_7651 = -2;
        this.field_7652 = -2;
        this.field_7436 = 0;
        this.field_7653 = true;
        this.loop = true;
        this.field_7654 = -1;
        this.field_7505 = -1;
        this.field_7655 = 0;
        this.field_7656 = true;
        this.field_7460 = 0;
        this.field_7461 = 0;
        this.field_7462 = 0;
        this.field_7458 = 0;
        this.field_7459 = 0;
        this.field_7657 = true;
        this.field_7658 = false;
        this.field_7659 = true;
        this.field_7457 = false;
        this.field_7429 = undefined;

        method_6330.call(this, arg0);
    }

    // 854 obf: f.edd._ntu
    method_5844(): number {
        return this.field_7637;
    }

    // 854 obf: f.edd._ntw
    method_5845(): number {
        return this.field_7638;
    }

    // 854 obf: f.edd._ntx
    method_5846(): number {
        return this.field_7639;
    }

    // 854 obf: f.edd._ntz
    method_5847(): number {
        return this.field_7640;
    }

    // 854 obf: f.edd._nua
    method_5848(): number {
        return this.field_7439;
    }

    // 854 obf: f.edd._nub
    method_5849(): number {
        return this.field_7440;
    }

    // 854 obf: f.edd._nud
    method_5850(): number {
        return this.field_7642;
    }

    // 854 obf: f.edd._nue
    method_5851(): number | undefined {
        return this.field_7643;
    }

    // 854 obf: f.edd._ldq
    method_5541(): number | undefined {
        return this.field_7441;
    }

    // 854 obf: f.edd._lds
    method_5542(): number {
        return this.field_7442;
    }

    // 854 obf: f.edd._leb
    method_5548(): number {
        return this.field_7445;
    }

    // 854 obf: f.edd._led
    method_5549(): number {
        return this.field_7446;
    }

    // 854 obf: f.edd._ldy
    method_5546(): number | undefined {
        return this.field_7447;
    }

    // 854 obf: f.edd._lea
    method_5547(): number {
        return this.field_7448;
    }

    // 854 obf: f.edd._nug
    method_5852(): number {
        return this.field_7644;
    }

    // 854 obf: f.edd._nui
    method_5853(): number {
        return this.field_7645;
    }

    // 854 obf: f.edd._nuk
    method_5854(): boolean {
        return this.field_7646;
    }

    // 854 obf: f.edd._nul
    method_5855(): number | undefined {
        return this.field_7647;
    }

    // 854 obf: f.edd._nuo
    method_5856(): number {
        return this.field_7648;
    }

    // 854 obf: f.edd._lei
    method_5553(): number {
        return this.field_7454;
    }

    // 854 obf: f.edd._nuq
    getMaterial(): number {
        return this.field_7490;
    }

    // 854 obf: f.edd._nur
    method_5857(): number {
        return this.field_7437;
    }

    // 854 obf: f.edd._nus
    method_5858(): number {
        return this.field_7438;
    }

    // 854 obf: f.edd._nuu
    method_5859(): number {
        return this.field_7649;
    }

    // 854 obf: f.edd._nuw
    method_5860(): number {
        return this.field_7650;
    }

    // 854 obf: f.edd._ldk
    method_5538(): number {
        return this.field_7436;
    }

    // 854 obf: f.edd._nuy
    method_5861(): boolean {
        return this.field_7656;
    }

    // 854 obf: f.edd._nva
    method_5862(): number {
        return this.field_7458;
    }

    // 854 obf: f.edd._nvc
    method_5863(): number {
        return this.field_7459;
    }

    // 854 obf: f.edd._nvd
    method_5864(): number {
        return this.field_7460;
    }

    // 854 obf: f.edd._nve
    method_5865(): number {
        return this.field_7461;
    }

    // 854 obf: f.edd._nvg
    method_5866(): number {
        return this.field_7462;
    }

    // 854 obf: f.edd._nvi
    method_5867(): boolean {
        return this.field_7657;
    }

    // 854 obf: f.edd._nvj
    method_5868(): boolean {
        return this.field_7457;
    }

    // 854 obf: f.edd._nvl
    method_5869(): number[] | undefined {
        return this.field_7429;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: f.edd.a
method_6330 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7637 = arg0.g2() / field_8278;
            this.field_7638 = arg0.g2() / field_8278;
            this.field_7639 = arg0.g2() / field_8278;
            this.field_7640 = arg0.g2() / field_8278;
        } else if (var1 === 2) {
            this.field_7641 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7439 = arg0.g4s();
            this.field_7440 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7642 = arg0.g1();
            this.field_7643 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7445 = this.field_7446 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7644 = arg0.g4s();
            this.field_7645 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7437 = arg0.g2();
            this.field_7438 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7649 = arg0.g2();
            this.field_7650 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7429 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7429[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7651 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7652 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7436 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7490 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7653 = arg0.g1() === 1;
            this.field_7654 = arg0.g2();
            this.field_7505 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7647 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7655 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7648 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7454 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7441 = arg0.g4s();
            if (this.field_7441 === -1) {
                this.field_7441 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7442 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7646 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7656 = false;
        } else if (var1 === 27) {
            this.field_7447 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7448 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_7458 = this.field_7459 = arg0.g2s() / field_8278;
            } else {
                this.field_7458 = arg0.g2s() / field_8278;
                this.field_7459 = arg0.g2s() / field_8278;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7445 = arg0.g2();
            this.field_7446 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7657 = false;
        } else if (var1 === 33) {
            this.field_7658 = true;
        } else if (var1 === 34) {
            this.field_7659 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7460 = this.field_7461 = arg0.g2s() / field_8278;
            } else {
                this.field_7460 = arg0.g2s() / field_8278;
                this.field_7461 = arg0.g2s() / field_8278;
                this.field_7462 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7457 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
