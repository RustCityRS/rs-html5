import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 780 obf: e.dky.e
let field_8026: number;

// 780 obf: e.dky.l
let field_8027: unknown;
// 780 obf: e.dky.i
let field_8028: unknown;
// 780 obf: e.dky.h
let field_8029: unknown;
// 780 obf: e.dky.g
let field_8030: unknown;
// 780 obf: e.dky.r
let field_8031: typeof ParticleRawLoader | null;

// 780 obf: e.dky.o
// 780 obf: e.dky
export class ParticleManager {
    // 780 obf: e.dky.d
    static #field_8032: number;

    // 780 obf: e.dky.c
    static #field_8033: ParticleEmitterTemplate[] | null = null;

    // 780 obf: e.dky.b
    static #field_8034: number;

    // 780 obf: e.dky.a
    static #field_8035: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 780 obf: e.dky._kze
    static method_5715(): number {
        return field_8026;
    }

    // 780 obf: e.dky._srl
    static readonly field_7401: number = 4096;

    // 780 obf: e.dky._dmj
    static method_5721(): number {
        return field_8043;
    }

    // 780 obf: e.dky._bg
    static init(arg0: {
        // 780 obf: e._bk
        js5ResourceProvider: unknown;
        // 780 obf: e._bej
        configParticleJs5: unknown;
        // 780 obf: e._bek
        field_7398: unknown;
        // 780 obf: e._bem
        field_7399: unknown;
        // 780 obf: e._llo
        field_7400: number;
        // 780 obf: e._llq
        emitterCount: number;
        // 780 obf: e._llr
        emitterTemplates: unknown;
        // 780 obf: e._llt
        effectorCount: number;
        // 780 obf: e._llu
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8027 = arg0.js5ResourceProvider;
            field_8028 = arg0.configParticleJs5;
            field_8029 = arg0.field_7398;
            field_8030 = arg0.field_7399;
            field_8031 = ParticleRawLoader;
            (
                field_8031.init as ((
                    arg0: typeof field_8027,
                    arg1: typeof field_8028,
                    arg2: typeof field_8029,
                    arg3: typeof field_8030
                ) => void) &
                    typeof field_8031.init
            )(field_8027, field_8028, field_8029, field_8030);
        } else {
            field_8026 = arg0.field_7400;
            ParticleManager.#field_8032 = arg0.emitterCount;
            ParticleManager.#field_8033 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_8032; var1++) {
                if (ParticleManager.#field_8033![var1] !== undefined) {
                    ParticleManager.#field_8033![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_8033![var1] });
                }
            }
            ParticleManager.#field_8034 = arg0.effectorCount;
            ParticleManager.#field_8035 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_8034; var2++) {
                if (ParticleManager.#field_8035![var2] !== undefined) {
                    ParticleManager.#field_8035![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_8035![var2] });
                }
            }
        }
    }

    // 780 obf: e.dky._rv
    static serialize(): {
        field_7400: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_8032);
        const var2 = new Array<unknown>(ParticleManager.#field_8034);
        for (let var3 = 0; var3 < ParticleManager.#field_8032; var3++) {
            if (ParticleManager.#field_8033![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_8033![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_8034; var4++) {
            if (ParticleManager.#field_8035![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_8035![var4].serialize();
            }
        }
        return {
            field_7400: field_8026,
            emitterCount: ParticleManager.#field_8032,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_8034,
            effectorTemplates: var2
        };
    }

    // 780 obf: e.dky._srv
    static method_5722(): boolean {
        return ParticleManager.#field_8033 !== null && ParticleManager.#field_8035 !== null;
    }

    // 780 obf: e.dky._srx
    static method_5704(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_8033 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_8033[arg0];
    }

    // 780 obf: e.dky._srz
    static method_5723(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_8035 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_8035[arg0];
    }

    // 780 obf: e.dky._ssb
    static method_5724(arg0: unknown): void {
        field_8040.method_5714(arg0);
    }

    // 780 obf: e.dky._ssc
    static method_5725(arg0: unknown): void {
        field_8040.removeItem(arg0);
    }

    // 780 obf: e.dky._ssd
    static method_5726(arg0: number): Particle {
        return field_8039[arg0];
    }

    // 780 obf: e.dky._ssf
    static method_5727(): Particle | undefined {
        if (field_8043 > 0) {
            const var1 = field_8042[--field_8043];
            return field_8039[var1];
        } else {
            if (field_8038 === field_8037) {
                return undefined;
            }
            const var2 = field_8038++;
            const var3 = (field_8039[var2] = new Particle(var2));
            return var3;
        }
    }

    // 780 obf: e.dky._ssg
    static method_5728(arg0: {
        // 780 obf: e._bjx
        getID: () => number;
    }): void {
        field_8042[field_8043++] = arg0.getID();
    }

    // 780 obf: e.dky._bfc
    static mainLogic(): void {
        field_8041 = 0;
        field_8026 = 0;
        for (let var1 = field_8040.getFirst(); var1 !== undefined; var1 = field_8040.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_8041 += (var1 as typeof var1 & { method_5729: () => number }).method_5729();
            field_8026 += (var1 as typeof var1 & { method_5715: () => number }).method_5715();
        }
        if (ParticleManager.#field_8033 === null) {
            const var2 = field_8031!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_8032 = field_8031!.method_5716();
                field_8026 = field_8031!.method_5715();
                const var3 = field_8031!.method_5717();
                ParticleManager.#field_8033 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_8032);
                for (let var4 = 0; var4 < ParticleManager.#field_8032; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5603();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5604();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5606();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5610() * 50) / 64;
                        const var13 = (var5.method_5611() * 50) / 64;
                        const var14 = var5.method_5608();
                        const var15 = var5.method_5609();
                        const var16 = var5.method_5296() * 4;
                        const var17 = var5.method_5297() * 4;
                        let var18 = var5.method_5294();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5599() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5600() * 4 * 50) / 1048576;
                        let var21 = var5.method_5289();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5602();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5601() !== ParticleConstants.field_7082) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5613() * 50;
                        const var24 = var5.method_5614() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5290()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5295()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5607()) / 100;
                            var28 = (var15 * var5.method_5301()) / 100;
                        }
                        ParticleManager.#field_8033[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7087: var5.method_5595(),
                            field_7088: var5.method_5596(),
                            field_7089: var5.method_5597(),
                            field_7090: var5.method_5598(),
                            field_7091: var12,
                            field_7092: var13,
                            field_7093: var5.method_5286(),
                            field_7094: var14,
                            field_7095: var15,
                            field_7096: var19,
                            field_7097: var20,
                            field_7098: var21,
                            field_7099: var25,
                            field_7100: var5.method_5601(),
                            field_7101: var22,
                            field_7102: var16,
                            field_7103: var17,
                            field_7104: var18,
                            field_7105: var26,
                            field_7106: var7,
                            field_7107: var9,
                            field_7108: var5.method_5605(),
                            field_7109: var11,
                            field_7110: var27,
                            field_7111: var28,
                            textureID: var5.getMaterial(),
                            field_7112: var5.method_5612(),
                            field_7113: var5.method_5618(),
                            field_7114: var5.method_5619(),
                            field_7115: var23,
                            field_7116: var24,
                            field_7117: var5.method_5615(),
                            field_7118: var5.method_5616(),
                            field_7119: var5.method_5617(),
                            field_7086: var5.method_5620()
                        });
                    }
                }
                ParticleManager.#field_8034 = field_8031!.method_5718();
                const var29 = field_8031!.method_5719();
                ParticleManager.#field_8035 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_8034);
                for (let var30 = 0; var30 < ParticleManager.#field_8034; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5673();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_8035[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7356: var32,
                            field_7359: var31.method_5674()
                        });
                    }
                }
                field_8031!.destroy();
                field_8031 = null;
            }
        }
    }
}

// 780 obf: e.dky.k
const field_8037 = ParticleManager.field_7401;
// 780 obf: e.dky.s
let field_8038 = 0;
// 780 obf: e.dky.m
const field_8039 = new Array<Particle>(field_8037);
// 780 obf: e.dky.n
const field_8040 = new IndexedList();
// 780 obf: e.dky.p
let field_8041 = 0;
// 780 obf: e.dky.e
field_8026 = 0;
// 780 obf: e.dky.q
const field_8042 = new Uint32Array(field_8037);
// 780 obf: e.dky.j
let field_8043 = 0;
