import type { Packet } from '../../bytepacking/Packet';
// 855 obf: h.flb.a
let method_7182: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 855 obf: h.flb.g
const field_9557 = 0;
// 855 obf: h.flb.h
const field_9558 = 1;
// 855 obf: h.flb.j
const field_9559 = 0;
// 855 obf: h.flb.k
const field_9560 = 1;
// 855 obf: h.flb.i
const field_9561 = 2;
// 855 obf: h.flb.l
const field_9562 = -2;
// 855 obf: h.flb.e
const field_9563 = -1;
// 855 obf: h.flb.d
const field_9564 = -1;
// 855 obf: h.flb.c
const field_9565 = 2048 / (2 * Math.PI);
// 855 obf: h.flb
export class ParticleEmitterRaw {
    // 855 obf: h.flb._he
    myID: unknown;
    // 855 obf: h.flb.type
    readonly type: number;
    // 855 obf: h.flb._nvn
    field_8924!: number;
    // 855 obf: h.flb._nvq
    field_8925!: number;
    // 855 obf: h.flb._nvr
    field_8926!: number;
    // 855 obf: h.flb._nvs
    field_8927!: number;
    // 855 obf: h.flb._bat
    field_8902: number;
    // 855 obf: h.flb._lat
    field_8739!: number;
    // 855 obf: h.flb._lav
    field_8740!: number;
    // 855 obf: h.flb._nta
    field_8928: number;
    // 855 obf: h.flb._ntc
    field_8929: number | undefined;
    // 855 obf: h.flb._law
    field_8741: number | undefined;
    // 855 obf: h.flb._lax
    field_8742: number;
    // 855 obf: h.flb._lbc
    field_8745!: number;
    // 855 obf: h.flb._lbe
    field_8746!: number;
    // 855 obf: h.flb._lbf
    field_8747: number | undefined;
    // 855 obf: h.flb._lbh
    field_8748: number;
    // 855 obf: h.flb._nvu
    field_8930!: number;
    // 855 obf: h.flb._nvv
    field_8931!: number;
    // 855 obf: h.flb._ntd
    field_8932: boolean;
    // 855 obf: h.flb._ntf
    field_8933: number | undefined;
    // 855 obf: h.flb._ntg
    field_8934: number;
    // 855 obf: h.flb._lbp
    field_8754: number;
    // 855 obf: h.flb._cnm
    field_8935: number;
    // 855 obf: h.flb._laq
    field_8737!: number;
    // 855 obf: h.flb._las
    field_8738!: number;
    // 855 obf: h.flb._nvw
    field_8936!: number;
    // 855 obf: h.flb._nvx
    field_8937!: number;
    // 855 obf: h.flb._nth
    field_8938: number;
    // 855 obf: h.flb._nti
    field_8939: number;
    // 855 obf: h.flb._lap
    field_8736: number;
    // 855 obf: h.flb._ntj
    field_8940: boolean;
    // 855 obf: h.flb.loop
    loop: boolean;
    // 855 obf: h.flb._ntk
    field_8941: number;
    // 855 obf: h.flb._gen
    field_8854: number;
    // 855 obf: h.flb._ntm
    field_8942: number;
    // 855 obf: h.flb._ntn
    field_8943: boolean;
    // 855 obf: h.flb._lby
    field_8760: number;
    // 855 obf: h.flb._lbz
    field_8761: number;
    // 855 obf: h.flb._lca
    field_8762: number;
    // 855 obf: h.flb._lbu
    field_8758: number;
    // 855 obf: h.flb._lbw
    field_8759: number;
    // 855 obf: h.flb._nto
    field_8944: boolean;
    // 855 obf: h.flb._ntq
    field_8945: boolean;
    // 855 obf: h.flb._nts
    field_8946: boolean;
    // 855 obf: h.flb._ikf
    field_8757: boolean;
    // 855 obf: h.flb._ldb
    field_8729: number[] | undefined;

    // 855 obf: h.flb.<init>
    constructor(arg0: Packet);
    // 855 obf: h.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_9557;

        this.field_8902 = field_9559;

        this.field_8928 = field_9559;
        this.field_8929 = undefined;
        this.field_8741 = undefined;
        this.field_8742 = 100;

        this.field_8747 = undefined;
        this.field_8748 = 100;

        this.field_8932 = true;
        this.field_8933 = undefined;
        this.field_8934 = 100;
        this.field_8754 = 100;
        this.field_8935 = -1;

        this.field_8938 = -2;
        this.field_8939 = -2;
        this.field_8736 = 0;
        this.field_8940 = true;
        this.loop = true;
        this.field_8941 = -1;
        this.field_8854 = -1;
        this.field_8942 = 0;
        this.field_8943 = true;
        this.field_8760 = 0;
        this.field_8761 = 0;
        this.field_8762 = 0;
        this.field_8758 = 0;
        this.field_8759 = 0;
        this.field_8944 = true;
        this.field_8945 = false;
        this.field_8946 = true;
        this.field_8757 = false;
        this.field_8729 = undefined;

