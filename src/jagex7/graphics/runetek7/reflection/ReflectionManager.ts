import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 858 obf: bootstrap.bzb.s
let method_3010: () => void;
// 858 obf: bootstrap.bzb.D
let method_3011: () => void;
// 858 obf: bootstrap.bzb.z
let method_3012: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 858 obf: bootstrap.bzb.L
let field_2824: {
    // 858 obf: bootstrap._mjd
    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 858 obf: bootstrap._mfk
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 858 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 858 obf: bootstrap._mjh
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 858 obf: bootstrap._mhu
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap._mil
    enableDepth: () => void;

    // 858 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 858 obf: bootstrap._mij
    disableDepth: () => void;

    // 858 obf: bootstrap._mji
    method_194: () => void;

    // 858 obf: bootstrap._mht
    setBlendState: (arg0: boolean) => void;
    // 858 obf: bootstrap._mgt
    polygonMode: number;
};
// 858 obf: bootstrap.bzb.K
let field_2825: unknown;
// 858 obf: bootstrap.bzb.A
const field_2826 = 0;
// 858 obf: bootstrap.bzb.J
let field_2827 = 2;
// 858 obf: bootstrap.bzb.y
let field_2828: number[] | Float32Array<ArrayBufferLike> | null = null;
// 858 obf: bootstrap.bzb.R
let field_2829: WebGLBuffer | null | undefined = undefined;
// 858 obf: bootstrap.bzb.Q
let field_2830: WebGLBuffer | null | undefined = undefined;
// 858 obf: bootstrap.bzb.r
let field_2831: unknown = undefined;
// 858 obf: bootstrap.bzb.d
let field_2832 = false;
// 858 obf: bootstrap.bzb.F
let field_2833: Framebuffer | null = null;
// 858 obf: bootstrap.bzb.G
let field_2834: Framebuffer | null = null;
// 858 obf: bootstrap.bzb.H
let field_2835 = false;
// 858 obf: bootstrap.bzb.N
let field_2836: Framebuffer | null = null;
// 858 obf: bootstrap.bzb.B
let field_2837 = -1;
let field_2838 = -1;

// 858 obf: bootstrap.bzb.v
let field_2839 = null;
// 858 obf: bootstrap.bzb.x
let field_2840 = null;
// 858 obf: bootstrap.bzb.E
let field_2841 = false;
// 858 obf: bootstrap.bzb.m
let field_2842 = false;
// 858 obf: bootstrap.bzb.u
let field_2843 = 0;

// 858 obf: bootstrap.bzb.q
let field_2844 = 0;

// 858 obf: bootstrap.bzb.C
let field_2845 = 1;

// 858 obf: bootstrap.bzb.s
method_3010 = (): void => {
    method_3011();
    field_2832 = false;
    field_2835 = false;
    field_2837 = field_2838 = -1;
    field_2839 = null;
    field_2840 = null;
};

// 858 obf: bootstrap.bzb.D
method_3011 = (): void => {
    if (field_2833 !== null) {
        field_2833.decRefCount();
        field_2833 = null;
    }
    if (field_2834 !== null) {
        field_2834.decRefCount();
        field_2834 = null;
    }
    if (field_2836 !== null) {
        field_2836.decRefCount();
        field_2836 = null;
    }
    if (field_2831 !== undefined) {
        (
            field_2824.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_2831);
        field_2831 = undefined;
    }
    if (field_2829 !== undefined) {
        field_2824.gl.deleteBuffer(field_2829);
        field_2829 = undefined;
    }
    if (field_2830 !== undefined) {
        field_2824.gl.deleteBuffer(field_2830);
        field_2830 = undefined;
    }
};

