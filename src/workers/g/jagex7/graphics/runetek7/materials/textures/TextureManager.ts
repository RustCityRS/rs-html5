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

// 822 obf: g.euu.d
let field_9606: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 822 obf: g.euu.k
// 822 obf: g.euu
export class TextureManager {
    private constructor() {}

    // 822 obf: g.euu._djc
    static readonly isTextureFloatSupported = (): boolean => field_9618;

    // 822 obf: g.euu._bg
    static init: (arg0: {
        // 822 obf: g._bi
        field_8725: { isTextureFloatSupported: () => boolean };
        // 822 obf: g._bk
        js5ResourceProvider: {
            // 822 obf: g._lja
            indexReady: (arg0: unknown) => boolean;

            // 822 obf: g._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 822 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 822 obf: g._bdu
        texturesDiffusePngJs5: unknown;
        // 822 obf: g._bdv
        texturesHdrPngJs5: unknown;
        // 822 obf: g._bdy
        spritesJs5: unknown;
        // 822 obf: g._epx
        textureFloatSupported: boolean;
    }) => void;

    // 822 obf: g.euu._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 822 obf: g.euu._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 822 obf: g.euu._lig
    static getTextureData: typeof field_9606;

    // 822 obf: g.euu._bfc
    static mainLogic: () => void;

    // 822 obf: g.euu._bfd
    static mainDraw: () => void;

    // 822 obf: g.euu._lij
    static applyAnisotropicFilter: () => void;
}
// 822 obf: g.euu.i
let field_9608: {
    // 822 obf: g._djc
    isTextureFloatSupported: () => boolean;
};
// 822 obf: g.euu.g
let field_9609: {
    // 822 obf: g._lja
    indexReady: (arg0: unknown) => boolean;

    // 822 obf: g._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 822 obf: g.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 822 obf: g.euu.n
const field_9610 = 0;
// 822 obf: g.euu.a
const field_9611 = 1;
// 822 obf: g.euu.b
const field_9612 = 2;
// 822 obf: g.euu.h
const field_9613 = 3;
// 822 obf: g.euu.v
const field_9614 = 4;
// 822 obf: g.euu.r
let field_9615: unknown;
// 822 obf: g.euu.q
let field_9616: unknown;
// 822 obf: g.euu.o
let field_9617: unknown;
// 822 obf: g.euu.m
let field_9618 = false;

// 822 obf: g.euu.j
let field_9619: unknown;
// 822 obf: g.euu.s
const field_9620 = new LRUCache<Texture2D>({
    // 822 obf: g.euu._tu
    cacheSize: 8388608,

    // 822 obf: g.euu._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 822 obf: g.euu._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 822 obf: g.euu.l
const method_7198 = (arg0: {
    // 822 obf: g._bi
    field_8725: { isTextureFloatSupported: () => boolean };
    // 822 obf: g._bk
    js5ResourceProvider: {
        // 822 obf: g._lja
        indexReady: (arg0: unknown) => boolean;

        // 822 obf: g._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 822 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 822 obf: g._bdu
    texturesDiffusePngJs5: unknown;
    // 822 obf: g._bdv
    texturesHdrPngJs5: unknown;
    // 822 obf: g._bdy
    spritesJs5: unknown;
    // 822 obf: g._epx
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_8725 !== undefined) {
        field_9608 = arg0.field_8725;
        field_9609 = arg0.js5ResourceProvider;
        field_9615 = arg0.texturesDiffusePngJs5;
        field_9616 = arg0.texturesHdrPngJs5;
        field_9617 = arg0.spritesJs5;
        field_9618 = field_9608.isTextureFloatSupported();
    } else {
        field_9618 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_8725: field_9608,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_8725: field_9608,
        textureManager: TextureManager,
        js5ResourceProvider: field_9609,
        field_8943: SpriteAtlasReference
    });
};
// 822 obf: g.euu._bg
TextureManager.init = method_7198;

// 822 obf: g.euu._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_9610) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_9620.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_9606(field_9610, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('2609 ' + arg0 + '2609 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_9608,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_9608, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_9620.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 822 obf: g.euu.p
const field_9621 = (TextureManager as typeof TextureManager & { method_6693: unknown }).method_6693;

// 822 obf: g.euu._lif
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
    const var4 = field_9606(field_9614, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_9608, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_9608, var3, var3, var4.texels, false);
};
// 822 obf: g.euu.e
const field_9622 = TextureManager.getCubemapTexture;

// 822 obf: g.euu._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_9610 || arg0 === field_9614) {
        var1 = field_9615;
    } else if (arg0 === field_9613) {
        var1 = field_9616;
    }

    if (!field_9609.indexReady(var1)) {
        return null;
    }
    const var2 = field_9609.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_9610 && arg3) {
        throw new Error('2613 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_9608.isTextureFloatSupported()) {
        var3 = field_9609.fileReady(field_9616, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_9609.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_9609.getFile(field_9616, arg1, 0, Js5FetchPriority.COPY);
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
// 822 obf: g.euu.d
field_9606 = TextureManager.getTextureData;

// 822 obf: g.euu.u
const method_7199 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 822 obf: g.euu._bfc
TextureManager.mainLogic = method_7199;

// 822 obf: g.euu.t
const method_7200 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_9620.clean(100);
};
// 822 obf: g.euu._bfd
TextureManager.mainDraw = method_7200;

// 822 obf: g.euu.c
const method_7201 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 822 obf: g.euu._lij
TextureManager.applyAnisotropicFilter = method_7201;
