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

// 780 obf: e.dcv.d
let field_7872: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 780 obf: e.dcv.k
// 780 obf: e.dcv
export class TextureManager {
    private constructor() {}

    // 780 obf: e.dcv._djc
    static readonly isTextureFloatSupported = (): boolean => field_7884;

    // 780 obf: e.dcv._bg
    static init: (arg0: {
        // 780 obf: e._bi
        field_7040: { isTextureFloatSupported: () => boolean };
        // 780 obf: e._bk
        js5ResourceProvider: {
            // 780 obf: e._lja
            indexReady: (arg0: unknown) => boolean;

            // 780 obf: e._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 780 obf: e.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 780 obf: e._bdu
        texturesDiffusePngJs5: unknown;
        // 780 obf: e._bdv
        texturesHdrPngJs5: unknown;
        // 780 obf: e._bdy
        spritesJs5: unknown;
        // 780 obf: e._elm
        textureFloatSupported: boolean;
    }) => void;

    // 780 obf: e.dcv._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 780 obf: e.dcv._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 780 obf: e.dcv._lig
    static getTextureData: typeof field_7872;

    // 780 obf: e.dcv._bfc
    static mainLogic: () => void;

    // 780 obf: e.dcv._bfd
    static mainDraw: () => void;

    // 780 obf: e.dcv._lij
    static applyAnisotropicFilter: () => void;
}
// 780 obf: e.dcv.i
let field_7874: {
    // 780 obf: e._djc
    isTextureFloatSupported: () => boolean;
};
// 780 obf: e.dcv.g
let field_7875: {
    // 780 obf: e._lja
    indexReady: (arg0: unknown) => boolean;

    // 780 obf: e._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 780 obf: e.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 780 obf: e.dcv.n
const field_7876 = 0;
// 780 obf: e.dcv.a
const field_7877 = 1;
// 780 obf: e.dcv.b
const field_7878 = 2;
// 780 obf: e.dcv.h
const field_7879 = 3;
// 780 obf: e.dcv.v
const field_7880 = 4;
// 780 obf: e.dcv.r
let field_7881: unknown;
// 780 obf: e.dcv.q
let field_7882: unknown;
// 780 obf: e.dcv.o
let field_7883: unknown;
// 780 obf: e.dcv.m
let field_7884 = false;

// 780 obf: e.dcv.j
let field_7885: unknown;
// 780 obf: e.dcv.s
const field_7886 = new LRUCache<Texture2D>({
    // 780 obf: e.dcv._tu
    cacheSize: 8388608,

    // 780 obf: e.dcv._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 780 obf: e.dcv._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 780 obf: e.dcv.l
const method_6072 = (arg0: {
    // 780 obf: e._bi
    field_7040: { isTextureFloatSupported: () => boolean };
    // 780 obf: e._bk
    js5ResourceProvider: {
        // 780 obf: e._lja
        indexReady: (arg0: unknown) => boolean;

        // 780 obf: e._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 780 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 780 obf: e._bdu
    texturesDiffusePngJs5: unknown;
    // 780 obf: e._bdv
    texturesHdrPngJs5: unknown;
    // 780 obf: e._bdy
    spritesJs5: unknown;
    // 780 obf: e._elm
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_7040 !== undefined) {
        field_7874 = arg0.field_7040;
        field_7875 = arg0.js5ResourceProvider;
        field_7881 = arg0.texturesDiffusePngJs5;
        field_7882 = arg0.texturesHdrPngJs5;
        field_7883 = arg0.spritesJs5;
        field_7884 = field_7874.isTextureFloatSupported();
    } else {
        field_7884 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_7040: field_7874,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_7040: field_7874,
        textureManager: TextureManager,
        js5ResourceProvider: field_7875,
        field_7243: SpriteAtlasReference
    });
};
// 780 obf: e.dcv._bg
TextureManager.init = method_6072;

// 780 obf: e.dcv._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_7876) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_7886.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_7872(field_7876, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('1885 ' + arg0 + '1885 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_7874,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_7874, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_7886.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 780 obf: e.dcv.p
const field_7887 = (TextureManager as typeof TextureManager & { method_5476: unknown }).method_5476;

// 780 obf: e.dcv._lif
TextureManager.getCubemapTexture = (arg0: number) => {
    if (!MaterialManager.hasMaterials()) {
        return null;
    }
    const var1 = MaterialManager.getMaterial(arg0);
    if (var1 === undefined) {
        throw new Error('1886 ' + arg0);
    }
    if (!var1.isCubemap()) {
        throw new Error('1887 ' + arg0 + '1887 ');
    }
    const var2 = var1.isHdr();
    const var3 = var1.getSize();
    const var4 = field_7872(field_7880, arg0, var3, var2);
    if (var4 === null) {
        return null;
    }
    if (var4 === undefined) {
        return undefined;
    }
    if (var4.texels.byteLength !== var3 * var3 * 6 * 4) {
        throw new Error('1888 ' + arg0 + '1888 ');
    }
    return new (
        TextureCube as (new (arg0: typeof field_7874, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_7874, var3, var3, var4.texels, false);
};
// 780 obf: e.dcv.e
const field_7888 = TextureManager.getCubemapTexture;

// 780 obf: e.dcv._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_7876 || arg0 === field_7880) {
        var1 = field_7881;
    } else if (arg0 === field_7879) {
        var1 = field_7882;
    }

    if (!field_7875.indexReady(var1)) {
        return null;
    }
    const var2 = field_7875.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_7876 && arg3) {
        throw new Error('1889 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_7874.isTextureFloatSupported()) {
        var3 = field_7875.fileReady(field_7882, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_7875.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_7875.getFile(field_7882, arg1, 0, Js5FetchPriority.COPY);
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
// 780 obf: e.dcv.d
field_7872 = TextureManager.getTextureData;

// 780 obf: e.dcv.u
const method_6073 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 780 obf: e.dcv._bfc
TextureManager.mainLogic = method_6073;

// 780 obf: e.dcv.t
const method_6074 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_7886.clean(100);
};
// 780 obf: e.dcv._bfd
TextureManager.mainDraw = method_6074;

// 780 obf: e.dcv.c
const method_6075 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 780 obf: e.dcv._lij
TextureManager.applyAnisotropicFilter = method_6075;
