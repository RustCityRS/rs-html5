import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { class_11 } from '../../../../../unidentified/class_11';
import type { class_5 } from '../../../../../unidentified/class_5';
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

// 831 obf: bootstrap.bga
export interface Sprite extends Omit<Component, 'method_2304' | 'method_2303' | 'method_420'> {
    // 831 obf: bootstrap.bga._kdg
    method_2504(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 831 obf: bootstrap.bga._kdi
    method_2505(): void;

    // 831 obf: bootstrap.bga._keu
    method_2506(): void;

    // 831 obf: bootstrap.bga._kev
    method_2310(
        arg0: {
            // 831 obf: bootstrap._jgt
            g4s: () => number;

            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgs
            g4: () => number;
        },
        arg1: number
    ): { field_2784: number; alpha: number };

    // 831 obf: bootstrap.bga._kex
    method_2394(): number;

    // 831 obf: bootstrap.bga._hqh
    method_2304(arg0: number): void;

    // 831 obf: bootstrap.bga._kez
    method_2507(): number;

    // 831 obf: bootstrap.bga._kfa
    method_2508(arg0: number): void;

    // 831 obf: bootstrap.bga._kfb
    method_2509(): boolean;

    // 831 obf: bootstrap.bga._kfc
    method_2510(arg0: boolean): void;

    // 831 obf: bootstrap.bga._kfe
    method_2511(arg0: number): void;

    // 831 obf: bootstrap.bga._kff
    method_2512(): number;

    // 831 obf: bootstrap.bga._kfh
    method_2513(): number;

    // 831 obf: bootstrap.bga._kfi
    method_2514(arg0: number): void;

    // 831 obf: bootstrap.bga._kfj
    method_2515(): boolean;

    // 831 obf: bootstrap.bga._kfk
    method_2516(arg0: boolean): void;

    // 831 obf: bootstrap.bga._kfm
    method_2517(): boolean;

    // 831 obf: bootstrap.bga._kfn
    method_2518(arg0: boolean): void;

    // 831 obf: bootstrap.bga._kfo
    method_2519(arg0: boolean): void;

    // 831 obf: bootstrap.bga._kfq
    method_2520(): boolean;

    // 831 obf: bootstrap.bga._kfs
    method_2521(arg0: boolean): void;

    // 831 obf: bootstrap.bga._hqg
    method_2303(): number;

    // 831 obf: bootstrap.bga._kfu
    method_2522(arg0: number): void;

    // 831 obf: bootstrap.bga._kfv
    method_2523(): number;

    // 831 obf: bootstrap.bga._kfw
    method_2524(arg0: number): void;

    // 831 obf: bootstrap.bga._kfx
    method_2525(arg0: number): void;

    // 831 obf: bootstrap.bga._kfz
    method_2526(): number;

    // 831 obf: bootstrap.bga._kgb
    method_2527(): boolean;

    // 831 obf: bootstrap.bga._kgc
    method_2528(arg0: boolean): void;

    // 831 obf: bootstrap.bga._kgd
    method_2529(): number;

    // 831 obf: bootstrap.bga._gdl
    method_2530(arg0: unknown): void;

    // 831 obf: bootstrap.bga._kgf
    method_2531(arg0: unknown): void;

    // 831 obf: bootstrap.bga._kgi
    method_2532(arg0: unknown): void;

    // 831 obf: bootstrap.bga._kgl
    method_2533(): unknown;

    // 831 obf: bootstrap.bga._kgm
    method_2534(): unknown;

    // 831 obf: bootstrap.bga._kgn
    method_2535(arg0: number): void;

    // 831 obf: bootstrap.bga._kgp
    method_2536(): number;

    // 831 obf: bootstrap.bga._kgr
    method_2537(arg0: number): void;

    // 831 obf: bootstrap.bga._kgs
    method_2538(): number;

    // 831 obf: bootstrap.bga._kgu
    method_2539(arg0: number): void;

    // 831 obf: bootstrap.bga._kgv
    method_2540(): number;

    // 831 obf: bootstrap.bga._kgx
    method_2541(): number;

    // 831 obf: bootstrap.bga._kgz
    method_2542(arg0: number): void;

    // 831 obf: bootstrap.bga._kha
    method_2543(): unknown;

    // 831 obf: bootstrap.bga._khb
    method_2544(arg0: unknown): void;

    // 831 obf: bootstrap.bga._khc
    method_2545(): class_11 | null | undefined;

    // 831 obf: bootstrap.bga._khg
    method_2546(): unknown;

    // 831 obf: bootstrap.bga._khh
    method_2547(): unknown;

    // 831 obf: bootstrap.bga._khi
    method_2548(): void;

    // 831 obf: bootstrap.bga._je
    method_420(): void;

    // 831 obf: bootstrap.bga._khk
    method_2549(
        arg0: {
            // 831 obf: bootstrap._mit
            field_1543: { method_844: () => void };

            // 831 obf: bootstrap._mjx
            method_479: () => void;

            // 831 obf: bootstrap._mjz
            method_478: () => void;

            // 831 obf: bootstrap._mko
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 831 obf: bootstrap._mjb
            method_1112: () => void;

            // 831 obf: bootstrap._mkr
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 831 obf: bootstrap._mji
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: bootstrap._mjp
            method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap._mjd
            method_1114: () => void;

            // 831 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 831 obf: bootstrap._mks
            method_484: () => void;
            // 831 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 831 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 831 obf: bootstrap._mjh
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_930: unknown;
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
                arg0: { method_451: () => Texture2D | undefined; method_417: () => void; method_418: () => void } | null
            ) => void;
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_478: () => void;
            method_479: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_484: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_519: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_521: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_564: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_565: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_418: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_417: () => void;
                    method_451: () => Texture2D | undefined;
                } | null
            ) => void;
            method_452: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_450: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_5
    ): unknown;
    // 831 obf: bootstrap.bga._kdk
    graphic: number;
    // 831 obf: bootstrap.bga._kdm
    field_2992: number;
    // 831 obf: bootstrap.bga._kdn
    field_2993: boolean;
    // 831 obf: bootstrap.bga._kdo
    field_2994: number;
    // 831 obf: bootstrap.bga._kdq
    field_2995: number;
    // 831 obf: bootstrap.bga._kds
    field_2996: boolean;
    // 831 obf: bootstrap.bga._kdu
    field_2997: boolean;
    // 831 obf: bootstrap.bga._kdw
    field_2998: boolean;
    // 831 obf: bootstrap.bga._kdy
    field_2999: boolean;
    // 831 obf: bootstrap.bga._kea
    field_3000: number;
    // 831 obf: bootstrap.bga._keb
    field_3001: number;
    // 831 obf: bootstrap.bga._ked
    field_3002: number;
    // 831 obf: bootstrap.bga._keg
    field_3003: boolean;
    // 831 obf: bootstrap.bga._keh
    field_3004: number;
    // 831 obf: bootstrap.bga._kei
    field_3005: number;
    // 831 obf: bootstrap.bga._kek
    field_3006: number;
    // 831 obf: bootstrap.bga._kel
    field_3007: number;
    // 831 obf: bootstrap.bga._kem
    field_3008: number;
    // 831 obf: bootstrap.bga._keo
    field_3009: number;
    // 831 obf: bootstrap.bga._keq
    field_3010: number;
    // 831 obf: bootstrap.bga._kes
    field_3011: { texture: { method_420: () => void } } | undefined;
    // 831 obf: bootstrap.bga._btb
    field_1254: number | undefined;
    // 831 obf: bootstrap.bga._kge
    field_3012: unknown;
    // 831 obf: bootstrap.bga._kgh
    field_3013: unknown;
    // 831 obf: bootstrap.bga._kgj
    field_3014: unknown;
    // 831 obf: bootstrap.bga._khe
    field_3015:
        | {
              method_815: () => unknown;
              method_814: () => { method_791: (arg0: unknown) => { field_1260: unknown } };
              method_798: () => unknown;
              method_420: () => void;
          }
        | undefined;
}

