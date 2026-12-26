import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 831 obf: d.egl.P
let method_6257: () => void;
// 831 obf: d.egl.q
let method_6258: () => void;
// 831 obf: d.egl.k
let method_6259: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 831 obf: d.egl.L
let field_8125: {
    // 831 obf: d._dkz
    method_5505: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 831 obf: d._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 831 obf: d.gl
    gl: WebGLRenderingContext;

    // 831 obf: d._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 831 obf: d._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: d._dkf
    enableDepth: () => void;

    // 831 obf: d.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 831 obf: d._dkd
    disableDepth: () => void;

    // 831 obf: d._dle
    method_5506: () => void;

    // 831 obf: d._dkc
    setBlendState: (arg0: boolean) => void;
    // 831 obf: d._szw
    polygonMode: number;
};
// 831 obf: d.egl.J
let field_8126: unknown;
// 831 obf: d.egl.n
const field_8127 = 0;
// 831 obf: d.egl.H
let field_8128 = 2;
// 831 obf: d.egl.j
let field_8129: number[] | Float32Array<ArrayBufferLike> | null = null;
// 831 obf: d.egl.m
let field_8130: WebGLBuffer | null | undefined = undefined;
// 831 obf: d.egl.l
let field_8131: WebGLBuffer | null | undefined = undefined;
// 831 obf: d.egl.x
let field_8132: unknown = undefined;
// 831 obf: d.egl.a
let field_8133 = false;
// 831 obf: d.egl.t
let field_8134: {
    // 831 obf: d._qcr
    incRefCount: () => void;

    // 831 obf: d._qcs
    decRefCount: () => void;

    // 831 obf: d._fpv
    getColorTexture: () => unknown;
} | null = null;
// 831 obf: d.egl.u
let field_8135: {
    // 831 obf: d._qcr
    incRefCount: () => void;

    // 831 obf: d._qcs
    decRefCount: () => void;

    // 831 obf: d._fpv
    getColorTexture: () => unknown;
} | null = null;
// 831 obf: d.egl.z
let field_8136 = false;
// 831 obf: d.egl.O
let field_8137: {
    // 831 obf: d._qcr
    incRefCount: () => void;

    // 831 obf: d._qcs
    decRefCount: () => void;

    // 831 obf: d._fpv
    getColorTexture: () => unknown;
} | null = null;
// 831 obf: d.egl.o
let field_8138 = -1;
let field_8139 = -1;

// 831 obf: d.egl.h
let field_8140 = null;
// 831 obf: d.egl.i
let field_8141 = null;
// 831 obf: d.egl.r
let field_8142 = false;
// 831 obf: d.egl.c
let field_8143 = false;
// 831 obf: d.egl.g
let field_8144 = 0;

// 831 obf: d.egl.e
let field_8145 = 0;

// 831 obf: d.egl.p
let field_8146 = 1;

// 831 obf: d.egl.P
method_6257 = (): void => {
    method_6258();
    field_8133 = false;
    field_8136 = false;
    field_8138 = field_8139 = -1;
    field_8140 = null;
    field_8141 = null;
};

// 831 obf: d.egl.q
method_6258 = (): void => {
    if (field_8134 !== null) {
        field_8134.decRefCount();
        field_8134 = null;
    }
    if (field_8135 !== null) {
        field_8135.decRefCount();
        field_8135 = null;
    }
    if (field_8137 !== null) {
        field_8137.decRefCount();
        field_8137 = null;
    }
    if (field_8132 !== undefined) {
        (
            field_8125.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_8132);
        field_8132 = undefined;
    }
    if (field_8130 !== undefined) {
        field_8125.gl.deleteBuffer(field_8130);
        field_8130 = undefined;
    }
    if (field_8131 !== undefined) {
        field_8125.gl.deleteBuffer(field_8131);
        field_8131 = undefined;
    }
};

