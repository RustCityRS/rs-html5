import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { class_101 } from '../../../../../unidentified/class_101';
import type { class_22 } from '../../../../../unidentified/class_22';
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

// 854 obf: bootstrap.boo
export interface Sprite extends Omit<Component, 'method_2694' | 'method_2693' | 'method_302'> {
    // 854 obf: bootstrap.boo._kau
    method_3012(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 854 obf: bootstrap.boo._kaw
    method_3016(): void;

    // 854 obf: bootstrap.boo._kcd
    method_3014(): void;

    // 854 obf: bootstrap.boo._kcf
    method_2699(
        arg0: {
            // 854 obf: bootstrap._jeo
            g4s: () => number;

            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jen
            g4: () => number;
        },
        arg1: number
    ): { field_1551: number; alpha: number };

    // 854 obf: bootstrap.boo._kch
    method_2441(): number;

    // 854 obf: bootstrap.boo._hon
    method_2694(arg0: number): void;

    // 854 obf: bootstrap.boo._kci
    method_3017(): number;

    // 854 obf: bootstrap.boo._kck
    method_3018(arg0: number): void;

    // 854 obf: bootstrap.boo._kcl
    method_3019(): boolean;

    // 854 obf: bootstrap.boo._kcm
    method_3020(arg0: boolean): void;

    // 854 obf: bootstrap.boo._kco
    method_3021(arg0: number): void;

    // 854 obf: bootstrap.boo._kcq
    method_3022(): number;

    // 854 obf: bootstrap.boo._kcs
    method_3023(): number;

    // 854 obf: bootstrap.boo._kcu
    method_3024(arg0: number): void;

    // 854 obf: bootstrap.boo._kcv
    method_3025(): boolean;

    // 854 obf: bootstrap.boo._kcx
    method_3026(arg0: boolean): void;

    // 854 obf: bootstrap.boo._kcz
    method_3027(): boolean;

    // 854 obf: bootstrap.boo._kda
    method_3028(arg0: boolean): void;

    // 854 obf: bootstrap.boo._kdc
    method_3029(arg0: boolean): void;

    // 854 obf: bootstrap.boo._kde
    method_3030(): boolean;

    // 854 obf: bootstrap.boo._kdf
    method_3031(arg0: boolean): void;

    // 854 obf: bootstrap.boo._hol
    method_2693(): number;

    // 854 obf: bootstrap.boo._kdg
    method_3032(arg0: number): void;

    // 854 obf: bootstrap.boo._kdi
    method_3033(): number;

    // 854 obf: bootstrap.boo._kdk
    method_3034(arg0: number): void;

    // 854 obf: bootstrap.boo._kdm
    method_3035(arg0: number): void;

    // 854 obf: bootstrap.boo._kdn
    method_3036(): number;

    // 854 obf: bootstrap.boo._kdp
    method_3037(): boolean;

    // 854 obf: bootstrap.boo._kdr
    method_3038(arg0: boolean): void;

    // 854 obf: bootstrap.boo._kdt
    method_3039(): number;

    // 854 obf: bootstrap.boo._gbc
    method_1927(arg0: unknown): void;

    // 854 obf: bootstrap.boo._kdw
    method_3040(arg0: unknown): void;

    // 854 obf: bootstrap.boo._kdy
    method_3041(arg0: unknown): void;

    // 854 obf: bootstrap.boo._keb
    method_3042(): unknown;

    // 854 obf: bootstrap.boo._kec
    method_3043(): unknown;

    // 854 obf: bootstrap.boo._kee
    method_3044(arg0: number): void;

    // 854 obf: bootstrap.boo._keg
    method_3045(): number;

    // 854 obf: bootstrap.boo._keh
    method_3046(arg0: number): void;

    // 854 obf: bootstrap.boo._kej
    method_3047(): number;

    // 854 obf: bootstrap.boo._kek
    method_3048(arg0: number): void;

    // 854 obf: bootstrap.boo._kel
    method_3049(): number;

    // 854 obf: bootstrap.boo._ken
    method_3050(): number;

    // 854 obf: bootstrap.boo._keo
    method_3051(arg0: number): void;

    // 854 obf: bootstrap.boo._kep
    method_3052(): unknown;

    // 854 obf: bootstrap.boo._keq
    method_3053(arg0: unknown): void;

    // 854 obf: bootstrap.boo._ker
    method_3054(): class_101 | null | undefined;

    // 854 obf: bootstrap.boo._ket
    method_3055(): unknown;

    // 854 obf: bootstrap.boo._kev
    method_3056(): unknown;

    // 854 obf: bootstrap.boo._kex
    method_3057(): void;

    // 854 obf: bootstrap.boo._jl
    method_302(): void;

    // 854 obf: bootstrap.boo._kez
    method_3058(
        arg0: {
            // 854 obf: bootstrap._mhi
            field_1369: { method_755: () => void };

            // 854 obf: bootstrap._mip
            method_325: () => void;

            // 854 obf: bootstrap._miq
            method_324: () => void;

            // 854 obf: bootstrap._mjh
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 854 obf: bootstrap._mhq
            method_1291: () => void;

            // 854 obf: bootstrap._mjl
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 854 obf: bootstrap._mhx
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: bootstrap._mif
            method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap._mhs
            method_1293: () => void;

            // 854 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 854 obf: bootstrap._mjn
            method_326: () => void;
            // 854 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 854 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 854 obf: bootstrap._mhv
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_339: unknown;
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
                arg0: { method_322: () => Texture2D | undefined; method_129: () => void; method_128: () => void } | null
            ) => void;
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_324: () => void;
            method_325: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_326: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_433: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_624: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_606: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_607: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_128: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_129: () => void;
                    method_322: () => Texture2D | undefined;
                } | null
            ) => void;
            method_323: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_320: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_22
    ): unknown;
    // 854 obf: bootstrap.boo._kay
    graphic: number;
    // 854 obf: bootstrap.boo._kaz
    field_3445: number;
    // 854 obf: bootstrap.boo._kba
    field_3446: boolean;
    // 854 obf: bootstrap.boo._kbb
    field_3447: number;
    // 854 obf: bootstrap.boo._kbd
    field_3448: number;
    // 854 obf: bootstrap.boo._kbf
    field_3449: boolean;
    // 854 obf: bootstrap.boo._kbg
    field_3450: boolean;
    // 854 obf: bootstrap.boo._kbh
    field_3451: boolean;
    // 854 obf: bootstrap.boo._kbj
    field_3452: boolean;
    // 854 obf: bootstrap.boo._kbl
    field_3453: number;
    // 854 obf: bootstrap.boo._kbm
    field_3454: number;
    // 854 obf: bootstrap.boo._kbn
    field_3455: number;
    // 854 obf: bootstrap.boo._kbq
    field_3456: boolean;
    // 854 obf: bootstrap.boo._kbs
    field_3457: number;
    // 854 obf: bootstrap.boo._kbt
    field_3458: number;
    // 854 obf: bootstrap.boo._kbv
    field_3459: number;
    // 854 obf: bootstrap.boo._kbx
    field_3460: number;
    // 854 obf: bootstrap.boo._kby
    field_3461: number;
    // 854 obf: bootstrap.boo._kca
    field_3462: number;
    // 854 obf: bootstrap.boo._kcb
    field_3463: number;
    // 854 obf: bootstrap.boo._kcc
    field_3464: { texture: { method_302: () => void } } | undefined;
    // 854 obf: bootstrap.boo._bsn
    field_687: number | undefined;
    // 854 obf: bootstrap.boo._kdu
    field_3465: unknown;
    // 854 obf: bootstrap.boo._kdx
    field_3466: unknown;
    // 854 obf: bootstrap.boo._kdz
    field_3467: unknown;
    // 854 obf: bootstrap.boo._kes
    field_3468:
        | {
              method_587: () => unknown;
              method_586: () => { method_564: (arg0: unknown) => { field_693: unknown } };
              method_571: () => unknown;
              method_302: () => void;
          }
        | undefined;
}

