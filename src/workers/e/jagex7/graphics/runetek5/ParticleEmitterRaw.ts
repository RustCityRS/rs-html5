import type { Packet } from '../../bytepacking/Packet';
// 789 obf: e.edd.a
let method_6191: (this: ParticleEmitterRaw, arg0: Packet) => void;

// 789 obf: e.edd.g
const field_8063 = 0;
// 789 obf: e.edd.h
const field_8064 = 1;
// 789 obf: e.edd.j
const field_8065 = 0;
// 789 obf: e.edd.k
const field_8066 = 1;
// 789 obf: e.edd.i
const field_8067 = 2;
// 789 obf: e.edd.l
const field_8068 = -2;
// 789 obf: e.edd.e
const field_8069 = -1;
// 789 obf: e.edd.d
const field_8070 = -1;
// 789 obf: e.edd.c
const field_8071 = 2048 / (2 * Math.PI);
// 789 obf: e.edd
export class ParticleEmitterRaw {
    // 789 obf: e.edd._hc
    myID: unknown;
    // 789 obf: e.edd.type
    readonly type: number;
    // 789 obf: e.edd._nvn
    field_7432!: number;
    // 789 obf: e.edd._nvq
    field_7433!: number;
    // 789 obf: e.edd._nvr
    field_7434!: number;
    // 789 obf: e.edd._nvs
    field_7435!: number;
    // 789 obf: e.edd._bat
    field_7436: number;
    // 789 obf: e.edd._lat
    field_7240!: number;
    // 789 obf: e.edd._lav
    field_7241!: number;
    // 789 obf: e.edd._nta
    field_7437: number;
    // 789 obf: e.edd._ntc
    field_7438: number | undefined;
    // 789 obf: e.edd._law
    field_7242: number | undefined;
    // 789 obf: e.edd._lax
    field_7243: number;
    // 789 obf: e.edd._lbc
    field_7246!: number;
    // 789 obf: e.edd._lbe
    field_7247!: number;
    // 789 obf: e.edd._lbf
    field_7248: number | undefined;
    // 789 obf: e.edd._lbh
    field_7249: number;
    // 789 obf: e.edd._nvu
    field_7439!: number;
    // 789 obf: e.edd._nvv
    field_7440!: number;
    // 789 obf: e.edd._ntd
    field_7441: boolean;
    // 789 obf: e.edd._ntf
    field_7442: number | undefined;
    // 789 obf: e.edd._ntg
    field_7443: number;
    // 789 obf: e.edd._lbp
    field_7255: number;
    // 789 obf: e.edd._cnm
    field_7291: number;
    // 789 obf: e.edd._laq
    field_7238!: number;
    // 789 obf: e.edd._las
    field_7239!: number;
    // 789 obf: e.edd._nvw
    field_7444!: number;
    // 789 obf: e.edd._nvx
    field_7445!: number;
    // 789 obf: e.edd._nth
    field_7446: number;
    // 789 obf: e.edd._nti
    field_7447: number;
    // 789 obf: e.edd._lap
    field_7237: number;
    // 789 obf: e.edd._ntj
    field_7448: boolean;
    // 789 obf: e.edd.loop
    loop: boolean;
    // 789 obf: e.edd._ntk
    field_7449: number;
    // 789 obf: e.edd._gen
    field_7308: number;
    // 789 obf: e.edd._ntm
    field_7450: number;
    // 789 obf: e.edd._ntn
    field_7451: boolean;
    // 789 obf: e.edd._lby
    field_7261: number;
    // 789 obf: e.edd._lbz
    field_7262: number;
    // 789 obf: e.edd._lca
    field_7263: number;
    // 789 obf: e.edd._lbu
    field_7259: number;
    // 789 obf: e.edd._lbw
    field_7260: number;
    // 789 obf: e.edd._nto
    field_7452: boolean;
    // 789 obf: e.edd._ntq
    field_7453: boolean;
    // 789 obf: e.edd._nts
    field_7454: boolean;
    // 789 obf: e.edd._ibf
    field_7258: boolean;
    // 789 obf: e.edd._ldb
    field_7230: number[] | undefined;

