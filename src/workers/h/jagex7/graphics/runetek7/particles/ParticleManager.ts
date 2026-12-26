import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 855 obf: h.eru.e
let field_9625: number;

// 855 obf: h.eru.l
let field_9626: unknown;
// 855 obf: h.eru.i
let field_9627: unknown;
// 855 obf: h.eru.h
let field_9628: unknown;
// 855 obf: h.eru.g
let field_9629: unknown;
// 855 obf: h.eru.r
let field_9630: typeof ParticleRawLoader | null;

// 855 obf: h.eru.o
// 855 obf: h.eru
export class ParticleManager {
    // 855 obf: h.eru.d
    static #field_9631: number;

    // 855 obf: h.eru.c
    static #field_9632: ParticleEmitterTemplate[] | null = null;

    // 855 obf: h.eru.b
    static #field_9633: number;

    // 855 obf: h.eru.a
    static #field_9634: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 855 obf: h.eru._kze
    static method_6840(): number {
        return field_9625;
    }

    // 855 obf: h.eru._srl
    static readonly field_9036: number = 4096;

    // 855 obf: h.eru._dmj
    static method_6861(): number {
        return field_9642;
    }

    // 855 obf: h.eru._bg
    static init(arg0: {
        // 855 obf: h._bk
        js5ResourceProvider: unknown;
        // 855 obf: h._bej
        configParticleJs5: unknown;
        // 855 obf: h._bek
        field_9033: unknown;
        // 855 obf: h._bem
        field_9034: unknown;
        // 855 obf: h._mar
        field_9035: number;
        // 855 obf: h._mav
        emitterCount: number;
        // 855 obf: h._may
        emitterTemplates: unknown;
        // 855 obf: h._mba
        effectorCount: number;
        // 855 obf: h._mbb
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9626 = arg0.js5ResourceProvider;
            field_9627 = arg0.configParticleJs5;
            field_9628 = arg0.field_9033;
            field_9629 = arg0.field_9034;
            field_9630 = ParticleRawLoader;
            (
                field_9630.init as ((
                    arg0: typeof field_9626,
                    arg1: typeof field_9627,
                    arg2: typeof field_9628,
                    arg3: typeof field_9629
                ) => void) &
                    typeof field_9630.init
            )(field_9626, field_9627, field_9628, field_9629);
        } else {
            field_9625 = arg0.field_9035;
            ParticleManager.#field_9631 = arg0.emitterCount;
            ParticleManager.#field_9632 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_9631; var1++) {
                if (ParticleManager.#field_9632![var1] !== undefined) {
                    ParticleManager.#field_9632![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_8516: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_8516: ParticleManager.#field_9632![var1] });
                }
            }
            ParticleManager.#field_9633 = arg0.effectorCount;
            ParticleManager.#field_9634 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_9633; var2++) {
                if (ParticleManager.#field_9634![var2] !== undefined) {
                    ParticleManager.#field_9634![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_8516: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_8516: ParticleManager.#field_9634![var2] });
                }
            }
        }
    }

    // 855 obf: h.eru._rv
    static serialize(): {
        field_9035: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_9631);
        const var2 = new Array<unknown>(ParticleManager.#field_9633);
        for (let var3 = 0; var3 < ParticleManager.#field_9631; var3++) {
            if (ParticleManager.#field_9632![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_9632![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_9633; var4++) {
            if (ParticleManager.#field_9634![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_9634![var4].serialize();
            }
        }
        return {
            field_9035: field_9625,
            emitterCount: ParticleManager.#field_9631,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_9633,
            effectorTemplates: var2
        };
    }

    // 855 obf: h.eru._srv
    static method_6862(): boolean {
        return ParticleManager.#field_9632 !== null && ParticleManager.#field_9634 !== null;
    }

    // 855 obf: h.eru._srx
    static method_6846(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_9632 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_9632[arg0];
    }

    // 855 obf: h.eru._srz
    static method_6863(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_9634 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_9634[arg0];
    }

    // 855 obf: h.eru._ssb
    static method_6864(arg0: unknown): void {
        field_9639.method_6860(arg0);
    }

    // 855 obf: h.eru._ssc
    static method_6865(arg0: unknown): void {
        field_9639.removeItem(arg0);
    }

    // 855 obf: h.eru._ssd
    static method_6866(arg0: number): Particle {
        return field_9638[arg0];
    }

    // 855 obf: h.eru._ssf
    static method_6867(): Particle | undefined {
        if (field_9642 > 0) {
            const var1 = field_9641[--field_9642];
            return field_9638[var1];
        } else {
            if (field_9637 === field_9636) {
                return undefined;
            }
            const var2 = field_9637++;
            const var3 = (field_9638[var2] = new Particle(var2));
            return var3;
        }
    }

    // 855 obf: h.eru._ssg
    static method_6868(arg0: {
        // 855 obf: h._bjx
        getID: () => number;
    }): void {
        field_9641[field_9642++] = arg0.getID();
    }

    // 855 obf: h.eru._bfc
    static mainLogic(): void {
        field_9640 = 0;
        field_9625 = 0;
        for (let var1 = field_9639.getFirst(); var1 !== undefined; var1 = field_9639.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_9640 += (var1 as typeof var1 & { method_6869: () => number }).method_6869();
            field_9625 += (var1 as typeof var1 & { method_6840: () => number }).method_6840();
        }
        if (ParticleManager.#field_9632 === null) {
            const var2 = field_9630!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_9631 = field_9630!.method_6841();
                field_9625 = field_9630!.method_6840();
                const var3 = field_9630!.method_6842();
                ParticleManager.#field_9632 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_9631);
                for (let var4 = 0; var4 < ParticleManager.#field_9631; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_6763();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_6764();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_6766();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_6770() * 50) / 64;
                        const var13 = (var5.method_6771() * 50) / 64;
                        const var14 = var5.method_6768();
                        const var15 = var5.method_6769();
                        const var16 = var5.method_6483() * 4;
                        const var17 = var5.method_6484() * 4;
                        let var18 = var5.method_6481();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_6759() * 4 * 50) / 1048576;
                        const var20 = (var5.method_6760() * 4 * 50) / 1048576;
                        let var21 = var5.method_6476();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_6762();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_6761() !== ParticleConstants.field_8725) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_6773() * 50;
                        const var24 = var5.method_6774() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_6477()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_6482()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_6767()) / 100;
                            var28 = (var15 * var5.method_6488()) / 100;
                        }
                        ParticleManager.#field_9632[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_8730: var5.method_6755(),
                            field_8731: var5.method_6756(),
                            field_8732: var5.method_6757(),
                            field_8733: var5.method_6758(),
                            field_8734: var12,
                            field_8735: var13,
                            field_8736: var5.method_6473(),
                            field_8737: var14,
                            field_8738: var15,
                            field_8739: var19,
                            field_8740: var20,
                            field_8741: var21,
                            field_8742: var25,
                            field_8743: var5.method_6761(),
                            field_8744: var22,
                            field_8745: var16,
                            field_8746: var17,
                            field_8747: var18,
                            field_8748: var26,
                            field_8749: var7,
                            field_8750: var9,
                            field_8751: var5.method_6765(),
                            field_8752: var11,
                            field_8753: var27,
                            field_8754: var28,
                            textureID: var5.getMaterial(),
                            field_8755: var5.method_6772(),
                            field_8756: var5.method_6778(),
                            field_8757: var5.method_6779(),
                            field_8758: var23,
                            field_8759: var24,
                            field_8760: var5.method_6775(),
                            field_8761: var5.method_6776(),
                            field_8762: var5.method_6777(),
                            field_8729: var5.method_6780()
                        });
                    }
                }
                ParticleManager.#field_9633 = field_9630!.method_6843();
                const var29 = field_9630!.method_6844();
                ParticleManager.#field_9634 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_9633);
                for (let var30 = 0; var30 < ParticleManager.#field_9633; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_6736();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_9634[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_8903: var32,
                            field_8906: var31.method_6737()
                        });
                    }
                }
                field_9630!.destroy();
                field_9630 = null;
            }
        }
    }
}

// 855 obf: h.eru.k
const field_9636 = ParticleManager.field_9036;
// 855 obf: h.eru.s
let field_9637 = 0;
// 855 obf: h.eru.m
const field_9638 = new Array<Particle>(field_9636);
// 855 obf: h.eru.n
const field_9639 = new IndexedList();
// 855 obf: h.eru.p
let field_9640 = 0;
// 855 obf: h.eru.e
field_9625 = 0;
// 855 obf: h.eru.q
const field_9641 = new Uint32Array(field_9636);
// 855 obf: h.eru.j
let field_9642 = 0;