// 831 obf: d.egl.d
const method_6268 = (
    arg0: {
        // 831 obf: d._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7433.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_8125.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), field_8125.gl.TEXTURE_2D);
    field_8125.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
    field_8125.gl.uniform2f(var1.method_5477(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6259(var1, arg1, field_8129);
    field_8125.method_5506();
};

// 831 obf: d.egl.k
method_6259 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_8125.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_8125.setViewport(0, 0, field_8138, field_8139);
    field_8125.gl.clear(field_8125.gl.COLOR_BUFFER_BIT);
    field_8125.setBlendState(false);
    (
        field_8125.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_8129) => void) &
            typeof field_8125.gl.uniformMatrix4fv
    )(arg0.method_5477(ShaderElement.uProjectionMatrix.id)!, false, field_8129);
    const var1 = field_8125.getOESVaoExt();
    if (field_8132 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8132);
    } else {
        if (var1 !== undefined) {
            field_8132 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8132);
            field_8125.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_8125.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_8125.gl.bindBuffer(field_8125.gl.ARRAY_BUFFER, field_8130!);
        field_8125.gl.bindBuffer(field_8125.gl.ELEMENT_ARRAY_BUFFER, field_8131!);
        field_8125.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_8125.gl.FLOAT,
            false,
            16,
            0
        );
        field_8125.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_8125.gl.FLOAT, false, 16, 8);
    }
    field_8125.gl.drawElements(field_8125.polygonMode, 6, field_8125.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 831 obf: d.egl.B
// 831 obf: d.egl
export class ReflectionManager {
    private constructor() {}

    // 831 obf: d.egl._nhn
    static method_5688(): number {
        return field_8138;
    }

    // 831 obf: d.egl._nhp
    static method_5689(): number {
        return field_8139;
    }

    // 831 obf: d.egl._nhq
    static method_5690(arg0: number): void {
        field_8144 = arg0;
    }

    // 831 obf: d.egl._nhr
    static method_5691(): number {
        return field_8144;
    }

    // 831 obf: d.egl._nhs
    static method_5692(arg0: number): void {
        field_8145 = arg0;
    }

    // 831 obf: d.egl._nht
    static method_5693(): number {
        return field_8145;
    }

    // 831 obf: d.egl._nhv
    static method_5694(arg0: number): void {
        field_8146 = arg0;
    }

    // 831 obf: d.egl._nhw
    static method_5695(): number {
        return field_8146;
    }

    // 831 obf: d.egl._nhy
    static method_5696(arg0: unknown): void {
        field_8128 = parseInt(arg0 as string);
        method_6257();
    }

    // 831 obf: d.egl._nhz
    static method_5697(): number {
        return field_8128;
    }

    // 831 obf: d.egl._bg
    static init(arg0: {
        // 831 obf: d._bi
        field_7452: {
            method_5505: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5506: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_8125 = arg0.field_7452;
    }

    // 831 obf: d.egl._nia
    static method_5698(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_8128);
        const var2 = Math.floor(arg1 / field_8128);
        if (field_8138 !== var1 || field_8139 !== var2) {
            method_6258();
            field_8138 = var1;
            field_8139 = var2;
            field_8134 = field_8125.method_5505(field_8138, field_8139, true, false, false) as {
                // 831 obf: d._qcr
                incRefCount: () => void;

                // 831 obf: d._qcs
                decRefCount: () => void;

                // 831 obf: d._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8134!.incRefCount();
            field_8135 = field_8125.method_5505(field_8138, field_8139, true, false, false) as {
                // 831 obf: d._qcr
                incRefCount: () => void;

                // 831 obf: d._qcs
                decRefCount: () => void;

                // 831 obf: d._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8135!.incRefCount();
            field_8137 = field_8125.method_5505(field_8138, field_8139, true, false, false) as {
                // 831 obf: d._qcr
                incRefCount: () => void;

                // 831 obf: d._qcs
                decRefCount: () => void;

                // 831 obf: d._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8137!.incRefCount();
            field_8129 = mat4_.ortho(0, field_8138, 0, field_8139, 0.1, 5e3, field_8129);
            const var3 = QuadBuffers.method_5491(field_8125, 0, 0, field_8138, field_8139);
            field_8130 = var3.field_7462;
            field_8131 = var3.field_7463;
        }
    }

    // 831 obf: d.egl._nic
    static readonly method_5670: () => void = method_6257;

    // 831 obf: d.egl._nie
    static method_5669(): void {
        field_8133 = true;
    }

    // 831 obf: d.egl._nig
    // 831 obf: d.egl.M
    static method_5668(): boolean {
        return field_8133;
    }

    // 831 obf: d.egl._nih
    // 831 obf: d.egl.K
    static method_5699(): void {
        field_8125.bindOnscreenFramebuffer(field_8134);
        field_8125.setViewport(0, 0, field_8138, field_8139);
        field_8125.gl.clear(field_8125.gl.COLOR_BUFFER_BIT | field_8125.gl.DEPTH_BUFFER_BIT);
        field_8125.gl.cullFace(field_8125.gl.FRONT);
        field_8142 = true;
    }

    // 831 obf: d.egl._nij
    // 831 obf: d.egl.I
    static method_5700(): void {
        field_8125.bindOnscreenFramebuffer(field_8137);
        field_8125.setViewport(0, 0, field_8138, field_8139);
        field_8125.gl.clear(field_8125.gl.COLOR_BUFFER_BIT | field_8125.gl.DEPTH_BUFFER_BIT);
        field_8125.gl.cullFace(field_8125.gl.BACK);
        field_8143 = true;
    }

    // 831 obf: d.egl._nil
    // 831 obf: d.egl.G
    static method_5701(arg0: {
        // 831 obf: d._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_8125.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7433.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_8125.bindTexture(TextureUnits.field_7481, arg0.getColorTexture().getTextureId(), field_8125.gl.TEXTURE_2D);
        field_8125.gl.uniform1i(var1.method_5477(ShaderElement.uColorTexture.id)!, var2);
        field_8125.gl.uniform2f(var1.method_5477(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6259(var1, field_8137, field_8129);
        field_8125.disableDepth();
        field_8125.method_5506();
    }

    // 831 obf: d.egl._nim
    // 831 obf: d.egl.F
    static method_5702(): boolean {
        return field_8142;
    }

    // 831 obf: d.egl._nin
    // 831 obf: d.egl.E
    static method_5703(): boolean {
        return field_8143;
    }

    // 831 obf: d.egl._nio
    // 831 obf: d.egl.D
    static method_5704(arg0: {
        // 831 obf: d._nke
        method_5477: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8125.bindTexture(
            TextureUnits.field_7479,
            (field_8134!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8125.gl.TEXTURE_2D
        );
        field_8125.gl.uniform1i(arg0.method_5477(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 831 obf: d.egl._nip
    // 831 obf: d.egl.C
    static method_5705(arg0: {
        // 831 obf: d._nke
        method_5477: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8125.bindTexture(
            TextureUnits.field_7478,
            (field_8137!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8125.gl.TEXTURE_2D
        );
        field_8125.gl.uniform1i(arg0.method_5477(ShaderElement.uReflectionMap.id), var1);
    }

    // 831 obf: d.egl._niq
    // 831 obf: d.egl.A
    static method_5706(arg0: number, arg1: number): void {
        if (!field_8142) {
            throw new Error('1944 ');
        }
        field_8125.bindOnscreenFramebuffer(null);
        field_8125.gl.cullFace(field_8125.gl.BACK);
        field_8142 = false;
        field_8125.enableDepth();
        method_6268(
            field_8134!.getColorTexture() as {
                // 831 obf: d._gbs
                getTextureId: () => unknown;
            },
            field_8135,
            field_8146 / arg0,
            0
        );
        method_6268(
            field_8135!.getColorTexture() as {
                // 831 obf: d._gbs
                getTextureId: () => unknown;
            },
            field_8134,
            0,
            field_8146 / arg1
        );
        field_8125.disableDepth();
    }

    // 831 obf: d.egl._nis
    // 831 obf: d.egl.y
    static method_5707(): void {
        if (!field_8143) {
            throw new Error('1945 ');
        }
        field_8125.bindOnscreenFramebuffer(null);
        field_8125.gl.cullFace(field_8125.gl.BACK);
        field_8143 = false;
    }

    // 831 obf: d.egl._nit
    // 831 obf: d.egl.v
    static method_5708(): unknown {
        if (field_8134 !== null) {
            return field_8134.getColorTexture();
        }
        return null;
    }

    // 831 obf: d.egl._niv
    // 831 obf: d.egl.s
    static method_5709(): unknown {
        if (field_8137 !== null) {
            return field_8137.getColorTexture();
        }
        return null;
    }
}
