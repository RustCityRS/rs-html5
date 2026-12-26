import type { Packet } from '../../bytepacking/Packet';
// 783 obf: g.flb.a
let method_6956: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 783 obf: g.flb.g
const field_9244 = 0;
// 783 obf: g.flb.h
const field_9245 = 1;
// 783 obf: g.flb.j
const field_9246 = 0;
// 783 obf: g.flb.k
const field_9247 = 1;
// 783 obf: g.flb.i
const field_9248 = 2;
// 783 obf: g.flb.l
const field_9249 = -2;
// 783 obf: g.flb.e
const field_9250 = -1;
// 783 obf: g.flb.d
const field_9251 = -1;
// 783 obf: g.flb.c
const field_9252 = 2048 / (2 * Math.PI);
// 783 obf: g.flb
export class ParticleEmitterRaw {
    // 783 obf: g.flb._ha
    myID: unknown;
    // 783 obf: g.flb.type
    readonly type: number;
    // 783 obf: g.flb._nvn
    field_8616!: number;
    // 783 obf: g.flb._nvq
    field_8617!: number;
    // 783 obf: g.flb._nvr
    field_8618!: number;
    // 783 obf: g.flb._nvs
    field_8619!: number;
    // 783 obf: g.flb._bat
    field_8594: number;
    // 783 obf: g.flb._lat
    field_8431!: number;
    // 783 obf: g.flb._lav
    field_8432!: number;
    // 783 obf: g.flb._nta
    field_8620: number;
    // 783 obf: g.flb._ntc
    field_8621: number | undefined;
    // 783 obf: g.flb._law
    field_8433: number | undefined;
    // 783 obf: g.flb._lax
    field_8434: number;
    // 783 obf: g.flb._lbc
    field_8437!: number;
    // 783 obf: g.flb._lbe
    field_8438!: number;
    // 783 obf: g.flb._lbf
    field_8439: number | undefined;
    // 783 obf: g.flb._lbh
    field_8440: number;
    // 783 obf: g.flb._nvu
    field_8622!: number;
    // 783 obf: g.flb._nvv
    field_8623!: number;
    // 783 obf: g.flb._ntd
    field_8624: boolean;
    // 783 obf: g.flb._ntf
    field_8625: number | undefined;
    // 783 obf: g.flb._ntg
    field_8626: number;
    // 783 obf: g.flb._lbp
    field_8446: number;
    // 783 obf: g.flb._cnm
    field_8627: number;
    // 783 obf: g.flb._laq
    field_8429!: number;
    // 783 obf: g.flb._las
    field_8430!: number;
    // 783 obf: g.flb._nvw
    field_8628!: number;
    // 783 obf: g.flb._nvx
    field_8629!: number;
    // 783 obf: g.flb._nth
    field_8630: number;
    // 783 obf: g.flb._nti
    field_8631: number;
    // 783 obf: g.flb._lap
    field_8428: number;
    // 783 obf: g.flb._ntj
    field_8632: boolean;
    // 783 obf: g.flb.loop
    loop: boolean;
    // 783 obf: g.flb._ntk
    field_8633: number;
    // 783 obf: g.flb._gen
    field_8546: number;
    // 783 obf: g.flb._ntm
    field_8634: number;
    // 783 obf: g.flb._ntn
    field_8635: boolean;
    // 783 obf: g.flb._lby
    field_8452: number;
    // 783 obf: g.flb._lbz
    field_8453: number;
    // 783 obf: g.flb._lca
    field_8454: number;
    // 783 obf: g.flb._lbu
    field_8450: number;
    // 783 obf: g.flb._lbw
    field_8451: number;
    // 783 obf: g.flb._nto
    field_8636: boolean;
    // 783 obf: g.flb._ntq
    field_8637: boolean;
    // 783 obf: g.flb._nts
    field_8638: boolean;
    // 783 obf: g.flb._hyn
    field_8449: boolean;
    // 783 obf: g.flb._ldb
    field_8421: number[] | undefined;

    // 783 obf: g.flb.<init>
    constructor(arg0: Packet);
    // 783 obf: g.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_9244;

        this.field_8594 = field_9246;

        this.field_8620 = field_9246;
        this.field_8621 = undefined;
        this.field_8433 = undefined;
        this.field_8434 = 100;

        this.field_8439 = undefined;
        this.field_8440 = 100;

        this.field_8624 = true;
        this.field_8625 = undefined;
        this.field_8626 = 100;
        this.field_8446 = 100;
        this.field_8627 = -1;

        this.field_8630 = -2;
        this.field_8631 = -2;
        this.field_8428 = 0;
        this.field_8632 = true;
        this.loop = true;
        this.field_8633 = -1;
        this.field_8546 = -1;
        this.field_8634 = 0;
        this.field_8635 = true;
        this.field_8452 = 0;
        this.field_8453 = 0;
        this.field_8454 = 0;
        this.field_8450 = 0;
        this.field_8451 = 0;
        this.field_8636 = true;
        this.field_8637 = false;
        this.field_8638 = true;
        this.field_8449 = false;
        this.field_8421 = undefined;

