import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 789 obf: f.eru.e
let field_9423: number;

// 789 obf: f.eru.l
let field_9424: unknown;
// 789 obf: f.eru.i
let field_9425: unknown;
// 789 obf: f.eru.h
let field_9426: unknown;
// 789 obf: f.eru.g
let field_9427: unknown;
// 789 obf: f.eru.r
let field_9428: typeof ParticleRawLoader | null;

// 789 obf: f.eru.o
// 789 obf: f.eru
export class ParticleManager {
    // 789 obf: f.eru.d
    static #field_9429: number;

    // 789 obf: f.eru.c
    static #field_9430: ParticleEmitterTemplate[] | null = null;

    // 789 obf: f.eru.b
    static #field_9431: number;

    // 789 obf: f.eru.a
    static #field_9432: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 789 obf: f.eru._kze
    static method_6696(): number {
        return field_9423;
    }

    // 789 obf: f.eru._srl
    static readonly field_8834: number = 4096;

    // 789 obf: f.eru._dmj
    static method_6717(): number {
        return field_9440;
    }

    // 789 obf: f.eru._bg
    static init(arg0: {
        // 789 obf: f._bk
        js5ResourceProvider: unknown;
        // 789 obf: f._bej
        configParticleJs5: unknown;
        // 789 obf: f._bek
        field_8831: unknown;
        // 789 obf: f._bem
        field_8832: unknown;
        // 789 obf: f._lqi
        field_8833: number;
        // 789 obf: f._lqk
        emitterCount: number;
        // 789 obf: f._lqm
        emitterTemplates: unknown;
        // 789 obf: f._lqo
        effectorCount: number;
        // 789 obf: f._lqp
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9424 = arg0.js5ResourceProvider;
            field_9425 = arg0.configParticleJs5;
            field_9426 = arg0.field_8831;
            field_9427 = arg0.field_8832;
            field_9428 = ParticleRawLoader;
            (
                field_9428.init as ((
                    arg0: typeof field_9424,
                    arg1: typeof field_9425,
                    arg2: typeof field_9426,
                    arg3: typeof field_9427
                ) => void) &
                    typeof field_9428.init
            )(field_9424, field_9425, field_9426, field_9427);
        } else {
            field_9423 = arg0.field_8833;
            ParticleManager.#field_9429 = arg0.emitterCount;
            ParticleManager.#field_9430 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_9429; var1++) {
                if (ParticleManager.#field_9430![var1] !== undefined) {
                    ParticleManager.#field_9430![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_8317: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_8317: ParticleManager.#field_9430![var1] });
                }
            }
            ParticleManager.#field_9431 = arg0.effectorCount;
            ParticleManager.#field_9432 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_9431; var2++) {
                if (ParticleManager.#field_9432![var2] !== undefined) {
                    ParticleManager.#field_9432![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_8317: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_8317: ParticleManager.#field_9432![var2] });
                }
            }
        }
    }

    // 789 obf: f.eru._rv
    static serialize(): {
        field_8833: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_9429);
        const var2 = new Array<unknown>(ParticleManager.#field_9431);
        for (let var3 = 0; var3 < ParticleManager.#field_9429; var3++) {
            if (ParticleManager.#field_9430![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_9430![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_9431; var4++) {
            if (ParticleManager.#field_9432![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_9432![var4].serialize();
            }
        }
        return {
            field_8833: field_9423,
            emitterCount: ParticleManager.#field_9429,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_9431,
            effectorTemplates: var2
        };
    }

    // 789 obf: f.eru._srv
    static method_6718(): boolean {
        return ParticleManager.#field_9430 !== null && ParticleManager.#field_9432 !== null;
    }

    // 789 obf: f.eru._srx
    static method_6702(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_9430 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_9430[arg0];
    }

    // 789 obf: f.eru._srz
    static method_6719(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_9432 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_9432[arg0];
    }

    // 789 obf: f.eru._ssb
    static method_6720(arg0: unknown): void {
        field_9437.method_6716(arg0);
    }

    // 789 obf: f.eru._ssc
    static method_6721(arg0: unknown): void {
        field_9437.removeItem(arg0);
    }

    // 789 obf: f.eru._ssd
    static method_6722(arg0: number): Particle {
        return field_9436[arg0];
    }

    // 789 obf: f.eru._ssf
    static method_6723(): Particle | undefined {
        if (field_9440 > 0) {
            const var1 = field_9439[--field_9440];
            return field_9436[var1];
        } else {
            if (field_9435 === field_9434) {
                return undefined;
            }
            const var2 = field_9435++;
            const var3 = (field_9436[var2] = new Particle(var2));
            return var3;
        }
    }

    // 789 obf: f.eru._ssg
    static method_6724(arg0: {
        // 789 obf: f._bjx
        getID: () => number;
    }): void {
        field_9439[field_9440++] = arg0.getID();
    }

    // 789 obf: f.eru._bfc
    static mainLogic(): void {
        field_9438 = 0;
        field_9423 = 0;
        for (let var1 = field_9437.getFirst(); var1 !== undefined; var1 = field_9437.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_9438 += (var1 as typeof var1 & { method_6725: () => number }).method_6725();
            field_9423 += (var1 as typeof var1 & { method_6696: () => number }).method_6696();
        }
        if (ParticleManager.#field_9430 === null) {
            const var2 = field_9428!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_9429 = field_9428!.method_6697();
                field_9423 = field_9428!.method_6696();
                const var3 = field_9428!.method_6698();
                ParticleManager.#field_9430 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_9429);
                for (let var4 = 0; var4 < ParticleManager.#field_9429; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_6619();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_6620();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_6622();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_6626() * 50) / 64;
                        const var13 = (var5.method_6627() * 50) / 64;
                        const var14 = var5.method_6624();
                        const var15 = var5.method_6625();
                        const var16 = var5.method_6339() * 4;
                        const var17 = var5.method_6340() * 4;
                        let var18 = var5.method_6337();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_6615() * 4 * 50) / 1048576;
                        const var20 = (var5.method_6616() * 4 * 50) / 1048576;
                        let var21 = var5.method_6332();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_6618();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_6617() !== ParticleConstants.field_8525) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_6629() * 50;
                        const var24 = var5.method_6630() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_6333()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_6338()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_6623()) / 100;
                            var28 = (var15 * var5.method_6344()) / 100;
                        }
                        ParticleManager.#field_9430[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_8530: var5.method_6611(),
                            field_8531: var5.method_6612(),
                            field_8532: var5.method_6613(),
                            field_8533: var5.method_6614(),
                            field_8534: var12,
                            field_8535: var13,
                            field_8536: var5.method_6329(),
                            field_8537: var14,
                            field_8538: var15,
                            field_8539: var19,
                            field_8540: var20,
                            field_8541: var21,
                            field_8542: var25,
                            field_8543: var5.method_6617(),
                            field_8544: var22,
                            field_8545: var16,
                            field_8546: var17,
                            field_8547: var18,
                            field_8548: var26,
                            field_8549: var7,
                            field_8550: var9,
                            field_8551: var5.method_6621(),
                            field_8552: var11,
                            field_8553: var27,
                            field_8554: var28,
                            textureID: var5.getMaterial(),
                            field_8555: var5.method_6628(),
                            field_8556: var5.method_6634(),
                            field_8557: var5.method_6635(),
                            field_8558: var23,
                            field_8559: var24,
                            field_8560: var5.method_6631(),
                            field_8561: var5.method_6632(),
                            field_8562: var5.method_6633(),
                            field_8529: var5.method_6636()
                        });
                    }
                }
                ParticleManager.#field_9431 = field_9428!.method_6699();
                const var29 = field_9428!.method_6700();
                ParticleManager.#field_9432 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_9431);
                for (let var30 = 0; var30 < ParticleManager.#field_9431; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_6592();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_9432[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_8701: var32,
                            field_8704: var31.method_6593()
                        });
                    }
                }
                field_9428!.destroy();
                field_9428 = null;
            }
        }
    }
}

// 789 obf: f.eru.k
const field_9434 = ParticleManager.field_8834;
// 789 obf: f.eru.s
let field_9435 = 0;
// 789 obf: f.eru.m
const field_9436 = new Array<Particle>(field_9434);
// 789 obf: f.eru.n
const field_9437 = new IndexedList();
// 789 obf: f.eru.p
let field_9438 = 0;
// 789 obf: f.eru.e
field_9423 = 0;
// 789 obf: f.eru.q
const field_9439 = new Uint32Array(field_9434);
// 789 obf: f.eru.j
let field_9440 = 0;
