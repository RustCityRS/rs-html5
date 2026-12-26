import type { ParticleSystem } from './ParticleSystem';
import type { class_125 } from '../../../unidentified/class_125';
import type { class_60 } from '../../../unidentified/class_60';
import { IndexedList } from '../../../datastructure/IndexedList';
import { class_28 } from '../../../unidentified/class_28';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bg = init
// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.bg.a
let field_4809: number;

// 855 obf: bootstrap.bg.i
let field_4810: unknown;
// 855 obf: bootstrap.bg.e
let field_4811: unknown;
// 855 obf: bootstrap.bg.d
let field_4812: unknown;
// 855 obf: bootstrap.bg.c
let field_4813: unknown;
// 855 obf: bootstrap.bg.t
let field_4814: typeof ParticleRawLoader | null;

// 855 obf: bootstrap.bg.m
// 855 obf: bootstrap.bg
export class ParticleManager {
    // 855 obf: bootstrap.bg.s
    static #field_4815: number;

    // 855 obf: bootstrap.bg.r
    static #field_4816: ParticleEmitterTemplate[] | null = null;

    // 855 obf: bootstrap.bg.o
    static #field_4817: number;

    // 855 obf: bootstrap.bg.n
    static #field_4818: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 855 obf: bootstrap.bg._ixz
    static method_846(): number {
        return field_4809;
    }

    // 855 obf: bootstrap.bg._man
    static readonly field_995: number = 4096;

    // 855 obf: bootstrap.bg._mao
    static method_887(): number {
        return field_4826;
    }

