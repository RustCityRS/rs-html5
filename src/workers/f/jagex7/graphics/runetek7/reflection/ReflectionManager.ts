import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 789 obf: f.etf.P
let method_7007: () => void;
// 789 obf: f.etf.q
let method_7008: () => void;
// 789 obf: f.etf.k
let method_7009: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 789 obf: f.etf.L
let field_9300: {
    // 789 obf: f._dkz
    method_6318: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 789 obf: f._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 789 obf: f.gl
    gl: WebGLRenderingContext;

    // 789 obf: f._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 789 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: f._dkf
    enableDepth: () => void;

    // 789 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 789 obf: f._dkd
    disableDepth: () => void;

    // 789 obf: f._dle
    method_6420: () => void;

    // 789 obf: f._dkc
    setBlendState: (arg0: boolean) => void;
    // 789 obf: f._szw
    polygonMode: number;
};
// 789 obf: f.etf.J
let field_9301: unknown;
// 789 obf: f.etf.n
const field_9302 = 0;
// 789 obf: f.etf.H
let field_9303 = 2;
// 789 obf: f.etf.j
let field_9304: number[] | Float32Array<ArrayBufferLike> | null = null;
// 789 obf: f.etf.m
let field_9305: WebGLBuffer | null | undefined = undefined;
// 789 obf: f.etf.l
let field_9306: WebGLBuffer | null | undefined = undefined;
// 789 obf: f.etf.x
let field_9307: unknown = undefined;
// 789 obf: f.etf.a
let field_9308 = false;
// 789 obf: f.etf.t
let field_9309: {
    // 789 obf: f._qcr
    incRefCount: () => void;

    // 789 obf: f._qcs
    decRefCount: () => void;

    // 789 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 789 obf: f.etf.u
let field_9310: {
    // 789 obf: f._qcr
    incRefCount: () => void;

    // 789 obf: f._qcs
    decRefCount: () => void;

    // 789 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 789 obf: f.etf.z
let field_9311 = false;
// 789 obf: f.etf.O
let field_9312: {
    // 789 obf: f._qcr
    incRefCount: () => void;

    // 789 obf: f._qcs
    decRefCount: () => void;

    // 789 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 789 obf: f.etf.o
let field_9313 = -1;
let field_9314 = -1;

// 789 obf: f.etf.h
let field_9315 = null;
// 789 obf: f.etf.i
let field_9316 = null;
// 789 obf: f.etf.r
let field_9317 = false;
// 789 obf: f.etf.c
let field_9318 = false;
// 789 obf: f.etf.g
let field_9319 = 0;

// 789 obf: f.etf.e
let field_9320 = 0;

// 789 obf: f.etf.p
let field_9321 = 1;

// 789 obf: f.etf.P
method_7007 = (): void => {
    method_7008();
    field_9308 = false;
    field_9311 = false;
    field_9313 = field_9314 = -1;
    field_9315 = null;
    field_9316 = null;
};

// 789 obf: f.etf.q
method_7008 = (): void => {
    if (field_9309 !== null) {
        field_9309.decRefCount();
        field_9309 = null;
    }
    if (field_9310 !== null) {
        field_9310.decRefCount();
        field_9310 = null;
    }
    if (field_9312 !== null) {
        field_9312.decRefCount();
        field_9312 = null;
    }
    if (field_9307 !== undefined) {
        (
            field_9300.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_9307);
        field_9307 = undefined;
    }
    if (field_9305 !== undefined) {
        field_9300.gl.deleteBuffer(field_9305);
        field_9305 = undefined;
    }
    if (field_9306 !== undefined) {
        field_9300.gl.deleteBuffer(field_9306);
        field_9306 = undefined;
    }
};

// 789 obf: f.etf.d
const method_7018 = (
    arg0: {
        // 789 obf: f._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_8623.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_9300.bindTexture(TextureUnits.field_8494, arg0.getTextureId(), field_9300.gl.TEXTURE_2D);
    field_9300.gl.uniform1i(var1.method_6368(ShaderElement.uColorTexture.id)!, var2);
    field_9300.gl.uniform2f(var1.method_6368(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_7009(var1, arg1, field_9304);
    field_9300.method_6420();
};

// 789 obf: f.etf.k
method_7009 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_9300.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_9300.setViewport(0, 0, field_9313, field_9314);
    field_9300.gl.clear(field_9300.gl.COLOR_BUFFER_BIT);
    field_9300.setBlendState(false);
    (
        field_9300.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_9304) => void) &
            typeof field_9300.gl.uniformMatrix4fv
    )(arg0.method_6368(ShaderElement.uProjectionMatrix.id)!, false, field_9304);
    const var1 = field_9300.getOESVaoExt();
    if (field_9307 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9307);
    } else {
        if (var1 !== undefined) {
            field_9307 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9307);
            field_9300.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_9300.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_9300.gl.bindBuffer(field_9300.gl.ARRAY_BUFFER, field_9305!);
        field_9300.gl.bindBuffer(field_9300.gl.ELEMENT_ARRAY_BUFFER, field_9306!);
        field_9300.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_9300.gl.FLOAT,
            false,
            16,
            0
        );
        field_9300.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_9300.gl.FLOAT, false, 16, 8);
    }
    field_9300.gl.drawElements(field_9300.polygonMode, 6, field_9300.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 789 obf: f.etf.B
// 789 obf: f.etf
export class ReflectionManager {
    private constructor() {}

    // 789 obf: f.etf._nhn
    static method_6570(): number {
        return field_9313;
    }

    // 789 obf: f.etf._nhp
    static method_6571(): number {
        return field_9314;
    }

    // 789 obf: f.etf._nhq
    static method_6572(arg0: number): void {
        field_9319 = arg0;
    }

    // 789 obf: f.etf._nhr
    static method_6573(): number {
        return field_9319;
    }

    // 789 obf: f.etf._nhs
    static method_6574(arg0: number): void {
        field_9320 = arg0;
    }

    // 789 obf: f.etf._nht
    static method_6575(): number {
        return field_9320;
    }

    // 789 obf: f.etf._nhv
    static method_6576(arg0: number): void {
        field_9321 = arg0;
    }

    // 789 obf: f.etf._nhw
    static method_6577(): number {
        return field_9321;
    }

    // 789 obf: f.etf._nhy
    static method_6578(arg0: string): void {
        field_9303 = parseInt(arg0);
        method_7007();
    }

    // 789 obf: f.etf._nhz
    static method_6579(): number {
        return field_9303;
    }

    // 789 obf: f.etf._bg
    static init(arg0: {
        // 789 obf: f._bi
        field_8498: {
            method_6318: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6420: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_9300 = arg0.field_8498;
    }

    // 789 obf: f.etf._nia
    static method_6580(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_9303);
        const var2 = Math.floor(arg1 / field_9303);
        if (field_9313 !== var1 || field_9314 !== var2) {
            method_7008();
            field_9313 = var1;
            field_9314 = var2;
            field_9309 = field_9300.method_6318(field_9313, field_9314, true, false, false) as {
                // 789 obf: f._qcr
                incRefCount: () => void;

                // 789 obf: f._qcs
                decRefCount: () => void;

                // 789 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9309!.incRefCount();
            field_9310 = field_9300.method_6318(field_9313, field_9314, true, false, false) as {
                // 789 obf: f._qcr
                incRefCount: () => void;

                // 789 obf: f._qcs
                decRefCount: () => void;

                // 789 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9310!.incRefCount();
            field_9312 = field_9300.method_6318(field_9313, field_9314, true, false, false) as {
                // 789 obf: f._qcr
                incRefCount: () => void;

                // 789 obf: f._qcs
                decRefCount: () => void;

                // 789 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9312!.incRefCount();
            field_9304 = mat4_.ortho(0, field_9313, 0, field_9314, 0.1, 5e3, field_9304);
            const var3 = QuadBuffers.method_6418(field_9300, 0, 0, field_9313, field_9314);
            field_9305 = var3.field_8644;
            field_9306 = var3.field_8645;
        }
    }

    // 789 obf: f.etf._nic
    static readonly method_6528: () => void = method_7007;

    // 789 obf: f.etf._nie
    static method_6527(): void {
        field_9308 = true;
    }

    // 789 obf: f.etf._nig
    // 789 obf: f.etf.M
    static method_6526(): boolean {
        return field_9308;
    }

    // 789 obf: f.etf._nih
    // 789 obf: f.etf.K
    static method_6581(): void {
        field_9300.bindOnscreenFramebuffer(field_9309);
        field_9300.setViewport(0, 0, field_9313, field_9314);
        field_9300.gl.clear(field_9300.gl.COLOR_BUFFER_BIT | field_9300.gl.DEPTH_BUFFER_BIT);
        field_9300.gl.cullFace(field_9300.gl.FRONT);
        field_9317 = true;
    }

    // 789 obf: f.etf._nij
    // 789 obf: f.etf.I
    static method_6582(): void {
        field_9300.bindOnscreenFramebuffer(field_9312);
        field_9300.setViewport(0, 0, field_9313, field_9314);
        field_9300.gl.clear(field_9300.gl.COLOR_BUFFER_BIT | field_9300.gl.DEPTH_BUFFER_BIT);
        field_9300.gl.cullFace(field_9300.gl.BACK);
        field_9318 = true;
    }

    // 789 obf: f.etf._nil
    // 789 obf: f.etf.G
    static method_6583(arg0: {
        // 789 obf: f._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_9300.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_8623.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_9300.bindTexture(TextureUnits.field_8494, arg0.getColorTexture().getTextureId(), field_9300.gl.TEXTURE_2D);
        field_9300.gl.uniform1i(var1.method_6368(ShaderElement.uColorTexture.id)!, var2);
        field_9300.gl.uniform2f(var1.method_6368(ShaderElement.uTextureStep.id)!, 0, 0);
        method_7009(var1, field_9312, field_9304);
        field_9300.disableDepth();
        field_9300.method_6420();
    }

    // 789 obf: f.etf._nim
    // 789 obf: f.etf.F
    static method_6584(): boolean {
        return field_9317;
    }

    // 789 obf: f.etf._nin
    // 789 obf: f.etf.E
    static method_6585(): boolean {
        return field_9318;
    }

    // 789 obf: f.etf._nio
    // 789 obf: f.etf.D
    static method_6586(arg0: {
        // 789 obf: f._nke
        method_6368: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9300.bindTexture(
            TextureUnits.field_8491,
            (field_9309!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9300.gl.TEXTURE_2D
        );
        field_9300.gl.uniform1i(arg0.method_6368(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 789 obf: f.etf._nip
    // 789 obf: f.etf.C
    static method_6587(arg0: {
        // 789 obf: f._nke
        method_6368: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9300.bindTexture(
            TextureUnits.field_8490,
            (field_9312!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9300.gl.TEXTURE_2D
        );
        field_9300.gl.uniform1i(arg0.method_6368(ShaderElement.uReflectionMap.id), var1);
    }

    // 789 obf: f.etf._niq
    // 789 obf: f.etf.A
    static method_6588(arg0: number, arg1: number): void {
        if (!field_9317) {
            throw new Error('2668 ');
        }
        field_9300.bindOnscreenFramebuffer(null);
        field_9300.gl.cullFace(field_9300.gl.BACK);
        field_9317 = false;
        field_9300.enableDepth();
        method_7018(
            field_9309!.getColorTexture() as {
                // 789 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_9310,
            field_9321 / arg0,
            0
        );
        method_7018(
            field_9310!.getColorTexture() as {
                // 789 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_9309,
            0,
            field_9321 / arg1
        );
        field_9300.disableDepth();
    }

    // 789 obf: f.etf._nis
    // 789 obf: f.etf.y
    static method_6589(): void {
        if (!field_9318) {
            throw new Error('2669 ');
        }
        field_9300.bindOnscreenFramebuffer(null);
        field_9300.gl.cullFace(field_9300.gl.BACK);
        field_9318 = false;
    }

    // 789 obf: f.etf._nit
    // 789 obf: f.etf.v
    static method_6590(): unknown {
        if (field_9309 !== null) {
            return field_9309.getColorTexture();
        }
        return null;
    }

    // 789 obf: f.etf._niv
    // 789 obf: f.etf.s
    static method_6591(): unknown {
        if (field_9312 !== null) {
            return field_9312.getColorTexture();
        }
        return null;
    }
}