// 858 obf: bootstrap.bzb.o
const method_3021 = (
    arg0: {
        // 858 obf: bootstrap._euj
        getTextureId: () => unknown;
    },
    arg1: Framebuffer | null,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_299.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_2824.bindTexture(TextureUnits.field_325, arg0.getTextureId(), field_2824.gl.TEXTURE_2D);
    field_2824.gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
    field_2824.gl.uniform2f(var1.method_175(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_3012(var1, arg1, field_2828);
    field_2824.method_194();
};

// 858 obf: bootstrap.bzb.z
method_3012 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_2824.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_2824.setViewport(0, 0, field_2837, field_2838);
    field_2824.gl.clear(field_2824.gl.COLOR_BUFFER_BIT);
    field_2824.setBlendState(false);
    (
        field_2824.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_2828) => void) &
            typeof field_2824.gl.uniformMatrix4fv
    )(arg0.method_175(ShaderElement.uProjectionMatrix.id)!, false, field_2828);
    const var1 = field_2824.getOESVaoExt();
    if (field_2831 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_2831);
    } else {
        if (var1 !== undefined) {
            field_2831 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_2831);
            field_2824.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_2824.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_2824.gl.bindBuffer(field_2824.gl.ARRAY_BUFFER, field_2829!);
        field_2824.gl.bindBuffer(field_2824.gl.ELEMENT_ARRAY_BUFFER, field_2830!);
        field_2824.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_2824.gl.FLOAT,
            false,
            16,
            0
        );
        field_2824.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_2824.gl.FLOAT, false, 16, 8);
    }
    field_2824.gl.drawElements(field_2824.polygonMode, 6, field_2824.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 858 obf: bootstrap.bzb.I
// 858 obf: bootstrap.bzb
export class ReflectionManager {
    private constructor() {}

    // 858 obf: bootstrap.bzb._hyf
    static method_259(): number {
        return field_2837;
    }

    // 858 obf: bootstrap.bzb._hyh
    static method_260(): number {
        return field_2838;
    }

    // 858 obf: bootstrap.bzb._hyj
    static method_261(arg0: number): void {
        field_2843 = arg0;
    }

    // 858 obf: bootstrap.bzb._hyk
    static method_262(): number {
        return field_2843;
    }

    // 858 obf: bootstrap.bzb._hyl
    static method_263(arg0: number): void {
        field_2844 = arg0;
    }

    // 858 obf: bootstrap.bzb._hyn
    static method_264(): number {
        return field_2844;
    }

    // 858 obf: bootstrap.bzb._hyo
    static method_265(arg0: number): void {
        field_2845 = arg0;
    }

    // 858 obf: bootstrap.bzb._hyp
    static method_266(): number {
        return field_2845;
    }

    // 858 obf: bootstrap.bzb._hyr
    static method_267(arg0: unknown): void {
        field_2827 = parseInt(arg0 as string);
        method_3010();
    }

    // 858 obf: bootstrap.bzb._hys
    static method_268(): number {
        return field_2827;
    }

    // 858 obf: bootstrap.bzb._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            getOESVaoExt: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (
                arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            enableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            disableDepth: () => void;
            method_194: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_2824 = arg0.field_33;
    }

    // 858 obf: bootstrap.bzb._hyu
    static method_269(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_2827);
        const var2 = Math.floor(arg1 / field_2827);
        if (field_2837 !== var1 || field_2838 !== var2) {
            method_3011();
            field_2837 = var1;
            field_2838 = var2;
            field_2833 = field_2824.method_193(field_2837, field_2838, true, false, false);
            field_2833.incRefCount();
            field_2834 = field_2824.method_193(field_2837, field_2838, true, false, false);
            field_2834.incRefCount();
            field_2836 = field_2824.method_193(field_2837, field_2838, true, false, false);
            field_2836.incRefCount();
            field_2828 = mat4.ortho(0, field_2837, 0, field_2838, 0.1, 5e3, field_2828);
            const var3 = QuadBuffers.method_138(field_2824, 0, 0, field_2837, field_2838);
            field_2829 = var3.field_261;
            field_2830 = var3.field_262;
        }
    }

    // 858 obf: bootstrap.bzb._hyv
    static readonly method_270: () => void = method_3010;

    // 858 obf: bootstrap.bzb._hyx
    static method_271(): void {
        field_2832 = true;
    }

    // 858 obf: bootstrap.bzb._hyz
    // 858 obf: bootstrap.bzb.n
    static method_272(): boolean {
        return field_2832;
    }

    // 858 obf: bootstrap.bzb._hza
    // 858 obf: bootstrap.bzb.k
    static method_273(): void {
        field_2824.bindOnscreenFramebuffer(field_2833);
        field_2824.setViewport(0, 0, field_2837, field_2838);
        field_2824.gl.clear(field_2824.gl.COLOR_BUFFER_BIT | field_2824.gl.DEPTH_BUFFER_BIT);
        field_2824.gl.cullFace(field_2824.gl.FRONT);
        field_2841 = true;
    }

    // 858 obf: bootstrap.bzb._hzc
    // 858 obf: bootstrap.bzb.i
    static method_274(): void {
        field_2824.bindOnscreenFramebuffer(field_2836);
        field_2824.setViewport(0, 0, field_2837, field_2838);
        field_2824.gl.clear(field_2824.gl.COLOR_BUFFER_BIT | field_2824.gl.DEPTH_BUFFER_BIT);
        field_2824.gl.cullFace(field_2824.gl.BACK);
        field_2842 = true;
    }

    // 858 obf: bootstrap.bzb._hzd
    // 858 obf: bootstrap.bzb.h
    static method_275(arg0: {
        // 858 obf: bootstrap._eii
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_2824.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_299.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_2824.bindTexture(TextureUnits.field_325, arg0.getColorTexture().getTextureId(), field_2824.gl.TEXTURE_2D);
        field_2824.gl.uniform1i(var1.method_175(ShaderElement.uColorTexture.id)!, var2);
        field_2824.gl.uniform2f(var1.method_175(ShaderElement.uTextureStep.id)!, 0, 0);
        method_3012(var1, field_2836, field_2828);
        field_2824.disableDepth();
        field_2824.method_194();
    }

    // 858 obf: bootstrap.bzb._hze
    // 858 obf: bootstrap.bzb.g
    static method_276(): boolean {
        return field_2841;
    }

    // 858 obf: bootstrap.bzb._hzg
    // 858 obf: bootstrap.bzb.e
    static method_277(): boolean {
        return field_2842;
    }

    // 858 obf: bootstrap.bzb._hzh
    // 858 obf: bootstrap.bzb.c
    static method_278(arg0: {
        // 858 obf: bootstrap._uqw
        method_175: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_2824.bindTexture(
            TextureUnits.field_322,
            field_2833!.getColorTexture()!.getTextureId(),
            field_2824.gl.TEXTURE_2D
        );
        field_2824.gl.uniform1i(arg0.method_175(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 858 obf: bootstrap.bzb._hzj
    // 858 obf: bootstrap.bzb.b
    static method_279(arg0: {
        // 858 obf: bootstrap._uqw
        method_175: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_2824.bindTexture(
            TextureUnits.field_321,
            field_2836!.getColorTexture()!.getTextureId(),
            field_2824.gl.TEXTURE_2D
        );
        field_2824.gl.uniform1i(arg0.method_175(ShaderElement.uReflectionMap.id), var1);
    }

    // 858 obf: bootstrap.bzb._hzl
    // 858 obf: bootstrap.bzb.a
    static method_280(arg0: number, arg1: number): void {
        if (!field_2841) {
            throw new Error('1110 ');
        }
        field_2824.bindOnscreenFramebuffer(null);
        field_2824.gl.cullFace(field_2824.gl.BACK);
        field_2841 = false;
        field_2824.enableDepth();
        method_3021(
            field_2833!.getColorTexture() as {
                // 858 obf: bootstrap._euj
                getTextureId: () => unknown;
            },
            field_2834,
            field_2845 / arg0,
            0
        );
        method_3021(
            field_2834!.getColorTexture() as {
                // 858 obf: bootstrap._euj
                getTextureId: () => unknown;
            },
            field_2833,
            0,
            field_2845 / arg1
        );
        field_2824.disableDepth();
    }

    // 858 obf: bootstrap.bzb._hzm
    // 858 obf: bootstrap.bzb.S
    static method_281(): void {
        if (!field_2842) {
            throw new Error('1111 ');
        }
        field_2824.bindOnscreenFramebuffer(null);
        field_2824.gl.cullFace(field_2824.gl.BACK);
        field_2842 = false;
    }

    // 858 obf: bootstrap.bzb._hzo
    // 858 obf: bootstrap.bzb.P
    static method_282(): Texture2D | null | undefined {
        if (field_2833 !== null) {
            return field_2833.getColorTexture();
        }
        return null;
    }

    // 858 obf: bootstrap.bzb._hzp
    // 858 obf: bootstrap.bzb.O
    static method_283(): Texture2D | null | undefined {
        if (field_2836 !== null) {
            return field_2836.getColorTexture();
        }
        return null;
    }
}
