import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { ParticleSystem } from './ParticleSystem';
import type { ParticleEffectorRaw } from '../../runetek5/ParticleEffectorRaw';
import type { ParticleEmitterRaw } from '../../runetek5/ParticleEmitterRaw';
import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bf = init

// 858 obf: bootstrap.bkc.d
let field_2947: number;

// 858 obf: bootstrap.bkc.n
let field_2948: typeof Js5ResourceProvider | null;
// 858 obf: bootstrap.bkc.j
let field_2949: Js5ArchiveSettings;
// 858 obf: bootstrap.bkc.h
let field_2950: number;
// 858 obf: bootstrap.bkc.e
let field_2951: number;
// 858 obf: bootstrap.bkc.t
let field_2952: typeof ParticleRawLoader | null;

// 858 obf: bootstrap.bkc.o
// 858 obf: bootstrap.bkc
export class ParticleManager {
    // 858 obf: bootstrap.bkc.c
    static #field_2953: number;

    // 858 obf: bootstrap.bkc.b
    static #field_2954: ParticleEmitterTemplate[] | null = null;

    // 858 obf: bootstrap.bkc.a
    static #field_2955: number;

    // 858 obf: bootstrap.bkc.s
    static #field_2956: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 858 obf: bootstrap.bkc._ixy
    static method_77(): number {
        return field_2947;
    }

    // 858 obf: bootstrap.bkc._mah
    static readonly field_547: number = 4096;

    // 858 obf: bootstrap.bkc._mai
    static method_500(): number {
        return field_2964;
    }

