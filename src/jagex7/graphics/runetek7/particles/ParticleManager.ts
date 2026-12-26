import type { ParticleSystem } from './ParticleSystem';
import type { class_125 } from '../../../unidentified/class_125';
import type { class_145 } from '../../../unidentified/class_145';
import { IndexedList } from '../../../datastructure/IndexedList';
import { class_34 } from '../../../unidentified/class_34';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bg = init
// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.bbr.m
let field_4814: number;

// 822 obf: bootstrap.bbr.g
let field_4815: unknown;
// 822 obf: bootstrap.bbr.s
let field_4816: unknown;
// 822 obf: bootstrap.bbr.r
let field_4817: unknown;
// 822 obf: bootstrap.bbr.q
let field_4818: unknown;
// 822 obf: bootstrap.bbr.t
let field_4819: typeof ParticleRawLoader | null;

// 822 obf: bootstrap.bbr.n
// 822 obf: bootstrap.bbr
export class ParticleManager {
    // 822 obf: bootstrap.bbr.k
    static #field_4820: number;

    // 822 obf: bootstrap.bbr.j
    static #field_4821: ParticleEmitterTemplate[] | null = null;

    // 822 obf: bootstrap.bbr.e
    static #field_4822: number;

    // 822 obf: bootstrap.bbr.d
    static #field_4823: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 822 obf: bootstrap.bbr._iui
    static method_675(): number {
        return field_4814;
    }

    // 822 obf: bootstrap.bbr._lvl
    static readonly field_977: number = 4096;

    // 822 obf: bootstrap.bbr._lvm
    static method_917(): number {
        return field_4831;
    }

