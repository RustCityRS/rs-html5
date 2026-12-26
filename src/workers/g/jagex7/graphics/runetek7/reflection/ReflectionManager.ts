import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 854 obf: g.etf.P
let method_7146: () => void;
// 854 obf: g.etf.q
let method_7147: () => void;
// 854 obf: g.etf.k
let method_7148: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 854 obf: g.etf.L
let field_9508: {
    // 854 obf: g._dkz
    method_6457: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 854 obf: g._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 854 obf: g.gl
    gl: WebGLRenderingContext;

    // 854 obf: g._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 854 obf: g._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: g._dkf
    enableDepth: () => void;

    // 854 obf: g.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 854 obf: g._dkd
    disableDepth: () => void;

    // 854 obf: g._dle
    method_6559: () => void;

    // 854 obf: g._dkc
    setBlendState: (arg0: boolean) => void;
    // 854 obf: g._szw
    polygonMode: number;
};
// 854 obf: g.etf.J
let field_9509: unknown;
// 854 obf: g.etf.n
const field_9510 = 0;
// 854 obf: g.etf.H
let field_9511 = 2;
// 854 obf: g.etf.j
let field_9512: number[] | Float32Array<ArrayBufferLike> | null = null;
// 854 obf: g.etf.m
let field_9513: WebGLBuffer | null | undefined = undefined;
// 854 obf: g.etf.l
let field_9514: WebGLBuffer | null | undefined = undefined;
// 854 obf: g.etf.x
let field_9515: unknown = undefined;
// 854 obf: g.etf.a
let field_9516 = false;
// 854 obf: g.etf.t
let field_9517: {
    // 854 obf: g._qcr
    incRefCount: () => void;

    // 854 obf: g._qcs
    decRefCount: () => void;

    // 854 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 854 obf: g.etf.u
let field_9518: {
    // 854 obf: g._qcr
    incRefCount: () => void;

    // 854 obf: g._qcs
    decRefCount: () => void;

    // 854 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 854 obf: g.etf.z
let field_9519 = false;
// 854 obf: g.etf.O
let field_9520: {
    // 854 obf: g._qcr
    incRefCount: () => void;

    // 854 obf: g._qcs
    decRefCount: () => void;

    // 854 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 854 obf: g.etf.o
let field_9521 = -1;
let field_9522 = -1;

// 854 obf: g.etf.h
let field_9523 = null;
// 854 obf: g.etf.i
let field_9524 = null;
// 854 obf: g.etf.r
let field_9525 = false;
// 854 obf: g.etf.c
let field_9526 = false;
// 854 obf: g.etf.g
let field_9527 = 0;

// 854 obf: g.etf.e
let field_9528 = 0;

// 854 obf: g.etf.p
let field_9529 = 1;

// 854 obf: g.etf.P
method_7146 = (): void => {
    method_7147();
    field_9516 = false;
    field_9519 = false;
    field_9521 = field_9522 = -1;
    field_9523 = null;
    field_9524 = null;
};

// 854 obf: g.etf.q
method_7147 = (): void => {
    if (field_9517 !== null) {
        field_9517.decRefCount();
        field_9517 = null;
    }
    if (field_9518 !== null) {
        field_9518.decRefCount();
        field_9518 = null;
    }
    if (field_9520 !== null) {
        field_9520.decRefCount();
        field_9520 = null;
    }
    if (field_9515 !== undefined) {
        (
            field_9508.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_9515);
        field_9515 = undefined;
    }
    if (field_9513 !== undefined) {
        field_9508.gl.deleteBuffer(field_9513);
        field_9513 = undefined;
    }
    if (field_9514 !== undefined) {
        field_9508.gl.deleteBuffer(field_9514);
        field_9514 = undefined;
    }
};

// 854 obf: g.etf.d
const method_7157 = (
    arg0: {
        // 854 obf: g._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_8829.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_9508.bindTexture(TextureUnits.field_8700, arg0.getTextureId(), field_9508.gl.TEXTURE_2D);
    field_9508.gl.uniform1i(var1.method_6507(ShaderElement.uColorTexture.id)!, var2);
    field_9508.gl.uniform2f(var1.method_6507(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_7148(var1, arg1, field_9512);
    field_9508.method_6559();
};

// 854 obf: g.etf.k
method_7148 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_9508.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_9508.setViewport(0, 0, field_9521, field_9522);
    field_9508.gl.clear(field_9508.gl.COLOR_BUFFER_BIT);
    field_9508.setBlendState(false);
    (
        field_9508.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_9512) => void) &
            typeof field_9508.gl.uniformMatrix4fv
    )(arg0.method_6507(ShaderElement.uProjectionMatrix.id)!, false, field_9512);
    const var1 = field_9508.getOESVaoExt();
    if (field_9515 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9515);
    } else {
        if (var1 !== undefined) {
            field_9515 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9515);
            field_9508.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_9508.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_9508.gl.bindBuffer(field_9508.gl.ARRAY_BUFFER, field_9513!);
        field_9508.gl.bindBuffer(field_9508.gl.ELEMENT_ARRAY_BUFFER, field_9514!);
        field_9508.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_9508.gl.FLOAT,
            false,
            16,
            0
        );
        field_9508.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_9508.gl.FLOAT, false, 16, 8);
    }
    field_9508.gl.drawElements(field_9508.polygonMode, 6, field_9508.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 854 obf: g.etf.B
// 854 obf: g.etf
export class ReflectionManager {
    private constructor() {}

    // 854 obf: g.etf._nhn
    static method_6709(): number {
        return field_9521;
    }

    // 854 obf: g.etf._nhp
    static method_6710(): number {
        return field_9522;
    }

    // 854 obf: g.etf._nhq
    static method_6711(arg0: number): void {
        field_9527 = arg0;
    }

    // 854 obf: g.etf._nhr
    static method_6712(): number {
        return field_9527;
    }

    // 854 obf: g.etf._nhs
    static method_6713(arg0: number): void {
        field_9528 = arg0;
    }

    // 854 obf: g.etf._nht
    static method_6714(): number {
        return field_9528;
    }

    // 854 obf: g.etf._nhv
    static method_6715(arg0: number): void {
        field_9529 = arg0;
    }

    // 854 obf: g.etf._nhw
    static method_6716(): number {
        return field_9529;
    }

    // 854 obf: g.etf._nhy
    static method_6717(arg0: string): void {
        field_9511 = parseInt(arg0);
        method_7146();
    }

    // 854 obf: g.etf._nhz
    static method_6718(): number {
        return field_9511;
    }

    // 854 obf: g.etf._bg
    static init(arg0: {
        // 854 obf: g._bi
        field_8704: {
            method_6457: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6559: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_9508 = arg0.field_8704;
    }

    // 854 obf: g.etf._nia
    static method_6719(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_9511);
        const var2 = Math.floor(arg1 / field_9511);
        if (field_9521 !== var1 || field_9522 !== var2) {
            method_7147();
            field_9521 = var1;
            field_9522 = var2;
            field_9517 = field_9508.method_6457(field_9521, field_9522, true, false, false) as {
                // 854 obf: g._qcr
                incRefCount: () => void;

                // 854 obf: g._qcs
                decRefCount: () => void;

                // 854 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9517!.incRefCount();
            field_9518 = field_9508.method_6457(field_9521, field_9522, true, false, false) as {
                // 854 obf: g._qcr
                incRefCount: () => void;

                // 854 obf: g._qcs
                decRefCount: () => void;

                // 854 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9518!.incRefCount();
            field_9520 = field_9508.method_6457(field_9521, field_9522, true, false, false) as {
                // 854 obf: g._qcr
                incRefCount: () => void;

                // 854 obf: g._qcs
                decRefCount: () => void;

                // 854 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9520!.incRefCount();
            field_9512 = mat4_.ortho(0, field_9521, 0, field_9522, 0.1, 5e3, field_9512);
            const var3 = QuadBuffers.method_6557(field_9508, 0, 0, field_9521, field_9522);
            field_9513 = var3.field_8850;
            field_9514 = var3.field_8851;
        }
    }

    // 854 obf: g.etf._nic
    static readonly method_6667: () => void = method_7146;

    // 854 obf: g.etf._nie
    static method_6666(): void {
        field_9516 = true;
    }

    // 854 obf: g.etf._nig
    // 854 obf: g.etf.M
    static method_6665(): boolean {
        return field_9516;
    }

    // 854 obf: g.etf._nih
    // 854 obf: g.etf.K
    static method_6720(): void {
        field_9508.bindOnscreenFramebuffer(field_9517);
        field_9508.setViewport(0, 0, field_9521, field_9522);
        field_9508.gl.clear(field_9508.gl.COLOR_BUFFER_BIT | field_9508.gl.DEPTH_BUFFER_BIT);
        field_9508.gl.cullFace(field_9508.gl.FRONT);
        field_9525 = true;
    }

    // 854 obf: g.etf._nij
    // 854 obf: g.etf.I
    static method_6721(): void {
        field_9508.bindOnscreenFramebuffer(field_9520);
        field_9508.setViewport(0, 0, field_9521, field_9522);
        field_9508.gl.clear(field_9508.gl.COLOR_BUFFER_BIT | field_9508.gl.DEPTH_BUFFER_BIT);
        field_9508.gl.cullFace(field_9508.gl.BACK);
        field_9526 = true;
    }

    // 854 obf: g.etf._nil
    // 854 obf: g.etf.G
    static method_6722(arg0: {
        // 854 obf: g._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_9508.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_8829.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_9508.bindTexture(TextureUnits.field_8700, arg0.getColorTexture().getTextureId(), field_9508.gl.TEXTURE_2D);
        field_9508.gl.uniform1i(var1.method_6507(ShaderElement.uColorTexture.id)!, var2);
        field_9508.gl.uniform2f(var1.method_6507(ShaderElement.uTextureStep.id)!, 0, 0);
        method_7148(var1, field_9520, field_9512);
        field_9508.disableDepth();
        field_9508.method_6559();
    }

    // 854 obf: g.etf._nim
    // 854 obf: g.etf.F
    static method_6723(): boolean {
        return field_9525;
    }

    // 854 obf: g.etf._nin
    // 854 obf: g.etf.E
    static method_6724(): boolean {
        return field_9526;
    }

    // 854 obf: g.etf._nio
    // 854 obf: g.etf.D
    static method_6725(arg0: {
        // 854 obf: g._nke
        method_6507: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9508.bindTexture(
            TextureUnits.field_8697,
            (field_9517!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9508.gl.TEXTURE_2D
        );
        field_9508.gl.uniform1i(arg0.method_6507(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 854 obf: g.etf._nip
    // 854 obf: g.etf.C
    static method_6726(arg0: {
        // 854 obf: g._nke
        method_6507: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9508.bindTexture(
            TextureUnits.field_8696,
            (field_9520!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9508.gl.TEXTURE_2D
        );
        field_9508.gl.uniform1i(arg0.method_6507(ShaderElement.uReflectionMap.id), var1);
    }

    // 854 obf: g.etf._niq
    // 854 obf: g.etf.A
    static method_6727(arg0: number, arg1: number): void {
        if (!field_9525) {
            throw new Error('2668 ');
        }
        field_9508.bindOnscreenFramebuffer(null);
        field_9508.gl.cullFace(field_9508.gl.BACK);
        field_9525 = false;
        field_9508.enableDepth();
        method_7157(
            field_9517!.getColorTexture() as {
                // 854 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9518,
            field_9529 / arg0,
            0
        );
        method_7157(
            field_9518!.getColorTexture() as {
                // 854 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9517,
            0,
            field_9529 / arg1
        );
        field_9508.disableDepth();
    }

    // 854 obf: g.etf._nis
    // 854 obf: g.etf.y
    static method_6728(): void {
        if (!field_9526) {
            throw new Error('2669 ');
        }
        field_9508.bindOnscreenFramebuffer(null);
        field_9508.gl.cullFace(field_9508.gl.BACK);
        field_9526 = false;
    }

    // 854 obf: g.etf._nit
    // 854 obf: g.etf.v
    static method_6729(): unknown {
        if (field_9517 !== null) {
            return field_9517.getColorTexture();
        }
        return null;
    }

    // 854 obf: g.etf._niv
    // 854 obf: g.etf.s
    static method_6730(): unknown {
        if (field_9520 !== null) {
            return field_9520.getColorTexture();
        }
        return null;
    }
}
