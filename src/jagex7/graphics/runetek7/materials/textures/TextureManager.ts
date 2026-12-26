import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RGBAImage } from '../../../../image/RGBAImage';
import { class_111 } from '../../../../unidentified/class_111';
import { class_1 } from '../../../../unidentified/class_1';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 822 obf: bootstrap.cz.k
let method_4228: (
    arg0: number,
    arg1: number,
    arg2: boolean
) => { field_683: ArrayBuffer; field_684: boolean; width: number; height: number } | null | undefined;

// 822 obf: bootstrap.cz.s
let field_4571: {
    // 822 obf: bootstrap._mao
    method_158: () => boolean;
};

// 822 obf: bootstrap.cz.i
// 822 obf: bootstrap.cz
export class TextureManager {
    // 822 obf: bootstrap.cz.n
    static #field_4572: {
        // 822 obf: bootstrap._tql
        method_144: (arg0: unknown) => boolean;

        // 822 obf: bootstrap._tqo
        method_581: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };

    // 822 obf: bootstrap.cz.d
    static #field_4573: unknown;

    // 822 obf: bootstrap.cz.c
    static #field_4574: unknown;

    // 822 obf: bootstrap.cz.o
    static #field_4575: unknown;

    // 822 obf: bootstrap.cz.r
    static #field_4576 = false;

    // 822 obf: bootstrap.cz.q
    static #field_4578: unknown;

    // 822 obf: bootstrap.cz.j
    static readonly #field_4579 = new LRUCache<Texture2D>({
        // 822 obf: bootstrap.cz._qc
        cacheSize: 8388608,

        // 822 obf: bootstrap.cz._qd
        method_484(arg0: Texture2D): void {
            arg0.method_155();
        },

        // 822 obf: bootstrap.cz._qe
        method_483(arg0: Texture2D): void {
            arg0.method_156();
        }
    });

    private constructor() {}

    // 822 obf: bootstrap.cz._mao
    static method_158(): boolean {
        return TextureManager.#field_4576;
    }

    // 822 obf: bootstrap.cz._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: { method_158: () => boolean };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: {
            // 822 obf: bootstrap._tql
            method_144: (arg0: unknown) => boolean;

            // 822 obf: bootstrap._tqo
            method_581: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 822 obf: bootstrap._cqc
        field_680: unknown;
        // 822 obf: bootstrap._cqd
        field_681: unknown;
        // 822 obf: bootstrap._cqg
        field_682: unknown;
        // 822 obf: bootstrap._epx
        textureFloatSupported: boolean;
    }): void {
        if (arg0.field_236 !== undefined) {
            field_4571 = arg0.field_236;
            TextureManager.#field_4572 = arg0.js5ResourceProvider;
            TextureManager.#field_4573 = arg0.field_680;
            TextureManager.#field_4574 = arg0.field_681;
            TextureManager.#field_4575 = arg0.field_682;
            TextureManager.#field_4576 = field_4571.method_158();
        } else {
            TextureManager.#field_4576 = arg0.textureFloatSupported;
        }
        (TextureAtlasManager.method_1 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_1)({
            field_236: field_4571,
            field_241: TextureManager,
            field_382: TextureAtlasesInfo
        });
        (RGBAImage.method_1 as ((arg0: unknown) => void) & typeof RGBAImage.method_1)({
            field_236: field_4571,
            field_241: TextureManager,
            js5ResourceProvider: TextureManager.#field_4572,
            field_673: class_1
        });
    }

    // 822 obf: bootstrap.cz.e
    // 822 obf: bootstrap.cz._pnt
    static method_180(arg0: number, arg1: number, arg2: boolean): {} | null {
        const var1 = arg0 + (arg2 ? 1 : 0) * Math.pow(2, 35);
        const var2 = TextureManager.#field_4579.find(var1);
        if (var2 !== null) {
            return var2;
        } else {
            const var3 = method_4228(arg0, arg1, arg2);
            if (var3 !== null) {
                if (arg2 && !var3!.field_684) {
                    throw new Error('1490 ' + arg0 + '1490 ');
                }
                const var4 = new (
                    Texture2D as (new (
                        arg0: typeof field_4571,
                        arg1: number,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean,
                        arg7: boolean
                    ) => Texture2D) &
                        typeof Texture2D
                )(field_4571, arg1, arg1, var3!.field_683, true, true, true, var3!.field_684);
                TextureManager.#field_4579.put(var4, var3!.width * var3!.height, var1);
                return var4;
            } else {
                return null;
            }
        }
    }

    // 822 obf: bootstrap.cz.g
    // 822 obf: bootstrap.cz._tpw
    static method_582(arg0: number, arg1: ({ field_683: ArrayBuffer } | null | undefined)[]): class_111 | null {
        if (!MaterialManager.method_194()) {
            return null;
        }
        const var1 = MaterialManager.method_195(arg0);
        if (var1 === undefined) {
            throw new Error('1491 ' + arg0);
        }
        const var2 = var1.method_106();
        let var3 = true;
        const var4 = var1.getSize();
        for (let var5 = 0; var5 < 6; var5++) {
            const var6 = var1.method_100(var5);
            if (var6 === -1) {
                throw new Error('1492 ');
            }
            if (arg1[var5] === null || arg1[var5] === undefined) {
                arg1[var5] = method_4228(var6, var4, var2);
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
            var7[var8] = arg1[var8]!.field_683;
        }
        return new (
            class_111 as (new (arg0: typeof field_4571, arg1: number, arg2: number, arg3: typeof var7, arg4: boolean) => class_111) &
                typeof class_111
        )(field_4571, var4, var4, var7, false);
    }

    // 822 obf: bootstrap.cz._tqa
    static method_583(
        arg0: number,
        arg1: number,
        arg2: boolean
    ): { field_683: ArrayBuffer; field_684: boolean; width: number; height: number } | null | undefined {
        if (!TextureManager.#field_4572.method_144(TextureManager.#field_4573)) {
            return null;
        }
        const var1 = TextureManager.#field_4572.method_581(TextureManager.#field_4573, arg0, 0, Priority.LOW);
        let var2: boolean | undefined = undefined;
        if (arg2 && field_4571.method_158()) {
            var2 = TextureManager.#field_4572.method_581(TextureManager.#field_4574, arg0, 0, Priority.LOW);
        }
        if (var1 === undefined) {
            return undefined;
        }
        if (!var1 || var2 === false) {
            return null;
        }
        const var3 = TextureManager.#field_4572.getFile(TextureManager.#field_4573, arg0, 0, Js5FetchPriority.COPY);
        let var4 = var3.getData();
        let var5 = false;
        if (var2) {
            const var6 = TextureManager.#field_4572.getFile(TextureManager.#field_4574, arg0, 0, Js5FetchPriority.COPY);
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
            field_683: var4,
            field_684: var5,
            width: arg1,
            height: arg1
        };
    }

    // 822 obf: bootstrap.cz._rt
    // 822 obf: bootstrap.cz.m
    static method_196(): void {
        TextureAtlasManager.method_196();
        RGBAImage.method_196();
    }

    // 822 obf: bootstrap.cz._jf
    // 822 obf: bootstrap.cz.h
    static mainDraw(): void {
        TextureAtlasManager.mainDraw();
        RGBAImage.mainDraw();
        TextureManager.#field_4579.method_486(100);
    }

    // 822 obf: bootstrap.cz._jto
    // 822 obf: bootstrap.cz.a
    static method_192(): void {
        TextureAtlasManager.method_192();
    }
}

// 822 obf: bootstrap.cz.k
method_4228 = TextureManager.method_583;
