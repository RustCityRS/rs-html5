import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { class_62 } from '../../../../../unidentified/class_62';
import type { class_79 } from '../../../../../unidentified/class_79';
import type { ObjType } from '../../objtype/ObjType';
import { MapConstants } from '../../../../../constants/MapConstants';
import { LocalisedText } from '../../../../../core/stringtools/LocalisedText';
import { mat3_ } from '../../../../../glMatrix/mat3';
import { mat4 } from '../../../../../glMatrix/mat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { EffectManager } from '../../../../../graphics/runetek7/effects/EffectManager';
import { EffectState } from '../../../../../graphics/runetek7/effects/EffectState';
import { FontRenderer } from '../../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../../graphics/runetek7/fonts/TextAlignment';
import { ShaderElement } from '../../../../../graphics/runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../../../../graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../../../../graphics/runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../../../../graphics/runetek7/materials/textures/TextureUnits';
import { QuadBuffers } from '../../../../../graphics/runetek7/renderer/QuadBuffers';
import { ViewCamera } from '../../../../../graphics/view/ViewCamera';
import { ViewTransforms } from '../../../../../graphics/view/ViewTransforms';
import { RGBAImage } from '../../../../../image/RGBAImage';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { Component } from '../Component';
import { ObjCountMode } from '../ObjCountMode';

