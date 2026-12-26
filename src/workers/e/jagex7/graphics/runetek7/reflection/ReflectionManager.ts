import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 789 obf: e.egl.P
let method_6125: () => void;
// 789 obf: e.egl.q
let method_6126: () => void;
// 789 obf: e.egl.k
let method_6127: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 789 obf: e.egl.L
let field_7854: {
    // 789 obf: e._dkz
    method_5376: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 789 obf: e._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 789 obf: e.gl
    gl: WebGLRenderingContext;

    // 789 obf: e._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 789 obf: e._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: e._dkf
    enableDepth: () => void;

    // 789 obf: e.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 789 obf: e._dkd
    disableDepth: () => void;

    // 789 obf: e._dle
    method_5377: () => void;

    // 789 obf: e._dkc
    setBlendState: (arg0: boolean) => void;
    // 789 obf: e._szw
    polygonMode: number;
};
// 789 obf: e.egl.J
let field_7855: unknown;
// 789 obf: e.egl.n
const field_7856 = 0;
// 789 obf: e.egl.H
let field_7857 = 2;
// 789 obf: e.egl.j
let field_7858: number[] | Float32Array<ArrayBufferLike> | null = null;
// 789 obf: e.egl.m
let field_7859: WebGLBuffer | null | undefined = undefined;
// 789 obf: e.egl.l
let field_7860: WebGLBuffer | null | undefined = undefined;
// 789 obf: e.egl.x
let field_7861: unknown = undefined;
// 789 obf: e.egl.a
let field_7862 = false;
// 789 obf: e.egl.t
let field_7863: {
    // 789 obf: e._qcr
    incRefCount: () => void;

    // 789 obf: e._qcs
    decRefCount: () => void;

    // 789 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 789 obf: e.egl.u
let field_7864: {
    // 789 obf: e._qcr
    incRefCount: () => void;

    // 789 obf: e._qcs
    decRefCount: () => void;

    // 789 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 789 obf: e.egl.z
let field_7865 = false;
// 789 obf: e.egl.O
let field_7866: {
    // 789 obf: e._qcr
    incRefCount: () => void;

    // 789 obf: e._qcs
    decRefCount: () => void;

    // 789 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 789 obf: e.egl.o
let field_7867 = -1;
let field_7868 = -1;

// 789 obf: e.egl.h
let field_7869 = null;
// 789 obf: e.egl.i
let field_7870 = null;
// 789 obf: e.egl.r
let field_7871 = false;
// 789 obf: e.egl.c
let field_7872 = false;
// 789 obf: e.egl.g
let field_7873 = 0;

// 789 obf: e.egl.e
let field_7874 = 0;

// 789 obf: e.egl.p
let field_7875 = 1;

// 789 obf: e.egl.P
method_6125 = (): void => {
    method_6126();
    field_7862 = false;
    field_7865 = false;
    field_7867 = field_7868 = -1;
    field_7869 = null;
    field_7870 = null;
};

// 789 obf: e.egl.q
method_6126 = (): void => {
    if (field_7863 !== null) {
        field_7863.decRefCount();
        field_7863 = null;
    }
    if (field_7864 !== null) {
        field_7864.decRefCount();
        field_7864 = null;
    }
    if (field_7866 !== null) {
        field_7866.decRefCount();
        field_7866 = null;
    }
    if (field_7861 !== undefined) {
        (
            field_7854.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_7861);
        field_7861 = undefined;
    }
    if (field_7859 !== undefined) {
        field_7854.gl.deleteBuffer(field_7859);
        field_7859 = undefined;
    }
    if (field_7860 !== undefined) {
        field_7854.gl.deleteBuffer(field_7860);
        field_7860 = undefined;
    }
};

// 789 obf: e.egl.d
const method_6136 = (
    arg0: {
        // 789 obf: e._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7165.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_7854.bindTexture(TextureUnits.field_7214, arg0.getTextureId(), field_7854.gl.TEXTURE_2D);
    field_7854.gl.uniform1i(var1.method_5348(ShaderElement.uColorTexture.id)!, var2);
    field_7854.gl.uniform2f(var1.method_5348(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6127(var1, arg1, field_7858);
    field_7854.method_5377();
};

// 789 obf: e.egl.k
method_6127 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_7854.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_7854.setViewport(0, 0, field_7867, field_7868);
    field_7854.gl.clear(field_7854.gl.COLOR_BUFFER_BIT);
    field_7854.setBlendState(false);
    (
        field_7854.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_7858) => void) &
            typeof field_7854.gl.uniformMatrix4fv
    )(arg0.method_5348(ShaderElement.uProjectionMatrix.id)!, false, field_7858);
    const var1 = field_7854.getOESVaoExt();
    if (field_7861 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7861);
    } else {
        if (var1 !== undefined) {
            field_7861 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7861);
            field_7854.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_7854.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_7854.gl.bindBuffer(field_7854.gl.ARRAY_BUFFER, field_7859!);
        field_7854.gl.bindBuffer(field_7854.gl.ELEMENT_ARRAY_BUFFER, field_7860!);
        field_7854.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_7854.gl.FLOAT,
            false,
            16,
            0
        );
        field_7854.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_7854.gl.FLOAT, false, 16, 8);
    }
    field_7854.gl.drawElements(field_7854.polygonMode, 6, field_7854.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 789 obf: e.egl.B
// 789 obf: e.egl
export class ReflectionManager {
    private constructor() {}

    // 789 obf: e.egl._nhn
    static method_5560(): number {
        return field_7867;
    }

    // 789 obf: e.egl._nhp
    static method_5561(): number {
        return field_7868;
    }

    // 789 obf: e.egl._nhq
    static method_5562(arg0: number): void {
        field_7873 = arg0;
    }

    // 789 obf: e.egl._nhr
    static method_5563(): number {
        return field_7873;
    }

    // 789 obf: e.egl._nhs
    static method_5564(arg0: number): void {
        field_7874 = arg0;
    }

    // 789 obf: e.egl._nht
    static method_5565(): number {
        return field_7874;
    }

    // 789 obf: e.egl._nhv
    static method_5566(arg0: number): void {
        field_7875 = arg0;
    }

    // 789 obf: e.egl._nhw
    static method_5567(): number {
        return field_7875;
    }

    // 789 obf: e.egl._nhy
    static method_5568(arg0: unknown): void {
        field_7857 = parseInt(arg0 as string);
        method_6125();
    }

    // 789 obf: e.egl._nhz
    static method_5569(): number {
        return field_7857;
    }

    // 789 obf: e.egl._bg
    static init(arg0: {
        // 789 obf: e._bi
        field_7184: {
            method_5376: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5377: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_7854 = arg0.field_7184;
    }

    // 789 obf: e.egl._nia
    static method_5570(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_7857);
        const var2 = Math.floor(arg1 / field_7857);
        if (field_7867 !== var1 || field_7868 !== var2) {
            method_6126();
            field_7867 = var1;
            field_7868 = var2;
            field_7863 = field_7854.method_5376(field_7867, field_7868, true, false, false) as {
                // 789 obf: e._qcr
                incRefCount: () => void;

                // 789 obf: e._qcs
                decRefCount: () => void;

                // 789 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7863!.incRefCount();
            field_7864 = field_7854.method_5376(field_7867, field_7868, true, false, false) as {
                // 789 obf: e._qcr
                incRefCount: () => void;

                // 789 obf: e._qcs
                decRefCount: () => void;

                // 789 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7864!.incRefCount();
            field_7866 = field_7854.method_5376(field_7867, field_7868, true, false, false) as {
                // 789 obf: e._qcr
                incRefCount: () => void;

                // 789 obf: e._qcs
                decRefCount: () => void;

                // 789 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7866!.incRefCount();
            field_7858 = mat4_.ortho(0, field_7867, 0, field_7868, 0.1, 5e3, field_7858);
            const var3 = QuadBuffers.method_5362(field_7854, 0, 0, field_7867, field_7868);
            field_7859 = var3.field_7194;
            field_7860 = var3.field_7195;
        }
    }

    // 789 obf: e.egl._nic
    static readonly method_5542: () => void = method_6125;

    // 789 obf: e.egl._nie
    static method_5541(): void {
        field_7862 = true;
    }

    // 789 obf: e.egl._nig
    // 789 obf: e.egl.M
    static method_5540(): boolean {
        return field_7862;
    }

    // 789 obf: e.egl._nih
    // 789 obf: e.egl.K
    static method_5571(): void {
        field_7854.bindOnscreenFramebuffer(field_7863);
        field_7854.setViewport(0, 0, field_7867, field_7868);
        field_7854.gl.clear(field_7854.gl.COLOR_BUFFER_BIT | field_7854.gl.DEPTH_BUFFER_BIT);
        field_7854.gl.cullFace(field_7854.gl.FRONT);
        field_7871 = true;
    }

    // 789 obf: e.egl._nij
    // 789 obf: e.egl.I
    static method_5572(): void {
        field_7854.bindOnscreenFramebuffer(field_7866);
        field_7854.setViewport(0, 0, field_7867, field_7868);
        field_7854.gl.clear(field_7854.gl.COLOR_BUFFER_BIT | field_7854.gl.DEPTH_BUFFER_BIT);
        field_7854.gl.cullFace(field_7854.gl.BACK);
        field_7872 = true;
    }

    // 789 obf: e.egl._nil
    // 789 obf: e.egl.G
    static method_5573(arg0: {
        // 789 obf: e._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_7854.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7165.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_7854.bindTexture(TextureUnits.field_7214, arg0.getColorTexture().getTextureId(), field_7854.gl.TEXTURE_2D);
        field_7854.gl.uniform1i(var1.method_5348(ShaderElement.uColorTexture.id)!, var2);
        field_7854.gl.uniform2f(var1.method_5348(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6127(var1, field_7866, field_7858);
        field_7854.disableDepth();
        field_7854.method_5377();
    }

    // 789 obf: e.egl._nim
    // 789 obf: e.egl.F
    static method_5574(): boolean {
        return field_7871;
    }

    // 789 obf: e.egl._nin
    // 789 obf: e.egl.E
    static method_5575(): boolean {
        return field_7872;
    }

    // 789 obf: e.egl._nio
    // 789 obf: e.egl.D
    static method_5576(arg0: {
        // 789 obf: e._nke
        method_5348: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7854.bindTexture(
            TextureUnits.field_7212,
            (field_7863!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7854.gl.TEXTURE_2D
        );
        field_7854.gl.uniform1i(arg0.method_5348(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 789 obf: e.egl._nip
    // 789 obf: e.egl.C
    static method_5577(arg0: {
        // 789 obf: e._nke
        method_5348: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7854.bindTexture(
            TextureUnits.field_7211,
            (field_7866!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7854.gl.TEXTURE_2D
        );
        field_7854.gl.uniform1i(arg0.method_5348(ShaderElement.uReflectionMap.id), var1);
    }

    // 789 obf: e.egl._niq
    // 789 obf: e.egl.A
    static method_5578(arg0: number, arg1: number): void {
        if (!field_7871) {
            throw new Error('1944 ');
        }
        field_7854.bindOnscreenFramebuffer(null);
        field_7854.gl.cullFace(field_7854.gl.BACK);
        field_7871 = false;
        field_7854.enableDepth();
        method_6136(
            field_7863!.getColorTexture() as {
                // 789 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_7864,
            field_7875 / arg0,
            0
        );
        method_6136(
            field_7864!.getColorTexture() as {
                // 789 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_7863,
            0,
            field_7875 / arg1
        );
        field_7854.disableDepth();
    }

    // 789 obf: e.egl._nis
    // 789 obf: e.egl.y
    static method_5579(): void {
        if (!field_7872) {
            throw new Error('1945 ');
        }
        field_7854.bindOnscreenFramebuffer(null);
        field_7854.gl.cullFace(field_7854.gl.BACK);
        field_7872 = false;
    }

    // 789 obf: e.egl._nit
    // 789 obf: e.egl.v
    static method_5580(): unknown {
        if (field_7863 !== null) {
            return field_7863.getColorTexture();
        }
        return null;
    }

    // 789 obf: e.egl._niv
    // 789 obf: e.egl.s
    static method_5581(): unknown {
        if (field_7866 !== null) {
            return field_7866.getColorTexture();
        }
        return null;
    }
}
