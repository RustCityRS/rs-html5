import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { TextureCube } from '../../../../hal/render/textures/TextureCube';
import { RGBAImage } from '../../../../image/RGBAImage';
import { class_101 } from '../../../../unidentified/class_101';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 854 obf: bootstrap.zp.h
let field_4667: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { field_710: ArrayBuffer; field_709: boolean; width: number; height: number } | null | undefined;

// 854 obf: bootstrap.zp.o
// 854 obf: bootstrap.zp
export class TextureManager {
    private constructor() {}

    // 854 obf: bootstrap.zp._mfo
    static readonly method_305 = (): boolean => {
        return field_4679;
    };

    // 854 obf: bootstrap.zp._bg
    static method_1: (arg0: {
        // 854 obf: bootstrap._bi
        field_261: { method_305: () => boolean };
        // 854 obf: bootstrap._bj
        js5ResourceProvider: {
            // 854 obf: bootstrap._uco
            method_401: (arg0: unknown) => boolean;

            // 854 obf: bootstrap._ucq
            method_589: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 854 obf: bootstrap._cql
        field_706: unknown;
        // 854 obf: bootstrap._cqm
        field_707: unknown;
        // 854 obf: bootstrap._cqp
        field_708: unknown;
        // 854 obf: bootstrap._enx
        textureFloatSupported: boolean;
    }) => void;

    // 854 obf: bootstrap.zp._ubz
    static method_434: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 854 obf: bootstrap.zp._ucb
    static method_590: (arg0: number) => TextureCube | null | undefined;

    // 854 obf: bootstrap.zp._ucd
    static method_591: typeof field_4667;

    // 854 obf: bootstrap.zp._rz
    static method_291: () => void;

    // 854 obf: bootstrap.zp._jg
    static mainDraw: () => void;

    // 854 obf: bootstrap.zp._jwt
    static method_446: () => void;
}
// 854 obf: bootstrap.zp.m
let field_4669: {
    // 854 obf: bootstrap._mfo
    method_305: () => boolean;
};
// 854 obf: bootstrap.zp.k
let field_4670: {
    // 854 obf: bootstrap._uco
    method_401: (arg0: unknown) => boolean;

    // 854 obf: bootstrap._ucq
    method_589: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 854 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 854 obf: bootstrap.zp.t
const field_4671 = 0;
// 854 obf: bootstrap.zp.c
const field_4672 = 1;
// 854 obf: bootstrap.zp.e
const field_4673 = 2;
// 854 obf: bootstrap.zp.j
const field_4674 = 3;
// 854 obf: bootstrap.zp.y
const field_4675 = 4;
// 854 obf: bootstrap.zp.b
let field_4676: unknown;
// 854 obf: bootstrap.zp.a
let field_4677: unknown;
// 854 obf: bootstrap.zp.x
let field_4678: unknown;
// 854 obf: bootstrap.zp.u
let field_4679 = false;

// 854 obf: bootstrap.zp.n
let field_4680: unknown;
// 854 obf: bootstrap.zp.v
const field_4681 = new LRUCache<Texture2D>({
    // 854 obf: bootstrap.zp._qn
    cacheSize: 8388608,

    // 854 obf: bootstrap.zp._qq
    method_521(arg0: Texture2D): void {
        arg0.method_129();
    },

    // 854 obf: bootstrap.zp._qr
    method_520(arg0: Texture2D): void {
        arg0.method_128();
    }
});

// 854 obf: bootstrap.zp.q
const method_4246 = (arg0: {
    // 854 obf: bootstrap._bi
    field_261: { method_305: () => boolean };
    // 854 obf: bootstrap._bj
    js5ResourceProvider: {
        // 854 obf: bootstrap._uco
        method_401: (arg0: unknown) => boolean;

        // 854 obf: bootstrap._ucq
        method_589: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 854 obf: bootstrap._cql
    field_706: unknown;
    // 854 obf: bootstrap._cqm
    field_707: unknown;
    // 854 obf: bootstrap._cqp
    field_708: unknown;
    // 854 obf: bootstrap._enx
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_261 !== undefined) {
        field_4669 = arg0.field_261;
        field_4670 = arg0.js5ResourceProvider;
        field_4676 = arg0.field_706;
        field_4677 = arg0.field_707;
        field_4678 = arg0.field_708;
        field_4679 = field_4669.method_305();
    } else {
        field_4679 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.method_1 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_1)({
        field_261: field_4669,
        field_520: TextureManager,
        field_522: TextureAtlasesInfo
    });
    (RGBAImage.method_1 as ((arg0: unknown) => void) & typeof RGBAImage.method_1)({
        field_261: field_4669,
        field_520: TextureManager,
        js5ResourceProvider: field_4670,
        field_701: class_101
    });
};
// 854 obf: bootstrap.zp._bg
TextureManager.method_1 = method_4246;

// 854 obf: bootstrap.zp._ubz
TextureManager.method_434 = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_4671) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_4681.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_4667(field_4671, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.field_709) {
                throw new Error('1757 ' + arg0 + '1757 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_4669,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4669, arg1, arg1, var3.field_710, true, true, true, var3.field_709);
            field_4681.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 854 obf: bootstrap.zp.d
const field_4682 = (TextureManager as typeof TextureManager & { method_558: unknown }).method_558;

// 854 obf: bootstrap.zp._ucb
TextureManager.method_590 = (arg0: number) => {
    if (!MaterialManager.method_448()) {
        return null;
    }
    const var1 = MaterialManager.method_449(arg0);
    if (var1 === undefined) {
        throw new Error('1758 ' + arg0);
    }
    if (!var1.method_399()) {
        throw new Error('1759 ' + arg0 + '1759 ');
    }
    const var2 = var1.method_416();
    const var3 = var1.getSize();
    const var4 = field_4667(field_4675, arg0, var3, var2);
    if (var4 === null) {
        return null;
    }
    if (var4 === undefined) {
        return undefined;
    }
    if (var4.field_710.byteLength !== var3 * var3 * 6 * 4) {
        throw new Error('1760 ' + arg0 + '1760 ');
    }
    return new (
        TextureCube as (new (arg0: typeof field_4669, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_4669, var3, var3, var4.field_710, false);
};
// 854 obf: bootstrap.zp.i
const field_4683 = TextureManager.method_590;

// 854 obf: bootstrap.zp._ucd
TextureManager.method_591 = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_4671 || arg0 === field_4675) {
        var1 = field_4676;
    } else if (arg0 === field_4674) {
        var1 = field_4677;
    }

    if (!field_4670.method_401(var1)) {
        return null;
    }
    const var2 = field_4670.method_589(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_4671 && arg3) {
        throw new Error('1761 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_4669.method_305()) {
        var3 = field_4670.method_589(field_4677, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_4670.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_4670.getFile(field_4677, arg1, 0, Js5FetchPriority.COPY);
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
        field_710: var5,
        field_709: var6,
        width: arg2,
        height: arg2
    };
};
// 854 obf: bootstrap.zp.h
field_4667 = TextureManager.method_591;

// 854 obf: bootstrap.zp.r
const method_4247 = (): void => {
    TextureAtlasManager.method_291();
    RGBAImage.method_291();
};
// 854 obf: bootstrap.zp._rz
TextureManager.method_291 = method_4247;

// 854 obf: bootstrap.zp.g
const method_4248 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_4681.method_523(100);
};
// 854 obf: bootstrap.zp._jg
TextureManager.mainDraw = method_4248;

// 854 obf: bootstrap.zp.s
const method_4249 = (): void => {
    TextureAtlasManager.method_446();
};
// 854 obf: bootstrap.zp._jwt
TextureManager.method_446 = method_4249;