// 855 obf: bootstrap.fe
export interface Sprite extends Omit<Component, 'method_2172' | 'method_1259' | 'method_93'> {
    // 855 obf: bootstrap.fe._kbe
    method_2221(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 855 obf: bootstrap.fe._kbf
    method_2222(): void;

    // 855 obf: bootstrap.fe._kco
    method_2223(): void;

    // 855 obf: bootstrap.fe._kcp
    method_2177(
        arg0: {
            // 855 obf: bootstrap._jeo
            g4s: () => number;

            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jem
            g4: () => number;
        },
        arg1: number
    ): { field_2390: number; alpha: number };

    // 855 obf: bootstrap.fe._kcq
    method_2224(): number;

    // 855 obf: bootstrap.fe._hpa
    method_2172(arg0: number): void;

    // 855 obf: bootstrap.fe._kcr
    method_2225(): number;

    // 855 obf: bootstrap.fe._kcs
    method_2226(arg0: number): void;

    // 855 obf: bootstrap.fe._kcu
    method_2227(): boolean;

    // 855 obf: bootstrap.fe._kcv
    method_2228(arg0: boolean): void;

    // 855 obf: bootstrap.fe._kcw
    method_2229(arg0: number): void;

    // 855 obf: bootstrap.fe._kcy
    method_2230(): number;

    // 855 obf: bootstrap.fe._kda
    method_2231(): number;

    // 855 obf: bootstrap.fe._kdb
    method_2232(arg0: number): void;

    // 855 obf: bootstrap.fe._kdd
    method_2233(): boolean;

    // 855 obf: bootstrap.fe._kdf
    method_2234(arg0: boolean): void;

    // 855 obf: bootstrap.fe._kdg
    method_2235(): boolean;

    // 855 obf: bootstrap.fe._kdh
    method_2236(arg0: boolean): void;

    // 855 obf: bootstrap.fe._kdj
    method_2237(arg0: boolean): void;

    // 855 obf: bootstrap.fe._kdl
    method_2238(): boolean;

    // 855 obf: bootstrap.fe._kdn
    method_2239(arg0: boolean): void;

    // 855 obf: bootstrap.fe._hoy
    method_1259(): number;

    // 855 obf: bootstrap.fe._kdo
    method_2240(arg0: number): void;

    // 855 obf: bootstrap.fe._kdp
    method_2241(): number;

    // 855 obf: bootstrap.fe._kdr
    method_2242(arg0: number): void;

    // 855 obf: bootstrap.fe._kdt
    method_2243(arg0: number): void;

    // 855 obf: bootstrap.fe._kdv
    method_2244(): number;

    // 855 obf: bootstrap.fe._kdx
    method_2245(): boolean;

    // 855 obf: bootstrap.fe._kdy
    method_2246(arg0: boolean): void;

    // 855 obf: bootstrap.fe._kdz
    method_2247(): number;

    // 855 obf: bootstrap.fe._gbd
    method_2248(arg0: unknown): void;

    // 855 obf: bootstrap.fe._kec
    method_2249(arg0: unknown): void;

    // 855 obf: bootstrap.fe._keg
    method_2250(arg0: unknown): void;

    // 855 obf: bootstrap.fe._kej
    method_2251(): unknown;

    // 855 obf: bootstrap.fe._kek
    method_2252(): unknown;

    // 855 obf: bootstrap.fe._kel
    method_2253(arg0: number): void;

    // 855 obf: bootstrap.fe._ken
    method_2254(): number;

    // 855 obf: bootstrap.fe._keo
    method_2255(arg0: number): void;

    // 855 obf: bootstrap.fe._kep
    method_2256(): number;

    // 855 obf: bootstrap.fe._keq
    method_2257(arg0: number): void;

    // 855 obf: bootstrap.fe._ker
    method_2258(): number;

    // 855 obf: bootstrap.fe._ket
    method_2259(): number;

    // 855 obf: bootstrap.fe._keu
    method_2260(arg0: number): void;

    // 855 obf: bootstrap.fe._kew
    method_2261(): unknown;

    // 855 obf: bootstrap.fe._kex
    method_2262(arg0: unknown): void;

    // 855 obf: bootstrap.fe._kez
    method_2263(): class_62 | null | undefined;

    // 855 obf: bootstrap.fe._kfd
    method_2264(): unknown;

    // 855 obf: bootstrap.fe._kfe
    method_2265(): unknown;

    // 855 obf: bootstrap.fe._kfg
    method_2266(): void;

    // 855 obf: bootstrap.fe._jd
    method_93(): void;

    // 855 obf: bootstrap.fe._kfi
    method_2267(
        arg0: {
            // 855 obf: bootstrap._mhp
            field_1107: { method_485: () => void };

            // 855 obf: bootstrap._miv
            method_430: () => void;

            // 855 obf: bootstrap._mix
            method_429: () => void;

            // 855 obf: bootstrap._mjo
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 855 obf: bootstrap._mhy
            method_1083: () => void;

            // 855 obf: bootstrap._mjs
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 855 obf: bootstrap._mie
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 855 obf: bootstrap._mil
            method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap._mhz
            method_1085: () => void;

            // 855 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 855 obf: bootstrap._mju
            method_431: () => void;
            // 855 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 855 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 855 obf: bootstrap._mid
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_42: unknown;
                clearColor: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                clear: (arg0: unknown) => void;
                COLOR_BUFFER_BIT: unknown;
                depthFunc: (arg0: unknown) => void;
                LEQUAL: unknown;
                LESS: unknown;
                TEXTURE_2D: unknown;
                uniform1i: (arg0: unknown, arg1: unknown) => void;
                uniform1f: (arg0: unknown, arg1: number) => void;
                uniform2f: (arg0: unknown, arg1: number, arg2: number) => void;
                uniformMatrix4fv: (arg0: unknown, arg1: boolean, arg2: null) => void;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                TRIANGLES: unknown;
                UNSIGNED_SHORT: unknown;
            };
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (
                arg0: { method_428: () => Texture2D | undefined; method_90: () => void; method_91: () => void } | null
            ) => void;
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_429: () => void;
            method_430: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_431: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_186: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_513: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_555: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_556: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_91: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_90: () => void;
                    method_428: () => Texture2D | undefined;
                } | null
            ) => void;
            method_203: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_180: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_79
    ): unknown;
    // 855 obf: bootstrap.fe._kbg
    graphic: number;
    // 855 obf: bootstrap.fe._kbh
    field_2439: number;
    // 855 obf: bootstrap.fe._kbj
    field_2440: boolean;
    // 855 obf: bootstrap.fe._kbk
    field_2441: number;
    // 855 obf: bootstrap.fe._kbl
    field_2442: number;
    // 855 obf: bootstrap.fe._kbn
    field_2443: boolean;
    // 855 obf: bootstrap.fe._kbp
    field_2444: boolean;
    // 855 obf: bootstrap.fe._kbr
    field_2445: boolean;
    // 855 obf: bootstrap.fe._kbt
    field_2446: boolean;
    // 855 obf: bootstrap.fe._kbv
    field_2447: number;
    // 855 obf: bootstrap.fe._kbx
    field_2448: number;
    // 855 obf: bootstrap.fe._kbz
    field_2449: number;
    // 855 obf: bootstrap.fe._kcb
    field_2450: boolean;
    // 855 obf: bootstrap.fe._kcc
    field_2451: number;
    // 855 obf: bootstrap.fe._kce
    field_2452: number;
    // 855 obf: bootstrap.fe._kcf
    field_2453: number;
    // 855 obf: bootstrap.fe._kch
    field_2454: number;
    // 855 obf: bootstrap.fe._kci
    field_2455: number;
    // 855 obf: bootstrap.fe._kck
    field_2456: number;
    // 855 obf: bootstrap.fe._kcl
    field_2457: number;
    // 855 obf: bootstrap.fe._kcn
    field_2458: { texture: { method_93: () => void } } | undefined;
    // 855 obf: bootstrap.fe._bsb
    field_136: number | undefined;
    // 855 obf: bootstrap.fe._kea
    field_2459: unknown;
    // 855 obf: bootstrap.fe._kee
    field_2460: unknown;
    // 855 obf: bootstrap.fe._keh
    field_2461: unknown;
    // 855 obf: bootstrap.fe._kfb
    field_2462:
        | {
              method_233: () => unknown;
              method_491: () => { method_120: (arg0: unknown) => { field_142: unknown } };
              method_204: () => unknown;
              method_93: () => void;
          }
        | undefined;
}

// 855 obf: bootstrap.fe

// Candidate method: _jd = destroy
// Candidate method: _kcp = decodeSpecific