    // 855 obf: bootstrap.bg._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 855 obf: bootstrap._cqg
        field_991: unknown;
        // 855 obf: bootstrap._cqi
        field_992: number;
        // 855 obf: bootstrap._cqk
        field_993: number;
        // 855 obf: bootstrap._mar
        field_994: number;
        // 855 obf: bootstrap._mav
        emitterCount: number;
        // 855 obf: bootstrap._may
        emitterTemplates: unknown;
        // 855 obf: bootstrap._mba
        effectorCount: number;
        // 855 obf: bootstrap._mbb
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4810 = arg0.js5ResourceProvider;
            field_4811 = arg0.field_991;
            field_4812 = arg0.field_992;
            field_4813 = arg0.field_993;
            field_4814 = ParticleRawLoader;
            (
                field_4814.method_1 as ((
                    arg0: typeof field_4810,
                    arg1: typeof field_4811,
                    arg2: typeof field_4812,
                    arg3: typeof field_4813
                ) => void) &
                    typeof field_4814.method_1
            )(field_4810, field_4811, field_4812, field_4813);
        } else {
            field_4809 = arg0.field_994;
            ParticleManager.#field_4815 = arg0.emitterCount;
            ParticleManager.#field_4816 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_4815; var1++) {
                if (ParticleManager.#field_4816![var1] !== undefined) {
                    ParticleManager.#field_4816![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_4816![var1] });
                }
            }
            ParticleManager.#field_4817 = arg0.effectorCount;
            ParticleManager.#field_4818 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_4817; var2++) {
                if (ParticleManager.#field_4818![var2] !== undefined) {
                    ParticleManager.#field_4818![var2] = (
                        class_28 as ((arg0: { serializedModel: { serialize: () => unknown } }) => class_28) & typeof class_28
                    )({ serializedModel: ParticleManager.#field_4818![var2] });
                }
            }
        }
    }

    // 855 obf: bootstrap.bg._bcq
    static serialize(): {
        field_994: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_4815);
        const var2 = new Array<unknown>(ParticleManager.#field_4817);
        for (let var3 = 0; var3 < ParticleManager.#field_4815; var3++) {
            if (ParticleManager.#field_4816![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_4816![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_4817; var4++) {
            if (ParticleManager.#field_4818![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_4818![var4].serialize();
            }
        }
        return {
            field_994: field_4809,
            emitterCount: ParticleManager.#field_4815,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_4817,
            effectorTemplates: var2
        };
    }

    // 855 obf: bootstrap.bg._mbc
    static method_888(): boolean {
        return ParticleManager.#field_4816 !== null && ParticleManager.#field_4818 !== null;
    }

    // 855 obf: bootstrap.bg._mbd
    static method_852(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_4816 === null) {
            throw new Error('1258 ');
        }
        return ParticleManager.#field_4816[arg0];
    }

    // 855 obf: bootstrap.bg._mbe
    static method_889(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_4818 === null) {
            throw new Error('1259 ');
        }
        return ParticleManager.#field_4818[arg0];
    }

    // 855 obf: bootstrap.bg._mbf
    static method_890(arg0: ParticleSystem): void {
        field_4823.method_872(arg0);
    }

    // 855 obf: bootstrap.bg._mbg
    static method_891(arg0: unknown): void {
        field_4823.removeItem(arg0);
    }

    // 855 obf: bootstrap.bg._mbh
    static method_892(arg0: number): Particle {
        return field_4822[arg0];
    }

    // 855 obf: bootstrap.bg._mbj
    static method_893(): Particle | undefined {
        if (field_4826 > 0) {
            const var1 = field_4825[--field_4826];
            return field_4822[var1];
        } else {
            if (field_4821 === field_4820) {
                return undefined;
            }
            const var2 = field_4821++;
            const var3 = (field_4822[var2] = new Particle(var2));
            return var3;
        }
    }

    // 855 obf: bootstrap.bg._mbk
    static method_894(arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    }): void {
        field_4825[field_4826++] = arg0.getID();
    }

    // 855 obf: bootstrap.bg._rw
    static method_124(): void {
        field_4824 = 0;
        field_4809 = 0;
        for (let var1 = field_4823.getFirst(); var1 !== undefined; var1 = field_4823.getNext()) {
            var1.method_124();
            field_4824 += var1.method_895();
            field_4809 += var1.method_846();
        }
        if (ParticleManager.#field_4816 === null) {
            const var2 = field_4814!.service() && MaterialManager.method_176();
            if (var2) {
                ParticleManager.#field_4815 = field_4814!.method_847();
                field_4809 = field_4814!.method_846();
                const var3 = field_4814!.method_848();
                ParticleManager.#field_4816 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_4815);
                for (let var4 = 0; var4 < ParticleManager.#field_4815; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_825();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_826();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_828();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_833() * 50) / 64;
                        const var13 = (var5.method_834() * 50) / 64;
                        const var14 = var5.method_831();
                        const var15 = var5.method_832();
                        const var16 = var5.method_821() * 4;
                        const var17 = var5.method_822() * 4;
                        let var18 = var5.method_823();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_815() * 4 * 50) / 1048576;
                        const var20 = (var5.method_816() * 4 * 50) / 1048576;
                        let var21 = var5.method_819();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_818();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_817() !== ParticleConstants.field_754) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_837() * 50;
                        const var24 = var5.method_838() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_820()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_824()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_829()) / 100;
                            var28 = (var15 * var5.method_830()) / 100;
                        }
                        ParticleManager.#field_4816[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_958: var5.method_811(),
                            field_959: var5.method_812(),
                            field_960: var5.method_813(),
                            field_961: var5.method_814(),
                            field_962: var12,
                            field_963: var13,
                            field_927: var5.method_835(),
                            field_921: var14,
                            field_922: var15,
                            field_904: var19,
                            field_905: var20,
                            field_908: var21,
                            field_909: var25,
                            field_964: var5.method_817(),
                            field_965: var22,
                            field_910: var16,
                            field_911: var17,
                            field_912: var18,
                            field_913: var26,
                            field_966: var7,
                            field_967: var9,
                            field_968: var5.method_827(),
                            field_969: var11,
                            field_970: var27,
                            field_919: var28,
                            textureID: var5.method_177(),
                            field_971: var5.method_836(),
                            field_972: var5.method_842(),
                            field_620: var5.method_493(),
                            field_935: var23,
                            field_936: var24,
                            field_932: var5.method_839(),
                            field_933: var5.method_840(),
                            field_934: var5.method_841(),
                            field_940: var5.method_843()
                        });
                    }
                }
                ParticleManager.#field_4817 = field_4814!.method_849();
                const var29 = field_4814!.method_850();
                ParticleManager.#field_4818 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_4817);
                for (let var30 = 0; var30 < ParticleManager.#field_4817; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_844();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_4818[var30] = class_28({
                            myID: var30,
                            field_942: var32,
                            field_945: var31.method_845()
                        });
                    }
                }
                field_4814!.method_93();
                field_4814 = null;
            }
        }
    }
}

// 855 obf: bootstrap.bg.h
const field_4820 = ParticleManager.field_995;
// 855 obf: bootstrap.bg.u
let field_4821 = 0;
// 855 obf: bootstrap.bg.j
const field_4822 = new Array<Particle>(field_4820);
// 855 obf: bootstrap.bg.k
const field_4823 = new IndexedList<ParticleSystem>();
// 855 obf: bootstrap.bg.b
let field_4824 = 0;
// 855 obf: bootstrap.bg.a
field_4809 = 0;
// 855 obf: bootstrap.bg.q
const field_4825 = new Uint32Array(field_4820);
// 855 obf: bootstrap.bg.g
let field_4826 = 0;
