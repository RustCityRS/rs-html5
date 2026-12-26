import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.zl.a
const field_4370 = 1;
// 855 obf: bootstrap.zl.r
const field_4371 = 3e5;
// 855 obf: bootstrap.zl.D
let field_4372 = Date.now();
// 855 obf: bootstrap.zl.v
let field_4373: {
    // 855 obf: bootstrap._mjo
    method_180: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 855 obf: bootstrap._mjs
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 855 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 855 obf: bootstrap._mie
    method_203: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 855 obf: bootstrap.zl.n
let field_4374: typeof TextureManager;
// 855 obf: bootstrap.zl.s
let field_4375: {
    // 855 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 855 obf: bootstrap.zl.k
let method_4049: (arg0: unknown, arg1: number) => unknown;
// 855 obf: bootstrap.zl.z
let field_4376 = 0;
// 855 obf: bootstrap.zl.i
let field_4377 = new Array<{
    // 855 obf: bootstrap._pxb
    method_118: (arg0: number) => boolean;

    // 855 obf: bootstrap._pxu
    method_123: () => unknown;

    // 855 obf: bootstrap._rw
    method_124: (arg0: number) => void;

    // 855 obf: bootstrap._pxe
    method_121: () => {
        field_424: number;
        field_136: number;
        field_148: { field_142: number; field_143: number; field_141: number; field_140: number; field_138: unknown; field_137: unknown };
        field_149: { method_205: unknown }[];
    }[];

    // 855 obf: bootstrap._pwv
    method_114: () => Texture2D;
}>(0);

// 855 obf: bootstrap.zl.j
const field_4378 = new Array<{ field_136: number; field_425: number }>(0);
// 855 obf: bootstrap.zl.o
const field_4379 = new Array<{ method_204: () => number; method_205: (arg0: null) => void }>(0);
// 855 obf: bootstrap.zl.t
let field_4380 = 0;
// 855 obf: bootstrap.zl.c
const field_4381 = new Array<unknown>(0);
// 855 obf: bootstrap.zl.d
const field_4382 = new Array<unknown>(0);
// 855 obf: bootstrap.zl.A
let field_4383 = false;
// 855 obf: bootstrap.zl.x
let field_4384 = false;

// 855 obf: bootstrap.zl.h
const method_4050 = (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap._trm
        method_204: () => number;

        // 855 obf: bootstrap._trq
        method_205: (arg0: null) => void;
    }
) => {
    field_4379.push(arg1);
    for (let var1 = 0; var1 < field_4378.length; var1++) {
        if (field_4378[var1].field_136 === arg0) {
            field_4378[var1].field_425++;
            return;
        }
    }
    field_4378.push({
        field_136: arg0,
        field_425: 1
    });
};

// 855 obf: bootstrap.zl.b
const method_4051 = (arg0: number) => {
    for (let var1 = 0; var1 < field_4377.length; var1++) {
        if (field_4377[var1].method_118(arg0)) {
            return field_4377[var1];
        }
    }
    return null;
};

// 855 obf: bootstrap.zl.m
const method_4052 = (
    arg0: {
        // 855 obf: bootstrap._bpn
        materialRgba: ArrayBuffer;
        // 855 obf: bootstrap._bsh
        field_137: number;
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_137;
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

// 855 obf: bootstrap.zl.B
const method_4053 = (
    arg0: {
        // 855 obf: bootstrap._bpn
        materialRgba: unknown;
        // 855 obf: bootstrap.height
        height: number;
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap._bsh
        field_137: number;
    },
    arg1: number
): void => {
    method_4052(
        arg0 as {
            // 855 obf: bootstrap._bpn
            materialRgba: ArrayBuffer;
            // 855 obf: bootstrap._bsh
            field_137: number;
            // 855 obf: bootstrap.width
            width: number;
            // 855 obf: bootstrap.height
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

// 855 obf: bootstrap.zl.C
const method_4054 = (
    arg0: {
        // 855 obf: bootstrap._bpn
        materialRgba: unknown;
        // 855 obf: bootstrap.height
        height: number;
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap._bsh
        field_137: number;
    },
    arg1: number
): void => {
    method_4052(
        arg0 as {
            // 855 obf: bootstrap._bpn
            materialRgba: ArrayBuffer;
            // 855 obf: bootstrap._bsh
            field_137: number;
            // 855 obf: bootstrap.width
            width: number;
            // 855 obf: bootstrap.height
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

// 855 obf: bootstrap.zl.q
const method_4055 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_4375.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_138: var3.method_133(),
        field_137: field_4370
    };
    (method_4052 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_4052)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_4053(var4, 255);
        if (var5 === 2) {
            method_4053(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_4054(var4, var6);
    }
    return method_4056(var4, arg0);
};

// 855 obf: bootstrap.zl.u
const method_4056 = (
    arg0: {
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_4377.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 855 obf: bootstrap._pxb
                  method_118: (arg0: number) => unknown;

                  // 855 obf: bootstrap._pxu
                  method_123: () => unknown;

                  // 855 obf: bootstrap._rw
                  method_124: (arg0: number) => void;

                  // 855 obf: bootstrap._pxe
                  method_121: () => {
                      field_424: number;
                      field_136: number;
                      field_148: {
                          field_142: number;
                          field_143: number;
                          field_141: number;
                          field_140: number;
                          field_138: unknown;
                          field_137: unknown;
                      };
                      field_149: { method_205: unknown }[];
                  }[];

                  // 855 obf: bootstrap._pwv
                  method_114: () => Texture2D;
              }) = field_4377[var3];
        var1 = var2!.method_119(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_4376++;
        var2 = new SpriteAtlasManager({
            field_129: field_4373,
            field_135: field_4374,
            id: var4
        });
        (field_4377.push as ((arg0: typeof var2) => number) & typeof field_4377.push)(var2);
        var1 = var2.method_119(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('820 ' + arg0.width + '820 ' + arg0.height + '820 ');
        }
    }
    (
        var2!.method_122 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; field_134: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_137: number; field_138: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 855 obf: bootstrap.zl.y
// 855 obf: bootstrap.zl
export class RGBAImage {
    // 855 obf: bootstrap.zl.e
    static #method_4057(arg0?: {
        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_4378.length; var1++) {
            const var2 = field_4378[var1].field_136;
            let var3 = method_4051(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_4055> | null) = method_4055(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_4379.length; var4++) {
                    if (field_4379[var4].method_204() === var2) {
                        (field_4379[var4].method_205 as (arg0: typeof var3) => void)(var3);
                        field_4379.splice(var4, 1);
                        var4--;
                    }
                }
                field_4378.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.zl._brq
    static method_206(): number {
        return field_4377.length;
    }

    // 855 obf: bootstrap.zl._brr
    static method_207(): boolean {
        return field_4383;
    }

    // 855 obf: bootstrap.zl._brs
    static method_208(arg0: boolean): void {
        field_4383 = arg0;
    }

    // 855 obf: bootstrap.zl._bru
    static method_209(): boolean {
        return field_4384;
    }

    // 855 obf: bootstrap.zl._brw
    static method_210(arg0: boolean): void {
        field_4384 = arg0;
    }

    // 855 obf: bootstrap.zl._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            method_180: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            method_203: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 855 obf: bootstrap._brx
        field_135: typeof TextureManager;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 855 obf: bootstrap._brz
        field_423: unknown;
    }): void {
        field_4373 = arg0.field_129;
        field_4374 = arg0.field_135;
        field_4375 = arg0.js5ResourceProvider;
        method_4049 = arg0.field_423 as (arg0: unknown, arg1: number) => unknown;
    }

    // 855 obf: bootstrap.zl._bsa
    static method_211(arg0: number): unknown {
        let var1 = method_4051(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_4055> | null) = method_4055(arg0);
        }
        const var2 = method_4049(var1, arg0);
        if (var1 === null) {
            method_4050(
                arg0,
                var2 as {
                    // 855 obf: bootstrap._trm
                    method_204: () => number;

                    // 855 obf: bootstrap._trq
                    method_205: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 855 obf: bootstrap.zl._bse
    static method_212(arg0: {
        // 855 obf: bootstrap._trm
        method_204: () => number;
    }): undefined {
        const var1 = arg0.method_204();
        const var2 = field_4379.indexOf(arg0 as { method_204: () => number; method_205: (arg0: null) => void });
        field_4379.splice(var2, 1);
        for (let var3 = 0; var3 < field_4378.length; var3++) {
            if (field_4378[var3].field_136 === var1) {
                if (--field_4378[var3].field_425 === 0) {
                    field_4378.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 855 obf: bootstrap.zl._bsi
    static method_213(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_138: {
                left: 0,
                field_156: 0,
                top: 0,
                field_157: 0
            },
            field_137: arg3
        };
        const var2 = -++field_4380;
        const var3 = method_4056(var1, var2);
        return method_4049(var3, var2);
    }

    // 855 obf: bootstrap.zl._bsm
    static method_214(arg0: number): {
        method_118: (arg0: number) => boolean;
        method_123: () => unknown;
        method_124: (arg0: number) => void;
        method_121: () => unknown[];
        method_114: () => Texture2D;
    } {
        return field_4377[arg0];
    }

    // 855 obf: bootstrap.zl._bso
    static method_215(arg0: number): unknown {
        return field_4377[arg0].method_123();
    }

    // 855 obf: bootstrap.zl._rw
    static method_124(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_4377.length; var2++) {
            field_4377[var2].method_124(var1);
        }
        if (var1 - field_4372 > field_4371) {
            field_4372 = var1;
            RGBAImage.#method_4058();
        }
    }

    // 855 obf: bootstrap.zl._iu
    static mainDraw(): void {
        RGBAImage.#method_4057(field_4375);
    }

    // 855 obf: bootstrap.zl._bsq
    static method_216(): void {
        field_4372 = Date.now();
        RGBAImage.#method_4058();
    }

    // 855 obf: bootstrap.zl._bss
    static method_217(arg0: unknown): void {
        field_4381.push(arg0);
    }

    // 855 obf: bootstrap.zl._bsu
    static method_218(arg0: unknown): void {
        field_4382.push(arg0);
    }

    // 855 obf: bootstrap.zl.g
    static readonly #method_4058 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_4382.length; var2++) {
            if ((field_4382[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_4381.length; var3++) {
            (field_4381[var3] as () => void)();
        }
        const var4 = field_4377;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_136: number;
            field_424: number;
            field_148: {
                field_142: number;
                field_143: number;
                field_141: number;
                field_140: number;
                field_138: unknown;
                field_137: unknown;
            };
            field_149: { method_205: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_121();
            const var9 = var4[var7].method_114();
            const var10 = field_4373.method_180(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.method_90();
            field_4373.bindOnscreenFramebuffer(var10);
            var10.method_181(var4[var7].method_114());
            field_4373.bindOnscreenFramebuffer(null);
            field_4373.gl.bindFramebuffer(field_4373.gl.FRAMEBUFFER, var10.method_202()!);
            field_4373.gl.framebufferTexture2D(
                field_4373.gl.FRAMEBUFFER,
                field_4373.gl.COLOR_ATTACHMENT0,
                field_4373.gl.TEXTURE_2D,
                var4[var7].method_114().method_101(),
                0
            );
            field_4373.method_203(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_4373.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_4373.gl.RGBA, field_4373.gl.UNSIGNED_BYTE, var11);
            field_4373.gl.bindFramebuffer(field_4373.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.method_91();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_424 = var7;
                var6.push(
                    var8[var12] as {
                        field_136: number;
                        field_424: number;
                        field_148: {
                            field_142: number;
                            field_143: number;
                            field_141: number;
                            field_140: number;
                            field_138: unknown;
                            field_137: unknown;
                        };
                        field_149: { method_205: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 855 obf: bootstrap._pxg
                    field_148: { field_142: number; field_143: number };
                },
                arg1: {
                    // 855 obf: bootstrap._pxg
                    field_148: { field_142: number; field_143: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_148.field_142, arg1.field_148.field_143) -
                    Math.max(arg0.field_148.field_142, arg0.field_148.field_143)
                );
            }
        );
        field_4377 = new Array<{
            // 855 obf: bootstrap._pxb
            method_118: (arg0: number) => boolean;

            // 855 obf: bootstrap._pxu
            method_123: () => unknown;

            // 855 obf: bootstrap._rw
            method_124: (arg0: number) => void;

            // 855 obf: bootstrap._pxe
            method_121: () => {
                field_424: number;
                field_136: number;
                field_148: {
                    field_142: number;
                    field_143: number;
                    field_141: number;
                    field_140: number;
                    field_138: unknown;
                    field_137: unknown;
                };
                field_149: { method_205: unknown }[];
            }[];

            // 855 obf: bootstrap._pwv
            method_114: () => Texture2D;
        }>(0);
        field_4376 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_136;
            const var15 = var6[var13].field_424;
            const var16 = var6[var13].field_148;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_142 * var16.field_143 * 4);
            let var20 = 0;
            for (let var21 = var16.field_141 + var16.field_143 - 1; var21 >= var16.field_141; var21--) {
                for (let var22 = var16.field_140; var22 < var16.field_140 + var16.field_142; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_142,
                height: var16.field_143,
                materialRgba: var19.buffer,
                field_138: var16.field_138,
                field_137: var16.field_137
            };
            const var25 = method_4056(var24, var14);
            if (var6[var13].field_149 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_149.length; var26++) {
                    var6[var13].field_149[var26].method_205(var25, true);
                }
            }
        }
    };
}
