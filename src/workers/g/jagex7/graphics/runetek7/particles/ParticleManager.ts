import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 822 obf: g.eru.e
let field_9652: number;

// 822 obf: g.eru.l
let field_9653: unknown;
// 822 obf: g.eru.i
let field_9654: unknown;
// 822 obf: g.eru.h
let field_9655: unknown;
// 822 obf: g.eru.g
let field_9656: unknown;
// 822 obf: g.eru.r
let field_9657: typeof ParticleRawLoader | null;

// 822 obf: g.eru.o
// 822 obf: g.eru
export class ParticleManager {
    // 822 obf: g.eru.d
    static #field_9658: number;

    // 822 obf: g.eru.c
    static #field_9659: ParticleEmitterTemplate[] | null = null;

    // 822 obf: g.eru.b
    static #field_9660: number;

    // 822 obf: g.eru.a
    static #field_9661: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 822 obf: g.eru._kze
    static method_6851(): number {
        return field_9652;
    }

    // 822 obf: g.eru._srl
    static readonly field_9063: number = 4096;

    // 822 obf: g.eru._dmj
    static method_6872(): number {
        return field_9669;
    }

    // 822 obf: g.eru._bg
    static init(arg0: {
        // 822 obf: g._bk
        js5ResourceProvider: unknown;
        // 822 obf: g._bej
        configParticleJs5: unknown;
        // 822 obf: g._bek
        field_9060: unknown;
        // 822 obf: g._bem
        field_9061: unknown;
        // 822 obf: g._lvo
        field_9062: number;
        // 822 obf: g._lvp
        emitterCount: number;
        // 822 obf: g._lvq
        emitterTemplates: unknown;
        // 822 obf: g._lvs
        effectorCount: number;
        // 822 obf: g._lvt
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9653 = arg0.js5ResourceProvider;
            field_9654 = arg0.configParticleJs5;
            field_9655 = arg0.field_9060;
            field_9656 = arg0.field_9061;
            field_9657 = ParticleRawLoader;
            (
                field_9657.init as ((
                    arg0: typeof field_9653,
                    arg1: typeof field_9654,
                    arg2: typeof field_9655,
                    arg3: typeof field_9656
                ) => void) &
                    typeof field_9657.init
            )(field_9653, field_9654, field_9655, field_9656);
        } else {
            field_9652 = arg0.field_9062;
            ParticleManager.#field_9658 = arg0.emitterCount;
            ParticleManager.#field_9659 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_9658; var1++) {
                if (ParticleManager.#field_9659![var1] !== undefined) {
                    ParticleManager.#field_9659![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_8544: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_8544: ParticleManager.#field_9659![var1] });
                }
            }
            ParticleManager.#field_9660 = arg0.effectorCount;
            ParticleManager.#field_9661 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_9660; var2++) {
                if (ParticleManager.#field_9661![var2] !== undefined) {
                    ParticleManager.#field_9661![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_8544: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_8544: ParticleManager.#field_9661![var2] });
                }
            }
        }
    }

    // 822 obf: g.eru._rv
    static serialize(): {
        field_9062: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_9658);
        const var2 = new Array<unknown>(ParticleManager.#field_9660);
        for (let var3 = 0; var3 < ParticleManager.#field_9658; var3++) {
            if (ParticleManager.#field_9659![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_9659![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_9660; var4++) {
            if (ParticleManager.#field_9661![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_9661![var4].serialize();
            }
        }
        return {
            field_9062: field_9652,
            emitterCount: ParticleManager.#field_9658,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_9660,
            effectorTemplates: var2
        };
    }

    // 822 obf: g.eru._srv
    static method_6873(): boolean {
        return ParticleManager.#field_9659 !== null && ParticleManager.#field_9661 !== null;
    }

    // 822 obf: g.eru._srx
    static method_6857(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_9659 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_9659[arg0];
    }

    // 822 obf: g.eru._srz
    static method_6874(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_9661 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_9661[arg0];
    }

    // 822 obf: g.eru._ssb
    static method_6875(arg0: unknown): void {
        field_9666.method_6871(arg0);
    }

    // 822 obf: g.eru._ssc
    static method_6876(arg0: unknown): void {
        field_9666.removeItem(arg0);
    }

    // 822 obf: g.eru._ssd
    static method_6877(arg0: number): Particle {
        return field_9665[arg0];
    }

    // 822 obf: g.eru._ssf
    static method_6878(): Particle | undefined {
        if (field_9669 > 0) {
            const var1 = field_9668[--field_9669];
            return field_9665[var1];
        } else {
            if (field_9664 === field_9663) {
                return undefined;
            }
            const var2 = field_9664++;
            const var3 = (field_9665[var2] = new Particle(var2));
            return var3;
        }
    }

    // 822 obf: g.eru._ssg
    static method_6879(arg0: {
        // 822 obf: g._bjx
        getID: () => number;
    }): void {
        field_9668[field_9669++] = arg0.getID();
    }

    // 822 obf: g.eru._bfc
    static mainLogic(): void {
        field_9667 = 0;
        field_9652 = 0;
        for (let var1 = field_9666.getFirst(); var1 !== undefined; var1 = field_9666.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_9667 += (var1 as typeof var1 & { method_6880: () => number }).method_6880();
            field_9652 += (var1 as typeof var1 & { method_6851: () => number }).method_6851();
        }
        if (ParticleManager.#field_9659 === null) {
            const var2 = field_9657!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_9658 = field_9657!.method_6852();
                field_9652 = field_9657!.method_6851();
                const var3 = field_9657!.method_6853();
                ParticleManager.#field_9659 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_9658);
                for (let var4 = 0; var4 < ParticleManager.#field_9658; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_6774();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_6775();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_6777();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_6781() * 50) / 64;
                        const var13 = (var5.method_6782() * 50) / 64;
                        const var14 = var5.method_6779();
                        const var15 = var5.method_6780();
                        const var16 = var5.method_6494() * 4;
                        const var17 = var5.method_6495() * 4;
                        let var18 = var5.method_6492();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_6770() * 4 * 50) / 1048576;
                        const var20 = (var5.method_6771() * 4 * 50) / 1048576;
                        let var21 = var5.method_6487();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_6773();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_6772() !== ParticleConstants.field_8752) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_6784() * 50;
                        const var24 = var5.method_6785() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_6488()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_6493()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_6778()) / 100;
                            var28 = (var15 * var5.method_6499()) / 100;
                        }
                        ParticleManager.#field_9659[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_8757: var5.method_6766(),
                            field_8758: var5.method_6767(),
                            field_8759: var5.method_6768(),
                            field_8760: var5.method_6769(),
                            field_8761: var12,
                            field_8762: var13,
                            field_8763: var5.method_6484(),
                            field_8764: var14,
                            field_8765: var15,
                            field_8766: var19,
                            field_8767: var20,
                            field_8768: var21,
                            field_8769: var25,
                            field_8770: var5.method_6772(),
                            field_8771: var22,
                            field_8772: var16,
                            field_8773: var17,
                            field_8774: var18,
                            field_8775: var26,
                            field_8776: var7,
                            field_8777: var9,
                            field_8778: var5.method_6776(),
                            field_8779: var11,
                            field_8780: var27,
                            field_8781: var28,
                            textureID: var5.getMaterial(),
                            field_8782: var5.method_6783(),
                            field_8783: var5.method_6789(),
                            field_8784: var5.method_6790(),
                            field_8785: var23,
                            field_8786: var24,
                            field_8787: var5.method_6786(),
                            field_8788: var5.method_6787(),
                            field_8789: var5.method_6788(),
                            field_8756: var5.method_6791()
                        });
                    }
                }
                ParticleManager.#field_9660 = field_9657!.method_6854();
                const var29 = field_9657!.method_6855();
                ParticleManager.#field_9661 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_9660);
                for (let var30 = 0; var30 < ParticleManager.#field_9660; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_6747();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_9661[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_8930: var32,
                            field_8933: var31.method_6748()
                        });
                    }
                }
                field_9657!.destroy();
                field_9657 = null;
            }
        }
    }
}

// 822 obf: g.eru.k
const field_9663 = ParticleManager.field_9063;
// 822 obf: g.eru.s
let field_9664 = 0;
// 822 obf: g.eru.m
const field_9665 = new Array<Particle>(field_9663);
// 822 obf: g.eru.n
const field_9666 = new IndexedList();
// 822 obf: g.eru.p
let field_9667 = 0;
// 822 obf: g.eru.e
field_9652 = 0;
// 822 obf: g.eru.q
const field_9668 = new Uint32Array(field_9663);
// 822 obf: g.eru.j
let field_9669 = 0;
