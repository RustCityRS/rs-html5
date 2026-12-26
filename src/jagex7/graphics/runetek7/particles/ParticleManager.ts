import type { ParticleSystem } from './ParticleSystem';
import type { class_79 } from '../../../unidentified/class_79';
import type { class_69 } from '../../../unidentified/class_69';
import { IndexedList } from '../../../datastructure/IndexedList';
import { class_120 } from '../../../unidentified/class_120';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bg = init
// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.bfm.b
let field_4754: number;

// 854 obf: bootstrap.bfm.e
let field_4755: unknown;
// 854 obf: bootstrap.bfm.o
let field_4756: unknown;
// 854 obf: bootstrap.bfm.n
let field_4757: unknown;
// 854 obf: bootstrap.bfm.h
let field_4758: unknown;
// 854 obf: bootstrap.bfm.s
let field_4759: typeof ParticleRawLoader | null;

// 854 obf: bootstrap.bfm.j
// 854 obf: bootstrap.bfm
export class ParticleManager {
    // 854 obf: bootstrap.bfm.a
    static #field_4760: number;

    // 854 obf: bootstrap.bfm.t
    static #field_4761: ParticleEmitterTemplate[] | null = null;

    // 854 obf: bootstrap.bfm.r
    static #field_4762: number;

    // 854 obf: bootstrap.bfm.q
    static #field_4763: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 854 obf: bootstrap.bfm._ixy
    static method_836(): number {
        return field_4754;
    }

    // 854 obf: bootstrap.bfm._mam
    static readonly field_878: number = 4096;

    // 854 obf: bootstrap.bfm._mao
    static method_843(): number {
        return field_4771;
    }