        method_7182.call(this, arg0);
    }

    // 855 obf: h.flb._ntu
    method_6755(): number {
        return this.field_8924;
    }

    // 855 obf: h.flb._ntw
    method_6756(): number {
        return this.field_8925;
    }

    // 855 obf: h.flb._ntx
    method_6757(): number {
        return this.field_8926;
    }

    // 855 obf: h.flb._ntz
    method_6758(): number {
        return this.field_8927;
    }

    // 855 obf: h.flb._nua
    method_6759(): number {
        return this.field_8739;
    }

    // 855 obf: h.flb._nub
    method_6760(): number {
        return this.field_8740;
    }

    // 855 obf: h.flb._nud
    method_6761(): number {
        return this.field_8928;
    }

    // 855 obf: h.flb._nue
    method_6762(): number | undefined {
        return this.field_8929;
    }

    // 855 obf: h.flb._ldq
    method_6476(): number | undefined {
        return this.field_8741;
    }

    // 855 obf: h.flb._lds
    method_6477(): number {
        return this.field_8742;
    }

    // 855 obf: h.flb._leb
    method_6483(): number {
        return this.field_8745;
    }

    // 855 obf: h.flb._led
    method_6484(): number {
        return this.field_8746;
    }

    // 855 obf: h.flb._ldy
    method_6481(): number | undefined {
        return this.field_8747;
    }

    // 855 obf: h.flb._lea
    method_6482(): number {
        return this.field_8748;
    }

    // 855 obf: h.flb._nug
    method_6763(): number {
        return this.field_8930;
    }

    // 855 obf: h.flb._nui
    method_6764(): number {
        return this.field_8931;
    }

    // 855 obf: h.flb._nuk
    method_6765(): boolean {
        return this.field_8932;
    }

    // 855 obf: h.flb._nul
    method_6766(): number | undefined {
        return this.field_8933;
    }

    // 855 obf: h.flb._nuo
    method_6767(): number {
        return this.field_8934;
    }

    // 855 obf: h.flb._lei
    method_6488(): number {
        return this.field_8754;
    }

    // 855 obf: h.flb._nuq
    getMaterial(): number {
        return this.field_8935;
    }

    // 855 obf: h.flb._nur
    method_6768(): number {
        return this.field_8737;
    }

    // 855 obf: h.flb._nus
    method_6769(): number {
        return this.field_8738;
    }

    // 855 obf: h.flb._nuu
    method_6770(): number {
        return this.field_8936;
    }

    // 855 obf: h.flb._nuw
    method_6771(): number {
        return this.field_8937;
    }

    // 855 obf: h.flb._ldk
    method_6473(): number {
        return this.field_8736;
    }

    // 855 obf: h.flb._nuy
    method_6772(): boolean {
        return this.field_8943;
    }

    // 855 obf: h.flb._nva
    method_6773(): number {
        return this.field_8758;
    }

    // 855 obf: h.flb._nvc
    method_6774(): number {
        return this.field_8759;
    }

    // 855 obf: h.flb._nvd
    method_6775(): number {
        return this.field_8760;
    }

    // 855 obf: h.flb._nve
    method_6776(): number {
        return this.field_8761;
    }

    // 855 obf: h.flb._nvg
    method_6777(): number {
        return this.field_8762;
    }

    // 855 obf: h.flb._nvi
    method_6778(): boolean {
        return this.field_8944;
    }

    // 855 obf: h.flb._nvj
    method_6779(): boolean {
        return this.field_8757;
    }

    // 855 obf: h.flb._nvl
    method_6780(): number[] | undefined {
        return this.field_8729;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.flb.a
method_7182 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8924 = arg0.g2() / field_9565;
            this.field_8925 = arg0.g2() / field_9565;
            this.field_8926 = arg0.g2() / field_9565;
            this.field_8927 = arg0.g2() / field_9565;
        } else if (var1 === 2) {
            this.field_8902 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8739 = arg0.g4s();
            this.field_8740 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8928 = arg0.g1();
            this.field_8929 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_8745 = this.field_8746 = arg0.g2();
        } else if (var1 === 6) {
            this.field_8930 = arg0.g4s();
            this.field_8931 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_8737 = arg0.g2();
            this.field_8738 = arg0.g2();
        } else if (var1 === 8) {
            this.field_8936 = arg0.g2();
            this.field_8937 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_8729 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_8729[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_8938 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_8939 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_8736 = arg0.g2();
        } else if (var1 === 15) {
            this.field_8935 = arg0.g2();
        } else if (var1 === 16) {
            this.field_8940 = arg0.g1() === 1;
            this.field_8941 = arg0.g2();
            this.field_8854 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_8933 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_8942 = arg0.g1();
        } else if (var1 === 20) {
            this.field_8934 = arg0.g1();
        } else if (var1 === 21) {
            this.field_8754 = arg0.g1();
        } else if (var1 === 22) {
            this.field_8741 = arg0.g4s();
            if (this.field_8741 === -1) {
                this.field_8741 = undefined;
            }
        } else if (var1 === 23) {
            this.field_8742 = arg0.g1();
        } else if (var1 === 24) {
            this.field_8932 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_8943 = false;
        } else if (var1 === 27) {
            this.field_8747 = arg0.g2();
        } else if (var1 === 28) {
            this.field_8748 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_8758 = this.field_8759 = arg0.g2s() / field_9565;
            } else {
                this.field_8758 = arg0.g2s() / field_9565;
                this.field_8759 = arg0.g2s() / field_9565;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_8745 = arg0.g2();
            this.field_8746 = arg0.g2();
        } else if (var1 === 32) {
            this.field_8944 = false;
        } else if (var1 === 33) {
            this.field_8945 = true;
        } else if (var1 === 34) {
            this.field_8946 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_8760 = this.field_8761 = arg0.g2s() / field_9565;
            } else {
                this.field_8760 = arg0.g2s() / field_9565;
                this.field_8761 = arg0.g2s() / field_9565;
                this.field_8762 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_8757 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
