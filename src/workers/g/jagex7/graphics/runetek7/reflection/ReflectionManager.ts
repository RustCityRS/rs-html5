import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 822 obf: g.etf.P
let method_7162: () => void;
// 822 obf: g.etf.q
let method_7163: () => void;
// 822 obf: g.etf.k
let method_7164: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 822 obf: g.etf.L
let field_9529: {
    // 822 obf: g._dkz
    method_6473: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 822 obf: g._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 822 obf: g.gl
    gl: WebGLRenderingContext;

    // 822 obf: g._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 822 obf: g._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: g._dkf
    enableDepth: () => void;

    // 822 obf: g.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 822 obf: g._dkd
    disableDepth: () => void;

    // 822 obf: g._dle
    method_6575: () => void;

    // 822 obf: g._dkc
    setBlendState: (arg0: boolean) => void;
    // 822 obf: g._szw
    polygonMode: number;
};
// 822 obf: g.etf.J
let field_9530: unknown;
// 822 obf: g.etf.n
const field_9531 = 0;
// 822 obf: g.etf.H
let field_9532 = 2;
// 822 obf: g.etf.j
let field_9533: number[] | Float32Array<ArrayBufferLike> | null = null;
// 822 obf: g.etf.m
let field_9534: WebGLBuffer | null | undefined = undefined;
// 822 obf: g.etf.l
let field_9535: WebGLBuffer | null | undefined = undefined;
// 822 obf: g.etf.x
let field_9536: unknown = undefined;
// 822 obf: g.etf.a
let field_9537 = false;
// 822 obf: g.etf.t
let field_9538: {
    // 822 obf: g._qcr
    incRefCount: () => void;

    // 822 obf: g._qcs
    decRefCount: () => void;

    // 822 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 822 obf: g.etf.u
let field_9539: {
    // 822 obf: g._qcr
    incRefCount: () => void;

    // 822 obf: g._qcs
    decRefCount: () => void;

    // 822 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 822 obf: g.etf.z
let field_9540 = false;
// 822 obf: g.etf.O
let field_9541: {
    // 822 obf: g._qcr
    incRefCount: () => void;

    // 822 obf: g._qcs
    decRefCount: () => void;

    // 822 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 822 obf: g.etf.o
let field_9542 = -1;
let field_9543 = -1;

// 822 obf: g.etf.h
let field_9544 = null;
// 822 obf: g.etf.i
let field_9545 = null;
// 822 obf: g.etf.r
let field_9546 = false;
// 822 obf: g.etf.c
let field_9547 = false;
// 822 obf: g.etf.g
let field_9548 = 0;

// 822 obf: g.etf.e
let field_9549 = 0;

// 822 obf: g.etf.p
let field_9550 = 1;

// 822 obf: g.etf.P
method_7162 = (): void => {
    method_7163();
    field_9537 = false;
    field_9540 = false;
    field_9542 = field_9543 = -1;
    field_9544 = null;
    field_9545 = null;
};

// 822 obf: g.etf.q
method_7163 = (): void => {
    if (field_9538 !== null) {
        field_9538.decRefCount();
        field_9538 = null;
    }
    if (field_9539 !== null) {
        field_9539.decRefCount();
        field_9539 = null;
    }
    if (field_9541 !== null) {
        field_9541.decRefCount();
        field_9541 = null;
    }
    if (field_9536 !== undefined) {
        (
            field_9529.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_9536);
        field_9536 = undefined;
    }
    if (field_9534 !== undefined) {
        field_9529.gl.deleteBuffer(field_9534);
        field_9534 = undefined;
    }
    if (field_9535 !== undefined) {
        field_9529.gl.deleteBuffer(field_9535);
        field_9535 = undefined;
    }
};

// 822 obf: g.etf.d
const method_7173 = (
    arg0: {
        // 822 obf: g._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_8850.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_9529.bindTexture(TextureUnits.field_8721, arg0.getTextureId(), field_9529.gl.TEXTURE_2D);
    field_9529.gl.uniform1i(var1.method_6523(ShaderElement.uColorTexture.id)!, var2);
    field_9529.gl.uniform2f(var1.method_6523(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_7164(var1, arg1, field_9533);
    field_9529.method_6575();
};

// 822 obf: g.etf.k
method_7164 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_9529.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_9529.setViewport(0, 0, field_9542, field_9543);
    field_9529.gl.clear(field_9529.gl.COLOR_BUFFER_BIT);
    field_9529.setBlendState(false);
    (
        field_9529.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_9533) => void) &
            typeof field_9529.gl.uniformMatrix4fv
    )(arg0.method_6523(ShaderElement.uProjectionMatrix.id)!, false, field_9533);
    const var1 = field_9529.getOESVaoExt();
    if (field_9536 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9536);
    } else {
        if (var1 !== undefined) {
            field_9536 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_9536);
            field_9529.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_9529.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_9529.gl.bindBuffer(field_9529.gl.ARRAY_BUFFER, field_9534!);
        field_9529.gl.bindBuffer(field_9529.gl.ELEMENT_ARRAY_BUFFER, field_9535!);
        field_9529.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_9529.gl.FLOAT,
            false,
            16,
            0
        );
        field_9529.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_9529.gl.FLOAT, false, 16, 8);
    }
    field_9529.gl.drawElements(field_9529.polygonMode, 6, field_9529.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 822 obf: g.etf.B
// 822 obf: g.etf
export class ReflectionManager {
    private constructor() {}

    // 822 obf: g.etf._nhn
    static method_6725(): number {
        return field_9542;
    }

    // 822 obf: g.etf._nhp
    static method_6726(): number {
        return field_9543;
    }

    // 822 obf: g.etf._nhq
    static method_6727(arg0: number): void {
        field_9548 = arg0;
    }

    // 822 obf: g.etf._nhr
    static method_6728(): number {
        return field_9548;
    }

    // 822 obf: g.etf._nhs
    static method_6729(arg0: number): void {
        field_9549 = arg0;
    }

    // 822 obf: g.etf._nht
    static method_6730(): number {
        return field_9549;
    }

    // 822 obf: g.etf._nhv
    static method_6731(arg0: number): void {
        field_9550 = arg0;
    }

    // 822 obf: g.etf._nhw
    static method_6732(): number {
        return field_9550;
    }

    // 822 obf: g.etf._nhy
    static method_6733(arg0: string): void {
        field_9532 = parseInt(arg0);
        method_7162();
    }

    // 822 obf: g.etf._nhz
    static method_6734(): number {
        return field_9532;
    }

    // 822 obf: g.etf._bg
    static init(arg0: {
        // 822 obf: g._bi
        field_8725: {
            method_6473: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_6575: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_9529 = arg0.field_8725;
    }

    // 822 obf: g.etf._nia
    static method_6735(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_9532);
        const var2 = Math.floor(arg1 / field_9532);
        if (field_9542 !== var1 || field_9543 !== var2) {
            method_7163();
            field_9542 = var1;
            field_9543 = var2;
            field_9538 = field_9529.method_6473(field_9542, field_9543, true, false, false) as {
                // 822 obf: g._qcr
                incRefCount: () => void;

                // 822 obf: g._qcs
                decRefCount: () => void;

                // 822 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9538!.incRefCount();
            field_9539 = field_9529.method_6473(field_9542, field_9543, true, false, false) as {
                // 822 obf: g._qcr
                incRefCount: () => void;

                // 822 obf: g._qcs
                decRefCount: () => void;

                // 822 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9539!.incRefCount();
            field_9541 = field_9529.method_6473(field_9542, field_9543, true, false, false) as {
                // 822 obf: g._qcr
                incRefCount: () => void;

                // 822 obf: g._qcs
                decRefCount: () => void;

                // 822 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_9541!.incRefCount();
            field_9533 = mat4_.ortho(0, field_9542, 0, field_9543, 0.1, 5e3, field_9533);
            const var3 = QuadBuffers.method_6573(field_9529, 0, 0, field_9542, field_9543);
            field_9534 = var3.field_8871;
            field_9535 = var3.field_8872;
        }
    }

    // 822 obf: g.etf._nic
    static readonly method_6683: () => void = method_7162;

    // 822 obf: g.etf._nie
    static method_6682(): void {
        field_9537 = true;
    }

    // 822 obf: g.etf._nig
    // 822 obf: g.etf.M
    static method_6681(): boolean {
        return field_9537;
    }

    // 822 obf: g.etf._nih
    // 822 obf: g.etf.K
    static method_6736(): void {
        field_9529.bindOnscreenFramebuffer(field_9538);
        field_9529.setViewport(0, 0, field_9542, field_9543);
        field_9529.gl.clear(field_9529.gl.COLOR_BUFFER_BIT | field_9529.gl.DEPTH_BUFFER_BIT);
        field_9529.gl.cullFace(field_9529.gl.FRONT);
        field_9546 = true;
    }

    // 822 obf: g.etf._nij
    // 822 obf: g.etf.I
    static method_6737(): void {
        field_9529.bindOnscreenFramebuffer(field_9541);
        field_9529.setViewport(0, 0, field_9542, field_9543);
        field_9529.gl.clear(field_9529.gl.COLOR_BUFFER_BIT | field_9529.gl.DEPTH_BUFFER_BIT);
        field_9529.gl.cullFace(field_9529.gl.BACK);
        field_9547 = true;
    }

    // 822 obf: g.etf._nil
    // 822 obf: g.etf.G
    static method_6738(arg0: {
        // 822 obf: g._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_9529.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_8850.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_9529.bindTexture(TextureUnits.field_8721, arg0.getColorTexture().getTextureId(), field_9529.gl.TEXTURE_2D);
        field_9529.gl.uniform1i(var1.method_6523(ShaderElement.uColorTexture.id)!, var2);
        field_9529.gl.uniform2f(var1.method_6523(ShaderElement.uTextureStep.id)!, 0, 0);
        method_7164(var1, field_9541, field_9533);
        field_9529.disableDepth();
        field_9529.method_6575();
    }

    // 822 obf: g.etf._nim
    // 822 obf: g.etf.F
    static method_6739(): boolean {
        return field_9546;
    }

    // 822 obf: g.etf._nin
    // 822 obf: g.etf.E
    static method_6740(): boolean {
        return field_9547;
    }

    // 822 obf: g.etf._nio
    // 822 obf: g.etf.D
    static method_6741(arg0: {
        // 822 obf: g._nke
        method_6523: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9529.bindTexture(
            TextureUnits.field_8718,
            (field_9538!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9529.gl.TEXTURE_2D
        );
        field_9529.gl.uniform1i(arg0.method_6523(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 822 obf: g.etf._nip
    // 822 obf: g.etf.C
    static method_6742(arg0: {
        // 822 obf: g._nke
        method_6523: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_9529.bindTexture(
            TextureUnits.field_8717,
            (field_9541!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_9529.gl.TEXTURE_2D
        );
        field_9529.gl.uniform1i(arg0.method_6523(ShaderElement.uReflectionMap.id), var1);
    }

    // 822 obf: g.etf._niq
    // 822 obf: g.etf.A
    static method_6743(arg0: number, arg1: number): void {
        if (!field_9546) {
            throw new Error('2668 ');
        }
        field_9529.bindOnscreenFramebuffer(null);
        field_9529.gl.cullFace(field_9529.gl.BACK);
        field_9546 = false;
        field_9529.enableDepth();
        method_7173(
            field_9538!.getColorTexture() as {
                // 822 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9539,
            field_9550 / arg0,
            0
        );
        method_7173(
            field_9539!.getColorTexture() as {
                // 822 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_9538,
            0,
            field_9550 / arg1
        );
        field_9529.disableDepth();
    }

    // 822 obf: g.etf._nis
    // 822 obf: g.etf.y
    static method_6744(): void {
        if (!field_9547) {
            throw new Error('2669 ');
        }
        field_9529.bindOnscreenFramebuffer(null);
        field_9529.gl.cullFace(field_9529.gl.BACK);
        field_9547 = false;
    }

    // 822 obf: g.etf._nit
    // 822 obf: g.etf.v
    static method_6745(): unknown {
        if (field_9538 !== null) {
            return field_9538.getColorTexture();
        }
        return null;
    }

    // 822 obf: g.etf._niv
    // 822 obf: g.etf.s
    static method_6746(): unknown {
        if (field_9541 !== null) {
            return field_9541.getColorTexture();
        }
        return null;
    }
}
