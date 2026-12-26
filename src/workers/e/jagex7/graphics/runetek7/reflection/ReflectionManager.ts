import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4_ } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 822 obf: e.egl.P
let method_6280: () => void;
// 822 obf: e.egl.q
let method_6281: () => void;
// 822 obf: e.egl.k
let method_6282: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 822 obf: e.egl.L
let field_8081: {
    // 822 obf: e._dkz
    method_5528: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;

    // 822 obf: e._diz
    getOESVaoExt: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 822 obf: e.gl
    gl: WebGLRenderingContext;

    // 822 obf: e._dld
    bindOnscreenFramebuffer: (arg0: { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null) => void;

    // 822 obf: e._dkr
    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: e._dkf
    enableDepth: () => void;

    // 822 obf: e.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 822 obf: e._dkd
    disableDepth: () => void;

    // 822 obf: e._dle
    method_5529: () => void;

    // 822 obf: e._dkc
    setBlendState: (arg0: boolean) => void;
    // 822 obf: e._szw
    polygonMode: number;
};
// 822 obf: e.egl.J
let field_8082: unknown;
// 822 obf: e.egl.n
const field_8083 = 0;
// 822 obf: e.egl.H
let field_8084 = 2;
// 822 obf: e.egl.j
let field_8085: number[] | Float32Array<ArrayBufferLike> | null = null;
// 822 obf: e.egl.m
let field_8086: WebGLBuffer | null | undefined = undefined;
// 822 obf: e.egl.l
let field_8087: WebGLBuffer | null | undefined = undefined;
// 822 obf: e.egl.x
let field_8088: unknown = undefined;
// 822 obf: e.egl.a
let field_8089 = false;
// 822 obf: e.egl.t
let field_8090: {
    // 822 obf: e._qcr
    incRefCount: () => void;

    // 822 obf: e._qcs
    decRefCount: () => void;

    // 822 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 822 obf: e.egl.u
let field_8091: {
    // 822 obf: e._qcr
    incRefCount: () => void;

    // 822 obf: e._qcs
    decRefCount: () => void;

    // 822 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 822 obf: e.egl.z
let field_8092 = false;
// 822 obf: e.egl.O
let field_8093: {
    // 822 obf: e._qcr
    incRefCount: () => void;

    // 822 obf: e._qcs
    decRefCount: () => void;

    // 822 obf: e._fpv
    getColorTexture: () => unknown;
} | null = null;
// 822 obf: e.egl.o
let field_8094 = -1;
let field_8095 = -1;

// 822 obf: e.egl.h
let field_8096 = null;
// 822 obf: e.egl.i
let field_8097 = null;
// 822 obf: e.egl.r
let field_8098 = false;
// 822 obf: e.egl.c
let field_8099 = false;
// 822 obf: e.egl.g
let field_8100 = 0;

// 822 obf: e.egl.e
let field_8101 = 0;

// 822 obf: e.egl.p
let field_8102 = 1;

// 822 obf: e.egl.P
method_6280 = (): void => {
    method_6281();
    field_8089 = false;
    field_8092 = false;
    field_8094 = field_8095 = -1;
    field_8096 = null;
    field_8097 = null;
};

// 822 obf: e.egl.q
method_6281 = (): void => {
    if (field_8090 !== null) {
        field_8090.decRefCount();
        field_8090 = null;
    }
    if (field_8091 !== null) {
        field_8091.decRefCount();
        field_8091 = null;
    }
    if (field_8093 !== null) {
        field_8093.decRefCount();
        field_8093 = null;
    }
    if (field_8088 !== undefined) {
        (
            field_8081.getOESVaoExt() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_8088);
        field_8088 = undefined;
    }
    if (field_8086 !== undefined) {
        field_8081.gl.deleteBuffer(field_8086);
        field_8086 = undefined;
    }
    if (field_8087 !== undefined) {
        field_8081.gl.deleteBuffer(field_8087);
        field_8087 = undefined;
    }
};

// 822 obf: e.egl.d
const method_6291 = (
    arg0: {
        // 822 obf: e._gbs
        getTextureId: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_7388.id, undefined);
    ShaderManager.bindShader(var1, true);
    const var2 = field_8081.bindTexture(TextureUnits.field_7437, arg0.getTextureId(), field_8081.gl.TEXTURE_2D);
    field_8081.gl.uniform1i(var1.method_5500(ShaderElement.uColorTexture.id)!, var2);
    field_8081.gl.uniform2f(var1.method_5500(ShaderElement.uTextureStep.id)!, arg2, arg3);
    method_6282(var1, arg1, field_8085);
    field_8081.method_5529();
};

// 822 obf: e.egl.k
method_6282 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_8081.bindOnscreenFramebuffer(arg1 as { incRefCount: () => void; decRefCount: () => void; getColorTexture: () => unknown } | null);
    field_8081.setViewport(0, 0, field_8094, field_8095);
    field_8081.gl.clear(field_8081.gl.COLOR_BUFFER_BIT);
    field_8081.setBlendState(false);
    (
        field_8081.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_8085) => void) &
            typeof field_8081.gl.uniformMatrix4fv
    )(arg0.method_5500(ShaderElement.uProjectionMatrix.id)!, false, field_8085);
    const var1 = field_8081.getOESVaoExt();
    if (field_8088 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8088);
    } else {
        if (var1 !== undefined) {
            field_8088 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_8088);
            field_8081.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
            field_8081.gl.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        field_8081.gl.bindBuffer(field_8081.gl.ARRAY_BUFFER, field_8086!);
        field_8081.gl.bindBuffer(field_8081.gl.ELEMENT_ARRAY_BUFFER, field_8087!);
        field_8081.gl.vertexAttribPointer(
            arg0.getAttributeLocation(ShaderElement.aVertexPosition.id),
            2,
            field_8081.gl.FLOAT,
            false,
            16,
            0
        );
        field_8081.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, field_8081.gl.FLOAT, false, 16, 8);
    }
    field_8081.gl.drawElements(field_8081.polygonMode, 6, field_8081.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 822 obf: e.egl.B
// 822 obf: e.egl
export class ReflectionManager {
    private constructor() {}

    // 822 obf: e.egl._nhn
    static method_5711(): number {
        return field_8094;
    }

    // 822 obf: e.egl._nhp
    static method_5712(): number {
        return field_8095;
    }

    // 822 obf: e.egl._nhq
    static method_5713(arg0: number): void {
        field_8100 = arg0;
    }

    // 822 obf: e.egl._nhr
    static method_5714(): number {
        return field_8100;
    }

    // 822 obf: e.egl._nhs
    static method_5715(arg0: number): void {
        field_8101 = arg0;
    }

    // 822 obf: e.egl._nht
    static method_5716(): number {
        return field_8101;
    }

    // 822 obf: e.egl._nhv
    static method_5717(arg0: number): void {
        field_8102 = arg0;
    }

    // 822 obf: e.egl._nhw
    static method_5718(): number {
        return field_8102;
    }

    // 822 obf: e.egl._nhy
    static method_5719(arg0: unknown): void {
        field_8084 = parseInt(arg0 as string);
        method_6280();
    }

    // 822 obf: e.egl._nhz
    static method_5720(): number {
        return field_8084;
    }

    // 822 obf: e.egl._bg
    static init(arg0: {
        // 822 obf: e._bi
        field_7407: {
            method_5528: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
            method_5529: () => void;
            setBlendState: (arg0: boolean) => void;
            polygonMode: number;
        };
    }): void {
        field_8081 = arg0.field_7407;
    }

    // 822 obf: e.egl._nia
    static method_5721(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_8084);
        const var2 = Math.floor(arg1 / field_8084);
        if (field_8094 !== var1 || field_8095 !== var2) {
            method_6281();
            field_8094 = var1;
            field_8095 = var2;
            field_8090 = field_8081.method_5528(field_8094, field_8095, true, false, false) as {
                // 822 obf: e._qcr
                incRefCount: () => void;

                // 822 obf: e._qcs
                decRefCount: () => void;

                // 822 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8090!.incRefCount();
            field_8091 = field_8081.method_5528(field_8094, field_8095, true, false, false) as {
                // 822 obf: e._qcr
                incRefCount: () => void;

                // 822 obf: e._qcs
                decRefCount: () => void;

                // 822 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8091!.incRefCount();
            field_8093 = field_8081.method_5528(field_8094, field_8095, true, false, false) as {
                // 822 obf: e._qcr
                incRefCount: () => void;

                // 822 obf: e._qcs
                decRefCount: () => void;

                // 822 obf: e._fpv
                getColorTexture: () => unknown;
            } | null;
            field_8093!.incRefCount();
            field_8085 = mat4_.ortho(0, field_8094, 0, field_8095, 0.1, 5e3, field_8085);
            const var3 = QuadBuffers.method_5514(field_8081, 0, 0, field_8094, field_8095);
            field_8086 = var3.field_7417;
            field_8087 = var3.field_7418;
        }
    }

    // 822 obf: e.egl._nic
    static readonly method_5693: () => void = method_6280;

    // 822 obf: e.egl._nie
    static method_5692(): void {
        field_8089 = true;
    }

    // 822 obf: e.egl._nig
    // 822 obf: e.egl.M
    static method_5691(): boolean {
        return field_8089;
    }

    // 822 obf: e.egl._nih
    // 822 obf: e.egl.K
    static method_5722(): void {
        field_8081.bindOnscreenFramebuffer(field_8090);
        field_8081.setViewport(0, 0, field_8094, field_8095);
        field_8081.gl.clear(field_8081.gl.COLOR_BUFFER_BIT | field_8081.gl.DEPTH_BUFFER_BIT);
        field_8081.gl.cullFace(field_8081.gl.FRONT);
        field_8098 = true;
    }

    // 822 obf: e.egl._nij
    // 822 obf: e.egl.I
    static method_5723(): void {
        field_8081.bindOnscreenFramebuffer(field_8093);
        field_8081.setViewport(0, 0, field_8094, field_8095);
        field_8081.gl.clear(field_8081.gl.COLOR_BUFFER_BIT | field_8081.gl.DEPTH_BUFFER_BIT);
        field_8081.gl.cullFace(field_8081.gl.BACK);
        field_8099 = true;
    }

    // 822 obf: e.egl._nil
    // 822 obf: e.egl.G
    static method_5724(arg0: {
        // 822 obf: e._fpv
        getColorTexture: () => { getTextureId: () => unknown };
    }): void {
        field_8081.enableDepth();
        const var1 = ShaderManager.getShader(ShaderType.field_7388.id, undefined);
        ShaderManager.bindShader(var1, true);
        const var2 = field_8081.bindTexture(TextureUnits.field_7437, arg0.getColorTexture().getTextureId(), field_8081.gl.TEXTURE_2D);
        field_8081.gl.uniform1i(var1.method_5500(ShaderElement.uColorTexture.id)!, var2);
        field_8081.gl.uniform2f(var1.method_5500(ShaderElement.uTextureStep.id)!, 0, 0);
        method_6282(var1, field_8093, field_8085);
        field_8081.disableDepth();
        field_8081.method_5529();
    }

    // 822 obf: e.egl._nim
    // 822 obf: e.egl.F
    static method_5725(): boolean {
        return field_8098;
    }

    // 822 obf: e.egl._nin
    // 822 obf: e.egl.E
    static method_5726(): boolean {
        return field_8099;
    }

    // 822 obf: e.egl._nio
    // 822 obf: e.egl.D
    static method_5727(arg0: {
        // 822 obf: e._nke
        method_5500: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8081.bindTexture(
            TextureUnits.field_7435,
            (field_8090!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8081.gl.TEXTURE_2D
        );
        field_8081.gl.uniform1i(arg0.method_5500(ShaderElement.uGlobalEnvironmentMap.id), var1);
    }

    // 822 obf: e.egl._nip
    // 822 obf: e.egl.C
    static method_5728(arg0: {
        // 822 obf: e._nke
        method_5500: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_8081.bindTexture(
            TextureUnits.field_7434,
            (field_8093!.getColorTexture() as { getTextureId: () => unknown }).getTextureId(),
            field_8081.gl.TEXTURE_2D
        );
        field_8081.gl.uniform1i(arg0.method_5500(ShaderElement.uReflectionMap.id), var1);
    }

    // 822 obf: e.egl._niq
    // 822 obf: e.egl.A
    static method_5729(arg0: number, arg1: number): void {
        if (!field_8098) {
            throw new Error('1944 ');
        }
        field_8081.bindOnscreenFramebuffer(null);
        field_8081.gl.cullFace(field_8081.gl.BACK);
        field_8098 = false;
        field_8081.enableDepth();
        method_6291(
            field_8090!.getColorTexture() as {
                // 822 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_8091,
            field_8102 / arg0,
            0
        );
        method_6291(
            field_8091!.getColorTexture() as {
                // 822 obf: e._gbs
                getTextureId: () => unknown;
            },
            field_8090,
            0,
            field_8102 / arg1
        );
        field_8081.disableDepth();
    }

    // 822 obf: e.egl._nis
    // 822 obf: e.egl.y
    static method_5730(): void {
        if (!field_8099) {
            throw new Error('1945 ');
        }
        field_8081.bindOnscreenFramebuffer(null);
        field_8081.gl.cullFace(field_8081.gl.BACK);
        field_8099 = false;
    }

    // 822 obf: e.egl._nit
    // 822 obf: e.egl.v
    static method_5731(): unknown {
        if (field_8090 !== null) {
            return field_8090.getColorTexture();
        }
        return null;
    }

    // 822 obf: e.egl._niv
    // 822 obf: e.egl.s
    static method_5732(): unknown {
        if (field_8093 !== null) {
            return field_8093.getColorTexture();
        }
        return null;
    }
}
