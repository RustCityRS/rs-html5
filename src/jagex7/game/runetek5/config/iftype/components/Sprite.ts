import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { class_3 } from '../../../../../unidentified/class_3';
import type { class_87 } from '../../../../../unidentified/class_87';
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

// 783 obf: bootstrap.qm
export interface Sprite extends Omit<Component, 'method_271' | 'method_270' | 'method_68'> {
    // 783 obf: bootstrap.qm._jqf
    method_2975(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 783 obf: bootstrap.qm._jqg
    method_2976(): void;

    // 783 obf: bootstrap.qm._jrr
    method_2977(): void;

    // 783 obf: bootstrap.qm._jrt
    method_277(
        arg0: {
            // 783 obf: bootstrap._itj
            g4s: () => number;

            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._ith
            g4: () => number;
        },
        arg1: number
    ): { field_191: number; alpha: number };

    // 783 obf: bootstrap.qm._jru
    method_2888(): number;

    // 783 obf: bootstrap.qm._hic
    method_271(arg0: number): void;

    // 783 obf: bootstrap.qm._jrv
    method_2978(): number;

    // 783 obf: bootstrap.qm._jrx
    method_2979(arg0: number): void;

    // 783 obf: bootstrap.qm._jrz
    method_2980(): boolean;

    // 783 obf: bootstrap.qm._jsb
    method_2981(arg0: boolean): void;

    // 783 obf: bootstrap.qm._jsc
    method_2982(arg0: number): void;

    // 783 obf: bootstrap.qm._jse
    method_2983(): number;

    // 783 obf: bootstrap.qm._jsf
    method_2984(): number;

    // 783 obf: bootstrap.qm._jsh
    method_2985(arg0: number): void;

    // 783 obf: bootstrap.qm._jsj
    method_2986(): boolean;

    // 783 obf: bootstrap.qm._jsk
    method_2987(arg0: boolean): void;

    // 783 obf: bootstrap.qm._jsm
    method_2988(): boolean;

    // 783 obf: bootstrap.qm._jso
    method_2989(arg0: boolean): void;

    // 783 obf: bootstrap.qm._jsp
    method_2990(arg0: boolean): void;

    // 783 obf: bootstrap.qm._jsq
    method_2991(): boolean;

    // 783 obf: bootstrap.qm._jsr
    method_2841(arg0: boolean): void;

    // 783 obf: bootstrap.qm._hia
    method_270(): number;

    // 783 obf: bootstrap.qm._jst
    method_2833(arg0: number): void;

    // 783 obf: bootstrap.qm._jsu
    method_2552(): number;

    // 783 obf: bootstrap.qm._jsv
    method_2834(arg0: number): void;

    // 783 obf: bootstrap.qm._jsx
    method_2992(arg0: number): void;

    // 783 obf: bootstrap.qm._jsz
    method_2993(): number;

    // 783 obf: bootstrap.qm._jta
    method_2994(): boolean;

    // 783 obf: bootstrap.qm._jtc
    method_2995(arg0: boolean): void;

    // 783 obf: bootstrap.qm._jte
    method_2996(): number;

    // 783 obf: bootstrap.qm._fwu
    method_2997(arg0: unknown): void;

    // 783 obf: bootstrap.qm._jth
    method_2998(arg0: unknown): void;

    // 783 obf: bootstrap.qm._jtk
    method_2999(arg0: unknown): void;

    // 783 obf: bootstrap.qm._jtn
    method_3000(): unknown;

    // 783 obf: bootstrap.qm._jto
    method_3001(): unknown;

    // 783 obf: bootstrap.qm._jtq
    method_3002(arg0: number): void;

    // 783 obf: bootstrap.qm._jts
    method_3003(): number;

    // 783 obf: bootstrap.qm._jtt
    method_3004(arg0: number): void;

    // 783 obf: bootstrap.qm._jtv
    method_3005(): number;

    // 783 obf: bootstrap.qm._jtx
    method_3006(arg0: number): void;

    // 783 obf: bootstrap.qm._jtz
    method_3007(): number;

    // 783 obf: bootstrap.qm._jub
    method_3008(): number;

    // 783 obf: bootstrap.qm._juc
    method_2836(arg0: number): void;

    // 783 obf: bootstrap.qm._jue
    method_3009(): class_3 | null | undefined;

    // 783 obf: bootstrap.qm._juh
    method_3010(): unknown;

    // 783 obf: bootstrap.qm._jui
    method_3011(): unknown;

    // 783 obf: bootstrap.qm._juk
    method_3012(): void;

    // 783 obf: bootstrap.qm._it
    method_68(): void;

    // 783 obf: bootstrap.qm._jul
    method_3013(
        arg0: {
            // 783 obf: bootstrap._lry
            field_215: { method_1120: () => void };

            // 783 obf: bootstrap._ltd
            method_712: () => void;

            // 783 obf: bootstrap._ltf
            method_711: () => void;

            // 783 obf: bootstrap._ltw
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 783 obf: bootstrap._lsg
            method_1147: () => void;

            // 783 obf: bootstrap._lty
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 783 obf: bootstrap._lsm
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: bootstrap._lsu
            method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap._lsi
            method_1148: () => void;

            // 783 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 783 obf: bootstrap._lua
            method_713: () => void;
            // 783 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 783 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 783 obf: bootstrap._lsk
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_847: unknown;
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
                arg0: { method_718: () => Texture2D | undefined; method_65: () => void; method_66: () => void } | null
            ) => void;
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_711: () => void;
            method_712: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_713: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_809: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_956: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_1004: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_1005: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_66: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_65: () => void;
                    method_718: () => Texture2D | undefined;
                } | null
            ) => void;
            method_710: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_709: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_87
    ): unknown;
    // 783 obf: bootstrap.qm._jqi
    graphic: number;
    // 783 obf: bootstrap.qm._jqk
    field_3284: number;
    // 783 obf: bootstrap.qm._jql
    field_3285: boolean;
    // 783 obf: bootstrap.qm._jqm
    field_3286: number;
    // 783 obf: bootstrap.qm._jqn
    field_3287: number;
    // 783 obf: bootstrap.qm._jqp
    field_3288: boolean;
    // 783 obf: bootstrap.qm._jqr
    field_3289: boolean;
    // 783 obf: bootstrap.qm._jqt
    field_3290: boolean;
    // 783 obf: bootstrap.qm._jqu
    field_3291: boolean;
    // 783 obf: bootstrap.qm._jqw
    field_3292: number;
    // 783 obf: bootstrap.qm._jqy
    field_3293: number;
    // 783 obf: bootstrap.qm._jqz
    field_3294: number;
    // 783 obf: bootstrap.qm._jrd
    field_3295: boolean;
    // 783 obf: bootstrap.qm._jrf
    field_3296: number;
    // 783 obf: bootstrap.qm._jrg
    field_3297: number;
    // 783 obf: bootstrap.qm._jri
    field_3298: number;
    // 783 obf: bootstrap.qm._jrj
    field_3299: number;
    // 783 obf: bootstrap.qm._jrl
    field_3300: number;
    // 783 obf: bootstrap.qm._jrn
    field_3301: number;
    // 783 obf: bootstrap.qm._jrp
    field_3302: number;
    // 783 obf: bootstrap.qm._brr
    field_939: number | undefined;
    // 783 obf: bootstrap.qm._jtf
    field_3303: unknown;
    // 783 obf: bootstrap.qm._jti
    field_3304: unknown;
    // 783 obf: bootstrap.qm._jtl
    field_3305: unknown;
    // 783 obf: bootstrap.qm._jug
    field_3306:
        | {
              method_921: () => unknown;
              method_783: () => { method_755: (arg0: unknown) => { field_945: unknown } };
              method_784: () => unknown;
              method_68: () => void;
          }
        | undefined;
}

