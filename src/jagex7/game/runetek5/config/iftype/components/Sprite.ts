import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { class_5 } from '../../../../../unidentified/class_5';
import type { class_72 } from '../../../../../unidentified/class_72';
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

// 780 obf: bootstrap.ma
export interface Sprite extends Omit<Component, 'method_1758' | 'method_1757' | 'method_607'> {
    // 780 obf: bootstrap.ma._jqb
    method_1765(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 780 obf: bootstrap.ma._jqd
    method_2427(): void;

    // 780 obf: bootstrap.ma._jrh
    method_1766(): void;

    // 780 obf: bootstrap.ma._jri
    method_1764(
        arg0: {
            // 780 obf: bootstrap._itv
            g4s: () => number;

            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itu
            g4: () => number;
        },
        arg1: number
    ): { field_2148: number; alpha: number };

    // 780 obf: bootstrap.ma._jrk
    method_2149(): number;

    // 780 obf: bootstrap.ma._his
    method_1758(arg0: number): void;

    // 780 obf: bootstrap.ma._jrl
    method_2530(): number;

    // 780 obf: bootstrap.ma._jrn
    method_2531(arg0: number): void;

    // 780 obf: bootstrap.ma._jrp
    method_2532(): boolean;

    // 780 obf: bootstrap.ma._jrr
    method_2533(arg0: boolean): void;

    // 780 obf: bootstrap.ma._jrt
    method_2534(arg0: number): void;

    // 780 obf: bootstrap.ma._jrv
    method_2535(): number;

    // 780 obf: bootstrap.ma._jrw
    method_2536(): number;

    // 780 obf: bootstrap.ma._jry
    method_2537(arg0: number): void;

    // 780 obf: bootstrap.ma._jsa
    method_2538(): boolean;

    // 780 obf: bootstrap.ma._jsc
    method_2539(arg0: boolean): void;

    // 780 obf: bootstrap.ma._jsd
    method_2540(): boolean;

    // 780 obf: bootstrap.ma._jsf
    method_2541(arg0: boolean): void;

    // 780 obf: bootstrap.ma._jsg
    method_2542(arg0: boolean): void;

    // 780 obf: bootstrap.ma._jsh
    method_2543(): boolean;

    // 780 obf: bootstrap.ma._jsj
    method_2544(arg0: boolean): void;

    // 780 obf: bootstrap.ma._hir
    method_1757(): number;

    // 780 obf: bootstrap.ma._jsk
    method_2459(arg0: number): void;

    // 780 obf: bootstrap.ma._jsl
    method_2460(): number;

    // 780 obf: bootstrap.ma._jsn
    method_2461(arg0: number): void;

    // 780 obf: bootstrap.ma._jsp
    method_2545(arg0: number): void;

    // 780 obf: bootstrap.ma._jsr
    method_2546(): number;

    // 780 obf: bootstrap.ma._jss
    method_2462(): boolean;

    // 780 obf: bootstrap.ma._jst
    method_2463(arg0: boolean): void;

    // 780 obf: bootstrap.ma._jsu
    method_2547(): number;

    // 780 obf: bootstrap.ma._fxc
    method_2548(arg0: unknown): void;

    // 780 obf: bootstrap.ma._jsw
    method_2549(arg0: unknown): void;

    // 780 obf: bootstrap.ma._jsz
    method_2550(arg0: unknown): void;

    // 780 obf: bootstrap.ma._jtc
    method_2551(): unknown;

    // 780 obf: bootstrap.ma._jte
    method_2552(): unknown;

    // 780 obf: bootstrap.ma._jtg
    method_2553(arg0: number): void;

    // 780 obf: bootstrap.ma._jth
    method_2554(): number;

    // 780 obf: bootstrap.ma._jtj
    method_2555(arg0: number): void;

    // 780 obf: bootstrap.ma._jtl
    method_2556(): number;

    // 780 obf: bootstrap.ma._jtn
    method_2557(arg0: number): void;

    // 780 obf: bootstrap.ma._jto
    method_2558(): number;

    // 780 obf: bootstrap.ma._jtp
    method_2559(): number;

    // 780 obf: bootstrap.ma._jtq
    method_2560(arg0: number): void;

    // 780 obf: bootstrap.ma._jtr
    method_2561(): class_5 | null | undefined;

    // 780 obf: bootstrap.ma._jtu
    method_2562(): unknown;

    // 780 obf: bootstrap.ma._jtw
    method_2563(): unknown;

    // 780 obf: bootstrap.ma._jty
    method_2564(): void;

    // 780 obf: bootstrap.ma._iq
    method_607(): void;

    // 780 obf: bootstrap.ma._jua
    method_2565(
        arg0: {
            // 780 obf: bootstrap._lsp
            field_927: { method_768: () => void };

            // 780 obf: bootstrap._ltq
            method_570: () => void;

            // 780 obf: bootstrap._ltr
            method_569: () => void;

            // 780 obf: bootstrap._luh
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 780 obf: bootstrap._lsx
            method_769: () => void;

            // 780 obf: bootstrap._lum
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 780 obf: bootstrap._ltd
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: bootstrap._lti
            method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap._lsz
            method_770: () => void;

            // 780 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 780 obf: bootstrap._lun
            method_571: () => void;
            // 780 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 780 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 780 obf: bootstrap._ltc
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_322: unknown;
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
                arg0: { method_575: () => Texture2D | undefined; method_574: () => void; method_582: () => void } | null
            ) => void;
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_569: () => void;
            method_570: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_571: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_652: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_628: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_701: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_702: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_582: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_574: () => void;
                    method_575: () => Texture2D | undefined;
                } | null
            ) => void;
            method_572: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_568: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_72
    ): unknown;
    // 780 obf: bootstrap.ma._jqe
    graphic: number;
    // 780 obf: bootstrap.ma._jqg
    field_3002: number;
    // 780 obf: bootstrap.ma._jqh
    field_3003: boolean;
    // 780 obf: bootstrap.ma._jqi
    field_3004: number;
    // 780 obf: bootstrap.ma._jqk
    field_3005: number;
    // 780 obf: bootstrap.ma._jql
    field_3006: boolean;
    // 780 obf: bootstrap.ma._jqm
    field_3007: boolean;
    // 780 obf: bootstrap.ma._jqo
    field_3008: boolean;
    // 780 obf: bootstrap.ma._jqp
    field_3009: boolean;
    // 780 obf: bootstrap.ma._jqq
    field_2969: number;
    // 780 obf: bootstrap.ma._jqr
    field_2970: number;
    // 780 obf: bootstrap.ma._jqt
    field_3010: number;
    // 780 obf: bootstrap.ma._jqw
    field_2971: boolean;
    // 780 obf: bootstrap.ma._jqx
    field_3011: number;
    // 780 obf: bootstrap.ma._jqz
    field_3012: number;
    // 780 obf: bootstrap.ma._jra
    field_3013: number;
    // 780 obf: bootstrap.ma._jrb
    field_3014: number;
    // 780 obf: bootstrap.ma._jrc
    field_3015: number;
    // 780 obf: bootstrap.ma._jrd
    field_3016: number;
    // 780 obf: bootstrap.ma._jrf
    field_3017: number;
    // 780 obf: bootstrap.ma._bsa
    field_1051: number | undefined;
    // 780 obf: bootstrap.ma._jsv
    field_3018: unknown;
    // 780 obf: bootstrap.ma._jsy
    field_3019: unknown;
    // 780 obf: bootstrap.ma._jta
    field_3020: unknown;
    // 780 obf: bootstrap.ma._jts
    field_3021:
        | {
              method_932: () => unknown;
              method_240: () => { method_241: (arg0: unknown) => { field_1057: unknown } };
              method_243: () => unknown;
              method_607: () => void;
          }
        | undefined;
}

