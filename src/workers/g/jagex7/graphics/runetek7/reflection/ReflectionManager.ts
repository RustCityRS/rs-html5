import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 858 obf: g.etf.P
let method_5963: () => void;
// 858 obf: g.etf.q
let method_5964: () => void;
// 858 obf: g.etf.k
let method_5965: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 858 obf: g.etf.L
let field_7786: {
    // 858 obf: g._dkz
    method_5274: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 858 obf: g._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 858 obf: g.gl
    gl: WebGLRenderingContext;

    // 858 obf: g._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 858 obf: g._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: g._dkf
    enableDepth: () => void;

    // 858 obf: g.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 858 obf: g._dkd
    disableDepth: () => void;

    // 858 obf: g._dle
    method_5376: () => void;

    // 858 obf: g._dkc
    setBlendState: (arg0: boolean) => void;
    // 858 obf: g._szw
    polygonMode: number;
};
// 858 obf: g.etf.J
let field_7787: unknown;
// 858 obf: g.etf.n
const field_7788 = 0;
// 858 obf: g.etf.H
let field_7789 = 2;
// 858 obf: g.etf.j
let field_7790: number[] | Float32Array<ArrayBufferLike> | null = null;
// 858 obf: g.etf.m
let field_7791: WebGLBuffer | null | undefined = undefined;
// 858 obf: g.etf.l
let field_7792: WebGLBuffer | null | undefined = undefined;
// 858 obf: g.etf.x
let field_7793: unknown = undefined;
// 858 obf: g.etf.a
let field_7794 = false;
// 858 obf: g.etf.t
let field_7795: {
    // 858 obf: g._qcr
    incRefCount: () => void;

    // 858 obf: g._qcs
    decRefCount: () => void;

    // 858 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 858 obf: g.etf.u
let field_7796: {
    // 858 obf: g._qcr
    incRefCount: () => void;

    // 858 obf: g._qcs
    decRefCount: () => void;

    // 858 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 858 obf: g.etf.z
let field_7797 = false;
// 858 obf: g.etf.O
let field_7798: {
    // 858 obf: g._qcr
    incRefCount: () => void;

    // 858 obf: g._qcs
    decRefCount: () => void;

    // 858 obf: g._fpv
    getColorTexture: () => unknown;
} | null = null;
// 858 obf: g.etf.o
let field_7799 = -1;
let field_7800 = -1;

// 858 obf: g.etf.h
let field_7801 = null;
// 858 obf: g.etf.i
let field_7802 = null;
// 858 obf: g.etf.r
let field_7803 = false;
// 858 obf: g.etf.c
let field_7804 = false;
// 858 obf: g.etf.g
let field_7805 = 0;

// 858 obf: g.etf.e
let field_7806 = 0;

// 858 obf: g.etf.p
let field_7807 = 1;

// 858 obf: g.etf.P
method_5963 = (): void => {
    method_5964();
    field_7794 = false;
    field_7797 = false;
    field_7799 = field_7800 = -1;
    field_7801 = null;
    field_7802 = null;
};

// 858 obf: g.etf.q
method_5964 = (): void => {
    if (field_7795 !== null) {
        field_7795.decRefCount();
        field_7795 = null;
    }
    if (field_7796 !== null) {
        field_7796.decRefCount();
        field_7796 = null;
    }
    if (field_7798 !== null) {
        field_7798.decRefCount();
        field_7798 = null;
    }
    if (field_7793 !== undefined) {
        (
            field_7786.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_7793);
        field_7793 = undefined;
    }
    if (field_7791 !== undefined) {
        field_7786.gl.deleteBuffer(field_7791);
        field_7791 = undefined;
    }
    if (field_7792 !== undefined) {
        field_7786.gl.deleteBuffer(field_7792);
        field_7792 = undefined;
    }
};

// 858 obf: g.etf.d
const method_5974 = (
    arg0: {
        // 858 obf: g._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7107.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_7786.bindTexture(TextureUnits.field_6978, arg0.getTextureId(), field_7786.gl.TEXTURE_2D);
    field_7786.gl.uniform1i(var1.method_5324(ShaderElement.uColorTexture.id)!, var2);
    field_7786.gl.uniform2f(var1.method_5324(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_5965(var1, arg1, field_7790);
    field_7786.method_5376();
};

// 858 obf: g.etf.k
method_5965 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_7786.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_7786.setViewport(0, 0, field_7799, field_7800);
    field_7786.gl.clear(field_7786.gl.COLOR_BUFFER_BIT);
    field_7786.setBlendState(false);
    (
        field_7786.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_7790) => void) &
            typeof field_7786.gl.uniformMatrix4fv
    )(arg0.method_5324(ShaderElement.uProjectionMatrix.id)!, false, field_7790);
    const var1 = field_7786.getOESVaoExt();
    if (field_7793 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7793);
    } else {
        if (var1 !== undefined) {
            field_7793 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_7793);
            field_7786.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_7786.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_7786.gl.bindBuffer(field_7786.gl.ARRAY_BUFFER, field_7791!);
        field_7786.gl.bindBuffer(field_7786.gl.ELEMENT_ARRAY_BUFFER, field_7792!);
        field_7786.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_7786.gl.FLOAT,
            false,
            16,
            0
        );
        field_7786.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_7786.gl.FLOAT, false, 16, 8);
    }
    field_7786.gl.drawElements(field_7786.polygonMode, 6, field_7786.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 858 obf: g.etf.B
// 858 obf: g.etf
export class ReflectionManager {
    private constructor() {}

    // 858 obf: g.etf._nhn
    static method_5526(): number {
        return field_7799;
    }

    // 858 obf: g.etf._nhp
    static method_5527(): number {
        return field_7800;
    }

    // 858 obf: g.etf._nhq
    static method_5528(arg0: number): void {
        field_7805 = arg0;
    }

    // 858 obf: g.etf._nhr
    static method_5529(): number {
        return field_7805;
    }

    // 858 obf: g.etf._nhs
    static method_5530(arg0: number): void {
        field_7806 = arg0;
    }

    // 858 obf: g.etf._nht
    static method_5531(): number {
        return field_7806;
    }

    // 858 obf: g.etf._nhv
    static method_5532(arg0: number): void {
        field_7807 = arg0;
    }

    // 858 obf: g.etf._nhw
    static method_5533(): number {
        return field_7807;
    }

    // 858 obf: g.etf._nhy
    static method_5534(arg0: string): void {
        field_7789 = parseInt(arg0);
        method_5963();
    }

    // 858 obf: g.etf._nhz
    static method_5535(): number {
        return field_7789;
    }

    // 858 obf: g.etf._bg
    static init(arg0: {
        // 858 obf: g._bi
        field_6982: {
            method_5274: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5376: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_7786 = arg0.field_6982;
    }

    // 858 obf: g.etf._nia
    static method_5536(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_7789);
        const var2 = Math.floor(arg1 / field_7789);
        if (field_7799 !== var1 || field_7800 !== var2) {
            method_5964();
            field_7799 = var1;
            field_7800 = var2;
            field_7795 = field_7786.method_5274(field_7799, field_7800, true, false, false) as {
                // 858 obf: g._qcr
                incRefCount: () => void;

                // 858 obf: g._qcs
                decRefCount: () => void;

                // 858 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7795!.incRefCount();
            field_7796 = field_7786.method_5274(field_7799, field_7800, true, false, false) as {
                // 858 obf: g._qcr
                incRefCount: () => void;

                // 858 obf: g._qcs
                decRefCount: () => void;

                // 858 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7796!.incRefCount();
            field_7798 = field_7786.method_5274(field_7799, field_7800, true, false, false) as {
                // 858 obf: g._qcr
                incRefCount: () => void;

                // 858 obf: g._qcs
                decRefCount: () => void;

                // 858 obf: g._fpv
                getColorTexture: () => unknown;
            } | null;
            field_7798!.incRefCount();
            field_7790 = mat4_.ortho(0, field_7799, 0, field_7800, 0.1, 5e3, field_7790);
            const var3 = QuadBuffers.method_5374(field_7786, 0, 0, field_7799, field_7800);
            field_7791 = var3.field_7128;
            field_7792 = var3.field_7129;
        }
    }

    // 858 obf: g.etf._nic
    static readonly method_5484: () => void = method_5963;

    // 858 obf: g.etf._nie
    static method_5483(): void {
        field_7794 = true;
    }

    // 858 obf: g.etf._nig
    // 858 obf: g.etf.M
    static method_5482(): boolean {
        return field_7794;
    }

    // 858 obf: g.etf._nih
    // 858 obf: g.etf.K
    static method_5537(): void {
        field_7786.bindOnscreenFramebuffer(field_7795);
        field_7786.setViewport(0, 0, field_7799, field_7800);
        field_7786.gl.clear(field_7786.gl.COLOR_BUFFER_BIT | field_7786.gl.DEPTH_BUFFER_BIT);
        field_7786.gl.cullFace(field_7786.gl.FRONT);
        field_7803 = true;
    }

    // 858 obf: g.etf._nij
    // 858 obf: g.etf.I
    static method_5538(): void {
        field_7786.bindOnscreenFramebuffer(field_7798);
        field_7786.setViewport(0, 0, field_7799, field_7800);
        field_7786.gl.clear(field_7786.gl.COLOR_BUFFER_BIT | field_7786.gl.DEPTH_BUFFER_BIT);
        field_7786.gl.cullFace(field_7786.gl.BACK);
        field_7804 = true;
    }

    // 858 obf: g.etf._nil
    // 858 obf: g.etf.G
    static method_5539(arg0: {
        // 858 obf: g._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_7786.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7107.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_7786.bindTexture(TextureUnits.field_6978, arg0.getColorTexture().getTextureId(), field_7786.gl.TEXTURE_2D);
        field_7786.gl.uniform1i(var1.method_5324(ShaderElement.uColorTexture.id)!, var2);
        field_7786.gl.uniform2f(var1.method_5324(ShaderElement.uTextureStep.id)!, 0, 0);
        method_5965(var1, field_7798, field_7790);
        field_7786.disableDepth();
        field_7786.method_5376();
    }

    // 858 obf: g.etf._nim
    // 858 obf: g.etf.F
    static method_5540(): boolean {
        return field_7803;
    }

    // 858 obf: g.etf._nin
    // 858 obf: g.etf.E
    static method_5541(): boolean {
        return field_7804;
    }

    // 858 obf: g.etf._nio
    // 858 obf: g.etf.D
    static method_5542(arg0: {
        // 858 obf: g._nke
        method_5324: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7786.bindTexture(
            TextureUnits.field_6975,
            (field_7795!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7786.gl.TEXTURE_2D
        );
        field_7786.gl.uniform1i(arg0.method_5324(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 858 obf: g.etf._nip
    // 858 obf: g.etf.C
    static method_5543(arg0: {
        // 858 obf: g._nke
        method_5324: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_7786.bindTexture(
            TextureUnits.field_6974,
            (field_7798!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_7786.gl.TEXTURE_2D
        );
        field_7786.gl.uniform1i(arg0.method_5324(ShaderElement.uReflectionMap.id), var1);
    }

    // 858 obf: g.etf._niq
    // 858 obf: g.etf.A
    static method_5544(arg0: number, arg1: number): void {
        if (!field_7803) {
            throw new Error('2668 ');
        }
        field_7786.bindOnscreenFramebuffer(null);
        field_7786.gl.cullFace(field_7786.gl.BACK);
        field_7803 = false;
        field_7786.enableDepth();
        method_5974(
            field_7795!.getColorTexture() as {
                // 858 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_7796,
            field_7807 / arg0,
            0
        );
        method_5974(
            field_7796!.getColorTexture() as {
                // 858 obf: g._gbs
                getTextureId: () => unknown;
            },
            field_7795,
            0,
            field_7807 / arg1
        );
        field_7786.disableDepth();
    }

    // 858 obf: g.etf._nis
    // 858 obf: g.etf.y
    static method_5545(): void {
        if (!field_7804) {
            throw new Error('2669 ');
        }
        field_7786.bindOnscreenFramebuffer(null);
        field_7786.gl.cullFace(field_7786.gl.BACK);
        field_7804 = false;
    }

    // 858 obf: g.etf._nit
    // 858 obf: g.etf.v
    static method_5546(): unknown {
        if (field_7795 !== null) {
            return field_7795.getColorTexture();
        }
        return null;
    }

    // 858 obf: g.etf._niv
    // 858 obf: g.etf.s
    static method_5547(): unknown {
        if (field_7798 !== null) {
            return field_7798.getColorTexture();
        }
        return null;
    }
}
