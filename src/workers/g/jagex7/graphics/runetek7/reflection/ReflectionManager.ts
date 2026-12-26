import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 780 obf: g.etf.P
let method_6896: () => void;
// 780 obf: g.etf.q
let method_6897: () => void;
// 780 obf: g.etf.k
let method_6898: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 780 obf: g.etf.L
let field_9160: {
    // 780 obf: g._dkz
    method_6207: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 780 obf: g._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 780 obf: g.gl
    gl: WebGLRenderingContext;

    // 780 obf: g._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 780 obf: g._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: g._dkf
    enableDepth: () => void;

    // 780 obf: g.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 780 obf: g._dkd
    disableDepth: () => void;

    // 780 obf: g._dle
    method_6309: () => void;

    // 780 obf: g._dkc
    setBlendState: (arg0: boolean) => void;
    // 780 obf: g._szw
    polygonMode: number;
};
// 780 obf: g.etf.J
let field_9161: unknown;
// 780 obf: g.etf.n
const field_9162 = 0;
// 780 obf: g.etf.H
let field_9163 = 2;
// 780 obf: g.etf.j
let field_9164: number[] | Float32Array<ArrayBufferLike> | null = null;
// 780 obf: g.etf.m
let field_9165: WebGLBuffer | null | undefined = undefined;
// 780 obf: g.etf.l
let field_9166: WebGLBuffer | null | undefined = undefined;
// 780 obf: g.etf.x
let field_9167: unknown = undefined;
// 780 obf: g.etf.a
let field_9168 = false;
// 780 obf: g.etf.t
let field_9169: {
    // 780 obf: g._qcr
    incRefCount: () => void;

    // 780 obf: g._qcs
    decRefCount: () => void;

    // 780 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 780 obf: g.etf.u
let field_9170: {
    // 780 obf: g._qcr
    incRefCount: () => void;

    // 780 obf: g._qcs
    decRefCount: () => void;

    // 780 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 780 obf: g.etf.z
let field_9171 = false;
// 780 obf: g.etf.O
let field_9172: {
    // 780 obf: g._qcr
    incRefCount: () => void;

    // 780 obf: g._qcs
    decRefCount: () => void;

    // 780 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 780 obf: g.etf.o
let field_9173 = -1;
let field_9174 = -1;

// 780 obf: g.etf.h
let field_9175 = null;
// 780 obf: g.etf.i
let field_9176 = null;
// 780 obf: g.etf.r
let field_9177 = false;
// 780 obf: g.etf.c
let field_9178 = false;
// 780 obf: g.etf.g
let field_9179 = 0;

// 780 obf: g.etf.e
let field_9180 = 0;

// 780 obf: g.etf.p
let field_9181 = 1;

// 780 obf: g.etf.P
method_6896 = (): void => {
    method_6897();
    field_9168 = false;
    field_9171 = false;
    field_9173 = field_9174 = -1;
    field_9175 = null;
    field_9176 = null;
};

// 780 obf: g.etf.q
method_6897 = (): void => {
    if (field_9169 !== null) {
        field_9169.decRefCount();
        field_9169 = null;
    }
    if (field_9170 !== null) {
        field_9170.decRefCount();
        field_9170 = null;
    }
    if (field_9172 !== null) {
        field_9172.decRefCount();
        field_9172 = null;
    }
    if (field_9167 !== undefined) {
        (
            field_9160.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_9167);
        field_9167 = undefined;
    }
    if (field_9165 !== undefined) {
        field_9160.gl.deleteBuffer(field_9165);
        field_9165 = undefined;
    }
    if (field_9166 !== undefined) {
        field_9160.gl.deleteBuffer(field_9166);
        field_9166 = undefined;
    }
};

// 780 obf: g.etf.d
const method_6907 = (
    arg0: {
        // 780 obf: g._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_8487.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_9160.bindTexture(TextureUnits.field_8358, arg0.getTextureId(), field_9160.gl.TEXTURE_2D);
    field_9160.gl.uniform1i(var1.method_6257(ShaderElement.uColorTexture.id)!, var2);
    field_9160.gl.uniform2f(var1.method_6257(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6898(var1, arg1, field_9164);
    field_9160.method_6309();
};

// 780 obf: g.etf.k
method_6898 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_9160.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_9160.setViewport(0, 0, field_9173, field_9174);
    field_9160.gl.clear(field_9160.gl.COLOR_BUFFER_BIT);
    field_9160.setBlendState(false);
    (
        field_9160.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_9164) => void) &
            typeof field_9160.gl.uniformMatrix4fv
    )(arg0.method_6257(ShaderElement.uProjectionMatrix.id)!, false, field_9164);
    const var1 = field_9160.getOESVaoExt();
    if (field_9167 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9167);
    } else {
        if (var1 !== undefined) {
            field_9167 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9167);
            field_9160.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_9160.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_9160.gl.bindBuffer(field_9160.gl.ARRAY_BUFFER, field_9165!);
        field_9160.gl.bindBuffer(field_9160.gl.ELEMENT_ARRAY_BUFFER, field_9166!);
        field_9160.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_9160.gl.FLOAT,
            false,
            16,
            0
        );
        field_9160.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_9160.gl.FLOAT, false, 16, 8);
    }
    field_9160.gl.drawElements(field_9160.polygonMode, 6, field_9160.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 780 obf: g.etf.B
// 780 obf: g.etf
export class ReflectionManager {
    private constructor() {}

    // 780 obf: g.etf._nhn
    static method_6459(): number {
        return field_9173;
    }

    // 780 obf: g.etf._nhp
    static method_6460(): number {
        return field_9174;
    }

    // 780 obf: g.etf._nhq
    static method_6461(arg0: number): void {
        field_9179 = arg0;
    }

    // 780 obf: g.etf._nhr
    static method_6462(): number {
        return field_9179;
    }

    // 780 obf: g.etf._nhs
    static method_6463(arg0: number): void {
        field_9180 = arg0;
    }

    // 780 obf: g.etf._nht
    static method_6464(): number {
        return field_9180;
    }

    // 780 obf: g.etf._nhv
    static method_6465(arg0: number): void {
        field_9181 = arg0;
    }

    // 780 obf: g.etf._nhw
    static method_6466(): number {
        return field_9181;
    }

    // 780 obf: g.etf._nhy
    static method_6467(arg0: string): void {
        field_9163 = parseInt(arg0);
        method_6896();
    }

    // 780 obf: g.etf._nhz
    static method_6468(): number {
        return field_9163;
    }

    // 780 obf: g.etf._bg
    static init(arg0: {
        // 780 obf: g._bi
        field_8362: {
            method_6207: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6309: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_9160 = arg0.field_8362;
    }

    // 780 obf: g.etf._nia
    static method_6469(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_9163);
        const var2 = Math.floor(arg1 / field_9163);
        if (field_9173 !== var1 || field_9174 !== var2) {
            method_6897();
            field_9173 = var1;
            field_9174 = var2;
            field_9169 = field_9160.method_6207(field_9173, field_9174, true, false, false) as {
                // 780 obf: g._qcr
                incRefCount: () => void;

                // 780 obf: g._qcs
                decRefCount: () => void;

                // 780 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9169!.incRefCount();
            field_9170 = field_9160.method_6207(field_9173, field_9174, true, false, false) as {
                // 780 obf: g._qcr
                incRefCount: () => void;

                // 780 obf: g._qcs
                decRefCount: () => void;

                // 780 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9170!.incRefCount();
            field_9172 = field_9160.method_6207(field_9173, field_9174, true, false, false) as {
                // 780 obf: g._qcr
                incRefCount: () => void;

                // 780 obf: g._qcs
                decRefCount: () => void;

                // 780 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9172!.incRefCount();
            field_9164 = mat4_.ortho(0, field_9173, 0, field_9174, 0.1, 5e3, field_9164);
            const var3 = QuadBuffers.method_6307(field_9160, 0, 0, field_9173, field_9174);
            field_9165 = var3.field_8508;
            field_9166 = var3.field_8509;
        }
    }

    // 780 obf: g.etf._nic
    static readonly method_6417: () => void = method_6896;

    // 780 obf: g.etf._nie
    static method_6416(): void {
        field_9168 = true;
    }

    // 780 obf: g.etf._nig
    // 780 obf: g.etf.M
    static method_6415(): boolean {
        return field_9168;
    }

    // 780 obf: g.etf._nih
    // 780 obf: g.etf.K
    static method_6470(): void {
        field_9160.bindOnscreenFramebuffer(field_9169);
        field_9160.setViewport(0, 0, field_9173, field_9174);
        field_9160.gl.clear(field_9160.gl.COLOR_BUFFER_BIT | field_9160.gl.DEPTH_BUFFER_BIT);
        field_9160.gl.cullFace(field_9160.gl.FRONT);
        field_9177 = true;
    }

    // 780 obf: g.etf._nij
    // 780 obf: g.etf.I
    static method_6471(): void {
        field_9160.bindOnscreenFramebuffer(field_9172);
        field_9160.setViewport(0, 0, field_9173, field_9174);
        field_9160.gl.clear(field_9160.gl.COLOR_BUFFER_BIT | field_9160.gl.DEPTH_BUFFER_BIT);
        field_9160.gl.cullFace(field_9160.gl.BACK);
        field_9178 = true;
    }

    // 780 obf: g.etf._nil
    // 780 obf: g.etf.G
    static method_6472(arg0: {
        // 780 obf: g._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_9160.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_8487.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_9160.bindTexture(TextureUnits.field_8358, arg0.getColorTexture().getTextureId(), field_9160.gl.TEXTURE_2D);
        field_9160.gl.uniform1i(var1.method_6257(ShaderElement.uColorTexture.id)!, var2);
        field_9160.gl.uniform2f(var1.method_6257(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6898(var1, field_9172, field_9164);
        field_9160.disableDepth();
        field_9160.method_6309();
    }

    // 780 obf: g.etf._nim
    // 780 obf: g.etf.F
    static method_6473(): boolean {
        return field_9177;
    }

    // 780 obf: g.etf._nin
    // 780 obf: g.etf.E
    static method_6474(): boolean {
        return field_9178;
    }

    // 780 obf: g.etf._nio
    // 780 obf: g.etf.D
    static method_6475(arg0: {
        // 780 obf: g._nke
        method_6257: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9160.bindTexture(
            TextureUnits.field_8355,
            (field_9169!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9160.gl.TEXTURE_2D
        );
        field_9160.gl.uniform1i(arg0.method_6257(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 780 obf: g.etf._nip
    // 780 obf: g.etf.C
    static method_6476(arg0: {
        // 780 obf: g._nke
        method_6257: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9160.bindTexture(
            TextureUnits.field_8354,
            (field_9172!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9160.gl.TEXTURE_2D
        );
        field_9160.gl.uniform1i(arg0.method_6257(ShaderElement.uReflectionMap.id), var1);
    }

    // 780 obf: g.etf._niq
    // 780 obf: g.etf.A
    static method_6477(arg0: number, arg1: number): void {
        if (!field_9177) {
            throw new Error('2668 ');
        }
        field_9160.bindOnscreenFramebuffer(null);
        field_9160.gl.cullFace(field_9160.gl.BACK);
        field_9177 = false;
        field_9160.enableDepth();
        method_6907(
            field_9169!.getColorTexture() as {
                // 780 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9170,
            field_9181 / arg0,
            0
        );
        method_6907(
            field_9170!.getColorTexture() as {
                // 780 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9169,
            0,
            field_9181 / arg1
        );
        field_9160.disableDepth();
    }

    // 780 obf: g.etf._nis
    // 780 obf: g.etf.y
    static method_6478(): void {
        if (!field_9178) {
            throw new Error('2669 ');
        }
        field_9160.bindOnscreenFramebuffer(null);
        field_9160.gl.cullFace(field_9160.gl.BACK);
        field_9178 = false;
    }

    // 780 obf: g.etf._nit
    // 780 obf: g.etf.v
    static method_6479(): unknown {
        if (field_9169 !== null) {
            return field_9169.getColorTexture();
        }
        return null;
    }

    // 780 obf: g.etf._niv
    // 780 obf: g.etf.s
    static method_6480(): unknown {
        if (field_9172 !== null) {
            return field_9172.getColorTexture();
        }
        return null;
    }
}
