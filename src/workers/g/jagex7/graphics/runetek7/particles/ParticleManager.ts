import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 780 obf: g.eru.e
let field_9283: number;

// 780 obf: g.eru.l
let field_9284: unknown;
// 780 obf: g.eru.i
let field_9285: unknown;
// 780 obf: g.eru.h
let field_9286: unknown;
// 780 obf: g.eru.g
let field_9287: unknown;
// 780 obf: g.eru.r
let field_9288: typeof ParticleRawLoader | null;

// 780 obf: g.eru.o
// 780 obf: g.eru
export class ParticleManager {
    // 780 obf: g.eru.d
    static #field_9289: number;

    // 780 obf: g.eru.c
    static #field_9290: ParticleEmitterTemplate[] | null = null;

    // 780 obf: g.eru.b
    static #field_9291: number;

    // 780 obf: g.eru.a
    static #field_9292: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 780 obf: g.eru._kze
    static method_6585(): number {
        return field_9283;
    }

    // 780 obf: g.eru._srl
    static readonly field_8699: number = 4096;

    // 780 obf: g.eru._dmj
    static method_6606(): number {
        return field_9300;
    }

    // 780 obf: g.eru._bg
    static init(arg0: {
        // 780 obf: g._bk
        js5ResourceProvider: unknown;
        // 780 obf: g._bej
        configParticleJs5: unknown;
        // 780 obf: g._bek
        field_8696: unknown;
        // 780 obf: g._bem
        field_8697: unknown;
        // 780 obf: g._llo
        field_8698: number;
        // 780 obf: g._llq
        emitterCount: number;
        // 780 obf: g._llr
        emitterTemplates: unknown;
        // 780 obf: g._llt
        effectorCount: number;
        // 780 obf: g._llu
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9284 = arg0.js5ResourceProvider;
            field_9285 = arg0.configParticleJs5;
            field_9286 = arg0.field_8696;
            field_9287 = arg0.field_8697;
            field_9288 = ParticleRawLoader;
            (
                field_9288.init as ((
                    arg0: typeof field_9284,
                    arg1: typeof field_9285,
                    arg2: typeof field_9286,
                    arg3: typeof field_9287
                ) => void) &
                    typeof field_9288.init
            )(field_9284, field_9285, field_9286, field_9287);
        } else {
            field_9283 = arg0.field_8698;
            ParticleManager.#field_9289 = arg0.emitterCount;
            ParticleManager.#field_9290 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_9289; var1++) {
                if (ParticleManager.#field_9290![var1] !== undefined) {
                    ParticleManager.#field_9290![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_8180: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_8180: ParticleManager.#field_9290![var1] });
                }
            }
            ParticleManager.#field_9291 = arg0.effectorCount;
            ParticleManager.#field_9292 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_9291; var2++) {
                if (ParticleManager.#field_9292![var2] !== undefined) {
                    ParticleManager.#field_9292![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_8180: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_8180: ParticleManager.#field_9292![var2] });
                }
            }
        }
    }

    // 780 obf: g.eru._rv
    static serialize(): {
        field_8698: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_9289);
        const var2 = new Array<unknown>(ParticleManager.#field_9291);
        for (let var3 = 0; var3 < ParticleManager.#field_9289; var3++) {
            if (ParticleManager.#field_9290![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_9290![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_9291; var4++) {
            if (ParticleManager.#field_9292![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_9292![var4].serialize();
            }
        }
        return {
            field_8698: field_9283,
            emitterCount: ParticleManager.#field_9289,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_9291,
            effectorTemplates: var2
        };
    }

    // 780 obf: g.eru._srv
    static method_6607(): boolean {
        return ParticleManager.#field_9290 !== null && ParticleManager.#field_9292 !== null;
    }

    // 780 obf: g.eru._srx
    static method_6591(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_9290 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_9290[arg0];
    }

    // 780 obf: g.eru._srz
    static method_6608(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_9292 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_9292[arg0];
    }

    // 780 obf: g.eru._ssb
    static method_6609(arg0: unknown): void {
        field_9297.method_6605(arg0);
    }

    // 780 obf: g.eru._ssc
    static method_6610(arg0: unknown): void {
        field_9297.removeItem(arg0);
    }

    // 780 obf: g.eru._ssd
    static method_6611(arg0: number): Particle {
        return field_9296[arg0];
    }

    // 780 obf: g.eru._ssf
    static method_6612(): Particle | undefined {
        if (field_9300 > 0) {
            const var1 = field_9299[--field_9300];
            return field_9296[var1];
        } else {
            if (field_9295 === field_9294) {
                return undefined;
            }
            const var2 = field_9295++;
            const var3 = (field_9296[var2] = new Particle(var2));
            return var3;
        }
    }

    // 780 obf: g.eru._ssg
    static method_6613(arg0: {
        // 780 obf: g._bjx
        getID: () => number;
    }): void {
        field_9299[field_9300++] = arg0.getID();
    }

    // 780 obf: g.eru._bfc
    static mainLogic(): void {
        field_9298 = 0;
        field_9283 = 0;
        for (let var1 = field_9297.getFirst(); var1 !== undefined; var1 = field_9297.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_9298 += (var1 as typeof var1 & { method_6614: () => number }).method_6614();
            field_9283 += (var1 as typeof var1 & { method_6585: () => number }).method_6585();
        }
        if (ParticleManager.#field_9290 === null) {
            const var2 = field_9288!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_9289 = field_9288!.method_6586();
                field_9283 = field_9288!.method_6585();
                const var3 = field_9288!.method_6587();
                ParticleManager.#field_9290 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_9289);
                for (let var4 = 0; var4 < ParticleManager.#field_9289; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_6508();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_6509();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_6511();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_6515() * 50) / 64;
                        const var13 = (var5.method_6516() * 50) / 64;
                        const var14 = var5.method_6513();
                        const var15 = var5.method_6514();
                        const var16 = var5.method_6228() * 4;
                        const var17 = var5.method_6229() * 4;
                        let var18 = var5.method_6226();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_6504() * 4 * 50) / 1048576;
                        const var20 = (var5.method_6505() * 4 * 50) / 1048576;
                        let var21 = var5.method_6221();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_6507();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_6506() !== ParticleConstants.field_8389) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_6518() * 50;
                        const var24 = var5.method_6519() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_6222()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_6227()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_6512()) / 100;
                            var28 = (var15 * var5.method_6233()) / 100;
                        }
                        ParticleManager.#field_9290[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_8394: var5.method_6500(),
                            field_8395: var5.method_6501(),
                            field_8396: var5.method_6502(),
                            field_8397: var5.method_6503(),
                            field_8398: var12,
                            field_8399: var13,
                            field_8400: var5.method_6218(),
                            field_8401: var14,
                            field_8402: var15,
                            field_8403: var19,
                            field_8404: var20,
                            field_8405: var21,
                            field_8406: var25,
                            field_8407: var5.method_6506(),
                            field_8408: var22,
                            field_8409: var16,
                            field_8410: var17,
                            field_8411: var18,
                            field_8412: var26,
                            field_8413: var7,
                            field_8414: var9,
                            field_8415: var5.method_6510(),
                            field_8416: var11,
                            field_8417: var27,
                            field_8418: var28,
                            textureID: var5.getMaterial(),
                            field_8419: var5.method_6517(),
                            field_8420: var5.method_6523(),
                            field_8421: var5.method_6524(),
                            field_8422: var23,
                            field_8423: var24,
                            field_8424: var5.method_6520(),
                            field_8425: var5.method_6521(),
                            field_8426: var5.method_6522(),
                            field_8393: var5.method_6525()
                        });
                    }
                }
                ParticleManager.#field_9291 = field_9288!.method_6588();
                const var29 = field_9288!.method_6589();
                ParticleManager.#field_9292 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_9291);
                for (let var30 = 0; var30 < ParticleManager.#field_9291; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_6481();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_9292[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_8567: var32,
                            field_8570: var31.method_6482()
                        });
                    }
                }
                field_9288!.destroy();
                field_9288 = null;
            }
        }
    }
}

// 780 obf: g.eru.k
const field_9294 = ParticleManager.field_8699;
// 780 obf: g.eru.s
let field_9295 = 0;
// 780 obf: g.eru.m
const field_9296 = new Array<Particle>(field_9294);
// 780 obf: g.eru.n
const field_9297 = new IndexedList();
// 780 obf: g.eru.p
let field_9298 = 0;
// 780 obf: g.eru.e
field_9283 = 0;
// 780 obf: g.eru.q
const field_9299 = new Uint32Array(field_9294);
// 780 obf: g.eru.j
let field_9300 = 0;
