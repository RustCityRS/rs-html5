import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 855 obf: h.etf.P
let method_7149: () => void;
// 855 obf: h.etf.q
let method_7150: () => void;
// 855 obf: h.etf.k
let method_7151: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 855 obf: h.etf.L
let field_9502: {
    // 855 obf: h._dkz
    method_6462: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 855 obf: h._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 855 obf: h.gl
    gl: WebGLRenderingContext;

    // 855 obf: h._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 855 obf: h._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: h._dkf
    enableDepth: () => void;

    // 855 obf: h.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 855 obf: h._dkd
    disableDepth: () => void;

    // 855 obf: h._dle
    method_6564: () => void;

    // 855 obf: h._dkc
    setBlendState: (arg0: boolean) => void;
    // 855 obf: h._szw
    polygonMode: number;
};
// 855 obf: h.etf.J
let field_9503: unknown;
// 855 obf: h.etf.n
const field_9504 = 0;
// 855 obf: h.etf.H
let field_9505 = 2;
// 855 obf: h.etf.j
let field_9506: number[] | Float32Array<ArrayBufferLike> | null = null;
// 855 obf: h.etf.m
let field_9507: WebGLBuffer | null | undefined = undefined;
// 855 obf: h.etf.l
let field_9508: WebGLBuffer | null | undefined = undefined;
// 855 obf: h.etf.x
let field_9509: unknown = undefined;
// 855 obf: h.etf.a
let field_9510 = false;
// 855 obf: h.etf.t
let field_9511: {
    // 855 obf: h._qcr
    incRefCount: () => void;

    // 855 obf: h._qcs
    decRefCount: () => void;

    // 855 obf: h._fpv
    getColorTexture: () => unknown;
} | null = null;
// 855 obf: h.etf.u
let field_9512: {
    // 855 obf: h._qcr
    incRefCount: () => void;

    // 855 obf: h._qcs
    decRefCount: () => void;

    // 855 obf: h._fpv
    getColorTexture: () => unknown;
} | null = null;
// 855 obf: h.etf.z
let field_9513 = false;
// 855 obf: h.etf.O
let field_9514: {
    // 855 obf: h._qcr
    incRefCount: () => void;

    // 855 obf: h._qcs
    decRefCount: () => void;

    // 855 obf: h._fpv
    getColorTexture: () => unknown;
} | null = null;
// 855 obf: h.etf.o
let field_9515 = -1;
let field_9516 = -1;

// 855 obf: h.etf.h
let field_9517 = null;
// 855 obf: h.etf.i
let field_9518 = null;
// 855 obf: h.etf.r
let field_9519 = false;
// 855 obf: h.etf.c
let field_9520 = false;
// 855 obf: h.etf.g
let field_9521 = 0;

// 855 obf: h.etf.e
let field_9522 = 0;

// 855 obf: h.etf.p
let field_9523 = 1;

// 855 obf: h.etf.P
method_7149 = (): void => {
    method_7150();
    field_9510 = false;
    field_9513 = false;
    field_9515 = field_9516 = -1;
    field_9517 = null;
    field_9518 = null;
};

// 855 obf: h.etf.q
method_7150 = (): void => {
    if (field_9511 !== null) {
        field_9511.decRefCount();
        field_9511 = null;
    }
    if (field_9512 !== null) {
        field_9512.decRefCount();
        field_9512 = null;
    }
    if (field_9514 !== null) {
        field_9514.decRefCount();
        field_9514 = null;
    }
    if (field_9509 !== undefined) {
        (
            field_9502.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_9509);
        field_9509 = undefined;
    }
    if (field_9507 !== undefined) {
        field_9502.gl.deleteBuffer(field_9507);
        field_9507 = undefined;
    }
    if (field_9508 !== undefined) {
        field_9502.gl.deleteBuffer(field_9508);
        field_9508 = undefined;
    }
};

