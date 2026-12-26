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

// 854 obf: f.dcv.d
let field_8216: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 854 obf: f.dcv.k
// 854 obf: f.dcv
export class TextureManager {
    private constructor() {}

    // 854 obf: f.dcv._djc
    static readonly isTextureFloatSupported = (): boolean => field_8228;

    // 854 obf: f.dcv._bg
    static init: (arg0: {
        // 854 obf: f._bi
        field_7384: { isTextureFloatSupported: () => boolean };
        // 854 obf: f._bk
        js5ResourceProvider: {
            // 854 obf: f._lja
            indexReady: (arg0: unknown) => boolean;

            // 854 obf: f._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 854 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 854 obf: f._bdu
        texturesDiffusePngJs5: unknown;
        // 854 obf: f._bdv
        texturesHdrPngJs5: unknown;
        // 854 obf: f._bdy
        spritesJs5: unknown;
        // 854 obf: f._enx
        textureFloatSupported: boolean;
    }) => void;

    // 854 obf: f.dcv._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 854 obf: f.dcv._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 854 obf: f.dcv._internal_lig
    static getTextureData: typeof field_8216;

    // 854 obf: f.dcv._bfc
    static mainLogic: () => void;

    // 854 obf: f.dcv._bfd
    static mainDraw: () => void;

    // 854 obf: f.dcv._lij
    static applyAnisotropicFilter: () => void;
}
// 854 obf: f.dcv.i
let field_8218: {
    // 854 obf: f._djc
    isTextureFloatSupported: () => boolean;
};
// 854 obf: f.dcv.g
let field_8219: {
    // 854 obf: f._lja
    indexReady: (arg0: unknown) => boolean;

    // 854 obf: f._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 854 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 854 obf: f.dcv.n
const field_8220 = 0;
// 854 obf: f.dcv.a
const field_8221 = 1;
// 854 obf: f.dcv.b
const field_8222 = 2;
// 854 obf: f.dcv.h
const field_8223 = 3;
// 854 obf: f.dcv.v
const field_8224 = 4;
// 854 obf: f.dcv.r
let field_8225: unknown;
// 854 obf: f.dcv.q
let field_8226: unknown;
// 854 obf: f.dcv.o
let field_8227: unknown;
// 854 obf: f.dcv.m
let field_8228 = false;

// 854 obf: f.dcv.j
let field_8229: unknown;
// 854 obf: f.dcv.s
const field_8230 = new LRUCache<Texture2D>({
    // 854 obf: f.dcv._tu
    cacheSize: 8388608,

    // 854 obf: f.dcv._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 854 obf: f.dcv._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 854 obf: f.dcv.l
const method_6322 = (arg0: {
    // 854 obf: f._bi
    field_7384: { isTextureFloatSupported: () => boolean };
    // 854 obf: f._bk
    js5ResourceProvider: {
        // 854 obf: f._lja
        indexReady: (arg0: unknown) => boolean;

        // 854 obf: f._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 854 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 854 obf: f._bdu
    texturesDiffusePngJs5: unknown;
    // 854 obf: f._bdv
    texturesHdrPngJs5: unknown;
    // 854 obf: f._bdy
    spritesJs5: unknown;
    // 854 obf: f._enx
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_7384 !== undefined) {
        field_8218 = arg0.field_7384;
        field_8219 = arg0.js5ResourceProvider;
        field_8225 = arg0.texturesDiffusePngJs5;
        field_8226 = arg0.texturesHdrPngJs5;
        field_8227 = arg0.spritesJs5;
        field_8228 = field_8218.isTextureFloatSupported();
    } else {
        field_8228 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_7384: field_8218,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_7384: field_8218,
        textureManager: TextureManager,
        js5ResourceProvider: field_8219,
        field_7585: SpriteAtlasReference
    });
};
// 854 obf: f.dcv._bg
TextureManager.init = method_6322;

// 854 obf: f.dcv._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_8220) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_8230.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_8216(field_8220, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('1885 ' + arg0 + '1885 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_8218,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_8218, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_8230.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 854 obf: f.dcv.p
const field_8231 = (TextureManager as typeof TextureManager & { method_5728: unknown }).method_5728;

// 854 obf: f.dcv._lif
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
    const var4 = field_8216(field_8224, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_8218, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_8218, var3, var3, var4.texels, false);
};
// 854 obf: f.dcv.e
const field_8232 = TextureManager.getCubemapTexture;

// 854 obf: f.dcv._internal_lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_8220 || arg0 === field_8224) {
        var1 = field_8225;
    } else if (arg0 === field_8223) {
        var1 = field_8226;
    }

    if (!field_8219.indexReady(var1)) {
        return null;
    }
    const var2 = field_8219.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_8220 && arg3) {
        throw new Error('1889 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_8218.isTextureFloatSupported()) {
        var3 = field_8219.fileReady(field_8226, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_8219.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_8219.getFile(field_8226, arg1, 0, Js5FetchPriority.COPY);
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
// 854 obf: f.dcv.d
field_8216 = TextureManager.getTextureData;

// 854 obf: f.dcv.u
const method_6323 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 854 obf: f.dcv._bfc
TextureManager.mainLogic = method_6323;

// 854 obf: f.dcv.t
const method_6324 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_8230.clean(100);
};
// 854 obf: f.dcv._bfd
TextureManager.mainDraw = method_6324;

// 854 obf: f.dcv.c
const method_6325 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 854 obf: f.dcv._lij
TextureManager.applyAnisotropicFilter = method_6325;
