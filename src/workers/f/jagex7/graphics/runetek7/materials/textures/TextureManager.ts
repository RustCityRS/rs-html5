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

// 855 obf: f.dcv.d
let field_8208: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 855 obf: f.dcv.k
// 855 obf: f.dcv
export class TextureManager {
    private constructor() {}

    // 855 obf: f.dcv._djc
    static readonly isTextureFloatSupported = (): boolean => field_8220;

    // 855 obf: f.dcv._bg
    static init: (arg0: {
        // 855 obf: f._bi
        field_7374: { isTextureFloatSupported: () => boolean };
        // 855 obf: f._bk
        js5ResourceProvider: {
            // 855 obf: f._lja
            indexReady: (arg0: unknown) => boolean;

            // 855 obf: f._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 855 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 855 obf: f._bdu
        texturesDiffusePngJs5: unknown;
        // 855 obf: f._bdv
        texturesHdrPngJs5: unknown;
        // 855 obf: f._bdy
        spritesJs5: unknown;
        // 855 obf: f._emt
        textureFloatSupported: boolean;
    }) => void;

    // 855 obf: f.dcv._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 855 obf: f.dcv._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 855 obf: f.dcv._lig
    static getTextureData: typeof field_8208;

    // 855 obf: f.dcv._bfc
    static mainLogic: () => void;

    // 855 obf: f.dcv._bfd
    static mainDraw: () => void;

    // 855 obf: f.dcv._lij
    static applyAnisotropicFilter: () => void;
}
// 855 obf: f.dcv.i
let field_8210: {
    // 855 obf: f._djc
    isTextureFloatSupported: () => boolean;
};
// 855 obf: f.dcv.g
let field_8211: {
    // 855 obf: f._lja
    indexReady: (arg0: unknown) => boolean;

    // 855 obf: f._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 855 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 855 obf: f.dcv.n
const field_8212 = 0;
// 855 obf: f.dcv.a
const field_8213 = 1;
// 855 obf: f.dcv.b
const field_8214 = 2;
// 855 obf: f.dcv.h
const field_8215 = 3;
// 855 obf: f.dcv.v
const field_8216 = 4;
// 855 obf: f.dcv.r
let field_8217: unknown;
// 855 obf: f.dcv.q
let field_8218: unknown;
// 855 obf: f.dcv.o
let field_8219: unknown;
// 855 obf: f.dcv.m
let field_8220 = false;

// 855 obf: f.dcv.j
let field_8221: unknown;
// 855 obf: f.dcv.s
const field_8222 = new LRUCache<Texture2D>({
    // 855 obf: f.dcv._tu
    cacheSize: 8388608,

    // 855 obf: f.dcv._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 855 obf: f.dcv._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 855 obf: f.dcv.l
const method_6327 = (arg0: {
    // 855 obf: f._bi
    field_7374: { isTextureFloatSupported: () => boolean };
    // 855 obf: f._bk
    js5ResourceProvider: {
        // 855 obf: f._lja
        indexReady: (arg0: unknown) => boolean;

        // 855 obf: f._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 855 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 855 obf: f._bdu
    texturesDiffusePngJs5: unknown;
    // 855 obf: f._bdv
    texturesHdrPngJs5: unknown;
    // 855 obf: f._bdy
    spritesJs5: unknown;
    // 855 obf: f._emt
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_7374 !== undefined) {
        field_8210 = arg0.field_7374;
        field_8211 = arg0.js5ResourceProvider;
        field_8217 = arg0.texturesDiffusePngJs5;
        field_8218 = arg0.texturesHdrPngJs5;
        field_8219 = arg0.spritesJs5;
        field_8220 = field_8210.isTextureFloatSupported();
    } else {
        field_8220 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_7374: field_8210,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_7374: field_8210,
        textureManager: TextureManager,
        js5ResourceProvider: field_8211,
        field_7577: SpriteAtlasReference
    });
};
// 855 obf: f.dcv._bg
TextureManager.init = method_6327;

// 855 obf: f.dcv._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_8212) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_8222.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_8208(field_8212, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('1885 ' + arg0 + '1885 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_8210,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_8210, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_8222.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 855 obf: f.dcv.p
const field_8223 = (TextureManager as typeof TextureManager & { method_5735: unknown }).method_5735;

// 855 obf: f.dcv._lif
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
    const var4 = field_8208(field_8216, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_8210, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_8210, var3, var3, var4.texels, false);
};
// 855 obf: f.dcv.e
const field_8224 = TextureManager.getCubemapTexture;

// 855 obf: f.dcv._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_8212 || arg0 === field_8216) {
        var1 = field_8217;
    } else if (arg0 === field_8215) {
        var1 = field_8218;
    }

    if (!field_8211.indexReady(var1)) {
        return null;
    }
    const var2 = field_8211.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_8212 && arg3) {
        throw new Error('1889 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_8210.isTextureFloatSupported()) {
        var3 = field_8211.fileReady(field_8218, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_8211.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_8211.getFile(field_8218, arg1, 0, Js5FetchPriority.COPY);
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
// 855 obf: f.dcv.d
field_8208 = TextureManager.getTextureData;

// 855 obf: f.dcv.u
const method_6328 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 855 obf: f.dcv._bfc
TextureManager.mainLogic = method_6328;

// 855 obf: f.dcv.t
const method_6329 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_8222.clean(100);
};
// 855 obf: f.dcv._bfd
TextureManager.mainDraw = method_6329;

// 855 obf: f.dcv.c
const method_6330 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 855 obf: f.dcv._lij
TextureManager.applyAnisotropicFilter = method_6330;
