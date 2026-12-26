import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';

import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { SpriteAtlasReference } from '../../../../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { GraphicsDefaults } from '../../defaults/GraphicsDefaults';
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

// 858 obf: bootstrap.zl
export interface Sprite extends Omit<Component, 'method_1551' | 'method_1550' | 'destroy'> {
    // 858 obf: bootstrap.zl._kbf
    method_1554(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 858 obf: bootstrap.zl._kbg
    method_1555(): void;

    // 858 obf: bootstrap.zl._kcm
    method_1556(): void;

    // 858 obf: bootstrap.zl._kcn
    decodeSpecific(
        arg0: {
            // 858 obf: bootstrap._jen
            g4s: () => number;

            // 858 obf: bootstrap._jeg
            g2: () => number;

            // 858 obf: bootstrap._jed
            g1: () => number;

            // 858 obf: bootstrap._jel
            g4: () => number;
        },
        arg1: number
    ): { field_1344: number; alpha: number };

    // 858 obf: bootstrap.zl._kcp
    getGraphic$0(): number;

    // 858 obf: bootstrap.zl._hoi
    method_1551(arg0: number): void;

    // 858 obf: bootstrap.zl._kcr
    method_1557(): number;

    // 858 obf: bootstrap.zl._kct
    method_1558(arg0: number): void;

    // 858 obf: bootstrap.zl._kcu
    method_1559(): boolean;

    // 858 obf: bootstrap.zl._kcw
    method_1560(arg0: boolean): void;

    // 858 obf: bootstrap.zl._kcy
    method_1561(arg0: number): void;

    // 858 obf: bootstrap.zl._kda
    method_1562(): number;

    // 858 obf: bootstrap.zl._kdb
    method_1563(): number;

    // 858 obf: bootstrap.zl._kdd
    method_1564(arg0: number): void;

    // 858 obf: bootstrap.zl._kde
    method_1565(): boolean;

    // 858 obf: bootstrap.zl._kdf
    method_1566(arg0: boolean): void;

    // 858 obf: bootstrap.zl._kdh
    method_1567(): boolean;

    // 858 obf: bootstrap.zl._kdi
    method_1568(arg0: boolean): void;

    // 858 obf: bootstrap.zl._kdj
    method_1569(arg0: boolean): void;

    // 858 obf: bootstrap.zl._kdk
    method_1570(): boolean;

    // 858 obf: bootstrap.zl._kdm
    method_1571(arg0: boolean): void;

    // 858 obf: bootstrap.zl._hog
    method_1550(): number;

    // 858 obf: bootstrap.zl._kdo
    method_1572(arg0: number): void;

    // 858 obf: bootstrap.zl._kdq
    method_1573(): number;

    // 858 obf: bootstrap.zl._kds
    method_1574(arg0: number): void;

    // 858 obf: bootstrap.zl._kdu
    method_1575(arg0: number): void;

    // 858 obf: bootstrap.zl._kdv
    method_1576(): number;

    // 858 obf: bootstrap.zl._kdx
    method_1577(): boolean;

    // 858 obf: bootstrap.zl._kdz
    method_1578(arg0: boolean): void;

    // 858 obf: bootstrap.zl._kea
    method_1579(): number;

    // 858 obf: bootstrap.zl._gaj
    method_687(arg0: unknown): void;

    // 858 obf: bootstrap.zl._ked
    method_1580(arg0: unknown): void;

    // 858 obf: bootstrap.zl._keh
    method_1581(arg0: unknown): void;

    // 858 obf: bootstrap.zl._kek
    method_1582(): unknown;

    // 858 obf: bootstrap.zl._kem
    method_1583(): unknown;

    // 858 obf: bootstrap.zl._keo
    method_1584(arg0: number): void;

    // 858 obf: bootstrap.zl._kep
    method_1585(): number;

    // 858 obf: bootstrap.zl._ker
    method_1586(arg0: number): void;

    // 858 obf: bootstrap.zl._ket
    method_1587(): number;

    // 858 obf: bootstrap.zl._kev
    method_1588(arg0: number): void;

    // 858 obf: bootstrap.zl._kex
    method_1589(): number;

    // 858 obf: bootstrap.zl._kez
    method_1590(): number;

    // 858 obf: bootstrap.zl._kfb
    method_1591(arg0: number): void;

    // 858 obf: bootstrap.zl._kfc
    method_1592(): unknown;

    // 858 obf: bootstrap.zl._kfe
    method_1593(arg0: unknown): void;

    // 858 obf: bootstrap.zl._kff
    method_1594(): SpriteAtlasReference | null | undefined;

    // 858 obf: bootstrap.zl._kfi
    method_1595(): unknown;

    // 858 obf: bootstrap.zl._kfk
    method_1596(): unknown;

    // 858 obf: bootstrap.zl._kfm
    method_1597(): void;

    // 858 obf: bootstrap.zl._iv
    destroy(): void;

    // 858 obf: bootstrap.zl._kfo
    method_1598(
        arg0: {
            // 858 obf: bootstrap._mhf
            field_930: { method_486: () => void };

            // 858 obf: bootstrap._mij
            disableDepth: () => void;

            // 858 obf: bootstrap._mil
            enableDepth: () => void;

            // 858 obf: bootstrap._mjd
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 858 obf: bootstrap._mho
            pushViewportClipping: () => void;

            // 858 obf: bootstrap._mjh
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 858 obf: bootstrap._mhu
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 858 obf: bootstrap._mic
            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap._mhq
            popViewportClipping: () => void;

            // 858 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 858 obf: bootstrap._mji
            method_194: () => void;
            // 858 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 858 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 858 obf: bootstrap._mht
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (
                arg0: { getColorTexture: () => Texture2D | undefined; incRefCount: () => void; decRefCount: () => void } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_194: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            disableScissorTest: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            isDepthTextureSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            disableDepthMask: () => void;
            enableDepthMask: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    decRefCount: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    incRefCount: () => void;
                    getColorTexture: () => Texture2D | undefined;
                } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_193: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: GraphicsDefaults
    ): unknown;
    // 858 obf: bootstrap.zl._kbh
    graphic: number;
    // 858 obf: bootstrap.zl._kbi
    field_1558: number;
    // 858 obf: bootstrap.zl._kbj
    field_1559: boolean;
    // 858 obf: bootstrap.zl._kbl
    field_1560: number;
    // 858 obf: bootstrap.zl._kbn
    field_1561: number;
    // 858 obf: bootstrap.zl._kbo
    field_1562: boolean;
    // 858 obf: bootstrap.zl._kbp
    field_1563: boolean;
    // 858 obf: bootstrap.zl._kbr
    field_1564: boolean;
    // 858 obf: bootstrap.zl._kbs
    field_1565: boolean;
    // 858 obf: bootstrap.zl._kbt
    field_1566: number;
    // 858 obf: bootstrap.zl._kbu
    field_1567: number;
    // 858 obf: bootstrap.zl._kbv
    field_1568: number;
    // 858 obf: bootstrap.zl._kbx
    field_1569: boolean;
    // 858 obf: bootstrap.zl._kbz
    field_1570: number;
    // 858 obf: bootstrap.zl._kcb
    field_1571: number;
    // 858 obf: bootstrap.zl._kcd
    field_1572: number;
    // 858 obf: bootstrap.zl._kcf
    field_1573: number;
    // 858 obf: bootstrap.zl._kch
    field_1574: number;
    // 858 obf: bootstrap.zl._kci
    field_1575: number;
    // 858 obf: bootstrap.zl._kcj
    field_1576: number;
    // 858 obf: bootstrap.zl._kck
    field_1577: { texture: { destroy: () => void } } | undefined;
    // 858 obf: bootstrap.zl._bsy
    field_400: number | undefined;
    // 858 obf: bootstrap.zl._kec
    field_1578: unknown;
    // 858 obf: bootstrap.zl._kef
    field_1579: unknown;
    // 858 obf: bootstrap.zl._kej
    field_1580: unknown;
    // 858 obf: bootstrap.zl._kfg
    field_1581:
        | {
              isLoaded: () => unknown;
              method_409: () => { method_321: (arg0: unknown) => { field_406: unknown } };
              method_394: () => unknown;
              destroy: () => void;
          }
        | undefined;
}

// 858 obf: bootstrap.zl

// 858 obf: bootstrap.zl.D
const field_3998 = 36;
// 858 obf: bootstrap.zl.g
const field_3999 = 32;
// 858 obf: bootstrap.zl.s
const field_4000 = 1e5;
// 858 obf: bootstrap.zl.J
const field_4001 = 1e7;
// 858 obf: bootstrap.zl.q
let field_4002: EffectState;
// 858 obf: bootstrap.zl.u
const field_4003 = mat4.create();
// 858 obf: bootstrap.zl.F
const field_4004 = mat4.identity();
// 858 obf: bootstrap.zl.L
const field_4005 = new ViewTransforms(
    mat4.method_149(16, 16, 512, 512, 50, 0x7fffffff, field_3998, field_3999) as Float32Array<ArrayBufferLike>,
    mat4.create(),
    vec3.create(),
    vec3.create()
);
// 858 obf: bootstrap.zl.H
const field_4006 = mat3_.identity();
// 858 obf: bootstrap.zl.G
let field_4007 = new ViewCamera();
field_4007.getViewMatrix(field_4005.viewMatrix);
field_4007.method_915(field_4005.field_856);
// 858 obf: bootstrap.zl.G
(field_4007 as typeof field_4007 | undefined) = undefined;
// 858 obf: bootstrap.zl.c
const field_4008 = vec3.create();
// 858 obf: bootstrap.zl.t
const field_4009 = new Float32Array(4);
// 858 obf: bootstrap.zl.k
let field_4010: Framebuffer;
// 858 obf: bootstrap.zl.e
let field_4011: Texture2D;
// 858 obf: bootstrap.zl.d
let field_4012: Texture2D;
// 858 obf: bootstrap.zl.A
let field_4013: {
    // 858 obf: bootstrap._ghm
    field_261: WebGLBuffer | null;
    // 858 obf: bootstrap._ghn
    field_262: WebGLBuffer | null;
};
// 858 obf: bootstrap.zl.o
const field_4014 = mat4.create();
// 858 obf: bootstrap.zl.r
let field_4015: Framebuffer;

// 858 obf: bootstrap.zl.<init>
// 858 obf: bootstrap.zl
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
    this.method_1555();
    (
        BrowserRuntime.method_15 as (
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
    // 858 obf: bootstrap.zl.<init>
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

    // 858 obf: bootstrap.zl.<init>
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
    // 858 obf: bootstrap.zl.prototype
    prototype: Pick<
        Sprite,
        | 'method_1554'
        | 'method_1555'
        | 'method_1556'
        | 'decodeSpecific'
        | 'getGraphic$0'
        | 'method_1551'
        | 'method_1557'
        | 'method_1558'
        | 'method_1559'
        | 'method_1560'
        | 'method_1561'
        | 'method_1562'
        | 'method_1563'
        | 'method_1564'
        | 'method_1565'
        | 'method_1566'
        | 'method_1567'
        | 'method_1568'
        | 'method_1569'
        | 'method_1570'
        | 'method_1571'
        | 'method_1550'
        | 'method_1572'
        | 'method_1573'
        | 'method_1574'
        | 'method_1575'
        | 'method_1576'
        | 'method_1577'
        | 'method_1578'
        | 'method_1579'
        | 'method_687'
        | 'method_1580'
        | 'method_1581'
        | 'method_1582'
        | 'method_1583'
        | 'method_1584'
        | 'method_1585'
        | 'method_1586'
        | 'method_1587'
        | 'method_1588'
        | 'method_1589'
        | 'method_1590'
        | 'method_1591'
        | 'method_1592'
        | 'method_1593'
        | 'method_1594'
        | 'method_1595'
        | 'method_1596'
        | 'method_1597'
        | 'destroy'
        | 'method_1598'
    >;
};
BrowserRuntime.method_14(Component, Sprite);
// 858 obf: bootstrap.zl
class SpriteMethods {
    // 858 obf: bootstrap.zl._kbf
    method_1554(this: Sprite, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1495(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: bootstrap.zl._kbg
    method_1555(this: Sprite): void {
        this.graphic = -1;
        this.field_1558 = 0;
        this.field_1559 = false;
        this.field_1560 = 0;
        this.field_1561 = 0;
        this.field_1562 = false;
        this.field_1563 = false;
        this.field_1564 = false;
        this.field_1565 = false;
        this.field_1566 = -1;
        this.field_1567 = 0;
        this.field_1568 = ObjCountMode.STACKABLE;
        this.field_1569 = false;
        this.field_1570 = -1;
        this.field_1571 = 0;
        this.field_1572 = 0;
        this.field_1573 = 0;
        this.field_1574 = 0;
        this.field_1575 = 0;
        this.field_1576 = -1;
        this.field_1577 = undefined;
        this.field_400 = undefined;
        this.method_1597();
    }

    // 858 obf: bootstrap.zl._kcm
    method_1556(this: Sprite): void {
        this.method_1555();
        this.method_1496();
    }

    // 858 obf: bootstrap.zl._kcn
    decodeSpecific(
        this: Sprite,
        arg0: {
            // 858 obf: bootstrap._jen
            g4s: () => number;

            // 858 obf: bootstrap._jeg
            g2: () => number;

            // 858 obf: bootstrap._jed
            g1: () => number;

            // 858 obf: bootstrap._jel
            g4: () => number;
        },
        arg1: number
    ): { field_1344: number; alpha: number } {
        this.graphic = arg0.g4s();
        this.field_1558 = arg0.g2();
        const var1 = arg0.g1();
        this.field_1559 = (var1 & 1) !== 0;
        this.field_1564 = (var1 & 2) !== 0;
        const var2 = 255 - arg0.g1();
        this.field_1560 = arg0.g1();
        this.field_1561 = arg0.g4();
        this.field_1562 = arg0.g1() === 1;
        this.field_1563 = arg0.g1() === 1;
        const var3 = arg0.g4();
        if (arg1 >= 3) {
            this.field_1565 = arg0.g1() === 1;
        }
        return {
            field_1344: var3,
            alpha: var2
        };
    }

    // 858 obf: bootstrap.zl._kcp
    getGraphic$0(this: Sprite): number {
        return this.graphic;
    }

    // 858 obf: bootstrap.zl._hoi
    method_1551(this: Sprite, arg0: number): void {
        this.graphic = arg0;
        this.field_400 = undefined;
    }

    // 858 obf: bootstrap.zl._kcr
    method_1557(this: Sprite): number {
        return this.field_1558;
    }

    // 858 obf: bootstrap.zl._kct
    method_1558(this: Sprite, arg0: number): void {
        this.field_1558 = arg0;
    }

    // 858 obf: bootstrap.zl._kcu
    method_1559(this: Sprite): boolean {
        return this.field_1559;
    }

    // 858 obf: bootstrap.zl._kcw
    method_1560(this: Sprite, arg0: boolean): void {
        this.field_1559 = arg0;
    }

    // 858 obf: bootstrap.zl._kcy
    method_1561(this: Sprite, arg0: number): void {
        this.field_1560 = arg0;
        this.field_400 = undefined;
    }

    // 858 obf: bootstrap.zl._kda
    method_1562(this: Sprite): number {
        return this.field_1560;
    }

    // 858 obf: bootstrap.zl._kdb
    method_1563(this: Sprite): number {
        return this.field_1561;
    }

    // 858 obf: bootstrap.zl._kdd
    method_1564(this: Sprite, arg0: number): void {
        this.field_1561 = arg0;
        this.field_400 = undefined;
    }

    // 858 obf: bootstrap.zl._kde
    method_1565(this: Sprite): boolean {
        return this.field_1562;
    }

    // 858 obf: bootstrap.zl._kdf
    method_1566(this: Sprite, arg0: boolean): void {
        this.field_1562 = arg0;
    }

    // 858 obf: bootstrap.zl._kdh
    method_1567(this: Sprite): boolean {
        return this.field_1563;
    }

    // 858 obf: bootstrap.zl._kdi
    method_1568(this: Sprite, arg0: boolean): void {
        this.field_1563 = arg0;
    }

    // 858 obf: bootstrap.zl._kdj
    method_1569(this: Sprite, arg0: boolean): void {
        this.field_1564 = arg0;
        this.field_400 = undefined;
    }

    // 858 obf: bootstrap.zl._kdk
    method_1570(this: Sprite): boolean {
        return this.field_1565;
    }

    // 858 obf: bootstrap.zl._kdm
    method_1571(this: Sprite, arg0: boolean): void {
        this.field_1565 = arg0;
    }

    // 858 obf: bootstrap.zl._hog
    method_1550(this: Sprite): number {
        return this.field_1566;
    }

    // 858 obf: bootstrap.zl._kdo
    method_1572(this: Sprite, arg0: number): void {
        this.field_1566 = arg0;
    }

    // 858 obf: bootstrap.zl._kdq
    method_1573(this: Sprite): number {
        return this.field_1567;
    }

    // 858 obf: bootstrap.zl._kds
    method_1574(this: Sprite, arg0: number): void {
        this.field_1567 = arg0;
    }

    // 858 obf: bootstrap.zl._kdu
    method_1575(this: Sprite, arg0: number): void {
        this.field_1568 = arg0;
    }

    // 858 obf: bootstrap.zl._kdv
    method_1576(this: Sprite): number {
        return this.field_1568;
    }

    // 858 obf: bootstrap.zl._kdx
    method_1577(this: Sprite): boolean {
        return this.field_1569;
    }

    // 858 obf: bootstrap.zl._kdz
    method_1578(this: Sprite, arg0: boolean): void {
        this.field_1569 = arg0;
    }

    // 858 obf: bootstrap.zl._kea
    method_1579(this: Sprite): number {
        return this.field_1570;
    }

    // 858 obf: bootstrap.zl._gaj
    method_687(this: Sprite, arg0: unknown): void {
        this.field_1578 = arg0;
    }

    // 858 obf: bootstrap.zl._ked
    method_1580(this: Sprite, arg0: unknown): void {
        this.field_1579 = arg0;
    }

    // 858 obf: bootstrap.zl._keh
    method_1581(this: Sprite, arg0: unknown): void {
        this.field_1580 = arg0;
    }

    // 858 obf: bootstrap.zl._kek
    method_1582(this: Sprite): unknown {
        return this.field_1579;
    }

    // 858 obf: bootstrap.zl._kem
    method_1583(this: Sprite): unknown {
        return this.field_1580;
    }

    // 858 obf: bootstrap.zl._keo
    method_1584(this: Sprite, arg0: number): void {
        this.field_1573 = arg0;
    }

    // 858 obf: bootstrap.zl._kep
    method_1585(this: Sprite): number {
        return this.field_1573;
    }

    // 858 obf: bootstrap.zl._ker
    method_1586(this: Sprite, arg0: number): void {
        this.field_1574 = arg0;
    }

    // 858 obf: bootstrap.zl._ket
    method_1587(this: Sprite): number {
        return this.field_1574;
    }

    // 858 obf: bootstrap.zl._kev
    method_1588(this: Sprite, arg0: number): void {
        this.field_1575 = arg0;
    }

    // 858 obf: bootstrap.zl._kex
    method_1589(this: Sprite): number {
        return this.field_1575;
    }

    // 858 obf: bootstrap.zl._kez
    method_1590(this: Sprite): number {
        return this.field_1576;
    }

    // 858 obf: bootstrap.zl._kfb
    method_1591(this: Sprite, arg0: number): void {
        this.field_1576 = arg0;
    }

    // 858 obf: bootstrap.zl._kfc
    method_1592(this: Sprite): unknown {
        return this.field_1577;
    }

    // 858 obf: bootstrap.zl._kfe
    method_1593(this: Sprite, arg0: unknown): void {
        this.field_1577 = arg0 as { texture: { destroy: () => void } } | undefined;
    }

    // 858 obf: bootstrap.zl._kff
    method_1594(this: Sprite):
        | {
              isLoaded: () => unknown;
              method_409: () => { method_321: (arg0: unknown) => { field_406: unknown } };
              method_394: () => unknown;
              destroy: () => void;
          }
        | null
        | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.field_400 === undefined) {
            this.method_1597();
            this.field_400 = this.graphic + ((this.field_1564 ? 1 : 0) << 16) + (this.field_1560 << 17) + this.field_1561 * Math.pow(2, 19);
        }
        if (this.field_1581 === undefined) {
            this.field_1581 = RGBAImage.method_401(this.field_400) as
                | {
                      isLoaded: () => unknown;
                      method_409: () => { method_321: (arg0: unknown) => { field_406: unknown } };
                      method_394: () => unknown;
                      destroy: () => void;
                  }
                | undefined;
        }
        if (this.field_1581!.isLoaded()) {
            return this.field_1581;
        } else {
            return null;
        }
    }

    // 858 obf: bootstrap.zl._kfi
    method_1595(this: Sprite): unknown {
        if (this.field_1581 === undefined) {
            this.method_1594();
            if (this.field_1581 === undefined) {
                return null;
            }
        }
        if (!this.field_1581.isLoaded()) {
            return null;
        }
        const var1 = this.field_1581.method_409();
        const var2 = var1.method_321(this.field_1581.method_394());
        return var2.field_406;
    }

    // 858 obf: bootstrap.zl._kfk
    method_1596(this: Sprite): unknown {
        if (this.field_1581 === undefined) {
            this.method_1594();
            if (this.field_1581 === undefined) {
                return null;
            }
        }
        if (!this.field_1581.isLoaded()) {
            return null;
        }
        const var1 = this.field_1581.method_409();
        const var2 = var1.method_321(this.field_1581.method_394());
        return (var2 as typeof var2 & { field_407: unknown }).field_407;
    }

    // 858 obf: bootstrap.zl._kfm
    method_1597(this: Sprite): void {
        if (this.field_1581 !== undefined) {
            this.field_1581.destroy();
            this.field_1581 = undefined;
        }
    }

    // 858 obf: bootstrap.zl._iv
    destroy(this: Sprite): void {
        this.method_1597();
        if (this.field_1577 !== undefined && this.field_1577 !== null) {
            this.field_1577.texture.destroy();
        }
        this.field_1577 = undefined;
    }

    // 858 obf: bootstrap.zl._kfo
    method_1598(
        this: Sprite,
        arg0: {
            // 858 obf: bootstrap._mhf
            field_930: { method_486: () => void };

            // 858 obf: bootstrap._mij
            disableDepth: () => void;

            // 858 obf: bootstrap._mil
            enableDepth: () => void;

            // 858 obf: bootstrap._mjd
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

            // 858 obf: bootstrap._mho
            pushViewportClipping: () => void;

            // 858 obf: bootstrap._mjh
            bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

            // 858 obf: bootstrap._mhu
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 858 obf: bootstrap._mic
            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap._mhq
            popViewportClipping: () => void;

            // 858 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

            // 858 obf: bootstrap._mji
            method_194: () => void;
            // 858 obf: bootstrap.viewportWidth
            viewportWidth: number;
            // 858 obf: bootstrap.viewportHeight
            viewportHeight: number;

            // 858 obf: bootstrap._mht
            setBlendState: (arg0: boolean) => void;
        } & (typeof RT7Core & {
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        } & {
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            viewportWidth: number;
            viewportHeight: number;
            bindOnscreenFramebuffer: (
                arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            enableDepth: () => void;
            disableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_194: () => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setBlendState: (arg0: boolean) => void;
        } & {
            disableScissorTest: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            isDepthTextureSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
        } & {
            disableDepthMask: () => void;
            enableDepthMask: () => void;
        } & {
            bindOnscreenFramebuffer: (
                arg0: {
                    decRefCount: () => void;
                    getWidth: () => unknown;
                    getHeight: () => unknown;
                    incRefCount: () => void;
                    getColorTexture: () => unknown;
                } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        } & {
            method_193: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
        }),
        arg1: {
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
        },
        arg2: typeof ConfigProvider,
        arg3: unknown,
        arg4: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: GraphicsDefaults
    ): unknown {
        let var1: {
            // 858 obf: bootstrap.texture
            texture: undefined;
            // 858 obf: bootstrap._ghj
            field_316: number | undefined;
            // 858 obf: bootstrap._ghl
            field_317: number | undefined;
            // 858 obf: bootstrap._btd
            field_402: { left: number; right: number; top: number; bottom: number };
        };

        const var2 = (this.method_1497() as { method_1599: () => unknown }).method_1599();
        if (!this.method_1577()) {
            arg3 = undefined;
        }
        if (field_4018 !== undefined && arg3 !== null && arg3 !== undefined && arg3 !== field_4018) {
            (var2 as { reset: () => void }).reset();
        }
        if (field_4019 !== undefined && arg6 !== null && arg6 !== undefined && arg6 !== field_4019) {
            (var2 as { reset: () => void }).reset();
        }
        if (field_4020 !== undefined && arg4 !== null && arg4 !== undefined && arg4 !== field_4020) {
            (var2 as { reset: () => void }).reset();
        }
        const var3 = this.method_1562();
        const var4 = 255 | (this.method_1563() << 8);
        const var5 = this.method_1576();
        const var6 = method_3494(this.method_1550(), this.method_1573(), arg3 !== undefined, var3, var4, var5);
        if (var6 !== 0) {
            var1 = (
                var2 as {
                    find: (arg0: number) => {
                        // 858 obf: bootstrap.texture
                        texture: undefined;
                        // 858 obf: bootstrap._ghj
                        field_316: number | undefined;
                        // 858 obf: bootstrap._ghl
                        field_317: number | undefined;
                        // 858 obf: bootstrap._btd
                        field_402: { left: number; right: number; top: number; bottom: number };
                    };
                }
            ).find(var6);
            if (var1 !== null) {
                return var1;
            }
        }
        const var7 = this.method_1573();
        let var8 = arg2.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, this.method_1550());
        if (var8 === null) {
            return null;
        }
        var8 = (var8 as typeof var8 & { getCountObj: (arg0: number) => unknown }).getCountObj(var7);
        if (var8 === null) {
            return null;
        }
        const var9 = (
            var8 as typeof var8 & {
                method_1600: (
                    arg0: {
                        // 858 obf: bootstrap._mhf
                        field_930: { method_486: () => void };

                        // 858 obf: bootstrap._mij
                        disableDepth: () => void;

                        // 858 obf: bootstrap._mil
                        enableDepth: () => void;

                        // 858 obf: bootstrap._mjd
                        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

                        // 858 obf: bootstrap._mho
                        pushViewportClipping: () => void;

                        // 858 obf: bootstrap._mjh
                        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

                        // 858 obf: bootstrap._mhu
                        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                        // 858 obf: bootstrap._mic
                        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                        // 858 obf: bootstrap.gl
                        gl: WebGLRenderingContext;

                        // 858 obf: bootstrap._mhq
                        popViewportClipping: () => void;

                        // 858 obf: bootstrap.bindTexture
                        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

                        // 858 obf: bootstrap._mji
                        method_194: () => void;
                        // 858 obf: bootstrap.viewportWidth
                        viewportWidth: number;
                        // 858 obf: bootstrap.viewportHeight
                        viewportHeight: number;

                        // 858 obf: bootstrap._mht
                        setBlendState: (arg0: boolean) => void;
                    },
                    arg1: unknown
                ) => unknown;
            }
        ).method_1600(arg0, arg3);
        let var10 = var9 !== null && (var9 as typeof var9 & { method_559: () => unknown }).method_559();
        let var11 = -1;
        let var12 = true;
        if ((var8 as typeof var8 & { getCertTemplate: () => number }).getCertTemplate() !== -1) {
            var11 = (var8 as typeof var8 & { getCertLink: () => number }).getCertLink();
            var12 = false;
        } else if ((var8 as typeof var8 & { getShardTemplate: () => number }).getShardTemplate() !== -1) {
            var11 = (var8 as typeof var8 & { getShardLink: () => number }).getShardLink();
            var12 = false;
        } else if ((var8 as typeof var8 & { getLentTemplate: () => number }).getLentTemplate() !== -1) {
            var11 = (var8 as typeof var8 & { getLentLink: () => number }).getLentLink();
        } else if ((var8 as typeof var8 & { getBoughtTemplate: () => number }).getBoughtTemplate() !== -1) {
            var11 = (var8 as typeof var8 & { getBoughtLink: () => number }).getBoughtLink();
        }

        let var13: ObjType | undefined = undefined;
        if (var11 !== -1) {
            var13 = arg2.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var11) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            var13 = var13!.getCountObj(var7) as ObjType | undefined;
            if (var13 === null) {
                return null;
            }
            const var14 = (
                var13!.method_1600 as ((arg0_2: typeof arg0, arg1: typeof arg3) => { method_559: () => boolean }) &
                    typeof ObjType.prototype.method_1600
            )(arg0, arg3);
            var10 = var14 !== null && var14.method_559() && var10;
        }
        var10 = var10 && arg6 !== null;
        if (!var10) {
            return null;
        }
        if (field_4002 === undefined) {
            field_4002 = EffectState({
                field_33: arg0,
                js5ResourceProvider: arg1
            });
            (field_4002.method_438 as ((arg0: number[], arg1: number) => void) & typeof field_4002.method_438)([0.6, 0.6, 0.6], 0);
            (field_4002.method_439 as ((arg0: number[], arg1: number) => void) & typeof field_4002.method_439)([0.5, 0.5, 0.5], 0);
            (field_4002.method_441 as ((arg0: number[], arg1: number) => void) & typeof field_4002.method_441)([-50, 10, -50], 0);
            (field_4002.method_437 as ((arg0: number[], arg1: number) => void) & typeof field_4002.method_437)([0, 0, 0, 0], 0);
        }
        arg0.field_930.method_486();
        arg0.disableDepth();
        method_3485(arg0, field_4002);
        let var15 = true;
        if (var13 !== undefined && var12) {
            var15 = method_3493(arg0, var13, var7, var3, var4, false, ObjCountMode.NEVER, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15) {
            var15 = (
                method_3493 as ((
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
                    typeof method_3493
            )(arg0, var8, var7, var3, var4, false, var5, arg3, arg4, arg5, arg6, arg7);
        }
        if (var15 && var13 !== undefined && !var12) {
            var15 = method_3493(arg0, var13, 10, 1, 0, true, ObjCountMode.NEVER, arg3, arg4, arg5, arg6, arg7);
        }
        arg0.enableDepth();
        const var16 = (
            method_3486 as ((arg0_2: typeof arg0) => {
                texture: undefined;
                width: undefined;
                height: undefined;
                field_316: undefined;
                field_317: undefined;
            }) &
                typeof method_3486
        )(arg0);
        if (!var15) {
            return null;
        }
        var1 = {
            texture: var16.texture,
            field_316: var16.field_316,
            field_317: var16.field_317,
            field_402: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            }
        };
        (
            var2 as {
                put: (
                    arg0: {
                        // 858 obf: bootstrap.texture
                        texture: undefined;
                        // 858 obf: bootstrap._ghj
                        field_316: number | undefined;
                        // 858 obf: bootstrap._ghl
                        field_317: number | undefined;
                        // 858 obf: bootstrap._btd
                        field_402: { left: number; right: number; top: number; bottom: number };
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

// 858 obf: bootstrap.zl.n
const method_3485 = (
    arg0: {
        // 858 obf: bootstrap._mjd
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 858 obf: bootstrap._mho
        pushViewportClipping: () => void;

        // 858 obf: bootstrap._mjh
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;

        // 858 obf: bootstrap._mhu
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 858 obf: bootstrap._mic
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    },
    arg1: EffectState
): void => {
    let var1 = false;
    if (field_4015 === undefined) {
        field_4015 = arg0.method_193(field_3998, field_3999, true, false, false);
        field_4015.incRefCount();
        var1 = true;
    }
    arg0.pushViewportClipping();
    arg0.bindOnscreenFramebuffer(field_4015);
    EffectManager.method_449(arg1);
    arg0.setViewport(0, 0, field_3998, field_3999);
    arg0.setClipping(0, 0, field_3998, field_3999);
    if (!var1) {
        field_4015.resetColorRenderbufferTexture();
    }
    arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
};
// 858 obf: bootstrap.zl.x
const field_4016 = {
    // 858 obf: bootstrap.zl.texture
    texture: undefined,
    // 858 obf: bootstrap.zl.width
    width: undefined as number | undefined,
    // 858 obf: bootstrap.zl.height
    height: undefined as number | undefined,
    // 858 obf: bootstrap.zl._ghj
    field_316: undefined as number | undefined,
    // 858 obf: bootstrap.zl._ghl
    field_317: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_316: number; field_317: number };

// 858 obf: bootstrap.zl.j
const method_3486 = (arg0: typeof RT7Core) => {
    arg0.bindOnscreenFramebuffer(null);
    arg0.popViewportClipping();
    (
        EffectManager.method_449 as ((arg0: null) => void) & typeof EffectManager.method_449 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_449)
    )(EffectManager.method_448());
    field_4016.texture = field_4015.getColorTexture();
    field_4016.width = field_4015.getWidth();
    field_4016.height = field_4015.getHeight();
    field_4016.field_316 = 1;
    field_4016.field_317 = 1;
    return field_4016;
};

// 858 obf: bootstrap.zl.z
const method_3487 = (arg0: { toString: (arg0: number) => string }): string => '<col=' + arg0.toString(16) + '>';

// 858 obf: bootstrap.zl.E
const method_3488 = (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap.id
        id: number;
    },
    arg2: GraphicsDefaults
): string => {
    if (arg0 < field_4000) {
        return method_3487(arg2.method_1601()) + arg0 + '</col>';
    }
    if (arg0 < field_4001) {
        return method_3487(arg2.method_1602()) + Math.floor(arg0 / 1e3) + LocalisedText._THOUSANDS_SUFFIX[arg1.id] + '</col>';
    }
    return method_3487(arg2.method_1603()) + Math.floor(arg0 / 1e6) + LocalisedText._MILLIONS_SUFFIX[arg1.id] + '</col>';
};

// 858 obf: bootstrap.zl.I
const method_3489 = (
    arg0: {
        method_486: (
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
) => arg0.method_486(arg3, field_4005, arg2, field_4006, undefined, false, undefined, arg1);

// 858 obf: bootstrap.zl.K
const method_3490 = (
    arg0: {
        // 858 obf: bootstrap._mjh
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 858 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 858 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 858 obf: bootstrap._mhu
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 858 obf: bootstrap._mht
        setBlendState: (arg0: boolean) => void;
    },
    arg1: GLProgram,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array,
    arg6: {
        // 858 obf: bootstrap._ghm
        field_261: WebGLBuffer | null;
        // 858 obf: bootstrap._ghn
        field_262: WebGLBuffer | null;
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
    arg0.setViewport(0, 0, var1, var2);
    if (arg7) {
        arg0.gl.clear(arg0.gl.COLOR_BUFFER_BIT);
    }
    arg0.setBlendState(true);
    arg0.gl.bindBuffer(arg0.gl.ARRAY_BUFFER, arg6.field_261);
    arg0.gl.bindBuffer(arg0.gl.ELEMENT_ARRAY_BUFFER, arg6.field_262);
    arg0.gl.uniformMatrix4fv(arg1.method_175(ShaderElement.uProjectionMatrix.id)!, false, arg5);
    arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, arg0.gl.FLOAT, false, 16, 0);
    arg0.gl.vertexAttribPointer(arg1.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, arg0.gl.FLOAT, false, 16, 8);
    arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
};

// 858 obf: bootstrap.zl.C
const method_3491 = (
    arg0: {
        // 858 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 858 obf: bootstrap._mji
        method_194: () => void;

        // 858 obf: bootstrap._mjh
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 858 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 858 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 858 obf: bootstrap._mhu
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 858 obf: bootstrap._mht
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
    const var1 = ShaderManager.getShader(ShaderType.field_303.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_325, arg1.getTextureId(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i(
        (var1 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.uColorTexture.id),
        var2
    );
    arg0.gl.uniform2f(
        (var1 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_150.id),
        arg5,
        arg6
    );
    var1.setUniform(ShaderElement.field_151, arg7);
    method_3490(arg0, var1, arg2, arg3, arg4, field_4014, field_4013, false);
    arg0.method_194();
};

// 858 obf: bootstrap.zl.i
const method_3492 = (
    arg0: {
        // 858 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 858 obf: bootstrap._mji
        method_194: () => void;

        // 858 obf: bootstrap._mjh
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number }) => void;
        // 858 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 858 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 858 obf: bootstrap._mhu
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 858 obf: bootstrap._mht
        setBlendState: (arg0: boolean) => void;
    },
    arg1: Texture2D,
    arg2: Framebuffer,
    arg3: number,
    arg4: number,
    arg5: Float32Array
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_304.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = arg0.bindTexture(TextureUnits.field_325, arg1.getTextureId(), arg0.gl.TEXTURE_2D);
    arg0.gl.uniform1i(
        (var1 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.uColorTexture.id),
        var2
    );
    arg0.gl.uniform2f(
        (var1 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_153.id),
        1 / arg3,
        0
    );
    arg0.gl.uniform2f(
        (var1 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_154.id),
        0,
        1 / arg4
    );
    arg0.gl.uniform4f(
        (var1 as { method_175: (arg0: number) => WebGLUniformLocation | null }).method_175(ShaderElement.field_155.id),
        arg5[0],
        arg5[1],
        arg5[2],
        arg5[3]
    );
    method_3490(arg0, var1, arg2, arg3, arg4, field_4014, field_4013, false);
    arg0.method_194();
};

// 858 obf: bootstrap.zl.v
const method_3493 = (
    arg0: {
        // 858 obf: bootstrap._mjd
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

        // 858 obf: bootstrap._mjh
        bindOnscreenFramebuffer: (arg0: Framebuffer) => void;
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 858 obf: bootstrap._mil
        enableDepth: () => void;

        // 858 obf: bootstrap._mij
        disableDepth: () => void;
        // 858 obf: bootstrap._mhf
        field_930: { method_486: () => void };

        // 858 obf: bootstrap.bindTexture
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

        // 858 obf: bootstrap._mji
        method_194: () => void;
        // 858 obf: bootstrap.viewportWidth
        viewportWidth: number;
        // 858 obf: bootstrap.viewportHeight
        viewportHeight: number;

        // 858 obf: bootstrap._mhu
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 858 obf: bootstrap._mht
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
        // 858 obf: bootstrap.id
        id: number;
    },
    arg9: unknown,
    arg10: unknown,
    arg11: GraphicsDefaults
): boolean => {
    const var1 = (
        arg1!.method_1600 as ((
            arg0_2: typeof arg0,
            arg1: typeof arg7
        ) => {
            getAABB: () => { getMaxPoint: () => number[] };
            method_486: (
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
            typeof ObjType.prototype.method_1600
    )(arg0, arg7);
    if (var1 === null || var1 === undefined) {
        throw new Error('1199 ');
    }
    let var2 = arg1!.getDescription();
    if (arg5) {
        var2 = Math.floor(var2 * 1.5);
    } else if (arg3 === 2) {
        var2 = Math.floor(var2 * 1.04);
    }

    var2 = var2 << MapConstants.TILE_BITS_SCALE;
    const var3 = var1.getAABB();
    const var4 = arg1!.get2dAngle();
    const var5 = arg1!.get2dOffset();
    const var6 = var5[1] << MapConstants.TILE_BITS_SCALE;
    field_4008[0] = var5[0] << MapConstants.TILE_BITS_SCALE;
    field_4008[1] = -(var3.getMaxPoint()[1] / 2 + var6);
    field_4008[2] = var6;
    mat4.rotateX(field_4004, -AngleConversion.method_1385(var4[0]), field_4003);
    mat4.translate(field_4003, field_4008);
    mat4.rotateY(field_4003, AngleConversion.method_1385(var4[1]));
    mat4.rotateZ(field_4003, AngleConversion.method_1385(var4[2]));
    field_4003[14] += var2;
    if (field_4010 === undefined) {
        field_4010 = arg0.method_193(field_3998, field_3999, true, false, false);
        field_4010.incRefCount();
        arg0.bindOnscreenFramebuffer(field_4010);
        field_4012 = field_4010.getColorTexture()!;
        field_4012.incRefCount();
        field_4010.resetColorRenderbufferTexture();
        field_4011 = field_4010.getColorTexture()!;
        field_4011.incRefCount();
        field_4013 = QuadBuffers.method_138(arg0, 0, 0, field_3998, field_3999);
        mat4.ortho(0, field_3998, 0, field_3999, 0.1, 5e3, field_4014);
    }
    field_4009[3] = 1;
    if (arg4 !== 0) {
        arg0.bindOnscreenFramebuffer(field_4010);
        field_4010.setColorRenderbufferTexture(field_4011);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        field_4009[0] = field_4009[1] = field_4009[2] = arg3 === 2 ? 1 : -1;
        const var7: unknown = method_3489(var1, field_4009, field_4003, arg9);
        if (var7) {
            arg0.enableDepth();
            field_4010.setColorRenderbufferTexture(field_4012);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_4009[0] = field_4009[1] = field_4009[2] = arg3 === 2 ? 1 : 0;
            (
                method_3492 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_4011,
                    arg2: typeof field_4010,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_4009
                ) => void) &
                    typeof method_3492
            )(arg0, field_4011, field_4010, field_3998, field_3999, field_4009);
            field_4010.setColorRenderbufferTexture(field_4011);
            arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            field_4009[0] = field_4009[1] = field_4009[2] = 1;
            field_4009[3] = 0.5;
            (
                method_3491 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_4012,
                    arg2: typeof field_4010,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_4009
                ) => void) &
                    typeof method_3491
            )(arg0, field_4012, field_4010, field_3998, field_3999, 1 / field_3999, 0, field_4009);
            (
                method_3491 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_4011,
                    arg2: typeof field_4015,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: typeof field_4009
                ) => void) &
                    typeof method_3491
            )(arg0, field_4011, field_4015, field_3998, field_3999, 0, 1 / field_3999, field_4009);
            field_4009[3] = 1;
            arg0.disableDepth();
        }
        arg0.bindOnscreenFramebuffer(field_4015);
        if (!var7) {
            return false;
        }
    }
    if (arg3 >= 1) {
        arg0.bindOnscreenFramebuffer(field_4010);
        field_4010.setColorRenderbufferTexture(field_4011);
        arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
        const var8: unknown = method_3489(var1, undefined, field_4003, arg9);
        if (var8) {
            arg0.enableDepth();
            let var9 = field_4015;
            if (arg3 >= 2) {
                var9 = field_4010;
                field_4010.setColorRenderbufferTexture(field_4012);
                arg0.gl.clear(arg0.gl.DEPTH_BUFFER_BIT | arg0.gl.COLOR_BUFFER_BIT);
            }
            field_4009[0] = field_4009[1] = field_4009[2] = -1;
            (
                method_3492 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof field_4011,
                    arg2: typeof var9,
                    arg3: number,
                    arg4: number,
                    arg5: typeof field_4009
                ) => void) &
                    typeof method_3492
            )(arg0, field_4011, var9, field_3998, field_3999, field_4009);
            if (arg3 >= 2) {
                field_4009[0] = field_4009[1] = field_4009[2] = 1;
                (
                    method_3492 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof field_4012,
                        arg2: typeof field_4015,
                        arg3: number,
                        arg4: number,
                        arg5: typeof field_4009
                    ) => void) &
                        typeof method_3492
                )(arg0, field_4012, field_4015, field_3998, field_3999, field_4009);
            }
            arg0.disableDepth();
        }
        arg0.bindOnscreenFramebuffer(field_4015);
        if (!var8) {
            return false;
        }
    } else if (!method_3489(var1, undefined, field_4003, arg9)) {
        return false;
    }

    if (arg6 === ObjCountMode.ALWAYS || (arg6 === ObjCountMode.STACKABLE && (arg1!.getStackable() === 1 || arg2 !== 1) && arg2 !== -1)) {
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_893
        )(
            method_3488(arg2, arg8, arg11),
            0,
            0,
            arg10 as {
                method_883: () => { method_884: () => unknown };
                method_885: () => unknown;
                method_886: (arg0: number) => unknown;
                method_887: (
                    arg0: number,
                    arg1: number
                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_888: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_919,
            0xffff00ff,
            511
        );
        arg0.enableDepth();
        arg0.field_930.method_486();
        arg0.disableDepth();
    }
    return true;
};
// 858 obf: bootstrap.zl.B
const field_4017 = [undefined];

// 858 obf: bootstrap.zl.m
const method_3494 = (arg0: number, arg1: number, arg2: boolean, arg3: number, arg4: number, arg5: number): number => {
    let var1 = arg0;
    let var2 = 20;
    let var3 = 0;
    let var4 = 0;
    if (arg5 === ObjCountMode.ALWAYS || (arg5 === ObjCountMode.STACKABLE && arg1 !== -1)) {
        if (arg1 < field_4000) {
            var4 = arg1;
            var3 = 1;
        } else if (arg1 < field_4001) {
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
// 858 obf: bootstrap.zl.b
let field_4018: unknown;
// 858 obf: bootstrap.zl.a
let field_4019: unknown;
// 858 obf: bootstrap.zl.h
let field_4020: unknown;