// 855 obf: bootstrap.fe.G
const field_5714 = 36;
// 855 obf: bootstrap.fe.h
const field_5715 = 32;
// 855 obf: bootstrap.fe.t
const field_5716 = 1e5;
// 855 obf: bootstrap.fe.K
const field_5717 = 1e7;
// 855 obf: bootstrap.fe.r
let field_5718: EffectState;
// 855 obf: bootstrap.fe.v
const field_5719 = mat4.create();
// 855 obf: bootstrap.fe.g
const field_5720 = mat4.method_316();
// 855 obf: bootstrap.fe.x
const field_5721 = new ViewTransforms(
    mat4.method_352(16, 16, 512, 512, 50, 0x7fffffff, field_5714, field_5715) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 855 obf: bootstrap.fe.q
const field_5722 = mat3_.method_316();
// 855 obf: bootstrap.fe.I
let field_5723 = new ViewCamera();
field_5723.getViewMatrix(field_5721.viewMatrix);
field_5723.method_1512(field_5721.field_1886);
// 855 obf: bootstrap.fe.I
(field_5723 as typeof field_5723 | undefined) = undefined;
// 855 obf: bootstrap.fe.c
const field_5724 = vec3.create();
// 855 obf: bootstrap.fe.u
const field_5725 = new Float32Array(4);
// 855 obf: bootstrap.fe.k
let field_5726: Framebuffer;
// 855 obf: bootstrap.fe.e
let field_5727: Texture2D;
// 855 obf: bootstrap.fe.d
let field_5728: Texture2D;
// 855 obf: bootstrap.fe.D
let field_5729: {
    // 855 obf: bootstrap._gip
    field_664: WebGLBuffer | null;
    // 855 obf: bootstrap._giq
    field_665: WebGLBuffer | null;
};
// 855 obf: bootstrap.fe.o
const field_5730 = mat4.create();
// 855 obf: bootstrap.fe.s
let field_5731: Framebuffer;

// 855 obf: bootstrap.fe.<init>
// 855 obf: bootstrap.fe
export const Sprite = function SpriteInitializer(
    this: Sprite,
    arg0: unknown,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: number,
    arg7: Packet,
    arg8: unknown,
    arg9: unknown,
    arg10: number
): void {
    this.method_2222();
    (
        BrowserRuntime.method_16 as (
            arg0_2: Sprite,
            arg1: typeof Component,
            arg2: typeof arg0,
            arg3: number,
            arg4: number,
            arg5_2: number,
            arg6: number,
            arg7_2: typeof arg5,
            arg8_2: number,
            arg9_2: typeof arg7,
            arg10: typeof arg8,
            arg11: typeof arg9,
            arg12: number
        ) => void
    )(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 855 obf: bootstrap.fe.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ): Sprite;

    // 855 obf: bootstrap.fe.<init>
    (
        this: Sprite,
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ): void;
    // 855 obf: bootstrap.fe.prototype
    prototype: Pick<
        Sprite,
        | 'method_2221'
        | 'method_2222'
        | 'method_2223'
        | 'method_2177'
        | 'method_2224'
        | 'method_2172'
        | 'method_2225'
        | 'method_2226'
        | 'method_2227'
        | 'method_2228'
        | 'method_2229'
        | 'method_2230'
        | 'method_2231'
        | 'method_2232'
        | 'method_2233'
        | 'method_2234'
        | 'method_2235'
        | 'method_2236'
        | 'method_2237'
        | 'method_2238'
        | 'method_2239'
        | 'method_1259'
        | 'method_2240'
        | 'method_2241'
        | 'method_2242'
        | 'method_2243'
        | 'method_2244'
        | 'method_2245'
        | 'method_2246'
        | 'method_2247'
        | 'method_2248'
        | 'method_2249'
        | 'method_2250'
        | 'method_2251'
        | 'method_2252'
        | 'method_2253'
        | 'method_2254'
        | 'method_2255'
        | 'method_2256'
        | 'method_2257'
        | 'method_2258'
        | 'method_2259'
        | 'method_2260'
        | 'method_2261'
        | 'method_2262'
        | 'method_2263'
        | 'method_2264'
        | 'method_2265'
        | 'method_2266'
        | 'method_93'
        | 'method_2267'
    >;
};
BrowserRuntime.method_15(Component, Sprite);
// 855 obf: bootstrap.fe
class SpriteMethods {
    // 855 obf: bootstrap.fe._kbe
    method_2221(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2105(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: bootstrap.fe._kbf
    method_2222(this: Sprite): void {
        this.graphic = -1;
        this.field_2439 = 0;
        this.field_2440 = false;
        this.field_2441 = 0;
        this.field_2442 = 0;
        this.field_2443 = false;
        this.field_2444 = false;
        this.field_2445 = false;
        this.field_2446 = false;
        this.field_2447 = -1;
        this.field_2448 = 0;
        this.field_2449 = ObjCountMode.field_2336;
        this.field_2450 = false;
        this.field_2451 = -1;
        this.field_2452 = 0;
        this.field_2453 = 0;
        this.field_2454 = 0;
        this.field_2455 = 0;
        this.field_2456 = 0;
        this.field_2457 = -1;
        this.field_2458 = undefined;
        this.field_136 = undefined;
        this.method_2266();
    }

    // 855 obf: bootstrap.fe._kco
    method_2223(this: Sprite): void {
        this.method_2222();
        this.method_2106();
    }

    // 855 obf: bootstrap.fe._kcp
    method_2177(
        this: Sprite,
        arg0: {
            // 855 obf: bootstrap._jeo
            g4s: () => number;

            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jem
            g4: () => number;
        },
        arg1: number
    ): { field_2390: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_2439 = arg0.method_142();
        const var1 = arg0.g1();
        this.field_2440 = (var1 & 1) !== 0;
        this.field_2445 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_2441 = arg0.g1();
        this.field_2442 = arg0.g4();
        this.field_2443 = arg0.g1() === 1;
        this.field_2444 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_2446 = arg0.g1() === 1;
        }
        return {
            field_2390: var3,
            alpha: var2
        };
    }

    // 855 obf: bootstrap.fe._kcq
    method_2224(this: Sprite): number {
        return this.graphic;
    }

    // 855 obf: bootstrap.fe._hpa
    method_2172(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_136 = undefined;
    }

    // 855 obf: bootstrap.fe._kcr
    method_2225(this: Sprite): number {
        return this.field_2439;
    }

    // 855 obf: bootstrap.fe._kcs
    method_2226(this: Sprite, arg0: number): void {
        this.field_2439 = arg0;
    }

    // 855 obf: bootstrap.fe._kcu
    method_2227(this: Sprite): boolean {
        return this.field_2440;
    }

    // 855 obf: bootstrap.fe._kcv
    method_2228(this: Sprite, arg0: boolean): void {
        this.field_2440 = arg0;
    }

    // 855 obf: bootstrap.fe._kcw
    method_2229(this: Sprite, arg0: number): void {
        this.field_2441 = arg0;
        this.field_136 = undefined;
    }

    // 855 obf: bootstrap.fe._kcy
    method_2230(this: Sprite): number {
        return this.field_2441;
    }

    // 855 obf: bootstrap.fe._kda
    method_2231(this: Sprite): number {
        return this.field_2442;
    }

    // 855 obf: bootstrap.fe._kdb
    method_2232(this: Sprite, arg0: number): void {
        this.field_2442 = arg0;
        this.field_136 = undefined;
    }

    // 855 obf: bootstrap.fe._kdd
    method_2233(this: Sprite): boolean {
        return this.field_2443;
    }

    // 855 obf: bootstrap.fe._kdf
    method_2234(this: Sprite, arg0: boolean): void {
        this.field_2443 = arg0;
    }

    // 855 obf: bootstrap.fe._kdg
    method_2235(this: Sprite): boolean {
        return this.field_2444;
    }

    // 855 obf: bootstrap.fe._kdh
    method_2236(this: Sprite, arg0: boolean): void {
        this.field_2444 = arg0;
    }

    // 855 obf: bootstrap.fe._kdj
    method_2237(this: Sprite, arg0: boolean): void {
        this.field_2445 = arg0;
        this.field_136 = undefined;
    }

    // 855 obf: bootstrap.fe._kdl
    method_2238(this: Sprite): boolean {
        return this.field_2446;
    }

    // 855 obf: bootstrap.fe._kdn
    method_2239(this: Sprite, arg0: boolean): void {
        this.field_2446 = arg0;
    }

    // 855 obf: bootstrap.fe._hoy
    method_1259(this: Sprite): number {
        return this.field_2447;
    }

    // 855 obf: bootstrap.fe._kdo
    method_2240(this: Sprite, arg0: number): void {
        this.field_2447 = arg0;
    }

    // 855 obf: bootstrap.fe._kdp
    method_2241(this: Sprite): number {
        return this.field_2448;
    }

    // 855 obf: bootstrap.fe._kdr
    method_2242(this: Sprite, arg0: number): void {
        this.field_2448 = arg0;
    }

    // 855 obf: bootstrap.fe._kdt
    method_2243(this: Sprite, arg0: number): void {
        this.field_2449 = arg0;
    }

    // 855 obf: bootstrap.fe._kdv
    method_2244(this: Sprite): number {
        return this.field_2449;
    }

    // 855 obf: bootstrap.fe._kdx
    method_2245(this: Sprite): boolean {
        return this.field_2450;
    }

    // 855 obf: bootstrap.fe._kdy
    method_2246(this: Sprite, arg0: boolean): void {
        this.field_2450 = arg0;
    }

    // 855 obf: bootstrap.fe._kdz
    method_2247(this: Sprite): number {
        return this.field_2451;
    }

    // 855 obf: bootstrap.fe._gbd
    method_2248(this: Sprite, arg0: unknown): void {
        this.field_2459 = arg0;
    }

    // 855 obf: bootstrap.fe._kec
    method_2249(this: Sprite, arg0: unknown): void {
        this.field_2460 = arg0;
    }

    // 855 obf: bootstrap.fe._keg
    method_2250(this: Sprite, arg0: unknown): void {
        this.field_2461 = arg0;
    }

    // 855 obf: bootstrap.fe._kej
    method_2251(this: Sprite): unknown {
        return this.field_2460;
    }

    // 855 obf: bootstrap.fe._kek
    method_2252(this: Sprite): unknown {
        return this.field_2461;
    }

    // 855 obf: bootstrap.fe._kel
    method_2253(this: Sprite, arg0: number): void {
        this.field_2454 = arg0;
    }

    // 855 obf: bootstrap.fe._ken
    method_2254(this: Sprite): number {
        return this.field_2454;
    }

    // 855 obf: bootstrap.fe._keo
    method_2255(this: Sprite, arg0: number): void {
        this.field_2455 = arg0;
    }

    // 855 obf: bootstrap.fe._kep
    method_2256(this: Sprite): number {
        return this.field_2455;
    }

    // 855 obf: bootstrap.fe._keq
    method_2257(this: Sprite, arg0: number): void {
        this.field_2456 = arg0;
    }

    // 855 obf: bootstrap.fe._ker
    method_2258(this: Sprite): number {
        return this.field_2456;
    }

    // 855 obf: bootstrap.fe._ket
    method_2259(this: Sprite): number {
        return this.field_2457;
    }

    // 855 obf: bootstrap.fe._keu
    method_2260(this: Sprite, arg0: number): void {
        this.field_2457 = arg0;
    }

    // 855 obf: bootstrap.fe._kew
    method_2261(this: Sprite): unknown {
        return this.field_2458;
    }

    // 855 obf: bootstrap.fe._kex
    method_2262(this: Sprite, arg0: unknown): void {
        this.field_2458 = arg0 as { texture: { method_93: () => void } } | undefined;
    }

    // 855 obf: bootstrap.fe._kez
    method_2263(this: Sprite):
        | {
              method_233: () => unknown;
              method_491: () => { method_120: (arg0: unknown) => { field_142: unknown } };
              method_204: () => unknown;
              method_93: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_136 === undefined) {
            this.method_2266();
            this.field_136 = this.graphic + ((this.field_2445 ? 1 : 0) << 16) + (this.field_2441 << 17) + this.field_2442 * Math.pow(2, 19);
        }
        if (this.field_2462 === undefined) {
            this.field_2462 = RGBAImage.method_211(this.field_136) as
                | {
                      method_233: () => unknown;
                      method_491: () => { method_120: (arg0: unknown) => { field_142: unknown } };
                      method_204: () => unknown;
                      method_93: () => void;
                  }
                | undefined;
        }
        if (this.field_2462!.method_233()) {
            return this.field_2462;
        } else {
            return null;
        }
    }

    // 855 obf: bootstrap.fe._kfd
    method_2264(this: Sprite): unknown {
        if (this.field_2462 === undefined) {
            this.method_2263();
            if (this.field_2462 === undefined) {
                return null;
            }
        }
        if (!this.field_2462.method_233()) {
            return null;
        }
        const var1 = this.field_2462.method_491();
        const var2 = var1.method_120(this.field_2462.method_204());
        return var2.field_142;
    }

    // 855 obf: bootstrap.fe._kfe
    method_2265(this: Sprite): unknown {
        if (this.field_2462 === undefined) {
            this.method_2263();
            if (this.field_2462 === undefined) {
                return null;
            }
        }
        if (!this.field_2462.method_233()) {
            return null;
        }
        const var1 = this.field_2462.method_491();
        const var2 = var1.method_120(this.field_2462.method_204());
        return (var2 as typeof var2 & { field_143: unknown }).field_143;
    }

    // 855 obf: bootstrap.fe._kfg
    method_2266(this: Sprite): void {
        if (this.field_2462 !== undefined) {
            this.field_2462.method_93();
            this.field_2462 = undefined;
        }
    }

    // 855 obf: bootstrap.fe._jd
    method_93(this: Sprite): void {
        this.method_2266();
        if (this.field_2458 !== undefined && this.field_2458 !== null) {
            this.field_2458.texture.method_93();
        }
        this.field_2458 = undefined;
    }

    // 855 obf: bootstrap.fe._kfi
    method_2267(
        this: Sprite,
        arg0: {
            // 855 obf: bootstrap._mhp
            field_1107: { method_485: () => void };

            // 855 obf: bootstrap._miv
            method_430: () => void;

            // 855 obf: bootstrap._mix
            method_429: () => void;

            // 855 obf: bootstrap._mjo
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 855 obf: bootstrap._mhy
            method_1083: () => void;

            // 855 obf: bootstrap._mjs
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 855 obf: bootstrap._mie
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 855 obf: bootstrap._mil
            method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap._mhz
            method_1085: () => void;

            // 855 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 855 obf: bootstrap._mju
            method_431: () => void;
            // 855 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 855 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 855 obf: bootstrap._mid
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_42: unknown;
                clearColor: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                clear: (arg0: unknown) => void;
                COLOR_BUFFER_BIT: unknown;
                depthFunc: (arg0: unknown) => void;
                LEQUAL: unknown;
                LESS: unknown;
                TEXTURE_2D: unknown;
                uniform1i: (arg0: unknown, arg1: unknown) => void;
                uniform1f: (arg0: unknown, arg1: number) => void;
                uniform2f: (arg0: unknown, arg1: number, arg2: number) => void;
                uniformMatrix4fv: (arg0: unknown, arg1: boolean, arg2: null) => void;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                TRIANGLES: unknown;
                UNSIGNED_SHORT: unknown;
            };
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (arg0: { method_428: () => unknown; method_90: () => void; method_91: () => void } | null) => void;
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_429: () => void;
            method_430: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_431: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_186: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_513: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_555: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_556: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_91: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_90: () => void;
                    method_428: () => unknown;
                } | null
            ) => void;
            method_203: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_180: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_79
    ): unknown {
        let var1: {
            // 855 obf: bootstrap.texture
            texture: undefined;
            // 855 obf: bootstrap._gil
            field_145: number | undefined;
            // 855 obf: bootstrap._gin
            field_147: number | undefined;
            // 855 obf: bootstrap._bsg
            field_138: { left: number; field_156: number; top: number; field_157: number };
        };

        const var2 = (this.method_2107() as { method_2268: () => unknown }).method_2268();
        if (!this.method_2245()) {
            arg3 = undefined;
        }
        if (field_5734 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_5734) {
            (var2 as { method_380: () => void }).method_380();
        }
        if (field_5735 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_5735) {
            (var2 as { method_380: () => void }).method_380();
        }
        if (field_5736 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_5736) {
            (var2 as { method_380: () => void }).method_380();
        }
        const var3 = this.method_2230();
        const var4 = 255 | (this.method_2231() << 8);
        const var5 = this.method_2244();
        const var6 = method_4721(this.method_1259(), this.method_2241(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 855 obf: bootstrap.texture
                        texture: undefined;
                        // 855 obf: bootstrap._gil
                        field_145: number | undefined;
                        // 855 obf: bootstrap._gin
                        field_147: number | undefined;
                        // 855 obf: bootstrap._bsg
                        field_138: { left: number; field_156: number; top: number; field_157: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_2241();
        let var8 = arg2.method_1317(Js5ConfigGroup_.field_340.field_330, this.method_1259());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { method_2269: (arg0: number) => unknown }).method_2269(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_2270: (
                    arg0: {
                        // 855 obf: bootstrap._mhp
                        field_1107: { method_485: () => void };

                        // 855 obf: bootstrap._miv
                        method_430: () => void;

                        // 855 obf: bootstrap._mix
                        method_429: () => void;

                        // 855 obf: bootstrap._mjo
                        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 855 obf: bootstrap._mhy
                        method_1083: () => void;

                        // 855 obf: bootstrap._mjs
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 855 obf: bootstrap._mie
                        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 855 obf: bootstrap._mil
                        method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 855 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 855 obf: bootstrap._mhz
                        method_1085: () => void;

                        // 855 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 855 obf: bootstrap._mju
                        method_431: () => void;
                        // 855 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 855 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 855 obf: bootstrap._mid
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_2270(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_1004: () => unknown }).method_1004();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { method_2271: () => number }).method_2271() !== -1) {
            var11 = (var8 as typeof var8 & { method_2272: () => number }).method_2272();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_2273: () => number }).method_2273() !== -1) {
            var11 = (var8 as typeof var8 & { method_2274: () => number }).method_2274();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_2275: () => number }).method_2275() !== -1) {
            var11 = (var8 as typeof var8 & { method_2276: () => number }).method_2276();
        } else if ((var8 as typeof var8 & { method_2277: () => number }).method_2277() !== -1) {
            var11 = (var8 as typeof var8 & { method_2278: () => number }).method_2278();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.method_1317(Js5ConfigGroup_.field_340.field_330, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.method_2269(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_2270 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_1004: () => boolean }) &
                    typeof ObjType.prototype.method_2270
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_1004() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_5718 === undefined) {
            field_5718 = EffectState({
                field_129: arg0,
                js5ResourceProvider: arg1
            });
            (field_5718.method_605 as ((arg0: number[], arg1: number) => void) & typeof field_5718.method_605)([0.6, 0.6, 0.6], 0);
            (field_5718.method_606 as ((arg0: number[], arg1: number) => void) & typeof field_5718.method_606)([0.5, 0.5, 0.5], 0);
            (field_5718.method_608 as ((arg0: number[], arg1: number) => void) & typeof field_5718.method_608)([-50, 10, -50], 0);
            (field_5718.method_604 as ((arg0: number[], arg1: number) => void) & typeof field_5718.method_604)([0, 0, 0, 0], 0);
        }
        arg0.field_1107.method_485();
        arg0.method_430();
        method_4712(arg0, field_5718);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_4720(arg0, var13, var7, var3, var4, false, ObjCountMode.field_2334, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_4720 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof var8,
                    arg2: number,
                    arg3_2: number,
                    arg4_2: number,
                    arg5_2: boolean,
                    arg6_2: number,
                    arg7_2: typeof arg3,
                    arg8: typeof arg4,
                    arg9: typeof arg5,
                    arg10: typeof arg6,
                    arg11: typeof arg7
                ) => boolean) &
                    typeof method_4720
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_4720(arg0, var13, 10, 1, 0, true, ObjCountMode.field_2334, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.method_429();
        const var16 = (
            method_4713 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_145: undefined;
                field_147: undefined;
            }) &
                typeof method_4713
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_145: var16.field_145,
            field_147: var16.field_147,
            field_138: {
                left: 0,
                field_156: 0,
                top: 0,
                field_157: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 855 obf: bootstrap.texture
                        texture: undefined;
                        // 855 obf: bootstrap._gil
                        field_145: number | undefined;
                        // 855 obf: bootstrap._gin
                        field_147: number | undefined;
                        // 855 obf: bootstrap._bsg
                        field_138: { left: number; field_156: number; top: number; field_157: number };
                    },
                    arg1: number,
                    arg2: number
                ) => void;
            }
        ).put(var1, 1, var6);
        return var1;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Sprite.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 855 obf: bootstrap.fe.y