        method_6956.call(this, arg0);
    }

    // 783 obf: g.flb._ntu
    method_6527(): number {
        return this.field_8616;
    }

    // 783 obf: g.flb._ntw
    method_6528(): number {
        return this.field_8617;
    }

    // 783 obf: g.flb._ntx
    method_6529(): number {
        return this.field_8618;
    }

    // 783 obf: g.flb._ntz
    method_6530(): number {
        return this.field_8619;
    }

    // 783 obf: g.flb._nua
    method_6531(): number {
        return this.field_8431;
    }

    // 783 obf: g.flb._nub
    method_6532(): number {
        return this.field_8432;
    }

    // 783 obf: g.flb._nud
    method_6533(): number {
        return this.field_8620;
    }

    // 783 obf: g.flb._nue
    method_6534(): number | undefined {
        return this.field_8621;
    }

    // 783 obf: g.flb._ldq
    method_6248(): number | undefined {
        return this.field_8433;
    }

    // 783 obf: g.flb._lds
    method_6249(): number {
        return this.field_8434;
    }

    // 783 obf: g.flb._leb
    method_6255(): number {
        return this.field_8437;
    }

    // 783 obf: g.flb._led
    method_6256(): number {
        return this.field_8438;
    }

    // 783 obf: g.flb._ldy
    method_6253(): number | undefined {
        return this.field_8439;
    }

    // 783 obf: g.flb._lea
    method_6254(): number {
        return this.field_8440;
    }

    // 783 obf: g.flb._nug
    method_6535(): number {
        return this.field_8622;
    }

    // 783 obf: g.flb._nui
    method_6536(): number {
        return this.field_8623;
    }

    // 783 obf: g.flb._nuk
    method_6537(): boolean {
        return this.field_8624;
    }

    // 783 obf: g.flb._nul
    method_6538(): number | undefined {
        return this.field_8625;
    }

    // 783 obf: g.flb._nuo
    method_6539(): number {
        return this.field_8626;
    }

    // 783 obf: g.flb._lei
    method_6260(): number {
        return this.field_8446;
    }

    // 783 obf: g.flb._nuq
    getMaterial(): number {
        return this.field_8627;
    }

    // 783 obf: g.flb._nur
    method_6540(): number {
        return this.field_8429;
    }

    // 783 obf: g.flb._nus
    method_6541(): number {
        return this.field_8430;
    }

    // 783 obf: g.flb._nuu
    method_6542(): number {
        return this.field_8628;
    }

    // 783 obf: g.flb._nuw
    method_6543(): number {
        return this.field_8629;
    }

    // 783 obf: g.flb._ldk
    method_6245(): number {
        return this.field_8428;
    }

    // 783 obf: g.flb._nuy
    method_6544(): boolean {
        return this.field_8635;
    }

    // 783 obf: g.flb._nva
    method_6545(): number {
        return this.field_8450;
    }

    // 783 obf: g.flb._nvc
    method_6546(): number {
        return this.field_8451;
    }

    // 783 obf: g.flb._nvd
    method_6547(): number {
        return this.field_8452;
    }

    // 783 obf: g.flb._nve
    method_6548(): number {
        return this.field_8453;
    }

    // 783 obf: g.flb._nvg
    method_6549(): number {
        return this.field_8454;
    }

    // 783 obf: g.flb._nvi
    method_6550(): boolean {
        return this.field_8636;
    }

    // 783 obf: g.flb._nvj
    method_6551(): boolean {
        return this.field_8449;
    }

    // 783 obf: g.flb._nvl
    method_6552(): number[] | undefined {
        return this.field_8421;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.flb.a
method_6956 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8616 = arg0.g2() / field_9252;
            this.field_8617 = arg0.g2() / field_9252;
            this.field_8618 = arg0.g2() / field_9252;
            this.field_8619 = arg0.g2() / field_9252;
        } else if (var1 === 2) {
            this.field_8594 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8431 = arg0.g4s();
            this.field_8432 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8620 = arg0.g1();
            this.field_8621 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_8437 = this.field_8438 = arg0.g2();
        } else if (var1 === 6) {
            this.field_8622 = arg0.g4s();
            this.field_8623 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_8429 = arg0.g2();
            this.field_8430 = arg0.g2();
        } else if (var1 === 8) {
            this.field_8628 = arg0.g2();
            this.field_8629 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_8421 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_8421[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_8630 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_8631 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_8428 = arg0.g2();
        } else if (var1 === 15) {
            this.field_8627 = arg0.g2();
        } else if (var1 === 16) {
            this.field_8632 = arg0.g1() === 1;
            this.field_8633 = arg0.g2();
            this.field_8546 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_8625 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_8634 = arg0.g1();
        } else if (var1 === 20) {
            this.field_8626 = arg0.g1();
        } else if (var1 === 21) {
            this.field_8446 = arg0.g1();
        } else if (var1 === 22) {
            this.field_8433 = arg0.g4s();
            if (this.field_8433 === -1) {
                this.field_8433 = undefined;
            }
        } else if (var1 === 23) {
            this.field_8434 = arg0.g1();
        } else if (var1 === 24) {
            this.field_8624 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_8635 = false;
        } else if (var1 === 27) {
            this.field_8439 = arg0.g2();
        } else if (var1 === 28) {
            this.field_8440 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_8450 = this.field_8451 = arg0.g2s() / field_9252;
            } else {
                this.field_8450 = arg0.g2s() / field_9252;
                this.field_8451 = arg0.g2s() / field_9252;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_8437 = arg0.g2();
            this.field_8438 = arg0.g2();
        } else if (var1 === 32) {
            this.field_8636 = false;
        } else if (var1 === 33) {
            this.field_8637 = true;
        } else if (var1 === 34) {
            this.field_8638 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_8452 = this.field_8453 = arg0.g2s() / field_9252;
            } else {
                this.field_8452 = arg0.g2s() / field_9252;
                this.field_8453 = arg0.g2s() / field_9252;
                this.field_8454 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_8449 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
