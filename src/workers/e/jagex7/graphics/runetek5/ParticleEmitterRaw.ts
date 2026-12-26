import type { Packet } from '../../bytepacking/Packet';
// 822 obf: e.edd.a
let method_6346: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 822 obf: e.edd.g
const field_8290 = 0;
// 822 obf: e.edd.h
const field_8291 = 1;
// 822 obf: e.edd.j
const field_8292 = 0;
// 822 obf: e.edd.k
const field_8293 = 1;
// 822 obf: e.edd.i
const field_8294 = 2;
// 822 obf: e.edd.l
const field_8295 = -2;
// 822 obf: e.edd.e
const field_8296 = -1;
// 822 obf: e.edd.d
const field_8297 = -1;
// 822 obf: e.edd.c
const field_8298 = 2048 / (2 * Math.PI);
// 822 obf: e.edd
export class ParticleEmitterRaw {
    // 822 obf: e.edd._he
    myID: unknown;
    // 822 obf: e.edd.type
    readonly type: number;
    // 822 obf: e.edd._nvn
    field_7656!: number;
    // 822 obf: e.edd._nvq
    field_7657!: number;
    // 822 obf: e.edd._nvr
    field_7658!: number;
    // 822 obf: e.edd._nvs
    field_7659!: number;
    // 822 obf: e.edd._bat
    field_7660: number;
    // 822 obf: e.edd._lat
    field_7460!: number;
    // 822 obf: e.edd._lav
    field_7461!: number;
    // 822 obf: e.edd._nta
    field_7661: number;
    // 822 obf: e.edd._ntc
    field_7662: number | undefined;
    // 822 obf: e.edd._law
    field_7462: number | undefined;
    // 822 obf: e.edd._lax
    field_7463: number;
    // 822 obf: e.edd._lbc
    field_7466!: number;
    // 822 obf: e.edd._lbe
    field_7467!: number;
    // 822 obf: e.edd._lbf
    field_7468: number | undefined;
    // 822 obf: e.edd._lbh
    field_7469: number;
    // 822 obf: e.edd._nvu
    field_7663!: number;
    // 822 obf: e.edd._nvv
    field_7664!: number;
    // 822 obf: e.edd._ntd
    field_7665: boolean;
    // 822 obf: e.edd._ntf
    field_7666: number | undefined;
    // 822 obf: e.edd._ntg
    field_7667: number;
    // 822 obf: e.edd._lbp
    field_7475: number;
    // 822 obf: e.edd._cnm
    field_7510: number;
    // 822 obf: e.edd._laq
    field_7458!: number;
    // 822 obf: e.edd._las
    field_7459!: number;
    // 822 obf: e.edd._nvw
    field_7668!: number;
    // 822 obf: e.edd._nvx
    field_7669!: number;
    // 822 obf: e.edd._nth
    field_7670: number;
    // 822 obf: e.edd._nti
    field_7671: number;
    // 822 obf: e.edd._lap
    field_7457: number;
    // 822 obf: e.edd._ntj
    field_7672: boolean;
    // 822 obf: e.edd.loop
    loop: boolean;
    // 822 obf: e.edd._ntk
    field_7673: number;
    // 822 obf: e.edd._gen
    field_7526: number;
    // 822 obf: e.edd._ntm
    field_7674: number;
    // 822 obf: e.edd._ntn
    field_7675: boolean;
    // 822 obf: e.edd._lby
    field_7480: number;
    // 822 obf: e.edd._lbz
    field_7481: number;
    // 822 obf: e.edd._lca
    field_7482: number;
    // 822 obf: e.edd._internal_lbu
    _internal_lbu: number;
    // 822 obf: e.edd._lbw
    field_7479: number;
    // 822 obf: e.edd._nto
    field_7676: boolean;
    // 822 obf: e.edd._ntq
    field_7677: boolean;
    // 822 obf: e.edd._nts
    field_7678: boolean;
    // 822 obf: e.edd._igg
    field_7478: boolean;
    // 822 obf: e.edd._ldb
    field_7450: number[] | undefined;

    // 822 obf: e.edd.<init>
    constructor(arg0: Packet);
    // 822 obf: e.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_8290;

        this.field_7660 = field_8292;

        this.field_7661 = field_8292;
        this.field_7662 = undefined;
        this.field_7462 = undefined;
        this.field_7463 = 100;

        this.field_7468 = undefined;
        this.field_7469 = 100;

        this.field_7665 = true;
        this.field_7666 = undefined;
        this.field_7667 = 100;
        this.field_7475 = 100;
        this.field_7510 = -1;

        this.field_7670 = -2;
        this.field_7671 = -2;
        this.field_7457 = 0;
        this.field_7672 = true;
        this.loop = true;
        this.field_7673 = -1;
        this.field_7526 = -1;
        this.field_7674 = 0;
        this.field_7675 = true;
        this.field_7480 = 0;
        this.field_7481 = 0;
        this.field_7482 = 0;
        this._internal_lbu = 0;
        this.field_7479 = 0;
        this.field_7676 = true;
        this.field_7677 = false;
        this.field_7678 = true;
        this.field_7478 = false;
        this.field_7450 = undefined;

