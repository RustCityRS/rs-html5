import type { Packet } from '../../bytepacking/Packet';
// 822 obf: g.flb.a
let method_7195: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 822 obf: g.flb.g
const field_9584 = 0;
// 822 obf: g.flb.h
const field_9585 = 1;
// 822 obf: g.flb.j
const field_9586 = 0;
// 822 obf: g.flb.k
const field_9587 = 1;
// 822 obf: g.flb.i
const field_9588 = 2;
// 822 obf: g.flb.l
const field_9589 = -2;
// 822 obf: g.flb.e
const field_9590 = -1;
// 822 obf: g.flb.d
const field_9591 = -1;
// 822 obf: g.flb.c
const field_9592 = 2048 / (2 * Math.PI);
// 822 obf: g.flb
export class ParticleEmitterRaw {
    // 822 obf: g.flb._he
    myID: unknown;
    // 822 obf: g.flb.type
    readonly type: number;
    // 822 obf: g.flb._nvn
    field_8951!: number;
    // 822 obf: g.flb._nvq
    field_8952!: number;
    // 822 obf: g.flb._nvr
    field_8953!: number;
    // 822 obf: g.flb._nvs
    field_8954!: number;
    // 822 obf: g.flb._bat
    field_8929: number;
    // 822 obf: g.flb._lat
    field_8766!: number;
    // 822 obf: g.flb._lav
    field_8767!: number;
    // 822 obf: g.flb._nta
    field_8955: number;
    // 822 obf: g.flb._ntc
    field_8956: number | undefined;
    // 822 obf: g.flb._law
    field_8768: number | undefined;
    // 822 obf: g.flb._lax
    field_8769: number;
    // 822 obf: g.flb._lbc
    field_8772!: number;
    // 822 obf: g.flb._lbe
    field_8773!: number;
    // 822 obf: g.flb._lbf
    field_8774: number | undefined;
    // 822 obf: g.flb._lbh
    field_8775: number;
    // 822 obf: g.flb._nvu
    field_8957!: number;
    // 822 obf: g.flb._nvv
    field_8958!: number;
    // 822 obf: g.flb._ntd
    field_8959: boolean;
    // 822 obf: g.flb._ntf
    field_8960: number | undefined;
    // 822 obf: g.flb._ntg
    field_8961: number;
    // 822 obf: g.flb._lbp
    field_8781: number;
    // 822 obf: g.flb._cnm
    field_8962: number;
    // 822 obf: g.flb._laq
    field_8764!: number;
    // 822 obf: g.flb._las
    field_8765!: number;
    // 822 obf: g.flb._nvw
    field_8963!: number;
    // 822 obf: g.flb._nvx
    field_8964!: number;
    // 822 obf: g.flb._nth
    field_8965: number;
    // 822 obf: g.flb._nti
    field_8966: number;
    // 822 obf: g.flb._lap
    field_8763: number;
    // 822 obf: g.flb._ntj
    field_8967: boolean;
    // 822 obf: g.flb.loop
    loop: boolean;
    // 822 obf: g.flb._ntk
    field_8968: number;
    // 822 obf: g.flb._gen
    field_8881: number;
    // 822 obf: g.flb._ntm
    field_8969: number;
    // 822 obf: g.flb._ntn
    field_8970: boolean;
    // 822 obf: g.flb._lby
    field_8787: number;
    // 822 obf: g.flb._lbz
    field_8788: number;
    // 822 obf: g.flb._lca
    field_8789: number;
    // 822 obf: g.flb._lbu
    field_8785: number;
    // 822 obf: g.flb._lbw
    field_8786: number;
    // 822 obf: g.flb._nto
    field_8971: boolean;
    // 822 obf: g.flb._ntq
    field_8972: boolean;
    // 822 obf: g.flb._nts
    field_8973: boolean;
    // 822 obf: g.flb._igg
    field_8784: boolean;
    // 822 obf: g.flb._ldb
    field_8756: number[] | undefined;

    // 822 obf: g.flb.<init>
    constructor(arg0: Packet);
    // 822 obf: g.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_9584;

        this.field_8929 = field_9586;

        this.field_8955 = field_9586;
        this.field_8956 = undefined;
        this.field_8768 = undefined;
        this.field_8769 = 100;

        this.field_8774 = undefined;
        this.field_8775 = 100;

        this.field_8959 = true;
        this.field_8960 = undefined;
        this.field_8961 = 100;
        this.field_8781 = 100;
        this.field_8962 = -1;

        this.field_8965 = -2;
        this.field_8966 = -2;
        this.field_8763 = 0;
        this.field_8967 = true;
        this.loop = true;
        this.field_8968 = -1;
        this.field_8881 = -1;
        this.field_8969 = 0;
        this.field_8970 = true;
        this.field_8787 = 0;
        this.field_8788 = 0;
        this.field_8789 = 0;
        this.field_8785 = 0;
        this.field_8786 = 0;
        this.field_8971 = true;
        this.field_8972 = false;
        this.field_8973 = true;
        this.field_8784 = false;
        this.field_8756 = undefined;