const method_4712 = (
    arg0: {
        // 855 obf: bootstrap._mjo
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 855 obf: bootstrap._mhy
        method_1083: () => void;

        // 855 obf: bootstrap._mjs
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 855 obf: bootstrap._mie
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 855 obf: bootstrap._mil
        method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_5731 === undefined) {
        field_5731 = arg0.method_180(field_5714, field_5715, true, false, false);
        field_5731.method_90();
        var1 = true;
    }
    arg0.method_1083();
    arg0.bindOnscreenFramebuffer(field_5731);
    EffectManager.method_754(arg1);
    arg0.method_203(0, 0, field_5714, field_5715);
    arg0.method_185(0, 0, field_5714, field_5715);
    if (!var1) {
        field_5731.method_1014();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 855 obf: bootstrap.fe.A
const field_5732 = {
    // 855 obf: bootstrap.fe.texture
    texture: undefined,
    // 855 obf: bootstrap.fe.width
    width: undefined as number | undefined,
    // 855 obf: bootstrap.fe.height
    height: undefined as number | undefined,
    // 855 obf: bootstrap.fe._gil
    field_145: undefined as number | undefined,
    // 855 obf: bootstrap.fe._gin
    field_147: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_145: number; field_147: number };

// 855 obf: bootstrap.fe.n
const method_4713 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.method_1085();
    (
        EffectManager.method_754 as ((arg0: null) => void) & typeof EffectManager.method_754 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_754)
    )(EffectManager.method_752());
    field_5732.texture = field_5731.method_428();
    field_5732.width = field_5731.getWidth();
    field_5732.height = field_5731.getHeight();
    field_5732.field_145 = 1;
    field_5732.field_147 = 1;
    return field_5732;
};

