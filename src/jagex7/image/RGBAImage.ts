import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _bf = init

// 858 obf: bootstrap.bup.a
const field_2892 = 1;
// 858 obf: bootstrap.bup.q
const field_2893 = 3e5;
// 858 obf: bootstrap.bup.C
let field_2894 = Date.now();
// 858 obf: bootstrap.bup.y
let field_2895: {
    // 858 obf: bootstrap._mjd
    method_193: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 858 obf: bootstrap._mjh
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 858 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 858 obf: bootstrap._mhu
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 858 obf: bootstrap.bup.b
let field_2896: typeof TextureManager;
// 858 obf: bootstrap.bup.s
let field_2897: {
    // 858 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 858 obf: bootstrap.bup.D
let method_3068: (arg0: unknown, arg1: number) => unknown;
// 858 obf: bootstrap.bup.x
let field_2898 = 0;
// 858 obf: bootstrap.bup.j
let field_2899 = new Array<{
    // 858 obf: bootstrap._pwa
    method_319: (arg0: number) => boolean;

    // 858 obf: bootstrap._pwt
    method_324: () => unknown;

    // 858 obf: bootstrap._rv
    mainLogic: (arg0: number) => void;

    // 858 obf: bootstrap._pwe
    method_322: () => {
        field_479: number;
        field_400: number;
        field_408: { field_406: number; field_407: number; field_405: number; field_404: number; field_402: unknown; field_401: unknown };
        field_409: { method_395: unknown }[];
    }[];

    // 858 obf: bootstrap._pvu
    method_315: () => Texture2D;
}>(0);

// 858 obf: bootstrap.bup.k
const field_2900 = new Array<{ field_400: number; field_480: number }>(0);
// 858 obf: bootstrap.bup.n
const field_2901 = new Array<{ method_394: () => number; method_395: (arg0: null) => void }>(0);
// 858 obf: bootstrap.bup.r
let field_2902 = 0;
// 858 obf: bootstrap.bup.d
const field_2903 = new Array<unknown>(0);
// 858 obf: bootstrap.bup.e
const field_2904 = new Array<unknown>(0);
// 858 obf: bootstrap.bup.z
let field_2905 = false;
// 858 obf: bootstrap.bup.t
let field_2906 = false;

// 858 obf: bootstrap.bup.i
const method_3069 = (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap._tqx
        method_394: () => number;

        // 858 obf: bootstrap._trb
        method_395: (arg0: null) => void;
    }
) => {
    field_2901.push(arg1);
    for (let var1 = 0; var1 < field_2900.length; var1++) {
        if (field_2900[var1].field_400 === arg0) {
            field_2900[var1].field_480++;
            return;
        }
    }
    field_2900.push({
        field_400: arg0,
        field_480: 1
    });
};

// 858 obf: bootstrap.bup.A
const method_3070 = (arg0: number) => {
    for (let var1 = 0; var1 < field_2899.length; var1++) {
        if (field_2899[var1].method_319(arg0)) {
            return field_2899[var1];
        }
    }
    return null;
};

// 858 obf: bootstrap.bup.m
const method_3071 = (
    arg0: {
        // 858 obf: bootstrap._bqf
        materialRgba: ArrayBuffer;
        // 858 obf: bootstrap._bte
        field_401: number;
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_401;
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

// 858 obf: bootstrap.bup.c
const method_3072 = (
    arg0: {
        // 858 obf: bootstrap._bqf
        materialRgba: unknown;
        // 858 obf: bootstrap.height
        height: number;
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap._bte
        field_401: number;
    },
    arg1: number
): void => {
    method_3071(
        arg0 as {
            // 858 obf: bootstrap._bqf
            materialRgba: ArrayBuffer;
            // 858 obf: bootstrap._bte
            field_401: number;
            // 858 obf: bootstrap.width
            width: number;
            // 858 obf: bootstrap.height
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

// 858 obf: bootstrap.bup.B
const method_3073 = (
    arg0: {
        // 858 obf: bootstrap._bqf
        materialRgba: unknown;
        // 858 obf: bootstrap.height
        height: number;
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap._bte
        field_401: number;
    },
    arg1: number
): void => {
    method_3071(
        arg0 as {
            // 858 obf: bootstrap._bqf
            materialRgba: ArrayBuffer;
            // 858 obf: bootstrap._bte
            field_401: number;
            // 858 obf: bootstrap.width
            width: number;
            // 858 obf: bootstrap.height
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

// 858 obf: bootstrap.bup.o
const method_3074 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_2897.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_402: var3.method_287(),
        field_401: field_2892
    };
    (method_3071 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_3071)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_3072(var4, 255);
        if (var5 === 2) {
            method_3072(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_3073(var4, var6);
    }
    return method_3075(var4, arg0);
};

// 858 obf: bootstrap.bup.h
const method_3075 = (
    arg0: {
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_2899.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 858 obf: bootstrap._pwa
                  method_319: (arg0: number) => unknown;

                  // 858 obf: bootstrap._pwt
                  method_324: () => unknown;

                  // 858 obf: bootstrap._rv
                  mainLogic: (arg0: number) => void;

                  // 858 obf: bootstrap._pwe
                  method_322: () => {
                      field_479: number;
                      field_400: number;
                      field_408: {
                          field_406: number;
                          field_407: number;
                          field_405: number;
                          field_404: number;
                          field_402: unknown;
                          field_401: unknown;
                      };
                      field_409: { method_395: unknown }[];
                  }[];

                  // 858 obf: bootstrap._pvu
                  method_315: () => Texture2D;
              }) = field_2899[var3];
        var1 = var2!.method_320(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_2898++;
        var2 = new SpriteAtlasManager({
            field_33: field_2895,
            textureManager: field_2896,
            id: var4
        });
        (field_2899.push as ((arg0: typeof var2) => number) & typeof field_2899.push)(var2);
        var1 = var2.method_320(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('893 ' + arg0.width + '893 ' + arg0.height + '893 ');
        }
    }
    (
        var2!.method_323 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_401: number; field_402: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 858 obf: bootstrap.bup.u
// 858 obf: bootstrap.bup
export class RGBAImage {
    // 858 obf: bootstrap.bup.g
    static #method_3076(arg0?: {
        // 858 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_2900.length; var1++) {
            const var2 = field_2900[var1].field_400;
            let var3 = method_3070(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_3074> | null) = method_3074(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_2901.length; var4++) {
                    if (field_2901[var4].method_394() === var2) {
                        (field_2901[var4].method_395 as (arg0: typeof var3) => void)(var3);
                        field_2901.splice(var4, 1);
                        var4--;
                    }
                }
                field_2900.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.bup._bsk
    static method_396(): number {
        return field_2899.length;
    }

    // 858 obf: bootstrap.bup._bsm
    static method_397(): boolean {
        return field_2905;
    }

    // 858 obf: bootstrap.bup._bsn
    static method_398(arg0: boolean): void {
        field_2905 = arg0;
    }

    // 858 obf: bootstrap.bup._bsp
    static method_399(): boolean {
        return field_2906;
    }

    // 858 obf: bootstrap.bup._bsr
    static method_400(arg0: boolean): void {
        field_2906 = arg0;
    }

    // 858 obf: bootstrap.bup._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            method_193: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 858 obf: bootstrap._bst
        textureManager: typeof TextureManager;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 858 obf: bootstrap._bsv
        field_478: unknown;
    }): void {
        field_2895 = arg0.field_33;
        field_2896 = arg0.textureManager;
        field_2897 = arg0.js5ResourceProvider;
        method_3068 = arg0.field_478 as (arg0: unknown, arg1: number) => unknown;
    }

    // 858 obf: bootstrap.bup._bsx
    static method_401(arg0: number): unknown {
        let var1 = method_3070(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_3074> | null) = method_3074(arg0);
        }
        const var2 = method_3068(var1, arg0);
        if (var1 === null) {
            method_3069(
                arg0,
                var2 as {
                    // 858 obf: bootstrap._tqx
                    method_394: () => number;

                    // 858 obf: bootstrap._trb
                    method_395: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 858 obf: bootstrap.bup._btb
    static method_402(arg0: {
        // 858 obf: bootstrap._tqx
        method_394: () => number;
    }): undefined {
        const var1 = arg0.method_394();
        const var2 = field_2901.indexOf(arg0 as { method_394: () => number; method_395: (arg0: null) => void });
        field_2901.splice(var2, 1);
        for (let var3 = 0; var3 < field_2900.length; var3++) {
            if (field_2900[var3].field_400 === var1) {
                if (--field_2900[var3].field_480 === 0) {
                    field_2900.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 858 obf: bootstrap.bup._btg
    static method_403(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_402: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_401: arg3
        };
        const var2 = -++field_2902;
        const var3 = method_3075(var1, var2);
        return method_3068(var3, var2);
    }

    // 858 obf: bootstrap.bup._btl
    static getTextureAtlas(arg0: number): {
        method_319: (arg0: number) => boolean;
        method_324: () => unknown;
        mainLogic: (arg0: number) => void;
        method_322: () => unknown[];
        method_315: () => Texture2D;
    } {
        return field_2899[arg0];
    }

    // 858 obf: bootstrap.bup._btm
    static method_404(arg0: number): unknown {
        return field_2899[arg0].method_324();
    }

    // 858 obf: bootstrap.bup._rv
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_2899.length; var2++) {
            field_2899[var2].mainLogic(var1);
        }
        if (var1 - field_2894 > field_2893) {
            field_2894 = var1;
            RGBAImage.#method_3077();
        }
    }

    // 858 obf: bootstrap.bup._il
    static mainDraw(): void {
        RGBAImage.#method_3076(field_2897);
    }

    // 858 obf: bootstrap.bup._bto
    static method_405(): void {
        field_2894 = Date.now();
        RGBAImage.#method_3077();
    }

    // 858 obf: bootstrap.bup._btp
    static method_406(arg0: unknown): void {
        field_2903.push(arg0);
    }

    // 858 obf: bootstrap.bup._btr
    static method_407(arg0: unknown): void {
        field_2904.push(arg0);
    }

    // 858 obf: bootstrap.bup.v
    static readonly #method_3077 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_2904.length; var2++) {
            if ((field_2904[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_2903.length; var3++) {
            (field_2903[var3] as () => void)();
        }
        const var4 = field_2899;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_400: number;
            field_479: number;
            field_408: {
                field_406: number;
                field_407: number;
                field_405: number;
                field_404: number;
                field_402: unknown;
                field_401: unknown;
            };
            field_409: { method_395: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_322();
            const var9 = var4[var7].method_315();
            const var10 = field_2895.method_193(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_2895.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_315());
            field_2895.bindOnscreenFramebuffer(null);
            field_2895.gl.bindFramebuffer(field_2895.gl.FRAMEBUFFER, var10.getFramebufferID()!);
            field_2895.gl.framebufferTexture2D(
                field_2895.gl.FRAMEBUFFER,
                field_2895.gl.COLOR_ATTACHMENT0,
                field_2895.gl.TEXTURE_2D,
                var4[var7].method_315().getTextureId(),
                0
            );
            field_2895.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_2895.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_2895.gl.RGBA, field_2895.gl.UNSIGNED_BYTE, var11);
            field_2895.gl.bindFramebuffer(field_2895.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_479 = var7;
                var6.push(
                    var8[var12] as {
                        field_400: number;
                        field_479: number;
                        field_408: {
                            field_406: number;
                            field_407: number;
                            field_405: number;
                            field_404: number;
                            field_402: unknown;
                            field_401: unknown;
                        };
                        field_409: { method_395: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 858 obf: bootstrap._pwg
                    field_408: { field_406: number; field_407: number };
                },
                arg1: {
                    // 858 obf: bootstrap._pwg
                    field_408: { field_406: number; field_407: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_408.field_406, arg1.field_408.field_407) -
                    Math.max(arg0.field_408.field_406, arg0.field_408.field_407)
                );
            }
        );
        field_2899 = new Array<{
            // 858 obf: bootstrap._pwa
            method_319: (arg0: number) => boolean;

            // 858 obf: bootstrap._pwt
            method_324: () => unknown;

            // 858 obf: bootstrap._rv
            mainLogic: (arg0: number) => void;

            // 858 obf: bootstrap._pwe
            method_322: () => {
                field_479: number;
                field_400: number;
                field_408: {
                    field_406: number;
                    field_407: number;
                    field_405: number;
                    field_404: number;
                    field_402: unknown;
                    field_401: unknown;
                };
                field_409: { method_395: unknown }[];
            }[];

            // 858 obf: bootstrap._pvu
            method_315: () => Texture2D;
        }>(0);
        field_2898 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_400;
            const var15 = var6[var13].field_479;
            const var16 = var6[var13].field_408;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_406 * var16.field_407 * 4);
            let var20 = 0;
            for (let var21 = var16.field_405 + var16.field_407 - 1; var21 >= var16.field_405; var21--) {
                for (let var22 = var16.field_404; var22 < var16.field_404 + var16.field_406; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_406,
                height: var16.field_407,
                materialRgba: var19.buffer,
                field_402: var16.field_402,
                field_401: var16.field_401
            };
            const var25 = method_3075(var24, var14);
            if (var6[var13].field_409 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_409.length; var26++) {
                    var6[var13].field_409[var26].method_395(var25, true);
                }
            }
        }
    };
}
