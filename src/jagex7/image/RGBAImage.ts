import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.bro.a
const field_4555 = 1;
// 822 obf: bootstrap.bro.s
const field_4556 = 3e5;
// 822 obf: bootstrap.bro.D
let field_4557 = Date.now();
// 822 obf: bootstrap.bro.x
let field_4558: {
    // 822 obf: bootstrap._mei
    method_173: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 822 obf: bootstrap._meo
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 822 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 822 obf: bootstrap._mdc
    method_380: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 822 obf: bootstrap.bro.j
let field_4559: typeof TextureManager;
// 822 obf: bootstrap.bro.u
let field_4560: {
    // 822 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 822 obf: bootstrap.bro.i
let method_4218: (arg0: unknown, arg1: number) => unknown;
// 822 obf: bootstrap.bro.A
let field_4561 = 0;
// 822 obf: bootstrap.bro.m
let field_4562 = new Array<{
    // 822 obf: bootstrap._pnx
    method_401: (arg0: number) => boolean;

    // 822 obf: bootstrap._pou
    method_406: () => unknown;

    // 822 obf: bootstrap._rt
    method_196: (arg0: number) => void;

    // 822 obf: bootstrap._pod
    method_404: () => {
        field_674: number;
        field_539: number;
        field_547: { field_545: number; field_546: number; field_544: number; field_543: number; field_541: unknown; field_540: unknown };
        field_548: { method_555: unknown }[];
    }[];

    // 822 obf: bootstrap._pnt
    method_180: () => Texture2D;
}>(0);

// 822 obf: bootstrap.bro.n
const field_4563 = new Array<{ field_539: number; field_675: number }>(0);
// 822 obf: bootstrap.bro.q
const field_4564 = new Array<{ method_554: () => number; method_555: (arg0: null) => void }>(0);
// 822 obf: bootstrap.bro.v
let field_4565 = 0;
// 822 obf: bootstrap.bro.d
const field_4566 = new Array<unknown>(0);
// 822 obf: bootstrap.bro.e
const field_4567 = new Array<unknown>(0);
// 822 obf: bootstrap.bro.B
let field_4568 = false;
// 822 obf: bootstrap.bro.y
let field_4569 = false;

// 822 obf: bootstrap.bro.k
const method_4219 = (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap._tgi
        method_554: () => number;

        // 822 obf: bootstrap._tgl
        method_555: (arg0: null) => void;
    }
) => {
    field_4564.push(arg1);
    for (let var1 = 0; var1 < field_4563.length; var1++) {
        if (field_4563[var1].field_539 === arg0) {
            field_4563[var1].field_675++;
            return;
        }
    }
    field_4563.push({
        field_539: arg0,
        field_675: 1
    });
};

// 822 obf: bootstrap.bro.h
const method_4220 = (arg0: number) => {
    for (let var1 = 0; var1 < field_4562.length; var1++) {
        if (field_4562[var1].method_401(arg0)) {
            return field_4562[var1];
        }
    }
    return null;
};

// 822 obf: bootstrap.bro.o
const method_4221 = (
    arg0: {
        // 822 obf: bootstrap._bpl
        materialRgba: ArrayBuffer;
        // 822 obf: bootstrap._bso
        field_540: number;
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_540;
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

// 822 obf: bootstrap.bro.c
const method_4222 = (
    arg0: {
        // 822 obf: bootstrap._bpl
        materialRgba: unknown;
        // 822 obf: bootstrap.height
        height: number;
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap._bso
        field_540: number;
    },
    arg1: number
): void => {
    method_4221(
        arg0 as {
            // 822 obf: bootstrap._bpl
            materialRgba: ArrayBuffer;
            // 822 obf: bootstrap._bso
            field_540: number;
            // 822 obf: bootstrap.width
            width: number;
            // 822 obf: bootstrap.height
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

// 822 obf: bootstrap.bro.C
const method_4223 = (
    arg0: {
        // 822 obf: bootstrap._bpl
        materialRgba: unknown;
        // 822 obf: bootstrap.height
        height: number;
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap._bso
        field_540: number;
    },
    arg1: number
): void => {
    method_4221(
        arg0 as {
            // 822 obf: bootstrap._bpl
            materialRgba: ArrayBuffer;
            // 822 obf: bootstrap._bso
            field_540: number;
            // 822 obf: bootstrap.width
            width: number;
            // 822 obf: bootstrap.height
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

// 822 obf: bootstrap.bro.r
const method_4224 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_4560.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_541: var3.method_488(),
        field_540: field_4555
    };
    (method_4221 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_4221)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_4222(var4, 255);
        if (var5 === 2) {
            method_4222(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_4223(var4, var6);
    }
    return method_4225(var4, arg0);
};

// 822 obf: bootstrap.bro.t
const method_4225 = (
    arg0: {
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_4562.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 822 obf: bootstrap._pnx
                  method_401: (arg0: number) => unknown;

                  // 822 obf: bootstrap._pou
                  method_406: () => unknown;

                  // 822 obf: bootstrap._rt
                  method_196: (arg0: number) => void;

                  // 822 obf: bootstrap._pod
                  method_404: () => {
                      field_674: number;
                      field_539: number;
                      field_547: {
                          field_545: number;
                          field_546: number;
                          field_544: number;
                          field_543: number;
                          field_541: unknown;
                          field_540: unknown;
                      };
                      field_548: { method_555: unknown }[];
                  }[];

                  // 822 obf: bootstrap._pnt
                  method_180: () => Texture2D;
              }) = field_4562[var3];
        var1 = var2!.method_402(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_4561++;
        var2 = new SpriteAtlasManager({
            field_236: field_4558,
            field_241: field_4559,
            id: var4
        });
        (field_4562.push as ((arg0: typeof var2) => number) & typeof field_4562.push)(var2);
        var1 = var2.method_402(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('771 ' + arg0.width + '771 ' + arg0.height + '771 ');
        }
    }
    (
        var2!.method_405 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; field_538: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_540: number; field_541: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 822 obf: bootstrap.bro.z
// 822 obf: bootstrap.bro
export class RGBAImage {
    // 822 obf: bootstrap.bro.g
    static #method_4226(arg0?: {
        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_4563.length; var1++) {
            const var2 = field_4563[var1].field_539;
            let var3 = method_4220(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_4224> | null) = method_4224(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_4564.length; var4++) {
                    if (field_4564[var4].method_554() === var2) {
                        (field_4564[var4].method_555 as (arg0: typeof var3) => void)(var3);
                        field_4564.splice(var4, 1);
                        var4--;
                    }
                }
                field_4563.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.bro._brt
    static method_556(): number {
        return field_4562.length;
    }

    // 822 obf: bootstrap.bro._bru
    static method_557(): boolean {
        return field_4568;
    }

    // 822 obf: bootstrap.bro._brw
    static method_558(arg0: boolean): void {
        field_4568 = arg0;
    }

    // 822 obf: bootstrap.bro._brx
    static method_559(): boolean {
        return field_4569;
    }

    // 822 obf: bootstrap.bro._brz
    static method_560(arg0: boolean): void {
        field_4569 = arg0;
    }

    // 822 obf: bootstrap.bro._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            method_173: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            method_380: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 822 obf: bootstrap._bsb
        field_241: typeof TextureManager;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 822 obf: bootstrap._bsd
        field_673: unknown;
    }): void {
        field_4558 = arg0.field_236;
        field_4559 = arg0.field_241;
        field_4560 = arg0.js5ResourceProvider;
        method_4218 = arg0.field_673 as (arg0: unknown, arg1: number) => unknown;
    }

    // 822 obf: bootstrap.bro._bsf
    static method_561(arg0: number): unknown {
        let var1 = method_4220(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_4224> | null) = method_4224(arg0);
        }
        const var2 = method_4218(var1, arg0);
        if (var1 === null) {
            method_4219(
                arg0,
                var2 as {
                    // 822 obf: bootstrap._tgi
                    method_554: () => number;

                    // 822 obf: bootstrap._tgl
                    method_555: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 822 obf: bootstrap.bro._bsk
    static method_562(arg0: {
        // 822 obf: bootstrap._tgi
        method_554: () => number;
    }): undefined {
        const var1 = arg0.method_554();
        const var2 = field_4564.indexOf(arg0 as { method_554: () => number; method_555: (arg0: null) => void });
        field_4564.splice(var2, 1);
        for (let var3 = 0; var3 < field_4563.length; var3++) {
            if (field_4563[var3].field_539 === var1) {
                if (--field_4563[var3].field_675 === 0) {
                    field_4563.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 822 obf: bootstrap.bro._bsq
    static method_563(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_541: {
                left: 0,
                field_609: 0,
                top: 0,
                field_610: 0
            },
            field_540: arg3
        };
        const var2 = -++field_4565;
        const var3 = method_4225(var1, var2);
        return method_4218(var3, var2);
    }

    // 822 obf: bootstrap.bro._bsu
    static method_205(arg0: number): {
        method_401: (arg0: number) => boolean;
        method_406: () => unknown;
        method_196: (arg0: number) => void;
        method_404: () => unknown[];
        method_180: () => Texture2D;
    } {
        return field_4562[arg0];
    }

    // 822 obf: bootstrap.bro._bsv
    static method_564(arg0: number): unknown {
        return field_4562[arg0].method_406();
    }

    // 822 obf: bootstrap.bro._rt
    static method_196(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_4562.length; var2++) {
            field_4562[var2].method_196(var1);
        }
        if (var1 - field_4557 > field_4556) {
            field_4557 = var1;
            RGBAImage.#method_4227();
        }
    }

    // 822 obf: bootstrap.bro._jf
    static mainDraw(): void {
        RGBAImage.#method_4226(field_4560);
    }

    // 822 obf: bootstrap.bro._bsx
    static method_565(): void {
        field_4557 = Date.now();
        RGBAImage.#method_4227();
    }

    // 822 obf: bootstrap.bro._bsz
    static method_566(arg0: unknown): void {
        field_4566.push(arg0);
    }

    // 822 obf: bootstrap.bro._bta
    static method_567(arg0: unknown): void {
        field_4567.push(arg0);
    }

    // 822 obf: bootstrap.bro.b
    static readonly #method_4227 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_4567.length; var2++) {
            if ((field_4567[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_4566.length; var3++) {
            (field_4566[var3] as () => void)();
        }
        const var4 = field_4562;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_539: number;
            field_674: number;
            field_547: {
                field_545: number;
                field_546: number;
                field_544: number;
                field_543: number;
                field_541: unknown;
                field_540: unknown;
            };
            field_548: { method_555: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_404();
            const var9 = var4[var7].method_180();
            const var10 = field_4558.method_173(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.method_155();
            field_4558.bindOnscreenFramebuffer(var10);
            var10.method_174(var4[var7].method_180());
            field_4558.bindOnscreenFramebuffer(null);
            field_4558.gl.bindFramebuffer(field_4558.gl.FRAMEBUFFER, var10.method_553()!);
            field_4558.gl.framebufferTexture2D(
                field_4558.gl.FRAMEBUFFER,
                field_4558.gl.COLOR_ATTACHMENT0,
                field_4558.gl.TEXTURE_2D,
                var4[var7].method_180().method_165(),
                0
            );
            field_4558.method_380(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_4558.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_4558.gl.RGBA, field_4558.gl.UNSIGNED_BYTE, var11);
            field_4558.gl.bindFramebuffer(field_4558.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.method_156();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_674 = var7;
                var6.push(
                    var8[var12] as {
                        field_539: number;
                        field_674: number;
                        field_547: {
                            field_545: number;
                            field_546: number;
                            field_544: number;
                            field_543: number;
                            field_541: unknown;
                            field_540: unknown;
                        };
                        field_548: { method_555: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 822 obf: bootstrap._pof
                    field_547: { field_545: number; field_546: number };
                },
                arg1: {
                    // 822 obf: bootstrap._pof
                    field_547: { field_545: number; field_546: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_547.field_545, arg1.field_547.field_546) -
                    Math.max(arg0.field_547.field_545, arg0.field_547.field_546)
                );
            }
        );
        field_4562 = new Array<{
            // 822 obf: bootstrap._pnx
            method_401: (arg0: number) => boolean;

            // 822 obf: bootstrap._pou
            method_406: () => unknown;

            // 822 obf: bootstrap._rt
            method_196: (arg0: number) => void;

            // 822 obf: bootstrap._pod
            method_404: () => {
                field_674: number;
                field_539: number;
                field_547: {
                    field_545: number;
                    field_546: number;
                    field_544: number;
                    field_543: number;
                    field_541: unknown;
                    field_540: unknown;
                };
                field_548: { method_555: unknown }[];
            }[];

            // 822 obf: bootstrap._pnt
            method_180: () => Texture2D;
        }>(0);
        field_4561 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_539;
            const var15 = var6[var13].field_674;
            const var16 = var6[var13].field_547;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_545 * var16.field_546 * 4);
            let var20 = 0;
            for (let var21 = var16.field_544 + var16.field_546 - 1; var21 >= var16.field_544; var21--) {
                for (let var22 = var16.field_543; var22 < var16.field_543 + var16.field_545; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_545,
                height: var16.field_546,
                materialRgba: var19.buffer,
                field_541: var16.field_541,
                field_540: var16.field_540
            };
            const var25 = method_4225(var24, var14);
            if (var6[var13].field_548 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_548.length; var26++) {
                    var6[var13].field_548[var26].method_555(var25, true);
                }
            }
        }
    };
}
