import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// 854 obf: f.dky.e
let field_8370: number;

// 854 obf: f.dky.l
let field_8371: unknown;
// 854 obf: f.dky.i
let field_8372: unknown;
// 854 obf: f.dky.h
let field_8373: unknown;
// 854 obf: f.dky.g
let field_8374: unknown;
// 854 obf: f.dky.r
let field_8375: typeof ParticleRawLoader | null;

// 854 obf: f.dky.o
// 854 obf: f.dky
export class ParticleManager {
    // 854 obf: f.dky.d
    static #field_8376: number;

    // 854 obf: f.dky.c
    static #field_8377: ParticleEmitterTemplate[] | null = null;

    // 854 obf: f.dky.b
    static #field_8378: number;

    // 854 obf: f.dky.a
    static #field_8379: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 854 obf: f.dky._kze
    static method_5961(): number {
        return field_8370;
    }

    // 854 obf: f.dky._srl
    static readonly field_7743: number = 4096;

    // 854 obf: f.dky._dmj
    static method_5967(): number {
        return field_8387;
    }

    // 854 obf: f.dky._bg
    static init(arg0: {
        // 854 obf: f._bk
        js5ResourceProvider: unknown;
        // 854 obf: f._bej
        configParticleJs5: unknown;
        // 854 obf: f._bek
        field_7740: unknown;
        // 854 obf: f._bem
        field_7741: unknown;
        // 854 obf: f._maq
        field_7742: number;
        // 854 obf: f._mas
        emitterCount: number;
        // 854 obf: f._mau
        emitterTemplates: unknown;
        // 854 obf: f._maw
        effectorCount: number;
        // 854 obf: f._may
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8371 = arg0.js5ResourceProvider;
            field_8372 = arg0.configParticleJs5;
            field_8373 = arg0.field_7740;
            field_8374 = arg0.field_7741;
            field_8375 = ParticleRawLoader;
            (
                field_8375.init as ((
                    arg0: typeof field_8371,
                    arg1: typeof field_8372,
                    arg2: typeof field_8373,
                    arg3: typeof field_8374
                ) => void) &
                    typeof field_8375.init
            )(field_8371, field_8372, field_8373, field_8374);
        } else {
            field_8370 = arg0.field_7742;
            ParticleManager.#field_8376 = arg0.emitterCount;
            ParticleManager.#field_8377 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_8376; var1++) {
                if (ParticleManager.#field_8377![var1] !== undefined) {
                    ParticleManager.#field_8377![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_8377![var1] });
                }
            }
            ParticleManager.#field_8378 = arg0.effectorCount;
            ParticleManager.#field_8379 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_8378; var2++) {
                if (ParticleManager.#field_8379![var2] !== undefined) {
                    ParticleManager.#field_8379![var2] = (
                        ParticleEffectorTemplate as ((arg0: {
                            serializedModel: { serialize: () => unknown };
                        }) => ParticleEffectorTemplate) &
                            typeof ParticleEffectorTemplate
                    )({ serializedModel: ParticleManager.#field_8379![var2] });
                }
            }
        }
    }

    // 854 obf: f.dky._rv
    static serialize(): {
        field_7742: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_8376);
        const var2 = new Array<unknown>(ParticleManager.#field_8378);
        for (let var3 = 0; var3 < ParticleManager.#field_8376; var3++) {
            if (ParticleManager.#field_8377![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_8377![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_8378; var4++) {
            if (ParticleManager.#field_8379![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_8379![var4].serialize();
            }
        }
        return {
            field_7742: field_8370,
            emitterCount: ParticleManager.#field_8376,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_8378,
            effectorTemplates: var2
        };
    }

    // 854 obf: f.dky._srv
    static method_5968(): boolean {
        return ParticleManager.#field_8377 !== null && ParticleManager.#field_8379 !== null;
    }

    // 854 obf: f.dky._srx
    static method_5950(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_8377 === null) {
            throw new Error('2223 ');
        }
        return ParticleManager.#field_8377[arg0];
    }

    // 854 obf: f.dky._srz
    static method_5969(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_8379 === null) {
            throw new Error('2224 ');
        }
        return ParticleManager.#field_8379[arg0];
    }

    // 854 obf: f.dky._ssb
    static method_5970(arg0: unknown): void {
        field_8384.method_5960(arg0);
    }

    // 854 obf: f.dky._ssc
    static method_5971(arg0: unknown): void {
        field_8384.removeItem(arg0);
    }

    // 854 obf: f.dky._ssd
    static method_5972(arg0: number): Particle {
        return field_8383[arg0];
    }

    // 854 obf: f.dky._ssf
    static method_5973(): Particle | undefined {
        if (field_8387 > 0) {
            const var1 = field_8386[--field_8387];
            return field_8383[var1];
        } else {
            if (field_8382 === field_8381) {
                return undefined;
            }
            const var2 = field_8382++;
            const var3 = (field_8383[var2] = new Particle(var2));
            return var3;
        }
    }

    // 854 obf: f.dky._ssg
    static method_5974(arg0: {
        // 854 obf: f._bjx
        getID: () => number;
    }): void {
        field_8386[field_8387++] = arg0.getID();
    }

    // 854 obf: f.dky._bfc
    static mainLogic(): void {
        field_8385 = 0;
        field_8370 = 0;
        for (let var1 = field_8384.getFirst(); var1 !== undefined; var1 = field_8384.getNext()) {
            (var1 as typeof var1 & { mainLogic: () => void }).mainLogic();
            field_8385 += (var1 as typeof var1 & { method_5975: () => number }).method_5975();
            field_8370 += (var1 as typeof var1 & { method_5961: () => number }).method_5961();
        }
        if (ParticleManager.#field_8377 === null) {
            const var2 = field_8375!.service() && MaterialManager.hasMaterials();
            if (var2) {
                ParticleManager.#field_8376 = field_8375!.method_5962();
                field_8370 = field_8375!.method_5961();
                const var3 = field_8375!.method_5963();
                ParticleManager.#field_8377 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_8376);
                for (let var4 = 0; var4 < ParticleManager.#field_8376; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_5852();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_5853();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_5855();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_5859() * 50) / 64;
                        const var13 = (var5.method_5860() * 50) / 64;
                        const var14 = var5.method_5857();
                        const var15 = var5.method_5858();
                        const var16 = var5.method_5548() * 4;
                        const var17 = var5.method_5549() * 4;
                        let var18 = var5.method_5546();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_5848() * 4 * 50) / 1048576;
                        const var20 = (var5.method_5849() * 4 * 50) / 1048576;
                        let var21 = var5.method_5541();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_5851();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_5850() !== ParticleConstants.field_7425) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_5862() * 50;
                        const var24 = var5.method_5863() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_5542()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_5547()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_5856()) / 100;
                            var28 = (var15 * var5.method_5553()) / 100;
                        }
                        ParticleManager.#field_8377[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_7430: var5.method_5844(),
                            field_7431: var5.method_5845(),
                            field_7432: var5.method_5846(),
                            field_7433: var5.method_5847(),
                            field_7434: var12,
                            field_7435: var13,
                            field_7436: var5.method_5538(),
                            field_7437: var14,
                            field_7438: var15,
                            field_7439: var19,
                            field_7440: var20,
                            field_7441: var21,
                            field_7442: var25,
                            field_7443: var5.method_5850(),
                            field_7444: var22,
                            field_7445: var16,
                            field_7446: var17,
                            field_7447: var18,
                            field_7448: var26,
                            field_7449: var7,
                            field_7450: var9,
                            field_7451: var5.method_5854(),
                            field_7452: var11,
                            field_7453: var27,
                            field_7454: var28,
                            textureID: var5.getMaterial(),
                            field_7455: var5.method_5861(),
                            field_7456: var5.method_5867(),
                            field_7457: var5.method_5868(),
                            field_7458: var23,
                            field_7459: var24,
                            field_7460: var5.method_5864(),
                            field_7461: var5.method_5865(),
                            field_7462: var5.method_5866(),
                            field_7429: var5.method_5869()
                        });
                    }
                }
                ParticleManager.#field_8378 = field_8375!.method_5964();
                const var29 = field_8375!.method_5965();
                ParticleManager.#field_8379 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_8378);
                for (let var30 = 0; var30 < ParticleManager.#field_8378; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_5922();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_8379[var30] = ParticleEffectorTemplate({
                            myID: var30,
                            field_7698: var32,
                            field_7701: var31.method_5923()
                        });
                    }
                }
                field_8375!.destroy();
                field_8375 = null;
            }
        }
    }
}

// 854 obf: f.dky.k
const field_8381 = ParticleManager.field_7743;
// 854 obf: f.dky.s
let field_8382 = 0;
// 854 obf: f.dky.m
const field_8383 = new Array<Particle>(field_8381);
// 854 obf: f.dky.n
const field_8384 = new IndexedList();
// 854 obf: f.dky.p
let field_8385 = 0;
// 854 obf: f.dky.e
field_8370 = 0;
// 854 obf: f.dky.q
const field_8386 = new Uint32Array(field_8381);
// 854 obf: f.dky.j
let field_8387 = 0;
