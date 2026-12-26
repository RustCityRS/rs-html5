import type { Packet } from '../../bytepacking/Packet';
// 780 obf: g.flb.a
let method_6929: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 780 obf: g.flb.g
const field_9215 = 0;
// 780 obf: g.flb.h
const field_9216 = 1;
// 780 obf: g.flb.j
const field_9217 = 0;
// 780 obf: g.flb.k
const field_9218 = 1;
// 780 obf: g.flb.i
const field_9219 = 2;
// 780 obf: g.flb.l
const field_9220 = -2;
// 780 obf: g.flb.e
const field_9221 = -1;
// 780 obf: g.flb.d
const field_9222 = -1;
// 780 obf: g.flb.c
const field_9223 = 2048 / (2 * Math.PI);
// 780 obf: g.flb
export class ParticleEmitterRaw {
    // 780 obf: g.flb._gv
    myID: unknown;
    // 780 obf: g.flb.type
    readonly type: number;
    // 780 obf: g.flb._nvn
    field_8587!: number;
    // 780 obf: g.flb._nvq
    field_8588!: number;
    // 780 obf: g.flb._nvr
    field_8589!: number;
    // 780 obf: g.flb._nvs
    field_8590!: number;
    // 780 obf: g.flb._bat
    field_8566: number;
    // 780 obf: g.flb._lat
    field_8403!: number;
    // 780 obf: g.flb._lav
    field_8404!: number;
    // 780 obf: g.flb._nta
    field_8591: number;
    // 780 obf: g.flb._ntc
    field_8592: number | undefined;
    // 780 obf: g.flb._law
    field_8405: number | undefined;
    // 780 obf: g.flb._lax
    field_8406: number;
    // 780 obf: g.flb._lbc
    field_8409!: number;
    // 780 obf: g.flb._lbe
    field_8410!: number;
    // 780 obf: g.flb._lbf
    field_8411: number | undefined;
    // 780 obf: g.flb._lbh
    field_8412: number;
    // 780 obf: g.flb._nvu
    field_8593!: number;
    // 780 obf: g.flb._nvv
    field_8594!: number;
    // 780 obf: g.flb._ntd
    field_8595: boolean;
    // 780 obf: g.flb._ntf
    field_8596: number | undefined;
    // 780 obf: g.flb._ntg
    field_8597: number;
    // 780 obf: g.flb._lbp
    field_8418: number;
    // 780 obf: g.flb._cnm
    field_8598: number;
    // 780 obf: g.flb._laq
    field_8401!: number;
    // 780 obf: g.flb._las
    field_8402!: number;
    // 780 obf: g.flb._nvw
    field_8599!: number;
    // 780 obf: g.flb._nvx
    field_8600!: number;
    // 780 obf: g.flb._nth
    field_8601: number;
    // 780 obf: g.flb._nti
    field_8602: number;
    // 780 obf: g.flb._lap
    field_8400: number;
    // 780 obf: g.flb._ntj
    field_8603: boolean;
    // 780 obf: g.flb.loop
    loop: boolean;
    // 780 obf: g.flb._ntk
    field_8604: number;
    // 780 obf: g.flb._gen
    field_8518: number;
    // 780 obf: g.flb._ntm
    field_8605: number;
    // 780 obf: g.flb._ntn
    field_8606: boolean;
    // 780 obf: g.flb._lby
    field_8424: number;
    // 780 obf: g.flb._lbz
    field_8425: number;
    // 780 obf: g.flb._lca
    field_8426: number;
    // 780 obf: g.flb._lbu
    field_8422: number;
    // 780 obf: g.flb._lbw
    field_8423: number;
    // 780 obf: g.flb._nto
    field_8607: boolean;
    // 780 obf: g.flb._ntq
    field_8608: boolean;
    // 780 obf: g.flb._nts
    field_8609: boolean;
    // 780 obf: g.flb._hzj
    field_8421: boolean;
    // 780 obf: g.flb._ldb
    field_8393: number[] | undefined;

