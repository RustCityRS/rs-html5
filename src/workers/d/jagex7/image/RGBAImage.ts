import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// 831 obf: d.ekj.a
const field_8258 = 1;
// 831 obf: d.ekj.r
const field_8259 = 3e5;
// 831 obf: d.ekj.A
let field_8260 = Date.now();
// 831 obf: d.ekj.t
let field_8261: {
    // 831 obf: d._dkz
    method_5505: (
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

    // 831 obf: d._dld
    bindOnscreenFramebuffer: (
        arg0: {
            incRefCount: () => void;
            setColorRenderbufferTexture: (arg0: unknown) => void;
            getFramebufferID: () => WebGLFramebuffer | null;
            decRefCount: () => void;
        } | null
    ) => void;
    // 831 obf: d.gl
    gl: WebGLRenderingContext;

    // 831 obf: d._dkr
    setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 831 obf: d.ekj.d
let field_8262: typeof TextureManager;
// 831 obf: d.ekj.q
let field_8263: {
    // 831 obf: d.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 831 obf: d.ekj.c
let method_6300: (arg0: unknown, arg1: number) => unknown;
// 831 obf: d.ekj.x
let field_8264 = 0;
// 831 obf: d.ekj.k
let field_8265 = new Array<{
    // 831 obf: d._gas
    method_5721: (arg0: number) => boolean;

    // 831 obf: d._gbp
    method_5723: () => unknown;

    // 831 obf: d._bfc
    mainLogic: (arg0: number) => void;

    // 831 obf: d._internal_gax
    _internal_gax: () => {
        field_7649: number;
        field_7601: number;
        field_7605: {
            _internal_gbg: number;
            _internal_gbh: number;
            field_7604: number;
            _internal_gbd: number;
            field_7603: unknown;
            field_7602: unknown;
        };
        _internal_gba: { method_5770: unknown }[];
    }[];

    // 831 obf: d._gal
    method_5717: () => Texture2D;
}>(0);

// 831 obf: d.ekj.m
const field_8266 = new Array<{ field_7601: number; field_7650: number }>(0);
// 831 obf: d.ekj.o
const field_8267 = new Array<{ method_5769: () => number; method_5770: (arg0: null) => void }>(0);
// 831 obf: d.ekj.s
let field_8268 = 0;
// 831 obf: d.ekj.e
const field_8269 = new Array<unknown>(0);
// 831 obf: d.ekj.g
const field_8270 = new Array<unknown>(0);
// 831 obf: d.ekj.y
let field_8271 = false;
// 831 obf: d.ekj.u
let field_8272 = false;

// 831 obf: d.ekj.j
const method_6301 = (
    arg0: number,
    arg1: {
        // 831 obf: d._ict
        method_5769: () => number;

        // 831 obf: d._icw
        method_5770: (arg0: null) => void;
    }
) => {
    field_8267.push(arg1);
    for (let var1 = 0; var1 < field_8266.length; var1++) {
        if (field_8266[var1].field_7601 === arg0) {
            field_8266[var1].field_7650++;
            return;
        }
    }
    field_8266.push({
        field_7601: arg0,
        field_7650: 1
    });
};

// 831 obf: d.ekj.l
const method_6302 = (arg0: number) => {
    for (let var1 = 0; var1 < field_8265.length; var1++) {
        if (field_8265[var1].method_5721(arg0)) {
            return field_8265[var1];
        }
    }
    return null;
};

// 831 obf: d.ekj.n
const method_6303 = (
    arg0: {
        // 831 obf: d._bqn
        materialRgba: ArrayBuffer;
        // 831 obf: d._ceo
        field_7602: number;
        // 831 obf: d.width
        width: number;
        // 831 obf: d.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_7602;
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

// 831 obf: d.ekj.B
const method_6304 = (
    arg0: {
        // 831 obf: d._bqn
        materialRgba: unknown;
        // 831 obf: d.height
        height: number;
        // 831 obf: d.width
        width: number;
        // 831 obf: d._ceo
        field_7602: number;
    },
    arg1: number
): void => {
    method_6303(
        arg0 as {
            // 831 obf: d._bqn
            materialRgba: ArrayBuffer;
            // 831 obf: d._ceo
            field_7602: number;
            // 831 obf: d.width
            width: number;
            // 831 obf: d.height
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

// 831 obf: d.ekj.z
const method_6305 = (
    arg0: {
        // 831 obf: d._bqn
        materialRgba: unknown;
        // 831 obf: d.height
        height: number;
        // 831 obf: d.width
        width: number;
        // 831 obf: d._ceo
        field_7602: number;
    },
    arg1: number
): void => {
    method_6303(
        arg0 as {
            // 831 obf: d._bqn
            materialRgba: ArrayBuffer;
            // 831 obf: d._ceo
            field_7602: number;
            // 831 obf: d.width
            width: number;
            // 831 obf: d.height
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

// 831 obf: d.ekj.p
const method_6306 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_8263.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_7603: var3.method_5515(),
        field_7602: field_8258
    };
    (method_6303 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_6303)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_6304(var4, 255);
        if (var5 === 2) {
            method_6304(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_6305(var4, var6);
    }
    return method_6307(var4, arg0);
};

// 831 obf: d.ekj.i
const method_6307 = (
    arg0: {
        // 831 obf: d.width
        width: number;
        // 831 obf: d.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_8265.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 831 obf: d._gas
                  method_5721: (arg0: number) => unknown;

                  // 831 obf: d._gbp
                  method_5723: () => unknown;

                  // 831 obf: d._bfc
                  mainLogic: (arg0: number) => void;

                  // 831 obf: d._internal_gax
                  _internal_gax: () => {
                      field_7649: number;
                      field_7601: number;
                      field_7605: {
                          _internal_gbg: number;
                          _internal_gbh: number;
                          field_7604: number;
                          _internal_gbd: number;
                          field_7603: unknown;
                          field_7602: unknown;
                      };
                      _internal_gba: { method_5770: unknown }[];
                  }[];

                  // 831 obf: d._gal
                  method_5717: () => Texture2D;
              }) = field_8265[var3];
        var1 = var2!.method_5722(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_8264++;
        var2 = new SpriteAtlasManager({
            field_7452: field_8261,
            textureManager: field_8262,
            id: var4
        });
        (field_8265.push as ((arg0: typeof var2) => number) & typeof field_8265.push)(var2);
        var1 = var2.method_5722(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('1577 ' + arg0.width + '1577 ' + arg0.height + '1577 ');
        }
    }
    (
        var2!._internal_gbb as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; h: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_7602: number; field_7603: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 831 obf: d.ekj.v
// 831 obf: d.ekj
export class RGBAImage {
    // 831 obf: d.ekj.h
    static #method_6308(arg0?: {
        // 831 obf: d.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_8266.length; var1++) {
            const var2 = field_8266[var1].field_7601;
            let var3 = method_6302(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_6306> | null) = method_6306(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_8267.length; var4++) {
                    if (field_8267[var4].method_5769() === var2) {
                        (field_8267[var4].method_5770 as (arg0: typeof var3) => void)(var3);
                        field_8267.splice(var4, 1);
                        var4--;
                    }
                }
                field_8266.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 831 obf: d.ekj._cdv
    static method_5771(): number {
        return field_8265.length;
    }

    // 831 obf: d.ekj._cdx
    static method_5772(): boolean {
        return field_8271;
    }

    // 831 obf: d.ekj._cdz
    static method_5773(arg0: boolean): void {
        field_8271 = arg0;
    }

    // 831 obf: d.ekj._ceb
    static method_5774(): boolean {
        return field_8272;
    }

    // 831 obf: d.ekj._cec
    static method_5775(arg0: boolean): void {
        field_8272 = arg0;
    }

    // 831 obf: d.ekj._bg
    static init(arg0: {
        // 831 obf: d._bi
        field_7452: {
            method_5505: (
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
        // 831 obf: d._cee
        textureManager: typeof TextureManager;
        // 831 obf: d._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 831 obf: d._ceg
        field_7648: unknown;
    }): void {
        field_8261 = arg0.field_7452;
        field_8262 = arg0.textureManager;
        field_8263 = arg0.js5ResourceProvider;
        method_6300 = arg0.field_7648 as (arg0: unknown, arg1: number) => unknown;
    }

    // 831 obf: d.ekj._ceh
    static method_5776(arg0: number): unknown {
        let var1 = method_6302(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_6306> | null) = method_6306(arg0);
        }
        const var2 = method_6300(var1, arg0);
        if (var1 === null) {
            method_6301(
                arg0,
                var2 as {
                    // 831 obf: d._ict
                    method_5769: () => number;

                    // 831 obf: d._icw
                    method_5770: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 831 obf: d.ekj._cem
    static method_5777(arg0: {
        // 831 obf: d._ict
        method_5769: () => number;
    }): undefined {
        const var1 = arg0.method_5769();
        const var2 = field_8267.indexOf(arg0 as { method_5769: () => number; method_5770: (arg0: null) => void });
        field_8267.splice(var2, 1);
        for (let var3 = 0; var3 < field_8266.length; var3++) {
            if (field_8266[var3].field_7601 === var1) {
                if (--field_8266[var3].field_7650 === 0) {
                    field_8266.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 831 obf: d.ekj._ceq
    static method_5778(arg0: unknown, arg1: number, arg2: number, arg3: unknown): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_7603: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            field_7602: arg3
        };
        const var2 = -++field_8268;
        const var3 = method_6307(var1, var2);
        return method_6300(var3, var2);
    }

    // 831 obf: d.ekj._cet
    static getTextureAtlas(arg0: number): {
        method_5721: (arg0: number) => boolean;
        method_5723: () => unknown;
        mainLogic: (arg0: number) => void;
        _internal_gax: () => unknown[];
        method_5717: () => Texture2D;
    } {
        return field_8265[arg0];
    }

    // 831 obf: d.ekj._cev
    static method_5779(arg0: number): unknown {
        return field_8265[arg0].method_5723();
    }

    // 831 obf: d.ekj._bfc
    static mainLogic(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_8265.length; var2++) {
            field_8265[var2].mainLogic(var1);
        }
        if (var1 - field_8260 > field_8259) {
            field_8260 = var1;
            RGBAImage.#method_6309();
        }
    }

    // 831 obf: d.ekj._bfd
    static mainDraw(): void {
        RGBAImage.#method_6308(field_8263);
    }

    // 831 obf: d.ekj._cex
    static method_5780(): void {
        field_8260 = Date.now();
        RGBAImage.#method_6309();
    }

    // 831 obf: d.ekj._cey
    static method_5781(arg0: unknown): void {
        field_8269.push(arg0);
    }

    // 831 obf: d.ekj._cez
    static method_5782(arg0: unknown): void {
        field_8270.push(arg0);
    }

    // 831 obf: d.ekj.b
    static readonly #method_6309 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_8270.length; var2++) {
            if ((field_8270[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_8269.length; var3++) {
            (field_8269[var3] as () => void)();
        }
        const var4 = field_8265;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_7601: number;
            field_7649: number;
            field_7605: {
                _internal_gbg: number;
                _internal_gbh: number;
                field_7604: number;
                _internal_gbd: number;
                field_7603: unknown;
                field_7602: unknown;
            };
            _internal_gba: { method_5770: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7]._internal_gax();
            const var9 = var4[var7].method_5717();
            const var10 = field_8261.method_5505(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.incRefCount();
            field_8261.bindOnscreenFramebuffer(var10);
            var10.setColorRenderbufferTexture(var4[var7].method_5717());
            field_8261.bindOnscreenFramebuffer(null);
            field_8261.gl.bindFramebuffer(field_8261.gl.FRAMEBUFFER, var10.getFramebufferID());
            field_8261.gl.framebufferTexture2D(
                field_8261.gl.FRAMEBUFFER,
                field_8261.gl.COLOR_ATTACHMENT0,
                field_8261.gl.TEXTURE_2D,
                var4[var7].method_5717().getTextureId(),
                0
            );
            field_8261.setViewport(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_8261.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_8261.gl.RGBA, field_8261.gl.UNSIGNED_BYTE, var11);
            field_8261.gl.bindFramebuffer(field_8261.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.decRefCount();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_7649 = var7;
                var6.push(
                    var8[var12] as {
                        field_7601: number;
                        field_7649: number;
                        field_7605: {
                            _internal_gbg: number;
                            _internal_gbh: number;
                            field_7604: number;
                            _internal_gbd: number;
                            field_7603: unknown;
                            field_7602: unknown;
                        };
                        _internal_gba: { method_5770: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 831 obf: d._gay
                    field_7605: { _internal_gbg: number; _internal_gbh: number };
                },
                arg1: {
                    // 831 obf: d._gay
                    field_7605: { _internal_gbg: number; _internal_gbh: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_7605._internal_gbg, arg1.field_7605._internal_gbh) -
                    Math.max(arg0.field_7605._internal_gbg, arg0.field_7605._internal_gbh)
                );
            }
        );
        field_8265 = new Array<{
            // 831 obf: d._gas
            method_5721: (arg0: number) => boolean;

            // 831 obf: d._gbp
            method_5723: () => unknown;

            // 831 obf: d._bfc
            mainLogic: (arg0: number) => void;

            // 831 obf: d._internal_gax
            _internal_gax: () => {
                field_7649: number;
                field_7601: number;
                field_7605: {
                    _internal_gbg: number;
                    _internal_gbh: number;
                    field_7604: number;
                    _internal_gbd: number;
                    field_7603: unknown;
                    field_7602: unknown;
                };
                _internal_gba: { method_5770: unknown }[];
            }[];

            // 831 obf: d._gal
            method_5717: () => Texture2D;
        }>(0);
        field_8264 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_7601;
            const var15 = var6[var13].field_7649;
            const var16 = var6[var13].field_7605;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16._internal_gbg * var16._internal_gbh * 4);
            let var20 = 0;
            for (let var21 = var16.field_7604 + var16._internal_gbh - 1; var21 >= var16.field_7604; var21--) {
                for (let var22 = var16._internal_gbd; var22 < var16._internal_gbd + var16._internal_gbg; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16._internal_gbg,
                height: var16._internal_gbh,
                materialRgba: var19.buffer,
                field_7603: var16.field_7603,
                field_7602: var16.field_7602
            };
            const var25 = method_6307(var24, var14);
            if (var6[var13]._internal_gba !== undefined) {
                for (let var26 = 0; var26 < var6[var13]._internal_gba.length; var26++) {
                    var6[var13]._internal_gba[var26].method_5770(var25, true);
                }
            }
        }
    };
}
