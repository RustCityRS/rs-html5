import type { Packet } from '../../bytepacking/Packet';
// 789 obf: f.flb.a
let method_7040: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 789 obf: f.flb.g
const field_9355 = 0;
// 789 obf: f.flb.h
const field_9356 = 1;
// 789 obf: f.flb.j
const field_9357 = 0;
// 789 obf: f.flb.k
const field_9358 = 1;
// 789 obf: f.flb.i
const field_9359 = 2;
// 789 obf: f.flb.l
const field_9360 = -2;
// 789 obf: f.flb.e
const field_9361 = -1;
// 789 obf: f.flb.d
const field_9362 = -1;
// 789 obf: f.flb.c
const field_9363 = 2048 / (2 * Math.PI);
// 789 obf: f.flb
export class ParticleEmitterRaw {
    // 789 obf: f.flb._hc
    myID: unknown;
    // 789 obf: f.flb.type
    readonly type: number;
    // 789 obf: f.flb._nvn
    field_8722!: number;
    // 789 obf: f.flb._nvq
    field_8723!: number;
    // 789 obf: f.flb._nvr
    field_8724!: number;
    // 789 obf: f.flb._nvs
    field_8725!: number;
    // 789 obf: f.flb._bat
    field_8700: number;
    // 789 obf: f.flb._lat
    field_8539!: number;
    // 789 obf: f.flb._lav
    field_8540!: number;
    // 789 obf: f.flb._nta
    field_8726: number;
    // 789 obf: f.flb._ntc
    field_8727: number | undefined;
    // 789 obf: f.flb._law
    field_8541: number | undefined;
    // 789 obf: f.flb._lax
    field_8542: number;
    // 789 obf: f.flb._lbc
    field_8545!: number;
    // 789 obf: f.flb._lbe
    field_8546!: number;
    // 789 obf: f.flb._lbf
    field_8547: number | undefined;
    // 789 obf: f.flb._lbh
    field_8548: number;
    // 789 obf: f.flb._nvu
    field_8728!: number;
    // 789 obf: f.flb._nvv
    field_8729!: number;
    // 789 obf: f.flb._ntd
    field_8730: boolean;
    // 789 obf: f.flb._ntf
    field_8731: number | undefined;
    // 789 obf: f.flb._ntg
    field_8732: number;
    // 789 obf: f.flb._lbp
    field_8554: number;
    // 789 obf: f.flb._cnm
    field_8733: number;
    // 789 obf: f.flb._laq
    field_8537!: number;
    // 789 obf: f.flb._las
    field_8538!: number;
    // 789 obf: f.flb._nvw
    field_8734!: number;
    // 789 obf: f.flb._nvx
    field_8735!: number;
    // 789 obf: f.flb._nth
    field_8736: number;
    // 789 obf: f.flb._nti
    field_8737: number;
    // 789 obf: f.flb._lap
    field_8536: number;
    // 789 obf: f.flb._ntj
    field_8738: boolean;
    // 789 obf: f.flb.loop
    loop: boolean;
    // 789 obf: f.flb._ntk
    field_8739: number;
    // 789 obf: f.flb._gen
    field_8654: number;
    // 789 obf: f.flb._ntm
    field_8740: number;
    // 789 obf: f.flb._ntn
    field_8741: boolean;
    // 789 obf: f.flb._lby
    field_8560: number;
    // 789 obf: f.flb._lbz
    field_8561: number;
    // 789 obf: f.flb._lca
    field_8562: number;
    // 789 obf: f.flb._lbu
    field_8558: number;
    // 789 obf: f.flb._lbw
    field_8559: number;
    // 789 obf: f.flb._nto
    field_8742: boolean;
    // 789 obf: f.flb._ntq
    field_8743: boolean;
    // 789 obf: f.flb._nts
    field_8744: boolean;
    // 789 obf: f.flb._ibf
    field_8557: boolean;
    // 789 obf: f.flb._ldb
    field_8529: number[] | undefined;

    // 789 obf: f.flb.<init>
    constructor(arg0: Packet);
    // 789 obf: f.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_9355;

        this.field_8700 = field_9357;

        this.field_8726 = field_9357;
        this.field_8727 = undefined;
        this.field_8541 = undefined;
        this.field_8542 = 100;

        this.field_8547 = undefined;
        this.field_8548 = 100;

        this.field_8730 = true;
        this.field_8731 = undefined;
        this.field_8732 = 100;
        this.field_8554 = 100;
        this.field_8733 = -1;

        this.field_8736 = -2;
        this.field_8737 = -2;
        this.field_8536 = 0;
        this.field_8738 = true;
        this.loop = true;
        this.field_8739 = -1;
        this.field_8654 = -1;
        this.field_8740 = 0;
        this.field_8741 = true;
        this.field_8560 = 0;
        this.field_8561 = 0;
        this.field_8562 = 0;
        this.field_8558 = 0;
        this.field_8559 = 0;
        this.field_8742 = true;
        this.field_8743 = false;
        this.field_8744 = true;
        this.field_8557 = false;
        this.field_8529 = undefined;

