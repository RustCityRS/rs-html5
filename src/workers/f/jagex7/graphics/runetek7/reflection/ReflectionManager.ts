import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 854 obf: f.egl.P
let method_6264: () => void;
// 854 obf: f.egl.q
let method_6265: () => void;
// 854 obf: f.egl.k
let method_6266: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 854 obf: f.egl.L
let field_8061: {
    // 854 obf: f._dkz
    method_5515: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 854 obf: f._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 854 obf: f.gl
    gl: WebGLRenderingContext;

    // 854 obf: f._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 854 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: f._dkf
    enableDepth: () => void;

    // 854 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 854 obf: f._dkd
    disableDepth: () => void;

    // 854 obf: f._dle
    method_5516: () => void;

    // 854 obf: f._dkc
    setBlendState: (arg0: boolean) => void;
    // 854 obf: f._szw
    polygonMode: number;
};
// 854 obf: f.egl.J
let field_8062: unknown;
// 854 obf: f.egl.n
const field_8063 = 0;
// 854 obf: f.egl.H
let field_8064 = 2;
// 854 obf: f.egl.j
let field_8065: number[] | Float32Array<ArrayBufferLike> | null = null;
// 854 obf: f.egl.m
let field_8066: WebGLBuffer | null | undefined = undefined;
// 854 obf: f.egl.l
let field_8067: WebGLBuffer | null | undefined = undefined;
// 854 obf: f.egl.x
let field_8068: unknown = undefined;
// 854 obf: f.egl.a
let field_8069 = false;
// 854 obf: f.egl.t
let field_8070: {
    // 854 obf: f._qcr
    incRefCount: () => void;

    // 854 obf: f._qcs
    decRefCount: () => void;

    // 854 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 854 obf: f.egl.u
let field_8071: {
    // 854 obf: f._qcr
    incRefCount: () => void;

    // 854 obf: f._qcs
    decRefCount: () => void;

    // 854 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 854 obf: f.egl.z
let field_8072 = false;
// 854 obf: f.egl.O
let field_8073: {
    // 854 obf: f._qcr
    incRefCount: () => void;

    // 854 obf: f._qcs
    decRefCount: () => void;

    // 854 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 854 obf: f.egl.o
let field_8074 = -1;
let field_8075 = -1;

// 854 obf: f.egl.h
let field_8076 = null;
// 854 obf: f.egl.i
let field_8077 = null;
// 854 obf: f.egl.r
let field_8078 = false;
// 854 obf: f.egl.c
let field_8079 = false;
// 854 obf: f.egl.g
let field_8080 = 0;

// 854 obf: f.egl.e
let field_8081 = 0;

// 854 obf: f.egl.p
let field_8082 = 1;

// 854 obf: f.egl.P
method_6264 = (): void => {
    method_6265();
    field_8069 = false;
    field_8072 = false;
    field_8074 = field_8075 = -1;
    field_8076 = null;
    field_8077 = null;
};

// 854 obf: f.egl.q
method_6265 = (): void => {
    if (field_8070 !== null) {
        field_8070.decRefCount();
        field_8070 = null;
    }
    if (field_8071 !== null) {
        field_8071.decRefCount();
        field_8071 = null;
    }
    if (field_8073 !== null) {
        field_8073.decRefCount();
        field_8073 = null;
    }
    if (field_8068 !== undefined) {
        (
            field_8061.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_8068);
        field_8068 = undefined;
    }
    if (field_8066 !== undefined) {
        field_8061.gl.deleteBuffer(field_8066);
        field_8066 = undefined;
    }
    if (field_8067 !== undefined) {
        field_8061.gl.deleteBuffer(field_8067);
        field_8067 = undefined;
    }
};

// 854 obf: f.egl.d
const method_6275 = (
    arg0: {
        // 854 obf: f._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7365.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_8061.bindTexture(TextureUnits.field_7413, arg0.getTextureId(), field_8061.gl.TEXTURE_2D);
    field_8061.gl.uniform1i(var1.method_5488(ShaderElement.uColorTexture.id)!, var2);
    field_8061.gl.uniform2f(var1.method_5488(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6266(var1, arg1, field_8065);
    field_8061.method_5516();
};

// 854 obf: f.egl.k
method_6266 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_8061.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_8061.setViewport(0, 0, field_8074, field_8075);
    field_8061.gl.clear(field_8061.gl.COLOR_BUFFER_BIT);
    field_8061.setBlendState(false);
    (
        field_8061.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_8065) => void) &
            typeof field_8061.gl.uniformMatrix4fv
    )(arg0.method_5488(ShaderElement.uProjectionMatrix.id)!, false, field_8065);
    const var1 = field_8061.getOESVaoExt();
    if (field_8068 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8068);
    } else {
        if (var1 !== undefined) {
            field_8068 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8068);
            field_8061.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_8061.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_8061.gl.bindBuffer(field_8061.gl.ARRAY_BUFFER, field_8066!);
        field_8061.gl.bindBuffer(field_8061.gl.ELEMENT_ARRAY_BUFFER, field_8067!);
        field_8061.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_8061.gl.FLOAT,
            false,
            16,
            0
        );
        field_8061.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_8061.gl.FLOAT, false, 16, 8);
    }
    field_8061.gl.drawElements(field_8061.polygonMode, 6, field_8061.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 854 obf: f.egl.B
// 854 obf: f.egl
export class ReflectionManager {
    private constructor() {}

    // 854 obf: f.egl._nhn
    static method_5699(): number {
        return field_8074;
    }

    // 854 obf: f.egl._nhp
    static method_5700(): number {
        return field_8075;
    }

    // 854 obf: f.egl._nhq
    static method_5701(arg0: number): void {
        field_8080 = arg0;
    }

    // 854 obf: f.egl._nhr
    static method_5702(): number {
        return field_8080;
    }

    // 854 obf: f.egl._nhs
    static method_5703(arg0: number): void {
        field_8081 = arg0;
    }

    // 854 obf: f.egl._nht
    static method_5704(): number {
        return field_8081;
    }

    // 854 obf: f.egl._nhv
    static method_5705(arg0: number): void {
        field_8082 = arg0;
    }

    // 854 obf: f.egl._nhw
    static method_5706(): number {
        return field_8082;
    }

    // 854 obf: f.egl._nhy
    static method_5707(arg0: unknown): void {
        field_8064 = parseInt(arg0 as string);
        method_6264();
    }

    // 854 obf: f.egl._nhz
    static method_5708(): number {
        return field_8064;
    }

    // 854 obf: f.egl._bg
    static init(arg0: {
        // 854 obf: f._bi
        field_7384: {
            method_5515: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5516: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_8061 = arg0.field_7384;
    }

    // 854 obf: f.egl._nia
    static method_5709(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_8064);
        const var2 = Math.floor(arg1 / field_8064);
        if (field_8074 !== var1 || field_8075 !== var2) {
            method_6265();
            field_8074 = var1;
            field_8075 = var2;
            field_8070 = field_8061.method_5515(field_8074, field_8075, true, false, false) as {
                // 854 obf: f._qcr
                incRefCount: () => void;

                // 854 obf: f._qcs
                decRefCount: () => void;

                // 854 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8070!.incRefCount();
            field_8071 = field_8061.method_5515(field_8074, field_8075, true, false, false) as {
                // 854 obf: f._qcr
                incRefCount: () => void;

                // 854 obf: f._qcs
                decRefCount: () => void;

                // 854 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8071!.incRefCount();
            field_8073 = field_8061.method_5515(field_8074, field_8075, true, false, false) as {
                // 854 obf: f._qcr
                incRefCount: () => void;

                // 854 obf: f._qcs
                decRefCount: () => void;

                // 854 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8073!.incRefCount();
            field_8065 = mat4_.ortho(0, field_8074, 0, field_8075, 0.1, 5e3, field_8065);
            const var3 = QuadBuffers.method_5501(field_8061, 0, 0, field_8074, field_8075);
            field_8066 = var3.field_7394;
            field_8067 = var3.field_7395;
        }
    }

    // 854 obf: f.egl._nic
    static readonly method_5681: () => void = method_6264;

    // 854 obf: f.egl._nie
    static method_5680(): void {
        field_8069 = true;
    }

    // 854 obf: f.egl._nig
    // 854 obf: f.egl.M
    static method_5679(): boolean {
        return field_8069;
    }

    // 854 obf: f.egl._nih
    // 854 obf: f.egl.K
    static method_5710(): void {
        field_8061.bindOnscreenFramebuffer(field_8070);
        field_8061.setViewport(0, 0, field_8074, field_8075);
        field_8061.gl.clear(field_8061.gl.COLOR_BUFFER_BIT | field_8061.gl.DEPTH_BUFFER_BIT);
        field_8061.gl.cullFace(field_8061.gl.FRONT);
        field_8078 = true;
    }

    // 854 obf: f.egl._nij
    // 854 obf: f.egl.I
    static method_5711(): void {
        field_8061.bindOnscreenFramebuffer(field_8073);
        field_8061.setViewport(0, 0, field_8074, field_8075);
        field_8061.gl.clear(field_8061.gl.COLOR_BUFFER_BIT | field_8061.gl.DEPTH_BUFFER_BIT);
        field_8061.gl.cullFace(field_8061.gl.BACK);
        field_8079 = true;
    }

    // 854 obf: f.egl._nil
    // 854 obf: f.egl.G
    static method_5712(arg0: {
        // 854 obf: f._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_8061.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7365.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_8061.bindTexture(TextureUnits.field_7413, arg0.getColorTexture().getTextureId(), field_8061.gl.TEXTURE_2D);
        field_8061.gl.uniform1i(var1.method_5488(ShaderElement.uColorTexture.id)!, var2);
        field_8061.gl.uniform2f(var1.method_5488(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6266(var1, field_8073, field_8065);
        field_8061.disableDepth();
        field_8061.method_5516();
    }

    // 854 obf: f.egl._nim
    // 854 obf: f.egl.F
    static method_5713(): boolean {
        return field_8078;
    }

    // 854 obf: f.egl._nin
    // 854 obf: f.egl.E
    static method_5714(): boolean {
        return field_8079;
    }

    // 854 obf: f.egl._nio
    // 854 obf: f.egl.D
    static method_5715(arg0: {
        // 854 obf: f._nke
        method_5488: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8061.bindTexture(
            TextureUnits.field_7411,
            (field_8070!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8061.gl.TEXTURE_2D
        );
        field_8061.gl.uniform1i(arg0.method_5488(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 854 obf: f.egl._nip
    // 854 obf: f.egl.C
    static method_5716(arg0: {
        // 854 obf: f._nke
        method_5488: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8061.bindTexture(
            TextureUnits.field_7410,
            (field_8073!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8061.gl.TEXTURE_2D
        );
        field_8061.gl.uniform1i(arg0.method_5488(ShaderElement.uReflectionMap.id), var1);
    }

    // 854 obf: f.egl._niq
    // 854 obf: f.egl.A
    static method_5717(arg0: number, arg1: number): void {
        if (!field_8078) {
            throw new Error('1944 ');
        }
        field_8061.bindOnscreenFramebuffer(null);
        field_8061.gl.cullFace(field_8061.gl.BACK);
        field_8078 = false;
        field_8061.enableDepth();
        method_6275(
            field_8070!.getColorTexture() as {
                // 854 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_8071,
            field_8082 / arg0,
            0
        );
        method_6275(
            field_8071!.getColorTexture() as {
                // 854 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_8070,
            0,
            field_8082 / arg1
        );
        field_8061.disableDepth();
    }

    // 854 obf: f.egl._nis
    // 854 obf: f.egl.y
    static method_5718(): void {
        if (!field_8079) {
            throw new Error('1945 ');
        }
        field_8061.bindOnscreenFramebuffer(null);
        field_8061.gl.cullFace(field_8061.gl.BACK);
        field_8079 = false;
    }

    // 854 obf: f.egl._nit
    // 854 obf: f.egl.v
    static method_5719(): unknown {
        if (field_8070 !== null) {
            return field_8070.getColorTexture();
        }
        return null;
    }

    // 854 obf: f.egl._niv
    // 854 obf: f.egl.s
    static method_5720(): unknown {
        if (field_8073 !== null) {
            return field_8073.getColorTexture();
        }
        return null;
    }
}
