import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { class_1 } from '../../../../../unidentified/class_1';
import type { class_69 } from '../../../../../unidentified/class_69';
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

// 822 obf: bootstrap.pk
export interface Sprite extends Omit<Component, 'method_2858' | 'method_2857' | 'method_150'> {
    // 822 obf: bootstrap.pk._jxk
    method_2862(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 822 obf: bootstrap.pk._jxl
    method_2863(): void;

    // 822 obf: bootstrap.pk._jys
    method_2864(): void;

    // 822 obf: bootstrap.pk._jyu
    method_2861(
        arg0: {
            // 822 obf: bootstrap._jax
            g4s: () => number;

            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jaw
            g4: () => number;
        },
        arg1: number
    ): { field_3200: number; alpha: number };

    // 822 obf: bootstrap.pk._jyw
    method_2458(): number;

    // 822 obf: bootstrap.pk._hoj
    method_2858(arg0: number): void;

    // 822 obf: bootstrap.pk._jyx
    method_3149(): number;

    // 822 obf: bootstrap.pk._jyy
    method_3150(arg0: number): void;

    // 822 obf: bootstrap.pk._jza
    method_3151(): boolean;

    // 822 obf: bootstrap.pk._jzb
    method_3152(arg0: boolean): void;

    // 822 obf: bootstrap.pk._jzc
    method_3153(arg0: number): void;

    // 822 obf: bootstrap.pk._jzd
    method_3154(): number;

    // 822 obf: bootstrap.pk._jzf
    method_3155(): number;

    // 822 obf: bootstrap.pk._jzh
    method_3156(arg0: number): void;

    // 822 obf: bootstrap.pk._jzj
    method_3157(): boolean;

    // 822 obf: bootstrap.pk._jzl
    method_3158(arg0: boolean): void;

    // 822 obf: bootstrap.pk._jzm
    method_3159(): boolean;

    // 822 obf: bootstrap.pk._jzo
    method_3160(arg0: boolean): void;

    // 822 obf: bootstrap.pk._jzq
    method_3161(arg0: boolean): void;

    // 822 obf: bootstrap.pk._jzs
    method_3162(): boolean;

    // 822 obf: bootstrap.pk._jzt
    method_3163(arg0: boolean): void;

    // 822 obf: bootstrap.pk._hoh
    method_2857(): number;

    // 822 obf: bootstrap.pk._jzu
    method_2896(arg0: number): void;

    // 822 obf: bootstrap.pk._jzw
    method_2897(): number;

    // 822 obf: bootstrap.pk._jzy
    method_2898(arg0: number): void;

    // 822 obf: bootstrap.pk._jzz
    method_3164(arg0: number): void;

    // 822 obf: bootstrap.pk._kaa
    method_3165(): number;

    // 822 obf: bootstrap.pk._kac
    method_2899(): boolean;

    // 822 obf: bootstrap.pk._kae
    method_2900(arg0: boolean): void;

    // 822 obf: bootstrap.pk._kag
    method_3166(): number;

    // 822 obf: bootstrap.pk._gcp
    method_2235(arg0: unknown): void;

    // 822 obf: bootstrap.pk._kak
    method_3167(arg0: unknown): void;

    // 822 obf: bootstrap.pk._kao
    method_3168(arg0: unknown): void;

    // 822 obf: bootstrap.pk._kaq
    method_3169(): unknown;

    // 822 obf: bootstrap.pk._kas
    method_3170(): unknown;

    // 822 obf: bootstrap.pk._kat
    method_3171(arg0: number): void;

    // 822 obf: bootstrap.pk._kau
    method_3172(): number;

    // 822 obf: bootstrap.pk._kaw
    method_3173(arg0: number): void;

    // 822 obf: bootstrap.pk._kay
    method_3174(): number;

    // 822 obf: bootstrap.pk._kba
    method_3175(arg0: number): void;

    // 822 obf: bootstrap.pk._kbb
    method_3176(): number;

    // 822 obf: bootstrap.pk._kbc
    method_3177(): number;

    // 822 obf: bootstrap.pk._kbd
    method_3178(arg0: number): void;

    // 822 obf: bootstrap.pk._kbf
    method_3179(): unknown;

    // 822 obf: bootstrap.pk._kbg
    method_3180(arg0: unknown): void;

    // 822 obf: bootstrap.pk._kbi
    method_3181(): class_1 | null | undefined;

    // 822 obf: bootstrap.pk._kbl
    method_3182(): unknown;

    // 822 obf: bootstrap.pk._kbm
    method_3183(): unknown;

    // 822 obf: bootstrap.pk._kbn
    method_3184(): void;

    // 822 obf: bootstrap.pk._jk
    method_150(): void;

    // 822 obf: bootstrap.pk._kbp
    method_3185(
        arg0: {
            // 822 obf: bootstrap._mcp
            field_844: { method_601: () => void };

            // 822 obf: bootstrap._mdt
            method_382: () => void;

            // 822 obf: bootstrap._mdv
            method_381: () => void;

            // 822 obf: bootstrap._mei
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 822 obf: bootstrap._mcx
            method_786: () => void;

            // 822 obf: bootstrap._meo
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 822 obf: bootstrap._mdc
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 822 obf: bootstrap._mdk
            method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap._mcz
            method_787: () => void;

            // 822 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 822 obf: bootstrap._mep
            method_329: () => void;
            // 822 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 822 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 822 obf: bootstrap._mdb
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_64: unknown;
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
                arg0: { method_379: () => Texture2D | undefined; method_155: () => void; method_156: () => void } | null
            ) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_381: () => void;
            method_382: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_329: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_179: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_414: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_327: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_328: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_156: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_155: () => void;
                    method_379: () => Texture2D | undefined;
                } | null
            ) => void;
            method_380: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_173: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_69
    ): unknown;
    // 822 obf: bootstrap.pk._jxm
    graphic: number;
    // 822 obf: bootstrap.pk._jxo
    field_3424: number;
    // 822 obf: bootstrap.pk._jxq
    field_3425: boolean;
    // 822 obf: bootstrap.pk._jxr
    field_3426: number;
    // 822 obf: bootstrap.pk._jxs
    field_3427: number;
    // 822 obf: bootstrap.pk._jxt
    field_3428: boolean;
    // 822 obf: bootstrap.pk._jxv
    field_3429: boolean;
    // 822 obf: bootstrap.pk._jxx
    field_3430: boolean;
    // 822 obf: bootstrap.pk._jxy
    field_3431: boolean;
    // 822 obf: bootstrap.pk._jxz
    field_3234: number;
    // 822 obf: bootstrap.pk._jyb
    field_3235: number;
    // 822 obf: bootstrap.pk._jyc
    field_3432: number;
    // 822 obf: bootstrap.pk._jyf
    field_3236: boolean;
    // 822 obf: bootstrap.pk._jyg
    field_3433: number;
    // 822 obf: bootstrap.pk._jyi
    field_3434: number;
    // 822 obf: bootstrap.pk._jyk
    field_3435: number;
    // 822 obf: bootstrap.pk._jyl
    field_3436: number;
    // 822 obf: bootstrap.pk._jym
    field_3437: number;
    // 822 obf: bootstrap.pk._jyn
    field_3438: number;
    // 822 obf: bootstrap.pk._jyp
    field_3439: number;
    // 822 obf: bootstrap.pk._jyr
    field_3440: { texture: { method_150: () => void } } | undefined;
    // 822 obf: bootstrap.pk._bsh
    field_539: number | undefined;
    // 822 obf: bootstrap.pk._kai
    field_3441: unknown;
    // 822 obf: bootstrap.pk._kam
    field_3442: unknown;
    // 822 obf: bootstrap.pk._kap
    field_3443: unknown;
    // 822 obf: bootstrap.pk._kbj
    field_3444:
        | {
              method_570: () => unknown;
              method_569: () => { method_403: (arg0: unknown) => { field_545: unknown } };
              method_554: () => unknown;
              method_150: () => void;
          }
        | undefined;
}