// 831 obf: bootstrap.bga

// Candidate method: _je = destroy
// Candidate method: _kev = decodeSpecific

// 831 obf: bootstrap.bga.E
const field_5961 = 36;
// 831 obf: bootstrap.bga.g
const field_5962 = 32;
// 831 obf: bootstrap.bga.q
const field_5963 = 1e5;
// 831 obf: bootstrap.bga.K
const field_5964 = 1e7;
// 831 obf: bootstrap.bga.n
let field_5965: EffectState;
// 831 obf: bootstrap.bga.s
const field_5966 = mat4.create();
// 831 obf: bootstrap.bga.x
const field_5967 = mat4.method_168();
// 831 obf: bootstrap.bga.G
const field_5968 = new ViewTransforms(
    mat4.method_384(16, 16, 512, 512, 50, 0x7fffffff, field_5961, field_5962) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 831 obf: bootstrap.bga.C
const field_5969 = mat3_.method_168();
// 831 obf: bootstrap.bga.I
let field_5970 = new ViewCamera();
field_5970.getViewMatrix(field_5968.field_1500);
field_5970.method_1277(field_5968.field_1857);
// 831 obf: bootstrap.bga.I
(field_5970 as typeof field_5970 | undefined) = undefined;
// 831 obf: bootstrap.bga.c
const field_5971 = vec3.create();
// 831 obf: bootstrap.bga.r
const field_5972 = new Float32Array(4);
// 831 obf: bootstrap.bga.j
let field_5973: Framebuffer;
// 831 obf: bootstrap.bga.e
let field_5974: Texture2D;
// 831 obf: bootstrap.bga.d
let field_5975: Texture2D;
// 831 obf: bootstrap.bga.z
let field_5976: {
    // 831 obf: bootstrap._gkt
    field_1092: WebGLBuffer | null;
    // 831 obf: bootstrap._gkv
    field_1093: WebGLBuffer | null;
};
// 831 obf: bootstrap.bga.m
const field_5977 = mat4.create();
// 831 obf: bootstrap.bga.o
let field_5978: Framebuffer;

// 831 obf: bootstrap.bga.<init>
// 831 obf: bootstrap.bga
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
    this.method_2505();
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
    // 831 obf: bootstrap.bga.<init>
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

    // 831 obf: bootstrap.bga.<init>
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
    // 831 obf: bootstrap.bga.prototype
    prototype: Pick<
        Sprite,
        | 'method_2504'
        | 'method_2505'
        | 'method_2506'
        | 'method_2310'
        | 'method_2394'
        | 'method_2304'
        | 'method_2507'
        | 'method_2508'
        | 'method_2509'
        | 'method_2510'
        | 'method_2511'
        | 'method_2512'
        | 'method_2513'
        | 'method_2514'
        | 'method_2515'
        | 'method_2516'
        | 'method_2517'
        | 'method_2518'
        | 'method_2519'
        | 'method_2520'
        | 'method_2521'
        | 'method_2303'
        | 'method_2522'
        | 'method_2523'
        | 'method_2524'
        | 'method_2525'
        | 'method_2526'
        | 'method_2527'
        | 'method_2528'
        | 'method_2529'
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
        | 'method_2545'
        | 'method_2546'
        | 'method_2547'
        | 'method_2548'
        | 'method_420'
        | 'method_2549'
    >;
};
BrowserRuntime.method_35(Component, Sprite);
// 831 obf: bootstrap.bga
class SpriteMethods {
    // 831 obf: bootstrap.bga._kdg
    method_2504(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2229(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: bootstrap.bga._kdi
    method_2505(this: Sprite): void {
        this.graphic = -1;
        this.field_2992 = 0;
        this.field_2993 = false;
        this.field_2994 = 0;
        this.field_2995 = 0;
        this.field_2996 = false;
        this.field_2997 = false;
        this.field_2998 = false;
        this.field_2999 = false;
        this.field_3000 = -1;
        this.field_3001 = 0;
        this.field_3002 = ObjCountMode.field_2991;
        this.field_3003 = false;
        this.field_3004 = -1;
        this.field_3005 = 0;
        this.field_3006 = 0;
        this.field_3007 = 0;
        this.field_3008 = 0;
        this.field_3009 = 0;
        this.field_3010 = -1;
        this.field_3011 = undefined;
        this.field_1254 = undefined;
        this.method_2548();
    }

    // 831 obf: bootstrap.bga._keu
    method_2506(this: Sprite): void {
        this.method_2505();
        this.method_2230();
    }

    // 831 obf: bootstrap.bga._kev
    method_2310(
        this: Sprite,
        arg0: {
            // 831 obf: bootstrap._jgt
            g4s: () => number;

            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgs
            g4: () => number;
        },
        arg1: number
    ): { field_2784: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_2992 = arg0.method_226();
        const var1 = arg0.g1();
        this.field_2993 = (var1 & 1) !== 0;
        this.field_2998 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_2994 = arg0.g1();
        this.field_2995 = arg0.g4();
        this.field_2996 = arg0.g1() === 1;
        this.field_2997 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_2999 = arg0.g1() === 1;
        }
        return {
            field_2784: var3,
            alpha: var2
        };
    }

    // 831 obf: bootstrap.bga._kex
    method_2394(this: Sprite): number {
        return this.graphic;
    }

    // 831 obf: bootstrap.bga._hqh
    method_2304(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_1254 = undefined;
    }

    // 831 obf: bootstrap.bga._kez
    method_2507(this: Sprite): number {
        return this.field_2992;
    }

    // 831 obf: bootstrap.bga._kfa
    method_2508(this: Sprite, arg0: number): void {
        this.field_2992 = arg0;
    }

    // 831 obf: bootstrap.bga._kfb
    method_2509(this: Sprite): boolean {
        return this.field_2993;
    }

    // 831 obf: bootstrap.bga._kfc
    method_2510(this: Sprite, arg0: boolean): void {
        this.field_2993 = arg0;
    }

    // 831 obf: bootstrap.bga._kfe
    method_2511(this: Sprite, arg0: number): void {
        this.field_2994 = arg0;
        this.field_1254 = undefined;
    }

    // 831 obf: bootstrap.bga._kff
    method_2512(this: Sprite): number {
        return this.field_2994;
    }

    // 831 obf: bootstrap.bga._kfh
    method_2513(this: Sprite): number {
        return this.field_2995;
    }

    // 831 obf: bootstrap.bga._kfi
    method_2514(this: Sprite, arg0: number): void {
        this.field_2995 = arg0;
        this.field_1254 = undefined;
    }

    // 831 obf: bootstrap.bga._kfj
    method_2515(this: Sprite): boolean {
        return this.field_2996;
    }

    // 831 obf: bootstrap.bga._kfk
    method_2516(this: Sprite, arg0: boolean): void {
        this.field_2996 = arg0;
    }

    // 831 obf: bootstrap.bga._kfm
    method_2517(this: Sprite): boolean {
        return this.field_2997;
    }

    // 831 obf: bootstrap.bga._kfn
    method_2518(this: Sprite, arg0: boolean): void {
        this.field_2997 = arg0;
    }

    // 831 obf: bootstrap.bga._kfo
    method_2519(this: Sprite, arg0: boolean): void {
        this.field_2998 = arg0;
        this.field_1254 = undefined;
    }

    // 831 obf: bootstrap.bga._kfq
    method_2520(this: Sprite): boolean {
        return this.field_2999;
    }

    // 831 obf: bootstrap.bga._kfs
    method_2521(this: Sprite, arg0: boolean): void {
        this.field_2999 = arg0;
    }

    // 831 obf: bootstrap.bga._hqg
    method_2303(this: Sprite): number {
        return this.field_3000;
    }

    // 831 obf: bootstrap.bga._kfu
    method_2522(this: Sprite, arg0: number): void {
        this.field_3000 = arg0;
    }

    // 831 obf: bootstrap.bga._kfv
    method_2523(this: Sprite): number {
        return this.field_3001;
    }

    // 831 obf: bootstrap.bga._kfw
    method_2524(this: Sprite, arg0: number): void {
        this.field_3001 = arg0;
    }

    // 831 obf: bootstrap.bga._kfx
    method_2525(this: Sprite, arg0: number): void {
        this.field_3002 = arg0;
    }

    // 831 obf: bootstrap.bga._kfz
    method_2526(this: Sprite): number {
        return this.field_3002;
    }

    // 831 obf: bootstrap.bga._kgb
    method_2527(this: Sprite): boolean {
        return this.field_3003;
    }

    // 831 obf: bootstrap.bga._kgc
    method_2528(this: Sprite, arg0: boolean): void {
        this.field_3003 = arg0;
    }

    // 831 obf: bootstrap.bga._kgd
    method_2529(this: Sprite): number {
        return this.field_3004;
    }

    // 831 obf: bootstrap.bga._gdl
    method_2530(this: Sprite, arg0: unknown): void {
        this.field_3012 = arg0;
    }

    // 831 obf: bootstrap.bga._kgf
    method_2531(this: Sprite, arg0: unknown): void {
        this.field_3013 = arg0;
    }

    // 831 obf: bootstrap.bga._kgi
    method_2532(this: Sprite, arg0: unknown): void {
        this.field_3014 = arg0;
    }

    // 831 obf: bootstrap.bga._kgl
    method_2533(this: Sprite): unknown {
        return this.field_3013;
    }

    // 831 obf: bootstrap.bga._kgm
    method_2534(this: Sprite): unknown {
        return this.field_3014;
    }

    // 831 obf: bootstrap.bga._kgn
    method_2535(this: Sprite, arg0: number): void {
        this.field_3007 = arg0;
    }

    // 831 obf: bootstrap.bga._kgp
    method_2536(this: Sprite): number {
        return this.field_3007;
    }

    // 831 obf: bootstrap.bga._kgr
    method_2537(this: Sprite, arg0: number): void {
        this.field_3008 = arg0;
    }

    // 831 obf: bootstrap.bga._kgs
    method_2538(this: Sprite): number {
        return this.field_3008;
    }

    // 831 obf: bootstrap.bga._kgu
    method_2539(this: Sprite, arg0: number): void {
        this.field_3009 = arg0;
    }

    // 831 obf: bootstrap.bga._kgv
    method_2540(this: Sprite): number {
        return this.field_3009;
    }

    // 831 obf: bootstrap.bga._kgx
    method_2541(this: Sprite): number {
        return this.field_3010;
    }

    // 831 obf: bootstrap.bga._kgz
    method_2542(this: Sprite, arg0: number): void {
        this.field_3010 = arg0;
    }

    // 831 obf: bootstrap.bga._kha
    method_2543(this: Sprite): unknown {
        return this.field_3011;
    }

    // 831 obf: bootstrap.bga._khb
    method_2544(this: Sprite, arg0: unknown): void {
        this.field_3011 = arg0 as { texture: { method_420: () => void } } | undefined;
    }

    // 831 obf: bootstrap.bga._khc
    method_2545(this: Sprite):
        | {
              method_815: () => unknown;
              method_814: () => { method_791: (arg0: unknown) => { field_1260: unknown } };
              method_798: () => unknown;
              method_420: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_1254 === undefined) {
            this.method_2548();
            this.field_1254 =
                this.graphic + ((this.field_2998 ? 1 : 0) << 16) + (this.field_2994 << 17) + this.field_2995 * Math.pow(2, 19);
        }
        if (this.field_3015 === undefined) {
            this.field_3015 = RGBAImage.method_805(this.field_1254) as
                | {
                      method_815: () => unknown;
                      method_814: () => { method_791: (arg0: unknown) => { field_1260: unknown } };
                      method_798: () => unknown;
                      method_420: () => void;
                  }
                | undefined;
        }
        if (this.field_3015!.method_815()) {
            return this.field_3015;
        } else {
            return null;
        }
    }

