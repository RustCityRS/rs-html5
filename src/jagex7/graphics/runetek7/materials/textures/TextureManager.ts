import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { TextureCube } from '../../../../hal/render/textures/TextureCube';
import { RGBAImage } from '../../../../image/RGBAImage';
import { class_62 } from '../../../../unidentified/class_62';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo } from './TextureAtlasesInfo';

// 855 obf: bootstrap.mi.e
let field_4749: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: boolean
) => { field_876: ArrayBuffer; field_875: boolean; width: number; height: number } | null | undefined;

// 855 obf: bootstrap.mi.r
// 855 obf: bootstrap.mi
export class TextureManager {
    private constructor() {}

    // 855 obf: bootstrap.mi._mfy
    static readonly method_94 = (): boolean => {
        return field_4761;
    };

    // 855 obf: bootstrap.mi._bg
    static method_1: (arg0: {
        // 855 obf: bootstrap._bi
        field_129: { method_94: () => boolean };
        // 855 obf: bootstrap._bj
        js5ResourceProvider: {
            // 855 obf: bootstrap._ucr
            method_153: (arg0: unknown) => boolean;

            // 855 obf: bootstrap._ucu
            method_778: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
        };
        // 855 obf: bootstrap._cpv
        field_872: unknown;
        // 855 obf: bootstrap._cpx
        field_873: unknown;
        // 855 obf: bootstrap._cpz
        field_874: unknown;
        // 855 obf: bootstrap._emt
        textureFloatSupported: boolean;
    }) => void;

    // 855 obf: bootstrap.mi._uby
    static method_187: (arg0: number, arg1: number, arg2: boolean) => {} | null | undefined;

    // 855 obf: bootstrap.mi._uca
    static method_779: (arg0: number) => TextureCube | null | undefined;

    // 855 obf: bootstrap.mi._ucc
    static method_780: typeof field_4749;

    // 855 obf: bootstrap.mi._rw
    static method_124: () => void;

    // 855 obf: bootstrap.mi._iu
    static mainDraw: () => void;

    // 855 obf: bootstrap.mi._jxd
    static method_200: () => void;
}
// 855 obf: bootstrap.mi.o
let field_4751: {
    // 855 obf: bootstrap._mfy
    method_94: () => boolean;
};
// 855 obf: bootstrap.mi.m
let field_4752: {
    // 855 obf: bootstrap._ucr
    method_153: (arg0: unknown) => boolean;

    // 855 obf: bootstrap._ucu
    method_778: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

    // 855 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
};
// 855 obf: bootstrap.mi.v
const field_4753 = 0;
// 855 obf: bootstrap.mi.b
const field_4754 = 1;
// 855 obf: bootstrap.mi.c
const field_4755 = 2;
// 855 obf: bootstrap.mi.k
const field_4756 = 3;
// 855 obf: bootstrap.mi.y
const field_4757 = 4;
// 855 obf: bootstrap.mi.j
let field_4758: unknown;
// 855 obf: bootstrap.mi.g
let field_4759: unknown;
// 855 obf: bootstrap.mi.d
let field_4760: unknown;
// 855 obf: bootstrap.mi.n
let field_4761 = false;

// 855 obf: bootstrap.mi.q
let field_4762: unknown;
// 855 obf: bootstrap.mi.x
const field_4763 = new LRUCache<Texture2D>({
    // 855 obf: bootstrap.mi._qh
    cacheSize: 8388608,

    // 855 obf: bootstrap.mi._qk
    method_452(arg0: Texture2D): void {
        arg0.method_90();
    },

    // 855 obf: bootstrap.mi._ql
    method_451(arg0: Texture2D): void {
        arg0.method_91();
    }
});

// 855 obf: bootstrap.mi.s
const method_4355 = (arg0: {
    // 855 obf: bootstrap._bi
    field_129: { method_94: () => boolean };
    // 855 obf: bootstrap._bj
    js5ResourceProvider: {
        // 855 obf: bootstrap._ucr
        method_153: (arg0: unknown) => boolean;

        // 855 obf: bootstrap._ucu
        method_778: (arg0: unknown, arg1: number, arg2: number, arg3: number) => boolean | undefined;

        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => Packet;
    };
    // 855 obf: bootstrap._cpv
    field_872: unknown;
    // 855 obf: bootstrap._cpx
    field_873: unknown;
    // 855 obf: bootstrap._cpz
    field_874: unknown;
    // 855 obf: bootstrap._emt
    textureFloatSupported: boolean;
}): void => {
    if (arg0.field_129 !== undefined) {
        field_4751 = arg0.field_129;
        field_4752 = arg0.js5ResourceProvider;
        field_4758 = arg0.field_872;
        field_4759 = arg0.field_873;
        field_4760 = arg0.field_874;
        field_4761 = field_4751.method_94();
    } else {
        field_4761 = arg0.textureFloatSupported;
    }
    (TextureAtlasManager.method_1 as ((arg0: unknown) => void) & typeof TextureAtlasManager.method_1)({
        field_129: field_4751,
        field_135: TextureManager,
        field_868: TextureAtlasesInfo
    });
    (RGBAImage.method_1 as ((arg0: unknown) => void) & typeof RGBAImage.method_1)({
        field_129: field_4751,
        field_135: TextureManager,
        js5ResourceProvider: field_4752,
        field_423: class_62
    });
};
// 855 obf: bootstrap.mi._bg
TextureManager.method_1 = method_4355;

