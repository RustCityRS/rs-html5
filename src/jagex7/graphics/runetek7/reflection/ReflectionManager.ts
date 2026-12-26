import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 854 obf: bootstrap.bpg.r
let method_4201: () => void;
// 854 obf: bootstrap.bpg.F
let method_4202: () => void;
// 854 obf: bootstrap.bpg.z
let method_4203: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 854 obf: bootstrap.bpg.N
let field_4498: {
    // 854 obf: bootstrap._mjh
    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 854 obf: bootstrap._mfm
    method_321: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 854 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 854 obf: bootstrap._mjl
    bindOnscreenFramebuffer: (arg0: { method_129: () => void; method_128: () => void; method_322: () => unknown } | null) => void;

    // 854 obf: bootstrap._mhx
    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: bootstrap._miq
    method_324: () => void;

    // 854 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 854 obf: bootstrap._mip
    method_325: () => void;

    // 854 obf: bootstrap._mjn
    method_326: () => void;

    // 854 obf: bootstrap._mhv
    setBlendState: (arg0: boolean) => void;
    // 854 obf: bootstrap._mgx
    field_443: number;
};
// 854 obf: bootstrap.bpg.M
let field_4499: unknown;
// 854 obf: bootstrap.bpg.A
const field_4500 = 0;
// 854 obf: bootstrap.bpg.L
let field_4501 = 2;
// 854 obf: bootstrap.bpg.y
let field_4502: number[] | Float32Array<ArrayBufferLike> | null = null;
// 854 obf: bootstrap.bpg.D
let field_4503: WebGLBuffer | null | undefined = undefined;
// 854 obf: bootstrap.bpg.C
let field_4504: WebGLBuffer | null | undefined = undefined;
// 854 obf: bootstrap.bpg.v
let field_4505: unknown = undefined;
// 854 obf: bootstrap.bpg.c
let field_4506 = false;
// 854 obf: bootstrap.bpg.H
let field_4507: Framebuffer | null = null;
// 854 obf: bootstrap.bpg.I
let field_4508: Framebuffer | null = null;
// 854 obf: bootstrap.bpg.J
let field_4509 = false;
// 854 obf: bootstrap.bpg.P
let field_4510: Framebuffer | null = null;
// 854 obf: bootstrap.bpg.B
let field_4511 = -1;
let field_4512 = -1;

// 854 obf: bootstrap.bpg.u
let field_4513 = null;
// 854 obf: bootstrap.bpg.x
let field_4514 = null;
// 854 obf: bootstrap.bpg.G
let field_4515 = false;
// 854 obf: bootstrap.bpg.m
let field_4516 = false;
// 854 obf: bootstrap.bpg.t
let field_4517 = 0;

// 854 obf: bootstrap.bpg.q
let field_4518 = 0;

// 854 obf: bootstrap.bpg.E
let field_4519 = 1;

// 854 obf: bootstrap.bpg.r
method_4201 = (): void => {
    method_4202();
    field_4506 = false;
    field_4509 = false;
    field_4511 = field_4512 = -1;
    field_4513 = null;
    field_4514 = null;
};

// 854 obf: bootstrap.bpg.F
method_4202 = (): void => {
    if (field_4507 !== null) {
        field_4507.method_128();
        field_4507 = null;
    }
    if (field_4508 !== null) {
        field_4508.method_128();
        field_4508 = null;
    }
    if (field_4510 !== null) {
        field_4510.method_128();
        field_4510 = null;
    }
    if (field_4505 !== undefined) {
        (
            field_4498.method_321() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_4505);
        field_4505 = undefined;
    }
    if (field_4503 !== undefined) {
        field_4498.gl.deleteBuffer(field_4503);
        field_4503 = undefined;
    }
    if (field_4504 !== undefined) {
        field_4498.gl.deleteBuffer(field_4504);
        field_4504 = undefined;
    }
};

