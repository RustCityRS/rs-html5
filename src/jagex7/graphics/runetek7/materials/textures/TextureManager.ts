import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RGBAImage } from '../../../../image/RGBAImage';
import { class_102 } from '../../../../unidentified/class_102';
import { class_11 } from '../../../../unidentified/class_11';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 831 obf: bootstrap.bvr.m
let method_4382: (
    arg0: number,
    arg1: number,
    arg2: boolean
) => { field_1336: ArrayBuffer; field_1337: boolean; width: number; height: number } | null | undefined;

// 831 obf: bootstrap.bvr.a
let field_4887: {
    // 831 obf: bootstrap._mgu
    method_435: () => boolean;
};

// 831 obf: bootstrap.bvr.j
// 831 obf: bootstrap.bvr
export class TextureManager {
    // 831 obf: bootstrap.bvr.s
    static #field_4888: {
        // 831 obf: bootstrap._uap
        method_667: (arg0: unknown) => boolean;

        // 831 obf: bootstrap._uau
        method_834: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };

    // 831 obf: bootstrap.bvr.g
    static #field_4889: unknown;

    // 831 obf: bootstrap.bvr.e
    static #field_4890: unknown;

    // 831 obf: bootstrap.bvr.o
    static #field_4891: unknown;

    // 831 obf: bootstrap.bvr.c
    static #field_4892 = false;

    // 831 obf: bootstrap.bvr.q
    static #field_4894: unknown;

    // 831 obf: bootstrap.bvr.k
    static readonly #field_4895 = new LRUCache<Texture2D>({
        // 831 obf: bootstrap.bvr._qn
        cacheSize: 8388608,

        // 831 obf: bootstrap.bvr._qr
        method_158(arg0: Texture2D): void {
            arg0.method_417();
        },

        // 831 obf: bootstrap.bvr._qs
        method_157(arg0: Texture2D): void {
            arg0.method_418();
        }
    });

    private constructor() {}

    // 831 obf: bootstrap.bvr._mgu
    static method_435(): boolean {
        return TextureManager.#field_4892;
    }

    // 831 obf: bootstrap.bvr._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: { method_435: () => boolean };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: {
            // 831 obf: bootstrap._uap
            method_667: (arg0: unknown) => boolean;

            // 831 obf: bootstrap._uau
            method_834: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 831 obf: bootstrap._cqw
        field_1333: unknown;
        // 831 obf: bootstrap._cqy
        field_1334: unknown;
        // 831 obf: bootstrap._cra
        field_1335: unknown;
        // 831 obf: bootstrap._eqm
        textureFloatSupported: boolean;
    }): void {
        if (arg0.field_936 !== undefined) {
            field_4887 = arg0.field_936;
            TextureManager.#field_4888 = arg0.js5ResourceProvider;
            TextureManager.#field_4889 = arg0.field_1333;
            TextureManager.#field_4890 = arg0.field_1334;
            TextureManager.#field_4891 = arg0.field_1335;
            TextureManager.#field_4892 = field_4887.method_435();
        } else {
            TextureManager.#field_4892 = arg0.textureFloatSupported;
        }
        (TextureAtlasManager.method_21 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_21)({
            field_936: field_4887,
            field_1252: TextureManager,
            field_1330: TextureAtlasesInfo
        });
        (RGBAImage.method_21 as ((arg0: unknown) => void) & typeof RGBAImage.method_21)({
            field_936: field_4887,
            field_1252: TextureManager,
            js5ResourceProvider: TextureManager.#field_4888,
            field_1325: class_11
        });
    }

    // 831 obf: bootstrap.bvr.h
    // 831 obf: bootstrap.bvr._pva
    static method_767(arg0: number, arg1: number, arg2: boolean): {} | null {
        const var1 = arg0 + (arg2 ? 1 : 0) * Math.pow(2, 35);
        const var2 = TextureManager.#field_4895.find(var1);
        if (var2 !== null) {
            return var2;
        } else {
            const var3 = method_4382(arg0, arg1, arg2);
            if (var3 !== null) {
                if (arg2 && !var3!.field_1337) {
                    throw new Error('752 ' + arg0 + '752 ');
                }
                const var4 = new (
                    Texture2D as (new (
                        arg0: typeof field_4887,
                        arg1: number,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean,
                        arg7: boolean
                    ) => Texture2D) &
                        typeof Texture2D
                )(field_4887, arg1, arg1, var3!.field_1336, true, true, true, var3!.field_1337);
                TextureManager.#field_4895.put(var4, var3!.width * var3!.height, var1);
                return var4;
            } else {
                return null;
            }
        }
    }

    // 831 obf: bootstrap.bvr.n
    // 831 obf: bootstrap.bvr._tzy
    static method_835(arg0: number, arg1: ({ field_1336: ArrayBuffer } | null | undefined)[]): class_102 | null {
        if (!MaterialManager.method_755()) {
            return null;
        }
        const var1 = MaterialManager.method_756(arg0);
        if (var1 === undefined) {
            throw new Error('753 ' + arg0);
        }
        const var2 = var1.method_744();
        let var3 = true;
        const var4 = var1.getSize();
        for (let var5 = 0; var5 < 6; var5++) {
            const var6 = var1.method_738(var5);
            if (var6 === -1) {
                throw new Error('754 ');
            }
            if (arg1[var5] === null || arg1[var5] === undefined) {
                arg1[var5] = method_4382(var6, var4, var2);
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
            var7[var8] = arg1[var8]!.field_1336;
        }
        return new (
            class_102 as (new (arg0: typeof field_4887, arg1: number, arg2: number, arg3: typeof var7, arg4: boolean) => class_102) &
                typeof class_102
        )(field_4887, var4, var4, var7, false);
    }

    // 831 obf: bootstrap.bvr._uac
    static method_836(
        arg0: number,
        arg1: number,
        arg2: boolean
    ): { field_1336: ArrayBuffer; field_1337: boolean; width: number; height: number } | null | undefined {
        if (!TextureManager.#field_4888.method_667(TextureManager.#field_4889)) {
            return null;
        }
        const var1 = TextureManager.#field_4888.method_834(TextureManager.#field_4889, arg0, 0, Priority.LOW);
        let var2: boolean | undefined = undefined;
        if (arg2 && field_4887.method_435()) {
            var2 = TextureManager.#field_4888.method_834(TextureManager.#field_4890, arg0, 0, Priority.LOW);
        }
        if (var1 === undefined) {
            return undefined;
        }
        if (!var1 || var2 === false) {
            return null;
        }
        const var3 = TextureManager.#field_4888.getFile(TextureManager.#field_4889, arg0, 0, Js5FetchPriority.COPY);
        let var4 = var3.getData();
        let var5 = false;
        if (var2) {
            const var6 = TextureManager.#field_4888.getFile(TextureManager.#field_4890, arg0, 0, Js5FetchPriority.COPY);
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
            field_1336: var4,
            field_1337: var5,
            width: arg1,
            height: arg1
        };
    }

    // 831 obf: bootstrap.bvr._sg
    // 831 obf: bootstrap.bvr.d
    static method_434(): void {
        TextureAtlasManager.method_434();
        RGBAImage.method_434();
    }

    // 831 obf: bootstrap.bvr._iv
    // 831 obf: bootstrap.bvr.r
    static mainDraw(): void {
        TextureAtlasManager.mainDraw();
        RGBAImage.mainDraw();
        TextureManager.#field_4895.method_160(100);
    }

    // 831 obf: bootstrap.bvr._jzg
    // 831 obf: bootstrap.bvr.i
    static method_779(): void {
        TextureAtlasManager.method_779();
    }
}

// 831 obf: bootstrap.bvr.m
method_4382 = TextureManager.method_836;
