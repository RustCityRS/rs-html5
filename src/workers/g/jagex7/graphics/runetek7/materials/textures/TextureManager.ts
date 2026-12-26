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

// 858 obf: g.euu.d
let field_7863: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 858 obf: g.euu.k
// 858 obf: g.euu
export class TextureManager {
    private constructor() {}

    // 858 obf: g.euu._djc
    static readonly isTextureFloatSupported = (): boolean => field_7875;

    // 858 obf: g.euu._bg
    static init: (arg0: {
        // 858 obf: g._bi
        field_6982: { isTextureFloatSupported: () => boolean };
        // 858 obf: g._bk
        js5ResourceProvider: {
            // 858 obf: g._lja
            indexReady: (arg0: unknown) => boolean;

            // 858 obf: g._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 858 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 858 obf: g._bdu
        texturesDiffusePngJs5: unknown;
        // 858 obf: g._bdv
        texturesHdrPngJs5: unknown;
        // 858 obf: g._bdy
        spritesJs5: unknown;
        // 858 obf: g._gpt
        textureFloatSupported: boolean;
    }) => void;

    // 858 obf: g.euu._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 858 obf: g.euu._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 858 obf: g.euu._lig
    static getTextureData: typeof field_7863;

    // 858 obf: g.euu._bfc
    static mainLogic: () => void;

    // 858 obf: g.euu._bfd
    static mainDraw: () => void;

    // 858 obf: g.euu._lij
    static applyAnisotropicFilter: () => void;
}
// 858 obf: g.euu.i
let field_7865: {
    // 858 obf: g._djc
    isTextureFloatSupported: () => boolean;
};
// 858 obf: g.euu.g
let field_7866: {
    // 858 obf: g._lja
    indexReady: (arg0: unknown) => boolean;

    // 858 obf: g._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 858 obf: g.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 858 obf: g.euu.n
const field_7867 = 0;
// 858 obf: g.euu.a
const field_7868 = 1;
// 858 obf: g.euu.b
const field_7869 = 2;
// 858 obf: g.euu.h
const field_7870 = 3;
// 858 obf: g.euu.v
const field_7871 = 4;
// 858 obf: g.euu.r
let field_7872: unknown;
// 858 obf: g.euu.q
let field_7873: unknown;
// 858 obf: g.euu.o
let field_7874: unknown;
// 858 obf: g.euu.m
let field_7875 = false;

// 858 obf: g.euu.j
let field_7876: unknown;
// 858 obf: g.euu.s
const field_7877 = new LRUCache<Texture2D>({
    // 858 obf: g.euu._tu
    cacheSize: 8388608,

    // 858 obf: g.euu._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 858 obf: g.euu._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 858 obf: g.euu.l
const method_5999 = (arg0: {
    // 858 obf: g._bi
    field_6982: { isTextureFloatSupported: () => boolean };
    // 858 obf: g._bk
    js5ResourceProvider: {
        // 858 obf: g._lja
        indexReady: (arg0: unknown) => boolean;

        // 858 obf: g._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 858 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 858 obf: g._bdu
    texturesDiffusePngJs5: unknown;
    // 858 obf: g._bdv
    texturesHdrPngJs5: unknown;
    // 858 obf: g._bdy
    spritesJs5: unknown;
    // 858 obf: g._gpt
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_6982 !== undefined) {
        field_7865 = arg0.field_6982;
        field_7866 = arg0.js5ResourceProvider;
        field_7872 = arg0.texturesDiffusePngJs5;
        field_7873 = arg0.texturesHdrPngJs5;
        field_7874 = arg0.spritesJs5;
        field_7875 = field_7865.isTextureFloatSupported();
    } else {
        field_7875 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_6982: field_7865,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_6982: field_7865,
        textureManager: TextureManager,
        js5ResourceProvider: field_7866,
        field_7200: SpriteAtlasReference
    });
};
// 858 obf: g.euu._bg
TextureManager.init = method_5999;

// 858 obf: g.euu._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_7867) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_7877.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_7863(field_7867, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('2609 ' + arg0 + '2609 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_7865,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_7865, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_7877.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 858 obf: g.euu.p
const field_7878 = (TextureManager as typeof TextureManager & { method_5494: unknown }).method_5494;

// 858 obf: g.euu._lif
TextureManager.getCubemapTexture = (arg0: number) => {
    if (!MaterialManager.hasMaterials()) {
        return null;
    }
    const var1 = MaterialManager.getMaterial(arg0);
    if (var1 === undefined) {
        throw new Error('2610 ' + arg0);
    }
    if (!var1.isCubemap()) {
        throw new Error('2611 ' + arg0 + '2611 ');
    }
    const var2 = var1.isHdr();
    const var3 = var1.getSize();
    const var4 = field_7863(field_7871, arg0, var3, var2);
    if (var4 === null) {
        return null;
    }
    if (var4 === undefined) {
        return undefined;
    }
    if (var4.texels.byteLength !== var3 * var3 * 6 * 4) {
        throw new Error('2612 ' + arg0 + '2612 ');
    }
    return new (
        TextureCube as (new (arg0: typeof field_7865, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_7865, var3, var3, var4.texels, false);
};
// 858 obf: g.euu.e
const field_7879 = TextureManager.getCubemapTexture;

// 858 obf: g.euu._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_7867 || arg0 === field_7871) {
        var1 = field_7872;
    } else if (arg0 === field_7870) {
        var1 = field_7873;
    }

    if (!field_7866.indexReady(var1)) {
        return null;
    }
    const var2 = field_7866.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_7867 && arg3) {
        throw new Error('2613 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_7865.isTextureFloatSupported()) {
        var3 = field_7866.fileReady(field_7873, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_7866.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_7866.getFile(field_7873, arg1, 0, Js5FetchPriority.COPY);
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
// 858 obf: g.euu.d
field_7863 = TextureManager.getTextureData;

// 858 obf: g.euu.u
const method_6000 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 858 obf: g.euu._bfc
TextureManager.mainLogic = method_6000;

// 858 obf: g.euu.t
const method_6001 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_7877.clean(100);
};
// 858 obf: g.euu._bfd
TextureManager.mainDraw = method_6001;

// 858 obf: g.euu.c
const method_6002 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 858 obf: g.euu._lij
TextureManager.applyAnisotropicFilter = method_6002;