// 855 obf: bootstrap.mi._uby
TextureManager.method_187 = (arg0: number, arg1: number, arg2: boolean) => {
    const var1 = arg0 + Math.pow(2, 36 + field_4753) + (arg2 ? 1 : 0) * Math.pow(2, 35);
    const var2 = field_4763.find(var1);
    if (var2 !== null) {
        return var2;
    } else {
        const var3 = field_4749(field_4753, arg0, arg1, arg2);
        if (var3 === null) {
            return null;
        }
        if (var3 !== undefined) {
            if (arg2 && !var3.field_875) {
                throw new Error('1548 ' + arg0 + '1548 ');
            }
            const var4 = new (
                Texture2D as (new (
                    arg0: typeof field_4751,
                    arg1: number,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: unknown
                ) => Texture2D) &
                    typeof Texture2D
            )(field_4751, arg1, arg1, var3.field_876, true, true, true, var3.field_875);
            field_4763.put(var4, var3.width * var3.height, var1);
            return var4;
        }
        return undefined;
    }
};
// 855 obf: bootstrap.mi.a
const field_4764 = (TextureManager as typeof TextureManager & { method_114: unknown }).method_114;

// 855 obf: bootstrap.mi._uca
TextureManager.method_779 = (arg0: number) => {
    if (!MaterialManager.method_176()) {
        return null;
    }
    const var1 = MaterialManager.method_177(arg0);
    if (var1 === undefined) {
        throw new Error('1549 ' + arg0);
    }
    if (!var1.method_30()) {
        throw new Error('1550 ' + arg0 + '1550 ');
    }
    const var2 = var1.method_66();
    const var3 = var1.getSize();
    const var4 = field_4749(field_4757, arg0, var3, var2);
    if (var4 === null) {
        return null;
    }
    if (var4 === undefined) {
        return undefined;
    }
    if (var4.field_876.byteLength !== var3 * var3 * 6 * 4) {
        throw new Error('1551 ' + arg0 + '1551 ');
    }
    return new (
        TextureCube as (new (arg0: typeof field_4751, arg1: number, arg2: number, arg3: unknown, arg4: boolean) => TextureCube) &
            typeof TextureCube
    )(field_4751, var3, var3, var4.field_876, false);
};
// 855 obf: bootstrap.mi.i
const field_4765 = TextureManager.method_779;

// 855 obf: bootstrap.mi._ucc
TextureManager.method_780 = (arg0: number, arg1: number, arg2: number, arg3: boolean) => {
    let var1: unknown = undefined;
    if (arg0 === field_4753 || arg0 === field_4757) {
        var1 = field_4758;
    } else if (arg0 === field_4756) {
        var1 = field_4759;
    }

    if (!field_4752.method_153(var1)) {
        return null;
    }
    const var2 = field_4752.method_778(var1, arg1, 0, Priority.LOW);
    if (arg0 !== field_4753 && arg3) {
        throw new Error('1552 ');
    }
    let var3: boolean | undefined = undefined;
    if (arg3 && field_4751.method_94()) {
        var3 = field_4752.method_778(field_4759, arg1, 0, Priority.LOW);
    }
    if (var2 === undefined) {
        return undefined;
    }
    if (!var2 || var3 === false) {
        return null;
    }
    const var4 = field_4752.getFile(var1, arg1, 0, Js5FetchPriority.COPY);
    let var5 = var4.getData();
    let var6 = false;
    if (var3) {
        const var7 = field_4752.getFile(field_4759, arg1, 0, Js5FetchPriority.COPY);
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
        field_876: var5,
        field_875: var6,
        width: arg2,
        height: arg2
    };
};
// 855 obf: bootstrap.mi.e
field_4749 = TextureManager.method_780;

// 855 obf: bootstrap.mi.u
const method_4356 = (): void => {
    TextureAtlasManager.method_124();
    RGBAImage.method_124();
};
// 855 obf: bootstrap.mi._rw
TextureManager.method_124 = method_4356;

// 855 obf: bootstrap.mi.t
const method_4357 = (): void => {
    TextureAtlasManager.mainDraw();
    RGBAImage.mainDraw();
    field_4763.method_454(100);
};
// 855 obf: bootstrap.mi._iu
TextureManager.mainDraw = method_4357;

// 855 obf: bootstrap.mi.h
const method_4358 = (): void => {
    TextureAtlasManager.method_200();
};
// 855 obf: bootstrap.mi._jxd
TextureManager.method_200 = method_4358;