    // 789 obf: e.edd.<init>
    constructor(arg0: Packet);
    // 789 obf: e.edd.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1986 ');
        }
        this.type = field_8063;

        this.field_7436 = field_8065;

        this.field_7437 = field_8065;
        this.field_7438 = undefined;
        this.field_7242 = undefined;
        this.field_7243 = 100;

        this.field_7248 = undefined;
        this.field_7249 = 100;

        this.field_7441 = true;
        this.field_7442 = undefined;
        this.field_7443 = 100;
        this.field_7255 = 100;
        this.field_7291 = -1;

        this.field_7446 = -2;
        this.field_7447 = -2;
        this.field_7237 = 0;
        this.field_7448 = true;
        this.loop = true;
        this.field_7449 = -1;
        this.field_7308 = -1;
        this.field_7450 = 0;
        this.field_7451 = true;
        this.field_7261 = 0;
        this.field_7262 = 0;
        this.field_7263 = 0;
        this.field_7259 = 0;
        this.field_7260 = 0;
        this.field_7452 = true;
        this.field_7453 = false;
        this.field_7454 = true;
        this.field_7258 = false;
        this.field_7230 = undefined;

        method_6191.call(this, arg0);
    }

    // 789 obf: e.edd._ntu
    method_5707(): number {
        return this.field_7432;
    }

    // 789 obf: e.edd._ntw
    method_5708(): number {
        return this.field_7433;
    }

    // 789 obf: e.edd._ntx
    method_5709(): number {
        return this.field_7434;
    }

    // 789 obf: e.edd._ntz
    method_5710(): number {
        return this.field_7435;
    }

    // 789 obf: e.edd._nua
    method_5711(): number {
        return this.field_7240;
    }

    // 789 obf: e.edd._nub
    method_5712(): number {
        return this.field_7241;
    }

    // 789 obf: e.edd._nud
    method_5713(): number {
        return this.field_7437;
    }

    // 789 obf: e.edd._nue
    method_5714(): number | undefined {
        return this.field_7438;
    }

    // 789 obf: e.edd._ldq
    method_5401(): number | undefined {
        return this.field_7242;
    }

    // 789 obf: e.edd._lds
    method_5402(): number {
        return this.field_7243;
    }

    // 789 obf: e.edd._leb
    method_5408(): number {
        return this.field_7246;
    }

    // 789 obf: e.edd._led
    method_5409(): number {
        return this.field_7247;
    }

    // 789 obf: e.edd._ldy
    method_5406(): number | undefined {
        return this.field_7248;
    }

    // 789 obf: e.edd._lea
    method_5407(): number {
        return this.field_7249;
    }

    // 789 obf: e.edd._nug
    method_5715(): number {
        return this.field_7439;
    }

    // 789 obf: e.edd._nui
    method_5716(): number {
        return this.field_7440;
    }

    // 789 obf: e.edd._nuk
    method_5717(): boolean {
        return this.field_7441;
    }

    // 789 obf: e.edd._nul
    method_5718(): number | undefined {
        return this.field_7442;
    }

    // 789 obf: e.edd._nuo
    method_5719(): number {
        return this.field_7443;
    }

    // 789 obf: e.edd._lei
    method_5413(): number {
        return this.field_7255;
    }

    // 789 obf: e.edd._nuq
    getMaterial(): number {
        return this.field_7291;
    }

    // 789 obf: e.edd._nur
    method_5720(): number {
        return this.field_7238;
    }

    // 789 obf: e.edd._nus
    method_5721(): number {
        return this.field_7239;
    }

    // 789 obf: e.edd._nuu
    method_5722(): number {
        return this.field_7444;
    }

    // 789 obf: e.edd._nuw
    method_5723(): number {
        return this.field_7445;
    }

    // 789 obf: e.edd._ldk
    method_5398(): number {
        return this.field_7237;
    }

    // 789 obf: e.edd._nuy
    method_5724(): boolean {
        return this.field_7451;
    }

    // 789 obf: e.edd._nva
    method_5725(): number {
        return this.field_7259;
    }

    // 789 obf: e.edd._nvc
    method_5726(): number {
        return this.field_7260;
    }

    // 789 obf: e.edd._nvd
    method_5727(): number {
        return this.field_7261;
    }

    // 789 obf: e.edd._nve
    method_5728(): number {
        return this.field_7262;
    }

    // 789 obf: e.edd._nvg
    method_5729(): number {
        return this.field_7263;
    }

    // 789 obf: e.edd._nvi
    method_5730(): boolean {
        return this.field_7452;
    }

    // 789 obf: e.edd._nvj
    method_5731(): boolean {
        return this.field_7258;
    }

    // 789 obf: e.edd._nvl
    method_5732(): number[] | undefined {
        return this.field_7230;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: e.edd.a
method_6191 = function initializeParticleEmitterRaw(this: ParticleEmitterRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7432 = arg0.g2() / field_8071;
            this.field_7433 = arg0.g2() / field_8071;
            this.field_7434 = arg0.g2() / field_8071;
            this.field_7435 = arg0.g2() / field_8071;
        } else if (var1 === 2) {
            this.field_7436 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7240 = arg0.g4s();
            this.field_7241 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7437 = arg0.g1();
            this.field_7438 = arg0.g1s();
        } else if (var1 === 5) {
            this.field_7246 = this.field_7247 = arg0.g2();
        } else if (var1 === 6) {
            this.field_7439 = arg0.g4s();
            this.field_7440 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_7238 = arg0.g2();
            this.field_7239 = arg0.g2();
        } else if (var1 === 8) {
            this.field_7444 = arg0.g2();
            this.field_7445 = arg0.g2();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_7230 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_7230[var4] = arg0.g2();
            }
        } else if (var1 === 12) {
            this.field_7446 = arg0.g1s();
        } else if (var1 === 13) {
            this.field_7447 = arg0.g1s();
        } else if (var1 === 14) {
            this.field_7237 = arg0.g2();
        } else if (var1 === 15) {
            this.field_7291 = arg0.g2();
        } else if (var1 === 16) {
            this.field_7448 = arg0.g1() === 1;
            this.field_7449 = arg0.g2();
            this.field_7308 = arg0.g2();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.g2();
        } else if (var1 === 18) {
            this.field_7442 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_7450 = arg0.g1();
        } else if (var1 === 20) {
            this.field_7443 = arg0.g1();
        } else if (var1 === 21) {
            this.field_7255 = arg0.g1();
        } else if (var1 === 22) {
            this.field_7242 = arg0.g4s();
            if (this.field_7242 === -1) {
                this.field_7242 = undefined;
            }
        } else if (var1 === 23) {
            this.field_7243 = arg0.g1();
        } else if (var1 === 24) {
            this.field_7441 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_7451 = false;
        } else if (var1 === 27) {
            this.field_7248 = arg0.g2();
        } else if (var1 === 28) {
            this.field_7249 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_7259 = this.field_7260 = arg0.g2s() / field_8071;
            } else {
                this.field_7259 = arg0.g2s() / field_8071;
                this.field_7260 = arg0.g2s() / field_8071;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_7246 = arg0.g2();
            this.field_7247 = arg0.g2();
        } else if (var1 === 32) {
            this.field_7452 = false;
        } else if (var1 === 33) {
            this.field_7453 = true;
        } else if (var1 === 34) {
            this.field_7454 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_7261 = this.field_7262 = arg0.g2s() / field_8071;
            } else {
                this.field_7261 = arg0.g2s() / field_8071;
                this.field_7262 = arg0.g2s() / field_8071;
                this.field_7263 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_7258 = true;
        } else {
            throw new Error('1987 ' + var1);
        }
    }
};
