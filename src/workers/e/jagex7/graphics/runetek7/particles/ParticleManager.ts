import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 783 obf: e.dky.e
let field_8054: number;

// 783 obf: e.dky.l
let field_8055: unknown;
// 783 obf: e.dky.i
let field_8056: unknown;
// 783 obf: e.dky.h
let field_8057: unknown;
// 783 obf: e.dky.g
let field_8058: unknown;
// 783 obf: e.dky.r
let field_8059: typeof ParticleRawLoader | null;

// 783 obf: e.dky.o
// 783 obf: e.dky
export class ParticleManager {
    // 783 obf: e.dky.d
    static #field_8060: number;

    // 783 obf: e.dky.c
    static #field_8061: ParticleEmitterTemplate[] | null = null;

    // 783 obf: e.dky.b
    static #field_8062: number;

    // 783 obf: e.dky.a
    static #field_8063: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 783 obf: e.dky._kze
    static method_5744(): number {
        return field_8054;
    }

    // 783 obf: e.dky._srl
    static readonly field_7431: number = 4096;

    // 783 obf: e.dky._dmj
    static method_5750(): number {
        return field_8071;
    }

    // 783 obf: e.dky._bg
    static init(arg0: {
        // 783 obf: e._bk
        js5ResourceProvider: unknown;
        // 783 obf: e._bej
        configParticleJs5: unknown;
        // 783 obf: e._bek
        field_7428: unknown;
        // 783 obf: e._bem
        field_7429: unknown;
        // 783 obf: e._lln
        field_7430: number;
        // 783 obf: e._llp
        emitterCount: number;
        // 783 obf: e._llq
        emitterTemplates: unknown;
        // 783 obf: e._llr
        effectorCount: number;
        // 783 obf: e._lls
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8055 = arg0.js5ResourceProvider;
            field_8056 = arg0.configParticleJs5;
            field_8057 = arg0.field_7428;
            field_8058 = arg0.field_7429;
            field_8059 = ParticleRawLoader;
            (
                field_8059.init as ((
                    arg0: typeof field_8055,
                    arg1: typeof field_8056,
                    arg2: typeof field_8057,
                    arg3: typeof field_8058
                ) => void) &
                    typeof field_8059.init
            )(field_8055, field_8056, field_8057, field_8058);
        } else {
            field_8054 = arg0.field_7430;
            ParticleManager.#field_8060 = arg0.emitterCount;
            ParticleManager.#field_8061 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_8060; var1++) {
                if (ParticleManager.#field_8061![var1] !== undefined) {
                    ParticleManager.#field_8061![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_8061![var1] });
                }
            }
            ParticleManager.#field_8062 = arg0.effectorCount;
            ParticleManager.#field_8063 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_8062; var2++) {
                if (ParticleManager.#field_8063![var2] !== undefined) {
                    ParticleManager.#field_8063![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_8063![var2] });
                }
            }
        }
    }

    // 783 obf: e.dky._rv
    static serialize(): {
        field_7430: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_8060);
        const var2 = new Array<unknown>(ParticleManager.#field_8062);
        for (let var3 = 0; var3 < ParticleManager.#field_8060; var3++) {
            if (ParticleManager.#field_8061![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_8061![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_8062; var4++) {
            if (ParticleManager.#field_8063![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_8063![var4].serialize();
            }
        }
        return {
            field_7430: field_8054,
            emitterCount: ParticleManager.#field_8060,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_8062,
            effectorTemplates: var2
        };
    }

    // 783 obf: e.dky._srv
    static method_5751(): boolean {
        return ParticleManager.#field_8061 !== null && ParticleManager.#field_8063 !== null;
    }

    // 783 obf: e.dky._srx
    static method_5733(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_8061 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_8061[arg0];
    }

    // 783 obf: e.dky._srz
    static method_5752(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_8063 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_8063[arg0];
    }

    // 783 obf: e.dky._ssb
    static method_5753(arg0: unknown): void {
        field_8068.method_5743(arg0);
    }

    // 783 obf: e.dky._ssc
    static method_5754(arg0: unknown): void {
        field_8068.removeItem(arg0);
    }

    // 783 obf: e.dky._ssd
    static method_5755(arg0: number): Particle {
        return field_8067[arg0];
    }

    // 783 obf: e.dky._ssf
    static method_5756(): Particle | undefined {
        if (field_8071 > 0) {
            const var1 = field_8070[--field_8071];
            return field_8067[var1];
        } else {
            if (field_8066 === field_8065) {
                return undefined;
            }
            const var2 = field_8066++;
            const var3 = (field_8067[var2] = new Particle(var2));
            return var3;
        }
    }

    // 783 obf: e.dky._ssg
    static method_5757(arg0: {
        // 783 obf: e._bjx
        getID: () => number;
    }): void {
        field_8070[field_8071++] = arg0.getID();
    }

    // 783 obf: e.dky._bfc
    static mainLogic(): void {
        field_8069 = 0;
        field_8054 = 0;
        for (let var1 = field_8068.getFirst(); var1 !== undefined; var1 = field_8068.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_8069 += (var1 as typeof var1 & { method_5758: () => number }).method_5758();
            field_8054 += (var1 as typeof var1 & { method_5744: () => number }).method_5744();
        }
        if (ParticleManager.#field_8061 === null) {
            const var2 = field_8059!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_8060 = field_8059!.method_5745();
                field_8054 = field_8059!.method_5744();
                const var3 = field_8059!.method_5746();
                ParticleManager.#field_8061 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_8060);
                for (let var4 = 0; var4 < ParticleManager.#field_8060; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5631();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5632();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5634();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5638() * 50) / 64;
                        const var13 = (var5.method_5639() * 50) / 64;
                        const var14 = var5.method_5636();
                        const var15 = var5.method_5637();
                        const var16 = var5.method_5326() * 4;
                        const var17 = var5.method_5327() * 4;
                        let var18 = var5.method_5324();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5627() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5628() * 4 * 50) / 1048576;
                        let var21 = var5.method_5319();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5630();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5629() !== ParticleConstants.field_7111) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5641() * 50;
                        const var24 = var5.method_5642() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5320()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5325()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5635()) / 100;
                            var28 = (var15 * var5.method_5331()) / 100;
                        }
                        ParticleManager.#field_8061[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7116: var5.method_5623(),
                            field_7117: var5.method_5624(),
                            field_7118: var5.method_5625(),
                            field_7119: var5.method_5626(),
                            field_7120: var12,
                            field_7121: var13,
                            field_7122: var5.method_5316(),
                            field_7123: var14,
                            field_7124: var15,
                            field_7125: var19,
                            field_7126: var20,
                            field_7127: var21,
                            field_7128: var25,
                            field_7129: var5.method_5629(),
                            field_7130: var22,
                            field_7131: var16,
                            field_7132: var17,
                            field_7133: var18,
                            field_7134: var26,
                            field_7135: var7,
                            field_7136: var9,
                            field_7137: var5.method_5633(),
                            field_7138: var11,
                            field_7139: var27,
                            field_7140: var28,
                            textureID: var5.getMaterial(),
                            field_7141: var5.method_5640(),
                            field_7142: var5.method_5646(),
                            field_7143: var5.method_5647(),
                            field_7144: var23,
                            field_7145: var24,
                            field_7146: var5.method_5643(),
                            field_7147: var5.method_5644(),
                            field_7148: var5.method_5645(),
                            field_7115: var5.method_5648()
                        });
                    }
                }
                ParticleManager.#field_8062 = field_8059!.method_5747();
                const var29 = field_8059!.method_5748();
                ParticleManager.#field_8063 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_8062);
                for (let var30 = 0; var30 < ParticleManager.#field_8062; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5701();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_8063[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7386: var32,
                            field_7389: var31.method_5702()
                        });
                    }
                }
                field_8059!.destroy();
                field_8059 = null;
            }
        }
    }
}

// 783 obf: e.dky.k
const field_8065 = ParticleManager.field_7431;
// 783 obf: e.dky.s
let field_8066 = 0;
// 783 obf: e.dky.m
const field_8067 = new Array<Particle>(field_8065);
// 783 obf: e.dky.n
const field_8068 = new IndexedList();
// 783 obf: e.dky.p
let field_8069 = 0;
// 783 obf: e.dky.e
field_8054 = 0;
// 783 obf: e.dky.q
const field_8070 = new Uint32Array(field_8065);
// 783 obf: e.dky.j
let field_8071 = 0;
