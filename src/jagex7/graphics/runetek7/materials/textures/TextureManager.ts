import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RGBAImage } from '../../../../image/RGBAImage';
import { class_12 } from '../../../../unidentified/class_12';
import { class_3 } from '../../../../unidentified/class_3';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 783 obf: bootstrap.bwr.o
let method_4267: (
    arg0: number,
    arg1: number,
    arg2: boolean
) => { field_1213: ArrayBuffer; field_1214: boolean; width: number; height: number } | null | undefined;

// 783 obf: bootstrap.bwr.b
let field_4750: {
    // 783 obf: bootstrap._lqd
    method_173: () => boolean;
};

// 783 obf: bootstrap.bwr.g
// 783 obf: bootstrap.bwr
export class TextureManager {
    // 783 obf: bootstrap.bwr.r
    static #field_4751: {
        // 783 obf: bootstrap._srz
        method_307: (arg0: unknown) => boolean;

        // 783 obf: bootstrap._ssf
        method_582: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };

    // 783 obf: bootstrap.bwr.j
    static #field_4752: unknown;

    // 783 obf: bootstrap.bwr.i
    static #field_4753: unknown;

    // 783 obf: bootstrap.bwr.e
    static #field_4754: unknown;

    // 783 obf: bootstrap.bwr.m
    static #field_4755 = false;

    // 783 obf: bootstrap.bwr.q
    static #field_4757: unknown;

    // 783 obf: bootstrap.bwr.h
    static readonly #field_4758 = new LRUCache<Texture2D>({
        // 783 obf: bootstrap.bwr._qb
        cacheSize: 8388608,

        // 783 obf: bootstrap.bwr._qc
        method_432(arg0: Texture2D): void {
            arg0.method_65();
        },

        // 783 obf: bootstrap.bwr._qd
        method_431(arg0: Texture2D): void {
            arg0.method_66();
        }
    });

    private constructor() {}

    // 783 obf: bootstrap.bwr._lqd
    static method_173(): boolean {
        return TextureManager.#field_4755;
    }

    // 783 obf: bootstrap.bwr._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: { method_173: () => boolean };
        // 783 obf: bootstrap._bi
        js5ResourceProvider: {
            // 783 obf: bootstrap._srz
            method_307: (arg0: unknown) => boolean;

            // 783 obf: bootstrap._ssf
            method_582: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 783 obf: bootstrap._coh
        field_1210: unknown;
        // 783 obf: bootstrap._coj
        field_1211: unknown;
        // 783 obf: bootstrap._coq
        field_1212: unknown;
        // 783 obf: bootstrap._ekv
        textureFloatSupported: boolean;
    }): void {
        if (arg0.field_159 !== undefined) {
            field_4750 = arg0.field_159;
            TextureManager.#field_4751 = arg0.js5ResourceProvider;
            TextureManager.#field_4752 = arg0.field_1210;
            TextureManager.#field_4753 = arg0.field_1211;
            TextureManager.#field_4754 = arg0.field_1212;
            TextureManager.#field_4755 = field_4750.method_173();
        } else {
            TextureManager.#field_4755 = arg0.textureFloatSupported;
        }
        (TextureAtlasManager.method_1 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_1)({
            field_159: field_4750,
            field_938: TextureManager,
            field_1207: TextureAtlasesInfo
        });
        (RGBAImage.method_1 as ((arg0: unknown) => void) & typeof RGBAImage.method_1)({
            field_159: field_4750,
            field_938: TextureManager,
            js5ResourceProvider: TextureManager.#field_4751,
            field_1173: class_3
        });
    }

    // 783 obf: bootstrap.bwr.n
    // 783 obf: bootstrap.bwr._oye
    static method_749(arg0: number, arg1: number, arg2: boolean): {} | null {
        const var1 = arg0 + (arg2 ? 1 : 0) * Math.pow(2, 35);
        const var2 = TextureManager.#field_4758.find(var1);
        if (var2 !== null) {
            return var2;
        } else {
            const var3 = method_4267(arg0, arg1, arg2);
            if (var3 !== null) {
                if (arg2 && !var3!.field_1214) {
                    throw new Error('1629 ' + arg0 + '1629 ');
                }
                const var4 = new (
                    Texture2D as (new (
                        arg0: typeof field_4750,
                        arg1: number,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean,
                        arg7: boolean
                    ) => Texture2D) &
                        typeof Texture2D
                )(field_4750, arg1, arg1, var3!.field_1213, true, true, true, var3!.field_1214);
                TextureManager.#field_4758.put(var4, var3!.width * var3!.height, var1);
                return var4;
            } else {
                return null;
            }
        }
    }

    // 783 obf: bootstrap.bwr.a
    // 783 obf: bootstrap.bwr._srh
    static method_1073(arg0: number, arg1: ({ field_1213: ArrayBuffer } | null | undefined)[]): class_12 | null {
        if (!MaterialManager.method_900()) {
            return null;
        }
        const var1 = MaterialManager.method_901(arg0);
        if (var1 === undefined) {
            throw new Error('1630 ' + arg0);
        }
        const var2 = var1.method_879();
        let var3 = true;
        const var4 = var1.getSize();
        for (let var5 = 0; var5 < 6; var5++) {
            const var6 = var1.method_873(var5);
            if (var6 === -1) {
                throw new Error('1631 ');
            }
            if (arg1[var5] === null || arg1[var5] === undefined) {
                arg1[var5] = method_4267(var6, var4, var2);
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
            var7[var8] = arg1[var8]!.field_1213;
        }
        return new (
            class_12 as (new (arg0: typeof field_4750, arg1: number, arg2: number, arg3: typeof var7, arg4: boolean) => class_12) &
                typeof class_12
        )(field_4750, var4, var4, var7, false);
    }

    // 783 obf: bootstrap.bwr._srj
    static method_1074(
        arg0: number,
        arg1: number,
        arg2: boolean
    ): { field_1213: ArrayBuffer; field_1214: boolean; width: number; height: number } | null | undefined {
        if (!TextureManager.#field_4751.method_307(TextureManager.#field_4752)) {
            return null;
        }
        const var1 = TextureManager.#field_4751.method_582(TextureManager.#field_4752, arg0, 0, Priority.LOW);
        let var2: boolean | undefined = undefined;
        if (arg2 && field_4750.method_173()) {
            var2 = TextureManager.#field_4751.method_582(TextureManager.#field_4753, arg0, 0, Priority.LOW);
        }
        if (var1 === undefined) {
            return undefined;
        }
        if (!var1 || var2 === false) {
            return null;
        }
        const var3 = TextureManager.#field_4751.getFile(TextureManager.#field_4752, arg0, 0, Js5FetchPriority.COPY);
        let var4 = var3.getData();
        let var5 = false;
        if (var2) {
            const var6 = TextureManager.#field_4751.getFile(TextureManager.#field_4753, arg0, 0, Js5FetchPriority.COPY);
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
            field_1213: var4,
            field_1214: var5,
            width: arg1,
            height: arg1
        };
    }

    // 783 obf: bootstrap.bwr._rq
    // 783 obf: bootstrap.bwr.c
    static method_698(): void {
        TextureAtlasManager.method_698();
        RGBAImage.method_698();
    }

    // 783 obf: bootstrap.bwr._io
    // 783 obf: bootstrap.bwr.f
    static mainDraw(): void {
        TextureAtlasManager.mainDraw();
        RGBAImage.mainDraw();
        TextureManager.#field_4758.method_434(100);
    }

    // 783 obf: bootstrap.bwr._jmk
    // 783 obf: bootstrap.bwr.k
    static method_821(): void {
        TextureAtlasManager.method_821();
    }
}

// 783 obf: bootstrap.bwr.o
method_4267 = TextureManager.method_1074;
