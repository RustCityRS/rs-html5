import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.bbi.a
const field_4651 = 1;
// 854 obf: bootstrap.bbi.r
const field_4652 = 3e5;
// 854 obf: bootstrap.bbi.C
let field_4653 = Date.now();
// 854 obf: bootstrap.bbi.u
let field_4654: {
    // 854 obf: bootstrap._mjh
    method_320: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 854 obf: bootstrap._mjl
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 854 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 854 obf: bootstrap._mhx
    method_323: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 854 obf: bootstrap.bbi.e
let field_4655: typeof TextureManager;
// 854 obf: bootstrap.bbi.s
let field_4656: {
    // 854 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 854 obf: bootstrap.bbi.d
let method_4236: (arg0: unknown, arg1: number) => unknown;
// 854 obf: bootstrap.bbi.y
let field_4657 = 0;
// 854 obf: bootstrap.bbi.j
let field_4658 = new Array<{
    // 854 obf: bootstrap._pwq
    method_562: (arg0: number) => boolean;

    // 854 obf: bootstrap._pxi
    method_567: () => unknown;

    // 854 obf: bootstrap._rz
    method_291: (arg0: number) => void;

    // 854 obf: bootstrap._pwt
    method_565: () => {
        field_702: number;
        field_687: number;
        field_695: { field_693: number; field_694: number; field_692: number; field_691: number; field_689: unknown; field_688: unknown };
        field_696: { method_572: unknown }[];
    }[];

    // 854 obf: bootstrap._pwk
    method_558: () => Texture2D;
}>(0);

// 854 obf: bootstrap.bbi.k
const field_4659 = new Array<{ field_687: number; field_703: number }>(0);
// 854 obf: bootstrap.bbi.o
const field_4660 = new Array<{ method_571: () => number; method_572: (arg0: null) => void }>(0);
// 854 obf: bootstrap.bbi.t
let field_4661 = 0;
// 854 obf: bootstrap.bbi.c
const field_4662 = new Array<unknown>(0);
// 854 obf: bootstrap.bbi.g
const field_4663 = new Array<unknown>(0);
// 854 obf: bootstrap.bbi.A
let field_4664 = false;
// 854 obf: bootstrap.bbi.v
let field_4665 = false;

// 854 obf: bootstrap.bbi.i
const method_4237 = (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap._tsg
        method_571: () => number;

        // 854 obf: bootstrap._tsk
        method_572: (arg0: null) => void;
    }
) => {
    field_4660.push(arg1);
    for (let var1 = 0; var1 < field_4659.length; var1++) {
        if (field_4659[var1].field_687 === arg0) {
            field_4659[var1].field_703++;
            return;
        }
    }
    field_4659.push({
        field_687: arg0,
        field_703: 1
    });
};

// 854 obf: bootstrap.bbi.D
const method_4238 = (arg0: number) => {
    for (let var1 = 0; var1 < field_4658.length; var1++) {
        if (field_4658[var1].method_562(arg0)) {
            return field_4658[var1];
        }
    }
    return null;
};

// 854 obf: bootstrap.bbi.n
const method_4239 = (
    arg0: {
        // 854 obf: bootstrap._bpt
        materialRgba: ArrayBuffer;
        // 854 obf: bootstrap._bss
        field_688: number;
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_688;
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

// 854 obf: bootstrap.bbi.z
const method_4240 = (
    arg0: {
        // 854 obf: bootstrap._bpt
        materialRgba: unknown;
        // 854 obf: bootstrap.height
        height: number;
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap._bss
        field_688: number;
    },
    arg1: number
): void => {
    method_4239(
        arg0 as {
            // 854 obf: bootstrap._bpt
            materialRgba: ArrayBuffer;
            // 854 obf: bootstrap._bss
            field_688: number;
            // 854 obf: bootstrap.width
            width: number;
            // 854 obf: bootstrap.height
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

// 854 obf: bootstrap.bbi.B
const method_4241 = (
    arg0: {
        // 854 obf: bootstrap._bpt
        materialRgba: unknown;
        // 854 obf: bootstrap.height
        height: number;
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap._bss
        field_688: number;
    },
    arg1: number
): void => {
    method_4239(
        arg0 as {
            // 854 obf: bootstrap._bpt
            materialRgba: ArrayBuffer;
            // 854 obf: bootstrap._bss
            field_688: number;
            // 854 obf: bootstrap.width
            width: number;
            // 854 obf: bootstrap.height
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

// 854 obf: bootstrap.bbi.q
const method_4242 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_4656.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_689: var3.method_548(),
        field_688: field_4651
    };
    (method_4239 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_4239)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_4240(var4, 255);
        if (var5 === 2) {
            method_4240(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_4241(var4, var6);
    }
    return method_4243(var4, arg0);
};

// 854 obf: bootstrap.bbi.b
const method_4243 = (
    arg0: {
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_4658.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 854 obf: bootstrap._pwq
                  method_562: (arg0: number) => unknown;

                  // 854 obf: bootstrap._pxi
                  method_567: () => unknown;

                  // 854 obf: bootstrap._rz
                  method_291: (arg0: number) => void;

                  // 854 obf: bootstrap._pwt
                  method_565: () => {
                      field_702: number;
                      field_687: number;
                      field_695: {
                          field_693: number;
                          field_694: number;
                          field_692: number;
                          field_691: number;
                          field_689: unknown;
                          field_688: unknown;
                      };
                      field_696: { method_572: unknown }[];
                  }[];

                  // 854 obf: bootstrap._pwk
                  method_558: () => Texture2D;
              }) = field_4658[var3];
        var1 = var2!.method_563(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_4657++;
        var2 = new SpriteAtlasManager({
            field_261: field_4654,
            field_520: field_4655,
            id: var4
        });
        (field_4658.push as ((arg0: typeof var2) => number) & typeof field_4658.push)(var2);
        var1 = var2.method_563(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('1029 ' + arg0.width + '1029 ' + arg0.height + '1029 ');
        }
    }
    (
        var2!.method_566 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; field_686: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_688: number; field_689: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 854 obf: bootstrap.bbi.x
// 854 obf: bootstrap.bbi
export class RGBAImage {
    // 854 obf: bootstrap.bbi.h
    static #method_4244(arg0?: {
        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_4659.length; var1++) {
            const var2 = field_4659[var1].field_687;
            let var3 = method_4238(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_4242> | null) = method_4242(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_4660.length; var4++) {
                    if (field_4660[var4].method_571() === var2) {
                        (field_4660[var4].method_572 as (arg0: typeof var3) => void)(var3);
                        field_4660.splice(var4, 1);
                        var4--;
                    }
                }
                field_4659.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 854 obf: bootstrap.bbi._bsb
    static method_573(): number {
        return field_4658.length;
    }

    // 854 obf: bootstrap.bbi._bsc
    static method_574(): boolean {
        return field_4664;
    }

    // 854 obf: bootstrap.bbi._bsd
    static method_575(arg0: boolean): void {
        field_4664 = arg0;
    }

    // 854 obf: bootstrap.bbi._bse
    static method_576(): boolean {
        return field_4665;
    }

    // 854 obf: bootstrap.bbi._bsg
    static method_577(arg0: boolean): void {
        field_4665 = arg0;
    }

    // 854 obf: bootstrap.bbi._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            method_320: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            method_323: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 854 obf: bootstrap._bsh
        field_520: typeof TextureManager;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 854 obf: bootstrap._bsj
        field_701: unknown;
    }): void {
        field_4654 = arg0.field_261;
        field_4655 = arg0.field_520;
        field_4656 = arg0.js5ResourceProvider;
        method_4236 = arg0.field_701 as (arg0: unknown, arg1: number) => unknown;
    }

    // 854 obf: bootstrap.bbi._bsl
    static method_578(arg0: number): unknown {
        let var1 = method_4238(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_4242> | null) = method_4242(arg0);
        }
        const var2 = method_4236(var1, arg0);
        if (var1 === null) {
            method_4237(
                arg0,
                var2 as {
                    // 854 obf: bootstrap._tsg
                    method_571: () => number;

                    // 854 obf: bootstrap._tsk
                    method_572: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 854 obf: bootstrap.bbi._bsq
    static method_579(arg0: {
        // 854 obf: bootstrap._tsg
        method_571: () => number;
    }): undefined {
        const var1 = arg0.method_571();
        const var2 = field_4660.indexOf(arg0 as { method_571: () => number; method_572: (arg0: null) => void });
        field_4660.splice(var2, 1);
        for (let var3 = 0; var3 < field_4659.length; var3++) {
            if (field_4659[var3].field_687 === var1) {
                if (--field_4659[var3].field_703 === 0) {
                    field_4659.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 854 obf: bootstrap.bbi._bsu
    static method_580(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_689: {
                left: 0,
                field_684: 0,
                top: 0,
                field_685: 0
            },
            field_688: arg3
        };
        const var2 = -++field_4661;
        const var3 = method_4243(var1, var2);
        return method_4236(var3, var2);
    }

    // 854 obf: bootstrap.bbi._bsz
    static method_456(arg0: number): {
        method_562: (arg0: number) => boolean;
        method_567: () => unknown;
        method_291: (arg0: number) => void;
        method_565: () => unknown[];
        method_558: () => Texture2D;
    } {
        return field_4658[arg0];
    }

    // 854 obf: bootstrap.bbi._btb
    static method_581(arg0: number): unknown {
        return field_4658[arg0].method_567();
    }

    // 854 obf: bootstrap.bbi._rz
    static method_291(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_4658.length; var2++) {
            field_4658[var2].method_291(var1);
        }
        if (var1 - field_4653 > field_4652) {
            field_4653 = var1;
            RGBAImage.#method_4245();
        }
    }

    // 854 obf: bootstrap.bbi._jg
    static mainDraw(): void {
        RGBAImage.#method_4244(field_4656);
    }

    // 854 obf: bootstrap.bbi._btc
    static method_582(): void {
        field_4653 = Date.now();
        RGBAImage.#method_4245();
    }

    // 854 obf: bootstrap.bbi._btd
    static method_583(arg0: unknown): void {
        field_4662.push(arg0);
    }

    // 854 obf: bootstrap.bbi._btf
    static method_584(arg0: unknown): void {
        field_4663.push(arg0);
    }

    // 854 obf: bootstrap.bbi.m
    static readonly #method_4245 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_4663.length; var2++) {
            if ((field_4663[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_4662.length; var3++) {
            (field_4662[var3] as () => void)();
        }
        const var4 = field_4658;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_687: number;
            field_702: number;
            field_695: {
                field_693: number;
                field_694: number;
                field_692: number;
                field_691: number;
                field_689: unknown;
                field_688: unknown;
            };
            field_696: { method_572: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_565();
            const var9 = var4[var7].method_558();
            const var10 = field_4654.method_320(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.method_129();
            field_4654.bindOnscreenFramebuffer(var10);
            var10.method_428(var4[var7].method_558());
            field_4654.bindOnscreenFramebuffer(null);
            field_4654.gl.bindFramebuffer(field_4654.gl.FRAMEBUFFER, var10.method_570()!);
            field_4654.gl.framebufferTexture2D(
                field_4654.gl.FRAMEBUFFER,
                field_4654.gl.COLOR_ATTACHMENT0,
                field_4654.gl.TEXTURE_2D,
                var4[var7].method_558().method_130(),
                0
            );
            field_4654.method_323(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_4654.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_4654.gl.RGBA, field_4654.gl.UNSIGNED_BYTE, var11);
            field_4654.gl.bindFramebuffer(field_4654.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.method_128();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_702 = var7;
                var6.push(
                    var8[var12] as {
                        field_687: number;
                        field_702: number;
                        field_695: {
                            field_693: number;
                            field_694: number;
                            field_692: number;
                            field_691: number;
                            field_689: unknown;
                            field_688: unknown;
                        };
                        field_696: { method_572: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 854 obf: bootstrap._pwv
                    field_695: { field_693: number; field_694: number };
                },
                arg1: {
                    // 854 obf: bootstrap._pwv
                    field_695: { field_693: number; field_694: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_695.field_693, arg1.field_695.field_694) -
                    Math.max(arg0.field_695.field_693, arg0.field_695.field_694)
                );
            }
        );
        field_4658 = new Array<{
            // 854 obf: bootstrap._pwq
            method_562: (arg0: number) => boolean;

            // 854 obf: bootstrap._pxi
            method_567: () => unknown;

            // 854 obf: bootstrap._rz
            method_291: (arg0: number) => void;

            // 854 obf: bootstrap._pwt
            method_565: () => {
                field_702: number;
                field_687: number;
                field_695: {
                    field_693: number;
                    field_694: number;
                    field_692: number;
                    field_691: number;
                    field_689: unknown;
                    field_688: unknown;
                };
                field_696: { method_572: unknown }[];
            }[];

            // 854 obf: bootstrap._pwk
            method_558: () => Texture2D;
        }>(0);
        field_4657 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_687;
            const var15 = var6[var13].field_702;
            const var16 = var6[var13].field_695;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_693 * var16.field_694 * 4);
            let var20 = 0;
            for (let var21 = var16.field_692 + var16.field_694 - 1; var21 >= var16.field_692; var21--) {
                for (let var22 = var16.field_691; var22 < var16.field_691 + var16.field_693; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_693,
                height: var16.field_694,
                materialRgba: var19.buffer,
                field_689: var16.field_689,
                field_688: var16.field_688
            };
            const var25 = method_4243(var24, var14);
            if (var6[var13].field_696 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_696.length; var26++) {
                    var6[var13].field_696[var26].method_572(var25, true);
                }
            }
        }
    };
}