// 780 obf: bootstrap.ma

// Candidate method: _jri = decodeSpecific

// 780 obf: bootstrap.ma.E
const field_5530 = 36;
// 780 obf: bootstrap.ma.f
const field_5531 = 32;
// 780 obf: bootstrap.ma.q
const field_5532 = 1e5;
// 780 obf: bootstrap.ma.I
const field_5533 = 1e7;
// 780 obf: bootstrap.ma.o
let field_5534: EffectState;
// 780 obf: bootstrap.ma.s
const field_5535 = mat4.create();
// 780 obf: bootstrap.ma.z
const field_5536 = mat4.method_22();
// 780 obf: bootstrap.ma.y
const field_5537 = new ViewTransforms(
    mat4.method_55(16, 16, 512, 512, 50, 0x7fffffff, field_5530, field_5531) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 780 obf: bootstrap.ma.v
const field_5538 = mat3_.method_22();
// 780 obf: bootstrap.ma.G
let field_5539 = new ViewCamera();
field_5539.getViewMatrix(field_5537.field_1135);
field_5539.method_1307(field_5537.field_1289);
// 780 obf: bootstrap.ma.G
(field_5539 as typeof field_5539 | undefined) = undefined;
// 780 obf: bootstrap.ma.c
const field_5540 = vec3.create();
// 780 obf: bootstrap.ma.r
const field_5541 = new Float32Array(4);
// 780 obf: bootstrap.ma.i
let field_5542: Framebuffer;
// 780 obf: bootstrap.ma.e
let field_5543: Texture2D;
// 780 obf: bootstrap.ma.d
let field_5544: Texture2D;
// 780 obf: bootstrap.ma.B
let field_5545: {
    // 780 obf: bootstrap._gcs
    field_794: WebGLBuffer | null;
    // 780 obf: bootstrap._gct
    field_795: WebGLBuffer | null;
};
// 780 obf: bootstrap.ma.m
const field_5546 = mat4.create();
// 780 obf: bootstrap.ma.p
let field_5547: Framebuffer;

// 780 obf: bootstrap.ma.<init>
// 780 obf: bootstrap.ma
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
    this.method_2427();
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
    // 780 obf: bootstrap.ma.<init>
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

    // 780 obf: bootstrap.ma.<init>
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
    // 780 obf: bootstrap.ma.prototype
    prototype: Pick<
        Sprite,
        | 'method_1765'
        | 'method_2427'
        | 'method_1766'
        | 'method_1764'
        | 'method_2149'
        | 'method_1758'
        | 'method_2530'
        | 'method_2531'
        | 'method_2532'
        | 'method_2533'
        | 'method_2534'
        | 'method_2535'
        | 'method_2536'
        | 'method_2537'
        | 'method_2538'
        | 'method_2539'
        | 'method_2540'
        | 'method_2541'
        | 'method_2542'
        | 'method_2543'
        | 'method_2544'
        | 'method_1757'
        | 'method_2459'
        | 'method_2460'
        | 'method_2461'
        | 'method_2545'
        | 'method_2546'
        | 'method_2462'
        | 'method_2463'
        | 'method_2547'
        | 'method_2548'
        | 'method_2549'
        | 'method_2550'
        | 'method_2551'
        | 'method_2552'
        | 'method_2553'
        | 'method_2554'
        | 'method_2555'
        | 'method_2556'
        | 'method_2557'
        | 'method_2558'
        | 'method_2559'
        | 'method_2560'
        | 'method_2561'
        | 'method_2562'
        | 'method_2563'
        | 'method_2564'
        | 'method_607'
        | 'method_2565'
    >;
};
BrowserRuntime.method_15(Component, Sprite);
// 780 obf: bootstrap.ma
class SpriteMethods {
    // 780 obf: bootstrap.ma._jqb
    method_1765(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1683(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: bootstrap.ma._jqd
    method_2427(this: Sprite): void {
        this.graphic = -1;
        this.field_3002 = 0;
        this.field_3003 = false;
        this.field_3004 = 0;
        this.field_3005 = 0;
        this.field_3006 = false;
        this.field_3007 = false;
        this.field_3008 = false;
        this.field_3009 = false;
        this.field_2969 = -1;
        this.field_2970 = 0;
        this.field_3010 = ObjCountMode.field_3001;
        this.field_2971 = false;
        this.field_3011 = -1;
        this.field_3012 = 0;
        this.field_3013 = 0;
        this.field_3014 = 0;
        this.field_3015 = 0;
        this.field_3016 = 0;
        this.field_3017 = -1;
        this.field_1051 = undefined;
        this.method_2564();
    }

    // 780 obf: bootstrap.ma._jrh
    method_1766(this: Sprite): void {
        this.method_2427();
        this.method_1684();
    }

    // 780 obf: bootstrap.ma._jri
    method_1764(
        this: Sprite,
        arg0: {
            // 780 obf: bootstrap._itv
            g4s: () => number;

            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itu
            g4: () => number;
        },
        arg1: number
    ): { field_2148: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_3002 = arg0.method_69();
        const var1 = arg0.g1();
        this.field_3003 = (var1 & 1) !== 0;
        this.field_3008 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_3004 = arg0.g1();
        this.field_3005 = arg0.g4();
        this.field_3006 = arg0.g1() === 1;
        this.field_3007 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_3009 = arg0.g1() === 1;
        }
        return {
            field_2148: var3,
            alpha: var2
        };
    }

    // 780 obf: bootstrap.ma._jrk
    method_2149(this: Sprite): number {
        return this.graphic;
    }

    // 780 obf: bootstrap.ma._his
    method_1758(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_1051 = undefined;
    }

    // 780 obf: bootstrap.ma._jrl
    method_2530(this: Sprite): number {
        return this.field_3002;
    }

    // 780 obf: bootstrap.ma._jrn
    method_2531(this: Sprite, arg0: number): void {
        this.field_3002 = arg0;
    }

    // 780 obf: bootstrap.ma._jrp
    method_2532(this: Sprite): boolean {
        return this.field_3003;
    }

    // 780 obf: bootstrap.ma._jrr
    method_2533(this: Sprite, arg0: boolean): void {
        this.field_3003 = arg0;
    }

    // 780 obf: bootstrap.ma._jrt
    method_2534(this: Sprite, arg0: number): void {
        this.field_3004 = arg0;
        this.field_1051 = undefined;
    }

    // 780 obf: bootstrap.ma._jrv
    method_2535(this: Sprite): number {
        return this.field_3004;
    }

    // 780 obf: bootstrap.ma._jrw
    method_2536(this: Sprite): number {
        return this.field_3005;
    }

    // 780 obf: bootstrap.ma._jry
    method_2537(this: Sprite, arg0: number): void {
        this.field_3005 = arg0;
        this.field_1051 = undefined;
    }

    // 780 obf: bootstrap.ma._jsa
    method_2538(this: Sprite): boolean {
        return this.field_3006;
    }

    // 780 obf: bootstrap.ma._jsc
    method_2539(this: Sprite, arg0: boolean): void {
        this.field_3006 = arg0;
    }

    // 780 obf: bootstrap.ma._jsd
    method_2540(this: Sprite): boolean {
        return this.field_3007;
    }

    // 780 obf: bootstrap.ma._jsf
    method_2541(this: Sprite, arg0: boolean): void {
        this.field_3007 = arg0;
    }

    // 780 obf: bootstrap.ma._jsg
    method_2542(this: Sprite, arg0: boolean): void {
        this.field_3008 = arg0;
        this.field_1051 = undefined;
    }

    // 780 obf: bootstrap.ma._jsh
    method_2543(this: Sprite): boolean {
        return this.field_3009;
    }

    // 780 obf: bootstrap.ma._jsj
    method_2544(this: Sprite, arg0: boolean): void {
        this.field_3009 = arg0;
    }

    // 780 obf: bootstrap.ma._hir
    method_1757(this: Sprite): number {
        return this.field_2969;
    }

    // 780 obf: bootstrap.ma._jsk
    method_2459(this: Sprite, arg0: number): void {
        this.field_2969 = arg0;
    }

    // 780 obf: bootstrap.ma._jsl
    method_2460(this: Sprite): number {
        return this.field_2970;
    }

    // 780 obf: bootstrap.ma._jsn
    method_2461(this: Sprite, arg0: number): void {
        this.field_2970 = arg0;
    }

    // 780 obf: bootstrap.ma._jsp
    method_2545(this: Sprite, arg0: number): void {
        this.field_3010 = arg0;
    }

    // 780 obf: bootstrap.ma._jsr
    method_2546(this: Sprite): number {
        return this.field_3010;
    }

    // 780 obf: bootstrap.ma._jss
    method_2462(this: Sprite): boolean {
        return this.field_2971;
    }

    // 780 obf: bootstrap.ma._jst
    method_2463(this: Sprite, arg0: boolean): void {
        this.field_2971 = arg0;
    }

    // 780 obf: bootstrap.ma._jsu
    method_2547(this: Sprite): number {
        return this.field_3011;
    }

    // 780 obf: bootstrap.ma._fxc
    method_2548(this: Sprite, arg0: unknown): void {
        this.field_3018 = arg0;
    }

    // 780 obf: bootstrap.ma._jsw
    method_2549(this: Sprite, arg0: unknown): void {
        this.field_3019 = arg0;
    }

    // 780 obf: bootstrap.ma._jsz
    method_2550(this: Sprite, arg0: unknown): void {
        this.field_3020 = arg0;
    }

    // 780 obf: bootstrap.ma._jtc
    method_2551(this: Sprite): unknown {
        return this.field_3019;
    }

    // 780 obf: bootstrap.ma._jte
    method_2552(this: Sprite): unknown {
        return this.field_3020;
    }

    // 780 obf: bootstrap.ma._jtg
    method_2553(this: Sprite, arg0: number): void {
        this.field_3014 = arg0;
    }

    // 780 obf: bootstrap.ma._jth
    method_2554(this: Sprite): number {
        return this.field_3014;
    }

    // 780 obf: bootstrap.ma._jtj
    method_2555(this: Sprite, arg0: number): void {
        this.field_3015 = arg0;
    }

    // 780 obf: bootstrap.ma._jtl
    method_2556(this: Sprite): number {
        return this.field_3015;
    }

    // 780 obf: bootstrap.ma._jtn
    method_2557(this: Sprite, arg0: number): void {
        this.field_3016 = arg0;
    }

    // 780 obf: bootstrap.ma._jto
    method_2558(this: Sprite): number {
        return this.field_3016;
    }

    // 780 obf: bootstrap.ma._jtp
    method_2559(this: Sprite): number {
        return this.field_3017;
    }

    // 780 obf: bootstrap.ma._jtq
    method_2560(this: Sprite, arg0: number): void {
        this.field_3017 = arg0;
    }

    // 780 obf: bootstrap.ma._jtr
    method_2561(this: Sprite):
        | {
              method_932: () => unknown;
              method_240: () => { method_241: (arg0: unknown) => { field_1057: unknown } };
              method_243: () => unknown;
              method_607: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_1051 === undefined) {
            this.method_2564();
            this.field_1051 =
                this.graphic + ((this.field_3008 ? 1 : 0) << 16) + (this.field_3004 << 17) + this.field_3005 * Math.pow(2, 19);
        }
        if (this.field_3021 === undefined) {
            this.field_3021 = RGBAImage.method_923(this.field_1051) as
                | {
                      method_932: () => unknown;
                      method_240: () => { method_241: (arg0: unknown) => { field_1057: unknown } };
                      method_243: () => unknown;
                      method_607: () => void;
                  }
                | undefined;
        }
        if (this.field_3021!.method_932()) {
            return this.field_3021;
        } else {
            return null;
        }
    }