// 855 obf: h.etf.d
const method_7160 = (
    arg0: {
        // 855 obf: h._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_8823.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_9502.bindTexture(TextureUnits.field_8694, arg0.getTextureId(), field_9502.gl.TEXTURE_2D);
    field_9502.gl.uniform1i(var1.method_6512(ShaderElement.uColorTexture.id)!, var2);
    field_9502.gl.uniform2f(var1.method_6512(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_7151(var1, arg1, field_9506);
    field_9502.method_6564();
};

// 855 obf: h.etf.k
method_7151 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_9502.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_9502.setViewport(0, 0, field_9515, field_9516);
    field_9502.gl.clear(field_9502.gl.COLOR_BUFFER_BIT);
    field_9502.setBlendState(false);
    (
        field_9502.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_9506) => void) &
            typeof field_9502.gl.uniformMatrix4fv
    )(arg0.method_6512(ShaderElement.uProjectionMatrix.id)!, false, field_9506);
    const var1 = field_9502.getOESVaoExt();
    if (field_9509 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9509);
    } else {
        if (var1 !== undefined) {
            field_9509 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9509);
            field_9502.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_9502.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_9502.gl.bindBuffer(field_9502.gl.ARRAY_BUFFER, field_9507!);
        field_9502.gl.bindBuffer(field_9502.gl.ELEMENT_ARRAY_BUFFER, field_9508!);
        field_9502.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_9502.gl.FLOAT,
            false,
            16,
            0
        );
        field_9502.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_9502.gl.FLOAT, false, 16, 8);
    }
    field_9502.gl.drawElements(field_9502.polygonMode, 6, field_9502.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 855 obf: h.etf.B
// 855 obf: h.etf
export class ReflectionManager {
    private constructor() {}

    // 855 obf: h.etf._nhn
    static method_6714(): number {
        return field_9515;
    }

    // 855 obf: h.etf._nhp
    static method_6715(): number {
        return field_9516;
    }

    // 855 obf: h.etf._nhq
    static method_6716(arg0: number): void {
        field_9521 = arg0;
    }

    // 855 obf: h.etf._nhr
    static method_6717(): number {
        return field_9521;
    }

    // 855 obf: h.etf._nhs
    static method_6718(arg0: number): void {
        field_9522 = arg0;
    }

    // 855 obf: h.etf._nht
    static method_6719(): number {
        return field_9522;
    }

    // 855 obf: h.etf._nhv
    static method_6720(arg0: number): void {
        field_9523 = arg0;
    }

    // 855 obf: h.etf._nhw
    static method_6721(): number {
        return field_9523;
    }

    // 855 obf: h.etf._nhy
    static method_6722(arg0: string): void {
        field_9505 = parseInt(arg0);
        method_7149();
    }

    // 855 obf: h.etf._nhz
    static method_6723(): number {
        return field_9505;
    }

    // 855 obf: h.etf._bg
    static init(arg0: {
        // 855 obf: h._bi
        field_8698: {
            method_6462: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6564: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_9502 = arg0.field_8698;
    }

    // 855 obf: h.etf._nia
    static method_6724(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_9505);
        const var2 = Math.floor(arg1 / field_9505);
        if (field_9515 !== var1 || field_9516 !== var2) {
            method_7150();
            field_9515 = var1;
            field_9516 = var2;
            field_9511 = field_9502.method_6462(field_9515, field_9516, true, false, false) as {
                // 855 obf: h._qcr
                incRefCount: () => void;

                // 855 obf: h._qcs
                decRefCount: () => void;

                // 855 obf: h._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9511!.incRefCount();
            field_9512 = field_9502.method_6462(field_9515, field_9516, true, false, false) as {
                // 855 obf: h._qcr
                incRefCount: () => void;

                // 855 obf: h._qcs
                decRefCount: () => void;

                // 855 obf: h._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9512!.incRefCount();
            field_9514 = field_9502.method_6462(field_9515, field_9516, true, false, false) as {
                // 855 obf: h._qcr
                incRefCount: () => void;

                // 855 obf: h._qcs
                decRefCount: () => void;

                // 855 obf: h._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9514!.incRefCount();
            field_9506 = mat4_.ortho(0, field_9515, 0, field_9516, 0.1, 5e3, field_9506);
            const var3 = QuadBuffers.method_6562(field_9502, 0, 0, field_9515, field_9516);
            field_9507 = var3.field_8844;
            field_9508 = var3.field_8845;
        }
    }

    // 855 obf: h.etf._nic
    static readonly method_6672: () => void = method_7149;

    // 855 obf: h.etf._nie
    static method_6671(): void {
        field_9510 = true;
    }

    // 855 obf: h.etf._nig
    // 855 obf: h.etf.M
    static method_6670(): boolean {
        return field_9510;
    }

    // 855 obf: h.etf._nih
    // 855 obf: h.etf.K
    static method_6725(): void {
        field_9502.bindOnscreenFramebuffer(field_9511);
        field_9502.setViewport(0, 0, field_9515, field_9516);
        field_9502.gl.clear(field_9502.gl.COLOR_BUFFER_BIT | field_9502.gl.DEPTH_BUFFER_BIT);
        field_9502.gl.cullFace(field_9502.gl.FRONT);
        field_9519 = true;
    }

    // 855 obf: h.etf._nij
    // 855 obf: h.etf.I
    static method_6726(): void {
        field_9502.bindOnscreenFramebuffer(field_9514);
        field_9502.setViewport(0, 0, field_9515, field_9516);
        field_9502.gl.clear(field_9502.gl.COLOR_BUFFER_BIT | field_9502.gl.DEPTH_BUFFER_BIT);
        field_9502.gl.cullFace(field_9502.gl.BACK);
        field_9520 = true;
    }

    // 855 obf: h.etf._nil
    // 855 obf: h.etf.G
    static method_6727(arg0: {
        // 855 obf: h._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_9502.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_8823.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_9502.bindTexture(TextureUnits.field_8694, arg0.getColorTexture().getTextureId(), field_9502.gl.TEXTURE_2D);
        field_9502.gl.uniform1i(var1.method_6512(ShaderElement.uColorTexture.id)!, var2);
        field_9502.gl.uniform2f(var1.method_6512(ShaderElement.uTextureStep.id)!, 0, 0);
        method_7151(var1, field_9514, field_9506);
        field_9502.disableDepth();
        field_9502.method_6564();
    }

    // 855 obf: h.etf._nim
    // 855 obf: h.etf.F
    static method_6728(): boolean {
        return field_9519;
    }

    // 855 obf: h.etf._nin
    // 855 obf: h.etf.E
    static method_6729(): boolean {
        return field_9520;
    }

    // 855 obf: h.etf._nio
    // 855 obf: h.etf.D
    static method_6730(arg0: {
        // 855 obf: h._nke
        method_6512: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9502.bindTexture(
            TextureUnits.field_8691,
            (field_9511!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9502.gl.TEXTURE_2D
        );
        field_9502.gl.uniform1i(arg0.method_6512(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 855 obf: h.etf._nip
    // 855 obf: h.etf.C
    static method_6731(arg0: {
        // 855 obf: h._nke
        method_6512: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9502.bindTexture(
            TextureUnits.field_8690,
            (field_9514!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9502.gl.TEXTURE_2D
        );
        field_9502.gl.uniform1i(arg0.method_6512(ShaderElement.uReflectionMap.id), var1);
    }

    // 855 obf: h.etf._niq
    // 855 obf: h.etf.A
    static method_6732(arg0: number, arg1: number): void {
        if (!field_9519) {
            throw new Error('2668 ');
        }
        field_9502.bindOnscreenFramebuffer(null);
        field_9502.gl.cullFace(field_9502.gl.BACK);
        field_9519 = false;
        field_9502.enableDepth();
        method_7160(
            field_9511!.getColorTexture() as {
                // 855 obf: h._gbs
                getTextureId: () => unknown;
            },
            field_9512,
            field_9523 / arg0,
            0
        );
        method_7160(
            field_9512!.getColorTexture() as {
                // 855 obf: h._gbs
                getTextureId: () => unknown;
            },
            field_9511,
            0,
            field_9523 / arg1
        );
        field_9502.disableDepth();
    }

    // 855 obf: h.etf._nis
    // 855 obf: h.etf.y
    static method_6733(): void {
        if (!field_9520) {
            throw new Error('2669 ');
        }
        field_9502.bindOnscreenFramebuffer(null);
        field_9502.gl.cullFace(field_9502.gl.BACK);
        field_9520 = false;
    }

    // 855 obf: h.etf._nit
    // 855 obf: h.etf.v
    static method_6734(): unknown {
        if (field_9511 !== null) {
            return field_9511.getColorTexture();
        }
        return null;
    }

    // 855 obf: h.etf._niv
    // 855 obf: h.etf.s
    static method_6735(): unknown {
        if (field_9514 !== null) {
            return field_9514.getColorTexture();
        }
        return null;
    }
}
