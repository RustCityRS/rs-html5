import type { ParticleSystem } from './ParticleSystem';
import type { class_93 } from '../../../unidentified/class_93';
import type { class_134 } from '../../../unidentified/class_134';
import { IndexedList } from '../../../datastructure/IndexedList';
import { class_67 } from '../../../unidentified/class_67';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bg = init
// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.bgg.g
let field_4968: number;

// 831 obf: bootstrap.bgg.q
let field_4969: unknown;
// 831 obf: bootstrap.bgg.j
let field_4970: unknown;
// 831 obf: bootstrap.bgg.i
let field_4971: unknown;
// 831 obf: bootstrap.bgg.h
let field_4972: unknown;
// 831 obf: bootstrap.bgg.t
let field_4973: typeof ParticleRawLoader | null;

// 831 obf: bootstrap.bgg.r
// 831 obf: bootstrap.bgg
export class ParticleManager {
    // 831 obf: bootstrap.bgg.e
    static #field_4974: number;

    // 831 obf: bootstrap.bgg.d
    static #field_4975: ParticleEmitterTemplate[] | null = null;

    // 831 obf: bootstrap.bgg.b
    static #field_4976: number;

    // 831 obf: bootstrap.bgg.a
    static #field_4977: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 831 obf: bootstrap.bgg._jab
    static method_959(): number {
        return field_4968;
    }

    // 831 obf: bootstrap.bgg._mbu
    static readonly field_1491: number = 4096;

    // 831 obf: bootstrap.bgg._mbv
    static method_980(): number {
        return field_4985;
    }

