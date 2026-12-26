import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 831 obf: bootstrap.tf.S
let method_4391: () => void;
// 831 obf: bootstrap.tf.s
let method_4392: () => void;
// 831 obf: bootstrap.tf.n
let method_4393: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 831 obf: bootstrap.tf.K
let field_4912: {
    // 831 obf: bootstrap._mko
    method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 831 obf: bootstrap._mgr
    method_840: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 831 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 831 obf: bootstrap._mkr
    bindOnscreenFramebuffer: (arg0: { method_417: () => void; method_418: () => void; method_451: () => unknown } | null) => void;

    // 831 obf: bootstrap._mji
    method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: bootstrap._mjz
    method_478: () => void;

    // 831 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 831 obf: bootstrap._mjx
    method_479: () => void;

    // 831 obf: bootstrap._mks
    method_484: () => void;

    // 831 obf: bootstrap._mjh
    setBlendState: (arg0: boolean) => void;
    // 831 obf: bootstrap._mid
    field_1348: number;
};
// 831 obf: bootstrap.tf.H
let field_4913: unknown;
// 831 obf: bootstrap.tf.o
const field_4914 = 0;
// 831 obf: bootstrap.tf.F
let field_4915 = 2;
// 831 obf: bootstrap.tf.m
let field_4916: number[] | Float32Array<ArrayBufferLike> | null = null;
// 831 obf: bootstrap.tf.O
let field_4917: WebGLBuffer | null | undefined = undefined;
// 831 obf: bootstrap.tf.J
let field_4918: WebGLBuffer | null | undefined = undefined;
// 831 obf: bootstrap.tf.e
let field_4919: unknown = undefined;
// 831 obf: bootstrap.tf.b
let field_4920 = false;
// 831 obf: bootstrap.tf.v
let field_4921: Framebuffer | null = null;
// 831 obf: bootstrap.tf.x
let field_4922: Framebuffer | null = null;
// 831 obf: bootstrap.tf.B
let field_4923 = false;
// 831 obf: bootstrap.tf.Q
let field_4924: Framebuffer | null = null;
// 831 obf: bootstrap.tf.q
let field_4925 = -1;
let field_4926 = -1;

// 831 obf: bootstrap.tf.j
let field_4927 = null;
// 831 obf: bootstrap.tf.k
let field_4928 = null;
// 831 obf: bootstrap.tf.t
let field_4929 = false;
// 831 obf: bootstrap.tf.d
let field_4930 = false;
// 831 obf: bootstrap.tf.i
let field_4931 = 0;

// 831 obf: bootstrap.tf.h
let field_4932 = 0;

// 831 obf: bootstrap.tf.r
let field_4933 = 1;

// 831 obf: bootstrap.tf.S
method_4391 = (): void => {
    method_4392();
    field_4920 = false;
    field_4923 = false;
    field_4925 = field_4926 = -1;
    field_4927 = null;
    field_4928 = null;
};

// 831 obf: bootstrap.tf.s
method_4392 = (): void => {
    if (field_4921 !== null) {
        field_4921.method_418();
        field_4921 = null;
    }
    if (field_4922 !== null) {
        field_4922.method_418();
        field_4922 = null;
    }
    if (field_4924 !== null) {
        field_4924.method_418();
        field_4924 = null;
    }
    if (field_4919 !== undefined) {
        (
            field_4912.method_840() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_4919);
        field_4919 = undefined;
    }
    if (field_4917 !== undefined) {
        field_4912.gl.deleteBuffer(field_4917);
        field_4917 = undefined;
    }
    if (field_4918 !== undefined) {
        field_4912.gl.deleteBuffer(field_4918);
        field_4918 = undefined;
    }
};

