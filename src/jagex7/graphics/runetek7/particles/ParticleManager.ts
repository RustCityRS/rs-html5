import type { ParticleSystem } from './ParticleSystem';
import type { class_40 } from '../../../unidentified/class_40';
import type { class_85 } from '../../../unidentified/class_85';
import { IndexedList } from '../../../datastructure/IndexedList';
import { class_92 } from '../../../unidentified/class_92';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bi = init
// Candidate method: _rn = mainLogic

// 780 obf: bootstrap.bej.e
let field_4716: number;

// 780 obf: bootstrap.bej.i
let field_4717: unknown;
// 780 obf: bootstrap.bej.q
let field_4718: unknown;
// 780 obf: bootstrap.bej.p
let field_4719: unknown;
// 780 obf: bootstrap.bej.n
let field_4720: unknown;
// 780 obf: bootstrap.bej.s
let field_4721: typeof ParticleRawLoader | null;

// 780 obf: bootstrap.bej.o
// 780 obf: bootstrap.bej
export class ParticleManager {
    // 780 obf: bootstrap.bej.d
    static #field_4722: number;

    // 780 obf: bootstrap.bej.c
    static #field_4723: ParticleEmitterTemplate[] | null = null;

    // 780 obf: bootstrap.bej.b
    static #field_4724: number;

    // 780 obf: bootstrap.bej.a
    static #field_4725: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 780 obf: bootstrap.bej._inr
    static method_832(): number {
        return field_4716;
    }

    // 780 obf: bootstrap.bej._llk
    static readonly field_1021: number = 4096;

    // 780 obf: bootstrap.bej._llm
    static method_850(): number {
        return field_4733;
    }

