import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 831 obf: f.fra.a
const field_9605 = 1;
// 831 obf: f.fra.r
const field_9606 = 3e5;
// 831 obf: f.fra.A
let field_9607 = Date.now();
// 831 obf: f.fra.t
let field_9608: {
    // 831 obf: f._dkz
    method_6450: (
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

    // 831 obf: f._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 831 obf: f.gl
    gl: WebGLRenderingContext;

    // 831 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 831 obf: f.fra.d
let field_9609: typeof TextureManager;
// 831 obf: f.fra.q
let field_9610: {
    // 831 obf: f.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 831 obf: f.fra.c
let method_7155: (arg0: unknown, arg1: number) => unknown;
// 831 obf: f.fra.x
let field_9611 = 0;
// 831 obf: f.fra.k
let field_9612 = new Array<{
    // 831 obf: f._gas
    method_6674: (arg0: number) => boolean;

    // 831 obf: f._gbp
    method_6678: () => unknown;

    // 831 obf: f._bfc
    mainLogic: (arg0: number) => void;

    // 831 obf: f._internal_gax
    _internal_gax: () => {
        field_8987: number;
        field_8937: number;
        field_8945: {
            field_8943: number;
            field_8944: number;
            field_8942: number;
            field_8941: number;
            field_8939: unknown;
            field_8938: unknown;
        };
        field_8946: { method_6726: unknown }[];
    }[];

    // 831 obf: f._gal
    method_6670: () => Texture2D;
}>(0);

// 831 obf: f.fra.m
const field_9613 = new Array<{ field_8937: number; field_8988: number }>(0);
// 831 obf: f.fra.o
const field_9614 = new Array<{ method_6725: () => number; method_6726: (arg0: null) => void }>(0);
// 831 obf: f.fra.s
let field_9615 = 0;
// 831 obf: f.fra.e
const field_9616 = new Array<unknown>(0);
// 831 obf: f.fra.g
const field_9617 = new Array<unknown>(0);
// 831 obf: f.fra.y
let field_9618 = false;
// 831 obf: f.fra.u
let field_9619 = false;

// 831 obf: f.fra.j
const method_7156 = (
    arg0: number,
    arg1: {
        // 831 obf: f._ict
        method_6725: () => number;

        // 831 obf: f._icw
        method_6726: (arg0: null) => void;
    }
) => {
    field_9614.push(arg1);
    for (let var1 = 0; var1 < field_9613.length; var1++) {
        if (field_9613[var1].field_8937 === arg0) {
            field_9613[var1].field_8988++;
            return;
        }
    }
    field_9613.push({
        field_8937: arg0,
        field_8988: 1
    });
};

// 831 obf: f.fra.l
const method_7157 = (arg0: number) => {
    for (let var1 = 0; var1 < field_9612.length; var1++) {
        if (field_9612[var1].method_6674(arg0)) {
            return field_9612[var1];
        }
    }
    return null;
};

// 831 obf: f.fra.n
const method_7158 = (
    arg0: {
        // 831 obf: f._wu
        rgba: ArrayBuffer;
        // 831 obf: f._ceo
        field_8938: number;
        // 831 obf: f.width
        width: number;
        // 831 obf: f.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.rgba);
    const var4 = arg0.field_8938;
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

// 831 obf: f.fra.B
const method_7159 = (
    arg0: {
        // 831 obf: f._wu
        rgba: unknown;
        // 831 obf: f.height
        height: number;
        // 831 obf: f.width
        width: number;
        // 831 obf: f._ceo
        field_8938: number;
    },
    arg1: number
): void => {
    method_7158(
        arg0 as {
            // 831 obf: f._wu
            rgba: ArrayBuffer;
            // 831 obf: f._ceo
            field_8938: number;
            // 831 obf: f.width
            width: number;
            // 831 obf: f.height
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

// 831 obf: f.fra.z
const method_7160 = (
    arg0: {
        // 831 obf: f._wu
        rgba: unknown;
        // 831 obf: f.height
        height: number;
        // 831 obf: f.width
        width: number;
        // 831 obf: f._ceo
        field_8938: number;
    },
    arg1: number
): void => {
    method_7158(
        arg0 as {
            // 831 obf: f._wu
            rgba: ArrayBuffer;
            // 831 obf: f._ceo
            field_8938: number;
            // 831 obf: f.width
            width: number;
            // 831 obf: f.height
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

// 831 obf: f.fra.p
const method_7161 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_9610.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        rgba: var3.getRGBA(),
        field_8939: var3.method_6571(),
        field_8938: field_9605
    };
    (method_7158 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_7158)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_7159(var4, 255);
        if (var5 === 2) {
            method_7159(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_7160(var4, var6);
    }
    return method_7162(var4, arg0);
};

// 831 obf: f.fra.i
const method_7162 = (
    arg0: {
        // 831 obf: f.width
        width: number;
        // 831 obf: f.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_9612.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 831 obf: f._gas
                  method_6674: (arg0: number) => unknown;

                  // 831 obf: f._gbp
                  method_6678: () => unknown;

                  // 831 obf: f._bfc
                  mainLogic: (arg0: number) => void;

                  // 831 obf: f._internal_gax
                  _internal_gax: () => {
                      field_8987: number;
                      field_8937: number;
                      field_8945: {
                          field_8943: number;
                          field_8944: number;
                          field_8942: number;
                          field_8941: number;
                          field_8939: unknown;
                          field_8938: unknown;
                      };
                      field_8946: { method_6726: unknown }[];
                  }[];

                  // 831 obf: f._gal
                  method_6670: () => Texture2D;
              }) = field_9612[var3];
        var1 = var2!.method_6675(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_9611++;
        var2 = new SpriteAtlasManager({
            field_8768: field_9608,
            textureManager: field_9609,
            id: var4
        });
        (field_9612.push as ((arg0: typeof var2) => number) & typeof field_9612.push)(var2);
        var1 = var2.method_6675(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('2301 ' + arg0.width + '2301 ' + arg0.height + '2301 ');
        }
    }
    (
        var2!.method_6677 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { rgba: unknown; field_8938: number; field_8939: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 831 obf: f.fra.v
// 831 obf: f.fra
export class RGBAImage {
    // 831 obf: f.fra.h
    static #method_7163(arg0?: {
        // 831 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_9613.length; var1++) {
            const var2 = field_9613[var1].field_8937;
            let var3 = method_7157(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_7161> | null) = method_7161(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_9614.length; var4++) {
                    if (field_9614[var4].method_6725() === var2) {
                        (field_9614[var4].method_6726 as (arg0: typeof var3) => void)(var3);
                        field_9614.splice(var4, 1);
                        var4--;
                    }
                }
                field_9613.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 831 obf: f.fra._cdv
    static method_6727(): number {
        return field_9612.length;
    }

    // 831 obf: f.fra._cdx
    static method_6728(): boolean {
        return field_9618;
    }

    // 831 obf: f.fra._cdz
    static method_6729(arg0: boolean): void {
        field_9618 = arg0;
    }

    // 831 obf: f.fra._ceb
    static method_6730(): boolean {
        return field_9619;
    }

    // 831 obf: f.fra._cec
    static method_6731(arg0: boolean): void {
        field_9619 = arg0;
    }

    // 831 obf: f.fra._bg
    static init(arg0: {
        // 831 obf: f._bi
        field_8768: {
            method_6450: (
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
        // 831 obf: f._cee
        textureManager: typeof TextureManager;
        // 831 obf: f._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 831 obf: f._ceg
        field_8986: unknown;
    }): void {
        field_9608 = arg0.field_8768;
        field_9609 = arg0.textureManager;
        field_9610 = arg0.js5ResourceProvider;
        method_7155 = arg0.field_8986 as (arg0: unknown, arg1: number) => unknown;
    }

    // 831 obf: f.fra._ceh
    static method_6732(arg0: number): unknown {
        let var1 = method_7157(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_7161> | null) = method_7161(arg0);
        }
        const var2 = method_7155(var1, arg0);
        if (var1 === null) {
            method_7156(
                arg0,
                var2 as {
                    // 831 obf: f._ict
                    method_6725: () => number;

                    // 831 obf: f._icw
                    method_6726: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 831 obf: f.fra._cem
    static method_6733(arg0: {
        // 831 obf: f._ict
        method_6725: () => number;
    }): undefined {
        const var1 = arg0.method_6725();
        const var2 = field_9614.indexOf(arg0 as { method_6725: () => number; method_6726: (arg0: null) => void });
        field_9614.splice(var2, 1);
        for (let var3 = 0; var3 < field_9613.length; var3++) {
            if (field_9613[var3].field_8937 === var1) {
                if (--field_9613[var3].field_8988 === 0) {
                    field_9613.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 831 obf: f.fra._ceq
    static method_6734(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            rgba: arg0,
            field_8939: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_8938: arg3
        };
        const var2 = -++field_9615;
        const var3 = method_7162(var1, var2);
        return method_7155(var3, var2);
    }

    // 831 obf: f.fra._cet
    static getTextureAtlas(arg0: number): {
        method_6674: (arg0: number) => boolean;
        method_6678: () => unknown;
        mainLogic: (arg0: number) => void;
        _internal_gax: () => unknown[];
        method_6670: () => Texture2D;
    } {
        return field_9612[arg0];
    }

    // 831 obf: f.fra._cev
    static method_6735(arg0: number): unknown {
        return field_9612[arg0].method_6678();
    }

    // 831 obf: f.fra._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_9612.length; var2++) {
            field_9612[var2].mainLogic(var1);
        }
        if (var1 - field_9607 > field_9606) {
            field_9607 = var1;
            RGBAImage.#method_7164();
        }
    }

    // 831 obf: f.fra._bfd
    static mainDraw(): void {
        RGBAImage.#method_7163(field_9610);
    }

    // 831 obf: f.fra._cex
    static method_6736(): void {
        field_9607 = Date.now();
        RGBAImage.#method_7164();
    }

    // 831 obf: f.fra._cey
    static method_6737(arg0: unknown): void {
        field_9616.push(arg0);
    }

    // 831 obf: f.fra._cez
    static method_6738(arg0: unknown): void {
        field_9617.push(arg0);
    }

    // 831 obf: f.fra.b
    static readonly #method_7164 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_9617.length; var2++) {
            if ((field_9617[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_9616.length; var3++) {
            (field_9616[var3] as () => void)();
        }
        const var4 = field_9612;
        const var5 = new Array<{ rgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_8937: number;
            field_8987: number;
            field_8945: {
                field_8943: number;
                field_8944: number;
                field_8942: number;
                field_8941: number;
                field_8939: unknown;
                field_8938: unknown;
            };
            field_8946: { method_6726: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7]._internal_gax();
            const var9 = var4[var7].method_6670();
            const var10 = field_9608.method_6450(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_9608.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_6670());
            field_9608.bindOnscreenFramebuffer(null);
            field_9608.gl.bindFramebuffer(field_9608.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_9608.gl.framebufferTexture2D(
                field_9608.gl.FRAMEBUFFER,
                field_9608.gl.COLOR_ATTACHMENT0,
                field_9608.gl.TEXTURE_2D,
                var4[var7].method_6670().getTextureId(),
                0
            );
            field_9608.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_9608.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_9608.gl.RGBA, field_9608.gl.UNSIGNED_BYTE, var11);
            field_9608.gl.bindFramebuffer(field_9608.gl.FRAMEBUFFER, null);
            var5.push({
                rgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_8987 = var7;
                var6.push(
                    var8[var12] as {
                        field_8937: number;
                        field_8987: number;
                        field_8945: {
                            field_8943: number;
                            field_8944: number;
                            field_8942: number;
                            field_8941: number;
                            field_8939: unknown;
                            field_8938: unknown;
                        };
                        field_8946: { method_6726: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 831 obf: f._gay
                    field_8945: { field_8943: number; field_8944: number };
                },
                arg1: {
                    // 831 obf: f._gay
                    field_8945: { field_8943: number; field_8944: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_8945.field_8943, arg1.field_8945.field_8944) -
                    Math.max(arg0.field_8945.field_8943, arg0.field_8945.field_8944)
                );
            }
        );
        field_9612 = new Array<{
            // 831 obf: f._gas
            method_6674: (arg0: number) => boolean;

            // 831 obf: f._gbp
            method_6678: () => unknown;

            // 831 obf: f._bfc
            mainLogic: (arg0: number) => void;

            // 831 obf: f._internal_gax
            _internal_gax: () => {
                field_8987: number;
                field_8937: number;
                field_8945: {
                    field_8943: number;
                    field_8944: number;
                    field_8942: number;
                    field_8941: number;
                    field_8939: unknown;
                    field_8938: unknown;
                };
                field_8946: { method_6726: unknown }[];
            }[];

            // 831 obf: f._gal
            method_6670: () => Texture2D;
        }>(0);
        field_9611 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_8937;
            const var15 = var6[var13].field_8987;
            const var16 = var6[var13].field_8945;
            const var17 = var5[var15].rgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_8943 * var16.field_8944 * 4);
            let var20 = 0;
            for (let var21 = var16.field_8942 + var16.field_8944 - 1; var21 >= var16.field_8942; var21--) {
                for (let var22 = var16.field_8941; var22 < var16.field_8941 + var16.field_8943; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_8943,
                height: var16.field_8944,
                rgba: var19.buffer,
                field_8939: var16.field_8939,
                field_8938: var16.field_8938
            };
            const var25 = method_7162(var24, var14);
            if (var6[var13].field_8946 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_8946.length; var26++) {
                    var6[var13].field_8946[var26].method_6726(var25, true);
                }
            }
        }
    };
}
