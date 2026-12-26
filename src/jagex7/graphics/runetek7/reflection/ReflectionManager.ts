import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 855 obf: bootstrap.ccz.j
let method_4386: () => void;
// 855 obf: bootstrap.ccz.C
let method_4387: () => void;
// 855 obf: bootstrap.ccz.u
let method_4388: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 855 obf: bootstrap.ccz.L
let field_4827: {
    // 855 obf: bootstrap._mjo
    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 855 obf: bootstrap._mfu
    method_788: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 855 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 855 obf: bootstrap._mjs
    bindOnscreenFramebuffer: (arg0: { method_90: () => void; method_91: () => void; method_428: () => unknown } | null) => void;

    // 855 obf: bootstrap._mie
    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap._mix
    method_429: () => void;

    // 855 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 855 obf: bootstrap._miv
    method_430: () => void;

    // 855 obf: bootstrap._mju
    method_431: () => void;

    // 855 obf: bootstrap._mid
    setBlendState: (arg0: boolean) => void;
    // 855 obf: bootstrap._mhf
    field_887: number;
};
// 855 obf: bootstrap.ccz.J
let field_4828: unknown;
// 855 obf: bootstrap.ccz.x
const field_4829 = 0;
// 855 obf: bootstrap.ccz.I
let field_4830 = 2;
// 855 obf: bootstrap.ccz.t
let field_4831: number[] | Float32Array<ArrayBufferLike> | null = null;
// 855 obf: bootstrap.ccz.A
let field_4832: WebGLBuffer | null | undefined = undefined;
// 855 obf: bootstrap.ccz.z
let field_4833: WebGLBuffer | null | undefined = undefined;
// 855 obf: bootstrap.ccz.v
let field_4834: unknown = undefined;
// 855 obf: bootstrap.ccz.e
let field_4835 = false;
// 855 obf: bootstrap.ccz.E
let field_4836: Framebuffer | null = null;
// 855 obf: bootstrap.ccz.F
let field_4837: Framebuffer | null = null;
// 855 obf: bootstrap.ccz.G
let field_4838 = false;
// 855 obf: bootstrap.ccz.O
let field_4839: Framebuffer | null = null;
// 855 obf: bootstrap.ccz.y
let field_4840 = -1;
let field_4841 = -1;

// 855 obf: bootstrap.ccz.r
let field_4842 = null;
// 855 obf: bootstrap.ccz.s
let field_4843 = null;
// 855 obf: bootstrap.ccz.D
let field_4844 = false;
// 855 obf: bootstrap.ccz.m
let field_4845 = false;
// 855 obf: bootstrap.ccz.q
let field_4846 = 0;

// 855 obf: bootstrap.ccz.o
let field_4847 = 0;

// 855 obf: bootstrap.ccz.B
let field_4848 = 1;

// 855 obf: bootstrap.ccz.j
method_4386 = (): void => {
    method_4387();
    field_4835 = false;
    field_4838 = false;
    field_4840 = field_4841 = -1;
    field_4842 = null;
    field_4843 = null;
};

// 855 obf: bootstrap.ccz.C
method_4387 = (): void => {
    if (field_4836 !== null) {
        field_4836.method_91();
        field_4836 = null;
    }
    if (field_4837 !== null) {
        field_4837.method_91();
        field_4837 = null;
    }
    if (field_4839 !== null) {
        field_4839.method_91();
        field_4839 = null;
    }
    if (field_4834 !== undefined) {
        (
            field_4827.method_788() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_4834);
        field_4834 = undefined;
    }
    if (field_4832 !== undefined) {
        field_4827.gl.deleteBuffer(field_4832);
        field_4832 = undefined;
    }
    if (field_4833 !== undefined) {
        field_4827.gl.deleteBuffer(field_4833);
        field_4833 = undefined;
    }
};