// 783 obf: bootstrap.qm

// Candidate method: _jrt = decodeSpecific

// 783 obf: bootstrap.qm.F
const field_5873 = 36;
// 783 obf: bootstrap.qm.g
const field_5874 = 32;
// 783 obf: bootstrap.qm.q
const field_5875 = 1e5;
// 783 obf: bootstrap.qm.J
const field_5876 = 1e7;
// 783 obf: bootstrap.qm.n
let field_5877: EffectState;
// 783 obf: bootstrap.qm.s
const field_5878 = mat4.create();
// 783 obf: bootstrap.qm.c
const field_5879 = mat4.method_590();
// 783 obf: bootstrap.qm.B
const field_5880 = new ViewTransforms(
    mat4.method_624(16, 16, 512, 512, 50, 0x7fffffff, field_5873, field_5874) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 783 obf: bootstrap.qm.x
const field_5881 = mat3_.method_590();
// 783 obf: bootstrap.qm.H
let field_5882 = new ViewCamera();
field_5882.getViewMatrix(field_5880.field_1357);
field_5882.method_741(field_5880.field_1358);
// 783 obf: bootstrap.qm.H
(field_5882 as typeof field_5882 | undefined) = undefined;
// 783 obf: bootstrap.qm.d
const field_5883 = vec3.create();
// 783 obf: bootstrap.qm.r
const field_5884 = new Float32Array(4);
// 783 obf: bootstrap.qm.j
let field_5885: Framebuffer;
// 783 obf: bootstrap.qm.f
let field_5886: Texture2D;
// 783 obf: bootstrap.qm.e
let field_5887: Texture2D;
// 783 obf: bootstrap.qm.z
let field_5888: {
    // 783 obf: bootstrap._gcs
    field_903: WebGLBuffer | null;
    // 783 obf: bootstrap._gct
    field_904: WebGLBuffer | null;
};
// 783 obf: bootstrap.qm.m
const field_5889 = mat4.create();
// 783 obf: bootstrap.qm.o
let field_5890: Framebuffer;

// 783 obf: bootstrap.qm.<init>
// 783 obf: bootstrap.qm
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
    this.method_2976();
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
    // 783 obf: bootstrap.qm.<init>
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

    // 783 obf: bootstrap.qm.<init>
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
    // 783 obf: bootstrap.qm.prototype
    prototype: Pick<
        Sprite,
        | 'method_2975'
        | 'method_2976'
        | 'method_2977'
        | 'method_277'
        | 'method_2888'
        | 'method_271'
        | 'method_2978'
        | 'method_2979'
        | 'method_2980'
        | 'method_2981'
        | 'method_2982'
        | 'method_2983'
        | 'method_2984'
        | 'method_2985'
        | 'method_2986'
        | 'method_2987'
        | 'method_2988'
        | 'method_2989'
        | 'method_2990'
        | 'method_2991'
        | 'method_2841'
        | 'method_270'
        | 'method_2833'
        | 'method_2552'
        | 'method_2834'
        | 'method_2992'
        | 'method_2993'
        | 'method_2994'
        | 'method_2995'
        | 'method_2996'
        | 'method_2997'
        | 'method_2998'
        | 'method_2999'
        | 'method_3000'
        | 'method_3001'
        | 'method_3002'
        | 'method_3003'
        | 'method_3004'
        | 'method_3005'
        | 'method_3006'
        | 'method_3007'
        | 'method_3008'
        | 'method_2836'
        | 'method_3009'
        | 'method_3010'
        | 'method_3011'
        | 'method_3012'
        | 'method_68'
        | 'method_3013'
    >;
};
BrowserRuntime.method_15(Component, Sprite);
// 783 obf: bootstrap.qm
class SpriteMethods {
    // 783 obf: bootstrap.qm._jqf
    method_2975(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_192(arg0, arg1, arg2, arg3, arg4);
    }

