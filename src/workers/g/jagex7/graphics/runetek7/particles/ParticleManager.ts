import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 858 obf: g.eru.e
let field_7909: number;

// 858 obf: g.eru.l
let field_7910: unknown;
// 858 obf: g.eru.i
let field_7911: unknown;
// 858 obf: g.eru.h
let field_7912: unknown;
// 858 obf: g.eru.g
let field_7913: unknown;
// 858 obf: g.eru.r
let field_7914: typeof ParticleRawLoader | null;

// 858 obf: g.eru.o
// 858 obf: g.eru
export class ParticleManager {
    // 858 obf: g.eru.d
    static #field_7915: number;

    // 858 obf: g.eru.c
    static #field_7916: ParticleEmitterTemplate[] | null = null;

    // 858 obf: g.eru.b
    static #field_7917: number;

    // 858 obf: g.eru.a
    static #field_7918: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 858 obf: g.eru._kze
    static method_5652(): number {
        return field_7909;
    }

    // 858 obf: g.eru._srl
    static readonly field_7320: number = 4096;

    // 858 obf: g.eru._dmj
    static method_5673(): number {
        return field_7926;
    }

    // 858 obf: g.eru._bg
    static init(arg0: {
        // 858 obf: g._bk
        js5ResourceProvider: unknown;
        // 858 obf: g._bej
        configParticleJs5: unknown;
        // 858 obf: g._bek
        field_7317: unknown;
        // 858 obf: g._bem
        field_7318: unknown;
        // 858 obf: g._srn
        field_7319: number;
        // 858 obf: g._sro
        emitterCount: number;
        // 858 obf: g._srp
        emitterTemplates: unknown;
        // 858 obf: g._srr
        effectorCount: number;
        // 858 obf: g._srt
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7910 = arg0.js5ResourceProvider;
            field_7911 = arg0.configParticleJs5;
            field_7912 = arg0.field_7317;
            field_7913 = arg0.field_7318;
            field_7914 = ParticleRawLoader;
            (
                field_7914.init as ((
                    arg0: typeof field_7910,
                    arg1: typeof field_7911,
                    arg2: typeof field_7912,
                    arg3: typeof field_7913
                ) => void) &
                    typeof field_7914.init
            )(field_7910, field_7911, field_7912, field_7913);
        } else {
            field_7909 = arg0.field_7319;
            ParticleManager.#field_7915 = arg0.emitterCount;
            ParticleManager.#field_7916 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_7915; var1++) {
                if (ParticleManager.#field_7916![var1] !== undefined) {
                    ParticleManager.#field_7916![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_6800: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_6800: ParticleManager.#field_7916![var1] });
                }
            }
            ParticleManager.#field_7917 = arg0.effectorCount;
            ParticleManager.#field_7918 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_7917; var2++) {
                if (ParticleManager.#field_7918![var2] !== undefined) {
                    ParticleManager.#field_7918![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_6800: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_6800: ParticleManager.#field_7918![var2] });
                }
            }
        }
    }

    // 858 obf: g.eru._rv
    static serialize(): {
        field_7319: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_7915);
        const var2 = new Array<unknown>(ParticleManager.#field_7917);
        for (let var3 = 0; var3 < ParticleManager.#field_7915; var3++) {
            if (ParticleManager.#field_7916![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_7916![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_7917; var4++) {
            if (ParticleManager.#field_7918![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_7918![var4].serialize();
            }
        }
        return {
            field_7319: field_7909,
            emitterCount: ParticleManager.#field_7915,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_7917,
            effectorTemplates: var2
        };
    }

    // 858 obf: g.eru._srv
    static method_5674(): boolean {
        return ParticleManager.#field_7916 !== null && ParticleManager.#field_7918 !== null;
    }

    // 858 obf: g.eru._srx
    static method_5658(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_7916 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_7916[arg0];
    }

    // 858 obf: g.eru._srz
    static method_5675(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_7918 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_7918[arg0];
    }

    // 858 obf: g.eru._ssb
    static method_5676(arg0: unknown): void {
        field_7923.method_5672(arg0);
    }

    // 858 obf: g.eru._ssc
    static method_5677(arg0: unknown): void {
        field_7923.removeItem(arg0);
    }

    // 858 obf: g.eru._ssd
    static method_5678(arg0: number): Particle {
        return field_7922[arg0];
    }

    // 858 obf: g.eru._ssf
    static method_5679(): Particle | undefined {
        if (field_7926 > 0) {
            const var1 = field_7925[--field_7926];
            return field_7922[var1];
        } else {
            if (field_7921 === field_7920) {
                return undefined;
            }
            const var2 = field_7921++;
            const var3 = (field_7922[var2] = new Particle(var2));
            return var3;
        }
    }

    // 858 obf: g.eru._ssg
    static method_5680(arg0: {
        // 858 obf: g._bjx
        getID: () => number;
    }): void {
        field_7925[field_7926++] = arg0.getID();
    }

    // 858 obf: g.eru._bfc
    static mainLogic(): void {
        field_7924 = 0;
        field_7909 = 0;
        for (let var1 = field_7923.getFirst(); var1 !== undefined; var1 = field_7923.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_7924 += (var1 as typeof var1 & { method_5681: () => number }).method_5681();
            field_7909 += (var1 as typeof var1 & { method_5652: () => number }).method_5652();
        }
        if (ParticleManager.#field_7916 === null) {
            const var2 = field_7914!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_7915 = field_7914!.method_5653();
                field_7909 = field_7914!.method_5652();
                const var3 = field_7914!.method_5654();
                ParticleManager.#field_7916 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_7915);
                for (let var4 = 0; var4 < ParticleManager.#field_7915; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5575();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5576();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5578();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5582() * 50) / 64;
                        const var13 = (var5.method_5583() * 50) / 64;
                        const var14 = var5.method_5580();
                        const var15 = var5.method_5581();
                        const var16 = var5.method_5295() * 4;
                        const var17 = var5.method_5296() * 4;
                        let var18 = var5.method_5293();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5571() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5572() * 4 * 50) / 1048576;
                        let var21 = var5.method_5288();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5574();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5573() !== ParticleConstants.field_7009) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5585() * 50;
                        const var24 = var5.method_5586() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5289()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5294()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5579()) / 100;
                            var28 = (var15 * var5.method_5300()) / 100;
                        }
                        ParticleManager.#field_7916[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7014: var5.method_5567(),
                            field_7015: var5.method_5568(),
                            field_7016: var5.method_5569(),
                            field_7017: var5.method_5570(),
                            field_7018: var12,
                            field_7019: var13,
                            field_7020: var5.method_5285(),
                            field_7021: var14,
                            field_7022: var15,
                            field_7023: var19,
                            field_7024: var20,
                            field_7025: var21,
                            field_7026: var25,
                            field_7027: var5.method_5573(),
                            field_7028: var22,
                            field_7029: var16,
                            field_7030: var17,
                            field_7031: var18,
                            field_7032: var26,
                            field_7033: var7,
                            field_7034: var9,
                            field_7035: var5.method_5577(),
                            field_7036: var11,
                            field_7037: var27,
                            field_7038: var28,
                            textureID: var5.getMaterial(),
                            field_7039: var5.method_5584(),
                            field_7040: var5.method_5590(),
                            field_7041: var5.method_5591(),
                            field_7042: var23,
                            field_7043: var24,
                            field_7044: var5.method_5587(),
                            field_7045: var5.method_5588(),
                            field_7046: var5.method_5589(),
                            field_7013: var5.method_5592()
                        });
                    }
                }
                ParticleManager.#field_7917 = field_7914!.method_5655();
                const var29 = field_7914!.method_5656();
                ParticleManager.#field_7918 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_7917);
                for (let var30 = 0; var30 < ParticleManager.#field_7917; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5548();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_7918[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7187: var32,
                            field_7190: var31.method_5549()
                        });
                    }
                }
                field_7914!.destroy();
                field_7914 = null;
            }
        }
    }
}

// 858 obf: g.eru.k
const field_7920 = ParticleManager.field_7320;
// 858 obf: g.eru.s
let field_7921 = 0;
// 858 obf: g.eru.m
const field_7922 = new Array<Particle>(field_7920);
// 858 obf: g.eru.n
const field_7923 = new IndexedList();
// 858 obf: g.eru.p
let field_7924 = 0;
// 858 obf: g.eru.e
field_7909 = 0;
// 858 obf: g.eru.q
const field_7925 = new Uint32Array(field_7920);
// 858 obf: g.eru.j
let field_7926 = 0;
