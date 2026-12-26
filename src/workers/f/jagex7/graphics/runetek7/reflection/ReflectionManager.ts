import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 855 obf: f.egl.P
let method_6269: () => void;
// 855 obf: f.egl.q
let method_6270: () => void;
// 855 obf: f.egl.k
let method_6271: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 855 obf: f.egl.L
let field_8053: {
    // 855 obf: f._dkz
    method_5524: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 855 obf: f._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 855 obf: f.gl
    gl: WebGLRenderingContext;

    // 855 obf: f._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 855 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: f._dkf
    enableDepth: () => void;

    // 855 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 855 obf: f._dkd
    disableDepth: () => void;

    // 855 obf: f._dle
    method_5525: () => void;

    // 855 obf: f._dkc
    setBlendState: (arg0: boolean) => void;
    // 855 obf: f._szw
    polygonMode: number;
};
// 855 obf: f.egl.J
let field_8054: unknown;
// 855 obf: f.egl.n
const field_8055 = 0;
// 855 obf: f.egl.H
let field_8056 = 2;
// 855 obf: f.egl.j
let field_8057: number[] | Float32Array<ArrayBufferLike> | null = null;
// 855 obf: f.egl.m
let field_8058: WebGLBuffer | null | undefined = undefined;
// 855 obf: f.egl.l
let field_8059: WebGLBuffer | null | undefined = undefined;
// 855 obf: f.egl.x
let field_8060: unknown = undefined;
// 855 obf: f.egl.a
let field_8061 = false;
// 855 obf: f.egl.t
let field_8062: {
    // 855 obf: f._qcr
    incRefCount: () => void;

    // 855 obf: f._qcs
    decRefCount: () => void;

    // 855 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 855 obf: f.egl.u
let field_8063: {
    // 855 obf: f._qcr
    incRefCount: () => void;

    // 855 obf: f._qcs
    decRefCount: () => void;

    // 855 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 855 obf: f.egl.z
let field_8064 = false;
// 855 obf: f.egl.O
let field_8065: {
    // 855 obf: f._qcr
    incRefCount: () => void;

    // 855 obf: f._qcs
    decRefCount: () => void;

    // 855 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 855 obf: f.egl.o
let field_8066 = -1;
let field_8067 = -1;

// 855 obf: f.egl.h
let field_8068 = null;
// 855 obf: f.egl.i
let field_8069 = null;
// 855 obf: f.egl.r
let field_8070 = false;
// 855 obf: f.egl.c
let field_8071 = false;
// 855 obf: f.egl.g
let field_8072 = 0;

// 855 obf: f.egl.e
let field_8073 = 0;

// 855 obf: f.egl.p
let field_8074 = 1;

// 855 obf: f.egl.P
method_6269 = (): void => {
    method_6270();
    field_8061 = false;
    field_8064 = false;
    field_8066 = field_8067 = -1;
    field_8068 = null;
    field_8069 = null;
};

// 855 obf: f.egl.q
method_6270 = (): void => {
    if (field_8062 !== null) {
        field_8062.decRefCount();
        field_8062 = null;
    }
    if (field_8063 !== null) {
        field_8063.decRefCount();
        field_8063 = null;
    }
    if (field_8065 !== null) {
        field_8065.decRefCount();
        field_8065 = null;
    }
    if (field_8060 !== undefined) {
        (
            field_8053.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_8060);
        field_8060 = undefined;
    }
    if (field_8058 !== undefined) {
        field_8053.gl.deleteBuffer(field_8058);
        field_8058 = undefined;
    }
    if (field_8059 !== undefined) {
        field_8053.gl.deleteBuffer(field_8059);
        field_8059 = undefined;
    }
};

// 855 obf: f.egl.d
const method_6280 = (
    arg0: {
        // 855 obf: f._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7356.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_8053.bindTexture(TextureUnits.field_7404, arg0.getTextureId(), field_8053.gl.TEXTURE_2D);
    field_8053.gl.uniform1i(var1.method_5496(ShaderElement.uColorTexture.id)!, var2);
    field_8053.gl.uniform2f(var1.method_5496(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6271(var1, arg1, field_8057);
    field_8053.method_5525();
};

// 855 obf: f.egl.k
method_6271 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_8053.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_8053.setViewport(0, 0, field_8066, field_8067);
    field_8053.gl.clear(field_8053.gl.COLOR_BUFFER_BIT);
    field_8053.setBlendState(false);
    (
        field_8053.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_8057) => void) &
            typeof field_8053.gl.uniformMatrix4fv
    )(arg0.method_5496(ShaderElement.uProjectionMatrix.id)!, false, field_8057);
    const var1 = field_8053.getOESVaoExt();
    if (field_8060 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8060);
    } else {
        if (var1 !== undefined) {
            field_8060 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8060);
            field_8053.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_8053.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_8053.gl.bindBuffer(field_8053.gl.ARRAY_BUFFER, field_8058!);
        field_8053.gl.bindBuffer(field_8053.gl.ELEMENT_ARRAY_BUFFER, field_8059!);
        field_8053.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_8053.gl.FLOAT,
            false,
            16,
            0
        );
        field_8053.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_8053.gl.FLOAT, false, 16, 8);
    }
    field_8053.gl.drawElements(field_8053.polygonMode, 6, field_8053.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 855 obf: f.egl.B
// 855 obf: f.egl
export class ReflectionManager {
    private constructor() {}

    // 855 obf: f.egl._nhn
    static method_5706(): number {
        return field_8066;
    }

    // 855 obf: f.egl._nhp
    static method_5707(): number {
        return field_8067;
    }

    // 855 obf: f.egl._nhq
    static method_5708(arg0: number): void {
        field_8072 = arg0;
    }

    // 855 obf: f.egl._nhr
    static method_5709(): number {
        return field_8072;
    }

    // 855 obf: f.egl._nhs
    static method_5710(arg0: number): void {
        field_8073 = arg0;
    }

    // 855 obf: f.egl._nht
    static method_5711(): number {
        return field_8073;
    }

    // 855 obf: f.egl._nhv
    static method_5712(arg0: number): void {
        field_8074 = arg0;
    }

    // 855 obf: f.egl._nhw
    static method_5713(): number {
        return field_8074;
    }

    // 855 obf: f.egl._nhy
    static method_5714(arg0: unknown): void {
        field_8056 = parseInt(arg0 as string);
        method_6269();
    }

    // 855 obf: f.egl._nhz
    static method_5715(): number {
        return field_8056;
    }

    // 855 obf: f.egl._bg
    static init(arg0: {
        // 855 obf: f._bi
        field_7374: {
            method_5524: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5525: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_8053 = arg0.field_7374;
    }

    // 855 obf: f.egl._nia
    static method_5716(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_8056);
        const var2 = Math.floor(arg1 / field_8056);
        if (field_8066 !== var1 || field_8067 !== var2) {
            method_6270();
            field_8066 = var1;
            field_8067 = var2;
            field_8062 = field_8053.method_5524(field_8066, field_8067, true, false, false) as {
                // 855 obf: f._qcr
                incRefCount: () => void;

                // 855 obf: f._qcs
                decRefCount: () => void;

                // 855 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8062!.incRefCount();
            field_8063 = field_8053.method_5524(field_8066, field_8067, true, false, false) as {
                // 855 obf: f._qcr
                incRefCount: () => void;

                // 855 obf: f._qcs
                decRefCount: () => void;

                // 855 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8063!.incRefCount();
            field_8065 = field_8053.method_5524(field_8066, field_8067, true, false, false) as {
                // 855 obf: f._qcr
                incRefCount: () => void;

                // 855 obf: f._qcs
                decRefCount: () => void;

                // 855 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8065!.incRefCount();
            field_8057 = mat4_.ortho(0, field_8066, 0, field_8067, 0.1, 5e3, field_8057);
            const var3 = QuadBuffers.method_5510(field_8053, 0, 0, field_8066, field_8067);
            field_8058 = var3.field_7384;
            field_8059 = var3.field_7385;
        }
    }

    // 855 obf: f.egl._nic
    static readonly method_5688: () => void = method_6269;

    // 855 obf: f.egl._nie
    static method_5687(): void {
        field_8061 = true;
    }

    // 855 obf: f.egl._nig
    // 855 obf: f.egl.M
    static method_5686(): boolean {
        return field_8061;
    }

    // 855 obf: f.egl._nih
    // 855 obf: f.egl.K
    static method_5717(): void {
        field_8053.bindOnscreenFramebuffer(field_8062);
        field_8053.setViewport(0, 0, field_8066, field_8067);
        field_8053.gl.clear(field_8053.gl.COLOR_BUFFER_BIT | field_8053.gl.DEPTH_BUFFER_BIT);
        field_8053.gl.cullFace(field_8053.gl.FRONT);
        field_8070 = true;
    }

    // 855 obf: f.egl._nij
    // 855 obf: f.egl.I
    static method_5718(): void {
        field_8053.bindOnscreenFramebuffer(field_8065);
        field_8053.setViewport(0, 0, field_8066, field_8067);
        field_8053.gl.clear(field_8053.gl.COLOR_BUFFER_BIT | field_8053.gl.DEPTH_BUFFER_BIT);
        field_8053.gl.cullFace(field_8053.gl.BACK);
        field_8071 = true;
    }

    // 855 obf: f.egl._nil
    // 855 obf: f.egl.G
    static method_5719(arg0: {
        // 855 obf: f._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_8053.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7356.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_8053.bindTexture(TextureUnits.field_7404, arg0.getColorTexture().getTextureId(), field_8053.gl.TEXTURE_2D);
        field_8053.gl.uniform1i(var1.method_5496(ShaderElement.uColorTexture.id)!, var2);
        field_8053.gl.uniform2f(var1.method_5496(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6271(var1, field_8065, field_8057);
        field_8053.disableDepth();
        field_8053.method_5525();
    }

    // 855 obf: f.egl._nim
    // 855 obf: f.egl.F
    static method_5720(): boolean {
        return field_8070;
    }

    // 855 obf: f.egl._nin
    // 855 obf: f.egl.E
    static method_5721(): boolean {
        return field_8071;
    }

    // 855 obf: f.egl._nio
    // 855 obf: f.egl.D
    static method_5722(arg0: {
        // 855 obf: f._nke
        method_5496: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8053.bindTexture(
            TextureUnits.field_7402,
            (field_8062!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8053.gl.TEXTURE_2D
        );
        field_8053.gl.uniform1i(arg0.method_5496(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 855 obf: f.egl._nip
    // 855 obf: f.egl.C
    static method_5723(arg0: {
        // 855 obf: f._nke
        method_5496: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8053.bindTexture(
            TextureUnits.field_7401,
            (field_8065!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8053.gl.TEXTURE_2D
        );
        field_8053.gl.uniform1i(arg0.method_5496(ShaderElement.uReflectionMap.id), var1);
    }

    // 855 obf: f.egl._niq
    // 855 obf: f.egl.A
    static method_5724(arg0: number, arg1: number): void {
        if (!field_8070) {
            throw new Error('1944 ');
        }
        field_8053.bindOnscreenFramebuffer(null);
        field_8053.gl.cullFace(field_8053.gl.BACK);
        field_8070 = false;
        field_8053.enableDepth();
        method_6280(
            field_8062!.getColorTexture() as {
                // 855 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_8063,
            field_8074 / arg0,
            0
        );
        method_6280(
            field_8063!.getColorTexture() as {
                // 855 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_8062,
            0,
            field_8074 / arg1
        );
        field_8053.disableDepth();
    }

    // 855 obf: f.egl._nis
    // 855 obf: f.egl.y
    static method_5725(): void {
        if (!field_8071) {
            throw new Error('1945 ');
        }
        field_8053.bindOnscreenFramebuffer(null);
        field_8053.gl.cullFace(field_8053.gl.BACK);
        field_8071 = false;
    }

    // 855 obf: f.egl._nit
    // 855 obf: f.egl.v
    static method_5726(): unknown {
        if (field_8062 !== null) {
            return field_8062.getColorTexture();
        }
        return null;
    }

    // 855 obf: f.egl._niv
    // 855 obf: f.egl.s
    static method_5727(): unknown {
        if (field_8065 !== null) {
            return field_8065.getColorTexture();
        }
        return null;
    }
}
