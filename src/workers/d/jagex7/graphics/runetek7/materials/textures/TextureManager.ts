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

// 831 obf: d.dcv.d
let field_8280: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { texels: ArrayBuffer; texelsHdr: boolean; width: number; height: number } | null | undefined;

// 831 obf: d.dcv.k
// 831 obf: d.dcv
export class TextureManager {
    private constructor() {}

    // 831 obf: d.dcv._djc
    static readonly isTextureFloatSupported = (): boolean => field_8292;

    // 831 obf: d.dcv._bg
    static init: (arg0: {
        // 831 obf: d._bi
        field_7452: { isTextureFloatSupported: () => boolean };
        // 831 obf: d._bk
        js5ResourceProvider: {
            // 831 obf: d._lja
            indexReady: (arg0: unknown) => boolean;

            // 831 obf: d._ljc
            fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 831 obf: d.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 831 obf: d._bdu
        texturesDiffusePngJs5: unknown;
        // 831 obf: d._bdv
        texturesHdrPngJs5: unknown;
        // 831 obf: d._bdy
        spritesJs5: unknown;
        // 831 obf: d._eqm
        textureFloatSupported: boolean;
    }) => void;

    // 831 obf: d.dcv._lie
    static getTexture: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 831 obf: d.dcv._lif
    static getCubemapTexture: (arg0: number) => TextureCube | null | undefined;

    // 831 obf: d.dcv._lig
    static getTextureData: typeof field_8280;

    // 831 obf: d.dcv._bfc
    static mainLogic: () => void;

    // 831 obf: d.dcv._bfd
    static mainDraw: () => void;

    // 831 obf: d.dcv._lij
    static applyAnisotropicFilter: () => void;
}
// 831 obf: d.dcv.i
let field_8282: {
    // 831 obf: d._djc
    isTextureFloatSupported: () => boolean;
};
// 831 obf: d.dcv.g
let field_8283: {
    // 831 obf: d._lja
    indexReady: (arg0: unknown) => boolean;

    // 831 obf: d._ljc
    fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 831 obf: d.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 831 obf: d.dcv.n
const field_8284 = 0;
// 831 obf: d.dcv.a
const field_8285 = 1;
// 831 obf: d.dcv.b
const field_8286 = 2;
// 831 obf: d.dcv.h
const field_8287 = 3;
// 831 obf: d.dcv.v
const field_8288 = 4;
// 831 obf: d.dcv.r
let field_8289: unknown;
// 831 obf: d.dcv.q
let field_8290: unknown;
// 831 obf: d.dcv.o
let field_8291: unknown;
// 831 obf: d.dcv.m
let field_8292 = false;

// 831 obf: d.dcv.j
let field_8293: unknown;
// 831 obf: d.dcv.s
const field_8294 = new LRUCache<Texture2D>({
    // 831 obf: d.dcv._tu
    cacheSize: 8388608,

    // 831 obf: d.dcv._tv
    cacheAddListener(arg0: Texture2D): void {
        arg0.incRefCount();
    },

    // 831 obf: d.dcv._tw
    cacheRemoveListener(arg0: Texture2D): void {
        arg0.decRefCount();
    }
});

// 831 obf: d.dcv.l
const method_6315 = (arg0: {
    // 831 obf: d._bi
    field_7452: { isTextureFloatSupported: () => boolean };
    // 831 obf: d._bk
    js5ResourceProvider: {
        // 831 obf: d._lja
        indexReady: (arg0: unknown) => boolean;

        // 831 obf: d._ljc
        fileReady: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 831 obf: d.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 831 obf: d._bdu
    texturesDiffusePngJs5: unknown;
    // 831 obf: d._bdv
    texturesHdrPngJs5: unknown;
    // 831 obf: d._bdy
    spritesJs5: unknown;
    // 831 obf: d._eqm
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_7452 !== undefined) {
        field_8282 = arg0.field_7452;
        field_8283 = arg0.js5ResourceProvider;
        field_8289 = arg0.texturesDiffusePngJs5;
        field_8290 = arg0.texturesHdrPngJs5;
        field_8291 = arg0.spritesJs5;
        field_8292 = field_8282.isTextureFloatSupported();
    } else {
        field_8292 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.init as ((arg0: unknown) => void) & typeof TextureAtlasManager.init)({
        field_7452: field_8282,
        textureManager: TextureManager,
        buildTextureAtlas: TextureAtlasesInfo
    });
    (RGBAImage.init as ((arg0: unknown) => void) & typeof RGBAImage.init)({
        field_7452: field_8282,
        textureManager: TextureManager,
        js5ResourceProvider: field_8283,
        field_7648: SpriteAtlasReference
    });
};
// 831 obf: d.dcv._bg
TextureManager.init = method_6315;

// 831 obf: d.dcv._lie
TextureManager.getTexture = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_8284) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_8294.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_8280(field_8284, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.texelsHdr) {
                throw new Error('1885 ' + arg0 + '1885 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_8282,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_8282, arg1, arg1, var3.texels, true, true, true, var3.texelsHdr);
            field_8294.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 831 obf: d.dcv.p
const field_8295 = (TextureManager as typeof TextureManager & { method_5717: unknown }).method_5717;

// 831 obf: d.dcv._lif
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
    const var4 = field_8280(field_8288, arg0, var3, var2);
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
        TextureCube as (new (arg0: typeof field_8282, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_8282, var3, var3, var4.texels, false);
};
// 831 obf: d.dcv.e
const field_8296 = TextureManager.getCubemapTexture;

// 831 obf: d.dcv._lig
TextureManager.getTextureData = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_8284 || arg0 === field_8288) {
        var1 = field_8289;
    } else if (arg0 === field_8287) {
        var1 = field_8290;
    }

    if (!field_8283.indexReady(var1)) {
        return null;
    }
    const var2 = field_8283.fileReady(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_8284 && arg3) {
        throw new Error('1889 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_8282.isTextureFloatSupported()) {
        var3 = field_8283.fileReady(field_8290, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_8283.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_8283.getFile(field_8290, arg1, 0, Js5FetchPriority.COPY);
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
// 831 obf: d.dcv.d
field_8280 = TextureManager.getTextureData;

// 831 obf: d.dcv.u
const method_6316 = (): void => {
    TextureAtlasManager.mainLogic();
    RGBAImage.mainLogic();
};
// 831 obf: d.dcv._bfc
TextureManager.mainLogic = method_6316;

// 831 obf: d.dcv.t
const method_6317 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_8294.clean(100);
};
// 831 obf: d.dcv._bfd
TextureManager.mainDraw = method_6317;

// 831 obf: d.dcv.c
const method_6318 = (): void => {
    TextureAtlasManager.applyAnisotropicFilter();
};
// 831 obf: d.dcv._lij
TextureManager.applyAnisotropicFilter = method_6318;