    // 783 obf: bootstrap.qm._jqg
    method_2976(this: Sprite): void {
        this.graphic = -1;
        this.field_3284 = 0;
        this.field_3285 = false;
        this.field_3286 = 0;
        this.field_3287 = 0;
        this.field_3288 = false;
        this.field_3289 = false;
        this.field_3290 = false;
        this.field_3291 = false;
        this.field_3292 = -1;
        this.field_3293 = 0;
        this.field_3294 = ObjCountMode.field_3283;
        this.field_3295 = false;
        this.field_3296 = -1;
        this.field_3297 = 0;
        this.field_3298 = 0;
        this.field_3299 = 0;
        this.field_3300 = 0;
        this.field_3301 = 0;
        this.field_3302 = -1;
        this.field_939 = undefined;
        this.method_3012();
    }

    // 783 obf: bootstrap.qm._jrr
    method_2977(this: Sprite): void {
        this.method_2976();
        this.method_193();
    }

    // 783 obf: bootstrap.qm._jrt
    method_277(
        this: Sprite,
        arg0: {
            // 783 obf: bootstrap._itj
            g4s: () => number;

            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._ith
            g4: () => number;
        },
        arg1: number
    ): { field_191: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_3284 = arg0.method_171();
        const var1 = arg0.g1();
        this.field_3285 = (var1 & 1) !== 0;
        this.field_3290 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_3286 = arg0.g1();
        this.field_3287 = arg0.g4();
        this.field_3288 = arg0.g1() === 1;
        this.field_3289 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_3291 = arg0.g1() === 1;
        }
        return {
            field_191: var3,
            alpha: var2
        };
    }

    // 783 obf: bootstrap.qm._jru
    method_2888(this: Sprite): number {
        return this.graphic;
    }

    // 783 obf: bootstrap.qm._hic
    method_271(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_939 = undefined;
    }

    // 783 obf: bootstrap.qm._jrv
    method_2978(this: Sprite): number {
        return this.field_3284;
    }

    // 783 obf: bootstrap.qm._jrx
    method_2979(this: Sprite, arg0: number): void {
        this.field_3284 = arg0;
    }

    // 783 obf: bootstrap.qm._jrz
    method_2980(this: Sprite): boolean {
        return this.field_3285;
    }

    // 783 obf: bootstrap.qm._jsb
    method_2981(this: Sprite, arg0: boolean): void {
        this.field_3285 = arg0;
    }

    // 783 obf: bootstrap.qm._jsc
    method_2982(this: Sprite, arg0: number): void {
        this.field_3286 = arg0;
        this.field_939 = undefined;
    }

    // 783 obf: bootstrap.qm._jse
    method_2983(this: Sprite): number {
        return this.field_3286;
    }

    // 783 obf: bootstrap.qm._jsf
    method_2984(this: Sprite): number {
        return this.field_3287;
    }

    // 783 obf: bootstrap.qm._jsh
    method_2985(this: Sprite, arg0: number): void {
        this.field_3287 = arg0;
        this.field_939 = undefined;
    }

    // 783 obf: bootstrap.qm._jsj
    method_2986(this: Sprite): boolean {
        return this.field_3288;
    }

    // 783 obf: bootstrap.qm._jsk
    method_2987(this: Sprite, arg0: boolean): void {
        this.field_3288 = arg0;
    }

    // 783 obf: bootstrap.qm._jsm
    method_2988(this: Sprite): boolean {
        return this.field_3289;
    }

    // 783 obf: bootstrap.qm._jso
    method_2989(this: Sprite, arg0: boolean): void {
        this.field_3289 = arg0;
    }

    // 783 obf: bootstrap.qm._jsp
    method_2990(this: Sprite, arg0: boolean): void {
        this.field_3290 = arg0;
        this.field_939 = undefined;
    }

    // 783 obf: bootstrap.qm._jsq
    method_2991(this: Sprite): boolean {
        return this.field_3291;
    }

    // 783 obf: bootstrap.qm._jsr
    method_2841(this: Sprite, arg0: boolean): void {
        this.field_3291 = arg0;
    }

    // 783 obf: bootstrap.qm._hia
    method_270(this: Sprite): number {
        return this.field_3292;
    }

    // 783 obf: bootstrap.qm._jst
    method_2833(this: Sprite, arg0: number): void {
        this.field_3292 = arg0;
    }

    // 783 obf: bootstrap.qm._jsu
    method_2552(this: Sprite): number {
        return this.field_3293;
    }

    // 783 obf: bootstrap.qm._jsv
    method_2834(this: Sprite, arg0: number): void {
        this.field_3293 = arg0;
    }

    // 783 obf: bootstrap.qm._jsx
    method_2992(this: Sprite, arg0: number): void {
        this.field_3294 = arg0;
    }

    // 783 obf: bootstrap.qm._jsz
    method_2993(this: Sprite): number {
        return this.field_3294;
    }

    // 783 obf: bootstrap.qm._jta
    method_2994(this: Sprite): boolean {
        return this.field_3295;
    }

    // 783 obf: bootstrap.qm._jtc
    method_2995(this: Sprite, arg0: boolean): void {
        this.field_3295 = arg0;
    }

    // 783 obf: bootstrap.qm._jte
    method_2996(this: Sprite): number {
        return this.field_3296;
    }

    // 783 obf: bootstrap.qm._fwu
    method_2997(this: Sprite, arg0: unknown): void {
        this.field_3303 = arg0;
    }

    // 783 obf: bootstrap.qm._jth
    method_2998(this: Sprite, arg0: unknown): void {
        this.field_3304 = arg0;
    }

    // 783 obf: bootstrap.qm._jtk
    method_2999(this: Sprite, arg0: unknown): void {
        this.field_3305 = arg0;
    }

    // 783 obf: bootstrap.qm._jtn
    method_3000(this: Sprite): unknown {
        return this.field_3304;
    }

    // 783 obf: bootstrap.qm._jto
    method_3001(this: Sprite): unknown {
        return this.field_3305;
    }

    // 783 obf: bootstrap.qm._jtq
    method_3002(this: Sprite, arg0: number): void {
        this.field_3299 = arg0;
    }

    // 783 obf: bootstrap.qm._jts
    method_3003(this: Sprite): number {
        return this.field_3299;
    }

    // 783 obf: bootstrap.qm._jtt
    method_3004(this: Sprite, arg0: number): void {
        this.field_3300 = arg0;
    }

    // 783 obf: bootstrap.qm._jtv
    method_3005(this: Sprite): number {
        return this.field_3300;
    }

    // 783 obf: bootstrap.qm._jtx
    method_3006(this: Sprite, arg0: number): void {
        this.field_3301 = arg0;
    }

    // 783 obf: bootstrap.qm._jtz
    method_3007(this: Sprite): number {
        return this.field_3301;
    }

    // 783 obf: bootstrap.qm._jub
    method_3008(this: Sprite): number {
        return this.field_3302;
    }

    // 783 obf: bootstrap.qm._juc
    method_2836(this: Sprite, arg0: number): void {
        this.field_3302 = arg0;
    }

    // 783 obf: bootstrap.qm._jue
    method_3009(this: Sprite):
        | {
              method_921: () => unknown;
              method_783: () => { method_755: (arg0: unknown) => { field_945: unknown } };
              method_784: () => unknown;
              method_68: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_939 === undefined) {
            this.method_3012();
            this.field_939 = this.graphic + ((this.field_3290 ? 1 : 0) << 16) + (this.field_3286 << 17) + this.field_3287 * Math.pow(2, 19);
        }
        if (this.field_3306 === undefined) {
            this.field_3306 = RGBAImage.method_912(this.field_939) as
                | {
                      method_921: () => unknown;
                      method_783: () => { method_755: (arg0: unknown) => { field_945: unknown } };
                      method_784: () => unknown;
                      method_68: () => void;
                  }
                | undefined;
        }
        if (this.field_3306!.method_921()) {
            return this.field_3306;
        } else {
            return null;
        }
    }

    // 783 obf: bootstrap.qm._juh
    method_3010(this: Sprite): unknown {
        if (this.field_3306 === undefined) {
            this.method_3009();
            if (this.field_3306 === undefined) {
                return null;
            }
        }
        if (!this.field_3306.method_921()) {
            return null;
        }
        const var1 = this.field_3306.method_783();
        const var2 = var1.method_755(this.field_3306.method_784());
        return var2.field_945;
    }

    // 783 obf: bootstrap.qm._jui
    method_3011(this: Sprite): unknown {
        if (this.field_3306 === undefined) {
            this.method_3009();
            if (this.field_3306 === undefined) {
                return null;
            }
        }
        if (!this.field_3306.method_921()) {
            return null;
        }
        const var1 = this.field_3306.method_783();
        const var2 = var1.method_755(this.field_3306.method_784());
        return (var2 as typeof var2 & { field_946: unknown }).field_946;
    }

    // 783 obf: bootstrap.qm._juk
    method_3012(this: Sprite): void {
        if (this.field_3306 !== undefined) {
            this.field_3306.method_68();
            this.field_3306 = undefined;
        }
    }

    // 783 obf: bootstrap.qm._it
    method_68(this: Sprite): void {
        this.method_3012();
    }

    // 783 obf: bootstrap.qm._jul
    method_3013(
        this: Sprite,
        arg0: {
            // 783 obf: bootstrap._lry
            field_215: { method_1120: () => void };

            // 783 obf: bootstrap._ltd
            method_712: () => void;

            // 783 obf: bootstrap._ltf
            method_711: () => void;

            // 783 obf: bootstrap._ltw
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 783 obf: bootstrap._lsg
            method_1147: () => void;

            // 783 obf: bootstrap._lty
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 783 obf: bootstrap._lsm
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: bootstrap._lsu
            method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap._lsi
            method_1148: () => void;

            // 783 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 783 obf: bootstrap._lua
            method_713: () => void;
            // 783 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 783 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 783 obf: bootstrap._lsk
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_847: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_718: () => unknown; method_65: () => void; method_66: () => void } | null) => void;
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_711: () => void;
            method_712: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_713: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_809: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_956: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_1004: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_1005: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_66: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_65: () => void;
                    method_718: () => unknown;
                } | null
            ) => void;
            method_710: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_709: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_87
    ): unknown {
        let var1: {
            // 783 obf: bootstrap.texture
            texture: undefined;
            // 783 obf: bootstrap._gco
            field_909: number | undefined;
            // 783 obf: bootstrap._gcq
            field_910: number | undefined;
            // 783 obf: bootstrap._brx
            field_941: { left: number; field_56: number; top: number; field_57: number };
        };

        const var2 = (this.method_194() as { method_3014: () => unknown }).method_3014();
        if (!this.method_2994()) {
            arg3 = undefined;
        }
        if (field_5893 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_5893) {
            (var2 as { method_388: () => void }).method_388();
        }
        if (field_5894 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_5894) {
            (var2 as { method_388: () => void }).method_388();
        }
        if (field_5895 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_5895) {
            (var2 as { method_388: () => void }).method_388();
        }
        const var3 = this.method_2983();
        const var4 = 255 | (this.method_2984() << 8);
        const var5 = this.method_2993();
        const var6 = method_4664(this.method_270(), this.method_2552(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 783 obf: bootstrap.texture
                        texture: undefined;
                        // 783 obf: bootstrap._gco
                        field_909: number | undefined;
                        // 783 obf: bootstrap._gcq
                        field_910: number | undefined;
                        // 783 obf: bootstrap._brx
                        field_941: { left: number; field_56: number; top: number; field_57: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_2552();
        let var8 = arg2.method_2019(Js5ConfigGroup_.field_1126.field_634, this.method_270());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { method_3015: (arg0: number) => unknown }).method_3015(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_1891: (
                    arg0: {
                        // 783 obf: bootstrap._lry
                        field_215: { method_1120: () => void };

                        // 783 obf: bootstrap._ltd
                        method_712: () => void;

                        // 783 obf: bootstrap._ltf
                        method_711: () => void;

                        // 783 obf: bootstrap._ltw
                        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 783 obf: bootstrap._lsg
                        method_1147: () => void;

                        // 783 obf: bootstrap._lty
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 783 obf: bootstrap._lsm
                        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 783 obf: bootstrap._lsu
                        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 783 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 783 obf: bootstrap._lsi
                        method_1148: () => void;

                        // 783 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 783 obf: bootstrap._lua
                        method_713: () => void;
                        // 783 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 783 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 783 obf: bootstrap._lsk
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_1891(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_1315: () => unknown }).method_1315();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { method_2565: () => number }).method_2565() !== -1) {
            var11 = (var8 as typeof var8 & { method_2566: () => number }).method_2566();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_3016: () => number }).method_3016() !== -1) {
            var11 = (var8 as typeof var8 & { method_3017: () => number }).method_3017();
        } else if ((var8 as typeof var8 & { method_3018: () => number }).method_3018() !== -1) {
            var11 = (var8 as typeof var8 & { method_3019: () => number }).method_3019();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.method_2019(Js5ConfigGroup_.field_1126.field_634, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.method_3015(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_1891 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_1315: () => boolean }) &
                    typeof ObjType.prototype.method_1891
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_1315() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_5877 === undefined) {
            field_5877 = EffectState({
                field_159: arg0,
                js5ResourceProvider: arg1
            });
            (field_5877.method_1043 as ((arg0: number[], arg1: number) => void) & typeof field_5877.method_1043)([0.6, 0.6, 0.6], 0);
            (field_5877.method_1044 as ((arg0: number[], arg1: number) => void) & typeof field_5877.method_1044)([0.5, 0.5, 0.5], 0);
            (field_5877.method_1046 as ((arg0: number[], arg1: number) => void) & typeof field_5877.method_1046)([-50, 10, -50], 0);
            (field_5877.method_1042 as ((arg0: number[], arg1: number) => void) & typeof field_5877.method_1042)([0, 0, 0, 0], 0);
        }
        arg0.field_215.method_1120();
        arg0.method_712();
        method_4655(arg0, field_5877);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_4663(arg0, var13, var7, var3, var4, false, ObjCountMode.field_3281, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_4663 as ((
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
                    typeof method_4663
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_4663(arg0, var13, 10, 1, 0, true, ObjCountMode.field_3281, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.method_711();
        const var16 = (
            method_4656 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_909: undefined;
                field_910: undefined;
            }) &
                typeof method_4656
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_909: var16.field_909,
            field_910: var16.field_910,
            field_941: {
                left: 0,
                field_56: 0,
                top: 0,
                field_57: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 783 obf: bootstrap.texture
                        texture: undefined;
                        // 783 obf: bootstrap._gco
                        field_909: number | undefined;
                        // 783 obf: bootstrap._gcq
                        field_910: number | undefined;
                        // 783 obf: bootstrap._brx
                        field_941: { left: number; field_56: number; top: number; field_57: number };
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

// 783 obf: bootstrap.qm.E
const method_4655 = (
    arg0: {
        // 783 obf: bootstrap._ltw
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 783 obf: bootstrap._lsg
        method_1147: () => void;

        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 783 obf: bootstrap._lsm
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 783 obf: bootstrap._lsu
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_5890 === undefined) {
        field_5890 = arg0.method_709(field_5873, field_5874, true, false, false);
        field_5890.method_65();
        var1 = true;
    }
    arg0.method_1147();
    arg0.bindOnscreenFramebuffer(field_5890);
    EffectManager.method_1056(arg1);
    arg0.method_710(0, 0, field_5873, field_5874);
    arg0.method_808(0, 0, field_5873, field_5874);
    if (!var1) {
        field_5890.method_1482();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 783 obf: bootstrap.qm.u
const field_5891 = {
    // 783 obf: bootstrap.qm.texture
    texture: undefined,
    // 783 obf: bootstrap.qm.width
    width: undefined as number | undefined,
    // 783 obf: bootstrap.qm.height
    height: undefined as number | undefined,
    // 783 obf: bootstrap.qm._gco
    field_909: undefined as number | undefined,
    // 783 obf: bootstrap.qm._gcq
    field_910: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_909: number; field_910: number };

// 783 obf: bootstrap.qm.A
const method_4656 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.method_1148();
    (
        EffectManager.method_1056 as ((arg0: null) => void) & typeof EffectManager.method_1056 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_1056)
    )(EffectManager.method_1054());
    field_5891.texture = field_5890.method_718();
    field_5891.width = field_5890.getWidth();
    field_5891.height = field_5890.getHeight();
    field_5891.field_909 = 1;
    field_5891.field_910 = 1;
    return field_5891;
};

// 783 obf: bootstrap.qm.y
const method_4657 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 783 obf: bootstrap.qm.G
const method_4658 = (
    arg0: number,
    arg1: {
        // 783 obf: bootstrap.id
        id: number;
    },
    arg2: class_87
): string => {
    if (arg0 < field_5875) {
        return method_4657(arg2.method_2646()) + arg0 + '</col>';
    }
    if (arg0 < field_5876) {
        return method_4657(arg2.method_2647()) + Math.floor(arg0 / 1e3) + LocalisedText.field_2020[arg1.id] + '</col>';
    }
    return method_4657(arg2.method_2648()) + Math.floor(arg0 / 1e6) + LocalisedText.field_2018[arg1.id] + '</col>';
};

// 783 obf: bootstrap.qm.I
const method_4659 = (
    arg0: {
        method_1120: (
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
) => arg0.method_1120(arg3, field_5880, arg2, field_5881, undefined, false, undefined, arg1);

// 783 obf: bootstrap.qm.K
const method_4660 = (
    arg0: {
        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 783 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 783 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 783 obf: bootstrap._lsm
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 783 obf: bootstrap._lsk
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 783 obf: bootstrap._gcs
        field_903: WebGLBuffer | null;
        // 783 obf: bootstrap._gct
        field_904: WebGLBuffer | null;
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
    arg0.method_710(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_903);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_904);
    arg0.gl.uniformMatrix4fv(arg1.method_658(ShaderElement.field_229.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.method_660(ShaderElement.field_348.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.method_660(ShaderElement.field_355.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 783 obf: bootstrap.qm.D
const method_4661 = (
    arg0: {
        // 783 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 783 obf: bootstrap._lua
        method_713: () => void;

        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 783 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 783 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 783 obf: bootstrap._lsm
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 783 obf: bootstrap._lsk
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
    const var1 = ShaderManager.method_682(ShaderType.field_893.id, undefined);
    ShaderManager.method_695(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_152, arg1.method_180(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_276.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_306.id),
        arg5,
        arg6
    );
    var1.method_664(ShaderElement.field_307, arg7);
    method_4660(arg0, var1, arg2, arg3, arg4, field_5889, field_5888, false);
    arg0.method_713();
};

// 783 obf: bootstrap.qm.i
const method_4662 = (
    arg0: {
        // 783 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 783 obf: bootstrap._lua
        method_713: () => void;

        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 783 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 783 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 783 obf: bootstrap._lsm
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 783 obf: bootstrap._lsk
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.method_682(ShaderType.field_894.id, undefined);
    ShaderManager.method_695(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_152, arg1.method_180(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_276.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_309.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_310.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_658: (arg0: number) => WebGLUniformLocation | null }).method_658(ShaderElement.field_311.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_4660(arg0, var1, arg2, arg3, arg4, field_5889, field_5888, false);
    arg0.method_713();
};

// 783 obf: bootstrap.qm.t
const method_4663 = (
    arg0: {
        // 783 obf: bootstrap._ltw
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 783 obf: bootstrap._ltf
        method_711: () => void;

        // 783 obf: bootstrap._ltd
        method_712: () => void;
        // 783 obf: bootstrap._lry
        field_215: { method_1120: () => void };

        // 783 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 783 obf: bootstrap._lua
        method_713: () => void;
        // 783 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 783 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 783 obf: bootstrap._lsm
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 783 obf: bootstrap._lsk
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
        // 783 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: class_87
): boolean => {
    const var1 = (
        arg1!.method_1891 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            method_1287: () => { method_1243: () => number[] };
            method_1120: (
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
            typeof ObjType.prototype.method_1891
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('1225 ');
    }
    let var2 = arg1!.method_3020();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.field_1587;
    const var3 = var1.method_1287();
    const var4 = arg1!.method_3021();
    const var5 = arg1!.method_3022();
    const var6 = var5[1] << MapConstants.field_1587;
    field_5883[0] = var5[0] << MapConstants.field_1587;
    field_5883[1] = -(var3.method_1243()[1] / 2 + var6);
    field_5883[2] = var6;
    mat4.method_616(field_5879, -AngleConversion.method_1327(var4[0]), field_5878);
    mat4.translate(field_5878, field_5883);
    mat4.method_617(field_5878, AngleConversion.method_1327(var4[1]));
    mat4.method_618(field_5878, AngleConversion.method_1327(var4[2]));
    field_5878[14] += var2;
    if (field_5885 === undefined) {
        field_5885 = arg0.method_709(field_5873, field_5874, true, false, false);
        field_5885.method_65();
        arg0.bindOnscreenFramebuffer(field_5885);
        field_5887 = field_5885.method_718()!;
        field_5887.method_65();
        field_5885.method_1482();
        field_5886 = field_5885.method_718()!;
        field_5886.method_65();
        field_5888 = QuadBuffers.method_681(arg0, 0, 0, field_5873, field_5874);
        mat4.ortho(0, field_5873, 0, field_5874, 0.1, 5e3, field_5889);
    }
    field_5884[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_5885);
        field_5885.method_804(field_5886);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_5884[0] = field_5884[1] = field_5884[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_4659(var1, field_5884, field_5878, arg9);
        if (var7) {
            arg0.method_711();
            field_5885.method_804(field_5887);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5884[0] = field_5884[1] = field_5884[2] = arg3 === 2 ? 1 : 0;
            (
                method_4662 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5886,
                    arg2: typeof field_5885,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5884
                ) => void) &
                    typeof method_4662
            )(arg0, field_5886, field_5885, field_5873, field_5874, field_5884);
            field_5885.method_804(field_5886);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5884[0] = field_5884[1] = field_5884[2] = 1;
            field_5884[3] = 0.5;
            (
                method_4661 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5887,
                    arg2: typeof field_5885,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5884
                ) => void) &
                    typeof method_4661
            )(arg0, field_5887, field_5885, field_5873, field_5874, 1 / field_5874, 0, field_5884);
            (
                method_4661 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5886,
                    arg2: typeof field_5890,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5884
                ) => void) &
                    typeof method_4661
            )(arg0, field_5886, field_5890, field_5873, field_5874, 0, 1 / field_5874, field_5884);
            field_5884[3] = 1;
            arg0.method_712();
        }
        arg0.bindOnscreenFramebuffer(field_5890);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_5885);
        field_5885.method_804(field_5886);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_4659(var1, undefined, field_5878, arg9);
        if (var8) {
            arg0.method_711();
            let var9 = field_5890;
            if (arg3 >= 2) {
                var9 = field_5885;
                field_5885.method_804(field_5887);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_5884[0] = field_5884[1] = field_5884[2] = -1;
            (
                method_4662 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5886,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5884
                ) => void) &
                    typeof method_4662
            )(arg0, field_5886, var9, field_5873, field_5874, field_5884);
            if (arg3 >= 2) {
                field_5884[0] = field_5884[1] = field_5884[2] = 1;
                (
                    method_4662 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_5887,
                        arg2: typeof field_5890,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_5884
                    ) => void) &
                        typeof method_4662
                )(arg0, field_5887, field_5890, field_5873, field_5874, field_5884);
            }
            arg0.method_712();
        }
        arg0.bindOnscreenFramebuffer(field_5890);
        if (!var8) {
            return false;
        }
    } else if (!method_4659(var1, undefined, field_5878, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.field_3282 || (arg6 === ObjCountMode.field_3283 && (arg1!.method_2564() || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            method_4658(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_966,
            0xffff00ff,
            511
        );
        arg0.method_711();
        arg0.field_215.method_1120();
        arg0.method_712();
    }
    return true;
};
// 783 obf: bootstrap.qm.C
const field_5892 = [undefined];

// 783 obf: bootstrap.qm.k
const method_4664 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.field_3282 || (arg5 === ObjCountMode.field_3283 && arg1 !== -1)) {
        if (arg1 < field_5875) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_5876) {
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
// 783 obf: bootstrap.qm.b
let field_5893: unknown;
// 783 obf: bootstrap.qm.a
let field_5894: unknown;
// 783 obf: bootstrap.qm.h
let field_5895: unknown;
