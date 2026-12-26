import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 855 obf: f.ekj.a
const field_8186 = 1;
// 855 obf: f.ekj.r
const field_8187 = 3e5;
// 855 obf: f.ekj.A
let field_8188 = Date.now();
// 855 obf: f.ekj.t
let field_8189: {
    // 855 obf: f._dkz
    method_5524: (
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

    // 855 obf: f._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 855 obf: f.gl
    gl: WebGLRenderingContext;

    // 855 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 855 obf: f.ekj.d
let field_8190: typeof TextureManager;
// 855 obf: f.ekj.q
let field_8191: {
    // 855 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 855 obf: f.ekj.c
let method_6312: (arg0: unknown, arg1: number) => unknown;
// 855 obf: f.ekj.x
let field_8192 = 0;
// 855 obf: f.ekj.k
let field_8193 = new Array<{
    // 855 obf: f._gas
    method_5739: (arg0: number) => boolean;

    // 855 obf: f._gbp
    method_5744: () => unknown;

    // 855 obf: f._bfc
    mainLogic: (arg0: number) => void;

    // 855 obf: f._gax
    method_5742: () => {
        field_7578: number;
        field_7526: number;
        field_7534: {
            field_7532: number;
            field_7533: number;
            field_7531: number;
            field_7530: number;
            field_7528: unknown;
            field_7527: unknown;
        };
        field_7535: { method_5791: unknown }[];
    }[];

    // 855 obf: f._gal
    method_5735: () => Texture2D;
}>(0);

// 855 obf: f.ekj.m
const field_8194 = new Array<{ field_7526: number; field_7579: number }>(0);
// 855 obf: f.ekj.o
const field_8195 = new Array<{ method_5790: () => number; method_5791: (arg0: null) => void }>(0);
// 855 obf: f.ekj.s
let field_8196 = 0;
// 855 obf: f.ekj.e
const field_8197 = new Array<unknown>(0);
// 855 obf: f.ekj.g
const field_8198 = new Array<unknown>(0);
// 855 obf: f.ekj.y
let field_8199 = false;
// 855 obf: f.ekj.u
let field_8200 = false;

// 855 obf: f.ekj.j
const method_6313 = (
    arg0: number,
    arg1: {
        // 855 obf: f._ict
        method_5790: () => number;

        // 855 obf: f._icw
        method_5791: (arg0: null) => void;
    }
) => {
    field_8195.push(arg1);
    for (let var1 = 0; var1 < field_8194.length; var1++) {
        if (field_8194[var1].field_7526 === arg0) {
            field_8194[var1].field_7579++;
            return;
        }
    }
    field_8194.push({
        field_7526: arg0,
        field_7579: 1
    });
};

// 855 obf: f.ekj.l
const method_6314 = (arg0: number) => {
    for (let var1 = 0; var1 < field_8193.length; var1++) {
        if (field_8193[var1].method_5739(arg0)) {
            return field_8193[var1];
        }
    }
    return null;
};

// 855 obf: f.ekj.n
const method_6315 = (
    arg0: {
        // 855 obf: f._bpn
        materialRgba: ArrayBuffer;
        // 855 obf: f._ceo
        field_7527: number;
        // 855 obf: f.width
        width: number;
        // 855 obf: f.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_7527;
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

// 855 obf: f.ekj.B
const method_6316 = (
    arg0: {
        // 855 obf: f._bpn
        materialRgba: unknown;
        // 855 obf: f.height
        height: number;
        // 855 obf: f.width
        width: number;
        // 855 obf: f._ceo
        field_7527: number;
    },
    arg1: number
): void => {
    method_6315(
        arg0 as {
            // 855 obf: f._bpn
            materialRgba: ArrayBuffer;
            // 855 obf: f._ceo
            field_7527: number;
            // 855 obf: f.width
            width: number;
            // 855 obf: f.height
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

// 855 obf: f.ekj.z
const method_6317 = (
    arg0: {
        // 855 obf: f._bpn
        materialRgba: unknown;
        // 855 obf: f.height
        height: number;
        // 855 obf: f.width
        width: number;
        // 855 obf: f._ceo
        field_7527: number;
    },
    arg1: number
): void => {
    method_6315(
        arg0 as {
            // 855 obf: f._bpn
            materialRgba: ArrayBuffer;
            // 855 obf: f._ceo
            field_7527: number;
            // 855 obf: f.width
            width: number;
            // 855 obf: f.height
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

// 855 obf: f.ekj.p
const method_6318 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_8191.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_7528: var3.method_5534(),
        field_7527: field_8186
    };
    (method_6315 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_6315)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_6316(var4, 255);
        if (var5 === 2) {
            method_6316(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_6317(var4, var6);
    }
    return method_6319(var4, arg0);
};

// 855 obf: f.ekj.i
const method_6319 = (
    arg0: {
        // 855 obf: f.width
        width: number;
        // 855 obf: f.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_8193.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 855 obf: f._gas
                  method_5739: (arg0: number) => unknown;

                  // 855 obf: f._gbp
                  method_5744: () => unknown;

                  // 855 obf: f._bfc
                  mainLogic: (arg0: number) => void;

                  // 855 obf: f._gax
                  method_5742: () => {
                      field_7578: number;
                      field_7526: number;
                      field_7534: {
                          field_7532: number;
                          field_7533: number;
                          field_7531: number;
                          field_7530: number;
                          field_7528: unknown;
                          field_7527: unknown;
                      };
                      field_7535: { method_5791: unknown }[];
                  }[];

                  // 855 obf: f._gal
                  method_5735: () => Texture2D;
              }) = field_8193[var3];
        var1 = var2!.method_5740(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_8192++;
        var2 = new SpriteAtlasManager({
            field_7374: field_8189,
            textureManager: field_8190,
            id: var4
        });
        (field_8193.push as ((arg0: typeof var2) => number) & typeof field_8193.push)(var2);
        var1 = var2.method_5740(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('1577 ' + arg0.width + '1577 ' + arg0.height + '1577 ');
        }
    }
    (
        var2!.method_5743 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_7527: number; field_7528: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 855 obf: f.ekj.v
// 855 obf: f.ekj
export class RGBAImage {
    // 855 obf: f.ekj.h
    static #method_6320(arg0?: {
        // 855 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_8194.length; var1++) {
            const var2 = field_8194[var1].field_7526;
            let var3 = method_6314(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_6318> | null) = method_6318(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_8195.length; var4++) {
                    if (field_8195[var4].method_5790() === var2) {
                        (field_8195[var4].method_5791 as (arg0: typeof var3) => void)(var3);
                        field_8195.splice(var4, 1);
                        var4--;
                    }
                }
                field_8194.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 855 obf: f.ekj._cdv
    static method_5792(): number {
        return field_8193.length;
    }

    // 855 obf: f.ekj._cdx
    static method_5793(): boolean {
        return field_8199;
    }

    // 855 obf: f.ekj._cdz
    static method_5794(arg0: boolean): void {
        field_8199 = arg0;
    }

    // 855 obf: f.ekj._ceb
    static method_5795(): boolean {
        return field_8200;
    }

    // 855 obf: f.ekj._cec
    static method_5796(arg0: boolean): void {
        field_8200 = arg0;
    }

    // 855 obf: f.ekj._bg
    static init(arg0: {
        // 855 obf: f._bi
        field_7374: {
            method_5524: (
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
        // 855 obf: f._cee
        textureManager: typeof TextureManager;
        // 855 obf: f._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 855 obf: f._ceg
        field_7577: unknown;
    }): void {
        field_8189 = arg0.field_7374;
        field_8190 = arg0.textureManager;
        field_8191 = arg0.js5ResourceProvider;
        method_6312 = arg0.field_7577 as (arg0: unknown, arg1: number) => unknown;
    }

    // 855 obf: f.ekj._ceh
    static method_5797(arg0: number): unknown {
        let var1 = method_6314(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_6318> | null) = method_6318(arg0);
        }
        const var2 = method_6312(var1, arg0);
        if (var1 === null) {
            method_6313(
                arg0,
                var2 as {
                    // 855 obf: f._ict
                    method_5790: () => number;

                    // 855 obf: f._icw
                    method_5791: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 855 obf: f.ekj._cem
    static method_5798(arg0: {
        // 855 obf: f._ict
        method_5790: () => number;
    }): undefined {
        const var1 = arg0.method_5790();
        const var2 = field_8195.indexOf(arg0 as { method_5790: () => number; method_5791: (arg0: null) => void });
        field_8195.splice(var2, 1);
        for (let var3 = 0; var3 < field_8194.length; var3++) {
            if (field_8194[var3].field_7526 === var1) {
                if (--field_8194[var3].field_7579 === 0) {
                    field_8194.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 855 obf: f.ekj._ceq
    static method_5799(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_7528: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_7527: arg3
        };
        const var2 = -++field_8196;
        const var3 = method_6319(var1, var2);
        return method_6312(var3, var2);
    }

    // 855 obf: f.ekj._cet
    static getTextureAtlas(arg0: number): {
        method_5739: (arg0: number) => boolean;
        method_5744: () => unknown;
        mainLogic: (arg0: number) => void;
        method_5742: () => unknown[];
        method_5735: () => Texture2D;
    } {
        return field_8193[arg0];
    }

    // 855 obf: f.ekj._cev
    static method_5800(arg0: number): unknown {
        return field_8193[arg0].method_5744();
    }

    // 855 obf: f.ekj._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_8193.length; var2++) {
            field_8193[var2].mainLogic(var1);
        }
        if (var1 - field_8188 > field_8187) {
            field_8188 = var1;
            RGBAImage.#method_6321();
        }
    }

    // 855 obf: f.ekj._bfd
    static mainDraw(): void {
        RGBAImage.#method_6320(field_8191);
    }

    // 855 obf: f.ekj._cex
    static method_5801(): void {
        field_8188 = Date.now();
        RGBAImage.#method_6321();
    }

    // 855 obf: f.ekj._cey
    static method_5802(arg0: unknown): void {
        field_8197.push(arg0);
    }

    // 855 obf: f.ekj._cez
    static method_5803(arg0: unknown): void {
        field_8198.push(arg0);
    }

    // 855 obf: f.ekj.b
    static readonly #method_6321 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_8198.length; var2++) {
            if ((field_8198[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_8197.length; var3++) {
            (field_8197[var3] as () => void)();
        }
        const var4 = field_8193;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_7526: number;
            field_7578: number;
            field_7534: {
                field_7532: number;
                field_7533: number;
                field_7531: number;
                field_7530: number;
                field_7528: unknown;
                field_7527: unknown;
            };
            field_7535: { method_5791: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_5742();
            const var9 = var4[var7].method_5735();
            const var10 = field_8189.method_5524(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_8189.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_5735());
            field_8189.bindOnscreenFramebuffer(null);
            field_8189.gl.bindFramebuffer(field_8189.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_8189.gl.framebufferTexture2D(
                field_8189.gl.FRAMEBUFFER,
                field_8189.gl.COLOR_ATTACHMENT0,
                field_8189.gl.TEXTURE_2D,
                var4[var7].method_5735().getTextureId(),
                0
            );
            field_8189.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_8189.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_8189.gl.RGBA, field_8189.gl.UNSIGNED_BYTE, var11);
            field_8189.gl.bindFramebuffer(field_8189.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_7578 = var7;
                var6.push(
                    var8[var12] as {
                        field_7526: number;
                        field_7578: number;
                        field_7534: {
                            field_7532: number;
                            field_7533: number;
                            field_7531: number;
                            field_7530: number;
                            field_7528: unknown;
                            field_7527: unknown;
                        };
                        field_7535: { method_5791: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 855 obf: f._gay
                    field_7534: { field_7532: number; field_7533: number };
                },
                arg1: {
                    // 855 obf: f._gay
                    field_7534: { field_7532: number; field_7533: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_7534.field_7532, arg1.field_7534.field_7533) -
                    Math.max(arg0.field_7534.field_7532, arg0.field_7534.field_7533)
                );
            }
        );
        field_8193 = new Array<{
            // 855 obf: f._gas
            method_5739: (arg0: number) => boolean;

            // 855 obf: f._gbp
            method_5744: () => unknown;

            // 855 obf: f._bfc
            mainLogic: (arg0: number) => void;

            // 855 obf: f._gax
            method_5742: () => {
                field_7578: number;
                field_7526: number;
                field_7534: {
                    field_7532: number;
                    field_7533: number;
                    field_7531: number;
                    field_7530: number;
                    field_7528: unknown;
                    field_7527: unknown;
                };
                field_7535: { method_5791: unknown }[];
            }[];

            // 855 obf: f._gal
            method_5735: () => Texture2D;
        }>(0);
        field_8192 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_7526;
            const var15 = var6[var13].field_7578;
            const var16 = var6[var13].field_7534;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_7532 * var16.field_7533 * 4);
            let var20 = 0;
            for (let var21 = var16.field_7531 + var16.field_7533 - 1; var21 >= var16.field_7531; var21--) {
                for (let var22 = var16.field_7530; var22 < var16.field_7530 + var16.field_7532; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_7532,
                height: var16.field_7533,
                materialRgba: var19.buffer,
                field_7528: var16.field_7528,
                field_7527: var16.field_7527
            };
            const var25 = method_6319(var24, var14);
            if (var6[var13].field_7535 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_7535.length; var26++) {
                    var6[var13].field_7535[var26].method_5791(var25, true);
                }
            }
        }
    };
}
