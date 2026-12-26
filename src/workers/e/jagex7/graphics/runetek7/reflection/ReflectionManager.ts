import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 783 obf: e.egl.P
let method_6041: () => void;
// 783 obf: e.egl.q
let method_6042: () => void;
// 783 obf: e.egl.k
let method_6043: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 783 obf: e.egl.L
let field_7745: {
    // 783 obf: e._dkz
    method_5293: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 783 obf: e._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 783 obf: e.gl
    gl: WebGLRenderingContext;

    // 783 obf: e._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 783 obf: e._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: e._dkf
    enableDepth: () => void;

    // 783 obf: e.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 783 obf: e._dkd
    disableDepth: () => void;

    // 783 obf: e._dle
    method_5294: () => void;

    // 783 obf: e._dkc
    setBlendState: (arg0: boolean) => void;
    // 783 obf: e._szw
    polygonMode: number;
};
// 783 obf: e.egl.J
let field_7746: unknown;
// 783 obf: e.egl.n
const field_7747 = 0;
// 783 obf: e.egl.H
let field_7748 = 2;
// 783 obf: e.egl.j
let field_7749: number[] | Float32Array<ArrayBufferLike> | null = null;
// 783 obf: e.egl.m
let field_7750: WebGLBuffer | null | undefined = undefined;
// 783 obf: e.egl.l
let field_7751: WebGLBuffer | null | undefined = undefined;
// 783 obf: e.egl.x
let field_7752: unknown = undefined;
// 783 obf: e.egl.a
let field_7753 = false;
// 783 obf: e.egl.t
let field_7754: {
    // 783 obf: e._qcr
    incRefCount: () => void;

    // 783 obf: e._qcs
    decRefCount: () => void;

    // 783 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 783 obf: e.egl.u
let field_7755: {
    // 783 obf: e._qcr
    incRefCount: () => void;

    // 783 obf: e._qcs
    decRefCount: () => void;

    // 783 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 783 obf: e.egl.z
let field_7756 = false;
// 783 obf: e.egl.O
let field_7757: {
    // 783 obf: e._qcr
    incRefCount: () => void;

    // 783 obf: e._qcs
    decRefCount: () => void;

    // 783 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 783 obf: e.egl.o
let field_7758 = -1;
let field_7759 = -1;

// 783 obf: e.egl.h
let field_7760 = null;
// 783 obf: e.egl.i
let field_7761 = null;
// 783 obf: e.egl.r
let field_7762 = false;
// 783 obf: e.egl.c
let field_7763 = false;
// 783 obf: e.egl.g
let field_7764 = 0;

// 783 obf: e.egl.e
let field_7765 = 0;

// 783 obf: e.egl.p
let field_7766 = 1;

// 783 obf: e.egl.P
method_6041 = (): void => {
    method_6042();
    field_7753 = false;
    field_7756 = false;
    field_7758 = field_7759 = -1;
    field_7760 = null;
    field_7761 = null;
};

// 783 obf: e.egl.q
method_6042 = (): void => {
    if (field_7754 !== null) {
        field_7754.decRefCount();
        field_7754 = null;
    }
    if (field_7755 !== null) {
        field_7755.decRefCount();
        field_7755 = null;
    }
    if (field_7757 !== null) {
        field_7757.decRefCount();
        field_7757 = null;
    }
    if (field_7752 !== undefined) {
        (
            field_7745.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_7752);
        field_7752 = undefined;
    }
    if (field_7750 !== undefined) {
        field_7745.gl.deleteBuffer(field_7750);
        field_7750 = undefined;
    }
    if (field_7751 !== undefined) {
        field_7745.gl.deleteBuffer(field_7751);
        field_7751 = undefined;
    }
};

// 783 obf: e.egl.d
const method_6052 = (
    arg0: {
        // 783 obf: e._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7050.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_7745.bindTexture(TextureUnits.field_7099, arg0.getTextureId(), field_7745.gl.TEXTURE_2D);
    field_7745.gl.uniform1i(var1.method_5265(ShaderElement.uColorTexture.id)!, var2);
    field_7745.gl.uniform2f(var1.method_5265(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6043(var1, arg1, field_7749);
    field_7745.method_5294();
};

// 783 obf: e.egl.k
method_6043 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_7745.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_7745.setViewport(0, 0, field_7758, field_7759);
    field_7745.gl.clear(field_7745.gl.COLOR_BUFFER_BIT);
    field_7745.setBlendState(false);
    (
        field_7745.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_7749) => void) &
            typeof field_7745.gl.uniformMatrix4fv
    )(arg0.method_5265(ShaderElement.uProjectionMatrix.id)!, false, field_7749);
    const var1 = field_7745.getOESVaoExt();
    if (field_7752 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7752);
    } else {
        if (var1 !== undefined) {
            field_7752 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7752);
            field_7745.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_7745.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_7745.gl.bindBuffer(field_7745.gl.ARRAY_BUFFER, field_7750!);
        field_7745.gl.bindBuffer(field_7745.gl.ELEMENT_ARRAY_BUFFER, field_7751!);
        field_7745.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_7745.gl.FLOAT,
            false,
            16,
            0
        );
        field_7745.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_7745.gl.FLOAT, false, 16, 8);
    }
    field_7745.gl.drawElements(field_7745.polygonMode, 6, field_7745.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 783 obf: e.egl.B
// 783 obf: e.egl
export class ReflectionManager {
    private constructor() {}

    // 783 obf: e.egl._nhn
    static method_5475(): number {
        return field_7758;
    }

    // 783 obf: e.egl._nhp
    static method_5476(): number {
        return field_7759;
    }

    // 783 obf: e.egl._nhq
    static method_5477(arg0: number): void {
        field_7764 = arg0;
    }

    // 783 obf: e.egl._nhr
    static method_5478(): number {
        return field_7764;
    }

    // 783 obf: e.egl._nhs
    static method_5479(arg0: number): void {
        field_7765 = arg0;
    }

    // 783 obf: e.egl._nht
    static method_5480(): number {
        return field_7765;
    }

    // 783 obf: e.egl._nhv
    static method_5481(arg0: number): void {
        field_7766 = arg0;
    }

    // 783 obf: e.egl._nhw
    static method_5482(): number {
        return field_7766;
    }

    // 783 obf: e.egl._nhy
    static method_5483(arg0: unknown): void {
        field_7748 = parseInt(arg0 as string);
        method_6041();
    }

    // 783 obf: e.egl._nhz
    static method_5484(): number {
        return field_7748;
    }

    // 783 obf: e.egl._bg
    static init(arg0: {
        // 783 obf: e._bi
        field_7069: {
            method_5293: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5294: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_7745 = arg0.field_7069;
    }

    // 783 obf: e.egl._nia
    static method_5485(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_7748);
        const var2 = Math.floor(arg1 / field_7748);
        if (field_7758 !== var1 || field_7759 !== var2) {
            method_6042();
            field_7758 = var1;
            field_7759 = var2;
            field_7754 = field_7745.method_5293(field_7758, field_7759, true, false, false) as {
                // 783 obf: e._qcr
                incRefCount: () => void;

                // 783 obf: e._qcs
                decRefCount: () => void;

                // 783 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7754!.incRefCount();
            field_7755 = field_7745.method_5293(field_7758, field_7759, true, false, false) as {
                // 783 obf: e._qcr
                incRefCount: () => void;

                // 783 obf: e._qcs
                decRefCount: () => void;

                // 783 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7755!.incRefCount();
            field_7757 = field_7745.method_5293(field_7758, field_7759, true, false, false) as {
                // 783 obf: e._qcr
                incRefCount: () => void;

                // 783 obf: e._qcs
                decRefCount: () => void;

                // 783 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7757!.incRefCount();
            field_7749 = mat4_.ortho(0, field_7758, 0, field_7759, 0.1, 5e3, field_7749);
            const var3 = QuadBuffers.method_5279(field_7745, 0, 0, field_7758, field_7759);
            field_7750 = var3.field_7079;
            field_7751 = var3.field_7080;
        }
    }

    // 783 obf: e.egl._nic
    static readonly method_5458: () => void = method_6041;

    // 783 obf: e.egl._nie
    static method_5457(): void {
        field_7753 = true;
    }

    // 783 obf: e.egl._nig
    // 783 obf: e.egl.M
    static method_5456(): boolean {
        return field_7753;
    }

    // 783 obf: e.egl._nih
    // 783 obf: e.egl.K
    static method_5486(): void {
        field_7745.bindOnscreenFramebuffer(field_7754);
        field_7745.setViewport(0, 0, field_7758, field_7759);
        field_7745.gl.clear(field_7745.gl.COLOR_BUFFER_BIT | field_7745.gl.DEPTH_BUFFER_BIT);
        field_7745.gl.cullFace(field_7745.gl.FRONT);
        field_7762 = true;
    }

    // 783 obf: e.egl._nij
    // 783 obf: e.egl.I
    static method_5487(): void {
        field_7745.bindOnscreenFramebuffer(field_7757);
        field_7745.setViewport(0, 0, field_7758, field_7759);
        field_7745.gl.clear(field_7745.gl.COLOR_BUFFER_BIT | field_7745.gl.DEPTH_BUFFER_BIT);
        field_7745.gl.cullFace(field_7745.gl.BACK);
        field_7763 = true;
    }

    // 783 obf: e.egl._nil
    // 783 obf: e.egl.G
    static method_5488(arg0: {
        // 783 obf: e._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_7745.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7050.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_7745.bindTexture(TextureUnits.field_7099, arg0.getColorTexture().getTextureId(), field_7745.gl.TEXTURE_2D);
        field_7745.gl.uniform1i(var1.method_5265(ShaderElement.uColorTexture.id)!, var2);
        field_7745.gl.uniform2f(var1.method_5265(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6043(var1, field_7757, field_7749);
        field_7745.disableDepth();
        field_7745.method_5294();
    }

    // 783 obf: e.egl._nim
    // 783 obf: e.egl.F
    static method_5489(): boolean {
        return field_7762;
    }

    // 783 obf: e.egl._nin
    // 783 obf: e.egl.E
    static method_5490(): boolean {
        return field_7763;
    }

    // 783 obf: e.egl._nio
    // 783 obf: e.egl.D
    static method_5491(arg0: {
        // 783 obf: e._nke
        method_5265: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7745.bindTexture(
            TextureUnits.field_7097,
            (field_7754!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7745.gl.TEXTURE_2D
        );
        field_7745.gl.uniform1i(arg0.method_5265(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 783 obf: e.egl._nip
    // 783 obf: e.egl.C
    static method_5492(arg0: {
        // 783 obf: e._nke
        method_5265: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7745.bindTexture(
            TextureUnits.field_7096,
            (field_7757!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7745.gl.TEXTURE_2D
        );
        field_7745.gl.uniform1i(arg0.method_5265(ShaderElement.uReflectionMap.id), var1);
    }

    // 783 obf: e.egl._niq
    // 783 obf: e.egl.A
    static method_5493(arg0: number, arg1: number): void {
        if (!field_7762) {
            throw new Error('1944 ');
        }
        field_7745.bindOnscreenFramebuffer(null);
        field_7745.gl.cullFace(field_7745.gl.BACK);
        field_7762 = false;
        field_7745.enableDepth();
        method_6052(
            field_7754!.getColorTexture() as {
                // 783 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_7755,
            field_7766 / arg0,
            0
        );
        method_6052(
            field_7755!.getColorTexture() as {
                // 783 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_7754,
            0,
            field_7766 / arg1
        );
        field_7745.disableDepth();
    }

    // 783 obf: e.egl._nis
    // 783 obf: e.egl.y
    static method_5494(): void {
        if (!field_7763) {
            throw new Error('1945 ');
        }
        field_7745.bindOnscreenFramebuffer(null);
        field_7745.gl.cullFace(field_7745.gl.BACK);
        field_7763 = false;
    }

    // 783 obf: e.egl._nit
    // 783 obf: e.egl.v
    static method_5495(): unknown {
        if (field_7754 !== null) {
            return field_7754.getColorTexture();
        }
        return null;
    }

    // 783 obf: e.egl._niv
    // 783 obf: e.egl.s
    static method_5496(): unknown {
        if (field_7757 !== null) {
            return field_7757.getColorTexture();
        }
        return null;
    }
}
