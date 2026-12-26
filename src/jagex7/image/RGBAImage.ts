import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.ua.a
const field_4399 = 1;
// 789 obf: bootstrap.ua.s
const field_4400 = 3e5;
// 789 obf: bootstrap.ua.C
let field_4401 = Date.now();
// 789 obf: bootstrap.ua.t
let field_4402: {
    // 789 obf: bootstrap._lyp
    method_188: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 789 obf: bootstrap._lyt
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 789 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 789 obf: bootstrap._lxm
    method_248: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 789 obf: bootstrap.ua.m
let field_4403: typeof TextureManager;
// 789 obf: bootstrap.ua.r
let field_4404: {
    // 789 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 789 obf: bootstrap.ua.g
let method_4001: (arg0: unknown, arg1: number) => unknown;
// 789 obf: bootstrap.ua.y
let field_4405 = 0;
// 789 obf: bootstrap.ua.i
let field_4406 = new Array<{
    // 789 obf: bootstrap._pgb
    method_235: (arg0: number) => boolean;

    // 789 obf: bootstrap._pgu
    method_240: () => unknown;

    // 789 obf: bootstrap._rm
    method_142: (arg0: number) => void;

    // 789 obf: bootstrap._pgf
    method_238: () => {
        field_538: number;
        field_311: number;
        field_323: { field_317: number; field_318: number; field_316: number; field_315: number; field_313: unknown; field_312: unknown };
        field_324: { method_250: unknown }[];
    }[];

    // 789 obf: bootstrap._pfv
    method_195: () => Texture2D;
}>(0);

// 789 obf: bootstrap.ua.j
const field_4407 = new Array<{ field_311: number; field_539: number }>(0);
// 789 obf: bootstrap.ua.o
const field_4408 = new Array<{ method_249: () => number; method_250: (arg0: null) => void }>(0);
// 789 obf: bootstrap.ua.u
let field_4409 = 0;
// 789 obf: bootstrap.ua.c
const field_4410 = new Array<unknown>(0);
// 789 obf: bootstrap.ua.e
const field_4411 = new Array<unknown>(0);
// 789 obf: bootstrap.ua.z
let field_4412 = false;
// 789 obf: bootstrap.ua.v
let field_4413 = false;

// 789 obf: bootstrap.ua.h
const method_4002 = (
    arg0: number,
    arg1: {
        // 789 obf: bootstrap._stl
        method_249: () => number;

        // 789 obf: bootstrap._stn
        method_250: (arg0: null) => void;
    }
) => {
    field_4408.push(arg1);
    for (let var1 = 0; var1 < field_4407.length; var1++) {
        if (field_4407[var1].field_311 === arg0) {
            field_4407[var1].field_539++;
            return;
        }
    }
    field_4407.push({
        field_311: arg0,
        field_539: 1
    });
};

// 789 obf: bootstrap.ua.k
const method_4003 = (arg0: number) => {
    for (let var1 = 0; var1 < field_4406.length; var1++) {
        if (field_4406[var1].method_235(arg0)) {
            return field_4406[var1];
        }
    }
    return null;
};

// 789 obf: bootstrap.ua.n
const method_4004 = (
    arg0: {
        // 789 obf: bootstrap._bpl
        materialRgba: ArrayBuffer;
        // 789 obf: bootstrap._bsh
        field_312: number;
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_312;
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

// 789 obf: bootstrap.ua.d
const method_4005 = (
    arg0: {
        // 789 obf: bootstrap._bpl
        materialRgba: unknown;
        // 789 obf: bootstrap.height
        height: number;
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap._bsh
        field_312: number;
    },
    arg1: number
): void => {
    method_4004(
        arg0 as {
            // 789 obf: bootstrap._bpl
            materialRgba: ArrayBuffer;
            // 789 obf: bootstrap._bsh
            field_312: number;
            // 789 obf: bootstrap.width
            width: number;
            // 789 obf: bootstrap.height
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

// 789 obf: bootstrap.ua.B
const method_4006 = (
    arg0: {
        // 789 obf: bootstrap._bpl
        materialRgba: unknown;
        // 789 obf: bootstrap.height
        height: number;
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap._bsh
        field_312: number;
    },
    arg1: number
): void => {
    method_4004(
        arg0 as {
            // 789 obf: bootstrap._bpl
            materialRgba: ArrayBuffer;
            // 789 obf: bootstrap._bsh
            field_312: number;
            // 789 obf: bootstrap.width
            width: number;
            // 789 obf: bootstrap.height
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

// 789 obf: bootstrap.ua.q
const method_4007 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_4404.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_313: var3.method_225(),
        field_312: field_4399
    };
    (method_4004 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_4004)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_4005(var4, 255);
        if (var5 === 2) {
            method_4005(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_4006(var4, var6);
    }
    return method_4008(var4, arg0);
};

// 789 obf: bootstrap.ua.A
const method_4008 = (
    arg0: {
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_4406.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 789 obf: bootstrap._pgb
                  method_235: (arg0: number) => unknown;

                  // 789 obf: bootstrap._pgu
                  method_240: () => unknown;

                  // 789 obf: bootstrap._rm
                  method_142: (arg0: number) => void;

                  // 789 obf: bootstrap._pgf
                  method_238: () => {
                      field_538: number;
                      field_311: number;
                      field_323: {
                          field_317: number;
                          field_318: number;
                          field_316: number;
                          field_315: number;
                          field_313: unknown;
                          field_312: unknown;
                      };
                      field_324: { method_250: unknown }[];
                  }[];

                  // 789 obf: bootstrap._pfv
                  method_195: () => Texture2D;
              }) = field_4406[var3];
        var1 = var2!.method_236(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_4405++;
        var2 = new SpriteAtlasManager({
            field_259: field_4402,
            field_264: field_4403,
            id: var4
        });
        (field_4406.push as ((arg0: typeof var2) => number) & typeof field_4406.push)(var2);
        var1 = var2.method_236(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('476 ' + arg0.width + '476 ' + arg0.height + '476 ');
        }
    }
    (
        var2!.method_239 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; field_218: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_312: number; field_313: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 789 obf: bootstrap.ua.x
// 789 obf: bootstrap.ua
export class RGBAImage {
    // 789 obf: bootstrap.ua.f
    static #method_4009(arg0?: {
        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_4407.length; var1++) {
            const var2 = field_4407[var1].field_311;
            let var3 = method_4003(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_4007> | null) = method_4007(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_4408.length; var4++) {
                    if (field_4408[var4].method_249() === var2) {
                        (field_4408[var4].method_250 as (arg0: typeof var3) => void)(var3);
                        field_4408.splice(var4, 1);
                        var4--;
                    }
                }
                field_4407.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.ua._brq
    static method_251(): number {
        return field_4406.length;
    }

    // 789 obf: bootstrap.ua._brs
    static method_252(): boolean {
        return field_4412;
    }

    // 789 obf: bootstrap.ua._bru
    static method_253(arg0: boolean): void {
        field_4412 = arg0;
    }

    // 789 obf: bootstrap.ua._brw
    static method_254(): boolean {
        return field_4413;
    }

    // 789 obf: bootstrap.ua._brx
    static method_255(arg0: boolean): void {
        field_4413 = arg0;
    }

    // 789 obf: bootstrap.ua._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            method_188: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            method_248: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 789 obf: bootstrap._bry
        field_264: typeof TextureManager;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 789 obf: bootstrap._bsa
        field_537: unknown;
    }): void {
        field_4402 = arg0.field_259;
        field_4403 = arg0.field_264;
        field_4404 = arg0.js5ResourceProvider;
        method_4001 = arg0.field_537 as (arg0: unknown, arg1: number) => unknown;
    }

    // 789 obf: bootstrap.ua._bsc
    static method_256(arg0: number): unknown {
        let var1 = method_4003(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_4007> | null) = method_4007(arg0);
        }
        const var2 = method_4001(var1, arg0);
        if (var1 === null) {
            method_4002(
                arg0,
                var2 as {
                    // 789 obf: bootstrap._stl
                    method_249: () => number;

                    // 789 obf: bootstrap._stn
                    method_250: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 789 obf: bootstrap.ua._bsf
    static method_257(arg0: {
        // 789 obf: bootstrap._stl
        method_249: () => number;
    }): undefined {
        const var1 = arg0.method_249();
        const var2 = field_4408.indexOf(arg0 as { method_249: () => number; method_250: (arg0: null) => void });
        field_4408.splice(var2, 1);
        for (let var3 = 0; var3 < field_4407.length; var3++) {
            if (field_4407[var3].field_311 === var1) {
                if (--field_4407[var3].field_539 === 0) {
                    field_4407.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 789 obf: bootstrap.ua._bsj
    static method_258(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_313: {
                left: 0,
                field_308: 0,
                top: 0,
                field_309: 0
            },
            field_312: arg3
        };
        const var2 = -++field_4409;
        const var3 = method_4008(var1, var2);
        return method_4001(var3, var2);
    }

    // 789 obf: bootstrap.ua._bsn
    static method_259(arg0: number): {
        method_235: (arg0: number) => boolean;
        method_240: () => unknown;
        method_142: (arg0: number) => void;
        method_238: () => unknown[];
        method_195: () => Texture2D;
    } {
        return field_4406[arg0];
    }

    // 789 obf: bootstrap.ua._bsp
    static method_260(arg0: number): unknown {
        return field_4406[arg0].method_240();
    }

    // 789 obf: bootstrap.ua._rm
    static method_142(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_4406.length; var2++) {
            field_4406[var2].method_142(var1);
        }
        if (var1 - field_4401 > field_4400) {
            field_4401 = var1;
            RGBAImage.#method_4010();
        }
    }

    // 789 obf: bootstrap.ua._it
    static mainDraw(): void {
        RGBAImage.#method_4009(field_4404);
    }

    // 789 obf: bootstrap.ua._bsq
    static method_261(): void {
        field_4401 = Date.now();
        RGBAImage.#method_4010();
    }

    // 789 obf: bootstrap.ua._bsr
    static method_262(arg0: unknown): void {
        field_4410.push(arg0);
    }

    // 789 obf: bootstrap.ua._bst
    static method_263(arg0: unknown): void {
        field_4411.push(arg0);
    }

    // 789 obf: bootstrap.ua.b
    static readonly #method_4010 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_4411.length; var2++) {
            if ((field_4411[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_4410.length; var3++) {
            (field_4410[var3] as () => void)();
        }
        const var4 = field_4406;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_311: number;
            field_538: number;
            field_323: {
                field_317: number;
                field_318: number;
                field_316: number;
                field_315: number;
                field_313: unknown;
                field_312: unknown;
            };
            field_324: { method_250: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_238();
            const var9 = var4[var7].method_195();
            const var10 = field_4402.method_188(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.method_166();
            field_4402.bindOnscreenFramebuffer(var10);
            var10.method_189(var4[var7].method_195());
            field_4402.bindOnscreenFramebuffer(null);
            field_4402.gl.bindFramebuffer(field_4402.gl.FRAMEBUFFER, var10.method_247()!);
            field_4402.gl.framebufferTexture2D(
                field_4402.gl.FRAMEBUFFER,
                field_4402.gl.COLOR_ATTACHMENT0,
                field_4402.gl.TEXTURE_2D,
                var4[var7].method_195().method_178(),
                0
            );
            field_4402.method_248(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_4402.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_4402.gl.RGBA, field_4402.gl.UNSIGNED_BYTE, var11);
            field_4402.gl.bindFramebuffer(field_4402.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.method_167();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_538 = var7;
                var6.push(
                    var8[var12] as {
                        field_311: number;
                        field_538: number;
                        field_323: {
                            field_317: number;
                            field_318: number;
                            field_316: number;
                            field_315: number;
                            field_313: unknown;
                            field_312: unknown;
                        };
                        field_324: { method_250: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 789 obf: bootstrap._pgg
                    field_323: { field_317: number; field_318: number };
                },
                arg1: {
                    // 789 obf: bootstrap._pgg
                    field_323: { field_317: number; field_318: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_323.field_317, arg1.field_323.field_318) -
                    Math.max(arg0.field_323.field_317, arg0.field_323.field_318)
                );
            }
        );
        field_4406 = new Array<{
            // 789 obf: bootstrap._pgb
            method_235: (arg0: number) => boolean;

            // 789 obf: bootstrap._pgu
            method_240: () => unknown;

            // 789 obf: bootstrap._rm
            method_142: (arg0: number) => void;

            // 789 obf: bootstrap._pgf
            method_238: () => {
                field_538: number;
                field_311: number;
                field_323: {
                    field_317: number;
                    field_318: number;
                    field_316: number;
                    field_315: number;
                    field_313: unknown;
                    field_312: unknown;
                };
                field_324: { method_250: unknown }[];
            }[];

            // 789 obf: bootstrap._pfv
            method_195: () => Texture2D;
        }>(0);
        field_4405 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_311;
            const var15 = var6[var13].field_538;
            const var16 = var6[var13].field_323;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_317 * var16.field_318 * 4);
            let var20 = 0;
            for (let var21 = var16.field_316 + var16.field_318 - 1; var21 >= var16.field_316; var21--) {
                for (let var22 = var16.field_315; var22 < var16.field_315 + var16.field_317; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_317,
                height: var16.field_318,
                materialRgba: var19.buffer,
                field_313: var16.field_313,
                field_312: var16.field_312
            };
            const var25 = method_4008(var24, var14);
            if (var6[var13].field_324 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_324.length; var26++) {
                    var6[var13].field_324[var26].method_250(var25, true);
                }
            }
        }
    };
}
