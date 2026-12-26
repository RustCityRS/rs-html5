import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 858 obf: g.fra.a
const field_7819 = 1;
// 858 obf: g.fra.r
const field_7820 = 3e5;
// 858 obf: g.fra.A
let field_7821 = Date.now();
// 858 obf: g.fra.t
let field_7822: {
    // 858 obf: g._dkz
    method_5274: (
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

    // 858 obf: g._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 858 obf: g.gl
    gl: WebGLRenderingContext;

    // 858 obf: g._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 858 obf: g.fra.d
let field_7823: typeof TextureManager;
// 858 obf: g.fra.q
let field_7824: {
    // 858 obf: g.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 858 obf: g.fra.c
let method_5980: (arg0: unknown, arg1: number) => unknown;
// 858 obf: g.fra.x
let field_7825 = 0;
// 858 obf: g.fra.k
let field_7826 = new Array<{
    // 858 obf: g._gas
    method_5498: (arg0: number) => boolean;

    // 858 obf: g._gbp
    method_5503: () => unknown;

    // 858 obf: g._bfc
    mainLogic: (arg0: number) => void;

    // 858 obf: g._gax
    method_5501: () => {
        field_7201: number;
        field_7151: number;
        field_7159: {
            field_7157: number;
            field_7158: number;
            field_7156: number;
            field_7155: number;
            field_7153: unknown;
            field_7152: unknown;
        };
        field_7160: { method_5551: unknown }[];
    }[];

    // 858 obf: g._gal
    method_5494: () => Texture2D;
}>(0);

// 858 obf: g.fra.m
const field_7827 = new Array<{ field_7151: number; field_7202: number }>(0);
// 858 obf: g.fra.o
const field_7828 = new Array<{ method_5550: () => number; method_5551: (arg0: null) => void }>(0);
// 858 obf: g.fra.s
let field_7829 = 0;
// 858 obf: g.fra.e
const field_7830 = new Array<unknown>(0);
// 858 obf: g.fra.g
const field_7831 = new Array<unknown>(0);
// 858 obf: g.fra.y
let field_7832 = false;
// 858 obf: g.fra.u
let field_7833 = false;

// 858 obf: g.fra.j
const method_5981 = (
    arg0: number,
    arg1: {
        // 858 obf: g._ict
        method_5550: () => number;

        // 858 obf: g._icw
        method_5551: (arg0: null) => void;
    }
) => {
    field_7828.push(arg1);
    for (let var1 = 0; var1 < field_7827.length; var1++) {
        if (field_7827[var1].field_7151 === arg0) {
            field_7827[var1].field_7202++;
            return;
        }
    }
    field_7827.push({
        field_7151: arg0,
        field_7202: 1
    });
};

// 858 obf: g.fra.l
const method_5982 = (arg0: number) => {
    for (let var1 = 0; var1 < field_7826.length; var1++) {
        if (field_7826[var1].method_5498(arg0)) {
            return field_7826[var1];
        }
    }
    return null;
};

// 858 obf: g.fra.n
const method_5983 = (
    arg0: {
        // 858 obf: g._wu
        rgba: ArrayBuffer;
        // 858 obf: g._ceo
        field_7152: number;
        // 858 obf: g.width
        width: number;
        // 858 obf: g.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.rgba);
    const var4 = arg0.field_7152;
    const var5 = arg0.width;
    const var6 = arg0.height;
    const var7 = var5 + var4 + var4;
    const var8 = var6 + var4 + var4;
    const var9 = var5 * var6;
    const var10 = var7 * var8;
    arg0.rgba = new ArrayBuffer(var10 * 4);
    const var11 = new Uint32Array(arg0.rgba);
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

// 858 obf: g.fra.B
const method_5984 = (
    arg0: {
        // 858 obf: g._wu
        rgba: unknown;
        // 858 obf: g.height
        height: number;
        // 858 obf: g.width
        width: number;
        // 858 obf: g._ceo
        field_7152: number;
    },
    arg1: number
): void => {
    method_5983(
        arg0 as {
            // 858 obf: g._wu
            rgba: ArrayBuffer;
            // 858 obf: g._ceo
            field_7152: number;
            // 858 obf: g.width
            width: number;
            // 858 obf: g.height
            height: number;
        },
        1
    );
    let var1 = 0;
    const var2 = new Uint8Array(arg0.rgba as Iterable<number>);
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

// 858 obf: g.fra.z
const method_5985 = (
    arg0: {
        // 858 obf: g._wu
        rgba: unknown;
        // 858 obf: g.height
        height: number;
        // 858 obf: g.width
        width: number;
        // 858 obf: g._ceo
        field_7152: number;
    },
    arg1: number
): void => {
    method_5983(
        arg0 as {
            // 858 obf: g._wu
            rgba: ArrayBuffer;
            // 858 obf: g._ceo
            field_7152: number;
            // 858 obf: g.width
            width: number;
            // 858 obf: g.height
            height: number;
        },
        1
    );
    const var1 = new Uint8Array(arg0.rgba as Iterable<number>);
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

// 858 obf: g.fra.p
const method_5986 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_7824.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        rgba: var3.getRGBA(),
        field_7153: var3.method_5395(),
        field_7152: field_7819
    };
    (method_5983 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_5983)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_5984(var4, 255);
        if (var5 === 2) {
            method_5984(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_5985(var4, var6);
    }
    return method_5987(var4, arg0);
};

// 858 obf: g.fra.i
const method_5987 = (
    arg0: {
        // 858 obf: g.width
        width: number;
        // 858 obf: g.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_7826.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 858 obf: g._gas
                  method_5498: (arg0: number) => unknown;

                  // 858 obf: g._gbp
                  method_5503: () => unknown;

                  // 858 obf: g._bfc
                  mainLogic: (arg0: number) => void;

                  // 858 obf: g._gax
                  method_5501: () => {
                      field_7201: number;
                      field_7151: number;
                      field_7159: {
                          field_7157: number;
                          field_7158: number;
                          field_7156: number;
                          field_7155: number;
                          field_7153: unknown;
                          field_7152: unknown;
                      };
                      field_7160: { method_5551: unknown }[];
                  }[];

                  // 858 obf: g._gal
                  method_5494: () => Texture2D;
              }) = field_7826[var3];
        var1 = var2!.method_5499(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_7825++;
        var2 = new SpriteAtlasManager({
            field_6982: field_7822,
            textureManager: field_7823,
            id: var4
        });
        (field_7826.push as ((arg0: typeof var2) => number) & typeof field_7826.push)(var2);
        var1 = var2.method_5499(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('2301 ' + arg0.width + '2301 ' + arg0.height + '2301 ');
        }
    }
    (
        var2!.method_5502 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { rgba: unknown; field_7152: number; field_7153: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 858 obf: g.fra.v
// 858 obf: g.fra
export class RGBAImage {
    // 858 obf: g.fra.h
    static #method_5988(arg0?: {
        // 858 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_7827.length; var1++) {
            const var2 = field_7827[var1].field_7151;
            let var3 = method_5982(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_5986> | null) = method_5986(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_7828.length; var4++) {
                    if (field_7828[var4].method_5550() === var2) {
                        (field_7828[var4].method_5551 as (arg0: typeof var3) => void)(var3);
                        field_7828.splice(var4, 1);
                        var4--;
                    }
                }
                field_7827.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 858 obf: g.fra._cdv
    static method_5552(): number {
        return field_7826.length;
    }

    // 858 obf: g.fra._cdx
    static method_5553(): boolean {
        return field_7832;
    }

    // 858 obf: g.fra._cdz
    static method_5554(arg0: boolean): void {
        field_7832 = arg0;
    }

    // 858 obf: g.fra._ceb
    static method_5555(): boolean {
        return field_7833;
    }

    // 858 obf: g.fra._cec
    static method_5556(arg0: boolean): void {
        field_7833 = arg0;
    }

    // 858 obf: g.fra._bg
    static init(arg0: {
        // 858 obf: g._bi
        field_6982: {
            method_5274: (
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
        // 858 obf: g._cee
        textureManager: typeof TextureManager;
        // 858 obf: g._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 858 obf: g._ceg
        field_7200: unknown;
    }): void {
        field_7822 = arg0.field_6982;
        field_7823 = arg0.textureManager;
        field_7824 = arg0.js5ResourceProvider;
        method_5980 = arg0.field_7200 as (arg0: unknown, arg1: number) => unknown;
    }

    // 858 obf: g.fra._ceh
    static method_5557(arg0: number): unknown {
        let var1 = method_5982(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_5986> | null) = method_5986(arg0);
        }
        const var2 = method_5980(var1, arg0);
        if (var1 === null) {
            method_5981(
                arg0,
                var2 as {
                    // 858 obf: g._ict
                    method_5550: () => number;

                    // 858 obf: g._icw
                    method_5551: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 858 obf: g.fra._cem
    static method_5558(arg0: {
        // 858 obf: g._ict
        method_5550: () => number;
    }): undefined {
        const var1 = arg0.method_5550();
        const var2 = field_7828.indexOf(arg0 as { method_5550: () => number; method_5551: (arg0: null) => void });
        field_7828.splice(var2, 1);
        for (let var3 = 0; var3 < field_7827.length; var3++) {
            if (field_7827[var3].field_7151 === var1) {
                if (--field_7827[var3].field_7202 === 0) {
                    field_7827.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 858 obf: g.fra._ceq
    static method_5559(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            rgba: arg0,
            field_7153: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_7152: arg3
        };
        const var2 = -++field_7829;
        const var3 = method_5987(var1, var2);
        return method_5980(var3, var2);
    }

    // 858 obf: g.fra._cet
    static getTextureAtlas(arg0: number): {
        method_5498: (arg0: number) => boolean;
        method_5503: () => unknown;
        mainLogic: (arg0: number) => void;
        method_5501: () => unknown[];
        method_5494: () => Texture2D;
    } {
        return field_7826[arg0];
    }

    // 858 obf: g.fra._cev
    static method_5560(arg0: number): unknown {
        return field_7826[arg0].method_5503();
    }

    // 858 obf: g.fra._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_7826.length; var2++) {
            field_7826[var2].mainLogic(var1);
        }
        if (var1 - field_7821 > field_7820) {
            field_7821 = var1;
            RGBAImage.#method_5989();
        }
    }

    // 858 obf: g.fra._bfd
    static mainDraw(): void {
        RGBAImage.#method_5988(field_7824);
    }

    // 858 obf: g.fra._cex
    static method_5561(): void {
        field_7821 = Date.now();
        RGBAImage.#method_5989();
    }

    // 858 obf: g.fra._cey
    static method_5562(arg0: unknown): void {
        field_7830.push(arg0);
    }

    // 858 obf: g.fra._cez
    static method_5563(arg0: unknown): void {
        field_7831.push(arg0);
    }

    // 858 obf: g.fra.b
    static readonly #method_5989 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_7831.length; var2++) {
            if ((field_7831[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_7830.length; var3++) {
            (field_7830[var3] as () => void)();
        }
        const var4 = field_7826;
        const var5 = new Array<{ rgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_7151: number;
            field_7201: number;
            field_7159: {
                field_7157: number;
                field_7158: number;
                field_7156: number;
                field_7155: number;
                field_7153: unknown;
                field_7152: unknown;
            };
            field_7160: { method_5551: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_5501();
            const var9 = var4[var7].method_5494();
            const var10 = field_7822.method_5274(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_7822.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_5494());
            field_7822.bindOnscreenFramebuffer(null);
            field_7822.gl.bindFramebuffer(field_7822.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_7822.gl.framebufferTexture2D(
                field_7822.gl.FRAMEBUFFER,
                field_7822.gl.COLOR_ATTACHMENT0,
                field_7822.gl.TEXTURE_2D,
                var4[var7].method_5494().getTextureId(),
                0
            );
            field_7822.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_7822.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_7822.gl.RGBA, field_7822.gl.UNSIGNED_BYTE, var11);
            field_7822.gl.bindFramebuffer(field_7822.gl.FRAMEBUFFER, null);
            var5.push({
                rgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_7201 = var7;
                var6.push(
                    var8[var12] as {
                        field_7151: number;
                        field_7201: number;
                        field_7159: {
                            field_7157: number;
                            field_7158: number;
                            field_7156: number;
                            field_7155: number;
                            field_7153: unknown;
                            field_7152: unknown;
                        };
                        field_7160: { method_5551: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 858 obf: g._gay
                    field_7159: { field_7157: number; field_7158: number };
                },
                arg1: {
                    // 858 obf: g._gay
                    field_7159: { field_7157: number; field_7158: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_7159.field_7157, arg1.field_7159.field_7158) -
                    Math.max(arg0.field_7159.field_7157, arg0.field_7159.field_7158)
                );
            }
        );
        field_7826 = new Array<{
            // 858 obf: g._gas
            method_5498: (arg0: number) => boolean;

            // 858 obf: g._gbp
            method_5503: () => unknown;

            // 858 obf: g._bfc
            mainLogic: (arg0: number) => void;

            // 858 obf: g._gax
            method_5501: () => {
                field_7201: number;
                field_7151: number;
                field_7159: {
                    field_7157: number;
                    field_7158: number;
                    field_7156: number;
                    field_7155: number;
                    field_7153: unknown;
                    field_7152: unknown;
                };
                field_7160: { method_5551: unknown }[];
            }[];

            // 858 obf: g._gal
            method_5494: () => Texture2D;
        }>(0);
        field_7825 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_7151;
            const var15 = var6[var13].field_7201;
            const var16 = var6[var13].field_7159;
            const var17 = var5[var15].rgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_7157 * var16.field_7158 * 4);
            let var20 = 0;
            for (let var21 = var16.field_7156 + var16.field_7158 - 1; var21 >= var16.field_7156; var21--) {
                for (let var22 = var16.field_7155; var22 < var16.field_7155 + var16.field_7157; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_7157,
                height: var16.field_7158,
                rgba: var19.buffer,
                field_7153: var16.field_7153,
                field_7152: var16.field_7152
            };
            const var25 = method_5987(var24, var14);
            if (var6[var13].field_7160 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_7160.length; var26++) {
                    var6[var13].field_7160[var26].method_5551(var25, true);
                }
            }
        }
    };
}