// 831 obf: bootstrap.tf.g
const method_4402 = (
    arg0: {
        // 831 obf: bootstrap._eyh
        method_442: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.method_394(ShaderType.field_984.id, undefined);
    ShaderManager.method_431(var1, true);
    const var2 = field_4912.bindTexture(TextureUnits.field_1039, arg0.method_442(), field_4912.gl.TEXTURE_2D);
    field_4912.gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
    field_4912.gl.uniform2f(var1.method_410(ShaderElement.field_758.id)!, arg2, arg3);
    method_4393(var1, arg1, field_4916);
    field_4912.method_484();
};

// 831 obf: bootstrap.tf.n
method_4393 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_4912.bindOnscreenFramebuffer(arg1 as { method_417: () => void; method_418: () => void; method_451: () => unknown } | null);
    field_4912.method_452(0, 0, field_4925, field_4926);
    field_4912.gl.clear(field_4912.gl.COLOR_BUFFER_BIT);
    field_4912.setBlendState(false);
    (
        field_4912.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_4916) => void) &
            typeof field_4912.gl.uniformMatrix4fv
    )(arg0.method_410(ShaderElement.field_708.id)!, false, field_4916);
    const var1 = field_4912.method_840();
    if (field_4919 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4919);
    } else {
        if (var1 !== undefined) {
            field_4919 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4919);
            field_4912.gl.enableVertexAttribArray(arg0.method_412(ShaderElement.field_827.id));
            field_4912.gl.enableVertexAttribArray(arg0.method_412(ShaderElement.field_834.id));
        }
        field_4912.gl.bindBuffer(field_4912.gl.ARRAY_BUFFER, field_4917!);
        field_4912.gl.bindBuffer(field_4912.gl.ELEMENT_ARRAY_BUFFER, field_4918!);
        field_4912.gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 2, field_4912.gl.FLOAT, false, 16, 0);
        field_4912.gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 2, field_4912.gl.FLOAT, false, 16, 8);
    }
    field_4912.gl.drawElements(field_4912.field_1348, 6, field_4912.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 831 obf: bootstrap.tf.C
// 831 obf: bootstrap.tf
export class ReflectionManager {
    private constructor() {}

    // 831 obf: bootstrap.tf._hzy
    static method_900(): number {
        return field_4925;
    }

    // 831 obf: bootstrap.tf._iaa
    static method_901(): number {
        return field_4926;
    }

    // 831 obf: bootstrap.tf._iac
    static method_902(arg0: number): void {
        field_4931 = arg0;
    }

    // 831 obf: bootstrap.tf._iae
    static method_903(): number {
        return field_4931;
    }

    // 831 obf: bootstrap.tf._iag
    static method_904(arg0: number): void {
        field_4932 = arg0;
    }

    // 831 obf: bootstrap.tf._iai
    static method_905(): number {
        return field_4932;
    }

    // 831 obf: bootstrap.tf._iak
    static method_906(arg0: number): void {
        field_4933 = arg0;
    }

    // 831 obf: bootstrap.tf._ial
    static method_907(): number {
        return field_4933;
    }

    // 831 obf: bootstrap.tf._iam
    static method_908(arg0: unknown): void {
        field_4915 = parseInt(arg0 as string);
        method_4391();
    }

    // 831 obf: bootstrap.tf._iao
    static method_909(): number {
        return field_4915;
    }

    // 831 obf: bootstrap.tf._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_840: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: { method_417: () => void; method_418: () => void; method_451: () => unknown } | null) => void;
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_478: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_479: () => void;
            method_484: () => void;
            setBlendState: (arg0: boolean) => void;
            field_1348: number;
        };
    }): void {
        field_4912 = arg0.field_936;
    }

    // 831 obf: bootstrap.tf._iap
    static method_910(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_4915);
        const var2 = Math.floor(arg1 / field_4915);
        if (field_4925 !== var1 || field_4926 !== var2) {
            method_4392();
            field_4925 = var1;
            field_4926 = var2;
            field_4921 = field_4912.method_450(field_4925, field_4926, true, false, false);
            field_4921.method_417();
            field_4922 = field_4912.method_450(field_4925, field_4926, true, false, false);
            field_4922.method_417();
            field_4924 = field_4912.method_450(field_4925, field_4926, true, false, false);
            field_4924.method_417();
            field_4916 = mat4.ortho(0, field_4925, 0, field_4926, 0.1, 5e3, field_4916);
            const var3 = QuadBuffers.method_476(field_4912, 0, 0, field_4925, field_4926);
            field_4917 = var3.field_1092;
            field_4918 = var3.field_1093;
        }
    }

    // 831 obf: bootstrap.tf._iaq
    static readonly method_599: () => void = method_4391;

    // 831 obf: bootstrap.tf._iar
    static method_598(): void {
        field_4920 = true;
    }

    // 831 obf: bootstrap.tf._iat
    // 831 obf: bootstrap.tf.R
    static method_597(): boolean {
        return field_4920;
    }

    // 831 obf: bootstrap.tf._iav
    // 831 obf: bootstrap.tf.P
    static method_911(): void {
        field_4912.bindOnscreenFramebuffer(field_4921);
        field_4912.method_452(0, 0, field_4925, field_4926);
        field_4912.gl.clear(field_4912.gl.COLOR_BUFFER_BIT | field_4912.gl.DEPTH_BUFFER_BIT);
        field_4912.gl.cullFace(field_4912.gl.FRONT);
        field_4929 = true;
    }

    // 831 obf: bootstrap.tf._iaw
    // 831 obf: bootstrap.tf.N
    static method_912(): void {
        field_4912.bindOnscreenFramebuffer(field_4924);
        field_4912.method_452(0, 0, field_4925, field_4926);
        field_4912.gl.clear(field_4912.gl.COLOR_BUFFER_BIT | field_4912.gl.DEPTH_BUFFER_BIT);
        field_4912.gl.cullFace(field_4912.gl.BACK);
        field_4930 = true;
    }

    // 831 obf: bootstrap.tf._iax
    // 831 obf: bootstrap.tf.L
    static method_913(arg0: {
        // 831 obf: bootstrap._elg
        method_451: () => { method_442: () => unknown };
    }): void {
        field_4912.method_478();
        const var1 = ShaderManager.method_394(ShaderType.field_984.id, undefined);
        ShaderManager.method_431(var1, true);
        const var2 = field_4912.bindTexture(TextureUnits.field_1039, arg0.method_451().method_442(), field_4912.gl.TEXTURE_2D);
        field_4912.gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
        field_4912.gl.uniform2f(var1.method_410(ShaderElement.field_758.id)!, 0, 0);
        method_4393(var1, field_4924, field_4916);
        field_4912.method_479();
        field_4912.method_484();
    }

    // 831 obf: bootstrap.tf._iay
    // 831 obf: bootstrap.tf.I
    static method_914(): boolean {
        return field_4929;
    }

    // 831 obf: bootstrap.tf._iaz
    // 831 obf: bootstrap.tf.G
    static method_915(): boolean {
        return field_4930;
    }

    // 831 obf: bootstrap.tf._iba
    // 831 obf: bootstrap.tf.E
    static method_916(arg0: {
        // 831 obf: bootstrap._upo
        method_410: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4912.bindTexture(TextureUnits.field_1037, field_4921!.method_451()!.method_442(), field_4912.gl.TEXTURE_2D);
        field_4912.gl.uniform1i(arg0.method_410(ShaderElement.field_772.id), var1);
    }

    // 831 obf: bootstrap.tf._ibc
    // 831 obf: bootstrap.tf.D
    static method_917(arg0: {
        // 831 obf: bootstrap._upo
        method_410: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4912.bindTexture(TextureUnits.field_1036, field_4924!.method_451()!.method_442(), field_4912.gl.TEXTURE_2D);
        field_4912.gl.uniform1i(arg0.method_410(ShaderElement.field_774.id), var1);
    }

    // 831 obf: bootstrap.tf._ibe
    // 831 obf: bootstrap.tf.A
    static method_918(arg0: number, arg1: number): void {
        if (!field_4929) {
            throw new Error('246 ');
        }
        field_4912.bindOnscreenFramebuffer(null);
        field_4912.gl.cullFace(field_4912.gl.BACK);
        field_4929 = false;
        field_4912.method_478();
        method_4402(
            field_4921!.method_451() as {
                // 831 obf: bootstrap._eyh
                method_442: () => unknown;
            },
            field_4922,
            field_4933 / arg0,
            0
        );
        method_4402(
            field_4922!.method_451() as {
                // 831 obf: bootstrap._eyh
                method_442: () => unknown;
            },
            field_4921,
            0,
            field_4933 / arg1
        );
        field_4912.method_479();
    }

    // 831 obf: bootstrap.tf._ibf
    // 831 obf: bootstrap.tf.z
    static method_919(): void {
        if (!field_4930) {
            throw new Error('247 ');
        }
        field_4912.bindOnscreenFramebuffer(null);
        field_4912.gl.cullFace(field_4912.gl.BACK);
        field_4930 = false;
    }

    // 831 obf: bootstrap.tf._ibh
    // 831 obf: bootstrap.tf.y
    static method_920(): Texture2D | null | undefined {
        if (field_4921 !== null) {
            return field_4921.method_451();
        }
        return null;
    }

    // 831 obf: bootstrap.tf._ibj
    // 831 obf: bootstrap.tf.u
    static method_921(): Texture2D | null | undefined {
        if (field_4924 !== null) {
            return field_4924.method_451();
        }
        return null;
    }
}