// 855 obf: bootstrap.fe.C
const method_4714 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 855 obf: bootstrap.fe.H
const method_4715 = (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap.id
        id: number;
    },
    arg2: class_79
): string => {
    if (arg0 < field_5716) {
        return method_4714(arg2.method_2279()) + arg0 + '</col>';
    }
    if (arg0 < field_5717) {
        return method_4714(arg2.method_2280()) + Math.floor(arg0 / 1e3) + LocalisedText.field_1279[arg1.id] + '</col>';
    }
    return method_4714(arg2.method_2281()) + Math.floor(arg0 / 1e6) + LocalisedText.field_1277[arg1.id] + '</col>';
};

// 855 obf: bootstrap.fe.J
const method_4716 = (
    arg0: {
        method_485: (
            arg0: unknown,
            arg1: ViewTransforms,
            arg2: Float32Array,
            arg3: number[] | Float32Array,
            arg4: undefined,
            arg5: boolean,
            arg6: undefined,
            arg7: Float32Array | undefined
        ) => unknown;
    },
    arg1: Float32Array | undefined,
    arg2: Float32Array,
    arg3: unknown
) => arg0.method_485(arg3, field_5721, arg2, field_5722, undefined, false, undefined, arg1);

// 855 obf: bootstrap.fe.L
const method_4717 = (
    arg0: {
        // 855 obf: bootstrap._mjs
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 855 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 855 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 855 obf: bootstrap._mie
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 855 obf: bootstrap._mid
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 855 obf: bootstrap._gip
        field_664: WebGLBuffer | null;
        // 855 obf: bootstrap._giq
        field_665: WebGLBuffer | null;
    },
    arg7: boolean
): void => {
    arg0.bindOnscreenFramebuffer(arg2);
    let var1: number;
    let var2: number;
    if (arg2 !== null) {
        var1 = arg3 ?? arg2.getWidth();
        var2 = arg4 ?? arg2.getHeight();
    } else {
        var1 = arg0.viewportWidth;
        var2 = arg0.viewportHeight;
    }
    arg0.method_203(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_664);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_665);
    arg0.gl.uniformMatrix4fv(arg1.method_407(ShaderElement.field_171.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.method_409(ShaderElement.field_290.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.method_409(ShaderElement.field_297.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 855 obf: bootstrap.fe.F
const method_4718 = (
    arg0: {
        // 855 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 855 obf: bootstrap._mju
        method_431: () => void;

        // 855 obf: bootstrap._mjs
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 855 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 855 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 855 obf: bootstrap._mie
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 855 obf: bootstrap._mid
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: Float32Array
): void => {
    const var1 = ShaderManager.method_391(ShaderType.field_712.id, undefined);
    ShaderManager.method_425(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_104, arg1.method_101(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_218.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_248.id),
        arg5,
        arg6
    );
    var1.method_413(ShaderElement.field_249, arg7);
    method_4717(arg0, var1, arg2, arg3, arg4, field_5730, field_5729, false);
    arg0.method_431();
};

// 855 obf: bootstrap.fe.j
const method_4719 = (
    arg0: {
        // 855 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 855 obf: bootstrap._mju
        method_431: () => void;

        // 855 obf: bootstrap._mjs
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 855 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 855 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 855 obf: bootstrap._mie
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 855 obf: bootstrap._mid
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.method_391(ShaderType.field_713.id, undefined);
    ShaderManager.method_425(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_104, arg1.method_101(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_218.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_251.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_252.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_407: (arg0: number) => WebGLUniformLocation | null }).method_407(ShaderElement.field_253.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_4717(arg0, var1, arg2, arg3, arg4, field_5730, field_5729, false);
    arg0.method_431();
};

// 855 obf: bootstrap.fe.z
const method_4720 = (
    arg0: {
        // 855 obf: bootstrap._mjo
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 855 obf: bootstrap._mjs
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 855 obf: bootstrap._mix
        method_429: () => void;

        // 855 obf: bootstrap._miv
        method_430: () => void;
        // 855 obf: bootstrap._mhp
        field_1107: { method_485: () => void };

        // 855 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 855 obf: bootstrap._mju
        method_431: () => void;
        // 855 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 855 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 855 obf: bootstrap._mie
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 855 obf: bootstrap._mid
        setBlendState: (arg0: boolean) => void;
    },
    arg1: ObjType | undefined,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: boolean,
    arg6: number,
    arg7: unknown,
    arg8: {
        // 855 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: class_79
): boolean => {
    const var1 = (
        arg1!.method_2270 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            method_976: () => { method_924: () => number[] };
            method_485: (
                arg0: unknown,
                arg1: ViewTransforms,
                arg2: Float32Array,
                arg3: unknown,
                arg4: undefined,
                arg5: boolean,
                arg6: undefined,
                arg7: Float32Array | undefined
            ) => unknown;
        }) &
            typeof ObjType.prototype.method_2270
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('1126 ');
    }
    let var2 = arg1!.method_2282();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.field_1419;
    const var3 = var1.method_976();
    const var4 = arg1!.method_2283();
    const var5 = arg1!.method_2284();
    const var6 = var5[1] << MapConstants.field_1419;
    field_5724[0] = var5[0] << MapConstants.field_1419;
    field_5724[1] = -(var3.method_924()[1] / 2 + var6);
    field_5724[2] = var6;
    mat4.method_344(field_5720, -AngleConversion.method_312(var4[0]), field_5719);
    mat4.translate(field_5719, field_5724);
    mat4.method_345(field_5719, AngleConversion.method_312(var4[1]));
    mat4.method_346(field_5719, AngleConversion.method_312(var4[2]));
    field_5719[14] += var2;
    if (field_5726 === undefined) {
        field_5726 = arg0.method_180(field_5714, field_5715, true, false, false);
        field_5726.method_90();
        arg0.bindOnscreenFramebuffer(field_5726);
        field_5728 = field_5726.method_428()!;
        field_5728.method_90();
        field_5726.method_1014();
        field_5727 = field_5726.method_428()!;
        field_5727.method_90();
        field_5729 = QuadBuffers.method_382(arg0, 0, 0, field_5714, field_5715);
        mat4.ortho(0, field_5714, 0, field_5715, 0.1, 5e3, field_5730);
    }
    field_5725[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_5726);
        field_5726.method_181(field_5727);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_5725[0] = field_5725[1] = field_5725[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_4716(var1, field_5725, field_5719, arg9);
        if (var7) {
            arg0.method_429();
            field_5726.method_181(field_5728);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5725[0] = field_5725[1] = field_5725[2] = arg3 === 2 ? 1 : 0;
            (
                method_4719 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5727,
                    arg2: typeof field_5726,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5725
                ) => void) &
                    typeof method_4719
            )(arg0, field_5727, field_5726, field_5714, field_5715, field_5725);
            field_5726.method_181(field_5727);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5725[0] = field_5725[1] = field_5725[2] = 1;
            field_5725[3] = 0.5;
            (
                method_4718 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5728,
                    arg2: typeof field_5726,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5725
                ) => void) &
                    typeof method_4718
            )(arg0, field_5728, field_5726, field_5714, field_5715, 1 / field_5715, 0, field_5725);
            (
                method_4718 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5727,
                    arg2: typeof field_5731,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5725
                ) => void) &
                    typeof method_4718
            )(arg0, field_5727, field_5731, field_5714, field_5715, 0, 1 / field_5715, field_5725);
            field_5725[3] = 1;
            arg0.method_430();
        }
        arg0.bindOnscreenFramebuffer(field_5731);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_5726);
        field_5726.method_181(field_5727);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_4716(var1, undefined, field_5719, arg9);
        if (var8) {
            arg0.method_429();
            let var9 = field_5731;
            if (arg3 >= 2) {
                var9 = field_5726;
                field_5726.method_181(field_5728);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_5725[0] = field_5725[1] = field_5725[2] = -1;
            (
                method_4719 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5727,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5725
                ) => void) &
                    typeof method_4719
            )(arg0, field_5727, var9, field_5714, field_5715, field_5725);
            if (arg3 >= 2) {
                field_5725[0] = field_5725[1] = field_5725[2] = 1;
                (
                    method_4719 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_5728,
                        arg2: typeof field_5731,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_5725
                    ) => void) &
                        typeof method_4719
                )(arg0, field_5728, field_5731, field_5714, field_5715, field_5725);
            }
            arg0.method_430();
        }
        arg0.bindOnscreenFramebuffer(field_5731);
        if (!var8) {
            return false;
        }
    } else if (!method_4716(var1, undefined, field_5719, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.field_2335 || (arg6 === ObjCountMode.field_2336 && (arg1!.method_2285() === 1 || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            method_4715(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_1318,
            0xffff00ff,
            511
        );
        arg0.method_429();
        arg0.field_1107.method_485();
        arg0.method_430();
    }
    return true;
};
// 855 obf: bootstrap.fe.E
const field_5733 = [undefined];

// 855 obf: bootstrap.fe.m
const method_4721 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.field_2335 || (arg5 === ObjCountMode.field_2336 && arg1 !== -1)) {
        if (arg1 < field_5716) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_5717) {
            var4 = Math.floor(arg1 / 1e3);
            var3 = 2;
        } else {
            var4 = Math.floor(arg1 / 1e6);
            var3 = 3;
        }

        var1 += Math.pow(2, var2) * var4;
        var2 += 17;
        var1 += Math.pow(2, var2) * var3;
        var2 += 2;
    } else {
        var2 += 19;
    }
    var1 += Math.pow(2, var2) * arg3;
    var2 += 2;
    var1 += Math.pow(2, var2++) * (arg4 !== 0 ? 1 : 0);
    var1 += Math.pow(2, var2++) * (arg2 ? 1 : 0);
    return var1;
};
// 855 obf: bootstrap.fe.b
let field_5734: unknown;
// 855 obf: bootstrap.fe.a
let field_5735: unknown;
// 855 obf: bootstrap.fe.i
let field_5736: unknown;
