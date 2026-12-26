import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 858 obf: f.dky.e
let field_6646: number;

// 858 obf: f.dky.l
let field_6647: unknown;
// 858 obf: f.dky.i
let field_6648: unknown;
// 858 obf: f.dky.h
let field_6649: unknown;
// 858 obf: f.dky.g
let field_6650: unknown;
// 858 obf: f.dky.r
let field_6651: typeof ParticleRawLoader | null;

// 858 obf: f.dky.o
// 858 obf: f.dky
export class ParticleManager {
    // 858 obf: f.dky.d
    static #field_6652: number;

    // 858 obf: f.dky.c
    static #field_6653: ParticleEmitterTemplate[] | null = null;

    // 858 obf: f.dky.b
    static #field_6654: number;

    // 858 obf: f.dky.a
    static #field_6655: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 858 obf: f.dky._kze
    static method_4778(): number {
        return field_6646;
    }

    // 858 obf: f.dky._srl
    static readonly field_6019: number = 4096;

    // 858 obf: f.dky._dmj
    static method_4784(): number {
        return field_6663;
    }

    // 858 obf: f.dky._bg
    static init(arg0: {
        // 858 obf: f._bk
        js5ResourceProvider: unknown;
        // 858 obf: f._bej
        configParticleJs5: unknown;
        // 858 obf: f._bek
        field_6016: unknown;
        // 858 obf: f._bem
        field_6017: unknown;
        // 858 obf: f._srn
        field_6018: number;
        // 858 obf: f._sro
        emitterCount: number;
        // 858 obf: f._srp
        emitterTemplates: unknown;
        // 858 obf: f._srr
        effectorCount: number;
        // 858 obf: f._srt
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_6647 = arg0.js5ResourceProvider;
            field_6648 = arg0.configParticleJs5;
            field_6649 = arg0.field_6016;
            field_6650 = arg0.field_6017;
            field_6651 = ParticleRawLoader;
            (
                field_6651.init as ((
                    arg0: typeof field_6647,
                    arg1: typeof field_6648,
                    arg2: typeof field_6649,
                    arg3: typeof field_6650
                ) => void) &
                    typeof field_6651.init
            )(field_6647, field_6648, field_6649, field_6650);
        } else {
            field_6646 = arg0.field_6018;
            ParticleManager.#field_6652 = arg0.emitterCount;
            ParticleManager.#field_6653 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_6652; var1++) {
                if (ParticleManager.#field_6653![var1] !== undefined) {
                    ParticleManager.#field_6653![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_6653![var1] });
                }
            }
            ParticleManager.#field_6654 = arg0.effectorCount;
            ParticleManager.#field_6655 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_6654; var2++) {
                if (ParticleManager.#field_6655![var2] !== undefined) {
                    ParticleManager.#field_6655![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_6655![var2] });
                }
            }
        }
    }

    // 858 obf: f.dky._rv
    static serialize(): {
        field_6018: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_6652);
        const var2 = new Array<unknown>(ParticleManager.#field_6654);
        for (let var3 = 0; var3 < ParticleManager.#field_6652; var3++) {
            if (ParticleManager.#field_6653![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_6653![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_6654; var4++) {
            if (ParticleManager.#field_6655![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_6655![var4].serialize();
            }
        }
        return {
            field_6018: field_6646,
            emitterCount: ParticleManager.#field_6652,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_6654,
            effectorTemplates: var2
        };
    }

    // 858 obf: f.dky._srv
    static method_4785(): boolean {
        return ParticleManager.#field_6653 !== null && ParticleManager.#field_6655 !== null;
    }

    // 858 obf: f.dky._srx
    static method_4767(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_6653 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_6653[arg0];
    }

    // 858 obf: f.dky._srz
    static method_4786(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_6655 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_6655[arg0];
    }

    // 858 obf: f.dky._ssb
    static method_4787(arg0: unknown): void {
        field_6660.method_4777(arg0);
    }

    // 858 obf: f.dky._ssc
    static method_4788(arg0: unknown): void {
        field_6660.removeItem(arg0);
    }

    // 858 obf: f.dky._ssd
    static method_4789(arg0: number): Particle {
        return field_6659[arg0];
    }

    // 858 obf: f.dky._ssf
    static method_4790(): Particle | undefined {
        if (field_6663 > 0) {
            const var1 = field_6662[--field_6663];
            return field_6659[var1];
        } else {
            if (field_6658 === field_6657) {
                return undefined;
            }
            const var2 = field_6658++;
            const var3 = (field_6659[var2] = new Particle(var2));
            return var3;
        }
    }

    // 858 obf: f.dky._ssg
    static method_4791(arg0: {
        // 858 obf: f._bjx
        getID: () => number;
    }): void {
        field_6662[field_6663++] = arg0.getID();
    }

    // 858 obf: f.dky._bfc
    static mainLogic(): void {
        field_6661 = 0;
        field_6646 = 0;
        for (let var1 = field_6660.getFirst(); var1 !== undefined; var1 = field_6660.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_6661 += (var1 as typeof var1 & { method_4792: () => number }).method_4792();
            field_6646 += (var1 as typeof var1 & { method_4778: () => number }).method_4778();
        }
        if (ParticleManager.#field_6653 === null) {
            const var2 = field_6651!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_6652 = field_6651!.method_4779();
                field_6646 = field_6651!.method_4778();
                const var3 = field_6651!.method_4780();
                ParticleManager.#field_6653 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_6652);
                for (let var4 = 0; var4 < ParticleManager.#field_6652; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_4665();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_4666();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_4668();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_4672() * 50) / 64;
                        const var13 = (var5.method_4673() * 50) / 64;
                        const var14 = var5.method_4670();
                        const var15 = var5.method_4671();
                        const var16 = var5.method_4356() * 4;
                        const var17 = var5.method_4357() * 4;
                        let var18 = var5.method_4354();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_4661() * 4 * 50) / 1048576;
                        const var20 = (var5.method_4662() * 4 * 50) / 1048576;
                        let var21 = var5.method_4349();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_4664();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_4663() !== ParticleConstants.field_5698) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_4675() * 50;
                        const var24 = var5.method_4676() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_4350()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_4355()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_4669()) / 100;
                            var28 = (var15 * var5.method_4361()) / 100;
                        }
                        ParticleManager.#field_6653[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_5703: var5.method_4657(),
                            field_5704: var5.method_4658(),
                            field_5705: var5.method_4659(),
                            field_5706: var5.method_4660(),
                            field_5707: var12,
                            field_5708: var13,
                            field_5709: var5.method_4346(),
                            field_5710: var14,
                            field_5711: var15,
                            field_5712: var19,
                            field_5713: var20,
                            field_5714: var21,
                            field_5715: var25,
                            field_5716: var5.method_4663(),
                            field_5717: var22,
                            field_5718: var16,
                            field_5719: var17,
                            field_5720: var18,
                            field_5721: var26,
                            field_5722: var7,
                            field_5723: var9,
                            field_5724: var5.method_4667(),
                            field_5725: var11,
                            field_5726: var27,
                            field_5727: var28,
                            textureID: var5.getMaterial(),
                            field_5728: var5.method_4674(),
                            field_5729: var5.method_4680(),
                            field_5730: var5.method_4681(),
                            field_5731: var23,
                            field_5732: var24,
                            field_5733: var5.method_4677(),
                            field_5734: var5.method_4678(),
                            field_5735: var5.method_4679(),
                            field_5702: var5.method_4682()
                        });
                    }
                }
                ParticleManager.#field_6654 = field_6651!.method_4781();
                const var29 = field_6651!.method_4782();
                ParticleManager.#field_6655 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_6654);
                for (let var30 = 0; var30 < ParticleManager.#field_6654; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_4735();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_6655[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_5974: var32,
                            field_5977: var31.method_4736()
                        });
                    }
                }
                field_6651!.destroy();
                field_6651 = null;
            }
        }
    }
}

// 858 obf: f.dky.k
const field_6657 = ParticleManager.field_6019;
// 858 obf: f.dky.s
let field_6658 = 0;
// 858 obf: f.dky.m
const field_6659 = new Array<Particle>(field_6657);
// 858 obf: f.dky.n
const field_6660 = new IndexedList();
// 858 obf: f.dky.p
let field_6661 = 0;
// 858 obf: f.dky.e
field_6646 = 0;
// 858 obf: f.dky.q
const field_6662 = new Uint32Array(field_6657);
// 858 obf: f.dky.j
let field_6663 = 0;