        method_7195.call(this, arg0);
    }

    // 822 obf: g.flb._ntu
    method_6766(): number {
        return this.field_8951;
    }

    // 822 obf: g.flb._ntw
    method_6767(): number {
        return this.field_8952;
    }

    // 822 obf: g.flb._ntx
    method_6768(): number {
        return this.field_8953;
    }

    // 822 obf: g.flb._ntz
    method_6769(): number {
        return this.field_8954;
    }

    // 822 obf: g.flb._nua
    method_6770(): number {
        return this.field_8766;
    }

    // 822 obf: g.flb._nub
    method_6771(): number {
        return this.field_8767;
    }

    // 822 obf: g.flb._nud
    method_6772(): number {
        return this.field_8955;
    }

    // 822 obf: g.flb._nue
    method_6773(): number | undefined {
        return this.field_8956;
    }

    // 822 obf: g.flb._ldq
    method_6487(): number | undefined {
        return this.field_8768;
    }

    // 822 obf: g.flb._lds
    method_6488(): number {
        return this.field_8769;
    }

    // 822 obf: g.flb._leb
    method_6494(): number {
        return this.field_8772;
    }

    // 822 obf: g.flb._led
    method_6495(): number {
        return this.field_8773;
    }

    // 822 obf: g.flb._ldy
    method_6492(): number | undefined {
        return this.field_8774;
    }

    // 822 obf: g.flb._lea
    method_6493(): number {
        return this.field_8775;
    }

    // 822 obf: g.flb._nug
    method_6774(): number {
        return this.field_8957;
    }

    // 822 obf: g.flb._nui
    method_6775(): number {
        return this.field_8958;
    }

    // 822 obf: g.flb._nuk
    method_6776(): boolean {
        return this.field_8959;
    }

    // 822 obf: g.flb._nul
    method_6777(): number | undefined {
        return this.field_8960;
    }

    // 822 obf: g.flb._nuo
    method_6778(): number {
        return this.field_8961;
    }

    // 822 obf: g.flb._lei
    method_6499(): number {
        return this.field_8781;
    }

    // 822 obf: g.flb._nuq
    getMaterial(): number {
        return this.field_8962;
    }

    // 822 obf: g.flb._nur
    method_6779(): number {
        return this.field_8764;
    }

    // 822 obf: g.flb._nus
    method_6780(): number {
        return this.field_8765;
    }

    // 822 obf: g.flb._nuu
    method_6781(): number {
        return this.field_8963;
    }

    // 822 obf: g.flb._nuw
    method_6782(): number {
        return this.field_8964;
    }

    // 822 obf: g.flb._ldk
    method_6484(): number {
        return this.field_8763;
    }

    // 822 obf: g.flb._nuy
    method_6783(): boolean {
        return this.field_8970;
    }

    // 822 obf: g.flb._nva
    method_6784(): number {
        return this.field_8785;
    }

    // 822 obf: g.flb._nvc
    method_6785(): number {
        return this.field_8786;
    }

    // 822 obf: g.flb._nvd
    method_6786(): number {
        return this.field_8787;
    }

    // 822 obf: g.flb._nve
    method_6787(): number {
        return this.field_8788;
    }

    // 822 obf: g.flb._nvg
    method_6788(): number {
        return this.field_8789;
    }

    // 822 obf: g.flb._nvi
    method_6789(): boolean {
        return this.field_8971;
    }

    // 822 obf: g.flb._nvj
    method_6790(): boolean {
        return this.field_8784;
    }

    // 822 obf: g.flb._nvl
    method_6791(): number[] | undefined {
        return this.field_8756;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.flb.a
method_7195 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8951 = arg0.g2() / field_9592;
            this.field_8952 = arg0.g2() / field_9592;
            this.field_8953 = arg0.g2() / field_9592;
            this.field_8954 = arg0.g2() / field_9592;
        } else if (var1 === 2) {
            this.field_8929 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8766 = arg0.g4s();
            this.field_8767 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8955 = arg0.g1();
            this.field_8956 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_8772 = this.field_8773 = arg0.g2();
        } else if (var1 === 6) {
            this.field_8957 = arg0.g4s();
            this.field_8958 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_8764 = arg0.g2();
            this.field_8765 = arg0.g2();
        } else if (var1 === 8) {
            this.field_8963 = arg0.g2();
            this.field_8964 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_8756 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_8756[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_8965 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_8966 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_8763 = arg0.g2();
        } else if (var1 === 15) {
            this.field_8962 = arg0.g2();
        } else if (var1 === 16) {
            this.field_8967 = arg0.g1() === 1;
            this.field_8968 = arg0.g2();
            this.field_8881 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_8960 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_8969 = arg0.g1();
        } else if (var1 === 20) {
            this.field_8961 = arg0.g1();
        } else if (var1 === 21) {
            this.field_8781 = arg0.g1();
        } else if (var1 === 22) {
            this.field_8768 = arg0.g4s();
            if (this.field_8768 === -1) {
                this.field_8768 = undefined;
            }
        } else if (var1 === 23) {
            this.field_8769 = arg0.g1();
        } else if (var1 === 24) {
            this.field_8959 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_8970 = false;
        } else if (var1 === 27) {
            this.field_8774 = arg0.g2();
        } else if (var1 === 28) {
            this.field_8775 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_8785 = this.field_8786 = arg0.g2s() / field_9592;
            } else {
                this.field_8785 = arg0.g2s() / field_9592;
                this.field_8786 = arg0.g2s() / field_9592;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_8772 = arg0.g2();
            this.field_8773 = arg0.g2();
        } else if (var1 === 32) {
            this.field_8971 = false;
        } else if (var1 === 33) {
            this.field_8972 = true;
        } else if (var1 === 34) {
            this.field_8973 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_8787 = this.field_8788 = arg0.g2s() / field_9592;
            } else {
                this.field_8787 = arg0.g2s() / field_9592;
                this.field_8788 = arg0.g2s() / field_9592;
                this.field_8789 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_8784 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