    // 831 obf: bootstrap.bga._khg
    method_2546(this: Sprite): unknown {
        if (this.field_3015 === undefined) {
            this.method_2545();
            if (this.field_3015 === undefined) {
                return null;
            }
        }
        if (!this.field_3015.method_815()) {
            return null;
        }
        const var1 = this.field_3015.method_814();
        const var2 = var1.method_791(this.field_3015.method_798());
        return var2.field_1260;
    }

    // 831 obf: bootstrap.bga._khh
    method_2547(this: Sprite): unknown {
        if (this.field_3015 === undefined) {
            this.method_2545();
            if (this.field_3015 === undefined) {
                return null;
            }
        }
        if (!this.field_3015.method_815()) {
            return null;
        }
        const var1 = this.field_3015.method_814();
        const var2 = var1.method_791(this.field_3015.method_798());
        return (var2 as typeof var2 & { field_1261: unknown }).field_1261;
    }

    // 831 obf: bootstrap.bga._khi
    method_2548(this: Sprite): void {
        if (this.field_3015 !== undefined) {
            this.field_3015.method_420();
            this.field_3015 = undefined;
        }
    }

    // 831 obf: bootstrap.bga._je
    method_420(this: Sprite): void {
        this.method_2548();
        if (this.field_3011 !== undefined && this.field_3011 !== null) {
            this.field_3011.texture.method_420();
        }
        this.field_3011 = undefined;
    }

