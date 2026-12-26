import type { ParticleSystem } from './ParticleSystem';
import type { class_140 } from '../../../unidentified/class_140';
import type { class_103 } from '../../../unidentified/class_103';
import { IndexedList } from '../../../datastructure/IndexedList';
import { class_56 } from '../../../unidentified/class_56';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bi = init
// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.bvj.c
let field_4835: number;

// 789 obf: bootstrap.bvj.i
let field_4836: unknown;
// 789 obf: bootstrap.bvj.f
let field_4837: unknown;
// 789 obf: bootstrap.bvj.e
let field_4838: unknown;
// 789 obf: bootstrap.bvj.d
let field_4839: unknown;
// 789 obf: bootstrap.bvj.r
let field_4840: typeof ParticleRawLoader | null;

// 789 obf: bootstrap.bvj.m
// 789 obf: bootstrap.bvj
export class ParticleManager {
    // 789 obf: bootstrap.bvj.b
    static #field_4841: number;

    // 789 obf: bootstrap.bvj.a
    static #field_4842: ParticleEmitterTemplate[] | null = null;

    // 789 obf: bootstrap.bvj.s
    static #field_4843: number;

    // 789 obf: bootstrap.bvj.q
    static #field_4844: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 789 obf: bootstrap.bvj._ipg
    static method_913(): number {
        return field_4835;
    }

    // 789 obf: bootstrap.bvj._lqg
    static readonly field_1041: number = 4096;

    // 789 obf: bootstrap.bvj._lqh
    static method_964(): number {
        return field_4852;
    }

