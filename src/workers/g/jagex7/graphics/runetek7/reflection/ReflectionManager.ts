import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 783 obf: g.etf.P
let method_6923: () => void;
// 783 obf: g.etf.q
let method_6924: () => void;
// 783 obf: g.etf.k
let method_6925: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 783 obf: g.etf.L
let field_9189: {
    // 783 obf: g._dkz
    method_6234: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 783 obf: g._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 783 obf: g.gl
    gl: WebGLRenderingContext;

    // 783 obf: g._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 783 obf: g._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: g._dkf
    enableDepth: () => void;

    // 783 obf: g.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 783 obf: g._dkd
    disableDepth: () => void;

    // 783 obf: g._dle
    method_6336: () => void;

    // 783 obf: g._dkc
    setBlendState: (arg0: boolean) => void;
    // 783 obf: g._szw
    polygonMode: number;
};
// 783 obf: g.etf.J
let field_9190: unknown;
// 783 obf: g.etf.n
const field_9191 = 0;
// 783 obf: g.etf.H
let field_9192 = 2;
// 783 obf: g.etf.j
let field_9193: number[] | Float32Array<ArrayBufferLike> | null = null;
// 783 obf: g.etf.m
let field_9194: WebGLBuffer | null | undefined = undefined;
// 783 obf: g.etf.l
let field_9195: WebGLBuffer | null | undefined = undefined;
// 783 obf: g.etf.x
let field_9196: unknown = undefined;
// 783 obf: g.etf.a
let field_9197 = false;
// 783 obf: g.etf.t
let field_9198: {
    // 783 obf: g._qcr
    incRefCount: () => void;

    // 783 obf: g._qcs
    decRefCount: () => void;

    // 783 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 783 obf: g.etf.u
let field_9199: {
    // 783 obf: g._qcr
    incRefCount: () => void;

    // 783 obf: g._qcs
    decRefCount: () => void;

    // 783 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 783 obf: g.etf.z
let field_9200 = false;
// 783 obf: g.etf.O
let field_9201: {
    // 783 obf: g._qcr
    incRefCount: () => void;

    // 783 obf: g._qcs
    decRefCount: () => void;

    // 783 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 783 obf: g.etf.o
let field_9202 = -1;
let field_9203 = -1;

// 783 obf: g.etf.h
let field_9204 = null;
// 783 obf: g.etf.i
let field_9205 = null;
// 783 obf: g.etf.r
let field_9206 = false;
// 783 obf: g.etf.c
let field_9207 = false;
// 783 obf: g.etf.g
let field_9208 = 0;

// 783 obf: g.etf.e
let field_9209 = 0;

// 783 obf: g.etf.p
let field_9210 = 1;

// 783 obf: g.etf.P
method_6923 = (): void => {
    method_6924();
    field_9197 = false;
    field_9200 = false;
    field_9202 = field_9203 = -1;
    field_9204 = null;
    field_9205 = null;
};

// 783 obf: g.etf.q
method_6924 = (): void => {
    if (field_9198 !== null) {
        field_9198.decRefCount();
        field_9198 = null;
    }
    if (field_9199 !== null) {
        field_9199.decRefCount();
        field_9199 = null;
    }
    if (field_9201 !== null) {
        field_9201.decRefCount();
        field_9201 = null;
    }
    if (field_9196 !== undefined) {
        (
            field_9189.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_9196);
        field_9196 = undefined;
    }
    if (field_9194 !== undefined) {
        field_9189.gl.deleteBuffer(field_9194);
        field_9194 = undefined;
    }
    if (field_9195 !== undefined) {
        field_9189.gl.deleteBuffer(field_9195);
        field_9195 = undefined;
    }
};

// 783 obf: g.etf.d
const method_6934 = (
    arg0: {
        // 783 obf: g._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_8515.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_9189.bindTexture(TextureUnits.field_8386, arg0.getTextureId(), field_9189.gl.TEXTURE_2D);
    field_9189.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id)!, var2);
    field_9189.gl.uniform2f(var1.method_6284(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6925(var1, arg1, field_9193);
    field_9189.method_6336();
};

// 783 obf: g.etf.k
method_6925 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_9189.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_9189.setViewport(0, 0, field_9202, field_9203);
    field_9189.gl.clear(field_9189.gl.COLOR_BUFFER_BIT);
    field_9189.setBlendState(false);
    (
        field_9189.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_9193) => void) &
            typeof field_9189.gl.uniformMatrix4fv
    )(arg0.method_6284(ShaderElement.uProjectionMatrix.id)!, false, field_9193);
    const var1 = field_9189.getOESVaoExt();
    if (field_9196 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9196);
    } else {
        if (var1 !== undefined) {
            field_9196 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9196);
            field_9189.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_9189.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_9189.gl.bindBuffer(field_9189.gl.ARRAY_BUFFER, field_9194!);
        field_9189.gl.bindBuffer(field_9189.gl.ELEMENT_ARRAY_BUFFER, field_9195!);
        field_9189.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_9189.gl.FLOAT,
            false,
            16,
            0
        );
        field_9189.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_9189.gl.FLOAT, false, 16, 8);
    }
    field_9189.gl.drawElements(field_9189.polygonMode, 6, field_9189.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 783 obf: g.etf.B
// 783 obf: g.etf
export class ReflectionManager {
    private constructor() {}

    // 783 obf: g.etf._nhn
    static method_6486(): number {
        return field_9202;
    }

    // 783 obf: g.etf._nhp
    static method_6487(): number {
        return field_9203;
    }

    // 783 obf: g.etf._nhq
    static method_6488(arg0: number): void {
        field_9208 = arg0;
    }

    // 783 obf: g.etf._nhr
    static method_6489(): number {
        return field_9208;
    }

    // 783 obf: g.etf._nhs
    static method_6490(arg0: number): void {
        field_9209 = arg0;
    }

    // 783 obf: g.etf._nht
    static method_6491(): number {
        return field_9209;
    }

    // 783 obf: g.etf._nhv
    static method_6492(arg0: number): void {
        field_9210 = arg0;
    }

    // 783 obf: g.etf._nhw
    static method_6493(): number {
        return field_9210;
    }

    // 783 obf: g.etf._nhy
    static method_6494(arg0: string): void {
        field_9192 = parseInt(arg0);
        method_6923();
    }

    // 783 obf: g.etf._nhz
    static method_6495(): number {
        return field_9192;
    }

    // 783 obf: g.etf._bg
    static init(arg0: {
        // 783 obf: g._bi
        field_8390: {
            method_6234: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6336: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_9189 = arg0.field_8390;
    }

    // 783 obf: g.etf._nia
    static method_6496(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_9192);
        const var2 = Math.floor(arg1 / field_9192);
        if (field_9202 !== var1 || field_9203 !== var2) {
            method_6924();
            field_9202 = var1;
            field_9203 = var2;
            field_9198 = field_9189.method_6234(field_9202, field_9203, true, false, false) as {
                // 783 obf: g._qcr
                incRefCount: () => void;

                // 783 obf: g._qcs
                decRefCount: () => void;

                // 783 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9198!.incRefCount();
            field_9199 = field_9189.method_6234(field_9202, field_9203, true, false, false) as {
                // 783 obf: g._qcr
                incRefCount: () => void;

                // 783 obf: g._qcs
                decRefCount: () => void;

                // 783 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9199!.incRefCount();
            field_9201 = field_9189.method_6234(field_9202, field_9203, true, false, false) as {
                // 783 obf: g._qcr
                incRefCount: () => void;

                // 783 obf: g._qcs
                decRefCount: () => void;

                // 783 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9201!.incRefCount();
            field_9193 = mat4_.ortho(0, field_9202, 0, field_9203, 0.1, 5e3, field_9193);
            const var3 = QuadBuffers.method_6334(field_9189, 0, 0, field_9202, field_9203);
            field_9194 = var3.field_8536;
            field_9195 = var3.field_8537;
        }
    }

    // 783 obf: g.etf._nic
    static readonly method_6444: () => void = method_6923;

    // 783 obf: g.etf._nie
    static method_6443(): void {
        field_9197 = true;
    }

    // 783 obf: g.etf._nig
    // 783 obf: g.etf.M
    static method_6442(): boolean {
        return field_9197;
    }

    // 783 obf: g.etf._nih
    // 783 obf: g.etf.K
    static method_6497(): void {
        field_9189.bindOnscreenFramebuffer(field_9198);
        field_9189.setViewport(0, 0, field_9202, field_9203);
        field_9189.gl.clear(field_9189.gl.COLOR_BUFFER_BIT | field_9189.gl.DEPTH_BUFFER_BIT);
        field_9189.gl.cullFace(field_9189.gl.FRONT);
        field_9206 = true;
    }

    // 783 obf: g.etf._nij
    // 783 obf: g.etf.I
    static method_6498(): void {
        field_9189.bindOnscreenFramebuffer(field_9201);
        field_9189.setViewport(0, 0, field_9202, field_9203);
        field_9189.gl.clear(field_9189.gl.COLOR_BUFFER_BIT | field_9189.gl.DEPTH_BUFFER_BIT);
        field_9189.gl.cullFace(field_9189.gl.BACK);
        field_9207 = true;
    }

    // 783 obf: g.etf._nil
    // 783 obf: g.etf.G
    static method_6499(arg0: {
        // 783 obf: g._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_9189.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_8515.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_9189.bindTexture(TextureUnits.field_8386, arg0.getColorTexture().getTextureId(), field_9189.gl.TEXTURE_2D);
        field_9189.gl.uniform1i(var1.method_6284(ShaderElement.uColorTexture.id)!, var2);
        field_9189.gl.uniform2f(var1.method_6284(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6925(var1, field_9201, field_9193);
        field_9189.disableDepth();
        field_9189.method_6336();
    }

    // 783 obf: g.etf._nim
    // 783 obf: g.etf.F
    static method_6500(): boolean {
        return field_9206;
    }

    // 783 obf: g.etf._nin
    // 783 obf: g.etf.E
    static method_6501(): boolean {
        return field_9207;
    }

    // 783 obf: g.etf._nio
    // 783 obf: g.etf.D
    static method_6502(arg0: {
        // 783 obf: g._nke
        method_6284: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9189.bindTexture(
            TextureUnits.field_8383,
            (field_9198!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9189.gl.TEXTURE_2D
        );
        field_9189.gl.uniform1i(arg0.method_6284(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 783 obf: g.etf._nip
    // 783 obf: g.etf.C
    static method_6503(arg0: {
        // 783 obf: g._nke
        method_6284: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9189.bindTexture(
            TextureUnits.field_8382,
            (field_9201!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9189.gl.TEXTURE_2D
        );
        field_9189.gl.uniform1i(arg0.method_6284(ShaderElement.uReflectionMap.id), var1);
    }

    // 783 obf: g.etf._niq
    // 783 obf: g.etf.A
    static method_6504(arg0: number, arg1: number): void {
        if (!field_9206) {
            throw new Error('2668 ');
        }
        field_9189.bindOnscreenFramebuffer(null);
        field_9189.gl.cullFace(field_9189.gl.BACK);
        field_9206 = false;
        field_9189.enableDepth();
        method_6934(
            field_9198!.getColorTexture() as {
                // 783 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9199,
            field_9210 / arg0,
            0
        );
        method_6934(
            field_9199!.getColorTexture() as {
                // 783 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9198,
            0,
            field_9210 / arg1
        );
        field_9189.disableDepth();
    }

    // 783 obf: g.etf._nis
    // 783 obf: g.etf.y
    static method_6505(): void {
        if (!field_9207) {
            throw new Error('2669 ');
        }
        field_9189.bindOnscreenFramebuffer(null);
        field_9189.gl.cullFace(field_9189.gl.BACK);
        field_9207 = false;
    }

    // 783 obf: g.etf._nit
    // 783 obf: g.etf.v
    static method_6506(): unknown {
        if (field_9198 !== null) {
            return field_9198.getColorTexture();
        }
        return null;
    }

    // 783 obf: g.etf._niv
    // 783 obf: g.etf.s
    static method_6507(): unknown {
        if (field_9201 !== null) {
            return field_9201.getColorTexture();
        }
        return null;
    }
}
