import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 858 obf: f.ekj.a
const field_6470 = 1;
// 858 obf: f.ekj.r
const field_6471 = 3e5;
// 858 obf: f.ekj.A
let field_6472 = Date.now();
// 858 obf: f.ekj.t
let field_6473: {
    // 858 obf: f._dkz
    method_4323: (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: boolean,
        arg4: boolean
    ) => {
        incRefCount: () => void;
        setColorRenderbufferTexture: (arg0: unknown) => void;
        getFramebufferID: () => WebGLFramebuffer | null;
        decRefCount: () => void;
    };

    // 858 obf: f._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 858 obf: f.gl
    gl: WebGLRenderingContext;

    // 858 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 858 obf: f.ekj.d
let field_6474: typeof TextureManager;
// 858 obf: f.ekj.q
let field_6475: {
    // 858 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 858 obf: f.ekj.c
let method_5124: (arg0: unknown, arg1: number) => unknown;
// 858 obf: f.ekj.x
let field_6476 = 0;
// 858 obf: f.ekj.k
let field_6477 = new Array<{
    // 858 obf: f._gas
    method_4541: (arg0: number) => boolean;

    // 858 obf: f._gbp
    method_4546: () => unknown;

    // 858 obf: f._bfc
    mainLogic: (arg0: number) => void;

    // 858 obf: f._gax
    method_4544: () => {
        field_5861: number;
        field_5808: number;
        field_5816: {
            field_5814: number;
            field_5815: number;
            field_5813: number;
            field_5812: number;
            field_5810: unknown;
            field_5809: unknown;
        };
        field_5817: { method_4593: unknown }[];
    }[];

    // 858 obf: f._gal
    method_4537: () => Texture2D;
}>(0);

// 858 obf: f.ekj.m
const field_6478 = new Array<{ field_5808: number; field_5862: number }>(0);
// 858 obf: f.ekj.o
const field_6479 = new Array<{ method_4592: () => number; method_4593: (arg0: null) => void }>(0);
// 858 obf: f.ekj.s
let field_6480 = 0;
// 858 obf: f.ekj.e
const field_6481 = new Array<unknown>(0);
// 858 obf: f.ekj.g
const field_6482 = new Array<unknown>(0);
// 858 obf: f.ekj.y
let field_6483 = false;
// 858 obf: f.ekj.u
let field_6484 = false;

// 858 obf: f.ekj.j
const method_5125 = (
    arg0: number,
    arg1: {
        // 858 obf: f._ict
        method_4592: () => number;

        // 858 obf: f._icw
        method_4593: (arg0: null) => void;
    }
) => {
    field_6479.push(arg1);
    for (let var1 = 0; var1 < field_6478.length; var1++) {
        if (field_6478[var1].field_5808 === arg0) {
            field_6478[var1].field_5862++;
            return;
        }
    }
    field_6478.push({
        field_5808: arg0,
        field_5862: 1
    });
};

// 858 obf: f.ekj.l
const method_5126 = (arg0: number) => {
    for (let var1 = 0; var1 < field_6477.length; var1++) {
        if (field_6477[var1].method_4541(arg0)) {
            return field_6477[var1];
        }
    }
    return null;
};

// 858 obf: f.ekj.n
const method_5127 = (
    arg0: {
        // 858 obf: f._wu
        materialRgba: ArrayBuffer;
        // 858 obf: f._ceo
        field_5809: number;
        // 858 obf: f.width
        width: number;
        // 858 obf: f.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_5809;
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

// 858 obf: f.ekj.B
const method_5128 = (
    arg0: {
        // 858 obf: f._wu
        materialRgba: unknown;
        // 858 obf: f.height
        height: number;
        // 858 obf: f.width
        width: number;
        // 858 obf: f._ceo
        field_5809: number;
    },
    arg1: number
): void => {
    method_5127(
        arg0 as {
            // 858 obf: f._wu
            materialRgba: ArrayBuffer;
            // 858 obf: f._ceo
            field_5809: number;
            // 858 obf: f.width
            width: number;
            // 858 obf: f.height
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

// 858 obf: f.ekj.z
const method_5129 = (
    arg0: {
        // 858 obf: f._wu
        materialRgba: unknown;
        // 858 obf: f.height
        height: number;
        // 858 obf: f.width
        width: number;
        // 858 obf: f._ceo
        field_5809: number;
    },
    arg1: number
): void => {
    method_5127(
        arg0 as {
            // 858 obf: f._wu
            materialRgba: ArrayBuffer;
            // 858 obf: f._ceo
            field_5809: number;
            // 858 obf: f.width
            width: number;
            // 858 obf: f.height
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

// 858 obf: f.ekj.p
const method_5130 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_6475.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_5810: var3.method_4333(),
        field_5809: field_6470
    };
    (method_5127 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_5127)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_5128(var4, 255);
        if (var5 === 2) {
            method_5128(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_5129(var4, var6);
    }
    return method_5131(var4, arg0);
};

// 858 obf: f.ekj.i
const method_5131 = (
    arg0: {
        // 858 obf: f.width
        width: number;
        // 858 obf: f.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_6477.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 858 obf: f._gas
                  method_4541: (arg0: number) => unknown;

                  // 858 obf: f._gbp
                  method_4546: () => unknown;

                  // 858 obf: f._bfc
                  mainLogic: (arg0: number) => void;

                  // 858 obf: f._gax
                  method_4544: () => {
                      field_5861: number;
                      field_5808: number;
                      field_5816: {
                          field_5814: number;
                          field_5815: number;
                          field_5813: number;
                          field_5812: number;
                          field_5810: unknown;
                          field_5809: unknown;
                      };
                      field_5817: { method_4593: unknown }[];
                  }[];

                  // 858 obf: f._gal
                  method_4537: () => Texture2D;
              }) = field_6477[var3];
        var1 = var2!.method_4542(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_6476++;
        var2 = new SpriteAtlasManager({
            field_5656: field_6473,
            textureManager: field_6474,
            id: var4
        });
        (field_6477.push as ((arg0: typeof var2) => number) & typeof field_6477.push)(var2);
        var1 = var2.method_4542(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('1577 ' + arg0.width + '1577 ' + arg0.height + '1577 ');
        }
    }
    (
        var2!.method_4545 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_5809: number; field_5810: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 858 obf: f.ekj.v
// 858 obf: f.ekj
export class RGBAImage {
    // 858 obf: f.ekj.h
    static #method_5132(arg0?: {
        // 858 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_6478.length; var1++) {
            const var2 = field_6478[var1].field_5808;
            let var3 = method_5126(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_5130> | null) = method_5130(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_6479.length; var4++) {
                    if (field_6479[var4].method_4592() === var2) {
                        (field_6479[var4].method_4593 as (arg0: typeof var3) => void)(var3);
                        field_6479.splice(var4, 1);
                        var4--;
                    }
                }
                field_6478.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 858 obf: f.ekj._cdv
    static method_4594(): number {
        return field_6477.length;
    }

    // 858 obf: f.ekj._cdx
    static method_4595(): boolean {
        return field_6483;
    }

    // 858 obf: f.ekj._cdz
    static method_4596(arg0: boolean): void {
        field_6483 = arg0;
    }

    // 858 obf: f.ekj._ceb
    static method_4597(): boolean {
        return field_6484;
    }

    // 858 obf: f.ekj._cec
    static method_4598(arg0: boolean): void {
        field_6484 = arg0;
    }

    // 858 obf: f.ekj._bg
    static init(arg0: {
        // 858 obf: f._bi
        field_5656: {
            method_4323: (
                arg0: unknown,
                arg1: unknown,
                arg2: boolean,
                arg3: boolean,
                arg4: boolean
            ) => {
                incRefCount: () => void;
                setColorRenderbufferTexture: (arg0: unknown) => void;
                getFramebufferID: () => WebGLFramebuffer | null;
                decRefCount: () => void;
            };
            bindOnscreenFramebuffer: (
                arg0: {
                    incRefCount: () => void;
                    setColorRenderbufferTexture: (arg0: unknown) => void;
                    getFramebufferID: () => WebGLFramebuffer | null;
                    decRefCount: () => void;
                } | null
            ) => void;
            gl: WebGLRenderingContext;
            setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 858 obf: f._cee
        textureManager: typeof TextureManager;
        // 858 obf: f._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 858 obf: f._ceg
        field_5860: unknown;
    }): void {
        field_6473 = arg0.field_5656;
        field_6474 = arg0.textureManager;
        field_6475 = arg0.js5ResourceProvider;
        method_5124 = arg0.field_5860 as (arg0: unknown, arg1: number) => unknown;
    }

    // 858 obf: f.ekj._ceh
    static method_4599(arg0: number): unknown {
        let var1 = method_5126(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_5130> | null) = method_5130(arg0);
        }
        const var2 = method_5124(var1, arg0);
        if (var1 === null) {
            method_5125(
                arg0,
                var2 as {
                    // 858 obf: f._ict
                    method_4592: () => number;

                    // 858 obf: f._icw
                    method_4593: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 858 obf: f.ekj._cem
    static method_4600(arg0: {
        // 858 obf: f._ict
        method_4592: () => number;
    }): undefined {
        const var1 = arg0.method_4592();
        const var2 = field_6479.indexOf(arg0 as { method_4592: () => number; method_4593: (arg0: null) => void });
        field_6479.splice(var2, 1);
        for (let var3 = 0; var3 < field_6478.length; var3++) {
            if (field_6478[var3].field_5808 === var1) {
                if (--field_6478[var3].field_5862 === 0) {
                    field_6478.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 858 obf: f.ekj._ceq
    static method_4601(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_5810: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_5809: arg3
        };
        const var2 = -++field_6480;
        const var3 = method_5131(var1, var2);
        return method_5124(var3, var2);
    }

    // 858 obf: f.ekj._cet
    static getTextureAtlas(arg0: number): {
        method_4541: (arg0: number) => boolean;
        method_4546: () => unknown;
        mainLogic: (arg0: number) => void;
        method_4544: () => unknown[];
        method_4537: () => Texture2D;
    } {
        return field_6477[arg0];
    }

    // 858 obf: f.ekj._cev
    static method_4602(arg0: number): unknown {
        return field_6477[arg0].method_4546();
    }

    // 858 obf: f.ekj._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_6477.length; var2++) {
            field_6477[var2].mainLogic(var1);
        }
        if (var1 - field_6472 > field_6471) {
            field_6472 = var1;
            RGBAImage.#method_5133();
        }
    }

    // 858 obf: f.ekj._bfd
    static mainDraw(): void {
        RGBAImage.#method_5132(field_6475);
    }

    // 858 obf: f.ekj._cex
    static method_4603(): void {
        field_6472 = Date.now();
        RGBAImage.#method_5133();
    }

    // 858 obf: f.ekj._cey
    static method_4604(arg0: unknown): void {
        field_6481.push(arg0);
    }

    // 858 obf: f.ekj._cez
    static method_4605(arg0: unknown): void {
        field_6482.push(arg0);
    }

    // 858 obf: f.ekj.b
    static readonly #method_5133 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_6482.length; var2++) {
            if ((field_6482[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_6481.length; var3++) {
            (field_6481[var3] as () => void)();
        }
        const var4 = field_6477;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_5808: number;
            field_5861: number;
            field_5816: {
                field_5814: number;
                field_5815: number;
                field_5813: number;
                field_5812: number;
                field_5810: unknown;
                field_5809: unknown;
            };
            field_5817: { method_4593: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_4544();
            const var9 = var4[var7].method_4537();
            const var10 = field_6473.method_4323(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_6473.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_4537());
            field_6473.bindOnscreenFramebuffer(null);
            field_6473.gl.bindFramebuffer(field_6473.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_6473.gl.framebufferTexture2D(
                field_6473.gl.FRAMEBUFFER,
                field_6473.gl.COLOR_ATTACHMENT0,
                field_6473.gl.TEXTURE_2D,
                var4[var7].method_4537().getTextureId(),
                0
            );
            field_6473.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_6473.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_6473.gl.RGBA, field_6473.gl.UNSIGNED_BYTE, var11);
            field_6473.gl.bindFramebuffer(field_6473.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_5861 = var7;
                var6.push(
                    var8[var12] as {
                        field_5808: number;
                        field_5861: number;
                        field_5816: {
                            field_5814: number;
                            field_5815: number;
                            field_5813: number;
                            field_5812: number;
                            field_5810: unknown;
                            field_5809: unknown;
                        };
                        field_5817: { method_4593: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 858 obf: f._gay
                    field_5816: { field_5814: number; field_5815: number };
                },
                arg1: {
                    // 858 obf: f._gay
                    field_5816: { field_5814: number; field_5815: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_5816.field_5814, arg1.field_5816.field_5815) -
                    Math.max(arg0.field_5816.field_5814, arg0.field_5816.field_5815)
                );
            }
        );
        field_6477 = new Array<{
            // 858 obf: f._gas
            method_4541: (arg0: number) => boolean;

            // 858 obf: f._gbp
            method_4546: () => unknown;

            // 858 obf: f._bfc
            mainLogic: (arg0: number) => void;

            // 858 obf: f._gax
            method_4544: () => {
                field_5861: number;
                field_5808: number;
                field_5816: {
                    field_5814: number;
                    field_5815: number;
                    field_5813: number;
                    field_5812: number;
                    field_5810: unknown;
                    field_5809: unknown;
                };
                field_5817: { method_4593: unknown }[];
            }[];

            // 858 obf: f._gal
            method_4537: () => Texture2D;
        }>(0);
        field_6476 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_5808;
            const var15 = var6[var13].field_5861;
            const var16 = var6[var13].field_5816;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_5814 * var16.field_5815 * 4);
            let var20 = 0;
            for (let var21 = var16.field_5813 + var16.field_5815 - 1; var21 >= var16.field_5813; var21--) {
                for (let var22 = var16.field_5812; var22 < var16.field_5812 + var16.field_5814; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_5814,
                height: var16.field_5815,
                materialRgba: var19.buffer,
                field_5810: var16.field_5810,
                field_5809: var16.field_5809
            };
            const var25 = method_5131(var24, var14);
            if (var6[var13].field_5817 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_5817.length; var26++) {
                    var6[var13].field_5817[var26].method_4593(var25, true);
                }
            }
        }
    };
}
