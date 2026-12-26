import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { TextureCube } from '../../../../hal/render/textures/TextureCube';
import { RGBAImage } from '../../../../image/RGBAImage';
import { MaterialManager } from '../MaterialManager';
import { SpriteAtlasReference } from '../sprites/SpriteAtlasReference';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 858 obf: bootstrap.bqw.e
let field_2908: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 858 obf: bootstrap.bqw.k
// 858 obf: bootstrap.bqw
export class TextureManager {
    private constructor() {}

    // 858 obf: bootstrap.bqw._mfm
    static readonly isTextureFloatSupported = (): boolean => {
        return field_2920;
    };

    // 858 obf: bootstrap.bqw._bf
    static method_7: (arg0: {
        // 858 obf: bootstrap._bg
        field_33: { isTextureFloatSupported: () => boolean };
        // 858 obf: bootstrap._bi
        js5ResourceProvider: {
            // 858 obf: bootstrap._ubg
            indexReady: (arg0: unknown) => boolean;

            // 858 obf: bootstrap._ubj
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 858 obf: bootstrap._cqr
        texturesDiffusePngJs5: unknown;
        // 858 obf: bootstrap._cqs
        texturesHdrPngJs5: unknown;
        // 858 obf: bootstrap._cqu
        spritesJs5: unknown;
        // 858 obf: bootstrap._enh
        textureFloatSupported: boolean;
    }) => void;

    // 858 obf: bootstrap.bqw._uap
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 858 obf: bootstrap.bqw._uar
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 858 obf: bootstrap.bqw._uau
    static getTextureData: typeof field_2908;

    // 858 obf: bootstrap.bqw._rv
    static mainLogic: () => void;

    // 858 obf: bootstrap.bqw._il
    static mainDraw: () => void;

    // 858 obf: bootstrap.bqw._jxn
    static applyAnisotropicFilter: () => void;
}
// 858 obf: bootstrap.bqw.m
let field_2910: {
    // 858 obf: bootstrap._mfm
    isTextureFloatSupported: () => boolean;
};
// 858 obf: bootstrap.bqw.i
let field_2911: {
    // 858 obf: bootstrap._ubg
    indexReady: (arg0: unknown) => boolean;

    // 858 obf: bootstrap._ubj
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 858 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 858 obf: bootstrap.bqw.q
const field_2912 = 0;
// 858 obf: bootstrap.bqw.a
const field_2913 = 1;
// 858 obf: bootstrap.bqw.d
const field_2914 = 2;
// 858 obf: bootstrap.bqw.h
const field_2915 = 3;
// 858 obf: bootstrap.bqw.y
const field_2916 = 4;
// 858 obf: bootstrap.bqw.v
let field_2917: unknown;
// 858 obf: bootstrap.bqw.t
let field_2918: unknown;
// 858 obf: bootstrap.bqw.s
let field_2919: unknown;
// 858 obf: bootstrap.bqw.b
let field_2920 = false;

// 858 obf: bootstrap.bqw.j
let field_2921: unknown;
// 858 obf: bootstrap.bqw.u
const field_2922 = new LRUCache<Texture2D>({
    // 858 obf: bootstrap.bqw._qf
    cacheSize: 8388608,

    // 858 obf: bootstrap.bqw._qg
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 858 obf: bootstrap.bqw._qh
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 858 obf: bootstrap.bqw.n
const method_3078 = (arg0: {
    // 858 obf: bootstrap._bg
    field_33: { isTextureFloatSupported: () => boolean };
    // 858 obf: bootstrap._bi
    js5ResourceProvider: {
        // 858 obf: bootstrap._ubg
        indexReady: (arg0: unknown) => boolean;

        // 858 obf: bootstrap._ubj
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 858 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 858 obf: bootstrap._cqr
    texturesDiffusePngJs5: unknown;
    // 858 obf: bootstrap._cqs
    texturesHdrPngJs5: unknown;
    // 858 obf: bootstrap._cqu
    spritesJs5: unknown;
    // 858 obf: bootstrap._enh
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_33 !== undefined) {
        field_2910 = arg0.field_33;
        field_2911 = arg0.js5ResourceProvider;
        field_2917 = arg0.texturesDiffusePngJs5;
        field_2918 = arg0.texturesHdrPngJs5;
        field_2919 = arg0.spritesJs5;
        field_2920 = field_2910.isTextureFloatSupported();
    } else {
        field_2920 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.method_7 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_7)({
        field_33: field_2910,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.method_7 as ((arg0: unknown) => void) & typeof RGBAImage.method_7)({
        field_33: field_2910,
        textureManager: TextureManager,
        js5ResourceProvider: field_2911,
        field_478: SpriteAtlasReference
    });
};
// 858 obf: bootstrap.bqw._bf
TextureManager.method_7 = method_3078;

// 858 obf: bootstrap.bqw._uap
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_2912) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_2922.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_2908(field_2912, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('1621 ' + arg0 + '1621 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_2910,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_2910, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_2922.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 858 obf: bootstrap.bqw.o
const field_2923 = (TextureManager as typeof TextureManager & { method_315: unknown }).method_315;

// 858 obf: bootstrap.bqw._uar
TextureManager.getCubemapTexture = (arg0: number) => {
    if (!MaterialManager.hasMaterials()) {
        return null;
    }
    const var1 = MaterialManager.getMaterial(arg0);
    if (var1 === undefined) {
        throw new Error('1622 ' + arg0);
    }
    if (!var1.isCubemap()) {
        throw new Error('1623 ' + arg0 + '1623 ');
    }
    const var2 = var1.isHdr();
    const var3 = var1.getSize();
    const var4 = field_2908(field_2916, arg0, var3, var2);
    if (var4 === null) {
        return null;
    }
    if (var4 === undefined) {
        return undefined;
    }
    if (var4.texels.byteLength !== var3 * var3 * 6 * 4) {
        throw new Error('1624 ' + arg0 + '1624 ');
    }
    return new (
        TextureCube as (new (arg0: typeof field_2910, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_2910, var3, var3, var4.texels, false);
};
// 858 obf: bootstrap.bqw.g
const field_2924 = TextureManager.getCubemapTexture;

// 858 obf: bootstrap.bqw._uau
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_2912 || arg0 === field_2916) {
        var1 = field_2917;
    } else if (arg0 === field_2915) {
        var1 = field_2918;
    }

    if (!field_2911.indexReady(var1)) {
        return null;
    }
    const var2 = field_2911.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_2912 && arg3) {
        throw new Error('1625 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_2910.isTextureFloatSupported()) {
        var3 = field_2911.fileReady(field_2918, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_2911.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_2911.getFile(field_2918, arg1, 0, Js5FetchPriority.COPY);
        const var8 = new Uint8Array(var7.getData());
        const var9 = new Uint8Array(var5);
        const var10 = new Float32Array(arg2 * arg2 * 4);
        const var11 = 0;
        const var12 = arg2 * arg2;
        for (let var13 = 0; var13 < var12; var13++) {
            const var14 = var9[var13 * 4 + 0];
            const var15 = var9[var13 * 4 + 1];
            const var16 = var9[var13 * 4 + 2];
            const var17 = var9[var13 * 4 + 3];
            const var18 = var8[var13 * 4 + 2];
            const var19 = 1 + (31 * var18) / 255;
            var10[var13 * 4 + 0] = (var14 * var19) / 255;
            var10[var13 * 4 + 1] = (var15 * var19) / 255;
            var10[var13 * 4 + 2] = (var16 * var19) / 255;
            var10[var13 * 4 + 3] = var17 / 255;
        }
        var5 = var10.buffer;
        var6 = true;
    }
    return {
        texels: var5,
        texelsHdr: var6,
        width: arg2,
        height: arg2
    };
};
// 858 obf: bootstrap.bqw.e
field_2908 = TextureManager.getTextureData;

// 858 obf: bootstrap.bqw.r
const method_3079 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 858 obf: bootstrap.bqw._rv
TextureManager.mainLogic = method_3079;

// 858 obf: bootstrap.bqw.x
const method_3080 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_2922.clean(100);
};
// 858 obf: bootstrap.bqw._il
TextureManager.mainDraw = method_3080;

// 858 obf: bootstrap.bqw.c
const method_3081 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 858 obf: bootstrap.bqw._jxn
TextureManager.applyAnisotropicFilter = method_3081;
