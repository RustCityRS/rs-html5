import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 831 obf: f.eru.e
let field_9695: number;

// 831 obf: f.eru.l
let field_9696: unknown;
// 831 obf: f.eru.i
let field_9697: unknown;
// 831 obf: f.eru.h
let field_9698: unknown;
// 831 obf: f.eru.g
let field_9699: unknown;
// 831 obf: f.eru.r
let field_9700: typeof ParticleRawLoader | null;

// 831 obf: f.eru.o
// 831 obf: f.eru
export class ParticleManager {
    // 831 obf: f.eru.d
    static #field_9701: number;

    // 831 obf: f.eru.c
    static #field_9702: ParticleEmitterTemplate[] | null = null;

    // 831 obf: f.eru.b
    static #field_9703: number;

    // 831 obf: f.eru.a
    static #field_9704: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 831 obf: f.eru._kze
    static method_6827(): number {
        return field_9695;
    }

    // 831 obf: f.eru._srl
    static readonly field_9106: number = 4096;

    // 831 obf: f.eru._dmj
    static method_6848(): number {
        return field_9712;
    }

    // 831 obf: f.eru._bg
    static init(arg0: {
        // 831 obf: f._bk
        js5ResourceProvider: unknown;
        // 831 obf: f._bej
        configParticleJs5: unknown;
        // 831 obf: f._bek
        field_9103: unknown;
        // 831 obf: f._bem
        field_9104: unknown;
        // 831 obf: f._mbx
        field_9105: number;
        // 831 obf: f._mby
        emitterCount: number;
        // 831 obf: f._mbz
        emitterTemplates: unknown;
        // 831 obf: f._mcb
        effectorCount: number;
        // 831 obf: f._mcc
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9696 = arg0.js5ResourceProvider;
            field_9697 = arg0.configParticleJs5;
            field_9698 = arg0.field_9103;
            field_9699 = arg0.field_9104;
            field_9700 = ParticleRawLoader;
            (
                field_9700.init as ((
                    arg0: typeof field_9696,
                    arg1: typeof field_9697,
                    arg2: typeof field_9698,
                    arg3: typeof field_9699
                ) => void) &
                    typeof field_9700.init
            )(field_9696, field_9697, field_9698, field_9699);
        } else {
            field_9695 = arg0.field_9105;
            ParticleManager.#field_9701 = arg0.emitterCount;
            ParticleManager.#field_9702 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_9701; var1++) {
                if (ParticleManager.#field_9702![var1] !== undefined) {
                    ParticleManager.#field_9702![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { field_8588: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ field_8588: ParticleManager.#field_9702![var1] });
                }
            }
            ParticleManager.#field_9703 = arg0.effectorCount;
            ParticleManager.#field_9704 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_9703; var2++) {
                if (ParticleManager.#field_9704![var2] !== undefined) {
                    ParticleManager.#field_9704![var2] = (
                        ParticleEffectorTemplate as ((arg0: { field_8588: { serialize: () => unknown } }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ field_8588: ParticleManager.#field_9704![var2] });
                }
            }
        }
    }

    // 831 obf: f.eru._rv
    static serialize(): {
        field_9105: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_9701);
        const var2 = new Array<unknown>(ParticleManager.#field_9703);
        for (let var3 = 0; var3 < ParticleManager.#field_9701; var3++) {
            if (ParticleManager.#field_9702![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_9702![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_9703; var4++) {
            if (ParticleManager.#field_9704![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_9704![var4].serialize();
            }
        }
        return {
            field_9105: field_9695,
            emitterCount: ParticleManager.#field_9701,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_9703,
            effectorTemplates: var2
        };
    }

    // 831 obf: f.eru._srv
    static method_6849(): boolean {
        return ParticleManager.#field_9702 !== null && ParticleManager.#field_9704 !== null;
    }

    // 831 obf: f.eru._srx
    static method_6833(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_9702 === null) {
            throw new Error('2947 ');
        }
        return ParticleManager.#field_9702[arg0];
    }