// 822 obf: bootstrap.pk

// Candidate method: _jk = destroy
// Candidate method: _jyu = decodeSpecific

// 822 obf: bootstrap.pk.F
const field_6078 = 36;
// 822 obf: bootstrap.pk.g
const field_6079 = 32;
// 822 obf: bootstrap.pk.r
const field_6080 = 1e5;
// 822 obf: bootstrap.pk.J
const field_6081 = 1e7;
// 822 obf: bootstrap.pk.o
let field_6082: EffectState;
// 822 obf: bootstrap.pk.t
const field_6083 = mat4.create();
// 822 obf: bootstrap.pk.L
const field_6084 = mat4.method_225();
// 822 obf: bootstrap.pk.u
const field_6085 = new ViewTransforms(
    mat4.method_260(16, 16, 512, 512, 50, 0x7fffffff, field_6078, field_6079) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 822 obf: bootstrap.pk.n
const field_6086 = mat3_.method_225();
// 822 obf: bootstrap.pk.H
let field_6087 = new ViewCamera();
field_6087.getViewMatrix(field_6085.viewMatrix);
field_6087.method_697(field_6085.field_962);
// 822 obf: bootstrap.pk.H
(field_6087 as typeof field_6087 | undefined) = undefined;
// 822 obf: bootstrap.pk.c
const field_6088 = vec3.create();
// 822 obf: bootstrap.pk.s
const field_6089 = new Float32Array(4);
// 822 obf: bootstrap.pk.j
let field_6090: Framebuffer;
// 822 obf: bootstrap.pk.e
let field_6091: Texture2D;
// 822 obf: bootstrap.pk.d
let field_6092: Texture2D;
// 822 obf: bootstrap.pk.A
let field_6093: {
    // 822 obf: bootstrap._gjv
    field_532: WebGLBuffer | null;
    // 822 obf: bootstrap._gjw
    field_533: WebGLBuffer | null;
};
// 822 obf: bootstrap.pk.m
const field_6094 = mat4.create();
// 822 obf: bootstrap.pk.q
let field_6095: Framebuffer;

// 822 obf: bootstrap.pk.<init>
// 822 obf: bootstrap.pk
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
    this.method_2863();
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
    // 822 obf: bootstrap.pk.<init>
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

    // 822 obf: bootstrap.pk.<init>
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
    // 822 obf: bootstrap.pk.prototype
    prototype: Pick<
        Sprite,
        | 'method_2862'
        | 'method_2863'
        | 'method_2864'
        | 'method_2861'
        | 'method_2458'
        | 'method_2858'
        | 'method_3149'
        | 'method_3150'
        | 'method_3151'
        | 'method_3152'
        | 'method_3153'
        | 'method_3154'
        | 'method_3155'
        | 'method_3156'
        | 'method_3157'
        | 'method_3158'
        | 'method_3159'
        | 'method_3160'
        | 'method_3161'
        | 'method_3162'
        | 'method_3163'
        | 'method_2857'
        | 'method_2896'
        | 'method_2897'
        | 'method_2898'
        | 'method_3164'
        | 'method_3165'
        | 'method_2899'
        | 'method_2900'
        | 'method_3166'
        | 'method_2235'
        | 'method_3167'
        | 'method_3168'
        | 'method_3169'
        | 'method_3170'
        | 'method_3171'
        | 'method_3172'
        | 'method_3173'
        | 'method_3174'
        | 'method_3175'
        | 'method_3176'
        | 'method_3177'
        | 'method_3178'
        | 'method_3179'
        | 'method_3180'
        | 'method_3181'
        | 'method_3182'
        | 'method_3183'
        | 'method_3184'
        | 'method_150'
        | 'method_3185'
    >;
};
BrowserRuntime.method_15(Component, Sprite);
// 822 obf: bootstrap.pk
class SpriteMethods {
    // 822 obf: bootstrap.pk._jxk
    method_2862(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2784(arg0, arg1, arg2, arg3, arg4);
    }

