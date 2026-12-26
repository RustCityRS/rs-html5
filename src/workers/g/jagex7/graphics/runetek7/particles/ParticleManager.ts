import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 783 obf: g.eru.e
let field_9312: number;

// 783 obf: g.eru.l
let field_9313: unknown;
// 783 obf: g.eru.i
let field_9314: unknown;
// 783 obf: g.eru.h
let field_9315: unknown;
// 783 obf: g.eru.g
let field_9316: unknown;
// 783 obf: g.eru.r
let field_9317: typeof ParticleRawLoader | null;

// 783 obf: g.eru.o
// 783 obf: g.eru
export class ParticleManager {
    // 783 obf: g.eru.d
    static #field_9318: number;

    // 783 obf: g.eru.c
    static #field_9319: ParticleEmitterTemplate[] | null = null;

    // 783 obf: g.eru.b
    static #field_9320: number;

    // 783 obf: g.eru.a
    static #field_9321: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 783 obf: g.eru._kze
    static method_6612(): number {
        return field_9312;
    }

    // 783 obf: g.eru._srl
    static readonly field_8728: number = 4096;

    // 783 obf: g.eru._dmj
    static method_6633(): number {
        return field_9329;
    }

    // 783 obf: g.eru._bg
    static init(arg0: {
        // 783 obf: g._bk
        js5ResourceProvider: unknown;
        // 783 obf: g._bej
        configParticleJs5: unknown;
        // 783 obf: g._bek
        field_8725: unknown;
        // 783 obf: g._bem
        field_8726: unknown;
        // 783 obf: g._lln
        field_8727: number;
        // 783 obf: g._llp
        emitterCount: number;
        // 783 obf: g._llq
        emitterTemplates: unknown;
        // 783 obf: g._llr
        effectorCount: number;
        // 783 obf: g._lls
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9313 = arg0.js5ResourceProvider;
            field_9314 = arg0.configParticleJs5;
            field_9315 = arg0.field_8725;
            field_9316 = arg0.field_8726;
            field_9317 = ParticleRawLoader;
            (
                field_9317.init as ((
                    arg0: typeof field_9313,
                    arg1: typeof field_9314,
                    arg2: typeof field_9315,
                    arg3: typeof field_9316
                ) => void) &
                    typeof field_9317.init
            )(field_9313, field_9314, field_9315, field_9316);
        } else {
            field_9312 = arg0.field_8727;
            ParticleManager.#field_9318 = arg0.emitterCount;
            ParticleManager.#field_9319 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_9318; var1++) {
                if (ParticleManager.#field_9319![var1] !== undefined) {
                    ParticleManager.#field_9319![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_8208: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_8208: ParticleManager.#field_9319![var1] });
                }
            }
            ParticleManager.#field_9320 = arg0.effectorCount;
            ParticleManager.#field_9321 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_9320; var2++) {
                if (ParticleManager.#field_9321![var2] !== undefined) {
                    ParticleManager.#field_9321![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_8208: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_8208: ParticleManager.#field_9321![var2] });
                }
            }
        }
    }

    // 783 obf: g.eru._rv
    static serialize(): {
        field_8727: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_9318);
        const var2 = new Array<unknown>(ParticleManager.#field_9320);
        for (let var3 = 0; var3 < ParticleManager.#field_9318; var3++) {
            if (ParticleManager.#field_9319![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_9319![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_9320; var4++) {
            if (ParticleManager.#field_9321![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_9321![var4].serialize();
            }
        }
        return {
            field_8727: field_9312,
            emitterCount: ParticleManager.#field_9318,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_9320,
            effectorTemplates: var2
        };
    }

    // 783 obf: g.eru._srv
    static method_6634(): boolean {
        return ParticleManager.#field_9319 !== null && ParticleManager.#field_9321 !== null;
    }

    // 783 obf: g.eru._srx
    static method_6618(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_9319 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_9319[arg0];
    }

    // 783 obf: g.eru._srz
    static method_6635(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_9321 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_9321[arg0];
    }

    // 783 obf: g.eru._ssb
    static method_6636(arg0: unknown): void {
        field_9326.method_6632(arg0);
    }

    // 783 obf: g.eru._ssc
    static method_6637(arg0: unknown): void {
        field_9326.removeItem(arg0);
    }

    // 783 obf: g.eru._ssd
    static method_6638(arg0: number): Particle {
        return field_9325[arg0];
    }

    // 783 obf: g.eru._ssf
    static method_6639(): Particle | undefined {
        if (field_9329 > 0) {
            const var1 = field_9328[--field_9329];
            return field_9325[var1];
        } else {
            if (field_9324 === field_9323) {
                return undefined;
            }
            const var2 = field_9324++;
            const var3 = (field_9325[var2] = new Particle(var2));
            return var3;
        }
    }

    // 783 obf: g.eru._ssg
    static method_6640(arg0: {
        // 783 obf: g._bjx
        getID: () => number;
    }): void {
        field_9328[field_9329++] = arg0.getID();
    }

    // 783 obf: g.eru._bfc
    static mainLogic(): void {
        field_9327 = 0;
        field_9312 = 0;
        for (let var1 = field_9326.getFirst(); var1 !== undefined; var1 = field_9326.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_9327 += (var1 as typeof var1 & { method_6641: () => number }).method_6641();
            field_9312 += (var1 as typeof var1 & { method_6612: () => number }).method_6612();
        }
        if (ParticleManager.#field_9319 === null) {
            const var2 = field_9317!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_9318 = field_9317!.method_6613();
                field_9312 = field_9317!.method_6612();
                const var3 = field_9317!.method_6614();
                ParticleManager.#field_9319 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_9318);
                for (let var4 = 0; var4 < ParticleManager.#field_9318; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_6535();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_6536();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_6538();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_6542() * 50) / 64;
                        const var13 = (var5.method_6543() * 50) / 64;
                        const var14 = var5.method_6540();
                        const var15 = var5.method_6541();
                        const var16 = var5.method_6255() * 4;
                        const var17 = var5.method_6256() * 4;
                        let var18 = var5.method_6253();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_6531() * 4 * 50) / 1048576;
                        const var20 = (var5.method_6532() * 4 * 50) / 1048576;
                        let var21 = var5.method_6248();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_6534();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_6533() !== ParticleConstants.field_8417) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_6545() * 50;
                        const var24 = var5.method_6546() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_6249()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_6254()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_6539()) / 100;
                            var28 = (var15 * var5.method_6260()) / 100;
                        }
                        ParticleManager.#field_9319[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_8422: var5.method_6527(),
                            field_8423: var5.method_6528(),
                            field_8424: var5.method_6529(),
                            field_8425: var5.method_6530(),
                            field_8426: var12,
                            field_8427: var13,
                            field_8428: var5.method_6245(),
                            field_8429: var14,
                            field_8430: var15,
                            field_8431: var19,
                            field_8432: var20,
                            field_8433: var21,
                            field_8434: var25,
                            field_8435: var5.method_6533(),
                            field_8436: var22,
                            field_8437: var16,
                            field_8438: var17,
                            field_8439: var18,
                            field_8440: var26,
                            field_8441: var7,
                            field_8442: var9,
                            field_8443: var5.method_6537(),
                            field_8444: var11,
                            field_8445: var27,
                            field_8446: var28,
                            textureID: var5.getMaterial(),
                            field_8447: var5.method_6544(),
                            field_8448: var5.method_6550(),
                            field_8449: var5.method_6551(),
                            field_8450: var23,
                            field_8451: var24,
                            field_8452: var5.method_6547(),
                            field_8453: var5.method_6548(),
                            field_8454: var5.method_6549(),
                            field_8421: var5.method_6552()
                        });
                    }
                }
                ParticleManager.#field_9320 = field_9317!.method_6615();
                const var29 = field_9317!.method_6616();
                ParticleManager.#field_9321 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_9320);
                for (let var30 = 0; var30 < ParticleManager.#field_9320; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_6508();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_9321[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_8595: var32,
                            field_8598: var31.method_6509()
                        });
                    }
                }
                field_9317!.destroy();
                field_9317 = null;
            }
        }
    }
}

// 783 obf: g.eru.k
const field_9323 = ParticleManager.field_8728;
// 783 obf: g.eru.s
let field_9324 = 0;
// 783 obf: g.eru.m
const field_9325 = new Array<Particle>(field_9323);
// 783 obf: g.eru.n
const field_9326 = new IndexedList();
// 783 obf: g.eru.p
let field_9327 = 0;
// 783 obf: g.eru.e
field_9312 = 0;
// 783 obf: g.eru.q
const field_9328 = new Uint32Array(field_9323);
// 783 obf: g.eru.j
let field_9329 = 0;
