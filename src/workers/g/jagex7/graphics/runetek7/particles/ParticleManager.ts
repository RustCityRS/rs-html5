import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 854 obf: g.eru.e
let field_9631: number;

// 854 obf: g.eru.l
let field_9632: unknown;
// 854 obf: g.eru.i
let field_9633: unknown;
// 854 obf: g.eru.h
let field_9634: unknown;
// 854 obf: g.eru.g
let field_9635: unknown;
// 854 obf: g.eru.r
let field_9636: typeof ParticleRawLoader | null;

// 854 obf: g.eru.o
// 854 obf: g.eru
export class ParticleManager {
    // 854 obf: g.eru.d
    static #field_9637: number;

    // 854 obf: g.eru.c
    static #field_9638: ParticleEmitterTemplate[] | null = null;

    // 854 obf: g.eru.b
    static #field_9639: number;

    // 854 obf: g.eru.a
    static #field_9640: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 854 obf: g.eru._kze
    static method_6835(): number {
        return field_9631;
    }

    // 854 obf: g.eru._srl
    static readonly field_9042: number = 4096;

    // 854 obf: g.eru._dmj
    static method_6856(): number {
        return field_9648;
    }

    // 854 obf: g.eru._bg
    static init(arg0: {
        // 854 obf: g._bk
        js5ResourceProvider: unknown;
        // 854 obf: g._bej
        configParticleJs5: unknown;
        // 854 obf: g._bek
        field_9039: unknown;
        // 854 obf: g._bem
        field_9040: unknown;
        // 854 obf: g._maq
        field_9041: number;
        // 854 obf: g._mas
        emitterCount: number;
        // 854 obf: g._mau
        emitterTemplates: unknown;
        // 854 obf: g._maw
        effectorCount: number;
        // 854 obf: g._may
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9632 = arg0.js5ResourceProvider;
            field_9633 = arg0.configParticleJs5;
            field_9634 = arg0.field_9039;
            field_9635 = arg0.field_9040;
            field_9636 = ParticleRawLoader;
            (
                field_9636.init as ((
                    arg0: typeof field_9632,
                    arg1: typeof field_9633,
                    arg2: typeof field_9634,
                    arg3: typeof field_9635
                ) => void) &
                    typeof field_9636.init
            )(field_9632, field_9633, field_9634, field_9635);
        } else {
            field_9631 = arg0.field_9041;
            ParticleManager.#field_9637 = arg0.emitterCount;
            ParticleManager.#field_9638 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_9637; var1++) {
                if (ParticleManager.#field_9638![var1] !== undefined) {
                    ParticleManager.#field_9638![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_8524: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_8524: ParticleManager.#field_9638![var1] });
                }
            }
            ParticleManager.#field_9639 = arg0.effectorCount;
            ParticleManager.#field_9640 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_9639; var2++) {
                if (ParticleManager.#field_9640![var2] !== undefined) {
                    ParticleManager.#field_9640![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_8524: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_8524: ParticleManager.#field_9640![var2] });
                }
            }
        }
    }

    // 854 obf: g.eru._rv
    static serialize(): {
        field_9041: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_9637);
        const var2 = new Array<unknown>(ParticleManager.#field_9639);
        for (let var3 = 0; var3 < ParticleManager.#field_9637; var3++) {
            if (ParticleManager.#field_9638![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_9638![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_9639; var4++) {
            if (ParticleManager.#field_9640![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_9640![var4].serialize();
            }
        }
        return {
            field_9041: field_9631,
            emitterCount: ParticleManager.#field_9637,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_9639,
            effectorTemplates: var2
        };
    }

    // 854 obf: g.eru._srv
    static method_6857(): boolean {
        return ParticleManager.#field_9638 !== null && ParticleManager.#field_9640 !== null;
    }

    // 854 obf: g.eru._srx
    static method_6841(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_9638 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_9638[arg0];
    }

    // 854 obf: g.eru._srz
    static method_6858(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_9640 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_9640[arg0];
    }

    // 854 obf: g.eru._ssb
    static method_6859(arg0: unknown): void {
        field_9645.method_6855(arg0);
    }

    // 854 obf: g.eru._ssc
    static method_6860(arg0: unknown): void {
        field_9645.removeItem(arg0);
    }

    // 854 obf: g.eru._ssd
    static method_6861(arg0: number): Particle {
        return field_9644[arg0];
    }

    // 854 obf: g.eru._ssf
    static method_6862(): Particle | undefined {
        if (field_9648 > 0) {
            const var1 = field_9647[--field_9648];
            return field_9644[var1];
        } else {
            if (field_9643 === field_9642) {
                return undefined;
            }
            const var2 = field_9643++;
            const var3 = (field_9644[var2] = new Particle(var2));
            return var3;
        }
    }

    // 854 obf: g.eru._ssg
    static method_6863(arg0: {
        // 854 obf: g._bjx
        getID: () => number;
    }): void {
        field_9647[field_9648++] = arg0.getID();
    }

    // 854 obf: g.eru._bfc
    static mainLogic(): void {
        field_9646 = 0;
        field_9631 = 0;
        for (let var1 = field_9645.getFirst(); var1 !== undefined; var1 = field_9645.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_9646 += (var1 as typeof var1 & { method_6864: () => number }).method_6864();
            field_9631 += (var1 as typeof var1 & { method_6835: () => number }).method_6835();
        }
        if (ParticleManager.#field_9638 === null) {
            const var2 = field_9636!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_9637 = field_9636!.method_6836();
                field_9631 = field_9636!.method_6835();
                const var3 = field_9636!.method_6837();
                ParticleManager.#field_9638 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_9637);
                for (let var4 = 0; var4 < ParticleManager.#field_9637; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_6758();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_6759();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_6761();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_6765() * 50) / 64;
                        const var13 = (var5.method_6766() * 50) / 64;
                        const var14 = var5.method_6763();
                        const var15 = var5.method_6764();
                        const var16 = var5.method_6478() * 4;
                        const var17 = var5.method_6479() * 4;
                        let var18 = var5.method_6476();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_6754() * 4 * 50) / 1048576;
                        const var20 = (var5.method_6755() * 4 * 50) / 1048576;
                        let var21 = var5.method_6471();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_6757();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_6756() !== ParticleConstants.field_8731) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_6768() * 50;
                        const var24 = var5.method_6769() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_6472()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_6477()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_6762()) / 100;
                            var28 = (var15 * var5.method_6483()) / 100;
                        }
                        ParticleManager.#field_9638[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_8736: var5.method_6750(),
                            field_8737: var5.method_6751(),
                            field_8738: var5.method_6752(),
                            field_8739: var5.method_6753(),
                            field_8740: var12,
                            field_8741: var13,
                            field_8742: var5.method_6468(),
                            field_8743: var14,
                            field_8744: var15,
                            field_8745: var19,
                            field_8746: var20,
                            field_8747: var21,
                            field_8748: var25,
                            field_8749: var5.method_6756(),
                            field_8750: var22,
                            field_8751: var16,
                            field_8752: var17,
                            field_8753: var18,
                            field_8754: var26,
                            field_8755: var7,
                            field_8756: var9,
                            field_8757: var5.method_6760(),
                            field_8758: var11,
                            field_8759: var27,
                            field_8760: var28,
                            textureID: var5.getMaterial(),
                            field_8761: var5.method_6767(),
                            field_8762: var5.method_6773(),
                            field_8763: var5.method_6774(),
                            field_8764: var23,
                            field_8765: var24,
                            field_8766: var5.method_6770(),
                            field_8767: var5.method_6771(),
                            field_8768: var5.method_6772(),
                            field_8735: var5.method_6775()
                        });
                    }
                }
                ParticleManager.#field_9639 = field_9636!.method_6838();
                const var29 = field_9636!.method_6839();
                ParticleManager.#field_9640 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_9639);
                for (let var30 = 0; var30 < ParticleManager.#field_9639; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_6731();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_9640[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_8909: var32,
                            field_8912: var31.method_6732()
                        });
                    }
                }
                field_9636!.destroy();
                field_9636 = null;
            }
        }
    }
}

// 854 obf: g.eru.k
const field_9642 = ParticleManager.field_9042;
// 854 obf: g.eru.s
let field_9643 = 0;
// 854 obf: g.eru.m
const field_9644 = new Array<Particle>(field_9642);
// 854 obf: g.eru.n
const field_9645 = new IndexedList();
// 854 obf: g.eru.p
let field_9646 = 0;
// 854 obf: g.eru.e
field_9631 = 0;
// 854 obf: g.eru.q
const field_9647 = new Uint32Array(field_9642);
// 854 obf: g.eru.j
let field_9648 = 0;