    // 858 obf: bootstrap.bkc._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._crd
        configParticleJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._crf
        field_544: number;
        // 858 obf: bootstrap._crg
        field_545: number;
        // 858 obf: bootstrap._mak
        field_546: number;
        // 858 obf: bootstrap._mam
        emitterCount: number;
        // 858 obf: bootstrap._man
        emitterTemplates: unknown;
        // 858 obf: bootstrap._mar
        effectorCount: number;
        // 858 obf: bootstrap._mav
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_2948 = arg0.js5ResourceProvider;
            field_2949 = arg0.configParticleJs5;
            field_2950 = arg0.field_544;
            field_2951 = arg0.field_545;
            field_2952 = ParticleRawLoader;
            (
                field_2952.method_7 as ((
                    arg0: typeof field_2948,
                    arg1: typeof field_2949,
                    arg2: typeof field_2950,
                    arg3: typeof field_2951
                ) => void) &
                    typeof field_2952.method_7
            )(field_2948, field_2949, field_2950, field_2951);
        } else {
            field_2947 = arg0.field_546;
            ParticleManager.#field_2953 = arg0.emitterCount;
            ParticleManager.#field_2954 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_2953; var1++) {
                if (ParticleManager.#field_2954![var1] !== undefined) {
                    ParticleManager.#field_2954![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_2954![var1] });
                }
            }
            ParticleManager.#field_2955 = arg0.effectorCount;
            ParticleManager.#field_2956 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_2955; var2++) {
                if (ParticleManager.#field_2956![var2] !== undefined) {
                    ParticleManager.#field_2956![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_2956![var2] });
                }
            }
        }
    }

    // 858 obf: bootstrap.bkc._bdb
    static serialize(): {
        field_546: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_2953);
        const var2 = new Array<unknown>(ParticleManager.#field_2955);
        for (let var3 = 0; var3 < ParticleManager.#field_2953; var3++) {
            if (ParticleManager.#field_2954![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_2954![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_2955; var4++) {
            if (ParticleManager.#field_2956![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_2956![var4].serialize();
            }
        }
        return {
            field_546: field_2947,
            emitterCount: ParticleManager.#field_2953,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_2955,
            effectorTemplates: var2
        };
    }

    // 858 obf: bootstrap.bkc._may
    static method_501(): boolean {
        return ParticleManager.#field_2954 !== null && ParticleManager.#field_2956 !== null;
    }

    // 858 obf: bootstrap.bkc._maz
    static method_356(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_2954 === null) {
            throw new Error('1331 ');
        }
        return ParticleManager.#field_2954[arg0];
    }

    // 858 obf: bootstrap.bkc._mbb
    static method_502(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_2956 === null) {
            throw new Error('1332 ');
        }
        return ParticleManager.#field_2956[arg0];
    }

    // 858 obf: bootstrap.bkc._mbd
    static method_503(arg0: ParticleSystem): void {
        field_2961.method_499(arg0);
    }

    // 858 obf: bootstrap.bkc._mbe
    static method_504(arg0: ParticleSystem): void {
        field_2961.removeItem(arg0);
    }

    // 858 obf: bootstrap.bkc._mbf
    static method_505(arg0: number): Particle {
        return field_2960[arg0];
    }

    // 858 obf: bootstrap.bkc._mbh
    static method_506(): Particle | undefined {
        if (field_2964 > 0) {
            const var1 = field_2963[--field_2964];
            return field_2960[var1];
        } else {
            if (field_2959 === field_2958) {
                return undefined;
            }
            const var2 = field_2959++;
            const var3 = (field_2960[var2] = new Particle(var2));
            return var3;
        }
    }

    // 858 obf: bootstrap.bkc._mbi
    static method_507(arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;
    }): void {
        field_2963[field_2964++] = arg0.getID();
    }

    // 858 obf: bootstrap.bkc._rv
    static mainLogic(): void {
        field_2962 = 0;
        field_2947 = 0;
        for (let var1 = field_2961.getFirst(); var1 !== undefined; var1 = field_2961.getNext()) {
            var1.mainLogic();
            field_2962 += var1.method_508();
            field_2947 += var1.method_77();
        }
        if (ParticleManager.#field_2954 === null) {
            const var2 = field_2952!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_2953 = field_2952!.method_78();
                field_2947 = field_2952!.method_77();
                const var3 = field_2952!.method_79();
                ParticleManager.#field_2954 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_2953);
                for (let var4 = 0; var4 < ParticleManager.#field_2953; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_55();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_56();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_58();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_63() * 50) / 64;
                        const var13 = (var5.method_64() * 50) / 64;
                        const var14 = var5.method_61();
                        const var15 = var5.method_62();
                        const var16 = var5.method_51() * 4;
                        const var17 = var5.method_52() * 4;
                        let var18 = var5.method_53();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_45() * 4 * 50) / 1048576;
                        const var20 = (var5.method_46() * 4 * 50) / 1048576;
                        let var21 = var5.method_49();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_48();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_47() !== ParticleConstants.field_416) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_67() * 50;
                        const var24 = var5.method_68() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_50()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_54()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_59()) / 100;
                            var28 = (var15 * var5.method_60()) / 100;
                        }
                        ParticleManager.#field_2954[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_420: var5.method_41(),
                            field_421: var5.method_42(),
                            field_422: var5.method_43(),
                            field_423: var5.method_44(),
                            field_424: var12,
                            field_425: var13,
                            field_71: var5.method_65(),
                            field_65: var14,
                            field_66: var15,
                            field_48: var19,
                            field_49: var20,
                            field_52: var21,
                            field_53: var25,
                            field_426: var5.method_47(),
                            field_427: var22,
                            field_54: var16,
                            field_55: var17,
                            field_56: var18,
                            field_57: var26,
                            field_428: var7,
                            field_429: var9,
                            field_430: var5.method_57(),
                            field_431: var11,
                            field_432: var27,
                            field_63: var28,
                            textureID: var5.getMaterial(),
                            field_433: var5.method_66(),
                            field_434: var5.method_72(),
                            field_85: var5.method_73(),
                            field_80: var23,
                            field_81: var24,
                            field_77: var5.method_69(),
                            field_78: var5.method_70(),
                            field_79: var5.method_71(),
                            field_86: var5.method_74()
                        });
                    }
                }
                ParticleManager.#field_2955 = field_2952!.method_80();
                const var29 = field_2952!.method_81();
                ParticleManager.#field_2956 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_2955);
                for (let var30 = 0; var30 < ParticleManager.#field_2955; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_75();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_2956[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_88: var32,
                            field_91: var31.method_76()
                        });
                    }
                }
                field_2952!.destroy();
                field_2952 = null;
            }
        }
    }
}

// 858 obf: bootstrap.bkc.i
const field_2958 = ParticleManager.field_547;
// 858 obf: bootstrap.bkc.u
let field_2959 = 0;
// 858 obf: bootstrap.bkc.k
const field_2960 = new Array<Particle>(field_2958);
// 858 obf: bootstrap.bkc.m
const field_2961 = new IndexedList<ParticleSystem>();
// 858 obf: bootstrap.bkc.q
let field_2962 = 0;
// 858 obf: bootstrap.bkc.d
field_2947 = 0;
// 858 obf: bootstrap.bkc.r
const field_2963 = new Uint32Array(field_2958);
// 858 obf: bootstrap.bkc.g
let field_2964 = 0;
