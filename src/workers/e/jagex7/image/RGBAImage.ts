import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 780 obf: e.ekj.a
const field_7850 = 1;
// 780 obf: e.ekj.r
const field_7851 = 3e5;
// 780 obf: e.ekj.A
let field_7852 = Date.now();
// 780 obf: e.ekj.t
let field_7853: {
    // 780 obf: e._dkz
    method_5263: (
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

    // 780 obf: e._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 780 obf: e.gl
    gl: WebGLRenderingContext;

    // 780 obf: e._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 780 obf: e.ekj.d
let field_7854: typeof TextureManager;
// 780 obf: e.ekj.q
let field_7855: {
    // 780 obf: e.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 780 obf: e.ekj.c
let method_6057: (arg0: unknown, arg1: number) => unknown;
// 780 obf: e.ekj.x
let field_7856 = 0;
// 780 obf: e.ekj.k
let field_7857 = new Array<{
    // 780 obf: e._gas
    method_5480: (arg0: number) => boolean;

    // 780 obf: e._gbp
    method_5484: () => unknown;

    // 780 obf: e._bfc
    mainLogic: (arg0: number) => void;

    // 780 obf: e._gax
    method_5482: () => {
        field_7244: number;
        field_7191: number;
        field_7199: {
            field_7197: number;
            field_7198: number;
            field_7196: number;
            field_7195: number;
            field_7193: unknown;
            field_7192: unknown;
        };
        field_7200: { method_5531: unknown }[];
    }[];

    // 780 obf: e._gal
    method_5476: () => Texture2D;
}>(0);

// 780 obf: e.ekj.m
const field_7858 = new Array<{ field_7191: number; field_7245: number }>(0);
// 780 obf: e.ekj.o
const field_7859 = new Array<{ method_5530: () => number; method_5531: (arg0: null) => void }>(0);
// 780 obf: e.ekj.s
let field_7860 = 0;
// 780 obf: e.ekj.e
const field_7861 = new Array<unknown>(0);
// 780 obf: e.ekj.g
const field_7862 = new Array<unknown>(0);
// 780 obf: e.ekj.y
let field_7863 = false;
// 780 obf: e.ekj.u
let field_7864 = false;

// 780 obf: e.ekj.j
const method_6058 = (
    arg0: number,
    arg1: {
        // 780 obf: e._ict
        method_5530: () => number;

        // 780 obf: e._icw
        method_5531: (arg0: null) => void;
    }
) => {
    field_7859.push(arg1);
    for (let var1 = 0; var1 < field_7858.length; var1++) {
        if (field_7858[var1].field_7191 === arg0) {
            field_7858[var1].field_7245++;
            return;
        }
    }
    field_7858.push({
        field_7191: arg0,
        field_7245: 1
    });
};

// 780 obf: e.ekj.l
const method_6059 = (arg0: number) => {
    for (let var1 = 0; var1 < field_7857.length; var1++) {
        if (field_7857[var1].method_5480(arg0)) {
            return field_7857[var1];
        }
    }
    return null;
};

// 780 obf: e.ekj.n
const method_6060 = (
    arg0: {
        // 780 obf: e._bpj
        materialRgba: ArrayBuffer;
        // 780 obf: e._ceo
        field_7192: number;
        // 780 obf: e.width
        width: number;
        // 780 obf: e.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_7192;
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

// 780 obf: e.ekj.B
const method_6061 = (
    arg0: {
        // 780 obf: e._bpj
        materialRgba: unknown;
        // 780 obf: e.height
        height: number;
        // 780 obf: e.width
        width: number;
        // 780 obf: e._ceo
        field_7192: number;
    },
    arg1: number
): void => {
    method_6060(
        arg0 as {
            // 780 obf: e._bpj
            materialRgba: ArrayBuffer;
            // 780 obf: e._ceo
            field_7192: number;
            // 780 obf: e.width
            width: number;
            // 780 obf: e.height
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

// 780 obf: e.ekj.z
const method_6062 = (
    arg0: {
        // 780 obf: e._bpj
        materialRgba: unknown;
        // 780 obf: e.height
        height: number;
        // 780 obf: e.width
        width: number;
        // 780 obf: e._ceo
        field_7192: number;
    },
    arg1: number
): void => {
    method_6060(
        arg0 as {
            // 780 obf: e._bpj
            materialRgba: ArrayBuffer;
            // 780 obf: e._ceo
            field_7192: number;
            // 780 obf: e.width
            width: number;
            // 780 obf: e.height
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

// 780 obf: e.ekj.p
const method_6063 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_7855.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_7193: var3.method_5273(),
        field_7192: field_7850
    };
    (method_6060 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_6060)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_6061(var4, 255);
        if (var5 === 2) {
            method_6061(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_6062(var4, var6);
    }
    return method_6064(var4, arg0);
};

// 780 obf: e.ekj.i
const method_6064 = (
    arg0: {
        // 780 obf: e.width
        width: number;
        // 780 obf: e.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_7857.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 780 obf: e._gas
                  method_5480: (arg0: number) => unknown;

                  // 780 obf: e._gbp
                  method_5484: () => unknown;

                  // 780 obf: e._bfc
                  mainLogic: (arg0: number) => void;

                  // 780 obf: e._gax
                  method_5482: () => {
                      field_7244: number;
                      field_7191: number;
                      field_7199: {
                          field_7197: number;
                          field_7198: number;
                          field_7196: number;
                          field_7195: number;
                          field_7193: unknown;
                          field_7192: unknown;
                      };
                      field_7200: { method_5531: unknown }[];
                  }[];

                  // 780 obf: e._gal
                  method_5476: () => Texture2D;
              }) = field_7857[var3];
        var1 = var2!._internal_gau(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_7856++;
        var2 = new SpriteAtlasManager({
            field_7040: field_7853,
            textureManager: field_7854,
            id: var4
        });
        (field_7857.push as ((arg0: typeof var2) => number) & typeof field_7857.push)(var2);
        var1 = var2._internal_gau(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('1577 ' + arg0.width + '1577 ' + arg0.height + '1577 ');
        }
    }
    (
        var2!.method_5483 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_7192: number; field_7193: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 780 obf: e.ekj.v
// 780 obf: e.ekj
export class RGBAImage {
    // 780 obf: e.ekj.h
    static #method_6065(arg0?: {
        // 780 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_7858.length; var1++) {
            const var2 = field_7858[var1].field_7191;
            let var3 = method_6059(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_6063> | null) = method_6063(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_7859.length; var4++) {
                    if (field_7859[var4].method_5530() === var2) {
                        (field_7859[var4].method_5531 as (arg0: typeof var3) => void)(var3);
                        field_7859.splice(var4, 1);
                        var4--;
                    }
                }
                field_7858.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 780 obf: e.ekj._cdv
    static method_5532(): number {
        return field_7857.length;
    }

    // 780 obf: e.ekj._cdx
    static method_5533(): boolean {
        return field_7863;
    }

    // 780 obf: e.ekj._cdz
    static method_5534(arg0: boolean): void {
        field_7863 = arg0;
    }

    // 780 obf: e.ekj._ceb
    static method_5535(): boolean {
        return field_7864;
    }

    // 780 obf: e.ekj._cec
    static method_5536(arg0: boolean): void {
        field_7864 = arg0;
    }

    // 780 obf: e.ekj._bg
    static init(arg0: {
        // 780 obf: e._bi
        field_7040: {
            method_5263: (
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
        // 780 obf: e._cee
        textureManager: typeof TextureManager;
        // 780 obf: e._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 780 obf: e._ceg
        field_7243: unknown;
    }): void {
        field_7853 = arg0.field_7040;
        field_7854 = arg0.textureManager;
        field_7855 = arg0.js5ResourceProvider;
        method_6057 = arg0.field_7243 as (arg0: unknown, arg1: number) => unknown;
    }

    // 780 obf: e.ekj._ceh
    static method_5537(arg0: number): unknown {
        let var1 = method_6059(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_6063> | null) = method_6063(arg0);
        }
        const var2 = method_6057(var1, arg0);
        if (var1 === null) {
            method_6058(
                arg0,
                var2 as {
                    // 780 obf: e._ict
                    method_5530: () => number;

                    // 780 obf: e._icw
                    method_5531: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 780 obf: e.ekj._cem
    static method_5538(arg0: {
        // 780 obf: e._ict
        method_5530: () => number;
    }): undefined {
        const var1 = arg0.method_5530();
        const var2 = field_7859.indexOf(arg0 as { method_5530: () => number; method_5531: (arg0: null) => void });
        field_7859.splice(var2, 1);
        for (let var3 = 0; var3 < field_7858.length; var3++) {
            if (field_7858[var3].field_7191 === var1) {
                if (--field_7858[var3].field_7245 === 0) {
                    field_7858.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 780 obf: e.ekj._ceq
    static method_5539(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_7193: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_7192: arg3
        };
        const var2 = -++field_7860;
        const var3 = method_6064(var1, var2);
        return method_6057(var3, var2);
    }

    // 780 obf: e.ekj._cet
    static getTextureAtlas(arg0: number): {
        method_5480: (arg0: number) => boolean;
        method_5484: () => unknown;
        mainLogic: (arg0: number) => void;
        method_5482: () => unknown[];
        method_5476: () => Texture2D;
    } {
        return field_7857[arg0];
    }

    // 780 obf: e.ekj._cev
    static method_5540(arg0: number): unknown {
        return field_7857[arg0].method_5484();
    }

    // 780 obf: e.ekj._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_7857.length; var2++) {
            field_7857[var2].mainLogic(var1);
        }
        if (var1 - field_7852 > field_7851) {
            field_7852 = var1;
            RGBAImage.#method_6066();
        }
    }

    // 780 obf: e.ekj._bfd
    static mainDraw(): void {
        RGBAImage.#method_6065(field_7855);
    }

    // 780 obf: e.ekj._cex
    static method_5541(): void {
        field_7852 = Date.now();
        RGBAImage.#method_6066();
    }

    // 780 obf: e.ekj._cey
    static method_5542(arg0: unknown): void {
        field_7861.push(arg0);
    }

    // 780 obf: e.ekj._cez
    static method_5543(arg0: unknown): void {
        field_7862.push(arg0);
    }

    // 780 obf: e.ekj.b
    static readonly #method_6066 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_7862.length; var2++) {
            if ((field_7862[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_7861.length; var3++) {
            (field_7861[var3] as () => void)();
        }
        const var4 = field_7857;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_7191: number;
            field_7244: number;
            field_7199: {
                field_7197: number;
                field_7198: number;
                field_7196: number;
                field_7195: number;
                field_7193: unknown;
                field_7192: unknown;
            };
            field_7200: { method_5531: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_5482();
            const var9 = var4[var7].method_5476();
            const var10 = field_7853.method_5263(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_7853.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_5476());
            field_7853.bindOnscreenFramebuffer(null);
            field_7853.gl.bindFramebuffer(field_7853.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_7853.gl.framebufferTexture2D(
                field_7853.gl.FRAMEBUFFER,
                field_7853.gl.COLOR_ATTACHMENT0,
                field_7853.gl.TEXTURE_2D,
                var4[var7].method_5476().getTextureId(),
                0
            );
            field_7853.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_7853.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_7853.gl.RGBA, field_7853.gl.UNSIGNED_BYTE, var11);
            field_7853.gl.bindFramebuffer(field_7853.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_7244 = var7;
                var6.push(
                    var8[var12] as {
                        field_7191: number;
                        field_7244: number;
                        field_7199: {
                            field_7197: number;
                            field_7198: number;
                            field_7196: number;
                            field_7195: number;
                            field_7193: unknown;
                            field_7192: unknown;
                        };
                        field_7200: { method_5531: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 780 obf: e._gay
                    field_7199: { field_7197: number; field_7198: number };
                },
                arg1: {
                    // 780 obf: e._gay
                    field_7199: { field_7197: number; field_7198: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_7199.field_7197, arg1.field_7199.field_7198) -
                    Math.max(arg0.field_7199.field_7197, arg0.field_7199.field_7198)
                );
            }
        );
        field_7857 = new Array<{
            // 780 obf: e._gas
            method_5480: (arg0: number) => boolean;

            // 780 obf: e._gbp
            method_5484: () => unknown;

            // 780 obf: e._bfc
            mainLogic: (arg0: number) => void;

            // 780 obf: e._gax
            method_5482: () => {
                field_7244: number;
                field_7191: number;
                field_7199: {
                    field_7197: number;
                    field_7198: number;
                    field_7196: number;
                    field_7195: number;
                    field_7193: unknown;
                    field_7192: unknown;
                };
                field_7200: { method_5531: unknown }[];
            }[];

            // 780 obf: e._gal
            method_5476: () => Texture2D;
        }>(0);
        field_7856 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_7191;
            const var15 = var6[var13].field_7244;
            const var16 = var6[var13].field_7199;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_7197 * var16.field_7198 * 4);
            let var20 = 0;
            for (let var21 = var16.field_7196 + var16.field_7198 - 1; var21 >= var16.field_7196; var21--) {
                for (let var22 = var16.field_7195; var22 < var16.field_7195 + var16.field_7197; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_7197,
                height: var16.field_7198,
                materialRgba: var19.buffer,
                field_7193: var16.field_7193,
                field_7192: var16.field_7192
            };
            const var25 = method_6064(var24, var14);
            if (var6[var13].field_7200 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_7200.length; var26++) {
                    var6[var13].field_7200[var26].method_5531(var25, true);
                }
            }
        }
    };
}
