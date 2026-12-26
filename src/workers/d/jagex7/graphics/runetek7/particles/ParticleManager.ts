import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 831 obf: d.dky.e
let field_8434: number;

// 831 obf: d.dky.l
let field_8435: unknown;
// 831 obf: d.dky.i
let field_8436: unknown;
// 831 obf: d.dky.h
let field_8437: unknown;
// 831 obf: d.dky.g
let field_8438: unknown;
// 831 obf: d.dky.r
let field_8439: typeof ParticleRawLoader | null;

// 831 obf: d.dky.o
// 831 obf: d.dky
export class ParticleManager {
    // 831 obf: d.dky.d
    static #field_8440: number;

    // 831 obf: d.dky.c
    static #field_8441: ParticleEmitterTemplate[] | null = null;

    // 831 obf: d.dky.b
    static #field_8442: number;

    // 831 obf: d.dky.a
    static #field_8443: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 831 obf: d.dky._kze
    static method_5954(): number {
        return field_8434;
    }

    // 831 obf: d.dky._srl
    static readonly field_7807: number = 4096;

    // 831 obf: d.dky._dmj
    static method_5960(): number {
        return field_8451;
    }

    // 831 obf: d.dky._bg
    static init(arg0: {
        // 831 obf: d._bk
        js5ResourceProvider: unknown;
        // 831 obf: d._bej
        configParticleJs5: unknown;
        // 831 obf: d._bek
        field_7804: unknown;
        // 831 obf: d._bem
        field_7805: unknown;
        // 831 obf: d._mbx
        field_7806: number;
        // 831 obf: d._mby
        emitterCount: number;
        // 831 obf: d._mbz
        emitterTemplates: unknown;
        // 831 obf: d._mcb
        effectorCount: number;
        // 831 obf: d._mcc
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8435 = arg0.js5ResourceProvider;
            field_8436 = arg0.configParticleJs5;
            field_8437 = arg0.field_7804;
            field_8438 = arg0.field_7805;
            field_8439 = ParticleRawLoader;
            (
                field_8439.init as ((
                    arg0: typeof field_8435,
                    arg1: typeof field_8436,
                    arg2: typeof field_8437,
                    arg3: typeof field_8438
                ) => void) &
                    typeof field_8439.init
            )(field_8435, field_8436, field_8437, field_8438);
        } else {
            field_8434 = arg0.field_7806;
            ParticleManager.#field_8440 = arg0.emitterCount;
            ParticleManager.#field_8441 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_8440; var1++) {
                if (ParticleManager.#field_8441![var1] !== undefined) {
                    ParticleManager.#field_8441![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_8441![var1] });
                }
            }
            ParticleManager.#field_8442 = arg0.effectorCount;
            ParticleManager.#field_8443 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_8442; var2++) {
                if (ParticleManager.#field_8443![var2] !== undefined) {
                    ParticleManager.#field_8443![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_8443![var2] });
                }
            }
        }
    }

    // 831 obf: d.dky._rv
    static serialize(): {
        field_7806: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_8440);
        const var2 = new Array<unknown>(ParticleManager.#field_8442);
        for (let var3 = 0; var3 < ParticleManager.#field_8440; var3++) {
            if (ParticleManager.#field_8441![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_8441![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_8442; var4++) {
            if (ParticleManager.#field_8443![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_8443![var4].serialize();
            }
        }
        return {
            field_7806: field_8434,
            emitterCount: ParticleManager.#field_8440,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_8442,
            effectorTemplates: var2
        };
    }

    // 831 obf: d.dky._srv
    static method_5961(): boolean {
        return ParticleManager.#field_8441 !== null && ParticleManager.#field_8443 !== null;
    }

    // 831 obf: d.dky._srx
    static method_5943(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_8441 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_8441[arg0];
    }

    // 831 obf: d.dky._srz
    static method_5962(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_8443 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_8443[arg0];
    }

    // 831 obf: d.dky._ssb
    static method_5963(arg0: unknown): void {
        field_8448.method_5953(arg0);
    }

    // 831 obf: d.dky._ssc
    static method_5964(arg0: unknown): void {
        field_8448.removeItem(arg0);
    }

    // 831 obf: d.dky._ssd
    static method_5965(arg0: number): Particle {
        return field_8447[arg0];
    }

    // 831 obf: d.dky._ssf
    static method_5966(): Particle | undefined {
        if (field_8451 > 0) {
            const var1 = field_8450[--field_8451];
            return field_8447[var1];
        } else {
            if (field_8446 === field_8445) {
                return undefined;
            }
            const var2 = field_8446++;
            const var3 = (field_8447[var2] = new Particle(var2));
            return var3;
        }
    }

    // 831 obf: d.dky._ssg
    static method_5967(arg0: {
        // 831 obf: d._bjx
        getID: () => number;
    }): void {
        field_8450[field_8451++] = arg0.getID();
    }

    // 831 obf: d.dky._bfc
    static mainLogic(): void {
        field_8449 = 0;
        field_8434 = 0;
        for (let var1 = field_8448.getFirst(); var1 !== undefined; var1 = field_8448.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_8449 += (var1 as typeof var1 & { method_5968: () => number }).method_5968();
            field_8434 += (var1 as typeof var1 & { method_5954: () => number }).method_5954();
        }
        if (ParticleManager.#field_8441 === null) {
            const var2 = field_8439!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_8440 = field_8439!.method_5955();
                field_8434 = field_8439!.method_5954();
                const var3 = field_8439!.method_5956();
                ParticleManager.#field_8441 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_8440);
                for (let var4 = 0; var4 < ParticleManager.#field_8440; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5841();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5842();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5844();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5848() * 50) / 64;
                        const var13 = (var5.method_5849() * 50) / 64;
                        const var14 = var5.method_5846();
                        const var15 = var5.method_5847();
                        const var16 = var5.method_5538() * 4;
                        const var17 = var5.method_5539() * 4;
                        let var18 = var5.method_5536();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5837() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5838() * 4 * 50) / 1048576;
                        let var21 = var5.method_5531();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5840();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5839() !== ParticleConstants.field_7491) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5851() * 50;
                        const var24 = var5.method_5852() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5532()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5537()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5845()) / 100;
                            var28 = (var15 * var5.method_5543()) / 100;
                        }
                        ParticleManager.#field_8441[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7496: var5.method_5833(),
                            field_7497: var5.method_5834(),
                            field_7498: var5.method_5835(),
                            field_7499: var5.method_5836(),
                            field_7500: var12,
                            field_7501: var13,
                            field_7502: var5.method_5528(),
                            field_7503: var14,
                            field_7504: var15,
                            field_7505: var19,
                            field_7506: var20,
                            field_7507: var21,
                            field_7508: var25,
                            field_7509: var5.method_5839(),
                            field_7510: var22,
                            field_7511: var16,
                            field_7512: var17,
                            field_7513: var18,
                            field_7514: var26,
                            field_7515: var7,
                            field_7516: var9,
                            field_7517: var5.method_5843(),
                            field_7518: var11,
                            field_7519: var27,
                            field_7520: var28,
                            textureID: var5.getMaterial(),
                            field_7521: var5.method_5850(),
                            field_7522: var5.method_5856(),
                            field_7523: var5.method_5857(),
                            field_7524: var23,
                            field_7525: var24,
                            field_7526: var5.method_5853(),
                            field_7527: var5.method_5854(),
                            field_7528: var5.method_5855(),
                            field_7495: var5.method_5858()
                        });
                    }
                }
                ParticleManager.#field_8442 = field_8439!.method_5957();
                const var29 = field_8439!.method_5958();
                ParticleManager.#field_8443 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_8442);
                for (let var30 = 0; var30 < ParticleManager.#field_8442; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5911();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_8443[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7762: var32,
                            field_7765: var31.method_5912()
                        });
                    }
                }
                field_8439!.destroy();
                field_8439 = null;
            }
        }
    }
}

// 831 obf: d.dky.k
const field_8445 = ParticleManager.field_7807;
// 831 obf: d.dky.s
let field_8446 = 0;
// 831 obf: d.dky.m
const field_8447 = new Array<Particle>(field_8445);
// 831 obf: d.dky.n
const field_8448 = new IndexedList();
// 831 obf: d.dky.p
let field_8449 = 0;
// 831 obf: d.dky.e
field_8434 = 0;
// 831 obf: d.dky.q
const field_8450 = new Uint32Array(field_8445);
// 831 obf: d.dky.j
let field_8451 = 0;