// 854 obf: bootstrap.bpg.o
const method_4212 = (
    arg0: {
        // 854 obf: bootstrap._eve
        method_130: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.method_259(ShaderType.field_383.id, undefined);
    ShaderManager.method_288(var1, true);
    const var2 = field_4498.bindTexture(TextureUnits.field_254, arg0.method_130(), field_4498.gl.TEXTURE_2D);
    field_4498.gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
    field_4498.gl.uniform2f(var1.method_274(ShaderElement.field_151.id)!, arg2, arg3);
    method_4203(var1, arg1, field_4502);
    field_4498.method_326();
};

// 854 obf: bootstrap.bpg.z
method_4203 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_4498.bindOnscreenFramebuffer(arg1 as { method_129: () => void; method_128: () => void; method_322: () => unknown } | null);
    field_4498.method_323(0, 0, field_4511, field_4512);
    field_4498.gl.clear(field_4498.gl.COLOR_BUFFER_BIT);
    field_4498.setBlendState(false);
    (
        field_4498.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_4502) => void) &
            typeof field_4498.gl.uniformMatrix4fv
    )(arg0.method_274(ShaderElement.field_101.id)!, false, field_4502);
    const var1 = field_4498.method_321();
    if (field_4505 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4505);
    } else {
        if (var1 !== undefined) {
            field_4505 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4505);
            field_4498.gl.enableVertexAttribArray(arg0.method_276(ShaderElement.field_220.id));
            field_4498.gl.enableVertexAttribArray(arg0.method_276(ShaderElement.field_227.id));
        }
        field_4498.gl.bindBuffer(field_4498.gl.ARRAY_BUFFER, field_4503!);
        field_4498.gl.bindBuffer(field_4498.gl.ELEMENT_ARRAY_BUFFER, field_4504!);
        field_4498.gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_220.id), 2, field_4498.gl.FLOAT, false, 16, 0);
        field_4498.gl.vertexAttribPointer(arg0.method_276(ShaderElement.field_227.id), 2, field_4498.gl.FLOAT, false, 16, 8);
    }
    field_4498.gl.drawElements(field_4498.field_443, 6, field_4498.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 854 obf: bootstrap.bpg.K
// 854 obf: bootstrap.bpg
export class ReflectionManager {
    private constructor() {}

    // 854 obf: bootstrap.bpg._hyd
    static method_327(): number {
        return field_4511;
    }

    // 854 obf: bootstrap.bpg._hyf
    static method_328(): number {
        return field_4512;
    }

    // 854 obf: bootstrap.bpg._hyh
    static method_329(arg0: number): void {
        field_4517 = arg0;
    }

    // 854 obf: bootstrap.bpg._hyj
    static method_330(): number {
        return field_4517;
    }

    // 854 obf: bootstrap.bpg._hyk
    static method_331(arg0: number): void {
        field_4518 = arg0;
    }

    // 854 obf: bootstrap.bpg._hyl
    static method_332(): number {
        return field_4518;
    }

    // 854 obf: bootstrap.bpg._hyn
    static method_333(arg0: number): void {
        field_4519 = arg0;
    }

    // 854 obf: bootstrap.bpg._hyp
    static method_334(): number {
        return field_4519;
    }

    // 854 obf: bootstrap.bpg._hyq
    static method_335(arg0: unknown): void {
        field_4501 = parseInt(arg0 as string);
        method_4201();
    }

    // 854 obf: bootstrap.bpg._hys
    static method_336(): number {
        return field_4501;
    }

    // 854 obf: bootstrap.bpg._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_321: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: { method_129: () => void; method_128: () => void; method_322: () => unknown } | null) => void;
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_324: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_325: () => void;
            method_326: () => void;
            setBlendState: (arg0: boolean) => void;
            field_443: number;
        };
    }): void {
        field_4498 = arg0.field_261;
    }

    // 854 obf: bootstrap.bpg._hyu
    static method_337(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_4501);
        const var2 = Math.floor(arg1 / field_4501);
        if (field_4511 !== var1 || field_4512 !== var2) {
            method_4202();
            field_4511 = var1;
            field_4512 = var2;
            field_4507 = field_4498.method_320(field_4511, field_4512, true, false, false);
            field_4507.method_129();
            field_4508 = field_4498.method_320(field_4511, field_4512, true, false, false);
            field_4508.method_129();
            field_4510 = field_4498.method_320(field_4511, field_4512, true, false, false);
            field_4510.method_129();
            field_4502 = mat4.ortho(0, field_4511, 0, field_4512, 0.1, 5e3, field_4502);
            const var3 = QuadBuffers.method_319(field_4498, 0, 0, field_4511, field_4512);
            field_4503 = var3.field_441;
            field_4504 = var3.field_442;
        }
    }

    // 854 obf: bootstrap.bpg._hyw
    static readonly method_338: () => void = method_4201;

    // 854 obf: bootstrap.bpg._hyy
    static method_339(): void {
        field_4506 = true;
    }

    // 854 obf: bootstrap.bpg._hyz
    // 854 obf: bootstrap.bpg.n
    static method_340(): boolean {
        return field_4506;
    }

    // 854 obf: bootstrap.bpg._hza
    // 854 obf: bootstrap.bpg.k
    static method_341(): void {
        field_4498.bindOnscreenFramebuffer(field_4507);
        field_4498.method_323(0, 0, field_4511, field_4512);
        field_4498.gl.clear(field_4498.gl.COLOR_BUFFER_BIT | field_4498.gl.DEPTH_BUFFER_BIT);
        field_4498.gl.cullFace(field_4498.gl.FRONT);
        field_4515 = true;
    }

    // 854 obf: bootstrap.bpg._hzb
    // 854 obf: bootstrap.bpg.j
    static method_342(): void {
        field_4498.bindOnscreenFramebuffer(field_4510);
        field_4498.method_323(0, 0, field_4511, field_4512);
        field_4498.gl.clear(field_4498.gl.COLOR_BUFFER_BIT | field_4498.gl.DEPTH_BUFFER_BIT);
        field_4498.gl.cullFace(field_4498.gl.BACK);
        field_4516 = true;
    }

    // 854 obf: bootstrap.bpg._hzc
    // 854 obf: bootstrap.bpg.h
    static method_343(arg0: {
        // 854 obf: bootstrap._eio
        method_322: () => { method_130: () => unknown };
    }): void {
        field_4498.method_324();
        const var1 = ShaderManager.method_259(ShaderType.field_383.id, undefined);
        ShaderManager.method_288(var1, true);
        const var2 = field_4498.bindTexture(TextureUnits.field_254, arg0.method_322().method_130(), field_4498.gl.TEXTURE_2D);
        field_4498.gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
        field_4498.gl.uniform2f(var1.method_274(ShaderElement.field_151.id)!, 0, 0);
        method_4203(var1, field_4510, field_4502);
        field_4498.method_325();
        field_4498.method_326();
    }

    // 854 obf: bootstrap.bpg._hze
    // 854 obf: bootstrap.bpg.g
    static method_344(): boolean {
        return field_4515;
    }

    // 854 obf: bootstrap.bpg._hzf
    // 854 obf: bootstrap.bpg.e
    static method_345(): boolean {
        return field_4516;
    }

    // 854 obf: bootstrap.bpg._hzg
    // 854 obf: bootstrap.bpg.d
    static method_346(arg0: {
        // 854 obf: bootstrap._usj
        method_274: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4498.bindTexture(TextureUnits.field_251, field_4507!.method_322()!.method_130(), field_4498.gl.TEXTURE_2D);
        field_4498.gl.uniform1i(arg0.method_274(ShaderElement.field_165.id), var1);
    }

    // 854 obf: bootstrap.bpg._hzi
    // 854 obf: bootstrap.bpg.b
    static method_347(arg0: {
        // 854 obf: bootstrap._usj
        method_274: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4498.bindTexture(TextureUnits.field_250, field_4510!.method_322()!.method_130(), field_4498.gl.TEXTURE_2D);
        field_4498.gl.uniform1i(arg0.method_274(ShaderElement.field_167.id), var1);
    }

    // 854 obf: bootstrap.bpg._hzk
    // 854 obf: bootstrap.bpg.a
    static method_348(arg0: number, arg1: number): void {
        if (!field_4515) {
            throw new Error('1246 ');
        }
        field_4498.bindOnscreenFramebuffer(null);
        field_4498.gl.cullFace(field_4498.gl.BACK);
        field_4515 = false;
        field_4498.method_324();
        method_4212(
            field_4507!.method_322() as {
                // 854 obf: bootstrap._eve
                method_130: () => unknown;
            },
            field_4508,
            field_4519 / arg0,
            0
        );
        method_4212(
            field_4508!.method_322() as {
                // 854 obf: bootstrap._eve
                method_130: () => unknown;
            },
            field_4507,
            0,
            field_4519 / arg1
        );
        field_4498.method_325();
    }

    // 854 obf: bootstrap.bpg._hzm
    // 854 obf: bootstrap.bpg.S
    static method_349(): void {
        if (!field_4516) {
            throw new Error('1247 ');
        }
        field_4498.bindOnscreenFramebuffer(null);
        field_4498.gl.cullFace(field_4498.gl.BACK);
        field_4516 = false;
    }

    // 854 obf: bootstrap.bpg._hzo
    // 854 obf: bootstrap.bpg.R
    static method_350(): Texture2D | null | undefined {
        if (field_4507 !== null) {
            return field_4507.method_322();
        }
        return null;
    }

    // 854 obf: bootstrap.bpg._hzq
    // 854 obf: bootstrap.bpg.Q
    static method_351(): Texture2D | null | undefined {
        if (field_4510 !== null) {
            return field_4510.method_322();
        }
        return null;
    }
}
