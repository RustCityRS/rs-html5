import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { class_73 } from '../../../../../unidentified/class_73';
import type { class_80 } from '../../../../../unidentified/class_80';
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

// 789 obf: bootstrap.bil
export interface Sprite extends Omit<Component, 'method_2115' | 'method_2123' | 'method_135'> {
    // 789 obf: bootstrap.bil._jta
    method_3058(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 789 obf: bootstrap.bil._jtb
    method_3059(): void;

    // 789 obf: bootstrap.bil._jul
    method_3060(): void;

    // 789 obf: bootstrap.bil._jun
    method_2629(
        arg0: {
            // 789 obf: bootstrap._ivv
            g4s: () => number;

            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivt
            g4: () => number;
        },
        arg1: number
    ): { field_3034: number; alpha: number };

    // 789 obf: bootstrap.bil._jup
    method_1871(): number;

    // 789 obf: bootstrap.bil._hkr
    method_2115(arg0: number): void;

    // 789 obf: bootstrap.bil._juq
    method_3061(): number;

    // 789 obf: bootstrap.bil._jus
    method_3062(arg0: number): void;

    // 789 obf: bootstrap.bil._jut
    method_3063(): boolean;

    // 789 obf: bootstrap.bil._juv
    method_3064(arg0: boolean): void;

    // 789 obf: bootstrap.bil._juw
    method_3065(arg0: number): void;

    // 789 obf: bootstrap.bil._jux
    method_3066(): number;

    // 789 obf: bootstrap.bil._juy
    method_3067(): number;

    // 789 obf: bootstrap.bil._jva
    method_3068(arg0: number): void;

    // 789 obf: bootstrap.bil._jvb
    method_3069(): boolean;

    // 789 obf: bootstrap.bil._jvd
    method_3070(arg0: boolean): void;

    // 789 obf: bootstrap.bil._jve
    method_3071(): boolean;

    // 789 obf: bootstrap.bil._jvf
    method_3072(arg0: boolean): void;

    // 789 obf: bootstrap.bil._jvg
    method_3073(arg0: boolean): void;

    // 789 obf: bootstrap.bil._jvh
    method_3074(): boolean;

    // 789 obf: bootstrap.bil._jvi
    method_2142(arg0: boolean): void;

    // 789 obf: bootstrap.bil._hkq
    method_2123(): number;

    // 789 obf: bootstrap.bil._jvk
    method_2131(arg0: number): void;

    // 789 obf: bootstrap.bil._jvl
    method_3075(): number;

    // 789 obf: bootstrap.bil._jvn
    method_2132(arg0: number): void;

    // 789 obf: bootstrap.bil._jvp
    method_3076(arg0: number): void;

    // 789 obf: bootstrap.bil._jvq
    method_3077(): number;

    // 789 obf: bootstrap.bil._jvr
    method_3078(): boolean;

    // 789 obf: bootstrap.bil._jvs
    method_3079(arg0: boolean): void;

    // 789 obf: bootstrap.bil._jvu
    method_3080(): number;

    // 789 obf: bootstrap.bil._fzx
    method_3081(arg0: unknown): void;

    // 789 obf: bootstrap.bil._jvx
    method_3082(arg0: unknown): void;

    // 789 obf: bootstrap.bil._jvz
    method_3083(arg0: unknown): void;

    // 789 obf: bootstrap.bil._jwd
    method_3084(): unknown;

    // 789 obf: bootstrap.bil._jwf
    method_3085(): unknown;

    // 789 obf: bootstrap.bil._jwg
    method_3086(arg0: number): void;

    // 789 obf: bootstrap.bil._jwh
    method_3087(): number;

    // 789 obf: bootstrap.bil._jwi
    method_3088(arg0: number): void;

    // 789 obf: bootstrap.bil._jwj
    method_3089(): number;

    // 789 obf: bootstrap.bil._jwl
    method_3090(arg0: number): void;

    // 789 obf: bootstrap.bil._jwm
    method_3091(): number;

    // 789 obf: bootstrap.bil._jwn
    method_3092(): number;

    // 789 obf: bootstrap.bil._jwo
    method_2137(arg0: number): void;

    // 789 obf: bootstrap.bil._jwq
    method_3093(): class_73 | null | undefined;

    // 789 obf: bootstrap.bil._jwt
    method_3094(): unknown;

    // 789 obf: bootstrap.bil._jwu
    method_3095(): unknown;

    // 789 obf: bootstrap.bil._jww
    method_3096(): void;

    // 789 obf: bootstrap.bil._jc
    method_135(): void;

    // 789 obf: bootstrap.bil._jwy
    method_3097(
        arg0: {
            // 789 obf: bootstrap._lxa
            field_928: { method_870: () => void };

            // 789 obf: bootstrap._lyc
            method_512: () => void;

            // 789 obf: bootstrap._lyd
            method_510: () => void;

            // 789 obf: bootstrap._lyp
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 789 obf: bootstrap._lxg
            method_927: () => void;

            // 789 obf: bootstrap._lyt
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 789 obf: bootstrap._lxm
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 789 obf: bootstrap._lxt
            method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap._lxi
            method_928: () => void;

            // 789 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 789 obf: bootstrap._lyv
            method_511: () => void;
            // 789 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 789 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 789 obf: bootstrap._lxl
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_185: unknown;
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
                arg0: { method_518: () => Texture2D | undefined; method_166: () => void; method_167: () => void } | null
            ) => void;
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_510: () => void;
            method_512: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_511: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_194: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_592: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_641: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_642: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_167: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_166: () => void;
                    method_518: () => Texture2D | undefined;
                } | null
            ) => void;
            method_248: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_188: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_80
    ): unknown;
    // 789 obf: bootstrap.bil._jtd
    graphic: number;
    // 789 obf: bootstrap.bil._jte
    field_3359: number;
    // 789 obf: bootstrap.bil._jtg
    field_3360: boolean;
    // 789 obf: bootstrap.bil._jti
    field_3361: number;
    // 789 obf: bootstrap.bil._jtj
    field_3362: number;
    // 789 obf: bootstrap.bil._jtk
    field_3363: boolean;
    // 789 obf: bootstrap.bil._jtm
    field_3364: boolean;
    // 789 obf: bootstrap.bil._jto
    field_3365: boolean;
    // 789 obf: bootstrap.bil._jtq
    field_3366: boolean;
    // 789 obf: bootstrap.bil._jts
    field_3367: number;
    // 789 obf: bootstrap.bil._jtu
    field_3368: number;
    // 789 obf: bootstrap.bil._jtw
    field_3369: number;
    // 789 obf: bootstrap.bil._jty
    field_3370: boolean;
    // 789 obf: bootstrap.bil._jua
    field_3371: number;
    // 789 obf: bootstrap.bil._juc
    field_3372: number;
    // 789 obf: bootstrap.bil._jud
    field_3373: number;
    // 789 obf: bootstrap.bil._juf
    field_3374: number;
    // 789 obf: bootstrap.bil._juh
    field_3375: number;
    // 789 obf: bootstrap.bil._juj
    field_3376: number;
    // 789 obf: bootstrap.bil._juk
    field_3377: number;
    // 789 obf: bootstrap.bil._bsd
    field_311: number | undefined;
    // 789 obf: bootstrap.bil._jvw
    field_3378: unknown;
    // 789 obf: bootstrap.bil._jvy
    field_3379: unknown;
    // 789 obf: bootstrap.bil._jwb
    field_3380: unknown;
    // 789 obf: bootstrap.bil._jws
    field_3381:
        | {
              method_856: () => unknown;
              method_824: () => { method_237: (arg0: unknown) => { field_317: unknown } };
              method_249: () => unknown;
              method_135: () => void;
          }
        | undefined;
}