// 854 obf: bootstrap.boo

// Candidate method: _jl = destroy
// Candidate method: _kcf = decodeSpecific

// 854 obf: bootstrap.boo.G
const field_6181 = 36;
// 854 obf: bootstrap.boo.j
const field_6182 = 32;
// 854 obf: bootstrap.boo.u
const field_6183 = 1e5;
// 854 obf: bootstrap.boo.K
const field_6184 = 1e7;
// 854 obf: bootstrap.boo.s
let field_6185: EffectState;
// 854 obf: bootstrap.boo.y
const field_6186 = mat4.create();
// 854 obf: bootstrap.boo.v
const field_6187 = mat4.method_22();
// 854 obf: bootstrap.boo.o
const field_6188 = new ViewTransforms(
    mat4.method_57(16, 16, 512, 512, 50, 0x7fffffff, field_6181, field_6182) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 854 obf: bootstrap.boo.c
const field_6189 = mat3_.method_22();
// 854 obf: bootstrap.boo.I
let field_6190 = new ViewCamera();
field_6190.getViewMatrix(field_6188.viewMatrix);
field_6190.method_1238(field_6188.field_1396);
// 854 obf: bootstrap.boo.I
(field_6190 as typeof field_6190 | undefined) = undefined;
// 854 obf: bootstrap.boo.d
const field_6191 = vec3.create();
// 854 obf: bootstrap.boo.x
const field_6192 = new Float32Array(4);
// 854 obf: bootstrap.boo.n
let field_6193: Framebuffer;
// 854 obf: bootstrap.boo.h
let field_6194: Texture2D;
// 854 obf: bootstrap.boo.e
let field_6195: Texture2D;
// 854 obf: bootstrap.boo.D
let field_6196: {
    // 854 obf: bootstrap._git
    field_441: WebGLBuffer | null;
    // 854 obf: bootstrap._giu
    field_442: WebGLBuffer | null;
};
// 854 obf: bootstrap.boo.r
const field_6197 = mat4.create();
// 854 obf: bootstrap.boo.t
let field_6198: Framebuffer;

// 854 obf: bootstrap.boo.<init>
// 854 obf: bootstrap.boo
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
    this.method_3016();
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
    // 854 obf: bootstrap.boo.<init>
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

    // 854 obf: bootstrap.boo.<init>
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
    // 854 obf: bootstrap.boo.prototype
    prototype: Pick<
        Sprite,
        | 'method_3012'
        | 'method_3016'
        | 'method_3014'
        | 'method_2699'
        | 'method_2441'
        | 'method_2694'
        | 'method_3017'
        | 'method_3018'
        | 'method_3019'
        | 'method_3020'
        | 'method_3021'
        | 'method_3022'
        | 'method_3023'
        | 'method_3024'
        | 'method_3025'
        | 'method_3026'
        | 'method_3027'
        | 'method_3028'
        | 'method_3029'
        | 'method_3030'
        | 'method_3031'
        | 'method_2693'
        | 'method_3032'
        | 'method_3033'
        | 'method_3034'
        | 'method_3035'
        | 'method_3036'
        | 'method_3037'
        | 'method_3038'
        | 'method_3039'
        | 'method_1927'
        | 'method_3040'
        | 'method_3041'
        | 'method_3042'
        | 'method_3043'
        | 'method_3044'
        | 'method_3045'
        | 'method_3046'
        | 'method_3047'
        | 'method_3048'
        | 'method_3049'
        | 'method_3050'
        | 'method_3051'
        | 'method_3052'
        | 'method_3053'
        | 'method_3054'
        | 'method_3055'
        | 'method_3056'
        | 'method_3057'
        | 'method_302'
        | 'method_3058'
    >;
};
BrowserRuntime.method_15(Component, Sprite);
// 854 obf: bootstrap.boo
class SpriteMethods {
    // 854 obf: bootstrap.boo._kau
    method_3012(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2620(arg0, arg1, arg2, arg3, arg4);
    }