        method_7040.call(this, arg0);
    }

    // 789 obf: f.flb._ntu
    method_6611(): number {
        return this.field_8722;
    }

    // 789 obf: f.flb._ntw
    method_6612(): number {
        return this.field_8723;
    }

    // 789 obf: f.flb._ntx
    method_6613(): number {
        return this.field_8724;
    }

    // 789 obf: f.flb._ntz
    method_6614(): number {
        return this.field_8725;
    }

    // 789 obf: f.flb._nua
    method_6615(): number {
        return this.field_8539;
    }

    // 789 obf: f.flb._nub
    method_6616(): number {
        return this.field_8540;
    }

    // 789 obf: f.flb._nud
    method_6617(): number {
        return this.field_8726;
    }

    // 789 obf: f.flb._nue
    method_6618(): number | undefined {
        return this.field_8727;
    }

    // 789 obf: f.flb._ldq
    method_6332(): number | undefined {
        return this.field_8541;
    }

    // 789 obf: f.flb._lds
    method_6333(): number {
        return this.field_8542;
    }

    // 789 obf: f.flb._leb
    method_6339(): number {
        return this.field_8545;
    }

    // 789 obf: f.flb._led
    method_6340(): number {
        return this.field_8546;
    }

    // 789 obf: f.flb._ldy
    method_6337(): number | undefined {
        return this.field_8547;
    }

    // 789 obf: f.flb._lea
    method_6338(): number {
        return this.field_8548;
    }

    // 789 obf: f.flb._nug
    method_6619(): number {
        return this.field_8728;
    }

    // 789 obf: f.flb._nui
    method_6620(): number {
        return this.field_8729;
    }

    // 789 obf: f.flb._nuk
    method_6621(): boolean {
        return this.field_8730;
    }

    // 789 obf: f.flb._nul
    method_6622(): number | undefined {
        return this.field_8731;
    }

    // 789 obf: f.flb._nuo
    method_6623(): number {
        return this.field_8732;
    }

    // 789 obf: f.flb._lei
    method_6344(): number {
        return this.field_8554;
    }

    // 789 obf: f.flb._nuq
    getMaterial(): number {
        return this.field_8733;
    }

    // 789 obf: f.flb._nur
    method_6624(): number {
        return this.field_8537;
    }

    // 789 obf: f.flb._nus
    method_6625(): number {
        return this.field_8538;
    }

    // 789 obf: f.flb._nuu
    method_6626(): number {
        return this.field_8734;
    }

    // 789 obf: f.flb._nuw
    method_6627(): number {
        return this.field_8735;
    }

    // 789 obf: f.flb._ldk
    method_6329(): number {
        return this.field_8536;
    }

    // 789 obf: f.flb._nuy
    method_6628(): boolean {
        return this.field_8741;
    }

    // 789 obf: f.flb._nva
    method_6629(): number {
        return this.field_8558;
    }

    // 789 obf: f.flb._nvc
    method_6630(): number {
        return this.field_8559;
    }

    // 789 obf: f.flb._nvd
    method_6631(): number {
        return this.field_8560;
    }

    // 789 obf: f.flb._nve
    method_6632(): number {
        return this.field_8561;
    }

    // 789 obf: f.flb._nvg
    method_6633(): number {
        return this.field_8562;
    }

    // 789 obf: f.flb._nvi
    method_6634(): boolean {
        return this.field_8742;
    }

    // 789 obf: f.flb._nvj
    method_6635(): boolean {
        return this.field_8557;
    }

    // 789 obf: f.flb._nvl
    method_6636(): number[] | undefined {
        return this.field_8529;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.flb.a
method_7040 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8722 = arg0.g2() / field_9363;
            this.field_8723 = arg0.g2() / field_9363;
            this.field_8724 = arg0.g2() / field_9363;
            this.field_8725 = arg0.g2() / field_9363;
        } else if (var1 === 2) {
            this.field_8700 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8539 = arg0.g4s();
            this.field_8540 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8726 = arg0.g1();
            this.field_8727 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_8545 = this.field_8546 = arg0.g2();
        } else if (var1 === 6) {
            this.field_8728 = arg0.g4s();
            this.field_8729 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_8537 = arg0.g2();
            this.field_8538 = arg0.g2();
        } else if (var1 === 8) {
            this.field_8734 = arg0.g2();
            this.field_8735 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_8529 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_8529[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_8736 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_8737 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_8536 = arg0.g2();
        } else if (var1 === 15) {
            this.field_8733 = arg0.g2();
        } else if (var1 === 16) {
            this.field_8738 = arg0.g1() === 1;
            this.field_8739 = arg0.g2();
            this.field_8654 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_8731 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_8740 = arg0.g1();
        } else if (var1 === 20) {
            this.field_8732 = arg0.g1();
        } else if (var1 === 21) {
            this.field_8554 = arg0.g1();
        } else if (var1 === 22) {
            this.field_8541 = arg0.g4s();
            if (this.field_8541 === -1) {
                this.field_8541 = undefined;
            }
        } else if (var1 === 23) {
            this.field_8542 = arg0.g1();
        } else if (var1 === 24) {
            this.field_8730 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_8741 = false;
        } else if (var1 === 27) {
            this.field_8547 = arg0.g2();
        } else if (var1 === 28) {
            this.field_8548 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_8558 = this.field_8559 = arg0.g2s() / field_9363;
            } else {
                this.field_8558 = arg0.g2s() / field_9363;
                this.field_8559 = arg0.g2s() / field_9363;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_8545 = arg0.g2();
            this.field_8546 = arg0.g2();
        } else if (var1 === 32) {
            this.field_8742 = false;
        } else if (var1 === 33) {
            this.field_8743 = true;
        } else if (var1 === 34) {
            this.field_8744 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_8560 = this.field_8561 = arg0.g2s() / field_9363;
            } else {
                this.field_8560 = arg0.g2s() / field_9363;
                this.field_8561 = arg0.g2s() / field_9363;
                this.field_8562 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_8557 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
