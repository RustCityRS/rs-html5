import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 780 obf: e.egl.P
let method_6014: () => void;
// 780 obf: e.egl.q
let method_6015: () => void;
// 780 obf: e.egl.k
let method_6016: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 780 obf: e.egl.L
let field_7717: {
    // 780 obf: e._dkz
    method_5263: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 780 obf: e._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 780 obf: e.gl
    gl: WebGLRenderingContext;

    // 780 obf: e._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 780 obf: e._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: e._dkf
    enableDepth: () => void;

    // 780 obf: e.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 780 obf: e._dkd
    disableDepth: () => void;

    // 780 obf: e._dle
    method_5264: () => void;

    // 780 obf: e._dkc
    setBlendState: (arg0: boolean) => void;
    // 780 obf: e._szw
    polygonMode: number;
};
// 780 obf: e.egl.J
let field_7718: unknown;
// 780 obf: e.egl.n
const field_7719 = 0;
// 780 obf: e.egl.H
let field_7720 = 2;
// 780 obf: e.egl.j
let field_7721: number[] | Float32Array<ArrayBufferLike> | null = null;
// 780 obf: e.egl.m
let field_7722: WebGLBuffer | null | undefined = undefined;
// 780 obf: e.egl.l
let field_7723: WebGLBuffer | null | undefined = undefined;
// 780 obf: e.egl.x
let field_7724: unknown = undefined;
// 780 obf: e.egl.a
let field_7725 = false;
// 780 obf: e.egl.t
let field_7726: {
    // 780 obf: e._qcr
    incRefCount: () => void;

    // 780 obf: e._qcs
    decRefCount: () => void;

    // 780 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 780 obf: e.egl.u
let field_7727: {
    // 780 obf: e._qcr
    incRefCount: () => void;

    // 780 obf: e._qcs
    decRefCount: () => void;

    // 780 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 780 obf: e.egl.z
let field_7728 = false;
// 780 obf: e.egl.O
let field_7729: {
    // 780 obf: e._qcr
    incRefCount: () => void;

    // 780 obf: e._qcs
    decRefCount: () => void;

    // 780 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 780 obf: e.egl.o
let field_7730 = -1;
let field_7731 = -1;

// 780 obf: e.egl.h
let field_7732 = null;
// 780 obf: e.egl.i
let field_7733 = null;
// 780 obf: e.egl.r
let field_7734 = false;
// 780 obf: e.egl.c
let field_7735 = false;
// 780 obf: e.egl.g
let field_7736 = 0;

// 780 obf: e.egl.e
let field_7737 = 0;

// 780 obf: e.egl.p
let field_7738 = 1;

// 780 obf: e.egl.P
method_6014 = (): void => {
    method_6015();
    field_7725 = false;
    field_7728 = false;
    field_7730 = field_7731 = -1;
    field_7732 = null;
    field_7733 = null;
};

// 780 obf: e.egl.q
method_6015 = (): void => {
    if (field_7726 !== null) {
        field_7726.decRefCount();
        field_7726 = null;
    }
    if (field_7727 !== null) {
        field_7727.decRefCount();
        field_7727 = null;
    }
    if (field_7729 !== null) {
        field_7729.decRefCount();
        field_7729 = null;
    }
    if (field_7724 !== undefined) {
        (
            field_7717.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_7724);
        field_7724 = undefined;
    }
    if (field_7722 !== undefined) {
        field_7717.gl.deleteBuffer(field_7722);
        field_7722 = undefined;
    }
    if (field_7723 !== undefined) {
        field_7717.gl.deleteBuffer(field_7723);
        field_7723 = undefined;
    }
};

// 780 obf: e.egl.d
const method_6025 = (
    arg0: {
        // 780 obf: e._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7022.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_7717.bindTexture(TextureUnits.field_7070, arg0.getTextureId(), field_7717.gl.TEXTURE_2D);
    field_7717.gl.uniform1i(var1.method_5235(ShaderElement.uColorTexture.id)!, var2);
    field_7717.gl.uniform2f(var1.method_5235(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6016(var1, arg1, field_7721);
    field_7717.method_5264();
};

// 780 obf: e.egl.k
method_6016 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_7717.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_7717.setViewport(0, 0, field_7730, field_7731);
    field_7717.gl.clear(field_7717.gl.COLOR_BUFFER_BIT);
    field_7717.setBlendState(false);
    (
        field_7717.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_7721) => void) &
            typeof field_7717.gl.uniformMatrix4fv
    )(arg0.method_5235(ShaderElement.uProjectionMatrix.id)!, false, field_7721);
    const var1 = field_7717.getOESVaoExt();
    if (field_7724 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7724);
    } else {
        if (var1 !== undefined) {
            field_7724 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7724);
            field_7717.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_7717.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_7717.gl.bindBuffer(field_7717.gl.ARRAY_BUFFER, field_7722!);
        field_7717.gl.bindBuffer(field_7717.gl.ELEMENT_ARRAY_BUFFER, field_7723!);
        field_7717.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_7717.gl.FLOAT,
            false,
            16,
            0
        );
        field_7717.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_7717.gl.FLOAT, false, 16, 8);
    }
    field_7717.gl.drawElements(field_7717.polygonMode, 6, field_7717.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 780 obf: e.egl.B
// 780 obf: e.egl
export class ReflectionManager {
    private constructor() {}

    // 780 obf: e.egl._nhn
    static method_5447(): number {
        return field_7730;
    }

    // 780 obf: e.egl._nhp
    static method_5448(): number {
        return field_7731;
    }

    // 780 obf: e.egl._nhq
    static method_5449(arg0: number): void {
        field_7736 = arg0;
    }

    // 780 obf: e.egl._nhr
    static method_5450(): number {
        return field_7736;
    }

    // 780 obf: e.egl._nhs
    static method_5451(arg0: number): void {
        field_7737 = arg0;
    }

    // 780 obf: e.egl._nht
    static method_5452(): number {
        return field_7737;
    }

    // 780 obf: e.egl._nhv
    static method_5453(arg0: number): void {
        field_7738 = arg0;
    }

    // 780 obf: e.egl._nhw
    static method_5454(): number {
        return field_7738;
    }

    // 780 obf: e.egl._nhy
    static method_5455(arg0: unknown): void {
        field_7720 = parseInt(arg0 as string);
        method_6014();
    }

    // 780 obf: e.egl._nhz
    static method_5456(): number {
        return field_7720;
    }

    // 780 obf: e.egl._bg
    static init(arg0: {
        // 780 obf: e._bi
        field_7040: {
            method_5263: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5264: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_7717 = arg0.field_7040;
    }

    // 780 obf: e.egl._nia
    static method_5457(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_7720);
        const var2 = Math.floor(arg1 / field_7720);
        if (field_7730 !== var1 || field_7731 !== var2) {
            method_6015();
            field_7730 = var1;
            field_7731 = var2;
            field_7726 = field_7717.method_5263(field_7730, field_7731, true, false, false) as {
                // 780 obf: e._qcr
                incRefCount: () => void;

                // 780 obf: e._qcs
                decRefCount: () => void;

                // 780 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7726!.incRefCount();
            field_7727 = field_7717.method_5263(field_7730, field_7731, true, false, false) as {
                // 780 obf: e._qcr
                incRefCount: () => void;

                // 780 obf: e._qcs
                decRefCount: () => void;

                // 780 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7727!.incRefCount();
            field_7729 = field_7717.method_5263(field_7730, field_7731, true, false, false) as {
                // 780 obf: e._qcr
                incRefCount: () => void;

                // 780 obf: e._qcs
                decRefCount: () => void;

                // 780 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7729!.incRefCount();
            field_7721 = mat4_.ortho(0, field_7730, 0, field_7731, 0.1, 5e3, field_7721);
            const var3 = QuadBuffers.method_5249(field_7717, 0, 0, field_7730, field_7731);
            field_7722 = var3.field_7050;
            field_7723 = var3.field_7051;
        }
    }

    // 780 obf: e.egl._nic
    static readonly method_5429: () => void = method_6014;

    // 780 obf: e.egl._nie
    static method_5428(): void {
        field_7725 = true;
    }

    // 780 obf: e.egl._nig
    // 780 obf: e.egl.M
    static method_5427(): boolean {
        return field_7725;
    }

    // 780 obf: e.egl._nih
    // 780 obf: e.egl.K
    static method_5458(): void {
        field_7717.bindOnscreenFramebuffer(field_7726);
        field_7717.setViewport(0, 0, field_7730, field_7731);
        field_7717.gl.clear(field_7717.gl.COLOR_BUFFER_BIT | field_7717.gl.DEPTH_BUFFER_BIT);
        field_7717.gl.cullFace(field_7717.gl.FRONT);
        field_7734 = true;
    }

    // 780 obf: e.egl._nij
    // 780 obf: e.egl.I
    static method_5459(): void {
        field_7717.bindOnscreenFramebuffer(field_7729);
        field_7717.setViewport(0, 0, field_7730, field_7731);
        field_7717.gl.clear(field_7717.gl.COLOR_BUFFER_BIT | field_7717.gl.DEPTH_BUFFER_BIT);
        field_7717.gl.cullFace(field_7717.gl.BACK);
        field_7735 = true;
    }

    // 780 obf: e.egl._nil
    // 780 obf: e.egl.G
    static method_5460(arg0: {
        // 780 obf: e._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_7717.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7022.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_7717.bindTexture(TextureUnits.field_7070, arg0.getColorTexture().getTextureId(), field_7717.gl.TEXTURE_2D);
        field_7717.gl.uniform1i(var1.method_5235(ShaderElement.uColorTexture.id)!, var2);
        field_7717.gl.uniform2f(var1.method_5235(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6016(var1, field_7729, field_7721);
        field_7717.disableDepth();
        field_7717.method_5264();
    }

    // 780 obf: e.egl._nim
    // 780 obf: e.egl.F
    static method_5461(): boolean {
        return field_7734;
    }

    // 780 obf: e.egl._nin
    // 780 obf: e.egl.E
    static method_5462(): boolean {
        return field_7735;
    }

    // 780 obf: e.egl._nio
    // 780 obf: e.egl.D
    static method_5463(arg0: {
        // 780 obf: e._nke
        method_5235: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7717.bindTexture(
            TextureUnits.field_7068,
            (field_7726!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7717.gl.TEXTURE_2D
        );
        field_7717.gl.uniform1i(arg0.method_5235(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 780 obf: e.egl._nip
    // 780 obf: e.egl.C
    static method_5464(arg0: {
        // 780 obf: e._nke
        method_5235: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7717.bindTexture(
            TextureUnits.field_7067,
            (field_7729!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7717.gl.TEXTURE_2D
        );
        field_7717.gl.uniform1i(arg0.method_5235(ShaderElement.uReflectionMap.id), var1);
    }

    // 780 obf: e.egl._niq
    // 780 obf: e.egl.A
    static method_5465(arg0: number, arg1: number): void {
        if (!field_7734) {
            throw new Error('1944 ');
        }
        field_7717.bindOnscreenFramebuffer(null);
        field_7717.gl.cullFace(field_7717.gl.BACK);
        field_7734 = false;
        field_7717.enableDepth();
        method_6025(
            field_7726!.getColorTexture() as {
                // 780 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_7727,
            field_7738 / arg0,
            0
        );
        method_6025(
            field_7727!.getColorTexture() as {
                // 780 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_7726,
            0,
            field_7738 / arg1
        );
        field_7717.disableDepth();
    }

    // 780 obf: e.egl._nis
    // 780 obf: e.egl.y
    static method_5466(): void {
        if (!field_7735) {
            throw new Error('1945 ');
        }
        field_7717.bindOnscreenFramebuffer(null);
        field_7717.gl.cullFace(field_7717.gl.BACK);
        field_7735 = false;
    }

    // 780 obf: e.egl._nit
    // 780 obf: e.egl.v
    static method_5467(): unknown {
        if (field_7726 !== null) {
            return field_7726.getColorTexture();
        }
        return null;
    }

    // 780 obf: e.egl._niv
    // 780 obf: e.egl.s
    static method_5468(): unknown {
        if (field_7729 !== null) {
            return field_7729.getColorTexture();
        }
        return null;
    }
}