    // 831 obf: f.eru._srz
    static method_6850(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_9704 === null) {
            throw new Error('2948 ');
        }
        return ParticleManager.#field_9704[arg0];
    }

    // 831 obf: f.eru._ssb
    static method_6851(arg0: unknown): void {
        field_9709.method_6847(arg0);
    }

    // 831 obf: f.eru._ssc
    static method_6852(arg0: unknown): void {
        field_9709.removeItem(arg0);
    }

    // 831 obf: f.eru._ssd
    static method_6853(arg0: number): Particle {
        return field_9708[arg0];
    }

    // 831 obf: f.eru._ssf
    static method_6854(): Particle | undefined {
        if (field_9712 > 0) {
            const var1 = field_9711[--field_9712];
            return field_9708[var1];
        } else {
            if (field_9707 === field_9706) {
                return undefined;
            }
            const var2 = field_9707++;
            const var3 = (field_9708[var2] = new Particle(var2));
            return var3;
        }
    }

    // 831 obf: f.eru._ssg
    static method_6855(arg0: {
        // 831 obf: f._bjx
        getID: () => number;
    }): void {
        field_9711[field_9712++] = arg0.getID();
    }

    // 831 obf: f.eru._bfc
    static mainLogic(): void {
        field_9710 = 0;
        field_9695 = 0;
        for (let var1 = field_9709.getFirst(); var1 !== undefined; var1 = field_9709.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_9710 += (var1 as typeof var1 & { method_6856: () => number }).method_6856();
            field_9695 += (var1 as typeof var1 & { method_6827: () => number }).method_6827();
        }
        if (ParticleManager.#field_9702 === null) {
            const var2 = field_9700!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_9701 = field_9700!.method_6828();
                field_9695 = field_9700!.method_6827();
                const var3 = field_9700!.method_6829();
                ParticleManager.#field_9702 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_9701);
                for (let var4 = 0; var4 < ParticleManager.#field_9701; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_6750();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_6751();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_6753();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_6757() * 50) / 64;
                        const var13 = (var5.method_6758() * 50) / 64;
                        const var14 = var5.method_6755();
                        const var15 = var5.method_6756();
                        const var16 = var5.method_6471() * 4;
                        const var17 = var5.method_6472() * 4;
                        let var18 = var5.method_6469();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_6746() * 4 * 50) / 1048576;
                        const var20 = (var5.method_6747() * 4 * 50) / 1048576;
                        let var21 = var5.method_6464();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_6749();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_6748() !== ParticleConstants.field_8795) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_6760() * 50;
                        const var24 = var5.method_6761() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_6465()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_6470()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_6754()) / 100;
                            var28 = (var15 * var5.method_6476()) / 100;
                        }
                        ParticleManager.#field_9702[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_8800: var5.method_6742(),
                            field_8801: var5.method_6743(),
                            field_8802: var5.method_6744(),
                            field_8803: var5.method_6745(),
                            field_8804: var12,
                            field_8805: var13,
                            field_8806: var5.method_6461(),
                            field_8807: var14,
                            field_8808: var15,
                            field_8809: var19,
                            field_8810: var20,
                            field_8811: var21,
                            field_8812: var25,
                            field_8813: var5.method_6748(),
                            field_8814: var22,
                            field_8815: var16,
                            field_8816: var17,
                            field_8817: var18,
                            field_8818: var26,
                            field_8819: var7,
                            field_8820: var9,
                            field_8821: var5.method_6752(),
                            field_8822: var11,
                            field_8823: var27,
                            field_8824: var28,
                            textureID: var5.getMaterial(),
                            field_8825: var5.method_6759(),
                            field_8826: var5.method_6765(),
                            field_8827: var5.method_6766(),
                            field_8828: var23,
                            field_8829: var24,
                            field_8830: var5.method_6762(),
                            field_8831: var5.method_6763(),
                            field_8832: var5.method_6764(),
                            field_8799: var5.method_6767()
                        });
                    }
                }
                ParticleManager.#field_9703 = field_9700!.method_6830();
                const var29 = field_9700!.method_6831();
                ParticleManager.#field_9704 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_9703);
                for (let var30 = 0; var30 < ParticleManager.#field_9703; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_6723();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_9704[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_8973: var32,
                            field_8976: var31.method_6724()
                        });
                    }
                }
                field_9700!.destroy();
                field_9700 = null;
            }
        }
    }
}

// 831 obf: f.eru.k
const field_9706 = ParticleManager.field_9106;
// 831 obf: f.eru.s
let field_9707 = 0;
// 831 obf: f.eru.m
const field_9708 = new Array<Particle>(field_9706);
// 831 obf: f.eru.n
const field_9709 = new IndexedList();
// 831 obf: f.eru.p
let field_9710 = 0;
// 831 obf: f.eru.e
field_9695 = 0;
// 831 obf: f.eru.q
const field_9711 = new Uint32Array(field_9706);
// 831 obf: f.eru.j
let field_9712 = 0;
