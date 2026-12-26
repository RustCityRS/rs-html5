import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 789 obf: e.dky.e
let field_8163: number;

// 789 obf: e.dky.l
let field_8164: unknown;
// 789 obf: e.dky.i
let field_8165: unknown;
// 789 obf: e.dky.h
let field_8166: unknown;
// 789 obf: e.dky.g
let field_8167: unknown;
// 789 obf: e.dky.r
let field_8168: typeof ParticleRawLoader | null;

// 789 obf: e.dky.o
// 789 obf: e.dky
export class ParticleManager {
    // 789 obf: e.dky.d
    static #field_8169: number;

    // 789 obf: e.dky.c
    static #field_8170: ParticleEmitterTemplate[] | null = null;

    // 789 obf: e.dky.b
    static #field_8171: number;

    // 789 obf: e.dky.a
    static #field_8172: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 789 obf: e.dky._kze
    static method_5825(): number {
        return field_8163;
    }

    // 789 obf: e.dky._srl
    static readonly field_7539: number = 4096;

    // 789 obf: e.dky._dmj
    static method_5831(): number {
        return field_8180;
    }

    // 789 obf: e.dky._bg
    static init(arg0: {
        // 789 obf: e._bk
        js5ResourceProvider: unknown;
        // 789 obf: e._bej
        configParticleJs5: unknown;
        // 789 obf: e._bek
        field_7536: unknown;
        // 789 obf: e._bem
        field_7537: unknown;
        // 789 obf: e._lqi
        field_7538: number;
        // 789 obf: e._lqk
        emitterCount: number;
        // 789 obf: e._lqm
        emitterTemplates: unknown;
        // 789 obf: e._lqo
        effectorCount: number;
        // 789 obf: e._lqp
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8164 = arg0.js5ResourceProvider;
            field_8165 = arg0.configParticleJs5;
            field_8166 = arg0.field_7536;
            field_8167 = arg0.field_7537;
            field_8168 = ParticleRawLoader;
            (
                field_8168.init as ((
                    arg0: typeof field_8164,
                    arg1: typeof field_8165,
                    arg2: typeof field_8166,
                    arg3: typeof field_8167
                ) => void) &
                    typeof field_8168.init
            )(field_8164, field_8165, field_8166, field_8167);
        } else {
            field_8163 = arg0.field_7538;
            ParticleManager.#field_8169 = arg0.emitterCount;
            ParticleManager.#field_8170 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_8169; var1++) {
                if (ParticleManager.#field_8170![var1] !== undefined) {
                    ParticleManager.#field_8170![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_8170![var1] });
                }
            }
            ParticleManager.#field_8171 = arg0.effectorCount;
            ParticleManager.#field_8172 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_8171; var2++) {
                if (ParticleManager.#field_8172![var2] !== undefined) {
                    ParticleManager.#field_8172![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_8172![var2] });
                }
            }
        }
    }

    // 789 obf: e.dky._rv
    static serialize(): {
        field_7538: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_8169);
        const var2 = new Array<unknown>(ParticleManager.#field_8171);
        for (let var3 = 0; var3 < ParticleManager.#field_8169; var3++) {
            if (ParticleManager.#field_8170![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_8170![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_8171; var4++) {
            if (ParticleManager.#field_8172![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_8172![var4].serialize();
            }
        }
        return {
            field_7538: field_8163,
            emitterCount: ParticleManager.#field_8169,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_8171,
            effectorTemplates: var2
        };
    }

    // 789 obf: e.dky._srv
    static method_5832(): boolean {
        return ParticleManager.#field_8170 !== null && ParticleManager.#field_8172 !== null;
    }

    // 789 obf: e.dky._srx
    static method_5814(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_8170 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_8170[arg0];
    }

    // 789 obf: e.dky._srz
    static method_5833(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_8172 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_8172[arg0];
    }

    // 789 obf: e.dky._ssb
    static method_5834(arg0: unknown): void {
        field_8177.method_5824(arg0);
    }

    // 789 obf: e.dky._ssc
    static method_5835(arg0: unknown): void {
        field_8177.removeItem(arg0);
    }

    // 789 obf: e.dky._ssd
    static method_5836(arg0: number): Particle {
        return field_8176[arg0];
    }

    // 789 obf: e.dky._ssf
    static method_5837(): Particle | undefined {
        if (field_8180 > 0) {
            const var1 = field_8179[--field_8180];
            return field_8176[var1];
        } else {
            if (field_8175 === field_8174) {
                return undefined;
            }
            const var2 = field_8175++;
            const var3 = (field_8176[var2] = new Particle(var2));
            return var3;
        }
    }

    // 789 obf: e.dky._ssg
    static method_5838(arg0: {
        // 789 obf: e._bjx
        getID: () => number;
    }): void {
        field_8179[field_8180++] = arg0.getID();
    }

    // 789 obf: e.dky._bfc
    static mainLogic(): void {
        field_8178 = 0;
        field_8163 = 0;
        for (let var1 = field_8177.getFirst(); var1 !== undefined; var1 = field_8177.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_8178 += (var1 as typeof var1 & { method_5839: () => number }).method_5839();
            field_8163 += (var1 as typeof var1 & { method_5825: () => number }).method_5825();
        }
        if (ParticleManager.#field_8170 === null) {
            const var2 = field_8168!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_8169 = field_8168!.method_5826();
                field_8163 = field_8168!.method_5825();
                const var3 = field_8168!.method_5827();
                ParticleManager.#field_8170 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_8169);
                for (let var4 = 0; var4 < ParticleManager.#field_8169; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5715();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5716();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5718();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5722() * 50) / 64;
                        const var13 = (var5.method_5723() * 50) / 64;
                        const var14 = var5.method_5720();
                        const var15 = var5.method_5721();
                        const var16 = var5.method_5408() * 4;
                        const var17 = var5.method_5409() * 4;
                        let var18 = var5.method_5406();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5711() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5712() * 4 * 50) / 1048576;
                        let var21 = var5.method_5401();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5714();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5713() !== ParticleConstants.field_7226) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5725() * 50;
                        const var24 = var5.method_5726() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5402()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5407()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5719()) / 100;
                            var28 = (var15 * var5.method_5413()) / 100;
                        }
                        ParticleManager.#field_8170[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7231: var5.method_5707(),
                            field_7232: var5.method_5708(),
                            field_7233: var5.method_5709(),
                            field_7234: var5.method_5710(),
                            field_7235: var12,
                            field_7236: var13,
                            field_7237: var5.method_5398(),
                            field_7238: var14,
                            field_7239: var15,
                            field_7240: var19,
                            field_7241: var20,
                            field_7242: var21,
                            field_7243: var25,
                            field_7244: var5.method_5713(),
                            field_7245: var22,
                            field_7246: var16,
                            field_7247: var17,
                            field_7248: var18,
                            field_7249: var26,
                            field_7250: var7,
                            field_7251: var9,
                            field_7252: var5.method_5717(),
                            field_7253: var11,
                            field_7254: var27,
                            field_7255: var28,
                            textureID: var5.getMaterial(),
                            field_7256: var5.method_5724(),
                            field_7257: var5.method_5730(),
                            field_7258: var5.method_5731(),
                            field_7259: var23,
                            field_7260: var24,
                            field_7261: var5.method_5727(),
                            field_7262: var5.method_5728(),
                            field_7263: var5.method_5729(),
                            field_7230: var5.method_5732()
                        });
                    }
                }
                ParticleManager.#field_8171 = field_8168!.method_5828();
                const var29 = field_8168!.method_5829();
                ParticleManager.#field_8172 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_8171);
                for (let var30 = 0; var30 < ParticleManager.#field_8171; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5785();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_8172[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7494: var32,
                            field_7497: var31.method_5786()
                        });
                    }
                }
                field_8168!.destroy();
                field_8168 = null;
            }
        }
    }
}

// 789 obf: e.dky.k
const field_8174 = ParticleManager.field_7539;
// 789 obf: e.dky.s
let field_8175 = 0;
// 789 obf: e.dky.m
const field_8176 = new Array<Particle>(field_8174);
// 789 obf: e.dky.n
const field_8177 = new IndexedList();
// 789 obf: e.dky.p
let field_8178 = 0;
// 789 obf: e.dky.e
field_8163 = 0;
// 789 obf: e.dky.q
const field_8179 = new Uint32Array(field_8174);
// 789 obf: e.dky.j
let field_8180 = 0;
