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

// 858 obf: f.dcv.d
let field_6492: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 858 obf: f.dcv.k
// 858 obf: f.dcv
export class TextureManager {
    private constructor() {}

    // 858 obf: f.dcv._djc
    static readonly isTextureFloatSupported = (): boolean => field_6504;

    // 858 obf: f.dcv._bg
    static init: (arg0: {
        // 858 obf: f._bi
        field_5656: { isTextureFloatSupported: () => boolean };
        // 858 obf: f._bk
        js5ResourceProvider: {
            // 858 obf: f._lja
            indexReady: (arg0: unknown) => boolean;

            // 858 obf: f._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 858 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 858 obf: f._bdu
        texturesDiffusePngJs5: unknown;
        // 858 obf: f._bdv
        texturesHdrPngJs5: unknown;
        // 858 obf: f._bdy
        spritesJs5: unknown;
        // 858 obf: f._gpt
        textureFloatSupported: boolean;
    }) => void;

    // 858 obf: f.dcv._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 858 obf: f.dcv._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 858 obf: f.dcv._lig
    static getTextureData: typeof field_6492;

    // 858 obf: f.dcv._bfc
    static mainLogic: () => void;

    // 858 obf: f.dcv._bfd
    static mainDraw: () => void;

    // 858 obf: f.dcv._lij
    static applyAnisotropicFilter: () => void;
}
// 858 obf: f.dcv.i
let field_6494: {
    // 858 obf: f._djc
    isTextureFloatSupported: () => boolean;
};
// 858 obf: f.dcv.g
let field_6495: {
    // 858 obf: f._lja
    indexReady: (arg0: unknown) => boolean;

    // 858 obf: f._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 858 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 858 obf: f.dcv.n
const field_6496 = 0;
// 858 obf: f.dcv.a
const field_6497 = 1;
// 858 obf: f.dcv.b
const field_6498 = 2;
// 858 obf: f.dcv.h
const field_6499 = 3;
// 858 obf: f.dcv.v
const field_6500 = 4;
// 858 obf: f.dcv.r
let field_6501: unknown;
// 858 obf: f.dcv.q
let field_6502: unknown;
// 858 obf: f.dcv.o
let field_6503: unknown;
// 858 obf: f.dcv.m
let field_6504 = false;

// 858 obf: f.dcv.j
let field_6505: unknown;
// 858 obf: f.dcv.s
const field_6506 = new LRUCache<Texture2D>({
    // 858 obf: f.dcv._tu
    cacheSize: 8388608,

    // 858 obf: f.dcv._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 858 obf: f.dcv._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 858 obf: f.dcv.l
const method_5139 = (arg0: {
    // 858 obf: f._bi
    field_5656: { isTextureFloatSupported: () => boolean };
    // 858 obf: f._bk
    js5ResourceProvider: {
        // 858 obf: f._lja
        indexReady: (arg0: unknown) => boolean;

        // 858 obf: f._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 858 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 858 obf: f._bdu
    texturesDiffusePngJs5: unknown;
    // 858 obf: f._bdv
    texturesHdrPngJs5: unknown;
    // 858 obf: f._bdy
    spritesJs5: unknown;
    // 858 obf: f._gpt
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_5656 !== undefined) {
        field_6494 = arg0.field_5656;
        field_6495 = arg0.js5ResourceProvider;
        field_6501 = arg0.texturesDiffusePngJs5;
        field_6502 = arg0.texturesHdrPngJs5;
        field_6503 = arg0.spritesJs5;
        field_6504 = field_6494.isTextureFloatSupported();
    } else {
        field_6504 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_5656: field_6494,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_5656: field_6494,
        textureManager: TextureManager,
        js5ResourceProvider: field_6495,
        field_5860: SpriteAtlasReference
    });
};
// 858 obf: f.dcv._bg
TextureManager.init = method_5139;

// 858 obf: f.dcv._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_6496) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_6506.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_6492(field_6496, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('1885 ' + arg0 + '1885 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_6494,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_6494, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_6506.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 858 obf: f.dcv.p
const field_6507 = (TextureManager as typeof TextureManager & { method_4537: unknown }).method_4537;

// 858 obf: f.dcv._lif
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
    const var4 = field_6492(field_6500, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_6494, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_6494, var3, var3, var4.texels, false);
};
// 858 obf: f.dcv.e
const field_6508 = TextureManager.getCubemapTexture;

// 858 obf: f.dcv._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_6496 || arg0 === field_6500) {
        var1 = field_6501;
    } else if (arg0 === field_6499) {
        var1 = field_6502;
    }

    if (!field_6495.indexReady(var1)) {
        return null;
    }
    const var2 = field_6495.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_6496 && arg3) {
        throw new Error('1889 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_6494.isTextureFloatSupported()) {
        var3 = field_6495.fileReady(field_6502, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_6495.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_6495.getFile(field_6502, arg1, 0, Js5FetchPriority.COPY);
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
// 858 obf: f.dcv.d
field_6492 = TextureManager.getTextureData;

// 858 obf: f.dcv.u
const method_5140 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 858 obf: f.dcv._bfc
TextureManager.mainLogic = method_5140;

// 858 obf: f.dcv.t
const method_5141 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_6506.clean(100);
};
// 858 obf: f.dcv._bfd
TextureManager.mainDraw = method_5141;

// 858 obf: f.dcv.c
const method_5142 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 858 obf: f.dcv._lij
TextureManager.applyAnisotropicFilter = method_5142;
