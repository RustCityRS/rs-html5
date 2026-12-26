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

// 855 obf: h.euu.d
let field_9579: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 855 obf: h.euu.k
// 855 obf: h.euu
export class TextureManager {
    private constructor() {}

    // 855 obf: h.euu._djc
    static readonly isTextureFloatSupported = (): boolean => field_9591;

    // 855 obf: h.euu._bg
    static init: (arg0: {
        // 855 obf: h._bi
        field_8698: { isTextureFloatSupported: () => boolean };
        // 855 obf: h._bk
        js5ResourceProvider: {
            // 855 obf: h._lja
            indexReady: (arg0: unknown) => boolean;

            // 855 obf: h._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 855 obf: h.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 855 obf: h._bdu
        texturesDiffusePngJs5: unknown;
        // 855 obf: h._bdv
        texturesHdrPngJs5: unknown;
        // 855 obf: h._bdy
        spritesJs5: unknown;
        // 855 obf: h._emt
        textureFloatSupported: boolean;
    }) => void;

    // 855 obf: h.euu._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 855 obf: h.euu._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 855 obf: h.euu._lig
    static getTextureData: typeof field_9579;

    // 855 obf: h.euu._bfc
    static mainLogic: () => void;

    // 855 obf: h.euu._bfd
    static mainDraw: () => void;

    // 855 obf: h.euu._lij
    static applyAnisotropicFilter: () => void;
}
// 855 obf: h.euu.i
let field_9581: {
    // 855 obf: h._djc
    isTextureFloatSupported: () => boolean;
};
// 855 obf: h.euu.g
let field_9582: {
    // 855 obf: h._lja
    indexReady: (arg0: unknown) => boolean;

    // 855 obf: h._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 855 obf: h.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 855 obf: h.euu.n
const field_9583 = 0;
// 855 obf: h.euu.a
const field_9584 = 1;
// 855 obf: h.euu.b
const field_9585 = 2;
// 855 obf: h.euu.h
const field_9586 = 3;
// 855 obf: h.euu.v
const field_9587 = 4;
// 855 obf: h.euu.r
let field_9588: unknown;
// 855 obf: h.euu.q
let field_9589: unknown;
// 855 obf: h.euu.o
let field_9590: unknown;
// 855 obf: h.euu.m
let field_9591 = false;

// 855 obf: h.euu.j
let field_9592: unknown;
// 855 obf: h.euu.s
const field_9593 = new LRUCache<Texture2D>({
    // 855 obf: h.euu._tu
    cacheSize: 8388608,

    // 855 obf: h.euu._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 855 obf: h.euu._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 855 obf: h.euu.l
const method_7185 = (arg0: {
    // 855 obf: h._bi
    field_8698: { isTextureFloatSupported: () => boolean };
    // 855 obf: h._bk
    js5ResourceProvider: {
        // 855 obf: h._lja
        indexReady: (arg0: unknown) => boolean;

        // 855 obf: h._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 855 obf: h.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 855 obf: h._bdu
    texturesDiffusePngJs5: unknown;
    // 855 obf: h._bdv
    texturesHdrPngJs5: unknown;
    // 855 obf: h._bdy
    spritesJs5: unknown;
    // 855 obf: h._emt
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_8698 !== undefined) {
        field_9581 = arg0.field_8698;
        field_9582 = arg0.js5ResourceProvider;
        field_9588 = arg0.texturesDiffusePngJs5;
        field_9589 = arg0.texturesHdrPngJs5;
        field_9590 = arg0.spritesJs5;
        field_9591 = field_9581.isTextureFloatSupported();
    } else {
        field_9591 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_8698: field_9581,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_8698: field_9581,
        textureManager: TextureManager,
        js5ResourceProvider: field_9582,
        field_8916: SpriteAtlasReference
    });
};
// 855 obf: h.euu._bg
TextureManager.init = method_7185;

// 855 obf: h.euu._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_9583) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_9593.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_9579(field_9583, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('2609 ' + arg0 + '2609 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_9581,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_9581, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_9593.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 855 obf: h.euu.p
const field_9594 = (TextureManager as typeof TextureManager & { method_6682: unknown }).method_6682;

// 855 obf: h.euu._lif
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
    const var4 = field_9579(field_9587, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_9581, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_9581, var3, var3, var4.texels, false);
};
// 855 obf: h.euu.e
const field_9595 = TextureManager.getCubemapTexture;

// 855 obf: h.euu._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_9583 || arg0 === field_9587) {
        var1 = field_9588;
    } else if (arg0 === field_9586) {
        var1 = field_9589;
    }

    if (!field_9582.indexReady(var1)) {
        return null;
    }
    const var2 = field_9582.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_9583 && arg3) {
        throw new Error('2613 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_9581.isTextureFloatSupported()) {
        var3 = field_9582.fileReady(field_9589, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_9582.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_9582.getFile(field_9589, arg1, 0, Js5FetchPriority.COPY);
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
// 855 obf: h.euu.d
field_9579 = TextureManager.getTextureData;

// 855 obf: h.euu.u
const method_7186 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 855 obf: h.euu._bfc
TextureManager.mainLogic = method_7186;

// 855 obf: h.euu.t
const method_7187 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_9593.clean(100);
};
// 855 obf: h.euu._bfd
TextureManager.mainDraw = method_7187;

// 855 obf: h.euu.c
const method_7188 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 855 obf: h.euu._lij
TextureManager.applyAnisotropicFilter = method_7188;
