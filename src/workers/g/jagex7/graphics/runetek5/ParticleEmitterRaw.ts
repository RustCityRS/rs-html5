import type { Packet } from '../../bytepacking/Packet';
// 854 obf: g.flb.a
let method_7179: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 854 obf: g.flb.g
const field_9563 = 0;
// 854 obf: g.flb.h
const field_9564 = 1;
// 854 obf: g.flb.j
const field_9565 = 0;
// 854 obf: g.flb.k
const field_9566 = 1;
// 854 obf: g.flb.i
const field_9567 = 2;
// 854 obf: g.flb.l
const field_9568 = -2;
// 854 obf: g.flb.e
const field_9569 = -1;
// 854 obf: g.flb.d
const field_9570 = -1;
// 854 obf: g.flb.c
const field_9571 = 2048 / (2 * Math.PI);
// 854 obf: g.flb
export class ParticleEmitterRaw {
    // 854 obf: g.flb._hh
    myID: unknown;
    // 854 obf: g.flb.type
    readonly type: number;
    // 854 obf: g.flb._nvn
    field_8930!: number;
    // 854 obf: g.flb._nvq
    field_8931!: number;
    // 854 obf: g.flb._nvr
    field_8932!: number;
    // 854 obf: g.flb._nvs
    field_8933!: number;
    // 854 obf: g.flb._bat
    field_8908: number;
    // 854 obf: g.flb._lat
    field_8745!: number;
    // 854 obf: g.flb._lav
    field_8746!: number;
    // 854 obf: g.flb._nta
    field_8934: number;
    // 854 obf: g.flb._ntc
    field_8935: number | undefined;
    // 854 obf: g.flb._law
    field_8747: number | undefined;
    // 854 obf: g.flb._lax
    field_8748: number;
    // 854 obf: g.flb._lbc
    field_8751!: number;
    // 854 obf: g.flb._lbe
    field_8752!: number;
    // 854 obf: g.flb._lbf
    field_8753: number | undefined;
    // 854 obf: g.flb._lbh
    field_8754: number;
    // 854 obf: g.flb._nvu
    field_8936!: number;
    // 854 obf: g.flb._nvv
    field_8937!: number;
    // 854 obf: g.flb._ntd
    field_8938: boolean;
    // 854 obf: g.flb._ntf
    field_8939: number | undefined;
    // 854 obf: g.flb._ntg
    field_8940: number;
    // 854 obf: g.flb._lbp
    field_8760: number;
    // 854 obf: g.flb._cnm
    field_8941: number;
    // 854 obf: g.flb._laq
    field_8743!: number;
    // 854 obf: g.flb._las
    field_8744!: number;
    // 854 obf: g.flb._nvw
    field_8942!: number;
    // 854 obf: g.flb._nvx
    field_8943!: number;
    // 854 obf: g.flb._nth
    field_8944: number;
    // 854 obf: g.flb._nti
    field_8945: number;
    // 854 obf: g.flb._lap
    field_8742: number;
    // 854 obf: g.flb._ntj
    field_8946: boolean;
    // 854 obf: g.flb.loop
    loop: boolean;
    // 854 obf: g.flb._ntk
    field_8947: number;
    // 854 obf: g.flb._gen
    field_8860: number;
    // 854 obf: g.flb._ntm
    field_8948: number;
    // 854 obf: g.flb._ntn
    field_8949: boolean;
    // 854 obf: g.flb._lby
    field_8766: number;
    // 854 obf: g.flb._lbz
    field_8767: number;
    // 854 obf: g.flb._lca
    field_8768: number;
    // 854 obf: g.flb._lbu
    field_8764: number;
    // 854 obf: g.flb._lbw
    field_8765: number;
    // 854 obf: g.flb._nto
    field_8950: boolean;
    // 854 obf: g.flb._ntq
    field_8951: boolean;
    // 854 obf: g.flb._nts
    field_8952: boolean;
    // 854 obf: g.flb._ijs
    field_8763: boolean;
    // 854 obf: g.flb._ldb
    field_8735: number[] | undefined;

    // 854 obf: g.flb.<init>
    constructor(arg0: Packet);
    // 854 obf: g.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_9563;

        this.field_8908 = field_9565;

        this.field_8934 = field_9565;
        this.field_8935 = undefined;
        this.field_8747 = undefined;
        this.field_8748 = 100;

        this.field_8753 = undefined;
        this.field_8754 = 100;

        this.field_8938 = true;
        this.field_8939 = undefined;
        this.field_8940 = 100;
        this.field_8760 = 100;
        this.field_8941 = -1;

        this.field_8944 = -2;
        this.field_8945 = -2;
        this.field_8742 = 0;
        this.field_8946 = true;
        this.loop = true;
        this.field_8947 = -1;
        this.field_8860 = -1;
        this.field_8948 = 0;
        this.field_8949 = true;
        this.field_8766 = 0;
        this.field_8767 = 0;
        this.field_8768 = 0;
        this.field_8764 = 0;
        this.field_8765 = 0;
        this.field_8950 = true;
        this.field_8951 = false;
        this.field_8952 = true;
        this.field_8763 = false;
        this.field_8735 = undefined;

