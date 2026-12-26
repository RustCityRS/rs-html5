import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 858 obf: f.egl.P
let method_5081: () => void;
// 858 obf: f.egl.q
let method_5082: () => void;
// 858 obf: f.egl.k
let method_5083: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 858 obf: f.egl.L
let field_6337: {
    // 858 obf: f._dkz
    method_4323: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 858 obf: f._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 858 obf: f.gl
    gl: WebGLRenderingContext;

    // 858 obf: f._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 858 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: f._dkf
    enableDepth: () => void;

    // 858 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 858 obf: f._dkd
    disableDepth: () => void;

    // 858 obf: f._dle
    method_4324: () => void;

    // 858 obf: f._dkc
    setBlendState: (arg0: boolean) => void;
    // 858 obf: f._szw
    polygonMode: number;
};
// 858 obf: f.egl.J
let field_6338: unknown;
// 858 obf: f.egl.n
const field_6339 = 0;
// 858 obf: f.egl.H
let field_6340 = 2;
// 858 obf: f.egl.j
let field_6341: number[] | Float32Array<ArrayBufferLike> | null = null;
// 858 obf: f.egl.m
let field_6342: WebGLBuffer | null | undefined = undefined;
// 858 obf: f.egl.l
let field_6343: WebGLBuffer | null | undefined = undefined;
// 858 obf: f.egl.x
let field_6344: unknown = undefined;
// 858 obf: f.egl.a
let field_6345 = false;
// 858 obf: f.egl.t
let field_6346: {
    // 858 obf: f._qcr
    incRefCount: () => void;

    // 858 obf: f._qcs
    decRefCount: () => void;

    // 858 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 858 obf: f.egl.u
let field_6347: {
    // 858 obf: f._qcr
    incRefCount: () => void;

    // 858 obf: f._qcs
    decRefCount: () => void;

    // 858 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 858 obf: f.egl.z
let field_6348 = false;
// 858 obf: f.egl.O
let field_6349: {
    // 858 obf: f._qcr
    incRefCount: () => void;

    // 858 obf: f._qcs
    decRefCount: () => void;

    // 858 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 858 obf: f.egl.o
let field_6350 = -1;
let field_6351 = -1;

// 858 obf: f.egl.h
let field_6352 = null;
// 858 obf: f.egl.i
let field_6353 = null;
// 858 obf: f.egl.r
let field_6354 = false;
// 858 obf: f.egl.c
let field_6355 = false;
// 858 obf: f.egl.g
let field_6356 = 0;

// 858 obf: f.egl.e
let field_6357 = 0;

// 858 obf: f.egl.p
let field_6358 = 1;

// 858 obf: f.egl.P
method_5081 = (): void => {
    method_5082();
    field_6345 = false;
    field_6348 = false;
    field_6350 = field_6351 = -1;
    field_6352 = null;
    field_6353 = null;
};

// 858 obf: f.egl.q
method_5082 = (): void => {
    if (field_6346 !== null) {
        field_6346.decRefCount();
        field_6346 = null;
    }
    if (field_6347 !== null) {
        field_6347.decRefCount();
        field_6347 = null;
    }
    if (field_6349 !== null) {
        field_6349.decRefCount();
        field_6349 = null;
    }
    if (field_6344 !== undefined) {
        (
            field_6337.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_6344);
        field_6344 = undefined;
    }
    if (field_6342 !== undefined) {
        field_6337.gl.deleteBuffer(field_6342);
        field_6342 = undefined;
    }
    if (field_6343 !== undefined) {
        field_6337.gl.deleteBuffer(field_6343);
        field_6343 = undefined;
    }
};

// 858 obf: f.egl.d
const method_5092 = (
    arg0: {
        // 858 obf: f._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_5637.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_6337.bindTexture(TextureUnits.field_5686, arg0.getTextureId(), field_6337.gl.TEXTURE_2D);
    field_6337.gl.uniform1i(var1.method_4295(ShaderElement.uColorTexture.id)!, var2);
    field_6337.gl.uniform2f(var1.method_4295(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_5083(var1, arg1, field_6341);
    field_6337.method_4324();
};

// 858 obf: f.egl.k
method_5083 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_6337.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_6337.setViewport(0, 0, field_6350, field_6351);
    field_6337.gl.clear(field_6337.gl.COLOR_BUFFER_BIT);
    field_6337.setBlendState(false);
    (
        field_6337.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_6341) => void) &
            typeof field_6337.gl.uniformMatrix4fv
    )(arg0.method_4295(ShaderElement.uProjectionMatrix.id)!, false, field_6341);
    const var1 = field_6337.getOESVaoExt();
    if (field_6344 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_6344);
    } else {
        if (var1 !== undefined) {
            field_6344 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_6344);
            field_6337.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_6337.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_6337.gl.bindBuffer(field_6337.gl.ARRAY_BUFFER, field_6342!);
        field_6337.gl.bindBuffer(field_6337.gl.ELEMENT_ARRAY_BUFFER, field_6343!);
        field_6337.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_6337.gl.FLOAT,
            false,
            16,
            0
        );
        field_6337.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_6337.gl.FLOAT, false, 16, 8);
    }
    field_6337.gl.drawElements(field_6337.polygonMode, 6, field_6337.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 858 obf: f.egl.B
// 858 obf: f.egl
export class ReflectionManager {
    private constructor() {}

    // 858 obf: f.egl._nhn
    static method_4508(): number {
        return field_6350;
    }

    // 858 obf: f.egl._nhp
    static method_4509(): number {
        return field_6351;
    }

    // 858 obf: f.egl._nhq
    static method_4510(arg0: number): void {
        field_6356 = arg0;
    }

    // 858 obf: f.egl._nhr
    static method_4511(): number {
        return field_6356;
    }

    // 858 obf: f.egl._nhs
    static method_4512(arg0: number): void {
        field_6357 = arg0;
    }

    // 858 obf: f.egl._nht
    static method_4513(): number {
        return field_6357;
    }

    // 858 obf: f.egl._nhv
    static method_4514(arg0: number): void {
        field_6358 = arg0;
    }

    // 858 obf: f.egl._nhw
    static method_4515(): number {
        return field_6358;
    }

    // 858 obf: f.egl._nhy
    static method_4516(arg0: unknown): void {
        field_6340 = parseInt(arg0 as string);
        method_5081();
    }

    // 858 obf: f.egl._nhz
    static method_4517(): number {
        return field_6340;
    }

    // 858 obf: f.egl._bg
    static init(arg0: {
        // 858 obf: f._bi
        field_5656: {
            method_4323: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_4324: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_6337 = arg0.field_5656;
    }

    // 858 obf: f.egl._nia
    static method_4518(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_6340);
        const var2 = Math.floor(arg1 / field_6340);
        if (field_6350 !== var1 || field_6351 !== var2) {
            method_5082();
            field_6350 = var1;
            field_6351 = var2;
            field_6346 = field_6337.method_4323(field_6350, field_6351, true, false, false) as {
                // 858 obf: f._qcr
                incRefCount: () => void;

                // 858 obf: f._qcs
                decRefCount: () => void;

                // 858 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_6346!.incRefCount();
            field_6347 = field_6337.method_4323(field_6350, field_6351, true, false, false) as {
                // 858 obf: f._qcr
                incRefCount: () => void;

                // 858 obf: f._qcs
                decRefCount: () => void;

                // 858 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_6347!.incRefCount();
            field_6349 = field_6337.method_4323(field_6350, field_6351, true, false, false) as {
                // 858 obf: f._qcr
                incRefCount: () => void;

                // 858 obf: f._qcs
                decRefCount: () => void;

                // 858 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_6349!.incRefCount();
            field_6341 = mat4_.ortho(0, field_6350, 0, field_6351, 0.1, 5e3, field_6341);
            const var3 = QuadBuffers.method_4309(field_6337, 0, 0, field_6350, field_6351);
            field_6342 = var3.field_5666;
            field_6343 = var3.field_5667;
        }
    }

    // 858 obf: f.egl._nic
    static readonly method_4490: () => void = method_5081;

    // 858 obf: f.egl._nie
    static method_4489(): void {
        field_6345 = true;
    }

    // 858 obf: f.egl._nig
    // 858 obf: f.egl.M
    static method_4488(): boolean {
        return field_6345;
    }

    // 858 obf: f.egl._nih
    // 858 obf: f.egl.K
    static method_4519(): void {
        field_6337.bindOnscreenFramebuffer(field_6346);
        field_6337.setViewport(0, 0, field_6350, field_6351);
        field_6337.gl.clear(field_6337.gl.COLOR_BUFFER_BIT | field_6337.gl.DEPTH_BUFFER_BIT);
        field_6337.gl.cullFace(field_6337.gl.FRONT);
        field_6354 = true;
    }

    // 858 obf: f.egl._nij
    // 858 obf: f.egl.I
    static method_4520(): void {
        field_6337.bindOnscreenFramebuffer(field_6349);
        field_6337.setViewport(0, 0, field_6350, field_6351);
        field_6337.gl.clear(field_6337.gl.COLOR_BUFFER_BIT | field_6337.gl.DEPTH_BUFFER_BIT);
        field_6337.gl.cullFace(field_6337.gl.BACK);
        field_6355 = true;
    }

    // 858 obf: f.egl._nil
    // 858 obf: f.egl.G
    static method_4521(arg0: {
        // 858 obf: f._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_6337.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_5637.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_6337.bindTexture(TextureUnits.field_5686, arg0.getColorTexture().getTextureId(), field_6337.gl.TEXTURE_2D);
        field_6337.gl.uniform1i(var1.method_4295(ShaderElement.uColorTexture.id)!, var2);
        field_6337.gl.uniform2f(var1.method_4295(ShaderElement.uTextureStep.id)!, 0, 0);
        method_5083(var1, field_6349, field_6341);
        field_6337.disableDepth();
        field_6337.method_4324();
    }

    // 858 obf: f.egl._nim
    // 858 obf: f.egl.F
    static method_4522(): boolean {
        return field_6354;
    }

    // 858 obf: f.egl._nin
    // 858 obf: f.egl.E
    static method_4523(): boolean {
        return field_6355;
    }

    // 858 obf: f.egl._nio
    // 858 obf: f.egl.D
    static method_4524(arg0: {
        // 858 obf: f._nke
        method_4295: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_6337.bindTexture(
            TextureUnits.field_5684,
            (field_6346!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_6337.gl.TEXTURE_2D
        );
        field_6337.gl.uniform1i(arg0.method_4295(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 858 obf: f.egl._nip
    // 858 obf: f.egl.C
    static method_4525(arg0: {
        // 858 obf: f._nke
        method_4295: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_6337.bindTexture(
            TextureUnits.field_5683,
            (field_6349!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_6337.gl.TEXTURE_2D
        );
        field_6337.gl.uniform1i(arg0.method_4295(ShaderElement.uReflectionMap.id), var1);
    }

    // 858 obf: f.egl._niq
    // 858 obf: f.egl.A
    static method_4526(arg0: number, arg1: number): void {
        if (!field_6354) {
            throw new Error('1944 ');
        }
        field_6337.bindOnscreenFramebuffer(null);
        field_6337.gl.cullFace(field_6337.gl.BACK);
        field_6354 = false;
        field_6337.enableDepth();
        method_5092(
            field_6346!.getColorTexture() as {
                // 858 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_6347,
            field_6358 / arg0,
            0
        );
        method_5092(
            field_6347!.getColorTexture() as {
                // 858 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_6346,
            0,
            field_6358 / arg1
        );
        field_6337.disableDepth();
    }

    // 858 obf: f.egl._nis
    // 858 obf: f.egl.y
    static method_4527(): void {
        if (!field_6355) {
            throw new Error('1945 ');
        }
        field_6337.bindOnscreenFramebuffer(null);
        field_6337.gl.cullFace(field_6337.gl.BACK);
        field_6355 = false;
    }

    // 858 obf: f.egl._nit
    // 858 obf: f.egl.v
    static method_4528(): unknown {
        if (field_6346 !== null) {
            return field_6346.getColorTexture();
        }
        return null;
    }

    // 858 obf: f.egl._niv
    // 858 obf: f.egl.s
    static method_4529(): unknown {
        if (field_6349 !== null) {
            return field_6349.getColorTexture();
        }
        return null;
    }
}