    // 822 obf: bootstrap.pk._jxl
    method_2863(this: Sprite): void {
        this.graphic = -1;
        this.field_3424 = 0;
        this.field_3425 = false;
        this.field_3426 = 0;
        this.field_3427 = 0;
        this.field_3428 = false;
        this.field_3429 = false;
        this.field_3430 = false;
        this.field_3431 = false;
        this.field_3234 = -1;
        this.field_3235 = 0;
        this.field_3432 = ObjCountMode.field_3423;
        this.field_3236 = false;
        this.field_3433 = -1;
        this.field_3434 = 0;
        this.field_3435 = 0;
        this.field_3436 = 0;
        this.field_3437 = 0;
        this.field_3438 = 0;
        this.field_3439 = -1;
        this.field_3440 = undefined;
        this.field_539 = undefined;
        this.method_3184();
    }

    // 822 obf: bootstrap.pk._jys
    method_2864(this: Sprite): void {
        this.method_2863();
        this.method_2785();
    }

    // 822 obf: bootstrap.pk._jyu
    method_2861(
        this: Sprite,
        arg0: {
            // 822 obf: bootstrap._jax
            g4s: () => number;

            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jaw
            g4: () => number;
        },
        arg1: number
    ): { field_3200: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_3424 = arg0.method_116();
        const var1 = arg0.g1();
        this.field_3425 = (var1 & 1) !== 0;
        this.field_3430 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_3426 = arg0.g1();
        this.field_3427 = arg0.g4();
        this.field_3428 = arg0.g1() === 1;
        this.field_3429 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_3431 = arg0.g1() === 1;
        }
        return {
            field_3200: var3,
            alpha: var2
        };
    }

    // 822 obf: bootstrap.pk._jyw
    method_2458(this: Sprite): number {
        return this.graphic;
    }

    // 822 obf: bootstrap.pk._hoj
    method_2858(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_539 = undefined;
    }

    // 822 obf: bootstrap.pk._jyx
    method_3149(this: Sprite): number {
        return this.field_3424;
    }

    // 822 obf: bootstrap.pk._jyy
    method_3150(this: Sprite, arg0: number): void {
        this.field_3424 = arg0;
    }

    // 822 obf: bootstrap.pk._jza
    method_3151(this: Sprite): boolean {
        return this.field_3425;
    }

    // 822 obf: bootstrap.pk._jzb
    method_3152(this: Sprite, arg0: boolean): void {
        this.field_3425 = arg0;
    }

    // 822 obf: bootstrap.pk._jzc
    method_3153(this: Sprite, arg0: number): void {
        this.field_3426 = arg0;
        this.field_539 = undefined;
    }

    // 822 obf: bootstrap.pk._jzd
    method_3154(this: Sprite): number {
        return this.field_3426;
    }

    // 822 obf: bootstrap.pk._jzf
    method_3155(this: Sprite): number {
        return this.field_3427;
    }

    // 822 obf: bootstrap.pk._jzh
    method_3156(this: Sprite, arg0: number): void {
        this.field_3427 = arg0;
        this.field_539 = undefined;
    }

    // 822 obf: bootstrap.pk._jzj
    method_3157(this: Sprite): boolean {
        return this.field_3428;
    }

    // 822 obf: bootstrap.pk._jzl
    method_3158(this: Sprite, arg0: boolean): void {
        this.field_3428 = arg0;
    }

    // 822 obf: bootstrap.pk._jzm
    method_3159(this: Sprite): boolean {
        return this.field_3429;
    }

    // 822 obf: bootstrap.pk._jzo
    method_3160(this: Sprite, arg0: boolean): void {
        this.field_3429 = arg0;
    }

    // 822 obf: bootstrap.pk._jzq
    method_3161(this: Sprite, arg0: boolean): void {
        this.field_3430 = arg0;
        this.field_539 = undefined;
    }

    // 822 obf: bootstrap.pk._jzs
    method_3162(this: Sprite): boolean {
        return this.field_3431;
    }

    // 822 obf: bootstrap.pk._jzt
    method_3163(this: Sprite, arg0: boolean): void {
        this.field_3431 = arg0;
    }

    // 822 obf: bootstrap.pk._hoh
    method_2857(this: Sprite): number {
        return this.field_3234;
    }

    // 822 obf: bootstrap.pk._jzu
    method_2896(this: Sprite, arg0: number): void {
        this.field_3234 = arg0;
    }

    // 822 obf: bootstrap.pk._jzw
    method_2897(this: Sprite): number {
        return this.field_3235;
    }

    // 822 obf: bootstrap.pk._jzy
    method_2898(this: Sprite, arg0: number): void {
        this.field_3235 = arg0;
    }

    // 822 obf: bootstrap.pk._jzz
    method_3164(this: Sprite, arg0: number): void {
        this.field_3432 = arg0;
    }

    // 822 obf: bootstrap.pk._kaa
    method_3165(this: Sprite): number {
        return this.field_3432;
    }

    // 822 obf: bootstrap.pk._kac
    method_2899(this: Sprite): boolean {
        return this.field_3236;
    }

    // 822 obf: bootstrap.pk._kae
    method_2900(this: Sprite, arg0: boolean): void {
        this.field_3236 = arg0;
    }

    // 822 obf: bootstrap.pk._kag
    method_3166(this: Sprite): number {
        return this.field_3433;
    }

    // 822 obf: bootstrap.pk._gcp
    method_2235(this: Sprite, arg0: unknown): void {
        this.field_3441 = arg0;
    }

    // 822 obf: bootstrap.pk._kak
    method_3167(this: Sprite, arg0: unknown): void {
        this.field_3442 = arg0;
    }

    // 822 obf: bootstrap.pk._kao
    method_3168(this: Sprite, arg0: unknown): void {
        this.field_3443 = arg0;
    }

    // 822 obf: bootstrap.pk._kaq
    method_3169(this: Sprite): unknown {
        return this.field_3442;
    }

    // 822 obf: bootstrap.pk._kas
    method_3170(this: Sprite): unknown {
        return this.field_3443;
    }

    // 822 obf: bootstrap.pk._kat
    method_3171(this: Sprite, arg0: number): void {
        this.field_3436 = arg0;
    }

    // 822 obf: bootstrap.pk._kau
    method_3172(this: Sprite): number {
        return this.field_3436;
    }

    // 822 obf: bootstrap.pk._kaw
    method_3173(this: Sprite, arg0: number): void {
        this.field_3437 = arg0;
    }

    // 822 obf: bootstrap.pk._kay
    method_3174(this: Sprite): number {
        return this.field_3437;
    }

    // 822 obf: bootstrap.pk._kba
    method_3175(this: Sprite, arg0: number): void {
        this.field_3438 = arg0;
    }

    // 822 obf: bootstrap.pk._kbb
    method_3176(this: Sprite): number {
        return this.field_3438;
    }

    // 822 obf: bootstrap.pk._kbc
    method_3177(this: Sprite): number {
        return this.field_3439;
    }

    // 822 obf: bootstrap.pk._kbd
    method_3178(this: Sprite, arg0: number): void {
        this.field_3439 = arg0;
    }

    // 822 obf: bootstrap.pk._kbf
    method_3179(this: Sprite): unknown {
        return this.field_3440;
    }

    // 822 obf: bootstrap.pk._kbg
    method_3180(this: Sprite, arg0: unknown): void {
        this.field_3440 = arg0 as { texture: { method_150: () => void } } | undefined;
    }

    // 822 obf: bootstrap.pk._kbi
    method_3181(this: Sprite):
        | {
              method_570: () => unknown;
              method_569: () => { method_403: (arg0: unknown) => { field_545: unknown } };
              method_554: () => unknown;
              method_150: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_539 === undefined) {
            this.method_3184();
            this.field_539 = this.graphic + ((this.field_3430 ? 1 : 0) << 16) + (this.field_3426 << 17) + this.field_3427 * Math.pow(2, 19);
        }
        if (this.field_3444 === undefined) {
            this.field_3444 = RGBAImage.method_561(this.field_539) as
                | {
                      method_570: () => unknown;
                      method_569: () => { method_403: (arg0: unknown) => { field_545: unknown } };
                      method_554: () => unknown;
                      method_150: () => void;
                  }
                | undefined;
        }
        if (this.field_3444!.method_570()) {
            return this.field_3444;
        } else {
            return null;
        }
    }

    // 822 obf: bootstrap.pk._kbl
    method_3182(this: Sprite): unknown {
        if (this.field_3444 === undefined) {
            this.method_3181();
            if (this.field_3444 === undefined) {
                return null;
            }
        }
        if (!this.field_3444.method_570()) {
            return null;
        }
        const var1 = this.field_3444.method_569();
        const var2 = var1.method_403(this.field_3444.method_554());
        return var2.field_545;
    }

    // 822 obf: bootstrap.pk._kbm
    method_3183(this: Sprite): unknown {
        if (this.field_3444 === undefined) {
            this.method_3181();
            if (this.field_3444 === undefined) {
                return null;
            }
        }
        if (!this.field_3444.method_570()) {
            return null;
        }
        const var1 = this.field_3444.method_569();
        const var2 = var1.method_403(this.field_3444.method_554());
        return (var2 as typeof var2 & { field_546: unknown }).field_546;
    }

    // 822 obf: bootstrap.pk._kbn
    method_3184(this: Sprite): void {
        if (this.field_3444 !== undefined) {
            this.field_3444.method_150();
            this.field_3444 = undefined;
        }
    }

    // 822 obf: bootstrap.pk._jk
    method_150(this: Sprite): void {
        this.method_3184();
        if (this.field_3440 !== undefined && this.field_3440 !== null) {
            this.field_3440.texture.method_150();
        }
        this.field_3440 = undefined;
    }

    // 822 obf: bootstrap.pk._kbp
    method_3185(
        this: Sprite,
        arg0: {
            // 822 obf: bootstrap._mcp
            field_844: { method_601: () => void };

            // 822 obf: bootstrap._mdt
            method_382: () => void;

            // 822 obf: bootstrap._mdv
            method_381: () => void;

            // 822 obf: bootstrap._mei
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 822 obf: bootstrap._mcx
            method_786: () => void;

            // 822 obf: bootstrap._meo
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 822 obf: bootstrap._mdc
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 822 obf: bootstrap._mdk
            method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap._mcz
            method_787: () => void;

            // 822 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 822 obf: bootstrap._mep
            method_329: () => void;
            // 822 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 822 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 822 obf: bootstrap._mdb
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_64: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_379: () => unknown; method_155: () => void; method_156: () => void } | null) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_381: () => void;
            method_382: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_329: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_179: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_414: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_327: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_328: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_156: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_155: () => void;
                    method_379: () => unknown;
                } | null
            ) => void;
            method_380: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_173: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_69
    ): unknown {
        let var1: {
            // 822 obf: bootstrap.texture
            texture: undefined;
            // 822 obf: bootstrap._gjr
            field_536: number | undefined;
            // 822 obf: bootstrap._gjt
            field_537: number | undefined;
            // 822 obf: bootstrap._bsm
            field_541: { left: number; field_609: number; top: number; field_610: number };
        };

        const var2 = (this.method_2786() as { method_3186: () => unknown }).method_3186();
        if (!this.method_2899()) {
            arg3 = undefined;
        }
        if (field_6098 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_6098) {
            (var2 as { method_33: () => void }).method_33();
        }
        if (field_6099 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_6099) {
            (var2 as { method_33: () => void }).method_33();
        }
        if (field_6100 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_6100) {
            (var2 as { method_33: () => void }).method_33();
        }
        const var3 = this.method_3154();
        const var4 = 255 | (this.method_3155() << 8);
        const var5 = this.method_3165();
        const var6 = method_4837(this.method_2857(), this.method_2897(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 822 obf: bootstrap.texture
                        texture: undefined;
                        // 822 obf: bootstrap._gjr
                        field_536: number | undefined;
                        // 822 obf: bootstrap._gjt
                        field_537: number | undefined;
                        // 822 obf: bootstrap._bsm
                        field_541: { left: number; field_609: number; top: number; field_610: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_2897();
        let var8 = arg2.method_1505(Js5ConfigGroup_.field_624.field_614, this.method_2857());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { method_2919: (arg0: number) => unknown }).method_2919(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_2452: (
                    arg0: {
                        // 822 obf: bootstrap._mcp
                        field_844: { method_601: () => void };

                        // 822 obf: bootstrap._mdt
                        method_382: () => void;

                        // 822 obf: bootstrap._mdv
                        method_381: () => void;

                        // 822 obf: bootstrap._mei
                        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 822 obf: bootstrap._mcx
                        method_786: () => void;

                        // 822 obf: bootstrap._meo
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 822 obf: bootstrap._mdc
                        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 822 obf: bootstrap._mdk
                        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 822 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 822 obf: bootstrap._mcz
                        method_787: () => void;

                        // 822 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 822 obf: bootstrap._mep
                        method_329: () => void;
                        // 822 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 822 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 822 obf: bootstrap._mdb
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_2452(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_967: () => unknown }).method_967();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { method_3187: () => number }).method_3187() !== -1) {
            var11 = (var8 as typeof var8 & { method_3188: () => number }).method_3188();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_3189: () => number }).method_3189() !== -1) {
            var11 = (var8 as typeof var8 & { method_3190: () => number }).method_3190();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_3191: () => number }).method_3191() !== -1) {
            var11 = (var8 as typeof var8 & { method_3192: () => number }).method_3192();
        } else if ((var8 as typeof var8 & { method_3193: () => number }).method_3193() !== -1) {
            var11 = (var8 as typeof var8 & { method_3194: () => number }).method_3194();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.method_1505(Js5ConfigGroup_.field_624.field_614, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.method_2919(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_2452 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_967: () => boolean }) &
                    typeof ObjType.prototype.method_2452
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_967() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_6082 === undefined) {
            field_6082 = EffectState({
                field_236: arg0,
                js5ResourceProvider: arg1
            });
            (field_6082.method_527 as ((arg0: number[], arg1: number) => void) & typeof field_6082.method_527)([0.6, 0.6, 0.6], 0);
            (field_6082.method_528 as ((arg0: number[], arg1: number) => void) & typeof field_6082.method_528)([0.5, 0.5, 0.5], 0);
            (field_6082.method_530 as ((arg0: number[], arg1: number) => void) & typeof field_6082.method_530)([-50, 10, -50], 0);
            (field_6082.method_526 as ((arg0: number[], arg1: number) => void) & typeof field_6082.method_526)([0, 0, 0, 0], 0);
        }
        arg0.field_844.method_601();
        arg0.method_382();
        method_4828(arg0, field_6082);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_4836(arg0, var13, var7, var3, var4, false, ObjCountMode.field_3421, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_4836 as ((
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
                    typeof method_4836
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_4836(arg0, var13, 10, 1, 0, true, ObjCountMode.field_3421, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.method_381();
        const var16 = (
            method_4829 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_536: undefined;
                field_537: undefined;
            }) &
                typeof method_4829
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_536: var16.field_536,
            field_537: var16.field_537,
            field_541: {
                left: 0,
                field_609: 0,
                top: 0,
                field_610: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 822 obf: bootstrap.texture
                        texture: undefined;
                        // 822 obf: bootstrap._gjr
                        field_536: number | undefined;
                        // 822 obf: bootstrap._gjt
                        field_537: number | undefined;
                        // 822 obf: bootstrap._bsm
                        field_541: { left: number; field_609: number; top: number; field_610: number };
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

// 822 obf: bootstrap.pk.E
const method_4828 = (
    arg0: {
        // 822 obf: bootstrap._mei
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 822 obf: bootstrap._mcx
        method_786: () => void;

        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 822 obf: bootstrap._mdc
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 822 obf: bootstrap._mdk
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_6095 === undefined) {
        field_6095 = arg0.method_173(field_6078, field_6079, true, false, false);
        field_6095.method_155();
        var1 = true;
    }
    arg0.method_786();
    arg0.bindOnscreenFramebuffer(field_6095);
    EffectManager.method_542(arg1);
    arg0.method_380(0, 0, field_6078, field_6079);
    arg0.method_178(0, 0, field_6078, field_6079);
    if (!var1) {
        field_6095.method_1230();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 822 obf: bootstrap.pk.x
const field_6096 = {
    // 822 obf: bootstrap.pk.texture
    texture: undefined,
    // 822 obf: bootstrap.pk.width
    width: undefined as number | undefined,
    // 822 obf: bootstrap.pk.height
    height: undefined as number | undefined,
    // 822 obf: bootstrap.pk._gjr
    field_536: undefined as number | undefined,
    // 822 obf: bootstrap.pk._gjt
    field_537: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_536: number; field_537: number };

// 822 obf: bootstrap.pk.D
const method_4829 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.method_787();
    (
        EffectManager.method_542 as ((arg0: null) => void) & typeof EffectManager.method_542 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_542)
    )(EffectManager.method_541());
    field_6096.texture = field_6095.method_379();
    field_6096.width = field_6095.getWidth();
    field_6096.height = field_6095.getHeight();
    field_6096.field_536 = 1;
    field_6096.field_537 = 1;
    return field_6096;
};

// 822 obf: bootstrap.pk.z
const method_4830 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 822 obf: bootstrap.pk.G
const method_4831 = (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap.id
        id: number;
    },
    arg2: class_69
): string => {
    if (arg0 < field_6080) {
        return method_4830(arg2.method_2335()) + arg0 + '</col>';
    }
    if (arg0 < field_6081) {
        return method_4830(arg2.method_2336()) + Math.floor(arg0 / 1e3) + LocalisedText.field_2504[arg1.id] + '</col>';
    }
    return method_4830(arg2.method_2337()) + Math.floor(arg0 / 1e6) + LocalisedText.field_2502[arg1.id] + '</col>';
};

// 822 obf: bootstrap.pk.I
const method_4832 = (
    arg0: {
        method_601: (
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
) => arg0.method_601(arg3, field_6085, arg2, field_6086, undefined, false, undefined, arg1);

// 822 obf: bootstrap.pk.K
const method_4833 = (
    arg0: {
        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 822 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 822 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 822 obf: bootstrap._mdc
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 822 obf: bootstrap._mdb
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 822 obf: bootstrap._gjv
        field_532: WebGLBuffer | null;
        // 822 obf: bootstrap._gjw
        field_533: WebGLBuffer | null;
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
    arg0.method_380(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_532);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_533);
    arg0.gl.uniformMatrix4fv(arg1.method_310(ShaderElement.field_243.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.method_312(ShaderElement.field_362.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.method_312(ShaderElement.field_369.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 822 obf: bootstrap.pk.C
const method_4834 = (
    arg0: {
        // 822 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 822 obf: bootstrap._mep
        method_329: () => void;

        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 822 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 822 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 822 obf: bootstrap._mdc
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 822 obf: bootstrap._mdb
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
    const var1 = ShaderManager.getShader(ShaderType.field_465.id, undefined);
    ShaderManager.method_324(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_225, arg1.method_165(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_290.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_320.id),
        arg5,
        arg6
    );
    var1.method_197(ShaderElement.field_321, arg7);
    method_4833(arg0, var1, arg2, arg3, arg4, field_6094, field_6093, false);
    arg0.method_329();
};

// 822 obf: bootstrap.pk.i
const method_4835 = (
    arg0: {
        // 822 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 822 obf: bootstrap._mep
        method_329: () => void;

        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 822 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 822 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 822 obf: bootstrap._mdc
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 822 obf: bootstrap._mdb
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_466.id, undefined);
    ShaderManager.method_324(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_225, arg1.method_165(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_290.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_323.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_324.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_310: (arg0: number) => WebGLUniformLocation | null }).method_310(ShaderElement.field_325.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_4833(arg0, var1, arg2, arg3, arg4, field_6094, field_6093, false);
    arg0.method_329();
};

// 822 obf: bootstrap.pk.v
const method_4836 = (
    arg0: {
        // 822 obf: bootstrap._mei
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 822 obf: bootstrap._mdv
        method_381: () => void;

        // 822 obf: bootstrap._mdt
        method_382: () => void;
        // 822 obf: bootstrap._mcp
        field_844: { method_601: () => void };

        // 822 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 822 obf: bootstrap._mep
        method_329: () => void;
        // 822 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 822 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 822 obf: bootstrap._mdc
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 822 obf: bootstrap._mdb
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
        // 822 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: class_69
): boolean => {
    const var1 = (
        arg1!.method_2452 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            method_939: () => { method_620: () => number[] };
            method_601: (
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
            typeof ObjType.prototype.method_2452
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('1071 ');
    }
    let var2 = arg1!.method_3195();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.field_1134;
    const var3 = var1.method_939();
    const var4 = arg1!.method_3196();
    const var5 = arg1!.method_3197();
    const var6 = var5[1] << MapConstants.field_1134;
    field_6088[0] = var5[0] << MapConstants.field_1134;
    field_6088[1] = -(var3.method_620()[1] / 2 + var6);
    field_6088[2] = var6;
    mat4.method_252(field_6084, -AngleConversion.method_1604(var4[0]), field_6083);
    mat4.translate(field_6083, field_6088);
    mat4.method_253(field_6083, AngleConversion.method_1604(var4[1]));
    mat4.method_254(field_6083, AngleConversion.method_1604(var4[2]));
    field_6083[14] += var2;
    if (field_6090 === undefined) {
        field_6090 = arg0.method_173(field_6078, field_6079, true, false, false);
        field_6090.method_155();
        arg0.bindOnscreenFramebuffer(field_6090);
        field_6092 = field_6090.method_379()!;
        field_6092.method_155();
        field_6090.method_1230();
        field_6091 = field_6090.method_379()!;
        field_6091.method_155();
        field_6093 = QuadBuffers.method_378(arg0, 0, 0, field_6078, field_6079);
        mat4.ortho(0, field_6078, 0, field_6079, 0.1, 5e3, field_6094);
    }
    field_6089[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_6090);
        field_6090.method_174(field_6091);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_6089[0] = field_6089[1] = field_6089[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_4832(var1, field_6089, field_6083, arg9);
        if (var7) {
            arg0.method_381();
            field_6090.method_174(field_6092);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_6089[0] = field_6089[1] = field_6089[2] = arg3 === 2 ? 1 : 0;
            (
                method_4835 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6091,
                    arg2: typeof field_6090,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_6089
                ) => void) &
                    typeof method_4835
            )(arg0, field_6091, field_6090, field_6078, field_6079, field_6089);
            field_6090.method_174(field_6091);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_6089[0] = field_6089[1] = field_6089[2] = 1;
            field_6089[3] = 0.5;
            (
                method_4834 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6092,
                    arg2: typeof field_6090,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_6089
                ) => void) &
                    typeof method_4834
            )(arg0, field_6092, field_6090, field_6078, field_6079, 1 / field_6079, 0, field_6089);
            (
                method_4834 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6091,
                    arg2: typeof field_6095,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_6089
                ) => void) &
                    typeof method_4834
            )(arg0, field_6091, field_6095, field_6078, field_6079, 0, 1 / field_6079, field_6089);
            field_6089[3] = 1;
            arg0.method_382();
        }
        arg0.bindOnscreenFramebuffer(field_6095);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_6090);
        field_6090.method_174(field_6091);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_4832(var1, undefined, field_6083, arg9);
        if (var8) {
            arg0.method_381();
            let var9 = field_6095;
            if (arg3 >= 2) {
                var9 = field_6090;
                field_6090.method_174(field_6092);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_6089[0] = field_6089[1] = field_6089[2] = -1;
            (
                method_4835 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_6091,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_6089
                ) => void) &
                    typeof method_4835
            )(arg0, field_6091, var9, field_6078, field_6079, field_6089);
            if (arg3 >= 2) {
                field_6089[0] = field_6089[1] = field_6089[2] = 1;
                (
                    method_4835 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_6092,
                        arg2: typeof field_6095,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_6089
                    ) => void) &
                        typeof method_4835
                )(arg0, field_6092, field_6095, field_6078, field_6079, field_6089);
            }
            arg0.method_382();
        }
        arg0.bindOnscreenFramebuffer(field_6095);
        if (!var8) {
            return false;
        }
    } else if (!method_4832(var1, undefined, field_6083, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.field_3422 || (arg6 === ObjCountMode.field_3423 && (arg1!.method_3198() === 1 || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_773
        )(
            method_4831(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_763: () => { method_764: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_528,
            0xffff00ff,
            511
        );
        arg0.method_381();
        arg0.field_844.method_601();
        arg0.method_382();
    }
    return true;
};
// 822 obf: bootstrap.pk.B
const field_6097 = [undefined];

// 822 obf: bootstrap.pk.k
const method_4837 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.field_3422 || (arg5 === ObjCountMode.field_3423 && arg1 !== -1)) {
        if (arg1 < field_6080) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_6081) {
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
// 822 obf: bootstrap.pk.b
let field_6098: unknown;
// 822 obf: bootstrap.pk.a
let field_6099: unknown;
// 822 obf: bootstrap.pk.h
let field_6100: unknown;
