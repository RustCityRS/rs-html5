import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RGBAImage } from '../../../../image/RGBAImage';
import { class_5 } from '../../../../unidentified/class_5';
import { class_29 } from '../../../../unidentified/class_29';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 780 obf: bootstrap.beb.c
let method_4261: (
    arg0: number,
    arg1: number,
    arg2: boolean
) => { field_1076: ArrayBuffer; field_1077: boolean; width: number; height: number } | null | undefined;

// 780 obf: bootstrap.beb.n
let field_4801: {
    // 780 obf: bootstrap._lqt
    method_608: () => boolean;
};

// 780 obf: bootstrap.beb.f
// 780 obf: bootstrap.beb
export class TextureManager {
    // 780 obf: bootstrap.beb.i
    static #field_4802: {
        // 780 obf: bootstrap._srb
        method_536: (arg0: unknown) => boolean;

        // 780 obf: bootstrap._srg
        method_539: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };

    // 780 obf: bootstrap.beb.a
    static #field_4803: unknown;

    // 780 obf: bootstrap.beb.o
    static #field_4804: unknown;

    // 780 obf: bootstrap.beb.j
    static #field_4805: unknown;

    // 780 obf: bootstrap.beb.m
    static #field_4806 = false;

    // 780 obf: bootstrap.beb.p
    static #field_4808: unknown;

    // 780 obf: bootstrap.beb.g
    static readonly #field_4809 = new LRUCache<Texture2D>({
        // 780 obf: bootstrap.beb._qb
        cacheSize: 8388608,

        // 780 obf: bootstrap.beb._qd
        method_527(arg0: Texture2D): void {
            arg0.method_574();
        },

        // 780 obf: bootstrap.beb._qe
        method_526(arg0: Texture2D): void {
            arg0.method_582();
        }
    });

    private constructor() {}

    // 780 obf: bootstrap.beb._lqt
    static method_608(): boolean {
        return TextureManager.#field_4806;
    }

    // 780 obf: bootstrap.beb._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: { method_608: () => boolean };
        // 780 obf: bootstrap._bo
        js5ResourceProvider: {
            // 780 obf: bootstrap._srb
            method_536: (arg0: unknown) => boolean;

            // 780 obf: bootstrap._srg
            method_539: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 780 obf: bootstrap._cou
        field_1073: unknown;
        // 780 obf: bootstrap._cow
        field_1074: unknown;
        // 780 obf: bootstrap._coz
        field_1075: unknown;
        // 780 obf: bootstrap._elm
        textureFloatSupported: boolean;
    }): void {
        if (arg0.field_266 !== undefined) {
            field_4801 = arg0.field_266;
            TextureManager.#field_4802 = arg0.js5ResourceProvider;
            TextureManager.#field_4803 = arg0.field_1073;
            TextureManager.#field_4804 = arg0.field_1074;
            TextureManager.#field_4805 = arg0.field_1075;
            TextureManager.#field_4806 = field_4801.method_608();
        } else {
            TextureManager.#field_4806 = arg0.textureFloatSupported;
        }
        (TextureAtlasManager.method_7 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_7)({
            field_266: field_4801,
            field_926: TextureManager,
            field_1070: TextureAtlasesInfo
        });
        (RGBAImage.method_7 as ((arg0: unknown) => void) & typeof RGBAImage.method_7)({
            field_266: field_4801,
            field_926: TextureManager,
            js5ResourceProvider: TextureManager.#field_4802,
            field_1063: class_5
        });
    }

    // 780 obf: bootstrap.beb.b
    // 780 obf: bootstrap.beb._oyw
    static method_242(arg0: number, arg1: number, arg2: boolean): {} | null {
        const var1 = arg0 + (arg2 ? 1 : 0) * Math.pow(2, 35);
        const var2 = TextureManager.#field_4809.find(var1);
        if (var2 !== null) {
            return var2;
        } else {
            const var3 = method_4261(arg0, arg1, arg2);
            if (var3 !== null) {
                if (arg2 && !var3!.field_1077) {
                    throw new Error('1345 ' + arg0 + '1345 ');
                }
                const var4 = new (
                    Texture2D as (new (
                        arg0: typeof field_4801,
                        arg1: number,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean,
                        arg7: boolean
                    ) => Texture2D) &
                        typeof Texture2D
                )(field_4801, arg1, arg1, var3!.field_1076, true, true, true, var3!.field_1077);
                TextureManager.#field_4809.put(var4, var3!.width * var3!.height, var1);
                return var4;
            } else {
                return null;
            }
        }
    }

    // 780 obf: bootstrap.beb.e
    // 780 obf: bootstrap.beb._sqk
    static method_979(arg0: number, arg1: ({ field_1076: ArrayBuffer } | null | undefined)[]): class_29 | null {
        if (!MaterialManager.method_831()) {
            return null;
        }
        const var1 = MaterialManager.method_801(arg0);
        if (var1 === undefined) {
            throw new Error('1346 ' + arg0);
        }
        const var2 = var1.method_822();
        let var3 = true;
        const var4 = var1.getSize();
        for (let var5 = 0; var5 < 6; var5++) {
            const var6 = var1.method_816(var5);
            if (var6 === -1) {
                throw new Error('1347 ');
            }
            if (arg1[var5] === null || arg1[var5] === undefined) {
                arg1[var5] = method_4261(var6, var4, var2);
                if (arg1[var5] === null) {
                    var3 = false;
                }
            }
        }
        if (!var3) {
            return null;
        }
        const var7 = new Array<ArrayBuffer>(6);
        for (let var8 = 0; var8 < 6; var8++) {
            var7[var8] = arg1[var8]!.field_1076;
        }
        return new (
            class_29 as (new (arg0: typeof field_4801, arg1: number, arg2: number, arg3: typeof var7, arg4: boolean) => class_29) &
                typeof class_29
        )(field_4801, var4, var4, var7, false);
    }

    // 780 obf: bootstrap.beb._sqm
    static method_980(
        arg0: number,
        arg1: number,
        arg2: boolean
    ): { field_1076: ArrayBuffer; field_1077: boolean; width: number; height: number } | null | undefined {
        if (!TextureManager.#field_4802.method_536(TextureManager.#field_4803)) {
            return null;
        }
        const var1 = TextureManager.#field_4802.method_539(TextureManager.#field_4803, arg0, 0, Priority.LOW);
        let var2: boolean | undefined = undefined;
        if (arg2 && field_4801.method_608()) {
            var2 = TextureManager.#field_4802.method_539(TextureManager.#field_4804, arg0, 0, Priority.LOW);
        }
        if (var1 === undefined) {
            return undefined;
        }
        if (!var1 || var2 === false) {
            return null;
        }
        const var3 = TextureManager.#field_4802.getFile(TextureManager.#field_4803, arg0, 0, Js5FetchPriority.COPY);
        let var4 = var3.getData();
        let var5 = false;
        if (var2) {
            const var6 = TextureManager.#field_4802.getFile(TextureManager.#field_4804, arg0, 0, Js5FetchPriority.COPY);
            const var7 = new Uint8Array(var6.getData());
            const var8 = new Uint8Array(var4);
            const var9 = new Float32Array(arg1 * arg1 * 4);
            const var10 = 0;
            const var11 = arg1 * arg1;
            for (let var12 = 0; var12 < var11; var12++) {
                const var13 = var8[var12 * 4 + 0];
                const var14 = var8[var12 * 4 + 1];
                const var15 = var8[var12 * 4 + 2];
                const var16 = var8[var12 * 4 + 3];
                const var17 = var7[var12 * 4 + 2];
                const var18 = 1 + (31 * var17) / 255;
                var9[var12 * 4 + 0] = (var13 * var18) / 255;
                var9[var12 * 4 + 1] = (var14 * var18) / 255;
                var9[var12 * 4 + 2] = (var15 * var18) / 255;
                var9[var12 * 4 + 3] = var16 / 255;
            }
            var4 = var9.buffer;
            var5 = true;
        }
        return {
            field_1076: var4,
            field_1077: var5,
            width: arg1,
            height: arg1
        };
    }

    // 780 obf: bootstrap.beb._rn
    // 780 obf: bootstrap.beb.d
    static method_567(): void {
        TextureAtlasManager.method_567();
        RGBAImage.method_567();
    }

    // 780 obf: bootstrap.beb._ij
    // 780 obf: bootstrap.beb.h
    static mainDraw(): void {
        TextureAtlasManager.mainDraw();
        RGBAImage.mainDraw();
        TextureManager.#field_4809.method_529(100);
    }

    // 780 obf: bootstrap.beb._jmg
    // 780 obf: bootstrap.beb.k
    static method_763(): void {
        TextureAtlasManager.method_763();
    }
}

// 780 obf: bootstrap.beb.c
method_4261 = TextureManager.method_980;