    // 822 obf: bootstrap.bbr._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 822 obf: bootstrap._cqq
        field_973: unknown;
        // 822 obf: bootstrap._cqr
        field_974: number;
        // 822 obf: bootstrap._cqt
        field_975: number;
        // 822 obf: bootstrap._lvo
        field_976: number;
        // 822 obf: bootstrap._lvp
        emitterCount: number;
        // 822 obf: bootstrap._lvq
        emitterTemplates: unknown;
        // 822 obf: bootstrap._lvs
        effectorCount: number;
        // 822 obf: bootstrap._lvt
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4815 = arg0.js5ResourceProvider;
            field_4816 = arg0.field_973;
            field_4817 = arg0.field_974;
            field_4818 = arg0.field_975;
            field_4819 = ParticleRawLoader;
            (
                field_4819.method_1 as ((
                    arg0: typeof field_4815,
                    arg1: typeof field_4816,
                    arg2: typeof field_4817,
                    arg3: typeof field_4818
                ) => void) &
                    typeof field_4819.method_1
            )(field_4815, field_4816, field_4817, field_4818);
        } else {
            field_4814 = arg0.field_976;
            ParticleManager.#field_4820 = arg0.emitterCount;
            ParticleManager.#field_4821 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_4820; var1++) {
                if (ParticleManager.#field_4821![var1] !== undefined) {
                    ParticleManager.#field_4821![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_4821![var1] });
                }
            }
            ParticleManager.#field_4822 = arg0.effectorCount;
            ParticleManager.#field_4823 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_4822; var2++) {
                if (ParticleManager.#field_4823![var2] !== undefined) {
                    ParticleManager.#field_4823![var2] = (
                        class_34 as ((arg0: { serializedModel: { serialize: () => unknown } }) => class_34) & typeof class_34
                    )({ serializedModel: ParticleManager.#field_4823![var2] });
                }
            }
        }
    }

    // 822 obf: bootstrap.bbr._bdd
    static serialize(): {
        field_976: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_4820);
        const var2 = new Array<unknown>(ParticleManager.#field_4822);
        for (let var3 = 0; var3 < ParticleManager.#field_4820; var3++) {
            if (ParticleManager.#field_4821![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_4821![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_4822; var4++) {
            if (ParticleManager.#field_4823![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_4823![var4].serialize();
            }
        }
        return {
            field_976: field_4814,
            emitterCount: ParticleManager.#field_4820,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_4822,
            effectorTemplates: var2
        };
    }

    // 822 obf: bootstrap.bbr._lvv
    static method_918(): boolean {
        return ParticleManager.#field_4821 !== null && ParticleManager.#field_4823 !== null;
    }

    // 822 obf: bootstrap.bbr._lvw
    static method_343(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_4821 === null) {
            throw new Error('1203 ');
        }
        return ParticleManager.#field_4821[arg0];
    }

    // 822 obf: bootstrap.bbr._lvy
    static method_919(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_4823 === null) {
            throw new Error('1204 ');
        }
        return ParticleManager.#field_4823[arg0];
    }

    // 822 obf: bootstrap.bbr._lwa
    static method_920(arg0: ParticleSystem): void {
        field_4828.method_914(arg0);
    }

    // 822 obf: bootstrap.bbr._lwc
    static method_921(arg0: unknown): void {
        field_4828.removeItem(arg0);
    }

    // 822 obf: bootstrap.bbr._lwd
    static method_922(arg0: number): Particle {
        return field_4827[arg0];
    }

    // 822 obf: bootstrap.bbr._lwf
    static method_923(): Particle | undefined {
        if (field_4831 > 0) {
            const var1 = field_4830[--field_4831];
            return field_4827[var1];
        } else {
            if (field_4826 === field_4825) {
                return undefined;
            }
            const var2 = field_4826++;
            const var3 = (field_4827[var2] = new Particle(var2));
            return var3;
        }
    }

    // 822 obf: bootstrap.bbr._lwh
    static method_924(arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    }): void {
        field_4830[field_4831++] = arg0.getID();
    }

    // 822 obf: bootstrap.bbr._rt
    static method_196(): void {
        field_4829 = 0;
        field_4814 = 0;
        for (let var1 = field_4828.method_474(); var1 !== undefined; var1 = field_4828.method_475()) {
            var1.method_196();
            field_4829 += var1.method_925();
            field_4814 += var1.method_675();
        }
        if (ParticleManager.#field_4821 === null) {
            const var2 = field_4819!.service() && MaterialManager.method_194();
            if (var2) {
                ParticleManager.#field_4820 = field_4819!.method_676();
                field_4814 = field_4819!.method_675();
                const var3 = field_4819!.method_677();
                ParticleManager.#field_4821 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_4820);
                for (let var4 = 0; var4 < ParticleManager.#field_4820; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_656();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_657();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_659();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_663() * 50) / 64;
                        const var13 = (var5.method_664() * 50) / 64;
                        const var14 = var5.method_661();
                        const var15 = var5.method_662();
                        const var16 = var5.method_652() * 4;
                        const var17 = var5.method_653() * 4;
                        let var18 = var5.method_654();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_648() * 4 * 50) / 1048576;
                        const var20 = (var5.method_649() * 4 * 50) / 1048576;
                        let var21 = var5.method_358();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_651();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_650() !== ParticleConstants.field_512) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_667() * 50;
                        const var24 = var5.method_668() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_359()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_655()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_660()) / 100;
                            var28 = (var15 * var5.method_366()) / 100;
                        }
                        ParticleManager.#field_4821[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_762: var5.method_644(),
                            field_763: var5.method_645(),
                            field_764: var5.method_646(),
                            field_765: var5.method_647(),
                            field_766: var12,
                            field_767: var13,
                            field_747: var5.method_665(),
                            field_741: var14,
                            field_742: var15,
                            field_724: var19,
                            field_725: var20,
                            field_728: var21,
                            field_729: var25,
                            field_768: var5.method_650(),
                            field_769: var22,
                            field_730: var16,
                            field_731: var17,
                            field_732: var18,
                            field_733: var26,
                            field_770: var7,
                            field_771: var9,
                            field_772: var5.method_658(),
                            field_773: var11,
                            field_774: var27,
                            field_739: var28,
                            textureID: var5.method_195(),
                            field_775: var5.method_666(),
                            field_776: var5.method_672(),
                            field_760: var5.method_673(),
                            field_755: var23,
                            field_756: var24,
                            field_752: var5.method_669(),
                            field_753: var5.method_670(),
                            field_754: var5.method_671(),
                            field_761: var5.method_674()
                        });
                    }
                }
                ParticleManager.#field_4822 = field_4819!.method_678();
                const var29 = field_4819!.method_679();
                ParticleManager.#field_4823 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_4822);
                for (let var30 = 0; var30 < ParticleManager.#field_4822; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_367();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_4823[var30] = class_34({
                            myID: var30,
                            field_714: var32,
                            field_717: var31.method_368()
                        });
                    }
                }
                field_4819!.method_150();
                field_4819 = null;
            }
        }
    }
}

// 822 obf: bootstrap.bbr.c
const field_4825 = ParticleManager.field_977;
// 822 obf: bootstrap.bbr.u
let field_4826 = 0;
// 822 obf: bootstrap.bbr.h
const field_4827 = new Array<Particle>(field_4825);
// 822 obf: bootstrap.bbr.i
const field_4828 = new IndexedList<ParticleSystem>();
// 822 obf: bootstrap.bbr.a
let field_4829 = 0;
// 822 obf: bootstrap.bbr.m
field_4814 = 0;
// 822 obf: bootstrap.bbr.o
const field_4830 = new Uint32Array(field_4825);
// 822 obf: bootstrap.bbr.b
let field_4831 = 0;