// 789 obf: bootstrap.bil

// Candidate method: _jun = decodeSpecific

// 789 obf: bootstrap.bil.F
const field_5966 = 36;
// 789 obf: bootstrap.bil.f
const field_5967 = 32;
// 789 obf: bootstrap.bil.r
const field_5968 = 1e5;
// 789 obf: bootstrap.bil.J
const field_5969 = 1e7;
// 789 obf: bootstrap.bil.n
let field_5970: EffectState;
// 789 obf: bootstrap.bil.u
const field_5971 = mat4.create();
// 789 obf: bootstrap.bil.A
const field_5972 = mat4.method_369();
// 789 obf: bootstrap.bil.v
const field_5973 = new ViewTransforms(
    mat4.method_431(16, 16, 512, 512, 50, 0x7fffffff, field_5966, field_5967) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 789 obf: bootstrap.bil.s
const field_5974 = mat3_.method_369();
// 789 obf: bootstrap.bil.H
let field_5975 = new ViewCamera();
field_5975.getViewMatrix(field_5973.field_943);
field_5975.method_563(field_5973.field_944);
// 789 obf: bootstrap.bil.H
(field_5975 as typeof field_5975 | undefined) = undefined;
// 789 obf: bootstrap.bil.c
const field_5976 = vec3.create();
// 789 obf: bootstrap.bil.t
const field_5977 = new Float32Array(4);
// 789 obf: bootstrap.bil.i
let field_5978: Framebuffer;
// 789 obf: bootstrap.bil.e
let field_5979: Texture2D;
// 789 obf: bootstrap.bil.d
let field_5980: Texture2D;
// 789 obf: bootstrap.bil.C
let field_5981: {
    // 789 obf: bootstrap._gfy
    field_704: WebGLBuffer | null;
    // 789 obf: bootstrap._gfz
    field_705: WebGLBuffer | null;
};
// 789 obf: bootstrap.bil.k
const field_5982 = mat4.create();
// 789 obf: bootstrap.bil.q
let field_5983: Framebuffer;

// 789 obf: bootstrap.bil.<init>
// 789 obf: bootstrap.bil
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
    this.method_3059();
    (
        BrowserRuntime.method_36 as (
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
    // 789 obf: bootstrap.bil.<init>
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

    // 789 obf: bootstrap.bil.<init>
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
    // 789 obf: bootstrap.bil.prototype
    prototype: Pick<
        Sprite,
        | 'method_3058'
        | 'method_3059'
        | 'method_3060'
        | 'method_2629'
        | 'method_1871'
        | 'method_2115'
        | 'method_3061'
        | 'method_3062'
        | 'method_3063'
        | 'method_3064'
        | 'method_3065'
        | 'method_3066'
        | 'method_3067'
        | 'method_3068'
        | 'method_3069'
        | 'method_3070'
        | 'method_3071'
        | 'method_3072'
        | 'method_3073'
        | 'method_3074'
        | 'method_2142'
        | 'method_2123'
        | 'method_2131'
        | 'method_3075'
        | 'method_2132'
        | 'method_3076'
        | 'method_3077'
        | 'method_3078'
        | 'method_3079'
        | 'method_3080'
        | 'method_3081'
        | 'method_3082'
        | 'method_3083'
        | 'method_3084'
        | 'method_3085'
        | 'method_3086'
        | 'method_3087'
        | 'method_3088'
        | 'method_3089'
        | 'method_3090'
        | 'method_3091'
        | 'method_3092'
        | 'method_2137'
        | 'method_3093'
        | 'method_3094'
        | 'method_3095'
        | 'method_3096'
        | 'method_135'
        | 'method_3097'
    >;
};
BrowserRuntime.method_35(Component, Sprite);
// 789 obf: bootstrap.bil
class SpriteMethods {
    // 789 obf: bootstrap.bil._jta
    method_3058(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2560(arg0, arg1, arg2, arg3, arg4);
    }

    // 789 obf: bootstrap.bil._jtb
    method_3059(this: Sprite): void {
        this.graphic = -1;
        this.field_3359 = 0;
        this.field_3360 = false;
        this.field_3361 = 0;
        this.field_3362 = 0;
        this.field_3363 = false;
        this.field_3364 = false;
        this.field_3365 = false;
        this.field_3366 = false;
        this.field_3367 = -1;
        this.field_3368 = 0;
        this.field_3369 = ObjCountMode.field_3358;
        this.field_3370 = false;
        this.field_3371 = -1;
        this.field_3372 = 0;
        this.field_3373 = 0;
        this.field_3374 = 0;
        this.field_3375 = 0;
        this.field_3376 = 0;
        this.field_3377 = -1;
        this.field_311 = undefined;
        this.method_3096();
    }

    // 789 obf: bootstrap.bil._jul
    method_3060(this: Sprite): void {
        this.method_3059();
        this.method_2561();
    }

    // 789 obf: bootstrap.bil._jun
    method_2629(
        this: Sprite,
        arg0: {
            // 789 obf: bootstrap._ivv
            g4s: () => number;

            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivt
            g4: () => number;
        },
        arg1: number
    ): { field_3034: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_3359 = arg0.method_46();
        const var1 = arg0.g1();
        this.field_3360 = (var1 & 1) !== 0;
        this.field_3365 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_3361 = arg0.g1();
        this.field_3362 = arg0.g4();
        this.field_3363 = arg0.g1() === 1;
        this.field_3364 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_3366 = arg0.g1() === 1;
        }
        return {
            field_3034: var3,
            alpha: var2
        };
    }

    // 789 obf: bootstrap.bil._jup
    method_1871(this: Sprite): number {
        return this.graphic;
    }

    // 789 obf: bootstrap.bil._hkr
    method_2115(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_311 = undefined;
    }

    // 789 obf: bootstrap.bil._juq
    method_3061(this: Sprite): number {
        return this.field_3359;
    }

    // 789 obf: bootstrap.bil._jus
    method_3062(this: Sprite, arg0: number): void {
        this.field_3359 = arg0;
    }

    // 789 obf: bootstrap.bil._jut
    method_3063(this: Sprite): boolean {
        return this.field_3360;
    }

    // 789 obf: bootstrap.bil._juv
    method_3064(this: Sprite, arg0: boolean): void {
        this.field_3360 = arg0;
    }

    // 789 obf: bootstrap.bil._juw
    method_3065(this: Sprite, arg0: number): void {
        this.field_3361 = arg0;
        this.field_311 = undefined;
    }

    // 789 obf: bootstrap.bil._jux
    method_3066(this: Sprite): number {
        return this.field_3361;
    }

    // 789 obf: bootstrap.bil._juy
    method_3067(this: Sprite): number {
        return this.field_3362;
    }

    // 789 obf: bootstrap.bil._jva
    method_3068(this: Sprite, arg0: number): void {
        this.field_3362 = arg0;
        this.field_311 = undefined;
    }

    // 789 obf: bootstrap.bil._jvb
    method_3069(this: Sprite): boolean {
        return this.field_3363;
    }

    // 789 obf: bootstrap.bil._jvd
    method_3070(this: Sprite, arg0: boolean): void {
        this.field_3363 = arg0;
    }

    // 789 obf: bootstrap.bil._jve
    method_3071(this: Sprite): boolean {
        return this.field_3364;
    }

    // 789 obf: bootstrap.bil._jvf
    method_3072(this: Sprite, arg0: boolean): void {
        this.field_3364 = arg0;
    }

    // 789 obf: bootstrap.bil._jvg
    method_3073(this: Sprite, arg0: boolean): void {
        this.field_3365 = arg0;
        this.field_311 = undefined;
    }

    // 789 obf: bootstrap.bil._jvh
    method_3074(this: Sprite): boolean {
        return this.field_3366;
    }

    // 789 obf: bootstrap.bil._jvi
    method_2142(this: Sprite, arg0: boolean): void {
        this.field_3366 = arg0;
    }

    // 789 obf: bootstrap.bil._hkq
    method_2123(this: Sprite): number {
        return this.field_3367;
    }

    // 789 obf: bootstrap.bil._jvk
    method_2131(this: Sprite, arg0: number): void {
        this.field_3367 = arg0;
    }

    // 789 obf: bootstrap.bil._jvl
    method_3075(this: Sprite): number {
        return this.field_3368;
    }

    // 789 obf: bootstrap.bil._jvn
    method_2132(this: Sprite, arg0: number): void {
        this.field_3368 = arg0;
    }

    // 789 obf: bootstrap.bil._jvp
    method_3076(this: Sprite, arg0: number): void {
        this.field_3369 = arg0;
    }

    // 789 obf: bootstrap.bil._jvq
    method_3077(this: Sprite): number {
        return this.field_3369;
    }

    // 789 obf: bootstrap.bil._jvr
    method_3078(this: Sprite): boolean {
        return this.field_3370;
    }

    // 789 obf: bootstrap.bil._jvs
    method_3079(this: Sprite, arg0: boolean): void {
        this.field_3370 = arg0;
    }

    // 789 obf: bootstrap.bil._jvu
    method_3080(this: Sprite): number {
        return this.field_3371;
    }

    // 789 obf: bootstrap.bil._fzx
    method_3081(this: Sprite, arg0: unknown): void {
        this.field_3378 = arg0;
    }

    // 789 obf: bootstrap.bil._jvx
    method_3082(this: Sprite, arg0: unknown): void {
        this.field_3379 = arg0;
    }

    // 789 obf: bootstrap.bil._jvz
    method_3083(this: Sprite, arg0: unknown): void {
        this.field_3380 = arg0;
    }

    // 789 obf: bootstrap.bil._jwd
    method_3084(this: Sprite): unknown {
        return this.field_3379;
    }

    // 789 obf: bootstrap.bil._jwf
    method_3085(this: Sprite): unknown {
        return this.field_3380;
    }

    // 789 obf: bootstrap.bil._jwg
    method_3086(this: Sprite, arg0: number): void {
        this.field_3374 = arg0;
    }

    // 789 obf: bootstrap.bil._jwh
    method_3087(this: Sprite): number {
        return this.field_3374;
    }

    // 789 obf: bootstrap.bil._jwi
    method_3088(this: Sprite, arg0: number): void {
        this.field_3375 = arg0;
    }

    // 789 obf: bootstrap.bil._jwj
    method_3089(this: Sprite): number {
        return this.field_3375;
    }

    // 789 obf: bootstrap.bil._jwl
    method_3090(this: Sprite, arg0: number): void {
        this.field_3376 = arg0;
    }

    // 789 obf: bootstrap.bil._jwm
    method_3091(this: Sprite): number {
        return this.field_3376;
    }

    // 789 obf: bootstrap.bil._jwn
    method_3092(this: Sprite): number {
        return this.field_3377;
    }

    // 789 obf: bootstrap.bil._jwo
    method_2137(this: Sprite, arg0: number): void {
        this.field_3377 = arg0;
    }

    // 789 obf: bootstrap.bil._jwq
    method_3093(this: Sprite):
        | {
              method_856: () => unknown;
              method_824: () => { method_237: (arg0: unknown) => { field_317: unknown } };
              method_249: () => unknown;
              method_135: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_311 === undefined) {
            this.method_3096();
            this.field_311 = this.graphic + ((this.field_3365 ? 1 : 0) << 16) + (this.field_3361 << 17) + this.field_3362 * Math.pow(2, 19);
        }
        if (this.field_3381 === undefined) {
            this.field_3381 = RGBAImage.method_256(this.field_311) as
                | {
                      method_856: () => unknown;
                      method_824: () => { method_237: (arg0: unknown) => { field_317: unknown } };
                      method_249: () => unknown;
                      method_135: () => void;
                  }
                | undefined;
        }
        if (this.field_3381!.method_856()) {
            return this.field_3381;
        } else {
            return null;
        }
    }

    // 789 obf: bootstrap.bil._jwt
    method_3094(this: Sprite): unknown {
        if (this.field_3381 === undefined) {
            this.method_3093();
            if (this.field_3381 === undefined) {
                return null;
            }
        }
        if (!this.field_3381.method_856()) {
            return null;
        }
        const var1 = this.field_3381.method_824();
        const var2 = var1.method_237(this.field_3381.method_249());
        return var2.field_317;
    }

    // 789 obf: bootstrap.bil._jwu
    method_3095(this: Sprite): unknown {
        if (this.field_3381 === undefined) {
            this.method_3093();
            if (this.field_3381 === undefined) {
                return null;
            }
        }
        if (!this.field_3381.method_856()) {
            return null;
        }
        const var1 = this.field_3381.method_824();
        const var2 = var1.method_237(this.field_3381.method_249());
        return (var2 as typeof var2 & { field_318: unknown }).field_318;
    }

    // 789 obf: bootstrap.bil._jww
    method_3096(this: Sprite): void {
        if (this.field_3381 !== undefined) {
            this.field_3381.method_135();
            this.field_3381 = undefined;
        }
    }

    // 789 obf: bootstrap.bil._jc
    method_135(this: Sprite): void {
        this.method_3096();
    }

    // 789 obf: bootstrap.bil._jwy
    method_3097(
        this: Sprite,
        arg0: {
            // 789 obf: bootstrap._lxa
            field_928: { method_870: () => void };

            // 789 obf: bootstrap._lyc
            method_512: () => void;

            // 789 obf: bootstrap._lyd
            method_510: () => void;

            // 789 obf: bootstrap._lyp
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 789 obf: bootstrap._lxg
            method_927: () => void;

            // 789 obf: bootstrap._lyt
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 789 obf: bootstrap._lxm
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 789 obf: bootstrap._lxt
            method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap._lxi
            method_928: () => void;

            // 789 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 789 obf: bootstrap._lyv
            method_511: () => void;
            // 789 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 789 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 789 obf: bootstrap._lxl
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_185: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_518: () => unknown; method_166: () => void; method_167: () => void } | null) => void;
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_510: () => void;
            method_512: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_511: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_194: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_592: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_641: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_642: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_167: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_166: () => void;
                    method_518: () => unknown;
                } | null
            ) => void;
            method_248: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_188: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_80
    ): unknown {
        let var1: {
            // 789 obf: bootstrap.texture
            texture: undefined;
            // 789 obf: bootstrap._gfv
            field_320: number | undefined;
            // 789 obf: bootstrap._gfw
            field_322: number | undefined;
            // 789 obf: bootstrap._bsg
            field_313: { left: number; field_308: number; top: number; field_309: number };
        };

        const var2 = (this.method_2562() as { method_3098: () => unknown }).method_3098();
        if (!this.method_3078()) {
            arg3 = undefined;
        }
        if (field_5986 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_5986) {
            (var2 as { method_444: () => void }).method_444();
        }
        if (field_5987 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_5987) {
            (var2 as { method_444: () => void }).method_444();
        }
        if (field_5988 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_5988) {
            (var2 as { method_444: () => void }).method_444();
        }
        const var3 = this.method_3066();
        const var4 = 255 | (this.method_3067() << 8);
        const var5 = this.method_3077();
        const var6 = method_4718(this.method_2123(), this.method_3075(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 789 obf: bootstrap.texture
                        texture: undefined;
                        // 789 obf: bootstrap._gfv
                        field_320: number | undefined;
                        // 789 obf: bootstrap._gfw
                        field_322: number | undefined;
                        // 789 obf: bootstrap._bsg
                        field_313: { left: number; field_308: number; top: number; field_309: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_3075();
        let var8 = arg2.method_1493(Js5ConfigGroup_.field_490.field_480, this.method_2123());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { method_3099: (arg0: number) => unknown }).method_3099(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_2847: (
                    arg0: {
                        // 789 obf: bootstrap._lxa
                        field_928: { method_870: () => void };

                        // 789 obf: bootstrap._lyc
                        method_512: () => void;

                        // 789 obf: bootstrap._lyd
                        method_510: () => void;

                        // 789 obf: bootstrap._lyp
                        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 789 obf: bootstrap._lxg
                        method_927: () => void;

                        // 789 obf: bootstrap._lyt
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 789 obf: bootstrap._lxm
                        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 789 obf: bootstrap._lxt
                        method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 789 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 789 obf: bootstrap._lxi
                        method_928: () => void;

                        // 789 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 789 obf: bootstrap._lyv
                        method_511: () => void;
                        // 789 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 789 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 789 obf: bootstrap._lxl
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_2847(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_1033: () => unknown }).method_1033();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { method_2377: () => number }).method_2377() !== -1) {
            var11 = (var8 as typeof var8 & { method_2378: () => number }).method_2378();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_2379: () => number }).method_2379() !== -1) {
            var11 = (var8 as typeof var8 & { method_2380: () => number }).method_2380();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_3100: () => number }).method_3100() !== -1) {
            var11 = (var8 as typeof var8 & { method_3101: () => number }).method_3101();
        } else if ((var8 as typeof var8 & { method_3102: () => number }).method_3102() !== -1) {
            var11 = (var8 as typeof var8 & { method_3103: () => number }).method_3103();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.method_1493(Js5ConfigGroup_.field_490.field_480, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.method_3099(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_2847 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_1033: () => boolean }) &
                    typeof ObjType.prototype.method_2847
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_1033() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_5970 === undefined) {
            field_5970 = EffectState({
                field_259: arg0,
                js5ResourceProvider: arg1
            });
            (field_5970.method_700 as ((arg0: number[], arg1: number) => void) & typeof field_5970.method_700)([0.6, 0.6, 0.6], 0);
            (field_5970.method_701 as ((arg0: number[], arg1: number) => void) & typeof field_5970.method_701)([0.5, 0.5, 0.5], 0);
            (field_5970.method_703 as ((arg0: number[], arg1: number) => void) & typeof field_5970.method_703)([-50, 10, -50], 0);
            (field_5970.method_699 as ((arg0: number[], arg1: number) => void) & typeof field_5970.method_699)([0, 0, 0, 0], 0);
        }
        arg0.field_928.method_870();
        arg0.method_512();
        method_4709(arg0, field_5970);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_4717(arg0, var13, var7, var3, var4, false, ObjCountMode.field_3356, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_4717 as ((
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
                    typeof method_4717
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_4717(arg0, var13, 10, 1, 0, true, ObjCountMode.field_3356, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.method_510();
        const var16 = (
            method_4710 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_320: undefined;
                field_322: undefined;
            }) &
                typeof method_4710
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_320: var16.field_320,
            field_322: var16.field_322,
            field_313: {
                left: 0,
                field_308: 0,
                top: 0,
                field_309: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 789 obf: bootstrap.texture
                        texture: undefined;
                        // 789 obf: bootstrap._gfv
                        field_320: number | undefined;
                        // 789 obf: bootstrap._gfw
                        field_322: number | undefined;
                        // 789 obf: bootstrap._bsg
                        field_313: { left: number; field_308: number; top: number; field_309: number };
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

// 789 obf: bootstrap.bil.o
const method_4709 = (
    arg0: {
        // 789 obf: bootstrap._lyp
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 789 obf: bootstrap._lxg
        method_927: () => void;

        // 789 obf: bootstrap._lyt
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 789 obf: bootstrap._lxm
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 789 obf: bootstrap._lxt
        method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_5983 === undefined) {
        field_5983 = arg0.method_188(field_5966, field_5967, true, false, false);
        field_5983.method_166();
        var1 = true;
    }
    arg0.method_927();
    arg0.bindOnscreenFramebuffer(field_5983);
    EffectManager.method_716(arg1);
    arg0.method_248(0, 0, field_5966, field_5967);
    arg0.method_193(0, 0, field_5966, field_5967);
    if (!var1) {
        field_5983.method_1314();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 789 obf: bootstrap.bil.y
const field_5984 = {
    // 789 obf: bootstrap.bil.texture
    texture: undefined,
    // 789 obf: bootstrap.bil.width
    width: undefined as number | undefined,
    // 789 obf: bootstrap.bil.height
    height: undefined as number | undefined,
    // 789 obf: bootstrap.bil._gfv
    field_320: undefined as number | undefined,
    // 789 obf: bootstrap.bil._gfw
    field_322: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_320: number; field_322: number };

// 789 obf: bootstrap.bil.m
const method_4710 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.method_928();
    (
        EffectManager.method_716 as ((arg0: null) => void) & typeof EffectManager.method_716 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_716)
    )(EffectManager.method_714());
    field_5984.texture = field_5983.method_518();
    field_5984.width = field_5983.getWidth();
    field_5984.height = field_5983.getHeight();
    field_5984.field_320 = 1;
    field_5984.field_322 = 1;
    return field_5984;
};

// 789 obf: bootstrap.bil.B
const method_4711 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 789 obf: bootstrap.bil.G
const method_4712 = (
    arg0: number,
    arg1: {
        // 789 obf: bootstrap.id
        id: number;
    },
    arg2: class_80
): string => {
    if (arg0 < field_5968) {
        return method_4711(arg2.method_2789()) + arg0 + '</col>';
    }
    if (arg0 < field_5969) {
        return method_4711(arg2.method_2790()) + Math.floor(arg0 / 1e3) + LocalisedText.field_2906[arg1.id] + '</col>';
    }
    return method_4711(arg2.method_2791()) + Math.floor(arg0 / 1e6) + LocalisedText.field_2904[arg1.id] + '</col>';
};

// 789 obf: bootstrap.bil.I
const method_4713 = (
    arg0: {
        method_870: (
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
) => arg0.method_870(arg3, field_5973, arg2, field_5974, undefined, false, undefined, arg1);

// 789 obf: bootstrap.bil.K
const method_4714 = (
    arg0: {
        // 789 obf: bootstrap._lyt
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 789 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 789 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 789 obf: bootstrap._lxm
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 789 obf: bootstrap._lxl
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 789 obf: bootstrap._gfy
        field_704: WebGLBuffer | null;
        // 789 obf: bootstrap._gfz
        field_705: WebGLBuffer | null;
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
    arg0.method_248(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_704);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_705);
    arg0.gl.uniformMatrix4fv(arg1.method_488(ShaderElement.field_340.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.method_490(ShaderElement.field_459.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.method_490(ShaderElement.field_466.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 789 obf: bootstrap.bil.E
const method_4715 = (
    arg0: {
        // 789 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 789 obf: bootstrap._lyv
        method_511: () => void;

        // 789 obf: bootstrap._lyt
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 789 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 789 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 789 obf: bootstrap._lxm
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 789 obf: bootstrap._lxl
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
    const var1 = ShaderManager.getShader(ShaderType.field_676.id, undefined);
    ShaderManager.method_507(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_252, arg1.method_178(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_387.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_417.id),
        arg5,
        arg6
    );
    var1.method_494(ShaderElement.field_418, arg7);
    method_4714(arg0, var1, arg2, arg3, arg4, field_5982, field_5981, false);
    arg0.method_511();
};

// 789 obf: bootstrap.bil.h
const method_4716 = (
    arg0: {
        // 789 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 789 obf: bootstrap._lyv
        method_511: () => void;

        // 789 obf: bootstrap._lyt
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 789 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 789 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 789 obf: bootstrap._lxm
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 789 obf: bootstrap._lxl
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_677.id, undefined);
    ShaderManager.method_507(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_252, arg1.method_178(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_387.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_420.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_421.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_488: (arg0: number) => WebGLUniformLocation | null }).method_488(ShaderElement.field_422.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_4714(arg0, var1, arg2, arg3, arg4, field_5982, field_5981, false);
    arg0.method_511();
};

// 789 obf: bootstrap.bil.x
const method_4717 = (
    arg0: {
        // 789 obf: bootstrap._lyp
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 789 obf: bootstrap._lyt
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 789 obf: bootstrap._lyd
        method_510: () => void;

        // 789 obf: bootstrap._lyc
        method_512: () => void;
        // 789 obf: bootstrap._lxa
        field_928: { method_870: () => void };

        // 789 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 789 obf: bootstrap._lyv
        method_511: () => void;
        // 789 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 789 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 789 obf: bootstrap._lxm
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 789 obf: bootstrap._lxl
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
        // 789 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: class_80
): boolean => {
    const var1 = (
        arg1!.method_2847 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            method_1005: () => { method_522: () => number[] };
            method_870: (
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
            typeof ObjType.prototype.method_2847
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('763 ');
    }
    let var2 = arg1!.method_3104();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.field_102;
    const var3 = var1.method_1005();
    const var4 = arg1!.method_3105();
    const var5 = arg1!.method_3106();
    const var6 = var5[1] << MapConstants.field_102;
    field_5976[0] = var5[0] << MapConstants.field_102;
    field_5976[1] = -(var3.method_522()[1] / 2 + var6);
    field_5976[2] = var6;
    mat4.method_423(field_5972, -AngleConversion.method_1578(var4[0]), field_5971);
    mat4.translate(field_5971, field_5976);
    mat4.method_424(field_5971, AngleConversion.method_1578(var4[1]));
    mat4.method_425(field_5971, AngleConversion.method_1578(var4[2]));
    field_5971[14] += var2;
    if (field_5978 === undefined) {
        field_5978 = arg0.method_188(field_5966, field_5967, true, false, false);
        field_5978.method_166();
        arg0.bindOnscreenFramebuffer(field_5978);
        field_5980 = field_5978.method_518()!;
        field_5980.method_166();
        field_5978.method_1314();
        field_5979 = field_5978.method_518()!;
        field_5979.method_166();
        field_5981 = QuadBuffers.method_499(arg0, 0, 0, field_5966, field_5967);
        mat4.ortho(0, field_5966, 0, field_5967, 0.1, 5e3, field_5982);
    }
    field_5977[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_5978);
        field_5978.method_189(field_5979);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_5977[0] = field_5977[1] = field_5977[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_4713(var1, field_5977, field_5971, arg9);
        if (var7) {
            arg0.method_510();
            field_5978.method_189(field_5980);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5977[0] = field_5977[1] = field_5977[2] = arg3 === 2 ? 1 : 0;
            (
                method_4716 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5979,
                    arg2: typeof field_5978,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5977
                ) => void) &
                    typeof method_4716
            )(arg0, field_5979, field_5978, field_5966, field_5967, field_5977);
            field_5978.method_189(field_5979);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5977[0] = field_5977[1] = field_5977[2] = 1;
            field_5977[3] = 0.5;
            (
                method_4715 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5980,
                    arg2: typeof field_5978,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5977
                ) => void) &
                    typeof method_4715
            )(arg0, field_5980, field_5978, field_5966, field_5967, 1 / field_5967, 0, field_5977);
            (
                method_4715 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5979,
                    arg2: typeof field_5983,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5977
                ) => void) &
                    typeof method_4715
            )(arg0, field_5979, field_5983, field_5966, field_5967, 0, 1 / field_5967, field_5977);
            field_5977[3] = 1;
            arg0.method_512();
        }
        arg0.bindOnscreenFramebuffer(field_5983);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_5978);
        field_5978.method_189(field_5979);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_4713(var1, undefined, field_5971, arg9);
        if (var8) {
            arg0.method_510();
            let var9 = field_5983;
            if (arg3 >= 2) {
                var9 = field_5978;
                field_5978.method_189(field_5980);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_5977[0] = field_5977[1] = field_5977[2] = -1;
            (
                method_4716 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5979,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5977
                ) => void) &
                    typeof method_4716
            )(arg0, field_5979, var9, field_5966, field_5967, field_5977);
            if (arg3 >= 2) {
                field_5977[0] = field_5977[1] = field_5977[2] = 1;
                (
                    method_4716 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_5980,
                        arg2: typeof field_5983,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_5977
                    ) => void) &
                        typeof method_4716
                )(arg0, field_5980, field_5983, field_5966, field_5967, field_5977);
            }
            arg0.method_512();
        }
        arg0.bindOnscreenFramebuffer(field_5983);
        if (!var8) {
            return false;
        }
    } else if (!method_4713(var1, undefined, field_5971, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.field_3357 || (arg6 === ObjCountMode.field_3358 && (arg1!.method_2376() || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            method_4712(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_578,
            0xffff00ff,
            511
        );
        arg0.method_510();
        arg0.field_928.method_870();
        arg0.method_512();
    }
    return true;
};
// 789 obf: bootstrap.bil.D
const field_5985 = [undefined];

// 789 obf: bootstrap.bil.j
const method_4718 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.field_3357 || (arg5 === ObjCountMode.field_3358 && arg1 !== -1)) {
        if (arg1 < field_5968) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_5969) {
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
// 789 obf: bootstrap.bil.b
let field_5986: unknown;
// 789 obf: bootstrap.bil.a
let field_5987: unknown;
// 789 obf: bootstrap.bil.g
let field_5988: unknown;