    // 831 obf: bootstrap.bga._khk
    method_2549(
        this: Sprite,
        arg0: {
            // 831 obf: bootstrap._mit
            field_1543: { method_844: () => void };

            // 831 obf: bootstrap._mjx
            method_479: () => void;

            // 831 obf: bootstrap._mjz
            method_478: () => void;

            // 831 obf: bootstrap._mko
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 831 obf: bootstrap._mjb
            method_1112: () => void;

            // 831 obf: bootstrap._mkr
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 831 obf: bootstrap._mji
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: bootstrap._mjp
            method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap._mjd
            method_1114: () => void;

            // 831 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 831 obf: bootstrap._mks
            method_484: () => void;
            // 831 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 831 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 831 obf: bootstrap._mjh
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            gl: {
                field_930: unknown;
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
            bindOnscreenFramebuffer: (arg0: { method_451: () => unknown; method_417: () => void; method_418: () => void } | null) => void;
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_478: () => void;
            method_479: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_484: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            method_519: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_521: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            method_564: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_565: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    method_418: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    method_417: () => void;
                    method_451: () => unknown;
                } | null
            ) => void;
            method_452: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_450: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: class_5
    ): unknown {
        let var1: {
            // 831 obf: bootstrap.texture
            texture: undefined;
            // 831 obf: bootstrap._gkq
            field_1096: number | undefined;
            // 831 obf: bootstrap._gkr
            field_1097: number | undefined;
            // 831 obf: bootstrap._bte
            field_1256: { left: number; field_856: number; top: number; field_857: number };
        };

        const var2 = (this.method_2231() as { method_2550: () => unknown }).method_2550();
        if (!this.method_2527()) {
            arg3 = undefined;
        }
        if (field_5981 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_5981) {
            (var2 as { method_154: () => void }).method_154();
        }
        if (field_5982 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_5982) {
            (var2 as { method_154: () => void }).method_154();
        }
        if (field_5983 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_5983) {
            (var2 as { method_154: () => void }).method_154();
        }
        const var3 = this.method_2512();
        const var4 = 255 | (this.method_2513() << 8);
        const var5 = this.method_2526();
        const var6 = method_4772(this.method_2303(), this.method_2523(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 831 obf: bootstrap.texture
                        texture: undefined;
                        // 831 obf: bootstrap._gkq
                        field_1096: number | undefined;
                        // 831 obf: bootstrap._gkr
                        field_1097: number | undefined;
                        // 831 obf: bootstrap._bte
                        field_1256: { left: number; field_856: number; top: number; field_857: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_2523();
        let var8 = arg2.method_1483(Js5ConfigGroup_.field_1277.field_1267, this.method_2303());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { method_2551: (arg0: number) => unknown }).method_2551(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_2552: (
                    arg0: {
                        // 831 obf: bootstrap._mit
                        field_1543: { method_844: () => void };

                        // 831 obf: bootstrap._mjx
                        method_479: () => void;

                        // 831 obf: bootstrap._mjz
                        method_478: () => void;

                        // 831 obf: bootstrap._mko
                        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 831 obf: bootstrap._mjb
                        method_1112: () => void;

                        // 831 obf: bootstrap._mkr
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 831 obf: bootstrap._mji
                        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 831 obf: bootstrap._mjp
                        method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 831 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 831 obf: bootstrap._mjd
                        method_1114: () => void;

                        // 831 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 831 obf: bootstrap._mks
                        method_484: () => void;
                        // 831 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 831 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 831 obf: bootstrap._mjh
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_2552(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_1052: () => unknown }).method_1052();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { method_2553: () => number }).method_2553() !== -1) {
            var11 = (var8 as typeof var8 & { method_2554: () => number }).method_2554();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_2555: () => number }).method_2555() !== -1) {
            var11 = (var8 as typeof var8 & { method_2556: () => number }).method_2556();
            var12 = false;
        } else if ((var8 as typeof var8 & { method_2557: () => number }).method_2557() !== -1) {
            var11 = (var8 as typeof var8 & { method_2558: () => number }).method_2558();
        } else if ((var8 as typeof var8 & { method_2559: () => number }).method_2559() !== -1) {
            var11 = (var8 as typeof var8 & { method_2560: () => number }).method_2560();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.method_1483(Js5ConfigGroup_.field_1277.field_1267, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.method_2551(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_2552 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_1052: () => boolean }) &
                    typeof ObjType.prototype.method_2552
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_1052() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_5965 === undefined) {
            field_5965 = EffectState({
                field_936: arg0,
                js5ResourceProvider: arg1
            });
            (field_5965.method_586 as ((arg0: number[], arg1: number) => void) & typeof field_5965.method_586)([0.6, 0.6, 0.6], 0);
            (field_5965.method_587 as ((arg0: number[], arg1: number) => void) & typeof field_5965.method_587)([0.5, 0.5, 0.5], 0);
            (field_5965.method_589 as ((arg0: number[], arg1: number) => void) & typeof field_5965.method_589)([-50, 10, -50], 0);
            (field_5965.method_585 as ((arg0: number[], arg1: number) => void) & typeof field_5965.method_585)([0, 0, 0, 0], 0);
        }
        arg0.field_1543.method_844();
        arg0.method_479();
        method_4763(arg0, field_5965);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_4771(arg0, var13, var7, var3, var4, false, ObjCountMode.field_2989, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_4771 as ((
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
                    typeof method_4771
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_4771(arg0, var13, 10, 1, 0, true, ObjCountMode.field_2989, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.method_478();
        const var16 = (
            method_4764 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_1096: undefined;
                field_1097: undefined;
            }) &
                typeof method_4764
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_1096: var16.field_1096,
            field_1097: var16.field_1097,
            field_1256: {
                left: 0,
                field_856: 0,
                top: 0,
                field_857: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 831 obf: bootstrap.texture
                        texture: undefined;
                        // 831 obf: bootstrap._gkq
                        field_1096: number | undefined;
                        // 831 obf: bootstrap._gkr
                        field_1097: number | undefined;
                        // 831 obf: bootstrap._bte
                        field_1256: { left: number; field_856: number; top: number; field_857: number };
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

// 831 obf: bootstrap.bga.H
const method_4763 = (
    arg0: {
        // 831 obf: bootstrap._mko
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 831 obf: bootstrap._mjb
        method_1112: () => void;

        // 831 obf: bootstrap._mkr
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 831 obf: bootstrap._mji
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 831 obf: bootstrap._mjp
        method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_5978 === undefined) {
        field_5978 = arg0.method_450(field_5961, field_5962, true, false, false);
        field_5978.method_417();
        var1 = true;
    }
    arg0.method_1112();
    arg0.bindOnscreenFramebuffer(field_5978);
    EffectManager.method_759(arg1);
    arg0.method_452(0, 0, field_5961, field_5962);
    arg0.method_766(0, 0, field_5961, field_5962);
    if (!var1) {
        field_5978.method_623();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 831 obf: bootstrap.bga.u
const field_5979 = {
    // 831 obf: bootstrap.bga.texture
    texture: undefined,
    // 831 obf: bootstrap.bga.width
    width: undefined as number | undefined,
    // 831 obf: bootstrap.bga.height
    height: undefined as number | undefined,
    // 831 obf: bootstrap.bga._gkq
    field_1096: undefined as number | undefined,
    // 831 obf: bootstrap.bga._gkr
    field_1097: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_1096: number; field_1097: number };

// 831 obf: bootstrap.bga.D
const method_4764 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.method_1114();
    (
        EffectManager.method_759 as ((arg0: null) => void) & typeof EffectManager.method_759 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_759)
    )(EffectManager.method_757());
    field_5979.texture = field_5978.method_451();
    field_5979.width = field_5978.getWidth();
    field_5979.height = field_5978.getHeight();
    field_5979.field_1096 = 1;
    field_5979.field_1097 = 1;
    return field_5979;
};

// 831 obf: bootstrap.bga.y
const method_4765 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 831 obf: bootstrap.bga.F
const method_4766 = (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap.id
        id: number;
    },
    arg2: class_5
): string => {
    if (arg0 < field_5963) {
        return method_4765(arg2.method_2561()) + arg0 + '</col>';
    }
    if (arg0 < field_5964) {
        return method_4765(arg2.method_2562()) + Math.floor(arg0 / 1e3) + LocalisedText.field_2647[arg1.id] + '</col>';
    }
    return method_4765(arg2.method_2563()) + Math.floor(arg0 / 1e6) + LocalisedText.field_2645[arg1.id] + '</col>';
};

// 831 obf: bootstrap.bga.J
const method_4767 = (
    arg0: {
        method_844: (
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
) => arg0.method_844(arg3, field_5968, arg2, field_5969, undefined, false, undefined, arg1);

// 831 obf: bootstrap.bga.L
const method_4768 = (
    arg0: {
        // 831 obf: bootstrap._mkr
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 831 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 831 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 831 obf: bootstrap._mji
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 831 obf: bootstrap._mjh
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 831 obf: bootstrap._gkt
        field_1092: WebGLBuffer | null;
        // 831 obf: bootstrap._gkv
        field_1093: WebGLBuffer | null;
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
    arg0.method_452(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_1092);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_1093);
    arg0.gl.uniformMatrix4fv(arg1.method_410(ShaderElement.field_708.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.method_412(ShaderElement.field_827.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.method_412(ShaderElement.field_834.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 831 obf: bootstrap.bga.B
const method_4769 = (
    arg0: {
        // 831 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 831 obf: bootstrap._mks
        method_484: () => void;

        // 831 obf: bootstrap._mkr
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 831 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 831 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 831 obf: bootstrap._mji
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 831 obf: bootstrap._mjh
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
    const var1 = ShaderManager.method_394(ShaderType.field_989.id, undefined);
    ShaderManager.method_431(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_1039, arg1.method_442(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_755.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_785.id),
        arg5,
        arg6
    );
    var1.method_364(ShaderElement.field_786, arg7);
    method_4768(arg0, var1, arg2, arg3, arg4, field_5977, field_5976, false);
    arg0.method_484();
};

// 831 obf: bootstrap.bga.i
const method_4770 = (
    arg0: {
        // 831 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 831 obf: bootstrap._mks
        method_484: () => void;

        // 831 obf: bootstrap._mkr
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 831 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 831 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 831 obf: bootstrap._mji
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 831 obf: bootstrap._mjh
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.method_394(ShaderType.field_990.id, undefined);
    ShaderManager.method_431(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_1039, arg1.method_442(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i((var1 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_755.id), var2);
    arg0.gl.uniform2f(
        (var1 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_788.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_789.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_410: (arg0: number) => WebGLUniformLocation | null }).method_410(ShaderElement.field_790.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_4768(arg0, var1, arg2, arg3, arg4, field_5977, field_5976, false);
    arg0.method_484();
};

// 831 obf: bootstrap.bga.t
const method_4771 = (
    arg0: {
        // 831 obf: bootstrap._mko
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 831 obf: bootstrap._mkr
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 831 obf: bootstrap._mjz
        method_478: () => void;

        // 831 obf: bootstrap._mjx
        method_479: () => void;
        // 831 obf: bootstrap._mit
        field_1543: { method_844: () => void };

        // 831 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 831 obf: bootstrap._mks
        method_484: () => void;
        // 831 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 831 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 831 obf: bootstrap._mji
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 831 obf: bootstrap._mjh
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
        // 831 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: class_5
): boolean => {
    const var1 = (
        arg1!.method_2552 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            method_1024: () => { method_990: () => number[] };
            method_844: (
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
            typeof ObjType.prototype.method_2552
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('334 ');
    }
    let var2 = arg1!.method_2564();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.field_913;
    const var3 = var1.method_1024();
    const var4 = arg1!.method_2565();
    const var5 = arg1!.method_2566();
    const var6 = var5[1] << MapConstants.field_913;
    field_5971[0] = var5[0] << MapConstants.field_913;
    field_5971[1] = -(var3.method_990()[1] / 2 + var6);
    field_5971[2] = var6;
    mat4.method_376(field_5967, -AngleConversion.method_1631(var4[0]), field_5966);
    mat4.translate(field_5966, field_5971);
    mat4.method_377(field_5966, AngleConversion.method_1631(var4[1]));
    mat4.method_378(field_5966, AngleConversion.method_1631(var4[2]));
    field_5966[14] += var2;
    if (field_5973 === undefined) {
        field_5973 = arg0.method_450(field_5961, field_5962, true, false, false);
        field_5973.method_417();
        arg0.bindOnscreenFramebuffer(field_5973);
        field_5975 = field_5973.method_451()!;
        field_5975.method_417();
        field_5973.method_623();
        field_5974 = field_5973.method_451()!;
        field_5974.method_417();
        field_5976 = QuadBuffers.method_476(arg0, 0, 0, field_5961, field_5962);
        mat4.ortho(0, field_5961, 0, field_5962, 0.1, 5e3, field_5977);
    }
    field_5972[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_5973);
        field_5973.method_622(field_5974);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_5972[0] = field_5972[1] = field_5972[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_4767(var1, field_5972, field_5966, arg9);
        if (var7) {
            arg0.method_478();
            field_5973.method_622(field_5975);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5972[0] = field_5972[1] = field_5972[2] = arg3 === 2 ? 1 : 0;
            (
                method_4770 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5974,
                    arg2: typeof field_5973,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5972
                ) => void) &
                    typeof method_4770
            )(arg0, field_5974, field_5973, field_5961, field_5962, field_5972);
            field_5973.method_622(field_5974);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_5972[0] = field_5972[1] = field_5972[2] = 1;
            field_5972[3] = 0.5;
            (
                method_4769 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5975,
                    arg2: typeof field_5973,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5972
                ) => void) &
                    typeof method_4769
            )(arg0, field_5975, field_5973, field_5961, field_5962, 1 / field_5962, 0, field_5972);
            (
                method_4769 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5974,
                    arg2: typeof field_5978,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_5972
                ) => void) &
                    typeof method_4769
            )(arg0, field_5974, field_5978, field_5961, field_5962, 0, 1 / field_5962, field_5972);
            field_5972[3] = 1;
            arg0.method_479();
        }
        arg0.bindOnscreenFramebuffer(field_5978);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_5973);
        field_5973.method_622(field_5974);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_4767(var1, undefined, field_5966, arg9);
        if (var8) {
            arg0.method_478();
            let var9 = field_5978;
            if (arg3 >= 2) {
                var9 = field_5973;
                field_5973.method_622(field_5975);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_5972[0] = field_5972[1] = field_5972[2] = -1;
            (
                method_4770 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_5974,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_5972
                ) => void) &
                    typeof method_4770
            )(arg0, field_5974, var9, field_5961, field_5962, field_5972);
            if (arg3 >= 2) {
                field_5972[0] = field_5972[1] = field_5972[2] = 1;
                (
                    method_4770 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_5975,
                        arg2: typeof field_5978,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_5972
                    ) => void) &
                        typeof method_4770
                )(arg0, field_5975, field_5978, field_5961, field_5962, field_5972);
            }
            arg0.method_479();
        }
        arg0.bindOnscreenFramebuffer(field_5978);
        if (!var8) {
            return false;
        }
    } else if (!method_4767(var1, undefined, field_5966, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.field_2990 || (arg6 === ObjCountMode.field_2991 && (arg1!.method_2487() === 1 || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            method_4766(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_872,
            0xffff00ff,
            511
        );
        arg0.method_478();
        arg0.field_1543.method_844();
        arg0.method_479();
    }
    return true;
};
// 831 obf: bootstrap.bga.A
const field_5980 = [undefined];

// 831 obf: bootstrap.bga.k
const method_4772 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.field_2990 || (arg5 === ObjCountMode.field_2991 && arg1 !== -1)) {
        if (arg1 < field_5963) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_5964) {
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
// 831 obf: bootstrap.bga.b
let field_5981: unknown;
// 831 obf: bootstrap.bga.a
let field_5982: unknown;
// 831 obf: bootstrap.bga.h
let field_5983: unknown;