    // 789 obf: bootstrap.bvj._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
        // 789 obf: bootstrap._cpz
        field_1037: unknown;
        // 789 obf: bootstrap._cqb
        field_1038: number;
        // 789 obf: bootstrap._cqc
        field_1039: number;
        // 789 obf: bootstrap._lqi
        field_1040: number;
        // 789 obf: bootstrap._lqk
        emitterCount: number;
        // 789 obf: bootstrap._lqm
        emitterTemplates: unknown;
        // 789 obf: bootstrap._lqo
        effectorCount: number;
        // 789 obf: bootstrap._lqp
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4836 = arg0.js5ResourceProvider;
            field_4837 = arg0.field_1037;
            field_4838 = arg0.field_1038;
            field_4839 = arg0.field_1039;
            field_4840 = ParticleRawLoader;
            (
                field_4840.method_27 as ((
                    arg0: typeof field_4836,
                    arg1: typeof field_4837,
                    arg2: typeof field_4838,
                    arg3: typeof field_4839
                ) => void) &
                    typeof field_4840.method_27
            )(field_4836, field_4837, field_4838, field_4839);
        } else {
            field_4835 = arg0.field_1040;
            ParticleManager.#field_4841 = arg0.emitterCount;
            ParticleManager.#field_4842 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_4841; var1++) {
                if (ParticleManager.#field_4842![var1] !== undefined) {
                    ParticleManager.#field_4842![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_4842![var1] });
                }
            }
            ParticleManager.#field_4843 = arg0.effectorCount;
            ParticleManager.#field_4844 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_4843; var2++) {
                if (ParticleManager.#field_4844![var2] !== undefined) {
                    ParticleManager.#field_4844![var2] = (
                        class_56 as ((arg0: { serializedModel: { serialize: () => unknown } }) => class_56) & typeof class_56
                    )({ serializedModel: ParticleManager.#field_4844![var2] });
                }
            }
        }
    }

    // 789 obf: bootstrap.bvj._bch
    static serialize(): {
        field_1040: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_4841);
        const var2 = new Array<unknown>(ParticleManager.#field_4843);
        for (let var3 = 0; var3 < ParticleManager.#field_4841; var3++) {
            if (ParticleManager.#field_4842![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_4842![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_4843; var4++) {
            if (ParticleManager.#field_4844![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_4844![var4].serialize();
            }
        }
        return {
            field_1040: field_4835,
            emitterCount: ParticleManager.#field_4841,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_4843,
            effectorTemplates: var2
        };
    }

    // 789 obf: bootstrap.bvj._lqr
    static method_965(): boolean {
        return ParticleManager.#field_4842 !== null && ParticleManager.#field_4844 !== null;
    }

    // 789 obf: bootstrap.bvj._lqs
    static method_774(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_4842 === null) {
            throw new Error('895 ');
        }
        return ParticleManager.#field_4842[arg0];
    }

    // 789 obf: bootstrap.bvj._lqu
    static method_966(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_4844 === null) {
            throw new Error('896 ');
        }
        return ParticleManager.#field_4844[arg0];
    }

    // 789 obf: bootstrap.bvj._lqv
    static method_967(arg0: ParticleSystem): void {
        field_4849.method_519(arg0);
    }

    // 789 obf: bootstrap.bvj._lqx
    static method_968(arg0: unknown): void {
        field_4849.method_520(arg0);
    }

    // 789 obf: bootstrap.bvj._lqz
    static method_969(arg0: number): Particle {
        return field_4848[arg0];
    }

    // 789 obf: bootstrap.bvj._lrb
    static method_970(): Particle | undefined {
        if (field_4852 > 0) {
            const var1 = field_4851[--field_4852];
            return field_4848[var1];
        } else {
            if (field_4847 === field_4846) {
                return undefined;
            }
            const var2 = field_4847++;
            const var3 = (field_4848[var2] = new Particle(var2));
            return var3;
        }
    }

    // 789 obf: bootstrap.bvj._lrc
    static method_971(arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    }): void {
        field_4851[field_4852++] = arg0.getID();
    }

    // 789 obf: bootstrap.bvj._rm
    static method_142(): void {
        field_4850 = 0;
        field_4835 = 0;
        for (let var1 = field_4849.method_150(); var1 !== undefined; var1 = field_4849.method_151()) {
            var1.method_142();
            field_4850 += var1.method_972();
            field_4835 += var1.method_913();
        }
        if (ParticleManager.#field_4842 === null) {
            const var2 = field_4840!.method_138() && MaterialManager.method_140();
            if (var2) {
                ParticleManager.#field_4841 = field_4840!.method_914();
                field_4835 = field_4840!.method_913();
                const var3 = field_4840!.method_915();
                ParticleManager.#field_4842 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_4841);
                for (let var4 = 0; var4 < ParticleManager.#field_4841; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_896();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_897();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_899();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_903() * 50) / 64;
                        const var13 = (var5.method_904() * 50) / 64;
                        const var14 = var5.method_901();
                        const var15 = var5.method_902();
                        const var16 = var5.method_757() * 4;
                        const var17 = var5.method_758() * 4;
                        let var18 = var5.method_755();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_892() * 4 * 50) / 1048576;
                        const var20 = (var5.method_893() * 4 * 50) / 1048576;
                        let var21 = var5.method_750();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_895();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_894() !== ParticleConstants.field_574) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_906() * 50;
                        const var24 = var5.method_907() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_751()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_756()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_900()) / 100;
                            var28 = (var15 * var5.method_762()) / 100;
                        }
                        ParticleManager.#field_4842[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_790: var5.method_888(),
                            field_791: var5.method_889(),
                            field_792: var5.method_890(),
                            field_793: var5.method_891(),
                            field_794: var12,
                            field_795: var13,
                            field_796: var5.method_747(),
                            field_797: var14,
                            field_798: var15,
                            field_799: var19,
                            field_800: var20,
                            field_801: var21,
                            field_802: var25,
                            field_803: var5.method_894(),
                            field_804: var22,
                            field_805: var16,
                            field_806: var17,
                            field_807: var18,
                            field_808: var26,
                            field_809: var7,
                            field_810: var9,
                            field_811: var5.method_898(),
                            field_812: var11,
                            field_813: var27,
                            field_814: var28,
                            textureID: var5.method_141(),
                            field_815: var5.method_905(),
                            field_816: var5.method_911(),
                            field_787: var5.method_740(),
                            field_817: var23,
                            field_818: var24,
                            field_819: var5.method_908(),
                            field_820: var5.method_909(),
                            field_821: var5.method_910(),
                            field_789: var5.method_912()
                        });
                    }
                }
                ParticleManager.#field_4843 = field_4840!.method_916();
                const var29 = field_4840!.method_917();
                ParticleManager.#field_4844 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_4843);
                for (let var30 = 0; var30 < ParticleManager.#field_4843; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_785();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_4844[var30] = class_56({
                            myID: var30,
                            field_898: var32,
                            field_901: var31.method_786()
                        });
                    }
                }
                field_4840!.method_135();
                field_4840 = null;
            }
        }
    }
}

// 789 obf: bootstrap.bvj.h
const field_4846 = ParticleManager.field_1041;
// 789 obf: bootstrap.bvj.t
let field_4847 = 0;
// 789 obf: bootstrap.bvj.j
const field_4848 = new Array<Particle>(field_4846);
// 789 obf: bootstrap.bvj.k
const field_4849 = new IndexedList<ParticleSystem>();
// 789 obf: bootstrap.bvj.o
let field_4850 = 0;
// 789 obf: bootstrap.bvj.c
field_4835 = 0;
// 789 obf: bootstrap.bvj.n
const field_4851 = new Uint32Array(field_4846);
// 789 obf: bootstrap.bvj.g
let field_4852 = 0;