    // 831 obf: bootstrap.bgg._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 831 obf: bootstrap._crl
        field_1487: unknown;
        // 831 obf: bootstrap._crm
        field_1488: number;
        // 831 obf: bootstrap._crn
        field_1489: number;
        // 831 obf: bootstrap._mbx
        field_1490: number;
        // 831 obf: bootstrap._mby
        emitterCount: number;
        // 831 obf: bootstrap._mbz
        emitterTemplates: unknown;
        // 831 obf: bootstrap._mcb
        effectorCount: number;
        // 831 obf: bootstrap._mcc
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4969 = arg0.js5ResourceProvider;
            field_4970 = arg0.field_1487;
            field_4971 = arg0.field_1488;
            field_4972 = arg0.field_1489;
            field_4973 = ParticleRawLoader;
            (
                field_4973.method_21 as ((
                    arg0: typeof field_4969,
                    arg1: typeof field_4970,
                    arg2: typeof field_4971,
                    arg3: typeof field_4972
                ) => void) &
                    typeof field_4973.method_21
            )(field_4969, field_4970, field_4971, field_4972);
        } else {
            field_4968 = arg0.field_1490;
            ParticleManager.#field_4974 = arg0.emitterCount;
            ParticleManager.#field_4975 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_4974; var1++) {
                if (ParticleManager.#field_4975![var1] !== undefined) {
                    ParticleManager.#field_4975![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_4975![var1] });
                }
            }
            ParticleManager.#field_4976 = arg0.effectorCount;
            ParticleManager.#field_4977 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_4976; var2++) {
                if (ParticleManager.#field_4977![var2] !== undefined) {
                    ParticleManager.#field_4977![var2] = (
                        class_67 as ((arg0: { serializedModel: { serialize: () => unknown } }) => class_67) & typeof class_67
                    )({ serializedModel: ParticleManager.#field_4977![var2] });
                }
            }
        }
    }

    // 831 obf: bootstrap.bgg._bdo
    static serialize(): {
        field_1490: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_4974);
        const var2 = new Array<unknown>(ParticleManager.#field_4976);
        for (let var3 = 0; var3 < ParticleManager.#field_4974; var3++) {
            if (ParticleManager.#field_4975![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_4975![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_4976; var4++) {
            if (ParticleManager.#field_4977![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_4977![var4].serialize();
            }
        }
        return {
            field_1490: field_4968,
            emitterCount: ParticleManager.#field_4974,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_4976,
            effectorTemplates: var2
        };
    }

    // 831 obf: bootstrap.bgg._mcd
    static method_981(): boolean {
        return ParticleManager.#field_4975 !== null && ParticleManager.#field_4977 !== null;
    }

    // 831 obf: bootstrap.bgg._mce
    static method_938(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_4975 === null) {
            throw new Error('466 ');
        }
        return ParticleManager.#field_4975[arg0];
    }

    // 831 obf: bootstrap.bgg._mcg
    static method_982(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_4977 === null) {
            throw new Error('467 ');
        }
        return ParticleManager.#field_4977[arg0];
    }

    // 831 obf: bootstrap.bgg._mch
    static method_983(arg0: ParticleSystem): void {
        field_4982.method_979(arg0);
    }

    // 831 obf: bootstrap.bgg._mcj
    static method_984(arg0: unknown): void {
        field_4982.removeItem(arg0);
    }

    // 831 obf: bootstrap.bgg._mck
    static method_985(arg0: number): Particle {
        return field_4981[arg0];
    }

    // 831 obf: bootstrap.bgg._mcm
    static method_986(): Particle | undefined {
        if (field_4985 > 0) {
            const var1 = field_4984[--field_4985];
            return field_4981[var1];
        } else {
            if (field_4980 === field_4979) {
                return undefined;
            }
            const var2 = field_4980++;
            const var3 = (field_4981[var2] = new Particle(var2));
            return var3;
        }
    }

    // 831 obf: bootstrap.bgg._mcn
    static method_987(arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    }): void {
        field_4984[field_4985++] = arg0.getID();
    }

    // 831 obf: bootstrap.bgg._sg
    static method_434(): void {
        field_4983 = 0;
        field_4968 = 0;
        for (let var1 = field_4982.getFirst(); var1 !== undefined; var1 = field_4982.getNext()) {
            var1.method_434();
            field_4983 += var1.method_988();
            field_4968 += var1.method_959();
        }
        if (ParticleManager.#field_4975 === null) {
            const var2 = field_4973!.service() && MaterialManager.method_755();
            if (var2) {
                ParticleManager.#field_4974 = field_4973!.method_960();
                field_4968 = field_4973!.method_959();
                const var3 = field_4973!.method_961();
                ParticleManager.#field_4975 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_4974);
                for (let var4 = 0; var4 < ParticleManager.#field_4974; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_881();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_882();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_884();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_889() * 50) / 64;
                        const var13 = (var5.method_890() * 50) / 64;
                        const var14 = var5.method_887();
                        const var15 = var5.method_888();
                        const var16 = var5.method_877() * 4;
                        const var17 = var5.method_878() * 4;
                        let var18 = var5.method_879();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_871() * 4 * 50) / 1048576;
                        const var20 = (var5.method_872() * 4 * 50) / 1048576;
                        let var21 = var5.method_875();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_874();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_873() !== ParticleConstants.field_1405) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_893() * 50;
                        const var24 = var5.method_894() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_876()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_880()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_885()) / 100;
                            var28 = (var15 * var5.method_886()) / 100;
                        }
                        ParticleManager.#field_4975[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_1454: var5.method_867(),
                            field_1455: var5.method_868(),
                            field_1456: var5.method_869(),
                            field_1457: var5.method_870(),
                            field_1458: var12,
                            field_1459: var13,
                            field_1390: var5.method_891(),
                            field_1384: var14,
                            field_1385: var15,
                            field_1367: var19,
                            field_1368: var20,
                            field_1371: var21,
                            field_1372: var25,
                            field_1460: var5.method_873(),
                            field_1461: var22,
                            field_1373: var16,
                            field_1374: var17,
                            field_1375: var18,
                            field_1376: var26,
                            field_1462: var7,
                            field_1463: var9,
                            field_1464: var5.method_883(),
                            field_1465: var11,
                            field_1466: var27,
                            field_1382: var28,
                            textureID: var5.method_756(),
                            field_1467: var5.method_892(),
                            field_1468: var5.method_898(),
                            field_1166: var5.method_666(),
                            field_1398: var23,
                            field_1399: var24,
                            field_1395: var5.method_895(),
                            field_1396: var5.method_896(),
                            field_1397: var5.method_897(),
                            field_1403: var5.method_899()
                        });
                    }
                }
                ParticleManager.#field_4976 = field_4973!.method_962();
                const var29 = field_4973!.method_963();
                ParticleManager.#field_4977 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_4976);
                for (let var30 = 0; var30 < ParticleManager.#field_4976; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_676();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_4977[var30] = class_67({
                            myID: var30,
                            field_1169: var32,
                            field_1170: var31.method_677()
                        });
                    }
                }
                field_4973!.method_420();
                field_4973 = null;
            }
        }
    }
}

// 831 obf: bootstrap.bgg.m
const field_4979 = ParticleManager.field_1491;
// 831 obf: bootstrap.bgg.u
let field_4980 = 0;
// 831 obf: bootstrap.bgg.n
const field_4981 = new Array<Particle>(field_4979);
// 831 obf: bootstrap.bgg.o
const field_4982 = new IndexedList<ParticleSystem>();
// 831 obf: bootstrap.bgg.c
let field_4983 = 0;
// 831 obf: bootstrap.bgg.g
field_4968 = 0;
// 831 obf: bootstrap.bgg.s
const field_4984 = new Uint32Array(field_4979);
// 831 obf: bootstrap.bgg.k
let field_4985 = 0;
