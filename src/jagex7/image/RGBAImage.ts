import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _rn = mainLogic

// 780 obf: bootstrap.xr.a
const field_4754 = 1;
// 780 obf: bootstrap.xr.p
const field_4755 = 3e5;
// 780 obf: bootstrap.xr.A
let field_4756 = Date.now();
// 780 obf: bootstrap.xr.o
let field_4757: {
    // 780 obf: bootstrap._luh
    method_568: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 780 obf: bootstrap._lum
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 780 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 780 obf: bootstrap._ltd
    method_572: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 780 obf: bootstrap.xr.q
let field_4758: typeof TextureManager;
// 780 obf: bootstrap.xr.i
let field_4759: {
    // 780 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 780 obf: bootstrap.xr.j
let method_4212: (arg0: unknown, arg1: number) => unknown;
// 780 obf: bootstrap.xr.u
let field_4760 = 0;
// 780 obf: bootstrap.xr.f
let field_4761 = new Array<{
    // 780 obf: bootstrap._ozc
    method_911: (arg0: number) => boolean;

    // 780 obf: bootstrap._ozs
    method_915: () => unknown;

    // 780 obf: bootstrap._rn
    method_567: (arg0: number) => void;

    // 780 obf: bootstrap._ozg
    method_913: () => {
        field_1064: number;
        field_1051: number;
        field_1059: {
            field_1057: number;
            field_1058: number;
            field_1056: number;
            field_1055: number;
            field_1053: unknown;
            field_1052: unknown;
        };
        field_1060: { method_917: unknown }[];
    }[];

    // 780 obf: bootstrap._oyw
    method_242: () => Texture2D;
}>(0);

// 780 obf: bootstrap.xr.h
const field_4762 = new Array<{ field_1051: number; field_1065: number }>(0);
// 780 obf: bootstrap.xr.m
const field_4763 = new Array<{ method_243: () => number; method_917: (arg0: null) => void }>(0);
// 780 obf: bootstrap.xr.r
let field_4764 = 0;
// 780 obf: bootstrap.xr.b
const field_4765 = new Array<unknown>(0);
// 780 obf: bootstrap.xr.c
const field_4766 = new Array<unknown>(0);
// 780 obf: bootstrap.xr.v
let field_4767 = false;
// 780 obf: bootstrap.xr.s
let field_4768 = false;

// 780 obf: bootstrap.xr.e
const method_4213 = (
    arg0: number,
    arg1: {
        // 780 obf: bootstrap._sjl
        method_243: () => number;

        // 780 obf: bootstrap._sjo
        method_917: (arg0: null) => void;
    }
) => {
    field_4763.push(arg1);
    for (let var1 = 0; var1 < field_4762.length; var1++) {
        if (field_4762[var1].field_1051 === arg0) {
            field_4762[var1].field_1065++;
            return;
        }
    }
    field_4762.push({
        field_1051: arg0,
        field_1065: 1
    });
};

// 780 obf: bootstrap.xr.y
const method_4214 = (arg0: number) => {
    for (let var1 = 0; var1 < field_4761.length; var1++) {
        if (field_4761[var1].method_911(arg0)) {
            return field_4761[var1];
        }
    }
    return null;
};

// 780 obf: bootstrap.xr.k
const method_4215 = (
    arg0: {
        // 780 obf: bootstrap._bpj
        materialRgba: ArrayBuffer;
        // 780 obf: bootstrap._bsg
        field_1052: number;
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_1052;
    const var5 = arg0.width;
    const var6 = arg0.height;
    const var7 = var5 + var4 + var4;
    const var8 = var6 + var4 + var4;
    const var9 = var5 * var6;
    const var10 = var7 * var8;
    arg0.materialRgba = new ArrayBuffer(var10 * 4);
    const var11 = new Uint32Array(arg0.materialRgba);
    arg0.width = var7;
    arg0.height = var8;
    for (var1 = var7 * var4 + var4, var2 = 0; var2 < var9; var1 += var7, var2 += var5) {
        for (let var12 = 0; var12 < var5; var12++) {
            var11[var1 + var12] = var3[var2 + var12];
        }
    }
    if (arg1) {
        return;
    }
    for (var1 = 0; var1 < var4; var1++) {
        for (let var13 = 0; var13 < var5; var13++) {
            var11[var4 + var7 * var1 + var13] = var3[var13];
            var11[var4 + (var4 + var6 + var1) * var7 + var13] = var3[(var6 - 1) * var5 + var13];
        }
        for (let var14 = 0; var14 < var6; var14++) {
            var11[(var4 + var14) * var7 + var1] = var3[var14 * var5];
            var11[var4 + var5 + (var4 + var14) * var7 + var1] = var3[(var14 + 1) * var5 - 1];
        }
    }
    const var15 = var3[0];
    const var16 = var3[var5 - 1];
    const var17 = var3[var5 * (var6 - 1)];
    const var18 = var3[var5 * var6 - 1];
    for (let var19 = 0; var19 < var4; var19++) {
        for (let var20 = 0; var20 < var4; var20++) {
            var11[var19 * var7 + var20] = var15;
            var11[(var19 + 1) * var7 - var4 + var20] = var16;
            var11[var7 * (var8 - var19 - 1) + var20] = var17;
            var11[var7 * (var8 - var19) - var4 + var20] = var18;
        }
    }
};

// 780 obf: bootstrap.xr.B
const method_4216 = (
    arg0: {
        // 780 obf: bootstrap._bpj
        materialRgba: unknown;
        // 780 obf: bootstrap.height
        height: number;
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap._bsg
        field_1052: number;
    },
    arg1: number
): void => {
    method_4215(
        arg0 as {
            // 780 obf: bootstrap._bpj
            materialRgba: ArrayBuffer;
            // 780 obf: bootstrap._bsg
            field_1052: number;
            // 780 obf: bootstrap.width
            width: number;
            // 780 obf: bootstrap.height
            height: number;
        },
        1
    );
    let var1 = 0;
    const var2 = new Uint8Array(arg0.materialRgba as Iterable<number>);
    const var3 = new Uint8Array(var2);

    const var4 = arg1 >>> 24;
    const var5 = (arg1 >>> 16) & 255;
    const var6 = (arg1 >>> 8) & 255;
    const var7 = arg1 & 255;
    for (let var8 = 0; var8 < arg0.height; var8++) {
        for (let var9 = 0; var9 < arg0.width; var9++) {
            let var10: boolean = false;
            if (var3[var1 + 3] === 0) {
                if (var9 > 0 && var3[var1 - 1] !== 0) {
                    var10 = true;
                } else if (var8 > 0 && var3[var1 - arg0.width * 4 + 3] !== 0) {
                    var10 = true;
                } else if (var9 < arg0.width - 1 && var3[var1 + 7] !== 0) {
                    var10 = true;
                } else if (var8 < arg0.height - 1 && var3[var1 + arg0.width * 4 + 3] !== 0) {
                    var10 = true;
                }
            }
            if (var10) {
                var2[var1++] = var4;
                var2[var1++] = var5;
                var2[var1++] = var6;
                var2[var1++] = var7;
            } else {
                var1 += 4;
            }
        }
    }
};

// 780 obf: bootstrap.xr.z
const method_4217 = (
    arg0: {
        // 780 obf: bootstrap._bpj
        materialRgba: unknown;
        // 780 obf: bootstrap.height
        height: number;
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap._bsg
        field_1052: number;
    },
    arg1: number
): void => {
    method_4215(
        arg0 as {
            // 780 obf: bootstrap._bpj
            materialRgba: ArrayBuffer;
            // 780 obf: bootstrap._bsg
            field_1052: number;
            // 780 obf: bootstrap.width
            width: number;
            // 780 obf: bootstrap.height
            height: number;
        },
        1
    );
    const var1 = new Uint8Array(arg0.materialRgba as Iterable<number>);
    const var2 = (arg1 >>> 16) & 255;
    const var3 = (arg1 >>> 8) & 255;
    const var4 = arg1 & 255;
    const var5 = 255;

    for (let var6 = arg0.height - 1; var6 > 0; var6--) {
        for (let var7 = arg0.width - 1; var7 > 0; var7--) {
            const var8 = (var7 + var6 * arg0.width) * 4;
            if (var1[var8 + 3] === 0 && var1[var8 - 4 - 4 * arg0.width + 3] !== 0) {
                var1[var8] = var2;
                var1[var8 + 1] = var3;
                var1[var8 + 2] = var4;
                var1[var8 + 3] = var5;
            }
        }
    }
};

// 780 obf: bootstrap.xr.n
const method_4218 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_4759.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_1053: var3.method_583(),
        field_1052: field_4754
    };
    (method_4215 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_4215)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_4216(var4, 255);
        if (var5 === 2) {
            method_4216(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_4217(var4, var6);
    }
    return method_4219(var4, arg0);
};

// 780 obf: bootstrap.xr.x
const method_4219 = (
    arg0: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_4761.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 780 obf: bootstrap._ozc
                  method_911: (arg0: number) => unknown;

                  // 780 obf: bootstrap._ozs
                  method_915: () => unknown;

                  // 780 obf: bootstrap._rn
                  method_567: (arg0: number) => void;

                  // 780 obf: bootstrap._ozg
                  method_913: () => {
                      field_1064: number;
                      field_1051: number;
                      field_1059: {
                          field_1057: number;
                          field_1058: number;
                          field_1056: number;
                          field_1055: number;
                          field_1053: unknown;
                          field_1052: unknown;
                      };
                      field_1060: { method_917: unknown }[];
                  }[];

                  // 780 obf: bootstrap._oyw
                  method_242: () => Texture2D;
              }) = field_4761[var3];
        var1 = var2!.method_912(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_4760++;
        var2 = new SpriteAtlasManager({
            field_266: field_4757,
            field_926: field_4758,
            id: var4
        });
        (field_4761.push as ((arg0: typeof var2) => number) & typeof field_4761.push)(var2);
        var1 = var2.method_912(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('662 ' + arg0.width + '662 ' + arg0.height + '662 ');
        }
    }
    (
        var2!.method_914 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; field_1050: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_1052: number; field_1053: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 780 obf: bootstrap.xr.t
// 780 obf: bootstrap.xr
export class RGBAImage {
    // 780 obf: bootstrap.xr.d
    static #method_4220(arg0?: {
        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_4762.length; var1++) {
            const var2 = field_4762[var1].field_1051;
            let var3 = method_4214(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_4218> | null) = method_4218(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_4763.length; var4++) {
                    if (field_4763[var4].method_243() === var2) {
                        (field_4763[var4].method_917 as (arg0: typeof var3) => void)(var3);
                        field_4763.splice(var4, 1);
                        var4--;
                    }
                }
                field_4762.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 780 obf: bootstrap.xr._brn
    static method_918(): number {
        return field_4761.length;
    }

    // 780 obf: bootstrap.xr._brp
    static method_919(): boolean {
        return field_4767;
    }

    // 780 obf: bootstrap.xr._brr
    static method_920(arg0: boolean): void {
        field_4767 = arg0;
    }

    // 780 obf: bootstrap.xr._brs
    static method_921(): boolean {
        return field_4768;
    }

    // 780 obf: bootstrap.xr._bru
    static method_922(arg0: boolean): void {
        field_4768 = arg0;
    }

    // 780 obf: bootstrap.xr._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            method_568: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            method_572: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 780 obf: bootstrap._brw
        field_926: typeof TextureManager;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 780 obf: bootstrap._bry
        field_1063: unknown;
    }): void {
        field_4757 = arg0.field_266;
        field_4758 = arg0.field_926;
        field_4759 = arg0.js5ResourceProvider;
        method_4212 = arg0.field_1063 as (arg0: unknown, arg1: number) => unknown;
    }

    // 780 obf: bootstrap.xr._brz
    static method_923(arg0: number): unknown {
        let var1 = method_4214(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_4218> | null) = method_4218(arg0);
        }
        const var2 = method_4212(var1, arg0);
        if (var1 === null) {
            method_4213(
                arg0,
                var2 as {
                    // 780 obf: bootstrap._sjl
                    method_243: () => number;

                    // 780 obf: bootstrap._sjo
                    method_917: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 780 obf: bootstrap.xr._bsd
    static method_924(arg0: {
        // 780 obf: bootstrap._sjl
        method_243: () => number;
    }): undefined {
        const var1 = arg0.method_243();
        const var2 = field_4763.indexOf(arg0 as { method_243: () => number; method_917: (arg0: null) => void });
        field_4763.splice(var2, 1);
        for (let var3 = 0; var3 < field_4762.length; var3++) {
            if (field_4762[var3].field_1051 === var1) {
                if (--field_4762[var3].field_1065 === 0) {
                    field_4762.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 780 obf: bootstrap.xr._bsh
    static method_925(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_1053: {
                left: 0,
                field_830: 0,
                top: 0,
                field_831: 0
            },
            field_1052: arg3
        };
        const var2 = -++field_4764;
        const var3 = method_4219(var1, var2);
        return method_4212(var3, var2);
    }

    // 780 obf: bootstrap.xr._bsm
    static method_926(arg0: number): {
        method_911: (arg0: number) => boolean;
        method_915: () => unknown;
        method_567: (arg0: number) => void;
        method_913: () => unknown[];
        method_242: () => Texture2D;
    } {
        return field_4761[arg0];
    }

    // 780 obf: bootstrap.xr._bsn
    static method_927(arg0: number): unknown {
        return field_4761[arg0].method_915();
    }

    // 780 obf: bootstrap.xr._rn
    static method_567(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_4761.length; var2++) {
            field_4761[var2].method_567(var1);
        }
        if (var1 - field_4756 > field_4755) {
            field_4756 = var1;
            RGBAImage.#method_4221();
        }
    }

    // 780 obf: bootstrap.xr._ij
    static mainDraw(): void {
        RGBAImage.#method_4220(field_4759);
    }

    // 780 obf: bootstrap.xr._bsp
    static method_928(): void {
        field_4756 = Date.now();
        RGBAImage.#method_4221();
    }

    // 780 obf: bootstrap.xr._bsr
    static method_929(arg0: unknown): void {
        field_4765.push(arg0);
    }

    // 780 obf: bootstrap.xr._bss
    static method_930(arg0: unknown): void {
        field_4766.push(arg0);
    }

    // 780 obf: bootstrap.xr.g
    static readonly #method_4221 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_4766.length; var2++) {
            if ((field_4766[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_4765.length; var3++) {
            (field_4765[var3] as () => void)();
        }
        const var4 = field_4761;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_1051: number;
            field_1064: number;
            field_1059: {
                field_1057: number;
                field_1058: number;
                field_1056: number;
                field_1055: number;
                field_1053: unknown;
                field_1052: unknown;
            };
            field_1060: { method_917: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_913();
            const var9 = var4[var7].method_242();
            const var10 = field_4757.method_568(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.method_574();
            field_4757.bindOnscreenFramebuffer(var10);
            var10.method_746(var4[var7].method_242());
            field_4757.bindOnscreenFramebuffer(null);
            field_4757.gl.bindFramebuffer(field_4757.gl.FRAMEBUFFER, var10.method_916()!);
            field_4757.gl.framebufferTexture2D(
                field_4757.gl.FRAMEBUFFER,
                field_4757.gl.COLOR_ATTACHMENT0,
                field_4757.gl.TEXTURE_2D,
                var4[var7].method_242().method_573(),
                0
            );
            field_4757.method_572(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_4757.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_4757.gl.RGBA, field_4757.gl.UNSIGNED_BYTE, var11);
            field_4757.gl.bindFramebuffer(field_4757.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.method_582();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_1064 = var7;
                var6.push(
                    var8[var12] as {
                        field_1051: number;
                        field_1064: number;
                        field_1059: {
                            field_1057: number;
                            field_1058: number;
                            field_1056: number;
                            field_1055: number;
                            field_1053: unknown;
                            field_1052: unknown;
                        };
                        field_1060: { method_917: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 780 obf: bootstrap._ozh
                    field_1059: { field_1057: number; field_1058: number };
                },
                arg1: {
                    // 780 obf: bootstrap._ozh
                    field_1059: { field_1057: number; field_1058: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_1059.field_1057, arg1.field_1059.field_1058) -
                    Math.max(arg0.field_1059.field_1057, arg0.field_1059.field_1058)
                );
            }
        );
        field_4761 = new Array<{
            // 780 obf: bootstrap._ozc
            method_911: (arg0: number) => boolean;

            // 780 obf: bootstrap._ozs
            method_915: () => unknown;

            // 780 obf: bootstrap._rn
            method_567: (arg0: number) => void;

            // 780 obf: bootstrap._ozg
            method_913: () => {
                field_1064: number;
                field_1051: number;
                field_1059: {
                    field_1057: number;
                    field_1058: number;
                    field_1056: number;
                    field_1055: number;
                    field_1053: unknown;
                    field_1052: unknown;
                };
                field_1060: { method_917: unknown }[];
            }[];

            // 780 obf: bootstrap._oyw
            method_242: () => Texture2D;
        }>(0);
        field_4760 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_1051;
            const var15 = var6[var13].field_1064;
            const var16 = var6[var13].field_1059;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_1057 * var16.field_1058 * 4);
            let var20 = 0;
            for (let var21 = var16.field_1056 + var16.field_1058 - 1; var21 >= var16.field_1056; var21--) {
                for (let var22 = var16.field_1055; var22 < var16.field_1055 + var16.field_1057; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_1057,
                height: var16.field_1058,
                materialRgba: var19.buffer,
                field_1053: var16.field_1053,
                field_1052: var16.field_1052
            };
            const var25 = method_4219(var24, var14);
            if (var6[var13].field_1060 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_1060.length; var26++) {
                    var6[var13].field_1060[var26].method_917(var25, true);
                }
            }
        }
    };
}