// 855 obf: bootstrap.ccz.n
const method_4397 = (
    arg0: {
        // 855 obf: bootstrap._eub
        method_101: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.method_391(ShaderType.field_706.id, undefined);
    ShaderManager.method_425(var1, true);
    const var2 = field_4827.bindTexture(TextureUnits.field_104, arg0.method_101(), field_4827.gl.TEXTURE_2D);
    field_4827.gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
    field_4827.gl.uniform2f(var1.method_407(ShaderElement.field_221.id)!, arg2, arg3);
    method_4388(var1, arg1, field_4831);
    field_4827.method_431();
};

// 855 obf: bootstrap.ccz.u
method_4388 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_4827.bindOnscreenFramebuffer(arg1 as { method_90: () => void; method_91: () => void; method_428: () => unknown } | null);
    field_4827.method_203(0, 0, field_4840, field_4841);
    field_4827.gl.clear(field_4827.gl.COLOR_BUFFER_BIT);
    field_4827.setBlendState(false);
    (
        field_4827.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_4831) => void) &
            typeof field_4827.gl.uniformMatrix4fv
    )(arg0.method_407(ShaderElement.field_171.id)!, false, field_4831);
    const var1 = field_4827.method_788();
    if (field_4834 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4834);
    } else {
        if (var1 !== undefined) {
            field_4834 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4834);
            field_4827.gl.enableVertexAttribArray(arg0.method_409(ShaderElement.field_290.id));
            field_4827.gl.enableVertexAttribArray(arg0.method_409(ShaderElement.field_297.id));
        }
        field_4827.gl.bindBuffer(field_4827.gl.ARRAY_BUFFER, field_4832!);
        field_4827.gl.bindBuffer(field_4827.gl.ELEMENT_ARRAY_BUFFER, field_4833!);
        field_4827.gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_290.id), 2, field_4827.gl.FLOAT, false, 16, 0);
        field_4827.gl.vertexAttribPointer(arg0.method_409(ShaderElement.field_297.id), 2, field_4827.gl.FLOAT, false, 16, 8);
    }
    field_4827.gl.drawElements(field_4827.field_887, 6, field_4827.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 855 obf: bootstrap.ccz.H
// 855 obf: bootstrap.ccz
export class ReflectionManager {
    private constructor() {}

    // 855 obf: bootstrap.ccz._hyl
    static method_896(): number {
        return field_4840;
    }

    // 855 obf: bootstrap.ccz._hyn
    static method_897(): number {
        return field_4841;
    }

    // 855 obf: bootstrap.ccz._hyo
    static method_898(arg0: number): void {
        field_4846 = arg0;
    }

    // 855 obf: bootstrap.ccz._hyp
    static method_899(): number {
        return field_4846;
    }

    // 855 obf: bootstrap.ccz._hyr
    static method_900(arg0: number): void {
        field_4847 = arg0;
    }

    // 855 obf: bootstrap.ccz._hys
    static method_901(): number {
        return field_4847;
    }

    // 855 obf: bootstrap.ccz._hyu
    static method_902(arg0: number): void {
        field_4848 = arg0;
    }

    // 855 obf: bootstrap.ccz._hyw
    static method_903(): number {
        return field_4848;
    }

    // 855 obf: bootstrap.ccz._hyx
    static method_904(arg0: unknown): void {
        field_4830 = parseInt(arg0 as string);
        method_4386();
    }

    // 855 obf: bootstrap.ccz._hyy
    static method_905(): number {
        return field_4830;
    }

    // 855 obf: bootstrap.ccz._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_788: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: { method_90: () => void; method_91: () => void; method_428: () => unknown } | null) => void;
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_429: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_430: () => void;
            method_431: () => void;
            setBlendState: (arg0: boolean) => void;
            field_887: number;
        };
    }): void {
        field_4827 = arg0.field_129;
    }

    // 855 obf: bootstrap.ccz._hza
    static method_906(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_4830);
        const var2 = Math.floor(arg1 / field_4830);
        if (field_4840 !== var1 || field_4841 !== var2) {
            method_4387();
            field_4840 = var1;
            field_4841 = var2;
            field_4836 = field_4827.method_180(field_4840, field_4841, true, false, false);
            field_4836.method_90();
            field_4837 = field_4827.method_180(field_4840, field_4841, true, false, false);
            field_4837.method_90();
            field_4839 = field_4827.method_180(field_4840, field_4841, true, false, false);
            field_4839.method_90();
            field_4831 = mat4.ortho(0, field_4840, 0, field_4841, 0.1, 5e3, field_4831);
            const var3 = QuadBuffers.method_382(field_4827, 0, 0, field_4840, field_4841);
            field_4832 = var3.field_664;
            field_4833 = var3.field_665;
        }
    }

    // 855 obf: bootstrap.ccz._hzb
    static readonly method_615: () => void = method_4386;

    // 855 obf: bootstrap.ccz._hzc
    static method_614(): void {
        field_4835 = true;
    }

    // 855 obf: bootstrap.ccz._hze
    // 855 obf: bootstrap.ccz.h
    static method_613(): boolean {
        return field_4835;
    }

    // 855 obf: bootstrap.ccz._hzg
    // 855 obf: bootstrap.ccz.g
    static method_907(): void {
        field_4827.bindOnscreenFramebuffer(field_4836);
        field_4827.method_203(0, 0, field_4840, field_4841);
        field_4827.gl.clear(field_4827.gl.COLOR_BUFFER_BIT | field_4827.gl.DEPTH_BUFFER_BIT);
        field_4827.gl.cullFace(field_4827.gl.FRONT);
        field_4844 = true;
    }

    // 855 obf: bootstrap.ccz._hzh
    // 855 obf: bootstrap.ccz.d
    static method_908(): void {
        field_4827.bindOnscreenFramebuffer(field_4839);
        field_4827.method_203(0, 0, field_4840, field_4841);
        field_4827.gl.clear(field_4827.gl.COLOR_BUFFER_BIT | field_4827.gl.DEPTH_BUFFER_BIT);
        field_4827.gl.cullFace(field_4827.gl.BACK);
        field_4845 = true;
    }

    // 855 obf: bootstrap.ccz._hzi
    // 855 obf: bootstrap.ccz.c
    static method_909(arg0: {
        // 855 obf: bootstrap._eht
        method_428: () => { method_101: () => unknown };
    }): void {
        field_4827.method_429();
        const var1 = ShaderManager.method_391(ShaderType.field_706.id, undefined);
        ShaderManager.method_425(var1, true);
        const var2 = field_4827.bindTexture(TextureUnits.field_104, arg0.method_428().method_101(), field_4827.gl.TEXTURE_2D);
        field_4827.gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
        field_4827.gl.uniform2f(var1.method_407(ShaderElement.field_221.id)!, 0, 0);
        method_4388(var1, field_4839, field_4831);
        field_4827.method_430();
        field_4827.method_431();
    }

    // 855 obf: bootstrap.ccz._hzj
    // 855 obf: bootstrap.ccz.b
    static method_910(): boolean {
        return field_4844;
    }

    // 855 obf: bootstrap.ccz._hzl
    // 855 obf: bootstrap.ccz.a
    static method_911(): boolean {
        return field_4845;
    }

    // 855 obf: bootstrap.ccz._hzm
    // 855 obf: bootstrap.ccz.S
    static method_912(arg0: {
        // 855 obf: bootstrap._usk
        method_407: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4827.bindTexture(TextureUnits.field_100, field_4836!.method_428()!.method_101(), field_4827.gl.TEXTURE_2D);
        field_4827.gl.uniform1i(arg0.method_407(ShaderElement.field_235.id), var1);
    }

    // 855 obf: bootstrap.ccz._hzn
    // 855 obf: bootstrap.ccz.R
    static method_913(arg0: {
        // 855 obf: bootstrap._usk
        method_407: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4827.bindTexture(TextureUnits.field_99, field_4839!.method_428()!.method_101(), field_4827.gl.TEXTURE_2D);
        field_4827.gl.uniform1i(arg0.method_407(ShaderElement.field_237.id), var1);
    }

    // 855 obf: bootstrap.ccz._hzp
    // 855 obf: bootstrap.ccz.Q
    static method_914(arg0: number, arg1: number): void {
        if (!field_4844) {
            throw new Error('1037 ');
        }
        field_4827.bindOnscreenFramebuffer(null);
        field_4827.gl.cullFace(field_4827.gl.BACK);
        field_4844 = false;
        field_4827.method_429();
        method_4397(
            field_4836!.method_428() as {
                // 855 obf: bootstrap._eub
                method_101: () => unknown;
            },
            field_4837,
            field_4848 / arg0,
            0
        );
        method_4397(
            field_4837!.method_428() as {
                // 855 obf: bootstrap._eub
                method_101: () => unknown;
            },
            field_4836,
            0,
            field_4848 / arg1
        );
        field_4827.method_430();
    }

    // 855 obf: bootstrap.ccz._hzq
    // 855 obf: bootstrap.ccz.P
    static method_915(): void {
        if (!field_4845) {
            throw new Error('1038 ');
        }
        field_4827.bindOnscreenFramebuffer(null);
        field_4827.gl.cullFace(field_4827.gl.BACK);
        field_4845 = false;
    }

    // 855 obf: bootstrap.ccz._hzs
    // 855 obf: bootstrap.ccz.M
    static method_916(): Texture2D | null | undefined {
        if (field_4836 !== null) {
            return field_4836.method_428();
        }
        return null;
    }

    // 855 obf: bootstrap.ccz._hzu
    // 855 obf: bootstrap.ccz.K
    static method_917(): Texture2D | null | undefined {
        if (field_4839 !== null) {
            return field_4839.method_428();
        }
        return null;
    }
}
