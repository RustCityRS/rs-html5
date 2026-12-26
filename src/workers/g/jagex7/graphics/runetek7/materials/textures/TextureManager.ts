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

// 783 obf: g.euu.d
let field_9266: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 783 obf: g.euu.k
// 783 obf: g.euu
export class TextureManager {
    private constructor() {}

    // 783 obf: g.euu._djc
    static readonly isTextureFloatSupported = (): boolean => field_9278;

    // 783 obf: g.euu._bg
    static init: (arg0: {
        // 783 obf: g._bi
        field_8390: { isTextureFloatSupported: () => boolean };
        // 783 obf: g._bk
        js5ResourceProvider: {
            // 783 obf: g._lja
            indexReady: (arg0: unknown) => boolean;

            // 783 obf: g._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 783 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 783 obf: g._bdu
        texturesDiffusePngJs5: unknown;
        // 783 obf: g._bdv
        texturesHdrPngJs5: unknown;
        // 783 obf: g._bdy
        spritesJs5: unknown;
        // 783 obf: g._ekv
        textureFloatSupported: boolean;
    }) => void;

    // 783 obf: g.euu._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 783 obf: g.euu._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 783 obf: g.euu._lig
    static getTextureData: typeof field_9266;

    // 783 obf: g.euu._bfc
    static mainLogic: () => void;

    // 783 obf: g.euu._bfd
    static mainDraw: () => void;

    // 783 obf: g.euu._lij
    static applyAnisotropicFilter: () => void;
}
// 783 obf: g.euu.i
let field_9268: {
    // 783 obf: g._djc
    isTextureFloatSupported: () => boolean;
};
// 783 obf: g.euu.g
let field_9269: {
    // 783 obf: g._lja
    indexReady: (arg0: unknown) => boolean;

    // 783 obf: g._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 783 obf: g.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 783 obf: g.euu.n
const field_9270 = 0;
// 783 obf: g.euu.a
const field_9271 = 1;
// 783 obf: g.euu.b
const field_9272 = 2;
// 783 obf: g.euu.h
const field_9273 = 3;
// 783 obf: g.euu.v
const field_9274 = 4;
// 783 obf: g.euu.r
let field_9275: unknown;
// 783 obf: g.euu.q
let field_9276: unknown;
// 783 obf: g.euu.o
let field_9277: unknown;
// 783 obf: g.euu.m
let field_9278 = false;

// 783 obf: g.euu.j
let field_9279: unknown;
// 783 obf: g.euu.s
const field_9280 = new LRUCache<Texture2D>({
    // 783 obf: g.euu._tu
    cacheSize: 8388608,

    // 783 obf: g.euu._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 783 obf: g.euu._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 783 obf: g.euu.l
const method_6959 = (arg0: {
    // 783 obf: g._bi
    field_8390: { isTextureFloatSupported: () => boolean };
    // 783 obf: g._bk
    js5ResourceProvider: {
        // 783 obf: g._lja
        indexReady: (arg0: unknown) => boolean;

        // 783 obf: g._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 783 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 783 obf: g._bdu
    texturesDiffusePngJs5: unknown;
    // 783 obf: g._bdv
    texturesHdrPngJs5: unknown;
    // 783 obf: g._bdy
    spritesJs5: unknown;
    // 783 obf: g._ekv
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_8390 !== undefined) {
        field_9268 = arg0.field_8390;
        field_9269 = arg0.js5ResourceProvider;
        field_9275 = arg0.texturesDiffusePngJs5;
        field_9276 = arg0.texturesHdrPngJs5;
        field_9277 = arg0.spritesJs5;
        field_9278 = field_9268.isTextureFloatSupported();
    } else {
        field_9278 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_8390: field_9268,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_8390: field_9268,
        textureManager: TextureManager,
        js5ResourceProvider: field_9269,
        field_8608: SpriteAtlasReference
    });
};
// 783 obf: g.euu._bg
TextureManager.init = method_6959;

// 783 obf: g.euu._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_9270) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_9280.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_9266(field_9270, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('2609 ' + arg0 + '2609 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_9268,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_9268, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_9280.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 783 obf: g.euu.p
const field_9281 = (TextureManager as typeof TextureManager & { method_6454: unknown }).method_6454;

// 783 obf: g.euu._lif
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
    const var4 = field_9266(field_9274, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_9268, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_9268, var3, var3, var4.texels, false);
};
// 783 obf: g.euu.e
const field_9282 = TextureManager.getCubemapTexture;

// 783 obf: g.euu._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_9270 || arg0 === field_9274) {
        var1 = field_9275;
    } else if (arg0 === field_9273) {
        var1 = field_9276;
    }

    if (!field_9269.indexReady(var1)) {
        return null;
    }
    const var2 = field_9269.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_9270 && arg3) {
        throw new Error('2613 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_9268.isTextureFloatSupported()) {
        var3 = field_9269.fileReady(field_9276, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_9269.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_9269.getFile(field_9276, arg1, 0, Js5FetchPriority.COPY);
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
// 783 obf: g.euu.d
field_9266 = TextureManager.getTextureData;

// 783 obf: g.euu.u
const method_6960 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 783 obf: g.euu._bfc
TextureManager.mainLogic = method_6960;

// 783 obf: g.euu.t
const method_6961 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_9280.clean(100);
};
// 783 obf: g.euu._bfd
TextureManager.mainDraw = method_6961;

// 783 obf: g.euu.c
const method_6962 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 783 obf: g.euu._lij
TextureManager.applyAnisotropicFilter = method_6962;
