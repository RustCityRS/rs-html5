import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RGBAImage } from '../../../../image/RGBAImage';
import { class_126 } from '../../../../unidentified/class_126';
import { class_73 } from '../../../../unidentified/class_73';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 789 obf: bootstrap.bhc.c
let method_4279: (
    arg0: number,
    arg1: number,
    arg2: boolean
) => { field_872: ArrayBuffer; field_873: boolean; width: number; height: number } | null | undefined;

// 789 obf: bootstrap.bhc.n
let field_4697: {
    // 789 obf: bootstrap._lvd
    method_171: () => boolean;
};

// 789 obf: bootstrap.bhc.f
// 789 obf: bootstrap.bhc
export class TextureManager {
    // 789 obf: bootstrap.bhc.j
    static #field_4698: {
        // 789 obf: bootstrap._tci
        method_129: (arg0: unknown) => boolean;

        // 789 obf: bootstrap._tck
        method_858: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };

    // 789 obf: bootstrap.bhc.b
    static #field_4699: unknown;

    // 789 obf: bootstrap.bhc.r
    static #field_4700: unknown;

    // 789 obf: bootstrap.bhc.k
    static #field_4701: unknown;

    // 789 obf: bootstrap.bhc.h
    static #field_4702 = false;

    // 789 obf: bootstrap.bhc.o
    static #field_4704: unknown;

    // 789 obf: bootstrap.bhc.g
    static readonly #field_4705 = new LRUCache<Texture2D>({
        // 789 obf: bootstrap.bhc._pz
        cacheSize: 8388608,

        // 789 obf: bootstrap.bhc._qb
        method_586(arg0: Texture2D): void {
            arg0.method_166();
        },

        // 789 obf: bootstrap.bhc._qc
        method_585(arg0: Texture2D): void {
            arg0.method_167();
        }
    });

    private constructor() {}

    // 789 obf: bootstrap.bhc._lvd
    static method_171(): boolean {
        return TextureManager.#field_4702;
    }

    // 789 obf: bootstrap.bhc._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: { method_171: () => boolean };
        // 789 obf: bootstrap._bk
        js5ResourceProvider: {
            // 789 obf: bootstrap._tci
            method_129: (arg0: unknown) => boolean;

            // 789 obf: bootstrap._tck
            method_858: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 789 obf: bootstrap._cpl
        field_869: unknown;
        // 789 obf: bootstrap._cpn
        field_870: unknown;
        // 789 obf: bootstrap._cpp
        field_871: unknown;
        // 789 obf: bootstrap._eng
        textureFloatSupported: boolean;
    }): void {
        if (arg0.field_259 !== undefined) {
            field_4697 = arg0.field_259;
            TextureManager.#field_4698 = arg0.js5ResourceProvider;
            TextureManager.#field_4699 = arg0.field_869;
            TextureManager.#field_4700 = arg0.field_870;
            TextureManager.#field_4701 = arg0.field_871;
            TextureManager.#field_4702 = field_4697.method_171();
        } else {
            TextureManager.#field_4702 = arg0.textureFloatSupported;
        }
        (TextureAtlasManager.method_27 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_27)({
            field_259: field_4697,
            field_264: TextureManager,
            field_720: TextureAtlasesInfo
        });
        (RGBAImage.method_27 as ((arg0: unknown) => void) & typeof RGBAImage.method_27)({
            field_259: field_4697,
            field_264: TextureManager,
            js5ResourceProvider: TextureManager.#field_4698,
            field_537: class_73
        });
    }

    // 789 obf: bootstrap.bhc.m
    // 789 obf: bootstrap.bhc._pfv
    static method_195(arg0: number, arg1: number, arg2: boolean): {} | null {
        const var1 = arg0 + (arg2 ? 1 : 0) * Math.pow(2, 35);
        const var2 = TextureManager.#field_4705.find(var1);
        if (var2 !== null) {
            return var2;
        } else {
            const var3 = method_4279(arg0, arg1, arg2);
            if (var3 !== null) {
                if (arg2 && !var3!.field_873) {
                    throw new Error('1173 ' + arg0 + '1173 ');
                }
                const var4 = new (
                    Texture2D as (new (
                        arg0: typeof field_4697,
                        arg1: number,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean,
                        arg7: boolean
                    ) => Texture2D) &
                        typeof Texture2D
                )(field_4697, arg1, arg1, var3!.field_872, true, true, true, var3!.field_873);
                TextureManager.#field_4705.put(var4, var3!.width * var3!.height, var1);
                return var4;
            } else {
                return null;
            }
        }
    }

    // 789 obf: bootstrap.bhc.e
    // 789 obf: bootstrap.bhc._tbu
    static method_859(arg0: number, arg1: ({ field_872: ArrayBuffer } | null | undefined)[]): class_126 | null {
        if (!MaterialManager.method_140()) {
            return null;
        }
        const var1 = MaterialManager.method_141(arg0);
        if (var1 === undefined) {
            throw new Error('1174 ' + arg0);
        }
        const var2 = var1.method_120();
        let var3 = true;
        const var4 = var1.getSize();
        for (let var5 = 0; var5 < 6; var5++) {
            const var6 = var1.method_114(var5);
            if (var6 === -1) {
                throw new Error('1175 ');
            }
            if (arg1[var5] === null || arg1[var5] === undefined) {
                arg1[var5] = method_4279(var6, var4, var2);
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
            var7[var8] = arg1[var8]!.field_872;
        }
        return new (
            class_126 as (new (arg0: typeof field_4697, arg1: number, arg2: number, arg3: typeof var7, arg4: boolean) => class_126) &
                typeof class_126
        )(field_4697, var4, var4, var7, false);
    }

    // 789 obf: bootstrap.bhc._tbw
    static method_860(
        arg0: number,
        arg1: number,
        arg2: boolean
    ): { field_872: ArrayBuffer; field_873: boolean; width: number; height: number } | null | undefined {
        if (!TextureManager.#field_4698.method_129(TextureManager.#field_4699)) {
            return null;
        }
        const var1 = TextureManager.#field_4698.method_858(TextureManager.#field_4699, arg0, 0, Priority.LOW);
        let var2: boolean | undefined = undefined;
        if (arg2 && field_4697.method_171()) {
            var2 = TextureManager.#field_4698.method_858(TextureManager.#field_4700, arg0, 0, Priority.LOW);
        }
        if (var1 === undefined) {
            return undefined;
        }
        if (!var1 || var2 === false) {
            return null;
        }
        const var3 = TextureManager.#field_4698.getFile(TextureManager.#field_4699, arg0, 0, Js5FetchPriority.COPY);
        let var4 = var3.getData();
        let var5 = false;
        if (var2) {
            const var6 = TextureManager.#field_4698.getFile(TextureManager.#field_4700, arg0, 0, Js5FetchPriority.COPY);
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
            field_872: var4,
            field_873: var5,
            width: arg1,
            height: arg1
        };
    }

    // 789 obf: bootstrap.bhc._rm
    // 789 obf: bootstrap.bhc.d
    static method_142(): void {
        TextureAtlasManager.method_142();
        RGBAImage.method_142();
    }

    // 789 obf: bootstrap.bhc._it
    // 789 obf: bootstrap.bhc.a
    static mainDraw(): void {
        TextureAtlasManager.mainDraw();
        RGBAImage.mainDraw();
        TextureManager.#field_4705.method_588(100);
    }

    // 789 obf: bootstrap.bhc._jow
    // 789 obf: bootstrap.bhc.i
    static method_208(): void {
        TextureAtlasManager.method_208();
    }
}

// 789 obf: bootstrap.bhc.c
method_4279 = TextureManager.method_860;
