import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 855 obf: f.dky.e
let field_8362: number;

// 855 obf: f.dky.l
let field_8363: unknown;
// 855 obf: f.dky.i
let field_8364: unknown;
// 855 obf: f.dky.h
let field_8365: unknown;
// 855 obf: f.dky.g
let field_8366: unknown;
// 855 obf: f.dky.r
let field_8367: typeof ParticleRawLoader | null;

// 855 obf: f.dky.o
// 855 obf: f.dky
export class ParticleManager {
    // 855 obf: f.dky.d
    static #field_8368: number;

    // 855 obf: f.dky.c
    static #field_8369: ParticleEmitterTemplate[] | null = null;

    // 855 obf: f.dky.b
    static #field_8370: number;

    // 855 obf: f.dky.a
    static #field_8371: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 855 obf: f.dky._kze
    static method_5969(): number {
        return field_8362;
    }

    // 855 obf: f.dky._srl
    static readonly field_7735: number = 4096;

    // 855 obf: f.dky._dmj
    static method_5975(): number {
        return field_8379;
    }

    // 855 obf: f.dky._bg
    static init(arg0: {
        // 855 obf: f._bk
        js5ResourceProvider: unknown;
        // 855 obf: f._bej
        configParticleJs5: unknown;
        // 855 obf: f._bek
        field_7732: unknown;
        // 855 obf: f._bem
        field_7733: unknown;
        // 855 obf: f._mar
        field_7734: number;
        // 855 obf: f._mav
        emitterCount: number;
        // 855 obf: f._may
        emitterTemplates: unknown;
        // 855 obf: f._mba
        effectorCount: number;
        // 855 obf: f._mbb
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8363 = arg0.js5ResourceProvider;
            field_8364 = arg0.configParticleJs5;
            field_8365 = arg0.field_7732;
            field_8366 = arg0.field_7733;
            field_8367 = ParticleRawLoader;
            (
                field_8367.init as ((
                    arg0: typeof field_8363,
                    arg1: typeof field_8364,
                    arg2: typeof field_8365,
                    arg3: typeof field_8366
                ) => void) &
                    typeof field_8367.init
            )(field_8363, field_8364, field_8365, field_8366);
        } else {
            field_8362 = arg0.field_7734;
            ParticleManager.#field_8368 = arg0.emitterCount;
            ParticleManager.#field_8369 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_8368; var1++) {
                if (ParticleManager.#field_8369![var1] !== undefined) {
                    ParticleManager.#field_8369![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_8369![var1] });
                }
            }
            ParticleManager.#field_8370 = arg0.effectorCount;
            ParticleManager.#field_8371 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_8370; var2++) {
                if (ParticleManager.#field_8371![var2] !== undefined) {
                    ParticleManager.#field_8371![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_8371![var2] });
                }
            }
        }
    }

    // 855 obf: f.dky._rv
    static serialize(): {
        field_7734: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_8368);
        const var2 = new Array<unknown>(ParticleManager.#field_8370);
        for (let var3 = 0; var3 < ParticleManager.#field_8368; var3++) {
            if (ParticleManager.#field_8369![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_8369![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_8370; var4++) {
            if (ParticleManager.#field_8371![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_8371![var4].serialize();
            }
        }
        return {
            field_7734: field_8362,
            emitterCount: ParticleManager.#field_8368,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_8370,
            effectorTemplates: var2
        };
    }

    // 855 obf: f.dky._srv
    static method_5976(): boolean {
        return ParticleManager.#field_8369 !== null && ParticleManager.#field_8371 !== null;
    }

    // 855 obf: f.dky._srx
    static method_5958(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_8369 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_8369[arg0];
    }

    // 855 obf: f.dky._srz
    static method_5977(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_8371 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_8371[arg0];
    }

    // 855 obf: f.dky._ssb
    static method_5978(arg0: unknown): void {
        field_8376.method_5968(arg0);
    }

    // 855 obf: f.dky._ssc
    static method_5979(arg0: unknown): void {
        field_8376.removeItem(arg0);
    }

    // 855 obf: f.dky._ssd
    static method_5980(arg0: number): Particle {
        return field_8375[arg0];
    }

    // 855 obf: f.dky._ssf
    static method_5981(): Particle | undefined {
        if (field_8379 > 0) {
            const var1 = field_8378[--field_8379];
            return field_8375[var1];
        } else {
            if (field_8374 === field_8373) {
                return undefined;
            }
            const var2 = field_8374++;
            const var3 = (field_8375[var2] = new Particle(var2));
            return var3;
        }
    }

    // 855 obf: f.dky._ssg
    static method_5982(arg0: {
        // 855 obf: f._bjx
        getID: () => number;
    }): void {
        field_8378[field_8379++] = arg0.getID();
    }

    // 855 obf: f.dky._bfc
    static mainLogic(): void {
        field_8377 = 0;
        field_8362 = 0;
        for (let var1 = field_8376.getFirst(); var1 !== undefined; var1 = field_8376.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_8377 += (var1 as typeof var1 & { method_5983: () => number }).method_5983();
            field_8362 += (var1 as typeof var1 & { method_5969: () => number }).method_5969();
        }
        if (ParticleManager.#field_8369 === null) {
            const var2 = field_8367!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_8368 = field_8367!.method_5970();
                field_8362 = field_8367!.method_5969();
                const var3 = field_8367!.method_5971();
                ParticleManager.#field_8369 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_8368);
                for (let var4 = 0; var4 < ParticleManager.#field_8368; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5860();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5861();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5863();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5867() * 50) / 64;
                        const var13 = (var5.method_5868() * 50) / 64;
                        const var14 = var5.method_5865();
                        const var15 = var5.method_5866();
                        const var16 = var5.method_5556() * 4;
                        const var17 = var5.method_5557() * 4;
                        let var18 = var5.method_5554();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5856() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5857() * 4 * 50) / 1048576;
                        let var21 = var5.method_5549();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5859();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5858() !== ParticleConstants.field_7416) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5870() * 50;
                        const var24 = var5.method_5871() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5550()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5555()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5864()) / 100;
                            var28 = (var15 * var5.method_5561()) / 100;
                        }
                        ParticleManager.#field_8369[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7421: var5.method_5852(),
                            field_7422: var5.method_5853(),
                            field_7423: var5.method_5854(),
                            field_7424: var5.method_5855(),
                            field_7425: var12,
                            field_7426: var13,
                            field_7427: var5.method_5546(),
                            field_7428: var14,
                            field_7429: var15,
                            field_7430: var19,
                            field_7431: var20,
                            field_7432: var21,
                            field_7433: var25,
                            field_7434: var5.method_5858(),
                            field_7435: var22,
                            field_7436: var16,
                            field_7437: var17,
                            field_7438: var18,
                            field_7439: var26,
                            field_7440: var7,
                            field_7441: var9,
                            field_7442: var5.method_5862(),
                            field_7443: var11,
                            field_7444: var27,
                            field_7445: var28,
                            textureID: var5.getMaterial(),
                            field_7446: var5.method_5869(),
                            field_7447: var5.method_5875(),
                            field_7448: var5.method_5876(),
                            field_7449: var23,
                            field_7450: var24,
                            field_7451: var5.method_5872(),
                            field_7452: var5.method_5873(),
                            field_7453: var5.method_5874(),
                            field_7420: var5.method_5877()
                        });
                    }
                }
                ParticleManager.#field_8370 = field_8367!.method_5972();
                const var29 = field_8367!.method_5973();
                ParticleManager.#field_8371 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_8370);
                for (let var30 = 0; var30 < ParticleManager.#field_8370; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5928();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_8371[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7691: var32,
                            field_7694: var31.method_5929()
                        });
                    }
                }
                field_8367!.destroy();
                field_8367 = null;
            }
        }
    }
}

// 855 obf: f.dky.k
const field_8373 = ParticleManager.field_7735;
// 855 obf: f.dky.s
let field_8374 = 0;
// 855 obf: f.dky.m
const field_8375 = new Array<Particle>(field_8373);
// 855 obf: f.dky.n
const field_8376 = new IndexedList();
// 855 obf: f.dky.p
let field_8377 = 0;
// 855 obf: f.dky.e
field_8362 = 0;
// 855 obf: f.dky.q
const field_8378 = new Uint32Array(field_8373);
// 855 obf: f.dky.j
let field_8379 = 0;
