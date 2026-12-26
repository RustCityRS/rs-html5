import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 854 obf: f.ekj.a
const field_8194 = 1;
// 854 obf: f.ekj.r
const field_8195 = 3e5;
// 854 obf: f.ekj.A
let field_8196 = Date.now();
// 854 obf: f.ekj.t
let field_8197: {
    // 854 obf: f._dkz
    method_5515: (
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

    // 854 obf: f._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 854 obf: f.gl
    gl: WebGLRenderingContext;

    // 854 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 854 obf: f.ekj.d
let field_8198: typeof TextureManager;
// 854 obf: f.ekj.q
let field_8199: {
    // 854 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 854 obf: f.ekj.c
let method_6307: (arg0: unknown, arg1: number) => unknown;
// 854 obf: f.ekj.x
let field_8200 = 0;
// 854 obf: f.ekj.k
let field_8201 = new Array<{
    // 854 obf: f._gas
    method_5732: (arg0: number) => boolean;

    // 854 obf: f._gbp
    method_5737: () => unknown;

    // 854 obf: f._bfc
    mainLogic: (arg0: number) => void;

    // 854 obf: f._gax
    method_5735: () => {
        field_7586: number;
        field_7533: number;
        field_7541: {
            field_7539: number;
            field_7540: number;
            field_7538: number;
            field_7537: number;
            field_7535: unknown;
            field_7534: unknown;
        };
        field_7542: { method_5784: unknown }[];
    }[];

    // 854 obf: f._gal
    method_5728: () => Texture2D;
}>(0);

// 854 obf: f.ekj.m
const field_8202 = new Array<{ field_7533: number; field_7587: number }>(0);
// 854 obf: f.ekj.o
const field_8203 = new Array<{ method_5783: () => number; method_5784: (arg0: null) => void }>(0);
// 854 obf: f.ekj.s
let field_8204 = 0;
// 854 obf: f.ekj.e
const field_8205 = new Array<unknown>(0);
// 854 obf: f.ekj.g
const field_8206 = new Array<unknown>(0);
// 854 obf: f.ekj.y
let field_8207 = false;
// 854 obf: f.ekj.u
let field_8208 = false;

// 854 obf: f.ekj.j
const method_6308 = (
    arg0: number,
    arg1: {
        // 854 obf: f._ict
        method_5783: () => number;

        // 854 obf: f._icw
        method_5784: (arg0: null) => void;
    }
) => {
    field_8203.push(arg1);
    for (let var1 = 0; var1 < field_8202.length; var1++) {
        if (field_8202[var1].field_7533 === arg0) {
            field_8202[var1].field_7587++;
            return;
        }
    }
    field_8202.push({
        field_7533: arg0,
        field_7587: 1
    });
};

// 854 obf: f.ekj.l
const method_6309 = (arg0: number) => {
    for (let var1 = 0; var1 < field_8201.length; var1++) {
        if (field_8201[var1].method_5732(arg0)) {
            return field_8201[var1];
        }
    }
    return null;
};

// 854 obf: f.ekj.n
const method_6310 = (
    arg0: {
        // 854 obf: f._bpt
        materialRgba: ArrayBuffer;
        // 854 obf: f._ceo
        field_7534: number;
        // 854 obf: f.width
        width: number;
        // 854 obf: f.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_7534;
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

// 854 obf: f.ekj.B
const method_6311 = (
    arg0: {
        // 854 obf: f._bpt
        materialRgba: unknown;
        // 854 obf: f.height
        height: number;
        // 854 obf: f.width
        width: number;
        // 854 obf: f._ceo
        field_7534: number;
    },
    arg1: number
): void => {
    method_6310(
        arg0 as {
            // 854 obf: f._bpt
            materialRgba: ArrayBuffer;
            // 854 obf: f._ceo
            field_7534: number;
            // 854 obf: f.width
            width: number;
            // 854 obf: f.height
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

// 854 obf: f.ekj.z
const method_6312 = (
    arg0: {
        // 854 obf: f._bpt
        materialRgba: unknown;
        // 854 obf: f.height
        height: number;
        // 854 obf: f.width
        width: number;
        // 854 obf: f._ceo
        field_7534: number;
    },
    arg1: number
): void => {
    method_6310(
        arg0 as {
            // 854 obf: f._bpt
            materialRgba: ArrayBuffer;
            // 854 obf: f._ceo
            field_7534: number;
            // 854 obf: f.width
            width: number;
            // 854 obf: f.height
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

// 854 obf: f.ekj.p
const method_6313 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_8199.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_7535: var3.method_5525(),
        field_7534: field_8194
    };
    (method_6310 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_6310)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_6311(var4, 255);
        if (var5 === 2) {
            method_6311(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_6312(var4, var6);
    }
    return method_6314(var4, arg0);
};

// 854 obf: f.ekj.i
const method_6314 = (
    arg0: {
        // 854 obf: f.width
        width: number;
        // 854 obf: f.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_8201.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 854 obf: f._gas
                  method_5732: (arg0: number) => unknown;

                  // 854 obf: f._gbp
                  method_5737: () => unknown;

                  // 854 obf: f._bfc
                  mainLogic: (arg0: number) => void;

                  // 854 obf: f._gax
                  method_5735: () => {
                      field_7586: number;
                      field_7533: number;
                      field_7541: {
                          field_7539: number;
                          field_7540: number;
                          field_7538: number;
                          field_7537: number;
                          field_7535: unknown;
                          field_7534: unknown;
                      };
                      field_7542: { method_5784: unknown }[];
                  }[];

                  // 854 obf: f._gal
                  method_5728: () => Texture2D;
              }) = field_8201[var3];
        var1 = var2!.method_5733(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_8200++;
        var2 = new SpriteAtlasManager({
            field_7384: field_8197,
            textureManager: field_8198,
            id: var4
        });
        (field_8201.push as ((arg0: typeof var2) => number) & typeof field_8201.push)(var2);
        var1 = var2.method_5733(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('1577 ' + arg0.width + '1577 ' + arg0.height + '1577 ');
        }
    }
    (
        var2!.method_5736 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_7534: number; field_7535: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 854 obf: f.ekj.v
// 854 obf: f.ekj
export class RGBAImage {
    // 854 obf: f.ekj.h
    static #method_6315(arg0?: {
        // 854 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_8202.length; var1++) {
            const var2 = field_8202[var1].field_7533;
            let var3 = method_6309(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_6313> | null) = method_6313(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_8203.length; var4++) {
                    if (field_8203[var4].method_5783() === var2) {
                        (field_8203[var4].method_5784 as (arg0: typeof var3) => void)(var3);
                        field_8203.splice(var4, 1);
                        var4--;
                    }
                }
                field_8202.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 854 obf: f.ekj._cdv
    static method_5785(): number {
        return field_8201.length;
    }

    // 854 obf: f.ekj._cdx
    static method_5786(): boolean {
        return field_8207;
    }

    // 854 obf: f.ekj._cdz
    static method_5787(arg0: boolean): void {
        field_8207 = arg0;
    }

    // 854 obf: f.ekj._ceb
    static method_5788(): boolean {
        return field_8208;
    }

    // 854 obf: f.ekj._cec
    static method_5789(arg0: boolean): void {
        field_8208 = arg0;
    }

    // 854 obf: f.ekj._bg
    static init(arg0: {
        // 854 obf: f._bi
        field_7384: {
            method_5515: (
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
        // 854 obf: f._cee
        textureManager: typeof TextureManager;
        // 854 obf: f._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 854 obf: f._ceg
        field_7585: unknown;
    }): void {
        field_8197 = arg0.field_7384;
        field_8198 = arg0.textureManager;
        field_8199 = arg0.js5ResourceProvider;
        method_6307 = arg0.field_7585 as (arg0: unknown, arg1: number) => unknown;
    }

    // 854 obf: f.ekj._ceh
    static method_5790(arg0: number): unknown {
        let var1 = method_6309(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_6313> | null) = method_6313(arg0);
        }
        const var2 = method_6307(var1, arg0);
        if (var1 === null) {
            method_6308(
                arg0,
                var2 as {
                    // 854 obf: f._ict
                    method_5783: () => number;

                    // 854 obf: f._icw
                    method_5784: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 854 obf: f.ekj._cem
    static method_5791(arg0: {
        // 854 obf: f._ict
        method_5783: () => number;
    }): undefined {
        const var1 = arg0.method_5783();
        const var2 = field_8203.indexOf(arg0 as { method_5783: () => number; method_5784: (arg0: null) => void });
        field_8203.splice(var2, 1);
        for (let var3 = 0; var3 < field_8202.length; var3++) {
            if (field_8202[var3].field_7533 === var1) {
                if (--field_8202[var3].field_7587 === 0) {
                    field_8202.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 854 obf: f.ekj._ceq
    static method_5792(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_7535: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_7534: arg3
        };
        const var2 = -++field_8204;
        const var3 = method_6314(var1, var2);
        return method_6307(var3, var2);
    }

    // 854 obf: f.ekj._cet
    static getTextureAtlas(arg0: number): {
        method_5732: (arg0: number) => boolean;
        method_5737: () => unknown;
        mainLogic: (arg0: number) => void;
        method_5735: () => unknown[];
        method_5728: () => Texture2D;
    } {
        return field_8201[arg0];
    }

    // 854 obf: f.ekj._cev
    static method_5793(arg0: number): unknown {
        return field_8201[arg0].method_5737();
    }

    // 854 obf: f.ekj._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_8201.length; var2++) {
            field_8201[var2].mainLogic(var1);
        }
        if (var1 - field_8196 > field_8195) {
            field_8196 = var1;
            RGBAImage.#method_6316();
        }
    }

    // 854 obf: f.ekj._bfd
    static mainDraw(): void {
        RGBAImage.#method_6315(field_8199);
    }

    // 854 obf: f.ekj._cex
    static method_5794(): void {
        field_8196 = Date.now();
        RGBAImage.#method_6316();
    }

    // 854 obf: f.ekj._cey
    static method_5795(arg0: unknown): void {
        field_8205.push(arg0);
    }

    // 854 obf: f.ekj._cez
    static method_5796(arg0: unknown): void {
        field_8206.push(arg0);
    }

    // 854 obf: f.ekj.b
    static readonly #method_6316 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_8206.length; var2++) {
            if ((field_8206[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_8205.length; var3++) {
            (field_8205[var3] as () => void)();
        }
        const var4 = field_8201;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_7533: number;
            field_7586: number;
            field_7541: {
                field_7539: number;
                field_7540: number;
                field_7538: number;
                field_7537: number;
                field_7535: unknown;
                field_7534: unknown;
            };
            field_7542: { method_5784: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_5735();
            const var9 = var4[var7].method_5728();
            const var10 = field_8197.method_5515(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_8197.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_5728());
            field_8197.bindOnscreenFramebuffer(null);
            field_8197.gl.bindFramebuffer(field_8197.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_8197.gl.framebufferTexture2D(
                field_8197.gl.FRAMEBUFFER,
                field_8197.gl.COLOR_ATTACHMENT0,
                field_8197.gl.TEXTURE_2D,
                var4[var7].method_5728().getTextureId(),
                0
            );
            field_8197.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_8197.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_8197.gl.RGBA, field_8197.gl.UNSIGNED_BYTE, var11);
            field_8197.gl.bindFramebuffer(field_8197.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_7586 = var7;
                var6.push(
                    var8[var12] as {
                        field_7533: number;
                        field_7586: number;
                        field_7541: {
                            field_7539: number;
                            field_7540: number;
                            field_7538: number;
                            field_7537: number;
                            field_7535: unknown;
                            field_7534: unknown;
                        };
                        field_7542: { method_5784: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 854 obf: f._gay
                    field_7541: { field_7539: number; field_7540: number };
                },
                arg1: {
                    // 854 obf: f._gay
                    field_7541: { field_7539: number; field_7540: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_7541.field_7539, arg1.field_7541.field_7540) -
                    Math.max(arg0.field_7541.field_7539, arg0.field_7541.field_7540)
                );
            }
        );
        field_8201 = new Array<{
            // 854 obf: f._gas
            method_5732: (arg0: number) => boolean;

            // 854 obf: f._gbp
            method_5737: () => unknown;

            // 854 obf: f._bfc
            mainLogic: (arg0: number) => void;

            // 854 obf: f._gax
            method_5735: () => {
                field_7586: number;
                field_7533: number;
                field_7541: {
                    field_7539: number;
                    field_7540: number;
                    field_7538: number;
                    field_7537: number;
                    field_7535: unknown;
                    field_7534: unknown;
                };
                field_7542: { method_5784: unknown }[];
            }[];

            // 854 obf: f._gal
            method_5728: () => Texture2D;
        }>(0);
        field_8200 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_7533;
            const var15 = var6[var13].field_7586;
            const var16 = var6[var13].field_7541;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_7539 * var16.field_7540 * 4);
            let var20 = 0;
            for (let var21 = var16.field_7538 + var16.field_7540 - 1; var21 >= var16.field_7538; var21--) {
                for (let var22 = var16.field_7537; var22 < var16.field_7537 + var16.field_7539; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_7539,
                height: var16.field_7540,
                materialRgba: var19.buffer,
                field_7535: var16.field_7535,
                field_7534: var16.field_7534
            };
            const var25 = method_6314(var24, var14);
            if (var6[var13].field_7542 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_7542.length; var26++) {
                    var6[var13].field_7542[var26].method_5784(var25, true);
                }
            }
        }
    };
}