        method_6346.call(this, arg0);
    }

    // 822 obf: e.edd._ntu
    method_5858(): number {
        return this.field_7656;
    }

    // 822 obf: e.edd._ntw
    method_5859(): number {
        return this.field_7657;
    }

    // 822 obf: e.edd._ntx
    method_5860(): number {
        return this.field_7658;
    }

    // 822 obf: e.edd._ntz
    method_5861(): number {
        return this.field_7659;
    }

    // 822 obf: e.edd._nua
    method_5862(): number {
        return this.field_7460;
    }

    // 822 obf: e.edd._nub
    method_5863(): number {
        return this.field_7461;
    }

    // 822 obf: e.edd._nud
    method_5864(): number {
        return this.field_7661;
    }

    // 822 obf: e.edd._nue
    method_5865(): number | undefined {
        return this.field_7662;
    }

    // 822 obf: e.edd._ldq
    method_5553(): number | undefined {
        return this.field_7462;
    }

    // 822 obf: e.edd._lds
    method_5554(): number {
        return this.field_7463;
    }

    // 822 obf: e.edd._leb
    method_5560(): number {
        return this.field_7466;
    }

    // 822 obf: e.edd._led
    method_5561(): number {
        return this.field_7467;
    }

    // 822 obf: e.edd._ldy
    method_5558(): number | undefined {
        return this.field_7468;
    }

    // 822 obf: e.edd._lea
    method_5559(): number {
        return this.field_7469;
    }

    // 822 obf: e.edd._nug
    method_5866(): number {
        return this.field_7663;
    }

    // 822 obf: e.edd._nui
    method_5867(): number {
        return this.field_7664;
    }

    // 822 obf: e.edd._nuk
    method_5868(): boolean {
        return this.field_7665;
    }

    // 822 obf: e.edd._nul
    method_5869(): number | undefined {
        return this.field_7666;
    }

    // 822 obf: e.edd._nuo
    method_5870(): number {
        return this.field_7667;
    }

    // 822 obf: e.edd._lei
    method_5565(): number {
        return this.field_7475;
    }

    // 822 obf: e.edd._nuq
    getMaterial(): number {
        return this.field_7510;
    }

    // 822 obf: e.edd._nur
    method_5871(): number {
        return this.field_7458;
    }

    // 822 obf: e.edd._nus
    method_5872(): number {
        return this.field_7459;
    }

    // 822 obf: e.edd._nuu
    method_5873(): number {
        return this.field_7668;
    }

    // 822 obf: e.edd._nuw
    method_5874(): number {
        return this.field_7669;
    }

    // 822 obf: e.edd._ldk
    method_5551(): number {
        return this.field_7457;
    }

    // 822 obf: e.edd._nuy
    method_5875(): boolean {
        return this.field_7675;
    }

    // 822 obf: e.edd._nva
    method_5876(): number {
        return this._internal_lbu;
    }

    // 822 obf: e.edd._nvc
    method_5877(): number {
        return this.field_7479;
    }

    // 822 obf: e.edd._nvd
    method_5878(): number {
        return this.field_7480;
    }

    // 822 obf: e.edd._nve
    method_5879(): number {
        return this.field_7481;
    }

    // 822 obf: e.edd._nvg
    method_5880(): number {
        return this.field_7482;
    }

    // 822 obf: e.edd._nvi
    method_5881(): boolean {
        return this.field_7676;
    }

    // 822 obf: e.edd._nvj
    method_5882(): boolean {
        return this.field_7478;
    }

    // 822 obf: e.edd._nvl
    method_5883(): number[] | undefined {
        return this.field_7450;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.edd.a
method_6346 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7656 = arg0.g2() / field_8298;
            this.field_7657 = arg0.g2() / field_8298;
            this.field_7658 = arg0.g2() / field_8298;
            this.field_7659 = arg0.g2() / field_8298;
        } else if (var1 === 2) {
            this.field_7660 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7460 = arg0.g4s();
            this.field_7461 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7661 = arg0.g1();
            this.field_7662 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7466 = this.field_7467 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7663 = arg0.g4s();
            this.field_7664 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7458 = arg0.g2();
            this.field_7459 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7668 = arg0.g2();
            this.field_7669 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7450 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7450[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7670 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7671 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7457 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7510 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7672 = arg0.g1() === 1;
            this.field_7673 = arg0.g2();
            this.field_7526 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7666 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7674 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7667 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7475 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7462 = arg0.g4s();
            if (this.field_7462 === -1) {
                this.field_7462 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7463 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7665 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7675 = false;
        } else if (var1 === 27) {
            this.field_7468 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7469 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this._internal_lbu = this.field_7479 = arg0.g2s() / field_8298;
            } else {
                this._internal_lbu = arg0.g2s() / field_8298;
                this.field_7479 = arg0.g2s() / field_8298;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7466 = arg0.g2();
            this.field_7467 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7676 = false;
        } else if (var1 === 33) {
            this.field_7677 = true;
        } else if (var1 === 34) {
            this.field_7678 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7480 = this.field_7481 = arg0.g2s() / field_8298;
            } else {
                this.field_7480 = arg0.g2s() / field_8298;
                this.field_7481 = arg0.g2s() / field_8298;
                this.field_7482 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7478 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
