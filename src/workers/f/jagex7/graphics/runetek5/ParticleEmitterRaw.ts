import type { Packet } from '../../bytepacking/Packet';
// 831 obf: f.flb.a
let method_7171: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 831 obf: f.flb.g
const field_9627 = 0;
// 831 obf: f.flb.h
const field_9628 = 1;
// 831 obf: f.flb.j
const field_9629 = 0;
// 831 obf: f.flb.k
const field_9630 = 1;
// 831 obf: f.flb.i
const field_9631 = 2;
// 831 obf: f.flb.l
const field_9632 = -2;
// 831 obf: f.flb.e
const field_9633 = -1;
// 831 obf: f.flb.d
const field_9634 = -1;
// 831 obf: f.flb.c
const field_9635 = 2048 / (2 * Math.PI);
// 831 obf: f.flb
export class ParticleEmitterRaw {
    // 831 obf: f.flb._he
    myID: unknown;
    // 831 obf: f.flb.type
    readonly type: number;
    // 831 obf: f.flb._nvn
    field_8994!: number;
    // 831 obf: f.flb._nvq
    field_8995!: number;
    // 831 obf: f.flb._nvr
    field_8996!: number;
    // 831 obf: f.flb._nvs
    field_8997!: number;
    // 831 obf: f.flb._bat
    field_8972: number;
    // 831 obf: f.flb._lat
    field_8809!: number;
    // 831 obf: f.flb._lav
    field_8810!: number;
    // 831 obf: f.flb._nta
    field_8998: number;
    // 831 obf: f.flb._ntc
    field_8999: number | undefined;
    // 831 obf: f.flb._law
    field_8811: number | undefined;
    // 831 obf: f.flb._lax
    field_8812: number;
    // 831 obf: f.flb._lbc
    field_8815!: number;
    // 831 obf: f.flb._lbe
    field_8816!: number;
    // 831 obf: f.flb._lbf
    field_8817: number | undefined;
    // 831 obf: f.flb._lbh
    field_8818: number;
    // 831 obf: f.flb._nvu
    field_9000!: number;
    // 831 obf: f.flb._nvv
    field_9001!: number;
    // 831 obf: f.flb._ntd
    field_9002: boolean;
    // 831 obf: f.flb._ntf
    field_9003: number | undefined;
    // 831 obf: f.flb._ntg
    field_9004: number;
    // 831 obf: f.flb._lbp
    field_8824: number;
    // 831 obf: f.flb._cnm
    field_9005: number;
    // 831 obf: f.flb._laq
    field_8807!: number;
    // 831 obf: f.flb._las
    field_8808!: number;
    // 831 obf: f.flb._nvw
    field_9006!: number;
    // 831 obf: f.flb._nvx
    field_9007!: number;
    // 831 obf: f.flb._nth
    field_9008: number;
    // 831 obf: f.flb._nti
    field_9009: number;
    // 831 obf: f.flb._lap
    field_8806: number;
    // 831 obf: f.flb._ntj
    field_9010: boolean;
    // 831 obf: f.flb.loop
    loop: boolean;
    // 831 obf: f.flb._ntk
    field_9011: number;
    // 831 obf: f.flb._gen
    field_8924: number;
    // 831 obf: f.flb._ntm
    field_9012: number;
    // 831 obf: f.flb._ntn
    field_9013: boolean;
    // 831 obf: f.flb._lby
    field_8830: number;
    // 831 obf: f.flb._lbz
    field_8831: number;
    // 831 obf: f.flb._lca
    field_8832: number;
    // 831 obf: f.flb._lbu
    field_8828: number;
    // 831 obf: f.flb._lbw
    field_8829: number;
    // 831 obf: f.flb._nto
    field_9014: boolean;
    // 831 obf: f.flb._ntq
    field_9015: boolean;
    // 831 obf: f.flb._nts
    field_9016: boolean;
    // 831 obf: f.flb._ilu
    field_8827: boolean;
    // 831 obf: f.flb._ldb
    field_8799: number[] | undefined;

    // 831 obf: f.flb.<init>
    constructor(arg0: Packet);
    // 831 obf: f.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_9627;

        this.field_8972 = field_9629;

        this.field_8998 = field_9629;
        this.field_8999 = undefined;
        this.field_8811 = undefined;
        this.field_8812 = 100;

        this.field_8817 = undefined;
        this.field_8818 = 100;

        this.field_9002 = true;
        this.field_9003 = undefined;
        this.field_9004 = 100;
        this.field_8824 = 100;
        this.field_9005 = -1;

        this.field_9008 = -2;
        this.field_9009 = -2;
        this.field_8806 = 0;
        this.field_9010 = true;
        this.loop = true;
        this.field_9011 = -1;
        this.field_8924 = -1;
        this.field_9012 = 0;
        this.field_9013 = true;
        this.field_8830 = 0;
        this.field_8831 = 0;
        this.field_8832 = 0;
        this.field_8828 = 0;
        this.field_8829 = 0;
        this.field_9014 = true;
        this.field_9015 = false;
        this.field_9016 = true;
        this.field_8827 = false;
        this.field_8799 = undefined;

