import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 831 obf: f.etf.P
let method_7138: () => void;
// 831 obf: f.etf.q
let method_7139: () => void;
// 831 obf: f.etf.k
let method_7140: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 831 obf: f.etf.L
let field_9572: {
    // 831 obf: f._dkz
    method_6450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 831 obf: f._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 831 obf: f.gl
    gl: WebGLRenderingContext;

    // 831 obf: f._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 831 obf: f._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: f._dkf
    enableDepth: () => void;

    // 831 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 831 obf: f._dkd
    disableDepth: () => void;

    // 831 obf: f._dle
    method_6552: () => void;

    // 831 obf: f._dkc
    setBlendState: (arg0: boolean) => void;
    // 831 obf: f._szw
    polygonMode: number;
};
// 831 obf: f.etf.J
let field_9573: unknown;
// 831 obf: f.etf.n
const field_9574 = 0;
// 831 obf: f.etf.H
let field_9575 = 2;
// 831 obf: f.etf.j
let field_9576: number[] | Float32Array<ArrayBufferLike> | null = null;
// 831 obf: f.etf.m
let field_9577: WebGLBuffer | null | undefined = undefined;
// 831 obf: f.etf.l
let field_9578: WebGLBuffer | null | undefined = undefined;
// 831 obf: f.etf.x
let field_9579: unknown = undefined;
// 831 obf: f.etf.a
let field_9580 = false;
// 831 obf: f.etf.t
let field_9581: {
    // 831 obf: f._qcr
    incRefCount: () => void;

    // 831 obf: f._qcs
    decRefCount: () => void;

    // 831 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 831 obf: f.etf.u
let field_9582: {
    // 831 obf: f._qcr
    incRefCount: () => void;

    // 831 obf: f._qcs
    decRefCount: () => void;

    // 831 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 831 obf: f.etf.z
let field_9583 = false;
// 831 obf: f.etf.O
let field_9584: {
    // 831 obf: f._qcr
    incRefCount: () => void;

    // 831 obf: f._qcs
    decRefCount: () => void;

    // 831 obf: f._fpv
    getColorTexture: () => unknown;
} | null = null;
// 831 obf: f.etf.o
let field_9585 = -1;
let field_9586 = -1;

// 831 obf: f.etf.h
let field_9587 = null;
// 831 obf: f.etf.i
let field_9588 = null;
// 831 obf: f.etf.r
let field_9589 = false;
// 831 obf: f.etf.c
let field_9590 = false;
// 831 obf: f.etf.g
let field_9591 = 0;

// 831 obf: f.etf.e
let field_9592 = 0;

// 831 obf: f.etf.p
let field_9593 = 1;

// 831 obf: f.etf.P
method_7138 = (): void => {
    method_7139();
    field_9580 = false;
    field_9583 = false;
    field_9585 = field_9586 = -1;
    field_9587 = null;
    field_9588 = null;
};

// 831 obf: f.etf.q
method_7139 = (): void => {
    if (field_9581 !== null) {
        field_9581.decRefCount();
        field_9581 = null;
    }
    if (field_9582 !== null) {
        field_9582.decRefCount();
        field_9582 = null;
    }
    if (field_9584 !== null) {
        field_9584.decRefCount();
        field_9584 = null;
    }
    if (field_9579 !== undefined) {
        (
            field_9572.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_9579);
        field_9579 = undefined;
    }
    if (field_9577 !== undefined) {
        field_9572.gl.deleteBuffer(field_9577);
        field_9577 = undefined;
    }
    if (field_9578 !== undefined) {
        field_9572.gl.deleteBuffer(field_9578);
        field_9578 = undefined;
    }
};

// 831 obf: f.etf.d
const method_7149 = (
    arg0: {
        // 831 obf: f._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_8893.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_9572.bindTexture(TextureUnits.field_8766, arg0.getTextureId(), field_9572.gl.TEXTURE_2D);
    field_9572.gl.uniform1i(var1.method_6500(ShaderElement.uColorTexture.id)!, var2);
    field_9572.gl.uniform2f(var1.method_6500(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_7140(var1, arg1, field_9576);
    field_9572.method_6552();
};

// 831 obf: f.etf.k
method_7140 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_9572.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_9572.setViewport(0, 0, field_9585, field_9586);
    field_9572.gl.clear(field_9572.gl.COLOR_BUFFER_BIT);
    field_9572.setBlendState(false);
    (
        field_9572.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_9576) => void) &
            typeof field_9572.gl.uniformMatrix4fv
    )(arg0.method_6500(ShaderElement.uProjectionMatrix.id)!, false, field_9576);
    const var1 = field_9572.getOESVaoExt();
    if (field_9579 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9579);
    } else {
        if (var1 !== undefined) {
            field_9579 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9579);
            field_9572.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_9572.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_9572.gl.bindBuffer(field_9572.gl.ARRAY_BUFFER, field_9577!);
        field_9572.gl.bindBuffer(field_9572.gl.ELEMENT_ARRAY_BUFFER, field_9578!);
        field_9572.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_9572.gl.FLOAT,
            false,
            16,
            0
        );
        field_9572.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_9572.gl.FLOAT, false, 16, 8);
    }
    field_9572.gl.drawElements(field_9572.polygonMode, 6, field_9572.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 831 obf: f.etf.B
// 831 obf: f.etf
export class ReflectionManager {
    private constructor() {}

    // 831 obf: f.etf._nhn
    static method_6701(): number {
        return field_9585;
    }

    // 831 obf: f.etf._nhp
    static method_6702(): number {
        return field_9586;
    }

    // 831 obf: f.etf._nhq
    static method_6703(arg0: number): void {
        field_9591 = arg0;
    }

    // 831 obf: f.etf._nhr
    static method_6704(): number {
        return field_9591;
    }

    // 831 obf: f.etf._nhs
    static method_6705(arg0: number): void {
        field_9592 = arg0;
    }

    // 831 obf: f.etf._nht
    static method_6706(): number {
        return field_9592;
    }

    // 831 obf: f.etf._nhv
    static method_6707(arg0: number): void {
        field_9593 = arg0;
    }

    // 831 obf: f.etf._nhw
    static method_6708(): number {
        return field_9593;
    }

    // 831 obf: f.etf._nhy
    static method_6709(arg0: string): void {
        field_9575 = parseInt(arg0);
        method_7138();
    }

    // 831 obf: f.etf._nhz
    static method_6710(): number {
        return field_9575;
    }

    // 831 obf: f.etf._bg
    static init(arg0: {
        // 831 obf: f._bi
        field_8768: {
            method_6450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6552: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_9572 = arg0.field_8768;
    }

    // 831 obf: f.etf._nia
    static method_6711(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_9575);
        const var2 = Math.floor(arg1 / field_9575);
        if (field_9585 !== var1 || field_9586 !== var2) {
            method_7139();
            field_9585 = var1;
            field_9586 = var2;
            field_9581 = field_9572.method_6450(field_9585, field_9586, true, false, false) as {
                // 831 obf: f._qcr
                incRefCount: () => void;

                // 831 obf: f._qcs
                decRefCount: () => void;

                // 831 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9581!.incRefCount();
            field_9582 = field_9572.method_6450(field_9585, field_9586, true, false, false) as {
                // 831 obf: f._qcr
                incRefCount: () => void;

                // 831 obf: f._qcs
                decRefCount: () => void;

                // 831 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9582!.incRefCount();
            field_9584 = field_9572.method_6450(field_9585, field_9586, true, false, false) as {
                // 831 obf: f._qcr
                incRefCount: () => void;

                // 831 obf: f._qcs
                decRefCount: () => void;

                // 831 obf: f._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9584!.incRefCount();
            field_9576 = mat4_.ortho(0, field_9585, 0, field_9586, 0.1, 5e3, field_9576);
            const var3 = QuadBuffers.method_6550(field_9572, 0, 0, field_9585, field_9586);
            field_9577 = var3.field_8914;
            field_9578 = var3.field_8915;
        }
    }

    // 831 obf: f.etf._nic
    static readonly method_6660: () => void = method_7138;

    // 831 obf: f.etf._nie
    static method_6659(): void {
        field_9580 = true;
    }

    // 831 obf: f.etf._nig
    // 831 obf: f.etf.M
    static method_6658(): boolean {
        return field_9580;
    }

    // 831 obf: f.etf._nih
    // 831 obf: f.etf.K
    static method_6712(): void {
        field_9572.bindOnscreenFramebuffer(field_9581);
        field_9572.setViewport(0, 0, field_9585, field_9586);
        field_9572.gl.clear(field_9572.gl.COLOR_BUFFER_BIT | field_9572.gl.DEPTH_BUFFER_BIT);
        field_9572.gl.cullFace(field_9572.gl.FRONT);
        field_9589 = true;
    }

    // 831 obf: f.etf._nij
    // 831 obf: f.etf.I
    static method_6713(): void {
        field_9572.bindOnscreenFramebuffer(field_9584);
        field_9572.setViewport(0, 0, field_9585, field_9586);
        field_9572.gl.clear(field_9572.gl.COLOR_BUFFER_BIT | field_9572.gl.DEPTH_BUFFER_BIT);
        field_9572.gl.cullFace(field_9572.gl.BACK);
        field_9590 = true;
    }

    // 831 obf: f.etf._nil
    // 831 obf: f.etf.G
    static method_6714(arg0: {
        // 831 obf: f._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_9572.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_8893.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_9572.bindTexture(TextureUnits.field_8766, arg0.getColorTexture().getTextureId(), field_9572.gl.TEXTURE_2D);
        field_9572.gl.uniform1i(var1.method_6500(ShaderElement.uColorTexture.id)!, var2);
        field_9572.gl.uniform2f(var1.method_6500(ShaderElement.uTextureStep.id)!, 0, 0);
        method_7140(var1, field_9584, field_9576);
        field_9572.disableDepth();
        field_9572.method_6552();
    }

    // 831 obf: f.etf._nim
    // 831 obf: f.etf.F
    static method_6715(): boolean {
        return field_9589;
    }

    // 831 obf: f.etf._nin
    // 831 obf: f.etf.E
    static method_6716(): boolean {
        return field_9590;
    }

    // 831 obf: f.etf._nio
    // 831 obf: f.etf.D
    static method_6717(arg0: {
        // 831 obf: f._nke
        method_6500: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9572.bindTexture(
            TextureUnits.field_8763,
            (field_9581!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9572.gl.TEXTURE_2D
        );
        field_9572.gl.uniform1i(arg0.method_6500(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 831 obf: f.etf._nip
    // 831 obf: f.etf.C
    static method_6718(arg0: {
        // 831 obf: f._nke
        method_6500: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9572.bindTexture(
            TextureUnits.field_8762,
            (field_9584!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9572.gl.TEXTURE_2D
        );
        field_9572.gl.uniform1i(arg0.method_6500(ShaderElement.uReflectionMap.id), var1);
    }

    // 831 obf: f.etf._niq
    // 831 obf: f.etf.A
    static method_6719(arg0: number, arg1: number): void {
        if (!field_9589) {
            throw new Error('2668 ');
        }
        field_9572.bindOnscreenFramebuffer(null);
        field_9572.gl.cullFace(field_9572.gl.BACK);
        field_9589 = false;
        field_9572.enableDepth();
        method_7149(
            field_9581!.getColorTexture() as {
                // 831 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_9582,
            field_9593 / arg0,
            0
        );
        method_7149(
            field_9582!.getColorTexture() as {
                // 831 obf: f._gbs
                getTextureId: () => unknown;
            },
            field_9581,
            0,
            field_9593 / arg1
        );
        field_9572.disableDepth();
    }

    // 831 obf: f.etf._nis
    // 831 obf: f.etf.y
    static method_6720(): void {
        if (!field_9590) {
            throw new Error('2669 ');
        }
        field_9572.bindOnscreenFramebuffer(null);
        field_9572.gl.cullFace(field_9572.gl.BACK);
        field_9590 = false;
    }

    // 831 obf: f.etf._nit
    // 831 obf: f.etf.v
    static method_6721(): unknown {
        if (field_9581 !== null) {
            return field_9581.getColorTexture();
        }
        return null;
    }

    // 831 obf: f.etf._niv
    // 831 obf: f.etf.s
    static method_6722(): unknown {
        if (field_9584 !== null) {
            return field_9584.getColorTexture();
        }
        return null;
    }
}