    // 854 obf: bootstrap.boo._kaw
    method_3016(this: Sprite): void {
        this.graphic = -1;
        this.field_3445 = 0;
        this.field_3446 = false;
        this.field_3447 = 0;
        this.field_3448 = 0;
        this.field_3449 = false;
        this.field_3450 = false;
        this.field_3451 = false;
        this.field_3452 = false;
        this.field_3453 = -1;
        this.field_3454 = 0;
        this.field_3455 = ObjCountMode.field_3444;
        this.field_3456 = false;
        this.field_3457 = -1;
        this.field_3458 = 0;
        this.field_3459 = 0;
        this.field_3460 = 0;
        this.field_3461 = 0;
        this.field_3462 = 0;
        this.field_3463 = -1;
        this.field_3464 = undefined;
        this.field_687 = undefined;
        this.method_3057();
    }

    // 854 obf: bootstrap.boo._kcd
    method_3014(this: Sprite): void {
        this.method_3016();
        this.method_2621();
    }

    // 854 obf: bootstrap.boo._kcf
    method_2699(
        this: Sprite,
        arg0: {
            // 854 obf: bootstrap._jeo
            g4s: () => number;

            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jen
            g4: () => number;
        },
        arg1: number
    ): { field_1551: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_3445 = arg0.method_112();
        const var1 = arg0.g1();
        this.field_3446 = (var1 & 1) !== 0;
        this.field_3451 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_3447 = arg0.g1();
        this.field_3448 = arg0.g4();
        this.field_3449 = arg0.g1() === 1;
        this.field_3450 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_3452 = arg0.g1() === 1;
        }
        return {
            field_1551: var3,
            alpha: var2
        };
    }

    // 854 obf: bootstrap.boo._kch
    method_2441(this: Sprite): number {
        return this.graphic;
    }

    // 854 obf: bootstrap.boo._hon
    method_2694(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_687 = undefined;
    }

    // 854 obf: bootstrap.boo._kci
    method_3017(this: Sprite): number {
        return this.field_3445;
    }

    // 854 obf: bootstrap.boo._kck
    method_3018(this: Sprite, arg0: number): void {
        this.field_3445 = arg0;
    }

    // 854 obf: bootstrap.boo._kcl
    method_3019(this: Sprite): boolean {
        return this.field_3446;
    }

    // 854 obf: bootstrap.boo._kcm
    method_3020(this: Sprite, arg0: boolean): void {
        this.field_3446 = arg0;
    }

    // 854 obf: bootstrap.boo._kco
    method_3021(this: Sprite, arg0: number): void {
        this.field_3447 = arg0;
        this.field_687 = undefined;
    }

    // 854 obf: bootstrap.boo._kcq
    method_3022(this: Sprite): number {
        return this.field_3447;
    }

    // 854 obf: bootstrap.boo._kcs
    method_3023(this: Sprite): number {
        return this.field_3448;
    }

    // 854 obf: bootstrap.boo._kcu
    method_3024(this: Sprite, arg0: number): void {
        this.field_3448 = arg0;
        this.field_687 = undefined;
    }

    // 854 obf: bootstrap.boo._kcv
    method_3025(this: Sprite): boolean {
        return this.field_3449;
    }

    // 854 obf: bootstrap.boo._kcx
    method_3026(this: Sprite, arg0: boolean): void {
        this.field_3449 = arg0;
    }

    // 854 obf: bootstrap.boo._kcz
    method_3027(this: Sprite): boolean {
        return this.field_3450;
    }

    // 854 obf: bootstrap.boo._kda
    method_3028(this: Sprite, arg0: boolean): void {
        this.field_3450 = arg0;
    }

    // 854 obf: bootstrap.boo._kdc
    method_3029(this: Sprite, arg0: boolean): void {
        this.field_3451 = arg0;
        this.field_687 = undefined;
    }

    // 854 obf: bootstrap.boo._kde
    method_3030(this: Sprite): boolean {
        return this.field_3452;
    }

    // 854 obf: bootstrap.boo._kdf
    method_3031(this: Sprite, arg0: boolean): void {
        this.field_3452 = arg0;
    }

    // 854 obf: bootstrap.boo._hol
    method_2693(this: Sprite): number {
        return this.field_3453;
    }

    // 854 obf: bootstrap.boo._kdg
    method_3032(this: Sprite, arg0: number): void {
        this.field_3453 = arg0;
    }

    // 854 obf: bootstrap.boo._kdi
    method_3033(this: Sprite): number {
        return this.field_3454;
    }

    // 854 obf: bootstrap.boo._kdk
    method_3034(this: Sprite, arg0: number): void {
        this.field_3454 = arg0;
    }

    // 854 obf: bootstrap.boo._kdm
    method_3035(this: Sprite, arg0: number): void {
        this.field_3455 = arg0;
    }

    // 854 obf: bootstrap.boo._kdn
    method_3036(this: Sprite): number {
        return this.field_3455;
    }

    // 854 obf: bootstrap.boo._kdp
    method_3037(this: Sprite): boolean {
        return this.field_3456;
    }

    // 854 obf: bootstrap.boo._kdr
    method_3038(this: Sprite, arg0: boolean): void {
        this.field_3456 = arg0;
    }

    // 854 obf: bootstrap.boo._kdt
    method_3039(this: Sprite): number {
        return this.field_3457;
    }

    // 854 obf: bootstrap.boo._gbc
    method_1927(this: Sprite, arg0: unknown): void {
        this.field_3465 = arg0;
    }

    // 854 obf: bootstrap.boo._kdw
    method_3040(this: Sprite, arg0: unknown): void {
        this.field_3466 = arg0;
    }

    // 854 obf: bootstrap.boo._kdy
    method_3041(this: Sprite, arg0: unknown): void {
        this.field_3467 = arg0;
    }

    // 854 obf: bootstrap.boo._keb
    method_3042(this: Sprite): unknown {
        return this.field_3466;
    }

    // 854 obf: bootstrap.boo._kec
    method_3043(this: Sprite): unknown {
        return this.field_3467;
    }

    // 854 obf: bootstrap.boo._kee
    method_3044(this: Sprite, arg0: number): void {
        this.field_3460 = arg0;
    }

    // 854 obf: bootstrap.boo._keg
    method_3045(this: Sprite): number {
        return this.field_3460;
    }

    // 854 obf: bootstrap.boo._keh
    method_3046(this: Sprite, arg0: number): void {
        this.field_3461 = arg0;
    }

    // 854 obf: bootstrap.boo._kej
    method_3047(this: Sprite): number {
        return this.field_3461;
    }

    // 854 obf: bootstrap.boo._kek
    method_3048(this: Sprite, arg0: number): void {
        this.field_3462 = arg0;
    }

    // 854 obf: bootstrap.boo._kel
    method_3049(this: Sprite): number {
        return this.field_3462;
    }

    // 854 obf: bootstrap.boo._ken
    method_3050(this: Sprite): number {
        return this.field_3463;
    }

    // 854 obf: bootstrap.boo._keo
    method_3051(this: Sprite, arg0: number): void {
        this.field_3463 = arg0;
    }

    // 854 obf: bootstrap.boo._kep
    method_3052(this: Sprite): unknown {
        return this.field_3464;
    }

    // 854 obf: bootstrap.boo._keq
    method_3053(this: Sprite, arg0: unknown): void {
        this.field_3464 = arg0 as { texture: { method_302: () => void } } | undefined;
    }

    // 854 obf: bootstrap.boo._ker
    method_3054(this: Sprite):
        | {
              method_587: () => unknown;
              method_586: () => { method_564: (arg0: unknown) => { field_693: unknown } };
              method_571: () => unknown;
              method_302: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_687 === undefined) {
            this.method_3057();
            this.field_687 = this.graphic + ((this.field_3451 ? 1 : 0) << 16) + (this.field_3447 << 17) + this.field_3448 * Math.pow(2, 19);
        }
        if (this.field_3468 === undefined) {
            this.field_3468 = RGBAImage.method_578(this.field_687) as
                | {
                      method_587: () => unknown;
                      method_586: () => { method_564: (arg0: unknown) => { field_693: unknown } };
                      method_571: () => unknown;
                      method_302: () => void;
                  }
                | undefined;
        }
        if (this.field_3468!.method_587()) {
            return this.field_3468;
        } else {
            return null;
        }
    }

    // 854 obf: bootstrap.boo._ket
    method_3055(this: Sprite): unknown {
        if (this.field_3468 === undefined) {
            this.method_3054();
            if (this.field_3468 === undefined) {
                return null;
            }
        }
        if (!this.field_3468.method_587()) {
            return null;
        }
        const var1 = this.field_3468.method_586();
        const var2 = var1.method_564(this.field_3468.method_571());
        return var2.field_693;
    }

    // 854 obf: bootstrap.boo._kev
    method_3056(this: Sprite): unknown {
        if (this.field_3468 === undefined) {
            this.method_3054();
            if (this.field_3468 === undefined) {
                return null;
            }
        }
        if (!this.field_3468.method_587()) {
            return null;
        }
        const var1 = this.field_3468.method_586();
        const var2 = var1.method_564(this.field_3468.method_571());
        return (var2 as typeof var2 & { field_694: unknown }).field_694;
    }

    // 854 obf: bootstrap.boo._kex
    method_3057(this: Sprite): void {
        if (this.field_3468 !== undefined) {
            this.field_3468.method_302();
            this.field_3468 = undefined;
        }
    }

    // 854 obf: bootstrap.boo._jl
    method_302(this: Sprite): void {
        this.method_3057();
        if (this.field_3464 !== undefined && this.field_3464 !== null) {
            this.field_3464.texture.method_302();
        }
        this.field_3464 = undefined;
    }

    // 854 obf: bootstrap.boo._kez
    method_3058(
        this: Sprite,
        arg0: {
            // 854 obf: bootstrap._mhi
            field_1369: { method_755: () => void };

            // 854 obf: bootstrap._mip
            method_325: () => void;

            // 854 obf: bootstrap._miq
            method_324: () => void;

            // 854 obf: bootstrap._mjh
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 854 obf: bootstrap._mhq
            method_1291: () => void;

            // 854 obf: bootstrap._mjl
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 854 obf: bootstrap._mhx
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: bootstrap._mif
            method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap._mhs
            method_1293: () => void;

            // 854 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 854 obf: bootstrap._mjn
            method_326: () => void;
            // 854 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 854 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 854 obf: bootstrap._mhv
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_339: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_322: () => unknown; method_129: () => void; method_128: () => void } | null) => void;
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_324: () => void;
            method_325: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_326: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_433: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_624: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_606: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_607: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_128: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_129: () => void;
                    method_322: () => unknown;
                } | null
            ) => void;
            method_323: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_320: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_22
    ): unknown {
        let var1: {
            // 854 obf: bootstrap.texture
            texture: undefined;
            // 854 obf: bootstrap._gir
            field_572: number | undefined;
            // 854 obf: bootstrap._gis
            field_573: number | undefined;
            // 854 obf: bootstrap._bsr
            field_689: { left: number; field_684: number; top: number; field_685: number };
        };

        const var2 = (this.method_2622() as { method_3059: () => unknown }).method_3059();
        if (!this.method_3037()) {
            arg3 = undefined;
        }
        if (field_6201 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_6201) {
            (var2 as { method_64: () => void }).method_64();
        }
        if (field_6202 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_6202) {
            (var2 as { method_64: () => void }).method_64();
        }
        if (field_6203 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_6203) {
            (var2 as { method_64: () => void }).method_64();
        }
        const var3 = this.method_3022();
        const var4 = 255 | (this.method_3023() << 8);
        const var5 = this.method_3036();
        const var6 = method_4871(this.method_2693(), this.method_3033(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 854 obf: bootstrap.texture
                        texture: undefined;
                        // 854 obf: bootstrap._gir
                        field_572: number | undefined;
                        // 854 obf: bootstrap._gis
                        field_573: number | undefined;
                        // 854 obf: bootstrap._bsr
                        field_689: { left: number; field_684: number; top: number; field_685: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_3033();
        let var8 = arg2.method_1522(Js5ConfigGroup_.field_597.field_587, this.method_2693());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { method_3060: (arg0: number) => unknown }).method_3060(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_2067: (
                    arg0: {
                        // 854 obf: bootstrap._mhi
                        field_1369: { method_755: () => void };

                        // 854 obf: bootstrap._mip
                        method_325: () => void;

                        // 854 obf: bootstrap._miq
                        method_324: () => void;

                        // 854 obf: bootstrap._mjh
                        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 854 obf: bootstrap._mhq
                        method_1291: () => void;

                        // 854 obf: bootstrap._mjl
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 854 obf: bootstrap._mhx
                        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 854 obf: bootstrap._mif
                        method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 854 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 854 obf: bootstrap._mhs
                        method_1293: () => void;

                        // 854 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 854 obf: bootstrap._mjn
                        method_326: () => void;
                        // 854 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 854 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 854 obf: bootstrap._mhv
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_2067(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_935: () => unknown }).method_935();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { method_3061: () => number }).method_3061() !== -1) {
            var11 = (var8 as typeof var8 & { method_3062: () => number }).method_3062();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_3063: () => number }).method_3063() !== -1) {
            var11 = (var8 as typeof var8 & { method_3064: () => number }).method_3064();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_3065: () => number }).method_3065() !== -1) {
            var11 = (var8 as typeof var8 & { method_3066: () => number }).method_3066();
        } else if ((var8 as typeof var8 & { method_3067: () => number }).method_3067() !== -1) {
            var11 = (var8 as typeof var8 & { method_3068: () => number }).method_3068();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.method_1522(Js5ConfigGroup_.field_597.field_587, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.method_3060(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_2067 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_935: () => boolean }) &
                    typeof ObjType.prototype.method_2067
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_935() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_6185 === undefined) {
            field_6185 = EffectState({
                field_261: arg0,
                js5ResourceProvider: arg1
            });
            (field_6185.method_689 as ((arg0: number[], arg1: number) => void) & typeof field_6185.method_689)([0.6, 0.6, 0.6], 0);
            (field_6185.method_690 as ((arg0: number[], arg1: number) => void) & typeof field_6185.method_690)([0.5, 0.5, 0.5], 0);
            (field_6185.method_692 as ((arg0: number[], arg1: number) => void) & typeof field_6185.method_692)([-50, 10, -50], 0);
            (field_6185.method_688 as ((arg0: number[], arg1: number) => void) & typeof field_6185.method_688)([0, 0, 0, 0], 0);
        }
        arg0.field_1369.method_755();
        arg0.method_325();
        method_4862(arg0, field_6185);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_4870(arg0, var13, var7, var3, var4, false, ObjCountMode.field_3442, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_4870 as ((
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
                    typeof method_4870
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_4870(arg0, var13, 10, 1, 0, true, ObjCountMode.field_3442, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.method_324();
        const var16 = (
            method_4863 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_572: undefined;
                field_573: undefined;
            }) &
                typeof method_4863
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_572: var16.field_572,
            field_573: var16.field_573,
            field_689: {
                left: 0,
                field_684: 0,
                top: 0,
                field_685: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 854 obf: bootstrap.texture
                        texture: undefined;
                        // 854 obf: bootstrap._gir
                        field_572: number | undefined;
                        // 854 obf: bootstrap._gis
                        field_573: number | undefined;
                        // 854 obf: bootstrap._bsr
                        field_689: { left: number; field_684: number; top: number; field_685: number };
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

// 854 obf: bootstrap.boo.i
const method_4862 = (
    arg0: {
        // 854 obf: bootstrap._mjh
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 854 obf: bootstrap._mhq
        method_1291: () => void;

        // 854 obf: bootstrap._mjl
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 854 obf: bootstrap._mhx
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 854 obf: bootstrap._mif
        method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_6198 === undefined) {
        field_6198 = arg0.method_320(field_6181, field_6182, true, false, false);
        field_6198.method_129();
        var1 = true;
    }
    arg0.method_1291();
    arg0.bindOnscreenFramebuffer(field_6198);
    EffectManager.method_704(arg1);
    arg0.method_323(0, 0, field_6181, field_6182);
    arg0.method_432(0, 0, field_6181, field_6182);
    if (!var1) {
        field_6198.method_1274();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 854 obf: bootstrap.boo.A
const field_6199 = {
    // 854 obf: bootstrap.boo.texture
    texture: undefined,
    // 854 obf: bootstrap.boo.width
    width: undefined as number | undefined,
    // 854 obf: bootstrap.boo.height
    height: undefined as number | undefined,
    // 854 obf: bootstrap.boo._gir
    field_572: undefined as number | undefined,
    // 854 obf: bootstrap.boo._gis
    field_573: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_572: number; field_573: number };

// 854 obf: bootstrap.boo.g
const method_4863 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.method_1293();
    (
        EffectManager.method_704 as ((arg0: null) => void) & typeof EffectManager.method_704 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_704)
    )(EffectManager.method_702());
    field_6199.texture = field_6198.method_322();
    field_6199.width = field_6198.getWidth();
    field_6199.height = field_6198.getHeight();
    field_6199.field_572 = 1;
    field_6199.field_573 = 1;
    return field_6199;
};

// 854 obf: bootstrap.boo.C
const method_4864 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 854 obf: bootstrap.boo.H
const method_4865 = (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap.id
        id: number;
    },
    arg2: class_22
): string => {
    if (arg0 < field_6183) {
        return method_4864(arg2.method_2947()) + arg0 + '</col>';
    }
    if (arg0 < field_6184) {
        return method_4864(arg2.method_2948()) + Math.floor(arg0 / 1e3) + LocalisedText.field_2159[arg1.id] + '</col>';
    }
    return method_4864(arg2.method_2949()) + Math.floor(arg0 / 1e6) + LocalisedText.field_2157[arg1.id] + '</col>';
};

// 854 obf: bootstrap.boo.J
const method_4866 = (
    arg0: {
        method_755: (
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
) => arg0.method_755(arg3, field_6188, arg2, field_6189, undefined, false, undefined, arg1);

// 854 obf: bootstrap.boo.L
const method_4867 = (
    arg0: {
        // 854 obf: bootstrap._mjl
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 854 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 854 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 854 obf: bootstrap._mhx
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 854 obf: bootstrap._mhv
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 854 obf: bootstrap._git
        field_441: WebGLBuffer | null;
        // 854 obf: bootstrap._giu
        field_442: WebGLBuffer | null;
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
    arg0.method_323(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_441);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_442);
    arg0.gl.uniformMatrix4fv(arg1.method_274(ShaderElement.field_101.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.method_276(ShaderElement.field_220.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.method_276(ShaderElement.field_227.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 854 obf: bootstrap.boo.F
const method_4868 = (
    arg0: {
        // 854 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 854 obf: bootstrap._mjn
        method_326: () => void;

        // 854 obf: bootstrap._mjl
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 854 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 854 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 854 obf: bootstrap._mhx
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 854 obf: bootstrap._mhv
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
    const var1 = ShaderManager.method_259(ShaderType.field_388.id, undefined);
    ShaderManager.method_288(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_254, arg1.method_130(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_148.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_178.id),
        arg5,
        arg6
    );
    var1.method_133(ShaderElement.field_179, arg7);
    method_4867(arg0, var1, arg2, arg3, arg4, field_6197, field_6196, false);
    arg0.method_326();
};

// 854 obf: bootstrap.boo.m
const method_4869 = (
    arg0: {
        // 854 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 854 obf: bootstrap._mjn
        method_326: () => void;

        // 854 obf: bootstrap._mjl
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 854 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 854 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 854 obf: bootstrap._mhx
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 854 obf: bootstrap._mhv
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.method_259(ShaderType.field_389.id, undefined);
    ShaderManager.method_288(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_254, arg1.method_130(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_148.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_181.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_182.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_274: (arg0: number) => WebGLUniformLocation | null }).method_274(ShaderElement.field_183.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_4867(arg0, var1, arg2, arg3, arg4, field_6197, field_6196, false);
    arg0.method_326();
};

// 854 obf: bootstrap.boo.z
const method_4870 = (
    arg0: {
        // 854 obf: bootstrap._mjh
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 854 obf: bootstrap._mjl
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 854 obf: bootstrap._miq
        method_324: () => void;

        // 854 obf: bootstrap._mip
        method_325: () => void;
        // 854 obf: bootstrap._mhi
        field_1369: { method_755: () => void };

        // 854 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 854 obf: bootstrap._mjn
        method_326: () => void;
        // 854 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 854 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 854 obf: bootstrap._mhx
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 854 obf: bootstrap._mhv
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
        // 854 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: class_22
): boolean => {
    const var1 = (
        arg1!.method_2067 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            method_89: () => { method_60: () => number[] };
            method_755: (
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
            typeof ObjType.prototype.method_2067
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('1335 ');
    }
    let var2 = arg1!.method_3069();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.field_983;
    const var3 = var1.method_89();
    const var4 = arg1!.method_3070();
    const var5 = arg1!.method_3071();
    const var6 = var5[1] << MapConstants.field_983;
    field_6191[0] = var5[0] << MapConstants.field_983;
    field_6191[1] = -(var3.method_60()[1] / 2 + var6);
    field_6191[2] = var6;
    mat4.method_49(field_6187, -AngleConversion.method_1849(var4[0]), field_6186);
    mat4.translate(field_6186, field_6191);
    mat4.method_50(field_6186, AngleConversion.method_1849(var4[1]));
    mat4.method_51(field_6186, AngleConversion.method_1849(var4[2]));
    field_6186[14] += var2;
    if (field_6193 === undefined) {
        field_6193 = arg0.method_320(field_6181, field_6182, true, false, false);
        field_6193.method_129();
        arg0.bindOnscreenFramebuffer(field_6193);
        field_6195 = field_6193.method_322()!;
        field_6195.method_129();
        field_6193.method_1274();
        field_6194 = field_6193.method_322()!;
        field_6194.method_129();
        field_6196 = QuadBuffers.method_319(arg0, 0, 0, field_6181, field_6182);
        mat4.ortho(0, field_6181, 0, field_6182, 0.1, 5e3, field_6197);
    }
    field_6192[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_6193);
        field_6193.method_428(field_6194);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_6192[0] = field_6192[1] = field_6192[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_4866(var1, field_6192, field_6186, arg9);
        if (var7) {
            arg0.method_324();
            field_6193.method_428(field_6195);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_6192[0] = field_6192[1] = field_6192[2] = arg3 === 2 ? 1 : 0;
            (
                method_4869 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6194,
                    arg2: typeof field_6193,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_6192
                ) => void) &
                    typeof method_4869
            )(arg0, field_6194, field_6193, field_6181, field_6182, field_6192);
            field_6193.method_428(field_6194);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_6192[0] = field_6192[1] = field_6192[2] = 1;
            field_6192[3] = 0.5;
            (
                method_4868 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6195,
                    arg2: typeof field_6193,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_6192
                ) => void) &
                    typeof method_4868
            )(arg0, field_6195, field_6193, field_6181, field_6182, 1 / field_6182, 0, field_6192);
            (
                method_4868 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6194,
                    arg2: typeof field_6198,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_6192
                ) => void) &
                    typeof method_4868
            )(arg0, field_6194, field_6198, field_6181, field_6182, 0, 1 / field_6182, field_6192);
            field_6192[3] = 1;
            arg0.method_325();
        }
        arg0.bindOnscreenFramebuffer(field_6198);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_6193);
        field_6193.method_428(field_6194);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_4866(var1, undefined, field_6186, arg9);
        if (var8) {
            arg0.method_324();
            let var9 = field_6198;
            if (arg3 >= 2) {
                var9 = field_6193;
                field_6193.method_428(field_6195);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_6192[0] = field_6192[1] = field_6192[2] = -1;
            (
                method_4869 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6194,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_6192
                ) => void) &
                    typeof method_4869
            )(arg0, field_6194, var9, field_6181, field_6182, field_6192);
            if (arg3 >= 2) {
                field_6192[0] = field_6192[1] = field_6192[2] = 1;
                (
                    method_4869 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_6195,
                        arg2: typeof field_6198,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_6192
                    ) => void) &
                        typeof method_4869
                )(arg0, field_6195, field_6198, field_6181, field_6182, field_6192);
            }
            arg0.method_325();
        }
        arg0.bindOnscreenFramebuffer(field_6198);
        if (!var8) {
            return false;
        }
    } else if (!method_4866(var1, undefined, field_6186, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.field_3443 || (arg6 === ObjCountMode.field_3444 && (arg1!.method_3072() === 1 || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            method_4865(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_1370,
            0xffff00ff,
            511
        );
        arg0.method_324();
        arg0.field_1369.method_755();
        arg0.method_325();
    }
    return true;
};
// 854 obf: bootstrap.boo.E
const field_6200 = [undefined];

// 854 obf: bootstrap.boo.q
const method_4871 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.field_3443 || (arg5 === ObjCountMode.field_3444 && arg1 !== -1)) {
        if (arg1 < field_6183) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_6184) {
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
// 854 obf: bootstrap.boo.b
let field_6201: unknown;
// 854 obf: bootstrap.boo.a
let field_6202: unknown;
// 854 obf: bootstrap.boo.k
let field_6203: unknown;
