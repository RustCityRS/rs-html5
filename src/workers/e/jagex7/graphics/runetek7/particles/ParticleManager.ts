import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 822 obf: e.dky.e
let field_8390: number;

// 822 obf: e.dky.l
let field_8391: unknown;
// 822 obf: e.dky.i
let field_8392: unknown;
// 822 obf: e.dky.h
let field_8393: unknown;
// 822 obf: e.dky.g
let field_8394: unknown;
// 822 obf: e.dky.r
let field_8395: typeof ParticleRawLoader | null;

// 822 obf: e.dky.o
// 822 obf: e.dky
export class ParticleManager {
    // 822 obf: e.dky.d
    static #field_8396: number;

    // 822 obf: e.dky.c
    static #field_8397: ParticleEmitterTemplate[] | null = null;

    // 822 obf: e.dky.b
    static #field_8398: number;

    // 822 obf: e.dky.a
    static #field_8399: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 822 obf: e.dky._kze
    static method_5979(): number {
        return field_8390;
    }

    // 822 obf: e.dky._srl
    static readonly field_7763: number = 4096;

    // 822 obf: e.dky._dmj
    static method_5985(): number {
        return field_8407;
    }

    // 822 obf: e.dky._bg
    static init(arg0: {
        // 822 obf: e._bk
        js5ResourceProvider: unknown;
        // 822 obf: e._bej
        configParticleJs5: unknown;
        // 822 obf: e._bek
        field_7760: unknown;
        // 822 obf: e._bem
        field_7761: unknown;
        // 822 obf: e._lvo
        field_7762: number;
        // 822 obf: e._lvp
        emitterCount: number;
        // 822 obf: e._lvq
        emitterTemplates: unknown;
        // 822 obf: e._lvs
        effectorCount: number;
        // 822 obf: e._lvt
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8391 = arg0.js5ResourceProvider;
            field_8392 = arg0.configParticleJs5;
            field_8393 = arg0.field_7760;
            field_8394 = arg0.field_7761;
            field_8395 = ParticleRawLoader;
            (
                field_8395.init as ((
                    arg0: typeof field_8391,
                    arg1: typeof field_8392,
                    arg2: typeof field_8393,
                    arg3: typeof field_8394
                ) => void) &
                    typeof field_8395.init
            )(field_8391, field_8392, field_8393, field_8394);
        } else {
            field_8390 = arg0.field_7762;
            ParticleManager.#field_8396 = arg0.emitterCount;
            ParticleManager.#field_8397 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_8396; var1++) {
                if (ParticleManager.#field_8397![var1] !== undefined) {
                    ParticleManager.#field_8397![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_8397![var1] });
                }
            }
            ParticleManager.#field_8398 = arg0.effectorCount;
            ParticleManager.#field_8399 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_8398; var2++) {
                if (ParticleManager.#field_8399![var2] !== undefined) {
                    ParticleManager.#field_8399![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_8399![var2] });
                }
            }
        }
    }

    // 822 obf: e.dky._rv
    static serialize(): {
        field_7762: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_8396);
        const var2 = new Array<unknown>(ParticleManager.#field_8398);
        for (let var3 = 0; var3 < ParticleManager.#field_8396; var3++) {
            if (ParticleManager.#field_8397![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_8397![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_8398; var4++) {
            if (ParticleManager.#field_8399![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_8399![var4].serialize();
            }
        }
        return {
            field_7762: field_8390,
            emitterCount: ParticleManager.#field_8396,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_8398,
            effectorTemplates: var2
        };
    }

    // 822 obf: e.dky._srv
    static method_5986(): boolean {
        return ParticleManager.#field_8397 !== null && ParticleManager.#field_8399 !== null;
    }

    // 822 obf: e.dky._srx
    static method_5968(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_8397 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_8397[arg0];
    }

    // 822 obf: e.dky._srz
    static method_5987(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_8399 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_8399[arg0];
    }

    // 822 obf: e.dky._ssb
    static method_5988(arg0: unknown): void {
        field_8404.method_5978(arg0);
    }

    // 822 obf: e.dky._ssc
    static method_5989(arg0: unknown): void {
        field_8404.removeItem(arg0);
    }

    // 822 obf: e.dky._ssd
    static method_5990(arg0: number): Particle {
        return field_8403[arg0];
    }

    // 822 obf: e.dky._ssf
    static method_5991(): Particle | undefined {
        if (field_8407 > 0) {
            const var1 = field_8406[--field_8407];
            return field_8403[var1];
        } else {
            if (field_8402 === field_8401) {
                return undefined;
            }
            const var2 = field_8402++;
            const var3 = (field_8403[var2] = new Particle(var2));
            return var3;
        }
    }

    // 822 obf: e.dky._ssg
    static method_5992(arg0: {
        // 822 obf: e._bjx
        getID: () => number;
    }): void {
        field_8406[field_8407++] = arg0.getID();
    }

    // 822 obf: e.dky._bfc
    static mainLogic(): void {
        field_8405 = 0;
        field_8390 = 0;
        for (let var1 = field_8404.getFirst(); var1 !== undefined; var1 = field_8404.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_8405 += (var1 as typeof var1 & { method_5993: () => number }).method_5993();
            field_8390 += (var1 as typeof var1 & { method_5979: () => number }).method_5979();
        }
        if (ParticleManager.#field_8397 === null) {
            const var2 = field_8395!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_8396 = field_8395!.method_5980();
                field_8390 = field_8395!.method_5979();
                const var3 = field_8395!.method_5981();
                ParticleManager.#field_8397 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_8396);
                for (let var4 = 0; var4 < ParticleManager.#field_8396; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5866();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5867();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5869();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5873() * 50) / 64;
                        const var13 = (var5.method_5874() * 50) / 64;
                        const var14 = var5.method_5871();
                        const var15 = var5.method_5872();
                        const var16 = var5.method_5560() * 4;
                        const var17 = var5.method_5561() * 4;
                        let var18 = var5.method_5558();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5862() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5863() * 4 * 50) / 1048576;
                        let var21 = var5.method_5553();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5865();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5864() !== ParticleConstants.field_7446) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5876() * 50;
                        const var24 = var5.method_5877() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5554()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5559()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5870()) / 100;
                            var28 = (var15 * var5.method_5565()) / 100;
                        }
                        ParticleManager.#field_8397[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7451: var5.method_5858(),
                            field_7452: var5.method_5859(),
                            field_7453: var5.method_5860(),
                            field_7454: var5.method_5861(),
                            field_7455: var12,
                            field_7456: var13,
                            field_7457: var5.method_5551(),
                            field_7458: var14,
                            field_7459: var15,
                            field_7460: var19,
                            field_7461: var20,
                            field_7462: var21,
                            field_7463: var25,
                            field_7464: var5.method_5864(),
                            field_7465: var22,
                            field_7466: var16,
                            field_7467: var17,
                            field_7468: var18,
                            field_7469: var26,
                            field_7470: var7,
                            field_7471: var9,
                            field_7472: var5.method_5868(),
                            field_7473: var11,
                            field_7474: var27,
                            field_7475: var28,
                            textureID: var5.getMaterial(),
                            field_7476: var5.method_5875(),
                            field_7477: var5.method_5881(),
                            field_7478: var5.method_5882(),
                            _internal_lbu: var23,
                            field_7479: var24,
                            field_7480: var5.method_5878(),
                            field_7481: var5.method_5879(),
                            field_7482: var5.method_5880(),
                            field_7450: var5.method_5883()
                        });
                    }
                }
                ParticleManager.#field_8398 = field_8395!.method_5982();
                const var29 = field_8395!.method_5983();
                ParticleManager.#field_8399 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_8398);
                for (let var30 = 0; var30 < ParticleManager.#field_8398; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5936();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_8399[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7718: var32,
                            field_7721: var31.method_5937()
                        });
                    }
                }
                field_8395!.destroy();
                field_8395 = null;
            }
        }
    }
}

// 822 obf: e.dky.k
const field_8401 = ParticleManager.field_7763;
// 822 obf: e.dky.s
let field_8402 = 0;
// 822 obf: e.dky.m
const field_8403 = new Array<Particle>(field_8401);
// 822 obf: e.dky.n
const field_8404 = new IndexedList();
// 822 obf: e.dky.p
let field_8405 = 0;
// 822 obf: e.dky.e
field_8390 = 0;
// 822 obf: e.dky.q
const field_8406 = new Uint32Array(field_8401);
// 822 obf: e.dky.j
let field_8407 = 0;
