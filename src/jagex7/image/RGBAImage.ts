import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _rq = mainLogic

// 783 obf: bootstrap.vy.a
const field_4695 = 1;
// 783 obf: bootstrap.vy.o
const field_4696 = 3e5;
// 783 obf: bootstrap.vy.C
let field_4697 = Date.now();
// 783 obf: bootstrap.vy.u
let field_4698: {
    // 783 obf: bootstrap._ltw
    method_709: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 783 obf: bootstrap._lty
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 783 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 783 obf: bootstrap._lsm
    method_710: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 783 obf: bootstrap.vy.z
let field_4699: typeof TextureManager;
// 783 obf: bootstrap.vy.r
let field_4700: {
    // 783 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 783 obf: bootstrap.vy.y
let method_4215: (arg0: unknown, arg1: number) => unknown;
// 783 obf: bootstrap.vy.v
let field_4701 = 0;
// 783 obf: bootstrap.vy.i
let field_4702 = new Array<{
    // 783 obf: bootstrap._oym
    method_753: (arg0: number) => boolean;

    // 783 obf: bootstrap._ozf
    method_758: () => unknown;

    // 783 obf: bootstrap._rq
    method_698: (arg0: number) => void;

    // 783 obf: bootstrap._oyr
    method_756: () => {
        field_1174: number;
        field_939: number;
        field_947: { field_945: number; field_946: number; field_944: number; field_943: number; field_941: unknown; field_940: unknown };
        field_948: { method_906: unknown }[];
    }[];

    // 783 obf: bootstrap._oye
    method_749: () => Texture2D;
}>(0);

// 783 obf: bootstrap.vy.j
const field_4703 = new Array<{ field_939: number; field_1175: number }>(0);
// 783 obf: bootstrap.vy.m
const field_4704 = new Array<{ method_784: () => number; method_906: (arg0: null) => void }>(0);
// 783 obf: bootstrap.vy.q
let field_4705 = 0;
// 783 obf: bootstrap.vy.d
const field_4706 = new Array<unknown>(0);
// 783 obf: bootstrap.vy.e
const field_4707 = new Array<unknown>(0);
// 783 obf: bootstrap.vy.x
let field_4708 = false;
// 783 obf: bootstrap.vy.s
let field_4709 = false;

// 783 obf: bootstrap.vy.h
const method_4216 = (
    arg0: number,
    arg1: {
        // 783 obf: bootstrap._sju
        method_784: () => number;

        // 783 obf: bootstrap._sjx
        method_906: (arg0: null) => void;
    }
) => {
    field_4704.push(arg1);
    for (let var1 = 0; var1 < field_4703.length; var1++) {
        if (field_4703[var1].field_939 === arg0) {
            field_4703[var1].field_1175++;
            return;
        }
    }
    field_4703.push({
        field_939: arg0,
        field_1175: 1
    });
};

// 783 obf: bootstrap.vy.g
const method_4217 = (arg0: number) => {
    for (let var1 = 0; var1 < field_4702.length; var1++) {
        if (field_4702[var1].method_753(arg0)) {
            return field_4702[var1];
        }
    }
    return null;
};

// 783 obf: bootstrap.vy.k
const method_4218 = (
    arg0: {
        // 783 obf: bootstrap._bpf
        materialRgba: ArrayBuffer;
        // 783 obf: bootstrap._brz
        field_940: number;
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_940;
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

// 783 obf: bootstrap.vy.b
const method_4219 = (
    arg0: {
        // 783 obf: bootstrap._bpf
        materialRgba: unknown;
        // 783 obf: bootstrap.height
        height: number;
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap._brz
        field_940: number;
    },
    arg1: number
): void => {
    method_4218(
        arg0 as {
            // 783 obf: bootstrap._bpf
            materialRgba: ArrayBuffer;
            // 783 obf: bootstrap._brz
            field_940: number;
            // 783 obf: bootstrap.width
            width: number;
            // 783 obf: bootstrap.height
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

// 783 obf: bootstrap.vy.B
const method_4220 = (
    arg0: {
        // 783 obf: bootstrap._bpf
        materialRgba: unknown;
        // 783 obf: bootstrap.height
        height: number;
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap._brz
        field_940: number;
    },
    arg1: number
): void => {
    method_4218(
        arg0 as {
            // 783 obf: bootstrap._bpf
            materialRgba: ArrayBuffer;
            // 783 obf: bootstrap._brz
            field_940: number;
            // 783 obf: bootstrap.width
            width: number;
            // 783 obf: bootstrap.height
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

// 783 obf: bootstrap.vy.n
const method_4221 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_4700.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_941: var3.method_39(),
        field_940: field_4695
    };
    (method_4218 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_4218)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_4219(var4, 255);
        if (var5 === 2) {
            method_4219(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_4220(var4, var6);
    }
    return method_4222(var4, arg0);
};

// 783 obf: bootstrap.vy.c
const method_4222 = (
    arg0: {
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_4702.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 783 obf: bootstrap._oym
                  method_753: (arg0: number) => unknown;

                  // 783 obf: bootstrap._ozf
                  method_758: () => unknown;

                  // 783 obf: bootstrap._rq
                  method_698: (arg0: number) => void;

                  // 783 obf: bootstrap._oyr
                  method_756: () => {
                      field_1174: number;
                      field_939: number;
                      field_947: {
                          field_945: number;
                          field_946: number;
                          field_944: number;
                          field_943: number;
                          field_941: unknown;
                          field_940: unknown;
                      };
                      field_948: { method_906: unknown }[];
                  }[];

                  // 783 obf: bootstrap._oye
                  method_749: () => Texture2D;
              }) = field_4702[var3];
        var1 = var2!.method_754(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_4701++;
        var2 = new SpriteAtlasManager({
            field_159: field_4698,
            field_938: field_4699,
            id: var4
        });
        (field_4702.push as ((arg0: typeof var2) => number) & typeof field_4702.push)(var2);
        var1 = var2.method_754(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('938 ' + arg0.width + '938 ' + arg0.height + '938 ');
        }
    }
    (
        var2!.method_757 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; field_428: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_940: number; field_941: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 783 obf: bootstrap.vy.t
// 783 obf: bootstrap.vy
export class RGBAImage {
    // 783 obf: bootstrap.vy.f
    static #method_4223(arg0?: {
        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_4703.length; var1++) {
            const var2 = field_4703[var1].field_939;
            let var3 = method_4217(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_4221> | null) = method_4221(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_4704.length; var4++) {
                    if (field_4704[var4].method_784() === var2) {
                        (field_4704[var4].method_906 as (arg0: typeof var3) => void)(var3);
                        field_4704.splice(var4, 1);
                        var4--;
                    }
                }
                field_4703.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 783 obf: bootstrap.vy._brg
    static method_907(): number {
        return field_4702.length;
    }

    // 783 obf: bootstrap.vy._brh
    static method_908(): boolean {
        return field_4708;
    }

    // 783 obf: bootstrap.vy._bri
    static method_909(arg0: boolean): void {
        field_4708 = arg0;
    }

    // 783 obf: bootstrap.vy._brk
    static method_910(): boolean {
        return field_4709;
    }

    // 783 obf: bootstrap.vy._brl
    static method_911(arg0: boolean): void {
        field_4709 = arg0;
    }

    // 783 obf: bootstrap.vy._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            method_709: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            method_710: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 783 obf: bootstrap._brn
        field_938: typeof TextureManager;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 783 obf: bootstrap._bro
        field_1173: unknown;
    }): void {
        field_4698 = arg0.field_159;
        field_4699 = arg0.field_938;
        field_4700 = arg0.js5ResourceProvider;
        method_4215 = arg0.field_1173 as (arg0: unknown, arg1: number) => unknown;
    }

    // 783 obf: bootstrap.vy._brp
    static method_912(arg0: number): unknown {
        let var1 = method_4217(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_4221> | null) = method_4221(arg0);
        }
        const var2 = method_4215(var1, arg0);
        if (var1 === null) {
            method_4216(
                arg0,
                var2 as {
                    // 783 obf: bootstrap._sju
                    method_784: () => number;

                    // 783 obf: bootstrap._sjx
                    method_906: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 783 obf: bootstrap.vy._brv
    static method_913(arg0: {
        // 783 obf: bootstrap._sju
        method_784: () => number;
    }): undefined {
        const var1 = arg0.method_784();
        const var2 = field_4704.indexOf(arg0 as { method_784: () => number; method_906: (arg0: null) => void });
        field_4704.splice(var2, 1);
        for (let var3 = 0; var3 < field_4703.length; var3++) {
            if (field_4703[var3].field_939 === var1) {
                if (--field_4703[var3].field_1175 === 0) {
                    field_4703.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 783 obf: bootstrap.vy._bsa
    static method_914(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_941: {
                left: 0,
                field_56: 0,
                top: 0,
                field_57: 0
            },
            field_940: arg3
        };
        const var2 = -++field_4705;
        const var3 = method_4222(var1, var2);
        return method_4215(var3, var2);
    }

    // 783 obf: bootstrap.vy._bse
    static method_915(arg0: number): {
        method_753: (arg0: number) => boolean;
        method_758: () => unknown;
        method_698: (arg0: number) => void;
        method_756: () => unknown[];
        method_749: () => Texture2D;
    } {
        return field_4702[arg0];
    }

    // 783 obf: bootstrap.vy._bsg
    static method_916(arg0: number): unknown {
        return field_4702[arg0].method_758();
    }

    // 783 obf: bootstrap.vy._rq
    static method_698(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_4702.length; var2++) {
            field_4702[var2].method_698(var1);
        }
        if (var1 - field_4697 > field_4696) {
            field_4697 = var1;
            RGBAImage.#method_4224();
        }
    }

    // 783 obf: bootstrap.vy._io
    static mainDraw(): void {
        RGBAImage.#method_4223(field_4700);
    }

    // 783 obf: bootstrap.vy._bsi
    static method_917(): void {
        field_4697 = Date.now();
        RGBAImage.#method_4224();
    }

    // 783 obf: bootstrap.vy._bsj
    static method_918(arg0: unknown): void {
        field_4706.push(arg0);
    }

    // 783 obf: bootstrap.vy._bsl
    static method_919(arg0: unknown): void {
        field_4707.push(arg0);
    }

    // 783 obf: bootstrap.vy.A
    static readonly #method_4224 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_4707.length; var2++) {
            if ((field_4707[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_4706.length; var3++) {
            (field_4706[var3] as () => void)();
        }
        const var4 = field_4702;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_939: number;
            field_1174: number;
            field_947: {
                field_945: number;
                field_946: number;
                field_944: number;
                field_943: number;
                field_941: unknown;
                field_940: unknown;
            };
            field_948: { method_906: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_756();
            const var9 = var4[var7].method_749();
            const var10 = field_4698.method_709(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.method_65();
            field_4698.bindOnscreenFramebuffer(var10);
            var10.method_804(var4[var7].method_749());
            field_4698.bindOnscreenFramebuffer(null);
            field_4698.gl.bindFramebuffer(field_4698.gl.FRAMEBUFFER, var10.method_905()!);
            field_4698.gl.framebufferTexture2D(
                field_4698.gl.FRAMEBUFFER,
                field_4698.gl.COLOR_ATTACHMENT0,
                field_4698.gl.TEXTURE_2D,
                var4[var7].method_749().method_180(),
                0
            );
            field_4698.method_710(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_4698.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_4698.gl.RGBA, field_4698.gl.UNSIGNED_BYTE, var11);
            field_4698.gl.bindFramebuffer(field_4698.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.method_66();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_1174 = var7;
                var6.push(
                    var8[var12] as {
                        field_939: number;
                        field_1174: number;
                        field_947: {
                            field_945: number;
                            field_946: number;
                            field_944: number;
                            field_943: number;
                            field_941: unknown;
                            field_940: unknown;
                        };
                        field_948: { method_906: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 783 obf: bootstrap._oys
                    field_947: { field_945: number; field_946: number };
                },
                arg1: {
                    // 783 obf: bootstrap._oys
                    field_947: { field_945: number; field_946: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_947.field_945, arg1.field_947.field_946) -
                    Math.max(arg0.field_947.field_945, arg0.field_947.field_946)
                );
            }
        );
        field_4702 = new Array<{
            // 783 obf: bootstrap._oym
            method_753: (arg0: number) => boolean;

            // 783 obf: bootstrap._ozf
            method_758: () => unknown;

            // 783 obf: bootstrap._rq
            method_698: (arg0: number) => void;

            // 783 obf: bootstrap._oyr
            method_756: () => {
                field_1174: number;
                field_939: number;
                field_947: {
                    field_945: number;
                    field_946: number;
                    field_944: number;
                    field_943: number;
                    field_941: unknown;
                    field_940: unknown;
                };
                field_948: { method_906: unknown }[];
            }[];

            // 783 obf: bootstrap._oye
            method_749: () => Texture2D;
        }>(0);
        field_4701 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_939;
            const var15 = var6[var13].field_1174;
            const var16 = var6[var13].field_947;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_945 * var16.field_946 * 4);
            let var20 = 0;
            for (let var21 = var16.field_944 + var16.field_946 - 1; var21 >= var16.field_944; var21--) {
                for (let var22 = var16.field_943; var22 < var16.field_943 + var16.field_945; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_945,
                height: var16.field_946,
                materialRgba: var19.buffer,
                field_941: var16.field_941,
                field_940: var16.field_940
            };
            const var25 = method_4222(var24, var14);
            if (var6[var13].field_948 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_948.length; var26++) {
                    var6[var13].field_948[var26].method_906(var25, true);
                }
            }
        }
    };
}