    // 780 obf: bootstrap.bej._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
        // 780 obf: bootstrap._cpl
        field_1017: unknown;
        // 780 obf: bootstrap._cpm
        field_1018: number;
        // 780 obf: bootstrap._cpo
        field_1019: number;
        // 780 obf: bootstrap._llo
        field_1020: number;
        // 780 obf: bootstrap._llq
        emitterCount: number;
        // 780 obf: bootstrap._llr
        emitterTemplates: unknown;
        // 780 obf: bootstrap._llt
        effectorCount: number;
        // 780 obf: bootstrap._llu
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4717 = arg0.js5ResourceProvider;
            field_4718 = arg0.field_1017;
            field_4719 = arg0.field_1018;
            field_4720 = arg0.field_1019;
            field_4721 = ParticleRawLoader;
            (
                field_4721.method_7 as ((
                    arg0: typeof field_4717,
                    arg1: typeof field_4718,
                    arg2: typeof field_4719,
                    arg3: typeof field_4720
                ) => void) &
                    typeof field_4721.method_7
            )(field_4717, field_4718, field_4719, field_4720);
        } else {
            field_4716 = arg0.field_1020;
            ParticleManager.#field_4722 = arg0.emitterCount;
            ParticleManager.#field_4723 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_4722; var1++) {
                if (ParticleManager.#field_4723![var1] !== undefined) {
                    ParticleManager.#field_4723![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_4723![var1] });
                }
            }
            ParticleManager.#field_4724 = arg0.effectorCount;
            ParticleManager.#field_4725 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_4724; var2++) {
                if (ParticleManager.#field_4725![var2] !== undefined) {
                    ParticleManager.#field_4725![var2] = (
                        class_92 as ((arg0: { serializedModel: { serialize: () => unknown } }) => class_92) & typeof class_92
                    )({ serializedModel: ParticleManager.#field_4725![var2] });
                }
            }
        }
    }

    // 780 obf: bootstrap.bej._bcy
    static serialize(): {
        field_1020: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_4722);
        const var2 = new Array<unknown>(ParticleManager.#field_4724);
        for (let var3 = 0; var3 < ParticleManager.#field_4722; var3++) {
            if (ParticleManager.#field_4723![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_4723![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_4724; var4++) {
            if (ParticleManager.#field_4725![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_4725![var4].serialize();
            }
        }
        return {
            field_1020: field_4716,
            emitterCount: ParticleManager.#field_4722,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_4724,
            effectorTemplates: var2
        };
    }

    // 780 obf: bootstrap.bej._llw
    static method_851(): boolean {
        return ParticleManager.#field_4723 !== null && ParticleManager.#field_4725 !== null;
    }

    // 780 obf: bootstrap.bej._lly
    static method_838(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_4723 === null) {
            throw new Error('1080 ');
        }
        return ParticleManager.#field_4723[arg0];
    }

    // 780 obf: bootstrap.bej._lma
    static method_852(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_4725 === null) {
            throw new Error('1081 ');
        }
        return ParticleManager.#field_4725[arg0];
    }

    // 780 obf: bootstrap.bej._lmc
    static method_853(arg0: ParticleSystem): void {
        field_4730.method_473(arg0);
    }

    // 780 obf: bootstrap.bej._lme
    static method_854(arg0: unknown): void {
        field_4730.method_474(arg0);
    }

    // 780 obf: bootstrap.bej._lmf
    static method_855(arg0: number): Particle {
        return field_4729[arg0];
    }

    // 780 obf: bootstrap.bej._lmh
    static method_856(): Particle | undefined {
        if (field_4733 > 0) {
            const var1 = field_4732[--field_4733];
            return field_4729[var1];
        } else {
            if (field_4728 === field_4727) {
                return undefined;
            }
            const var2 = field_4728++;
            const var3 = (field_4729[var2] = new Particle(var2));
            return var3;
        }
    }

    // 780 obf: bootstrap.bej._lmj
    static method_857(arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    }): void {
        field_4732[field_4733++] = arg0.getID();
    }

    // 780 obf: bootstrap.bej._rn
    static method_567(): void {
        field_4731 = 0;
        field_4716 = 0;
        for (let var1 = field_4730.method_382(); var1 !== undefined; var1 = field_4730.method_383()) {
            var1.method_567();
            field_4731 += var1.method_858();
            field_4716 += var1.method_832();
        }
        if (ParticleManager.#field_4723 === null) {
            const var2 = field_4721!.method_452() && MaterialManager.method_831();
            if (var2) {
                ParticleManager.#field_4722 = field_4721!.method_833();
                field_4716 = field_4721!.method_832();
                const var3 = field_4721!.method_834();
                ParticleManager.#field_4723 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_4722);
                for (let var4 = 0; var4 < ParticleManager.#field_4722; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_796();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_797();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_799();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_804() * 50) / 64;
                        const var13 = (var5.method_805() * 50) / 64;
                        const var14 = var5.method_802();
                        const var15 = var5.method_803();
                        const var16 = var5.method_196() * 4;
                        const var17 = var5.method_197() * 4;
                        let var18 = var5.method_194();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_792() * 4 * 50) / 1048576;
                        const var20 = (var5.method_793() * 4 * 50) / 1048576;
                        let var21 = var5.method_189();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_795();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_794() !== ParticleConstants.field_400) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_808() * 50;
                        const var24 = var5.method_809() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_190()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_195()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_800()) / 100;
                            var28 = (var15 * var5.method_202()) / 100;
                        }
                        ParticleManager.#field_4723[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_405: var5.method_788(),
                            field_406: var5.method_789(),
                            field_407: var5.method_790(),
                            field_408: var5.method_791(),
                            field_409: var12,
                            field_410: var13,
                            field_411: var5.method_806(),
                            field_412: var14,
                            field_413: var15,
                            field_414: var19,
                            field_415: var20,
                            field_416: var21,
                            field_417: var25,
                            field_418: var5.method_794(),
                            field_419: var22,
                            field_420: var16,
                            field_421: var17,
                            field_422: var18,
                            field_423: var26,
                            field_424: var7,
                            field_425: var9,
                            field_426: var5.method_798(),
                            field_427: var11,
                            field_428: var27,
                            field_429: var28,
                            textureID: var5.method_801(),
                            field_430: var5.method_807(),
                            field_431: var5.method_813(),
                            field_432: var5.method_814(),
                            field_433: var23,
                            field_434: var24,
                            field_435: var5.method_810(),
                            field_436: var5.method_811(),
                            field_437: var5.method_812(),
                            field_404: var5.method_815()
                        });
                    }
                }
                ParticleManager.#field_4724 = field_4721!.method_835();
                const var29 = field_4721!.method_836();
                ParticleManager.#field_4725 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_4724);
                for (let var30 = 0; var30 < ParticleManager.#field_4724; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_786();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_4725[var30] = class_92({
                            myID: var30,
                            field_966: var32,
                            field_969: var31.method_787()
                        });
                    }
                }
                field_4721!.method_607();
                field_4721 = null;
            }
        }
    }
}

// 780 obf: bootstrap.bej.j
const field_4727 = ParticleManager.field_1021;
// 780 obf: bootstrap.bej.t
let field_4728 = 0;
// 780 obf: bootstrap.bej.k
const field_4729 = new Array<Particle>(field_4727);
// 780 obf: bootstrap.bej.m
const field_4730 = new IndexedList<ParticleSystem>();
// 780 obf: bootstrap.bej.g
let field_4731 = 0;
// 780 obf: bootstrap.bej.e
field_4716 = 0;
// 780 obf: bootstrap.bej.r
const field_4732 = new Uint32Array(field_4727);
// 780 obf: bootstrap.bej.h
let field_4733 = 0;
