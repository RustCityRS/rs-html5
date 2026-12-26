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

// 789 obf: f.euu.d
let field_9377: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 789 obf: f.euu.k
// 789 obf: f.euu
export class TextureManager {
    private constructor() {}

    // 789 obf: f.euu._djc
    static readonly isTextureFloatSupported = (): boolean => field_9389;

    // 789 obf: f.euu._bg
    static init: (arg0: {
        // 789 obf: f._bi
        field_8498: { isTextureFloatSupported: () => boolean };
        // 789 obf: f._bk
        js5ResourceProvider: {
            // 789 obf: f._lja
            indexReady: (arg0: unknown) => boolean;

            // 789 obf: f._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 789 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 789 obf: f._bdu
        texturesDiffusePngJs5: unknown;
        // 789 obf: f._bdv
        texturesHdrPngJs5: unknown;
        // 789 obf: f._bdy
        spritesJs5: unknown;
        // 789 obf: f._eng
        textureFloatSupported: boolean;
    }) => void;

    // 789 obf: f.euu._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 789 obf: f.euu._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 789 obf: f.euu._lig
    static getTextureData: typeof field_9377;

    // 789 obf: f.euu._bfc
    static mainLogic: () => void;

    // 789 obf: f.euu._bfd
    static mainDraw: () => void;

    // 789 obf: f.euu._lij
    static applyAnisotropicFilter: () => void;
}
// 789 obf: f.euu.i
let field_9379: {
    // 789 obf: f._djc
    isTextureFloatSupported: () => boolean;
};
// 789 obf: f.euu.g
let field_9380: {
    // 789 obf: f._lja
    indexReady: (arg0: unknown) => boolean;

    // 789 obf: f._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 789 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 789 obf: f.euu.n
const field_9381 = 0;
// 789 obf: f.euu.a
const field_9382 = 1;
// 789 obf: f.euu.b
const field_9383 = 2;
// 789 obf: f.euu.h
const field_9384 = 3;
// 789 obf: f.euu.v
const field_9385 = 4;
// 789 obf: f.euu.r
let field_9386: unknown;
// 789 obf: f.euu.q
let field_9387: unknown;
// 789 obf: f.euu.o
let field_9388: unknown;
// 789 obf: f.euu.m
let field_9389 = false;

// 789 obf: f.euu.j
let field_9390: unknown;
// 789 obf: f.euu.s
const field_9391 = new LRUCache<Texture2D>({
    // 789 obf: f.euu._tu
    cacheSize: 8388608,

    // 789 obf: f.euu._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 789 obf: f.euu._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 789 obf: f.euu.l
const method_7043 = (arg0: {
    // 789 obf: f._bi
    field_8498: { isTextureFloatSupported: () => boolean };
    // 789 obf: f._bk
    js5ResourceProvider: {
        // 789 obf: f._lja
        indexReady: (arg0: unknown) => boolean;

        // 789 obf: f._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 789 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 789 obf: f._bdu
    texturesDiffusePngJs5: unknown;
    // 789 obf: f._bdv
    texturesHdrPngJs5: unknown;
    // 789 obf: f._bdy
    spritesJs5: unknown;
    // 789 obf: f._eng
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_8498 !== undefined) {
        field_9379 = arg0.field_8498;
        field_9380 = arg0.js5ResourceProvider;
        field_9386 = arg0.texturesDiffusePngJs5;
        field_9387 = arg0.texturesHdrPngJs5;
        field_9388 = arg0.spritesJs5;
        field_9389 = field_9379.isTextureFloatSupported();
    } else {
        field_9389 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_8498: field_9379,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_8498: field_9379,
        textureManager: TextureManager,
        js5ResourceProvider: field_9380,
        field_8714: SpriteAtlasReference
    });
};
// 789 obf: f.euu._bg
TextureManager.init = method_7043;

// 789 obf: f.euu._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_9381) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_9391.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_9377(field_9381, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('2609 ' + arg0 + '2609 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_9379,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_9379, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_9391.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 789 obf: f.euu.p
const field_9392 = (TextureManager as typeof TextureManager & { method_6538: unknown }).method_6538;

// 789 obf: f.euu._lif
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
    const var4 = field_9377(field_9385, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_9379, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_9379, var3, var3, var4.texels, false);
};
// 789 obf: f.euu.e
const field_9393 = TextureManager.getCubemapTexture;

// 789 obf: f.euu._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_9381 || arg0 === field_9385) {
        var1 = field_9386;
    } else if (arg0 === field_9384) {
        var1 = field_9387;
    }

    if (!field_9380.indexReady(var1)) {
        return null;
    }
    const var2 = field_9380.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_9381 && arg3) {
        throw new Error('2613 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_9379.isTextureFloatSupported()) {
        var3 = field_9380.fileReady(field_9387, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_9380.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_9380.getFile(field_9387, arg1, 0, Js5FetchPriority.COPY);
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
// 789 obf: f.euu.d
field_9377 = TextureManager.getTextureData;

// 789 obf: f.euu.u
const method_7044 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 789 obf: f.euu._bfc
TextureManager.mainLogic = method_7044;

// 789 obf: f.euu.t
const method_7045 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_9391.clean(100);
};
// 789 obf: f.euu._bfd
TextureManager.mainDraw = method_7045;

// 789 obf: f.euu.c
const method_7046 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 789 obf: f.euu._lij
TextureManager.applyAnisotropicFilter = method_7046;
