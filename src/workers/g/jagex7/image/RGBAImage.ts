import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 780 obf: g.fra.a
const field_9193 = 1;
// 780 obf: g.fra.r
const field_9194 = 3e5;
// 780 obf: g.fra.A
let field_9195 = Date.now();
// 780 obf: g.fra.t
let field_9196: {
    // 780 obf: g._dkz
    method_6207: (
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

    // 780 obf: g._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 780 obf: g.gl
    gl: WebGLRenderingContext;

    // 780 obf: g._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 780 obf: g.fra.d
let field_9197: typeof TextureManager;
// 780 obf: g.fra.q
let field_9198: {
    // 780 obf: g.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 780 obf: g.fra.c
let method_6913: (arg0: unknown, arg1: number) => unknown;
// 780 obf: g.fra.x
let field_9199 = 0;
// 780 obf: g.fra.k
let field_9200 = new Array<{
    // 780 obf: g._gas
    method_6431: (arg0: number) => boolean;

    // 780 obf: g._gbp
    method_6436: () => unknown;

    // 780 obf: g._bfc
    mainLogic: (arg0: number) => void;

    // 780 obf: g._gax
    method_6434: () => {
        field_8581: number;
        field_8531: number;
        field_8539: {
            field_8537: number;
            field_8538: number;
            field_8536: number;
            field_8535: number;
            field_8533: unknown;
            field_8532: unknown;
        };
        field_8540: { method_6484: unknown }[];
    }[];

    // 780 obf: g._gal
    method_6427: () => Texture2D;
}>(0);

// 780 obf: g.fra.m
const field_9201 = new Array<{ field_8531: number; field_8582: number }>(0);
// 780 obf: g.fra.o
const field_9202 = new Array<{ method_6483: () => number; method_6484: (arg0: null) => void }>(0);
// 780 obf: g.fra.s
let field_9203 = 0;
// 780 obf: g.fra.e
const field_9204 = new Array<unknown>(0);
// 780 obf: g.fra.g
const field_9205 = new Array<unknown>(0);
// 780 obf: g.fra.y
let field_9206 = false;
// 780 obf: g.fra.u
let field_9207 = false;

// 780 obf: g.fra.j
const method_6914 = (
    arg0: number,
    arg1: {
        // 780 obf: g._ict
        method_6483: () => number;

        // 780 obf: g._icw
        method_6484: (arg0: null) => void;
    }
) => {
    field_9202.push(arg1);
    for (let var1 = 0; var1 < field_9201.length; var1++) {
        if (field_9201[var1].field_8531 === arg0) {
            field_9201[var1].field_8582++;
            return;
        }
    }
    field_9201.push({
        field_8531: arg0,
        field_8582: 1
    });
};

// 780 obf: g.fra.l
const method_6915 = (arg0: number) => {
    for (let var1 = 0; var1 < field_9200.length; var1++) {
        if (field_9200[var1].method_6431(arg0)) {
            return field_9200[var1];
        }
    }
    return null;
};

// 780 obf: g.fra.n
const method_6916 = (
    arg0: {
        // 780 obf: g._wu
        rgba: ArrayBuffer;
        // 780 obf: g._ceo
        field_8532: number;
        // 780 obf: g.width
        width: number;
        // 780 obf: g.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.rgba);
    const var4 = arg0.field_8532;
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

// 780 obf: g.fra.B
const method_6917 = (
    arg0: {
        // 780 obf: g._wu
        rgba: unknown;
        // 780 obf: g.height
        height: number;
        // 780 obf: g.width
        width: number;
        // 780 obf: g._ceo
        field_8532: number;
    },
    arg1: number
): void => {
    method_6916(
        arg0 as {
            // 780 obf: g._wu
            rgba: ArrayBuffer;
            // 780 obf: g._ceo
            field_8532: number;
            // 780 obf: g.width
            width: number;
            // 780 obf: g.height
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

// 780 obf: g.fra.z
const method_6918 = (
    arg0: {
        // 780 obf: g._wu
        rgba: unknown;
        // 780 obf: g.height
        height: number;
        // 780 obf: g.width
        width: number;
        // 780 obf: g._ceo
        field_8532: number;
    },
    arg1: number
): void => {
    method_6916(
        arg0 as {
            // 780 obf: g._wu
            rgba: ArrayBuffer;
            // 780 obf: g._ceo
            field_8532: number;
            // 780 obf: g.width
            width: number;
            // 780 obf: g.height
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

// 780 obf: g.fra.p
const method_6919 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_9198.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        rgba: var3.getRGBA(),
        field_8533: var3.method_6328(),
        field_8532: field_9193
    };
    (method_6916 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_6916)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_6917(var4, 255);
        if (var5 === 2) {
            method_6917(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_6918(var4, var6);
    }
    return method_6920(var4, arg0);
};

// 780 obf: g.fra.i
const method_6920 = (
    arg0: {
        // 780 obf: g.width
        width: number;
        // 780 obf: g.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_9200.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 780 obf: g._gas
                  method_6431: (arg0: number) => unknown;

                  // 780 obf: g._gbp
                  method_6436: () => unknown;

                  // 780 obf: g._bfc
                  mainLogic: (arg0: number) => void;

                  // 780 obf: g._gax
                  method_6434: () => {
                      field_8581: number;
                      field_8531: number;
                      field_8539: {
                          field_8537: number;
                          field_8538: number;
                          field_8536: number;
                          field_8535: number;
                          field_8533: unknown;
                          field_8532: unknown;
                      };
                      field_8540: { method_6484: unknown }[];
                  }[];

                  // 780 obf: g._gal
                  method_6427: () => Texture2D;
              }) = field_9200[var3];
        var1 = var2!.method_6432(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_9199++;
        var2 = new SpriteAtlasManager({
            field_8362: field_9196,
            textureManager: field_9197,
            id: var4
        });
        (field_9200.push as ((arg0: typeof var2) => number) & typeof field_9200.push)(var2);
        var1 = var2.method_6432(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('2301 ' + arg0.width + '2301 ' + arg0.height + '2301 ');
        }
    }
    (
        var2!.method_6435 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { rgba: unknown; field_8532: number; field_8533: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 780 obf: g.fra.v
// 780 obf: g.fra
export class RGBAImage {
    // 780 obf: g.fra.h
    static #method_6921(arg0?: {
        // 780 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_9201.length; var1++) {
            const var2 = field_9201[var1].field_8531;
            let var3 = method_6915(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_6919> | null) = method_6919(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_9202.length; var4++) {
                    if (field_9202[var4].method_6483() === var2) {
                        (field_9202[var4].method_6484 as (arg0: typeof var3) => void)(var3);
                        field_9202.splice(var4, 1);
                        var4--;
                    }
                }
                field_9201.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 780 obf: g.fra._cdv
    static method_6485(): number {
        return field_9200.length;
    }

    // 780 obf: g.fra._cdx
    static method_6486(): boolean {
        return field_9206;
    }

    // 780 obf: g.fra._cdz
    static method_6487(arg0: boolean): void {
        field_9206 = arg0;
    }

    // 780 obf: g.fra._ceb
    static method_6488(): boolean {
        return field_9207;
    }

    // 780 obf: g.fra._cec
    static method_6489(arg0: boolean): void {
        field_9207 = arg0;
    }

    // 780 obf: g.fra._bg
    static init(arg0: {
        // 780 obf: g._bi
        field_8362: {
            method_6207: (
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
        // 780 obf: g._cee
        textureManager: typeof TextureManager;
        // 780 obf: g._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 780 obf: g._ceg
        field_8580: unknown;
    }): void {
        field_9196 = arg0.field_8362;
        field_9197 = arg0.textureManager;
        field_9198 = arg0.js5ResourceProvider;
        method_6913 = arg0.field_8580 as (arg0: unknown, arg1: number) => unknown;
    }

    // 780 obf: g.fra._ceh
    static method_6490(arg0: number): unknown {
        let var1 = method_6915(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_6919> | null) = method_6919(arg0);
        }
        const var2 = method_6913(var1, arg0);
        if (var1 === null) {
            method_6914(
                arg0,
                var2 as {
                    // 780 obf: g._ict
                    method_6483: () => number;

                    // 780 obf: g._icw
                    method_6484: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 780 obf: g.fra._cem
    static method_6491(arg0: {
        // 780 obf: g._ict
        method_6483: () => number;
    }): undefined {
        const var1 = arg0.method_6483();
        const var2 = field_9202.indexOf(arg0 as { method_6483: () => number; method_6484: (arg0: null) => void });
        field_9202.splice(var2, 1);
        for (let var3 = 0; var3 < field_9201.length; var3++) {
            if (field_9201[var3].field_8531 === var1) {
                if (--field_9201[var3].field_8582 === 0) {
                    field_9201.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 780 obf: g.fra._ceq
    static method_6492(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            rgba: arg0,
            field_8533: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_8532: arg3
        };
        const var2 = -++field_9203;
        const var3 = method_6920(var1, var2);
        return method_6913(var3, var2);
    }

    // 780 obf: g.fra._cet
    static getTextureAtlas(arg0: number): {
        method_6431: (arg0: number) => boolean;
        method_6436: () => unknown;
        mainLogic: (arg0: number) => void;
        method_6434: () => unknown[];
        method_6427: () => Texture2D;
    } {
        return field_9200[arg0];
    }

    // 780 obf: g.fra._cev
    static method_6493(arg0: number): unknown {
        return field_9200[arg0].method_6436();
    }

    // 780 obf: g.fra._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_9200.length; var2++) {
            field_9200[var2].mainLogic(var1);
        }
        if (var1 - field_9195 > field_9194) {
            field_9195 = var1;
            RGBAImage.#method_6922();
        }
    }

    // 780 obf: g.fra._bfd
    static mainDraw(): void {
        RGBAImage.#method_6921(field_9198);
    }

    // 780 obf: g.fra._cex
    static method_6494(): void {
        field_9195 = Date.now();
        RGBAImage.#method_6922();
    }

    // 780 obf: g.fra._cey
    static method_6495(arg0: unknown): void {
        field_9204.push(arg0);
    }

    // 780 obf: g.fra._cez
    static method_6496(arg0: unknown): void {
        field_9205.push(arg0);
    }

    // 780 obf: g.fra.b
    static readonly #method_6922 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_9205.length; var2++) {
            if ((field_9205[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_9204.length; var3++) {
            (field_9204[var3] as () => void)();
        }
        const var4 = field_9200;
        const var5 = new Array<{ rgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_8531: number;
            field_8581: number;
            field_8539: {
                field_8537: number;
                field_8538: number;
                field_8536: number;
                field_8535: number;
                field_8533: unknown;
                field_8532: unknown;
            };
            field_8540: { method_6484: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_6434();
            const var9 = var4[var7].method_6427();
            const var10 = field_9196.method_6207(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_9196.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_6427());
            field_9196.bindOnscreenFramebuffer(null);
            field_9196.gl.bindFramebuffer(field_9196.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_9196.gl.framebufferTexture2D(
                field_9196.gl.FRAMEBUFFER,
                field_9196.gl.COLOR_ATTACHMENT0,
                field_9196.gl.TEXTURE_2D,
                var4[var7].method_6427().getTextureId(),
                0
            );
            field_9196.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_9196.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_9196.gl.RGBA, field_9196.gl.UNSIGNED_BYTE, var11);
            field_9196.gl.bindFramebuffer(field_9196.gl.FRAMEBUFFER, null);
            var5.push({
                rgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_8581 = var7;
                var6.push(
                    var8[var12] as {
                        field_8531: number;
                        field_8581: number;
                        field_8539: {
                            field_8537: number;
                            field_8538: number;
                            field_8536: number;
                            field_8535: number;
                            field_8533: unknown;
                            field_8532: unknown;
                        };
                        field_8540: { method_6484: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 780 obf: g._gay
                    field_8539: { field_8537: number; field_8538: number };
                },
                arg1: {
                    // 780 obf: g._gay
                    field_8539: { field_8537: number; field_8538: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_8539.field_8537, arg1.field_8539.field_8538) -
                    Math.max(arg0.field_8539.field_8537, arg0.field_8539.field_8538)
                );
            }
        );
        field_9200 = new Array<{
            // 780 obf: g._gas
            method_6431: (arg0: number) => boolean;

            // 780 obf: g._gbp
            method_6436: () => unknown;

            // 780 obf: g._bfc
            mainLogic: (arg0: number) => void;

            // 780 obf: g._gax
            method_6434: () => {
                field_8581: number;
                field_8531: number;
                field_8539: {
                    field_8537: number;
                    field_8538: number;
                    field_8536: number;
                    field_8535: number;
                    field_8533: unknown;
                    field_8532: unknown;
                };
                field_8540: { method_6484: unknown }[];
            }[];

            // 780 obf: g._gal
            method_6427: () => Texture2D;
        }>(0);
        field_9199 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_8531;
            const var15 = var6[var13].field_8581;
            const var16 = var6[var13].field_8539;
            const var17 = var5[var15].rgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_8537 * var16.field_8538 * 4);
            let var20 = 0;
            for (let var21 = var16.field_8536 + var16.field_8538 - 1; var21 >= var16.field_8536; var21--) {
                for (let var22 = var16.field_8535; var22 < var16.field_8535 + var16.field_8537; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_8537,
                height: var16.field_8538,
                rgba: var19.buffer,
                field_8533: var16.field_8533,
                field_8532: var16.field_8532
            };
            const var25 = method_6920(var24, var14);
            if (var6[var13].field_8540 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_8540.length; var26++) {
                    var6[var13].field_8540[var26].method_6484(var25, true);
                }
            }
        }
    };
}