        method_7171.call(this, arg0);
    }

    // 831 obf: f.flb._ntu
    method_6742(): number {
        return this.field_8994;
    }

    // 831 obf: f.flb._ntw
    method_6743(): number {
        return this.field_8995;
    }

    // 831 obf: f.flb._ntx
    method_6744(): number {
        return this.field_8996;
    }

    // 831 obf: f.flb._ntz
    method_6745(): number {
        return this.field_8997;
    }

    // 831 obf: f.flb._nua
    method_6746(): number {
        return this.field_8809;
    }

    // 831 obf: f.flb._nub
    method_6747(): number {
        return this.field_8810;
    }

    // 831 obf: f.flb._nud
    method_6748(): number {
        return this.field_8998;
    }

    // 831 obf: f.flb._nue
    method_6749(): number | undefined {
        return this.field_8999;
    }

    // 831 obf: f.flb._ldq
    method_6464(): number | undefined {
        return this.field_8811;
    }

    // 831 obf: f.flb._lds
    method_6465(): number {
        return this.field_8812;
    }

    // 831 obf: f.flb._leb
    method_6471(): number {
        return this.field_8815;
    }

    // 831 obf: f.flb._led
    method_6472(): number {
        return this.field_8816;
    }

    // 831 obf: f.flb._ldy
    method_6469(): number | undefined {
        return this.field_8817;
    }

    // 831 obf: f.flb._lea
    method_6470(): number {
        return this.field_8818;
    }

    // 831 obf: f.flb._nug
    method_6750(): number {
        return this.field_9000;
    }

    // 831 obf: f.flb._nui
    method_6751(): number {
        return this.field_9001;
    }

    // 831 obf: f.flb._nuk
    method_6752(): boolean {
        return this.field_9002;
    }

    // 831 obf: f.flb._nul
    method_6753(): number | undefined {
        return this.field_9003;
    }

    // 831 obf: f.flb._nuo
    method_6754(): number {
        return this.field_9004;
    }

    // 831 obf: f.flb._lei
    method_6476(): number {
        return this.field_8824;
    }

    // 831 obf: f.flb._nuq
    getMaterial(): number {
        return this.field_9005;
    }

    // 831 obf: f.flb._nur
    method_6755(): number {
        return this.field_8807;
    }

    // 831 obf: f.flb._nus
    method_6756(): number {
        return this.field_8808;
    }

    // 831 obf: f.flb._nuu
    method_6757(): number {
        return this.field_9006;
    }

    // 831 obf: f.flb._nuw
    method_6758(): number {
        return this.field_9007;
    }

    // 831 obf: f.flb._ldk
    method_6461(): number {
        return this.field_8806;
    }

    // 831 obf: f.flb._nuy
    method_6759(): boolean {
        return this.field_9013;
    }

    // 831 obf: f.flb._nva
    method_6760(): number {
        return this.field_8828;
    }

    // 831 obf: f.flb._nvc
    method_6761(): number {
        return this.field_8829;
    }

    // 831 obf: f.flb._nvd
    method_6762(): number {
        return this.field_8830;
    }

    // 831 obf: f.flb._nve
    method_6763(): number {
        return this.field_8831;
    }

    // 831 obf: f.flb._nvg
    method_6764(): number {
        return this.field_8832;
    }

    // 831 obf: f.flb._nvi
    method_6765(): boolean {
        return this.field_9014;
    }

    // 831 obf: f.flb._nvj
    method_6766(): boolean {
        return this.field_8827;
    }

    // 831 obf: f.flb._nvl
    method_6767(): number[] | undefined {
        return this.field_8799;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.flb.a
method_7171 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8994 = arg0.g2() / field_9635;
            this.field_8995 = arg0.g2() / field_9635;
            this.field_8996 = arg0.g2() / field_9635;
            this.field_8997 = arg0.g2() / field_9635;
        } else if (var1 === 2) {
            this.field_8972 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8809 = arg0.g4s();
            this.field_8810 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8998 = arg0.g1();
            this.field_8999 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_8815 = this.field_8816 = arg0.g2();
        } else if (var1 === 6) {
            this.field_9000 = arg0.g4s();
            this.field_9001 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_8807 = arg0.g2();
            this.field_8808 = arg0.g2();
        } else if (var1 === 8) {
            this.field_9006 = arg0.g2();
            this.field_9007 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_8799 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_8799[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_9008 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_9009 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_8806 = arg0.g2();
        } else if (var1 === 15) {
            this.field_9005 = arg0.g2();
        } else if (var1 === 16) {
            this.field_9010 = arg0.g1() === 1;
            this.field_9011 = arg0.g2();
            this.field_8924 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_9003 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_9012 = arg0.g1();
        } else if (var1 === 20) {
            this.field_9004 = arg0.g1();
        } else if (var1 === 21) {
            this.field_8824 = arg0.g1();
        } else if (var1 === 22) {
            this.field_8811 = arg0.g4s();
            if (this.field_8811 === -1) {
                this.field_8811 = undefined;
            }
        } else if (var1 === 23) {
            this.field_8812 = arg0.g1();
        } else if (var1 === 24) {
            this.field_9002 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_9013 = false;
        } else if (var1 === 27) {
            this.field_8817 = arg0.g2();
        } else if (var1 === 28) {
            this.field_8818 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_8828 = this.field_8829 = arg0.g2s() / field_9635;
            } else {
                this.field_8828 = arg0.g2s() / field_9635;
                this.field_8829 = arg0.g2s() / field_9635;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_8815 = arg0.g2();
            this.field_8816 = arg0.g2();
        } else if (var1 === 32) {
            this.field_9014 = false;
        } else if (var1 === 33) {
            this.field_9015 = true;
        } else if (var1 === 34) {
            this.field_9016 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_8830 = this.field_8831 = arg0.g2s() / field_9635;
            } else {
                this.field_8830 = arg0.g2s() / field_9635;
                this.field_8831 = arg0.g2s() / field_9635;
                this.field_8832 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_8827 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