    // 780 obf: g.flb.<init>
    constructor(arg0: Packet);
    // 780 obf: g.flb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2710 ');
        }
        this.type = field_9215;

        this.field_8566 = field_9217;

        this.field_8591 = field_9217;
        this.field_8592 = undefined;
        this.field_8405 = undefined;
        this.field_8406 = 100;

        this.field_8411 = undefined;
        this.field_8412 = 100;

        this.field_8595 = true;
        this.field_8596 = undefined;
        this.field_8597 = 100;
        this.field_8418 = 100;
        this.field_8598 = -1;

        this.field_8601 = -2;
        this.field_8602 = -2;
        this.field_8400 = 0;
        this.field_8603 = true;
        this.loop = true;
        this.field_8604 = -1;
        this.field_8518 = -1;
        this.field_8605 = 0;
        this.field_8606 = true;
        this.field_8424 = 0;
        this.field_8425 = 0;
        this.field_8426 = 0;
        this.field_8422 = 0;
        this.field_8423 = 0;
        this.field_8607 = true;
        this.field_8608 = false;
        this.field_8609 = true;
        this.field_8421 = false;
        this.field_8393 = undefined;

        method_6929.call(this, arg0);
    }

    // 780 obf: g.flb._ntu
    method_6500(): number {
        return this.field_8587;
    }

    // 780 obf: g.flb._ntw
    method_6501(): number {
        return this.field_8588;
    }

    // 780 obf: g.flb._ntx
    method_6502(): number {
        return this.field_8589;
    }

    // 780 obf: g.flb._ntz
    method_6503(): number {
        return this.field_8590;
    }

    // 780 obf: g.flb._nua
    method_6504(): number {
        return this.field_8403;
    }

    // 780 obf: g.flb._nub
    method_6505(): number {
        return this.field_8404;
    }

    // 780 obf: g.flb._nud
    method_6506(): number {
        return this.field_8591;
    }

    // 780 obf: g.flb._nue
    method_6507(): number | undefined {
        return this.field_8592;
    }

    // 780 obf: g.flb._ldq
    method_6221(): number | undefined {
        return this.field_8405;
    }

    // 780 obf: g.flb._lds
    method_6222(): number {
        return this.field_8406;
    }

    // 780 obf: g.flb._leb
    method_6228(): number {
        return this.field_8409;
    }

    // 780 obf: g.flb._led
    method_6229(): number {
        return this.field_8410;
    }

    // 780 obf: g.flb._ldy
    method_6226(): number | undefined {
        return this.field_8411;
    }

    // 780 obf: g.flb._lea
    method_6227(): number {
        return this.field_8412;
    }

    // 780 obf: g.flb._nug
    method_6508(): number {
        return this.field_8593;
    }

    // 780 obf: g.flb._nui
    method_6509(): number {
        return this.field_8594;
    }

    // 780 obf: g.flb._nuk
    method_6510(): boolean {
        return this.field_8595;
    }

    // 780 obf: g.flb._nul
    method_6511(): number | undefined {
        return this.field_8596;
    }

    // 780 obf: g.flb._nuo
    method_6512(): number {
        return this.field_8597;
    }

    // 780 obf: g.flb._lei
    method_6233(): number {
        return this.field_8418;
    }

    // 780 obf: g.flb._nuq
    getMaterial(): number {
        return this.field_8598;
    }

    // 780 obf: g.flb._nur
    method_6513(): number {
        return this.field_8401;
    }

    // 780 obf: g.flb._nus
    method_6514(): number {
        return this.field_8402;
    }

    // 780 obf: g.flb._nuu
    method_6515(): number {
        return this.field_8599;
    }

    // 780 obf: g.flb._nuw
    method_6516(): number {
        return this.field_8600;
    }

    // 780 obf: g.flb._ldk
    method_6218(): number {
        return this.field_8400;
    }

    // 780 obf: g.flb._nuy
    method_6517(): boolean {
        return this.field_8606;
    }

    // 780 obf: g.flb._nva
    method_6518(): number {
        return this.field_8422;
    }

    // 780 obf: g.flb._nvc
    method_6519(): number {
        return this.field_8423;
    }

    // 780 obf: g.flb._nvd
    method_6520(): number {
        return this.field_8424;
    }

    // 780 obf: g.flb._nve
    method_6521(): number {
        return this.field_8425;
    }

    // 780 obf: g.flb._nvg
    method_6522(): number {
        return this.field_8426;
    }

    // 780 obf: g.flb._nvi
    method_6523(): boolean {
        return this.field_8607;
    }

    // 780 obf: g.flb._nvj
    method_6524(): boolean {
        return this.field_8421;
    }

    // 780 obf: g.flb._nvl
    method_6525(): number[] | undefined {
        return this.field_8393;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.flb.a
method_6929 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8587 = arg0.g2() / field_9223;
            this.field_8588 = arg0.g2() / field_9223;
            this.field_8589 = arg0.g2() / field_9223;
            this.field_8590 = arg0.g2() / field_9223;
        } else if (var1 === 2) {
            this.field_8566 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8403 = arg0.g4s();
            this.field_8404 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8591 = arg0.g1();
            this.field_8592 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_8409 = this.field_8410 = arg0.g2();
        } else if (var1 === 6) {
            this.field_8593 = arg0.g4s();
            this.field_8594 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_8401 = arg0.g2();
            this.field_8402 = arg0.g2();
        } else if (var1 === 8) {
            this.field_8599 = arg0.g2();
            this.field_8600 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_8393 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_8393[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_8601 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_8602 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_8400 = arg0.g2();
        } else if (var1 === 15) {
            this.field_8598 = arg0.g2();
        } else if (var1 === 16) {
            this.field_8603 = arg0.g1() === 1;
            this.field_8604 = arg0.g2();
            this.field_8518 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_8596 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_8605 = arg0.g1();
        } else if (var1 === 20) {
            this.field_8597 = arg0.g1();
        } else if (var1 === 21) {
            this.field_8418 = arg0.g1();
        } else if (var1 === 22) {
            this.field_8405 = arg0.g4s();
            if (this.field_8405 === -1) {
                this.field_8405 = undefined;
            }
        } else if (var1 === 23) {
            this.field_8406 = arg0.g1();
        } else if (var1 === 24) {
            this.field_8595 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_8606 = false;
        } else if (var1 === 27) {
            this.field_8411 = arg0.g2();
        } else if (var1 === 28) {
            this.field_8412 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_8422 = this.field_8423 = arg0.g2s() / field_9223;
            } else {
                this.field_8422 = arg0.g2s() / field_9223;
                this.field_8423 = arg0.g2s() / field_9223;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_8409 = arg0.g2();
            this.field_8410 = arg0.g2();
        } else if (var1 === 32) {
            this.field_8607 = false;
        } else if (var1 === 33) {
            this.field_8608 = true;
        } else if (var1 === 34) {
            this.field_8609 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_8424 = this.field_8425 = arg0.g2s() / field_9223;
            } else {
                this.field_8424 = arg0.g2s() / field_9223;
                this.field_8425 = arg0.g2s() / field_9223;
                this.field_8426 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_8421 = true;
        } else {
            throw new Error('2711 ' + var1);
        }
    }
};
