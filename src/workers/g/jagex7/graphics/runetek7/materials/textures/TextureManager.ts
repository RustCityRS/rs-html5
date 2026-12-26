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

// 854 obf: g.euu.d
let field_9585: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 854 obf: g.euu.k
// 854 obf: g.euu
export class TextureManager {
    private constructor() {}

    // 854 obf: g.euu._djc
    static readonly isTextureFloatSupported = (): boolean => field_9597;

    // 854 obf: g.euu._bg
    static init: (arg0: {
        // 854 obf: g._bi
        field_8704: { isTextureFloatSupported: () => boolean };
        // 854 obf: g._bk
        js5ResourceProvider: {
            // 854 obf: g._lja
            indexReady: (arg0: unknown) => boolean;

            // 854 obf: g._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 854 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 854 obf: g._bdu
        texturesDiffusePngJs5: unknown;
        // 854 obf: g._bdv
        texturesHdrPngJs5: unknown;
        // 854 obf: g._bdy
        spritesJs5: unknown;
        // 854 obf: g._enx
        textureFloatSupported: boolean;
    }) => void;

    // 854 obf: g.euu._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 854 obf: g.euu._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 854 obf: g.euu._lig
    static getTextureData: typeof field_9585;

    // 854 obf: g.euu._bfc
    static mainLogic: () => void;

    // 854 obf: g.euu._bfd
    static mainDraw: () => void;

    // 854 obf: g.euu._lij
    static applyAnisotropicFilter: () => void;
}
// 854 obf: g.euu.i
let field_9587: {
    // 854 obf: g._djc
    isTextureFloatSupported: () => boolean;
};
// 854 obf: g.euu.g
let field_9588: {
    // 854 obf: g._lja
    indexReady: (arg0: unknown) => boolean;

    // 854 obf: g._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 854 obf: g.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 854 obf: g.euu.n
const field_9589 = 0;
// 854 obf: g.euu.a
const field_9590 = 1;
// 854 obf: g.euu.b
const field_9591 = 2;
// 854 obf: g.euu.h
const field_9592 = 3;
// 854 obf: g.euu.v
const field_9593 = 4;
// 854 obf: g.euu.r
let field_9594: unknown;
// 854 obf: g.euu.q
let field_9595: unknown;
// 854 obf: g.euu.o
let field_9596: unknown;
// 854 obf: g.euu.m
let field_9597 = false;

// 854 obf: g.euu.j
let field_9598: unknown;
// 854 obf: g.euu.s
const field_9599 = new LRUCache<Texture2D>({
    // 854 obf: g.euu._tu
    cacheSize: 8388608,

    // 854 obf: g.euu._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 854 obf: g.euu._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 854 obf: g.euu.l
const method_7182 = (arg0: {
    // 854 obf: g._bi
    field_8704: { isTextureFloatSupported: () => boolean };
    // 854 obf: g._bk
    js5ResourceProvider: {
        // 854 obf: g._lja
        indexReady: (arg0: unknown) => boolean;

        // 854 obf: g._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 854 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 854 obf: g._bdu
    texturesDiffusePngJs5: unknown;
    // 854 obf: g._bdv
    texturesHdrPngJs5: unknown;
    // 854 obf: g._bdy
    spritesJs5: unknown;
    // 854 obf: g._enx
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_8704 !== undefined) {
        field_9587 = arg0.field_8704;
        field_9588 = arg0.js5ResourceProvider;
        field_9594 = arg0.texturesDiffusePngJs5;
        field_9595 = arg0.texturesHdrPngJs5;
        field_9596 = arg0.spritesJs5;
        field_9597 = field_9587.isTextureFloatSupported();
    } else {
        field_9597 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_8704: field_9587,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_8704: field_9587,
        textureManager: TextureManager,
        js5ResourceProvider: field_9588,
        field_8922: SpriteAtlasReference
    });
};
// 854 obf: g.euu._bg
TextureManager.init = method_7182;

// 854 obf: g.euu._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_9589) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_9599.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_9585(field_9589, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('2609 ' + arg0 + '2609 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_9587,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_9587, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_9599.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 854 obf: g.euu.p
const field_9600 = (TextureManager as typeof TextureManager & { method_6677: unknown }).method_6677;

// 854 obf: g.euu._lif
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
    const var4 = field_9585(field_9593, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_9587, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_9587, var3, var3, var4.texels, false);
};
// 854 obf: g.euu.e
const field_9601 = TextureManager.getCubemapTexture;

// 854 obf: g.euu._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_9589 || arg0 === field_9593) {
        var1 = field_9594;
    } else if (arg0 === field_9592) {
        var1 = field_9595;
    }

    if (!field_9588.indexReady(var1)) {
        return null;
    }
    const var2 = field_9588.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_9589 && arg3) {
        throw new Error('2613 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_9587.isTextureFloatSupported()) {
        var3 = field_9588.fileReady(field_9595, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_9588.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_9588.getFile(field_9595, arg1, 0, Js5FetchPriority.COPY);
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
// 854 obf: g.euu.d
field_9585 = TextureManager.getTextureData;

// 854 obf: g.euu.u
const method_7183 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 854 obf: g.euu._bfc
TextureManager.mainLogic = method_7183;

// 854 obf: g.euu.t
const method_7184 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_9599.clean(100);
};
// 854 obf: g.euu._bfd
TextureManager.mainDraw = method_7184;

// 854 obf: g.euu.c
const method_7185 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 854 obf: g.euu._lij
TextureManager.applyAnisotropicFilter = method_7185;