    // 780 obf: bootstrap.ma._jtu
    method_2562(this: Sprite): unknown {
        if (this.field_3021 === undefined) {
            this.method_2561();
            if (this.field_3021 === undefined) {
                return null;
            }
        }
        if (!this.field_3021.method_932()) {
            return null;
        }
        const var1 = this.field_3021.method_240();
        const var2 = var1.method_241(this.field_3021.method_243());
        return var2.field_1057;
    }

    // 780 obf: bootstrap.ma._jtw
    method_2563(this: Sprite): unknown {
        if (this.field_3021 === undefined) {
            this.method_2561();
            if (this.field_3021 === undefined) {
                return null;
            }
        }
        if (!this.field_3021.method_932()) {
            return null;
        }
        const var1 = this.field_3021.method_240();
        const var2 = var1.method_241(this.field_3021.method_243());
        return (var2 as typeof var2 & { field_1058: unknown }).field_1058;
    }

    // 780 obf: bootstrap.ma._jty
    method_2564(this: Sprite): void {
        if (this.field_3021 !== undefined) {
            this.field_3021.method_607();
            this.field_3021 = undefined;
        }
    }

    // 780 obf: bootstrap.ma._iq
    method_607(this: Sprite): void {
        this.method_2564();
    }

    // 780 obf: bootstrap.ma._jua
    method_2565(
        this: Sprite,
        arg0: {
            // 780 obf: bootstrap._lsp
            field_927: { method_768: () => void };

            // 780 obf: bootstrap._ltq
            method_570: () => void;

            // 780 obf: bootstrap._ltr
            method_569: () => void;

            // 780 obf: bootstrap._luh
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 780 obf: bootstrap._lsx
            method_769: () => void;

            // 780 obf: bootstrap._lum
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 780 obf: bootstrap._ltd
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: bootstrap._lti
            method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap._lsz
            method_770: () => void;

            // 780 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 780 obf: bootstrap._lun
            method_571: () => void;
            // 780 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 780 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 780 obf: bootstrap._ltc
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_322: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_575: () => unknown; method_574: () => void; method_582: () => void } | null) => void;
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_569: () => void;
            method_570: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_571: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_652: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_628: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_701: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_702: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_582: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_574: () => void;
                    method_575: () => unknown;
                } | null
            ) => void;
            method_572: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_568: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_72
    ): unknown {
        let var1: {
            // 780 obf: bootstrap.texture
            texture: undefined;
            // 780 obf: bootstrap._gcq
            field_463: number | undefined;
            // 780 obf: bootstrap._gcr
            field_464: number | undefined;
            // 780 obf: bootstrap._bse
            field_1053: { left: number; field_830: number; top: number; field_831: number };
        };

        const var2 = (this.method_1685() as { method_2566: () => unknown }).method_2566();
        if (!this.method_2462()) {
            arg3 = undefined;
        }
        if (field_5550 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_5550) {
            (var2 as { method_179: () => void }).method_179();
        }
        if (field_5551 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_5551) {
            (var2 as { method_179: () => void }).method_179();
        }
        if (field_5552 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_5552) {
            (var2 as { method_179: () => void }).method_179();
        }
        const var3 = this.method_2535();
        const var4 = 255 | (this.method_2536() << 8);
        const var5 = this.method_2546();
        const var6 = method_4497(this.method_1757(), this.method_2460(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 780 obf: bootstrap.texture
                        texture: undefined;
                        // 780 obf: bootstrap._gcq
                        field_463: number | undefined;
                        // 780 obf: bootstrap._gcr
                        field_464: number | undefined;
                        // 780 obf: bootstrap._bse
                        field_1053: { left: number; field_830: number; top: number; field_831: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_2460();
        let var8 = arg2.method_1446(Js5ConfigGroup_.field_337.field_327, this.method_1757());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { method_2034: (arg0: number) => unknown }).method_2034(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_1483: (
                    arg0: {
                        // 780 obf: bootstrap._lsp
                        field_927: { method_768: () => void };

                        // 780 obf: bootstrap._ltq
                        method_570: () => void;

                        // 780 obf: bootstrap._ltr
                        method_569: () => void;

                        // 780 obf: bootstrap._luh
                        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 780 obf: bootstrap._lsx
                        method_769: () => void;

                        // 780 obf: bootstrap._lum
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 780 obf: bootstrap._ltd
                        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 780 obf: bootstrap._lti
                        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 780 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 780 obf: bootstrap._lsz
                        method_770: () => void;

                        // 780 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 780 obf: bootstrap._lun
                        method_571: () => void;
                        // 780 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 780 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 780 obf: bootstrap._ltc
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_1483(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_1085: () => unknown }).method_1085();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { method_2028: () => number }).method_2028() !== -1) {
            var11 = (var8 as typeof var8 & { method_2027: () => number }).method_2027();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_2030: () => number }).method_2030() !== -1) {
            var11 = (var8 as typeof var8 & { method_2029: () => number }).method_2029();
        } else if ((var8 as typeof var8 & { method_2032: () => number }).method_2032() !== -1) {
            var11 = (var8 as typeof var8 & { method_2031: () => number }).method_2031();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.method_1446(Js5ConfigGroup_.field_337.field_327, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.method_2034(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_1483 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_1085: () => boolean }) &
                    typeof ObjType.prototype.method_1483
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_1085() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_5534 === undefined) {
            field_5534 = EffectState({
                field_266: arg0,
                js5ResourceProvider: arg1
            });
            (field_5534.method_724 as ((arg0: number[], arg1: number) => void) & typeof field_5534.method_724)([0.6, 0.6, 0.6], 0);
            (field_5534.method_725 as ((arg0: number[], arg1: number) => void) & typeof field_5534.method_725)([0.5, 0.5, 0.5], 0);
            (field_5534.method_727 as ((arg0: number[], arg1: number) => void) & typeof field_5534.method_727)([-50, 10, -50], 0);
            (field_5534.method_723 as ((arg0: number[], arg1: number) => void) & typeof field_5534.method_723)([0, 0, 0, 0], 0);
        }
        arg0.field_927.method_768();
        arg0.method_570();
        method_4488(arg0, field_5534);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_4496(arg0, var13, var7, var3, var4, false, ObjCountMode.field_2999, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_4496 as ((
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
                    typeof method_4496
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_4496(arg0, var13, 10, 1, 0, true, ObjCountMode.field_2999, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.method_569();
        const var16 = (
            method_4489 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_463: undefined;
                field_464: undefined;
            }) &
                typeof method_4489
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_463: var16.field_463,
            field_464: var16.field_464,
            field_1053: {
                left: 0,
                field_830: 0,
                top: 0,
                field_831: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 780 obf: bootstrap.texture
                        texture: undefined;
                        // 780 obf: bootstrap._gcq
                        field_463: number | undefined;
                        // 780 obf: bootstrap._gcr
                        field_464: number | undefined;
                        // 780 obf: bootstrap._bse
                        field_1053: { left: number; field_830: number; top: number; field_831: number };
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

// 780 obf: bootstrap.ma.n
const method_4488 = (
    arg0: {
        // 780 obf: bootstrap._luh
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 780 obf: bootstrap._lsx
        method_769: () => void;

        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 780 obf: bootstrap._ltd
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 780 obf: bootstrap._lti
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_5547 === undefined) {
        field_5547 = arg0.method_568(field_5530, field_5531, true, false, false);
        field_5547.method_574();
        var1 = true;
    }
    arg0.method_769();
    arg0.bindOnscreenFramebuffer(field_5547);
    EffectManager.method_890(arg1);
    arg0.method_572(0, 0, field_5530, field_5531);
    arg0.method_750(0, 0, field_5530, field_5531);
    if (!var1) {
        field_5547.method_1257();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 780 obf: bootstrap.ma.u
const field_5548 = {
    // 780 obf: bootstrap.ma.texture
    texture: undefined,
    // 780 obf: bootstrap.ma.width
    width: undefined as number | undefined,
    // 780 obf: bootstrap.ma.height
    height: undefined as number | undefined,
    // 780 obf: bootstrap.ma._gcq
    field_463: undefined as number | undefined,
    // 780 obf: bootstrap.ma._gcr
    field_464: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_463: number; field_464: number };

// 780 obf: bootstrap.ma.k
const method_4489 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.method_770();
    (
        EffectManager.method_890 as ((arg0: null) => void) & typeof EffectManager.method_890 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_890)
    )(EffectManager.method_888());
    field_5548.texture = field_5547.method_575();
    field_5548.width = field_5547.getWidth();
    field_5548.height = field_5547.getHeight();
    field_5548.field_463 = 1;
    field_5548.field_464 = 1;
    return field_5548;
};

// 780 obf: bootstrap.ma.A
const method_4490 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 780 obf: bootstrap.ma.F
const method_4491 = (
    arg0: number,
    arg1: {
        // 780 obf: bootstrap.id
        id: number;
    },
    arg2: class_72
): string => {
    if (arg0 < field_5532) {
        return method_4490(arg2.method_2567()) + arg0 + '</col>';
    }
    if (arg0 < field_5533) {
        return method_4490(arg2.method_2568()) + Math.floor(arg0 / 1e3) + LocalisedText.field_2500[arg1.id] + '</col>';
    }
    return method_4490(arg2.method_2569()) + Math.floor(arg0 / 1e6) + LocalisedText.field_2498[arg1.id] + '</col>';
};

// 780 obf: bootstrap.ma.H
const method_4492 = (
    arg0: {
        method_768: (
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
) => arg0.method_768(arg3, field_5537, arg2, field_5538, undefined, false, undefined, arg1);

// 780 obf: bootstrap.ma.J
const method_4493 = (
    arg0: {
        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 780 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 780 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 780 obf: bootstrap._ltd
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 780 obf: bootstrap._ltc
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 780 obf: bootstrap._gcs
        field_794: WebGLBuffer | null;
        // 780 obf: bootstrap._gct
        field_795: WebGLBuffer | null;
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
    arg0.method_572(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_794);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_795);
    arg0.gl.uniformMatrix4fv(arg1.method_149(ShaderElement.field_63.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.method_151(ShaderElement.field_182.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.method_151(ShaderElement.field_189.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 780 obf: bootstrap.ma.D
const method_4494 = (
    arg0: {
        // 780 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 780 obf: bootstrap._lun
        method_571: () => void;

        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 780 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 780 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 780 obf: bootstrap._ltd
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 780 obf: bootstrap._ltc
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
    const var1 = ShaderManager.method_555(ShaderType.field_782.id, undefined);
    ShaderManager.method_564(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_808, arg1.method_573(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_110.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_140.id),
        arg5,
        arg6
    );
    var1.method_155(ShaderElement.field_141, arg7);
    method_4493(arg0, var1, arg2, arg3, arg4, field_5546, field_5545, false);
    arg0.method_571();
};

// 780 obf: bootstrap.ma.h
const method_4495 = (
    arg0: {
        // 780 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 780 obf: bootstrap._lun
        method_571: () => void;

        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 780 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 780 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 780 obf: bootstrap._ltd
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 780 obf: bootstrap._ltc
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.method_555(ShaderType.field_783.id, undefined);
    ShaderManager.method_564(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_808, arg1.method_573(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_110.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_143.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_144.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_149: (arg0: number) => WebGLUniformLocation | null }).method_149(ShaderElement.field_145.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_4493(arg0, var1, arg2, arg3, arg4, field_5546, field_5545, false);
    arg0.method_571();
};

// 780 obf: bootstrap.ma.t
const method_4496 = (
    arg0: {
        // 780 obf: bootstrap._luh
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 780 obf: bootstrap._ltr
        method_569: () => void;

        // 780 obf: bootstrap._ltq
        method_570: () => void;
        // 780 obf: bootstrap._lsp
        field_927: { method_768: () => void };

        // 780 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 780 obf: bootstrap._lun
        method_571: () => void;
        // 780 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 780 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 780 obf: bootstrap._ltd
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 780 obf: bootstrap._ltc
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
        // 780 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: class_72
): boolean => {
    const var1 = (
        arg1!.method_1483 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            method_1058: () => { method_1020: () => number[] };
            method_768: (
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
            typeof ObjType.prototype.method_1483
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('948 ');
    }
    let var2 = arg1!.method_2019();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.field_938;
    const var3 = var1.method_1058();
    const var4 = arg1!.method_2020();
    const var5 = arg1!.method_2021();
    const var6 = var5[1] << MapConstants.field_938;
    field_5540[0] = var5[0] << MapConstants.field_938;
    field_5540[1] = -(var3.method_1020()[1] / 2 + var6);
    field_5540[2] = var6;
    mat4.method_47(field_5536, -AngleConversion.method_1822(var4[0]), field_5535);
    mat4.translate(field_5535, field_5540);
    mat4.method_48(field_5535, AngleConversion.method_1822(var4[1]));
    mat4.method_49(field_5535, AngleConversion.method_1822(var4[2]));
    field_5535[14] += var2;
    if (field_5542 === undefined) {
        field_5542 = arg0.method_568(field_5530, field_5531, true, false, false);
        field_5542.method_574();
        arg0.bindOnscreenFramebuffer(field_5542);
        field_5544 = field_5542.method_575()!;
        field_5544.method_574();
        field_5542.method_1257();
        field_5543 = field_5542.method_575()!;
        field_5543.method_574();
        field_5545 = QuadBuffers.method_554(arg0, 0, 0, field_5530, field_5531);
        mat4.ortho(0, field_5530, 0, field_5531, 0.1, 5e3, field_5546);
    }
    field_5541[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_5542);
        field_5542.method_746(field_5543);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_5541[0] = field_5541[1] = field_5541[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_4492(var1, field_5541, field_5535, arg9);
        if (var7) {
            arg0.method_569();
            field_5542.method_746(field_5544);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5541[0] = field_5541[1] = field_5541[2] = arg3 === 2 ? 1 : 0;
            (
                method_4495 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5543,
                    arg2: typeof field_5542,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5541
                ) => void) &
                    typeof method_4495
            )(arg0, field_5543, field_5542, field_5530, field_5531, field_5541);
            field_5542.method_746(field_5543);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5541[0] = field_5541[1] = field_5541[2] = 1;
            field_5541[3] = 0.5;
            (
                method_4494 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5544,
                    arg2: typeof field_5542,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5541
                ) => void) &
                    typeof method_4494
            )(arg0, field_5544, field_5542, field_5530, field_5531, 1 / field_5531, 0, field_5541);
            (
                method_4494 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5543,
                    arg2: typeof field_5547,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5541
                ) => void) &
                    typeof method_4494
            )(arg0, field_5543, field_5547, field_5530, field_5531, 0, 1 / field_5531, field_5541);
            field_5541[3] = 1;
            arg0.method_570();
        }
        arg0.bindOnscreenFramebuffer(field_5547);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_5542);
        field_5542.method_746(field_5543);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_4492(var1, undefined, field_5535, arg9);
        if (var8) {
            arg0.method_569();
            let var9 = field_5547;
            if (arg3 >= 2) {
                var9 = field_5542;
                field_5542.method_746(field_5544);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_5541[0] = field_5541[1] = field_5541[2] = -1;
            (
                method_4495 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5543,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5541
                ) => void) &
                    typeof method_4495
            )(arg0, field_5543, var9, field_5530, field_5531, field_5541);
            if (arg3 >= 2) {
                field_5541[0] = field_5541[1] = field_5541[2] = 1;
                (
                    method_4495 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_5544,
                        arg2: typeof field_5547,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_5541
                    ) => void) &
                        typeof method_4495
                )(arg0, field_5544, field_5547, field_5530, field_5531, field_5541);
            }
            arg0.method_570();
        }
        arg0.bindOnscreenFramebuffer(field_5547);
        if (!var8) {
            return false;
        }
    } else if (!method_4492(var1, undefined, field_5535, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.field_3000 || (arg6 === ObjCountMode.field_3001 && (arg1!.method_2006() || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            method_4491(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_457,
            0xffff00ff,
            511
        );
        arg0.method_569();
        arg0.field_927.method_768();
        arg0.method_570();
    }
    return true;
};
// 780 obf: bootstrap.ma.C
const field_5549 = [undefined];

// 780 obf: bootstrap.ma.j
const method_4497 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.field_3000 || (arg5 === ObjCountMode.field_3001 && arg1 !== -1)) {
        if (arg1 < field_5532) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_5533) {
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
// 780 obf: bootstrap.ma.b
let field_5550: unknown;
// 780 obf: bootstrap.ma.a
let field_5551: unknown;
// 780 obf: bootstrap.ma.g
let field_5552: unknown;