    // 854 obf: bootstrap.bfm._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 854 obf: bootstrap._cqx
        field_874: unknown;
        // 854 obf: bootstrap._cqz
        field_875: number;
        // 854 obf: bootstrap._cra
        field_876: number;
        // 854 obf: bootstrap._maq
        field_877: number;
        // 854 obf: bootstrap._mas
        emitterCount: number;
        // 854 obf: bootstrap._mau
        emitterTemplates: unknown;
        // 854 obf: bootstrap._maw
        effectorCount: number;
        // 854 obf: bootstrap._may
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4755 = arg0.js5ResourceProvider;
            field_4756 = arg0.field_874;
            field_4757 = arg0.field_875;
            field_4758 = arg0.field_876;
            field_4759 = ParticleRawLoader;
            (
                field_4759.method_1 as ((
                    arg0: typeof field_4755,
                    arg1: typeof field_4756,
                    arg2: typeof field_4757,
                    arg3: typeof field_4758
                ) => void) &
                    typeof field_4759.method_1
            )(field_4755, field_4756, field_4757, field_4758);
        } else {
            field_4754 = arg0.field_877;
            ParticleManager.#field_4760 = arg0.emitterCount;
            ParticleManager.#field_4761 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_4760; var1++) {
                if (ParticleManager.#field_4761![var1] !== undefined) {
                    ParticleManager.#field_4761![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_4761![var1] });
                }
            }
            ParticleManager.#field_4762 = arg0.effectorCount;
            ParticleManager.#field_4763 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_4762; var2++) {
                if (ParticleManager.#field_4763![var2] !== undefined) {
                    ParticleManager.#field_4763![var2] = (
                        class_120 as ((arg0: { serializedModel: { serialize: () => unknown } }) => class_120) & typeof class_120
                    )({ serializedModel: ParticleManager.#field_4763![var2] });
                }
            }
        }
    }

    // 854 obf: bootstrap.bfm._bcw
    static serialize(): {
        field_877: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_4760);
        const var2 = new Array<unknown>(ParticleManager.#field_4762);
        for (let var3 = 0; var3 < ParticleManager.#field_4760; var3++) {
            if (ParticleManager.#field_4761![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_4761![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_4762; var4++) {
            if (ParticleManager.#field_4763![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_4763![var4].serialize();
            }
        }
        return {
            field_877: field_4754,
            emitterCount: ParticleManager.#field_4760,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_4762,
            effectorTemplates: var2
        };
    }

    // 854 obf: bootstrap.bfm._mba
    static method_844(): boolean {
        return ParticleManager.#field_4761 !== null && ParticleManager.#field_4763 !== null;
    }

    // 854 obf: bootstrap.bfm._mbb
    static method_824(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_4761 === null) {
            throw new Error('1467 ');
        }
        return ParticleManager.#field_4761[arg0];
    }

    // 854 obf: bootstrap.bfm._mbc
    static method_845(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_4763 === null) {
            throw new Error('1468 ');
        }
        return ParticleManager.#field_4763[arg0];
    }

    // 854 obf: bootstrap.bfm._mbe
    static method_846(arg0: ParticleSystem): void {
        field_4768.method_842(arg0);
    }

    // 854 obf: bootstrap.bfm._mbf
    static method_847(arg0: unknown): void {
        field_4768.removeItem(arg0);
    }

    // 854 obf: bootstrap.bfm._mbh
    static method_848(arg0: number): Particle {
        return field_4767[arg0];
    }

    // 854 obf: bootstrap.bfm._mbj
    static method_849(): Particle | undefined {
        if (field_4771 > 0) {
            const var1 = field_4770[--field_4771];
            return field_4767[var1];
        } else {
            if (field_4766 === field_4765) {
                return undefined;
            }
            const var2 = field_4766++;
            const var3 = (field_4767[var2] = new Particle(var2));
            return var3;
        }
    }

    // 854 obf: bootstrap.bfm._mbk
    static method_850(arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    }): void {
        field_4770[field_4771++] = arg0.getID();
    }

    // 854 obf: bootstrap.bfm._rz
    static method_291(): void {
        field_4769 = 0;
        field_4754 = 0;
        for (let var1 = field_4768.method_517(); var1 !== undefined; var1 = field_4768.method_518()) {
            var1.method_291();
            field_4769 += var1.method_851();
            field_4754 += var1.method_836();
        }
        if (ParticleManager.#field_4761 === null) {
            const var2 = field_4759!.service() && MaterialManager.method_448();
            if (var2) {
                ParticleManager.#field_4760 = field_4759!.method_837();
                field_4754 = field_4759!.method_836();
                const var3 = field_4759!.method_838();
                ParticleManager.#field_4761 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_4760);
                for (let var4 = 0; var4 < ParticleManager.#field_4760; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_482();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_483();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_485();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_490() * 50) / 64;
                        const var13 = (var5.method_491() * 50) / 64;
                        const var14 = var5.method_488();
                        const var15 = var5.method_489();
                        const var16 = var5.method_478() * 4;
                        const var17 = var5.method_479() * 4;
                        let var18 = var5.method_480();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_472() * 4 * 50) / 1048576;
                        const var20 = (var5.method_473() * 4 * 50) / 1048576;
                        let var21 = var5.method_476();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_475();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_474() !== ParticleConstants.field_826) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_494() * 50;
                        const var24 = var5.method_495() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_477()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_481()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_486()) / 100;
                            var28 = (var15 * var5.method_487()) / 100;
                        }
                        ParticleManager.#field_4761[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_830: var5.method_468(),
                            field_831: var5.method_469(),
                            field_832: var5.method_470(),
                            field_833: var5.method_471(),
                            field_834: var12,
                            field_835: var13,
                            field_552: var5.method_492(),
                            field_546: var14,
                            field_547: var15,
                            field_529: var19,
                            field_530: var20,
                            field_533: var21,
                            field_534: var25,
                            field_836: var5.method_474(),
                            field_837: var22,
                            field_535: var16,
                            field_536: var17,
                            field_537: var18,
                            field_538: var26,
                            field_838: var7,
                            field_839: var9,
                            field_840: var5.method_484(),
                            field_841: var11,
                            field_842: var27,
                            field_544: var28,
                            textureID: var5.method_449(),
                            field_843: var5.method_493(),
                            field_844: var5.method_499(),
                            field_566: var5.method_500(),
                            field_561: var23,
                            field_562: var24,
                            field_558: var5.method_496(),
                            field_559: var5.method_497(),
                            field_560: var5.method_498(),
                            field_567: var5.method_501()
                        });
                    }
                }
                ParticleManager.#field_4762 = field_4759!.method_839();
                const var29 = field_4759!.method_840();
                ParticleManager.#field_4763 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_4762);
                for (let var30 = 0; var30 < ParticleManager.#field_4762; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_796();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_4763[var30] = class_120({
                            myID: var30,
                            field_819: var32,
                            field_822: var31.method_797()
                        });
                    }
                }
                field_4759!.method_302();
                field_4759 = null;
            }
        }
    }
}

// 854 obf: bootstrap.bfm.d
const field_4765 = ParticleManager.field_878;
// 854 obf: bootstrap.bfm.u
let field_4766 = 0;
// 854 obf: bootstrap.bfm.g
const field_4767 = new Array<Particle>(field_4765);
// 854 obf: bootstrap.bfm.i
const field_4768 = new IndexedList<ParticleSystem>();
// 854 obf: bootstrap.bfm.k
let field_4769 = 0;
// 854 obf: bootstrap.bfm.b
field_4754 = 0;
// 854 obf: bootstrap.bfm.m
const field_4770 = new Uint32Array(field_4765);
// 854 obf: bootstrap.bfm.c
let field_4771 = 0;