        method_7179.call(this, arg0);
    }

    // 854 obf: g.flb._ntu
    method_6750(): number {
        return this.field_8930;
    }

    // 854 obf: g.flb._ntw
    method_6751(): number {
        return this.field_8931;
    }

    // 854 obf: g.flb._ntx
    method_6752(): number {
        return this.field_8932;
    }

    // 854 obf: g.flb._ntz
    method_6753(): number {
        return this.field_8933;
    }

    // 854 obf: g.flb._nua
    method_6754(): number {
        return this.field_8745;
    }

    // 854 obf: g.flb._nub
    method_6755(): number {
        return this.field_8746;
    }

    // 854 obf: g.flb._nud
    method_6756(): number {
        return this.field_8934;
    }

    // 854 obf: g.flb._nue
    method_6757(): number | undefined {
        return this.field_8935;
    }

    // 854 obf: g.flb._ldq
    method_6471(): number | undefined {
        return this.field_8747;
    }

    // 854 obf: g.flb._lds
    method_6472(): number {
        return this.field_8748;
    }

    // 854 obf: g.flb._leb
    method_6478(): number {
        return this.field_8751;
    }

    // 854 obf: g.flb._led
    method_6479(): number {
        return this.field_8752;
    }

    // 854 obf: g.flb._ldy
    method_6476(): number | undefined {
        return this.field_8753;
    }

    // 854 obf: g.flb._lea
    method_6477(): number {
        return this.field_8754;
    }

    // 854 obf: g.flb._nug
    method_6758(): number {
        return this.field_8936;
    }

    // 854 obf: g.flb._nui
    method_6759(): number {
        return this.field_8937;
    }

    // 854 obf: g.flb._nuk
    method_6760(): boolean {
        return this.field_8938;
    }

    // 854 obf: g.flb._nul
    method_6761(): number | undefined {
        return this.field_8939;
    }

    // 854 obf: g.flb._nuo
    method_6762(): number {
        return this.field_8940;
    }

    // 854 obf: g.flb._lei
    method_6483(): number {
        return this.field_8760;
    }

    // 854 obf: g.flb._nuq
    getMaterial(): number {
        return this.field_8941;
    }

    // 854 obf: g.flb._nur
    method_6763(): number {
        return this.field_8743;
    }

    // 854 obf: g.flb._nus
    method_6764(): number {
        return this.field_8744;
    }

    // 854 obf: g.flb._nuu
    method_6765(): number {
        return this.field_8942;
    }

    // 854 obf: g.flb._nuw
    method_6766(): number {
        return this.field_8943;
    }

    // 854 obf: g.flb._ldk
    method_6468(): number {
        return this.field_8742;
    }

    // 854 obf: g.flb._nuy
    method_6767(): boolean {
        return this.field_8949;
    }

    // 854 obf: g.flb._nva
    method_6768(): number {
        return this.field_8764;
    }

    // 854 obf: g.flb._nvc
    method_6769(): number {
        return this.field_8765;
    }

    // 854 obf: g.flb._nvd
    method_6770(): number {
        return this.field_8766;
    }

    // 854 obf: g.flb._nve
    method_6771(): number {
        return this.field_8767;
    }

    // 854 obf: g.flb._nvg
    method_6772(): number {
        return this.field_8768;
    }

    // 854 obf: g.flb._nvi
    method_6773(): boolean {
        return this.field_8950;
    }

    // 854 obf: g.flb._nvj
    method_6774(): boolean {
        return this.field_8763;
    }

    // 854 obf: g.flb._nvl
    method_6775(): number[] | undefined {
        return this.field_8735;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.flb.a
method_7179 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8930 = arg0.g2() / field_9571;
            this.field_8931 = arg0.g2() / field_9571;
            this.field_8932 = arg0.g2() / field_9571;
            this.field_8933 = arg0.g2() / field_9571;
        } else if (var1 === 2) {
            this.field_8908 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8745 = arg0.g4s();
            this.field_8746 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8934 = arg0.g1();
            this.field_8935 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_8751 = this.field_8752 = arg0.g2();
        } else if (var1 === 6) {
            this.field_8936 = arg0.g4s();
            this.field_8937 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_8743 = arg0.g2();
            this.field_8744 = arg0.g2();
        } else if (var1 === 8) {
            this.field_8942 = arg0.g2();
            this.field_8943 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_8735 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_8735[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_8944 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_8945 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_8742 = arg0.g2();
        } else if (var1 === 15) {
            this.field_8941 = arg0.g2();
        } else if (var1 === 16) {
            this.field_8946 = arg0.g1() === 1;
            this.field_8947 = arg0.g2();
            this.field_8860 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_8939 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_8948 = arg0.g1();
        } else if (var1 === 20) {
            this.field_8940 = arg0.g1();
        } else if (var1 === 21) {
            this.field_8760 = arg0.g1();
        } else if (var1 === 22) {
            this.field_8747 = arg0.g4s();
            if (this.field_8747 === -1) {
                this.field_8747 = undefined;
            }
        } else if (var1 === 23) {
            this.field_8748 = arg0.g1();
        } else if (var1 === 24) {
            this.field_8938 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_8949 = false;
        } else if (var1 === 27) {
            this.field_8753 = arg0.g2();
        } else if (var1 === 28) {
            this.field_8754 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_8764 = this.field_8765 = arg0.g2s() / field_9571;
            } else {
                this.field_8764 = arg0.g2s() / field_9571;
                this.field_8765 = arg0.g2s() / field_9571;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_8751 = arg0.g2();
            this.field_8752 = arg0.g2();
        } else if (var1 === 32) {
            this.field_8950 = false;
        } else if (var1 === 33) {
            this.field_8951 = true;
        } else if (var1 === 34) {
            this.field_8952 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_8766 = this.field_8767 = arg0.g2s() / field_9571;
            } else {
                this.field_8766 = arg0.g2s() / field_9571;
                this.field_8767 = arg0.g2s() / field_9571;
                this.field_8768 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_8763 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
