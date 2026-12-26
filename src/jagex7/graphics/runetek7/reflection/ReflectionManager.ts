import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 822 obf: bootstrap.bhn.C
let method_4242: () => void;
// 822 obf: bootstrap.bhn.I
let method_4243: () => void;
// 822 obf: bootstrap.bhn.A
let method_4244: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 822 obf: bootstrap.bhn.Q
let field_4634: {
    // 822 obf: bootstrap._mei
    method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 822 obf: bootstrap._mak
    method_595: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 822 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 822 obf: bootstrap._meo
    bindOnscreenFramebuffer: (arg0: { method_155: () => void; method_156: () => void; method_379: () => unknown } | null) => void;

    // 822 obf: bootstrap._mdc
    method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: bootstrap._mdv
    method_381: () => void;

    // 822 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 822 obf: bootstrap._mdt
    method_382: () => void;

    // 822 obf: bootstrap._mep
    method_329: () => void;

    // 822 obf: bootstrap._mdb
    setBlendState: (arg0: boolean) => void;
    // 822 obf: bootstrap._mcd
    field_696: number;
};
// 822 obf: bootstrap.bhn.P
let field_4635: unknown;
// 822 obf: bootstrap.bhn.F
const field_4636 = 0;
// 822 obf: bootstrap.bhn.O
let field_4637 = 2;
// 822 obf: bootstrap.bhn.x
let field_4638: number[] | Float32Array<ArrayBufferLike> | null = null;
// 822 obf: bootstrap.bhn.j
let field_4639: WebGLBuffer | null | undefined = undefined;
// 822 obf: bootstrap.bhn.h
let field_4640: WebGLBuffer | null | undefined = undefined;
// 822 obf: bootstrap.bhn.E
let field_4641: unknown = undefined;
// 822 obf: bootstrap.bhn.a
let field_4642 = false;
// 822 obf: bootstrap.bhn.K
let field_4643: Framebuffer | null = null;
// 822 obf: bootstrap.bhn.L
let field_4644: Framebuffer | null = null;
// 822 obf: bootstrap.bhn.M
let field_4645 = false;
// 822 obf: bootstrap.bhn.S
let field_4646: Framebuffer | null = null;
// 822 obf: bootstrap.bhn.G
let field_4647 = -1;
let field_4648 = -1;

// 822 obf: bootstrap.bhn.o
let field_4649 = null;
// 822 obf: bootstrap.bhn.u
let field_4650 = null;
// 822 obf: bootstrap.bhn.J
let field_4651 = false;
// 822 obf: bootstrap.bhn.c
let field_4652 = false;
// 822 obf: bootstrap.bhn.m
let field_4653 = 0;

// 822 obf: bootstrap.bhn.e
let field_4654 = 0;

// 822 obf: bootstrap.bhn.H
let field_4655 = 1;

// 822 obf: bootstrap.bhn.C
method_4242 = (): void => {
    method_4243();
    field_4642 = false;
    field_4645 = false;
    field_4647 = field_4648 = -1;
    field_4649 = null;
    field_4650 = null;
};

// 822 obf: bootstrap.bhn.I
method_4243 = (): void => {
    if (field_4643 !== null) {
        field_4643.method_156();
        field_4643 = null;
    }
    if (field_4644 !== null) {
        field_4644.method_156();
        field_4644 = null;
    }
    if (field_4646 !== null) {
        field_4646.method_156();
        field_4646 = null;
    }
    if (field_4641 !== undefined) {
        (
            field_4634.method_595() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_4641);
        field_4641 = undefined;
    }
    if (field_4639 !== undefined) {
        field_4634.gl.deleteBuffer(field_4639);
        field_4639 = undefined;
    }
    if (field_4640 !== undefined) {
        field_4634.gl.deleteBuffer(field_4640);
        field_4640 = undefined;
    }
};

// 822 obf: bootstrap.bhn.d
const method_4253 = (
    arg0: {
        // 822 obf: bootstrap._exr
        method_165: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_460.id, undefined);
    ShaderManager.method_324(var1, true);
    const var2 = field_4634.bindTexture(TextureUnits.field_225, arg0.method_165(), field_4634.gl.TEXTURE_2D);
    field_4634.gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
    field_4634.gl.uniform2f(var1.method_310(ShaderElement.field_293.id)!, arg2, arg3);
    method_4244(var1, arg1, field_4638);
    field_4634.method_329();
};

// 822 obf: bootstrap.bhn.A
method_4244 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_4634.bindOnscreenFramebuffer(arg1 as { method_155: () => void; method_156: () => void; method_379: () => unknown } | null);
    field_4634.method_380(0, 0, field_4647, field_4648);
    field_4634.gl.clear(field_4634.gl.COLOR_BUFFER_BIT);
    field_4634.setBlendState(false);
    (
        field_4634.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_4638) => void) &
            typeof field_4634.gl.uniformMatrix4fv
    )(arg0.method_310(ShaderElement.field_243.id)!, false, field_4638);
    const var1 = field_4634.method_595();
    if (field_4641 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4641);
    } else {
        if (var1 !== undefined) {
            field_4641 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4641);
            field_4634.gl.enableVertexAttribArray(arg0.method_312(ShaderElement.field_362.id));
            field_4634.gl.enableVertexAttribArray(arg0.method_312(ShaderElement.field_369.id));
        }
        field_4634.gl.bindBuffer(field_4634.gl.ARRAY_BUFFER, field_4639!);
        field_4634.gl.bindBuffer(field_4634.gl.ELEMENT_ARRAY_BUFFER, field_4640!);
        field_4634.gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_362.id), 2, field_4634.gl.FLOAT, false, 16, 0);
        field_4634.gl.vertexAttribPointer(arg0.method_312(ShaderElement.field_369.id), 2, field_4634.gl.FLOAT, false, 16, 8);
    }
    field_4634.gl.drawElements(field_4634.field_696, 6, field_4634.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 822 obf: bootstrap.bhn.N
// 822 obf: bootstrap.bhn
export class ReflectionManager {
    private constructor() {}

    // 822 obf: bootstrap.bhn._hui
    static method_702(): number {
        return field_4647;
    }

    // 822 obf: bootstrap.bhn._huj
    static method_703(): number {
        return field_4648;
    }

    // 822 obf: bootstrap.bhn._hul
    static method_704(arg0: number): void {
        field_4653 = arg0;
    }

    // 822 obf: bootstrap.bhn._hum
    static method_705(): number {
        return field_4653;
    }

    // 822 obf: bootstrap.bhn._huo
    static method_706(arg0: number): void {
        field_4654 = arg0;
    }

    // 822 obf: bootstrap.bhn._huq
    static method_707(): number {
        return field_4654;
    }

    // 822 obf: bootstrap.bhn._hus
    static method_708(arg0: number): void {
        field_4655 = arg0;
    }

    // 822 obf: bootstrap.bhn._huu
    static method_709(): number {
        return field_4655;
    }

    // 822 obf: bootstrap.bhn._huv
    static method_710(arg0: unknown): void {
        field_4637 = parseInt(arg0 as string);
        method_4242();
    }

    // 822 obf: bootstrap.bhn._huw
    static method_711(): number {
        return field_4637;
    }

    // 822 obf: bootstrap.bhn._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_595: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: { method_155: () => void; method_156: () => void; method_379: () => unknown } | null) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_381: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_382: () => void;
            method_329: () => void;
            setBlendState: (arg0: boolean) => void;
            field_696: number;
        };
    }): void {
        field_4634 = arg0.field_236;
    }

    // 822 obf: bootstrap.bhn._huy
    static method_712(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_4637);
        const var2 = Math.floor(arg1 / field_4637);
        if (field_4647 !== var1 || field_4648 !== var2) {
            method_4243();
            field_4647 = var1;
            field_4648 = var2;
            field_4643 = field_4634.method_173(field_4647, field_4648, true, false, false);
            field_4643.method_155();
            field_4644 = field_4634.method_173(field_4647, field_4648, true, false, false);
            field_4644.method_155();
            field_4646 = field_4634.method_173(field_4647, field_4648, true, false, false);
            field_4646.method_155();
            field_4638 = mat4.ortho(0, field_4647, 0, field_4648, 0.1, 5e3, field_4638);
            const var3 = QuadBuffers.method_378(field_4634, 0, 0, field_4647, field_4648);
            field_4639 = var3.field_532;
            field_4640 = var3.field_533;
        }
    }

    // 822 obf: bootstrap.bhn._hva
    static readonly method_537: () => void = method_4242;

    // 822 obf: bootstrap.bhn._hvc
    static method_536(): void {
        field_4642 = true;
    }

    // 822 obf: bootstrap.bhn._hvd
    // 822 obf: bootstrap.bhn.B
    static method_535(): boolean {
        return field_4642;
    }

    // 822 obf: bootstrap.bhn._hvf
    // 822 obf: bootstrap.bhn.z
    static method_713(): void {
        field_4634.bindOnscreenFramebuffer(field_4643);
        field_4634.method_380(0, 0, field_4647, field_4648);
        field_4634.gl.clear(field_4634.gl.COLOR_BUFFER_BIT | field_4634.gl.DEPTH_BUFFER_BIT);
        field_4634.gl.cullFace(field_4634.gl.FRONT);
        field_4651 = true;
    }

    // 822 obf: bootstrap.bhn._hvg
    // 822 obf: bootstrap.bhn.y
    static method_714(): void {
        field_4634.bindOnscreenFramebuffer(field_4646);
        field_4634.method_380(0, 0, field_4647, field_4648);
        field_4634.gl.clear(field_4634.gl.COLOR_BUFFER_BIT | field_4634.gl.DEPTH_BUFFER_BIT);
        field_4634.gl.cullFace(field_4634.gl.BACK);
        field_4652 = true;
    }

    // 822 obf: bootstrap.bhn._hvh
    // 822 obf: bootstrap.bhn.v
    static method_715(arg0: {
        // 822 obf: bootstrap._eky
        method_379: () => { method_165: () => unknown };
    }): void {
        field_4634.method_381();
        const var1 = ShaderManager.getShader(ShaderType.field_460.id, undefined);
        ShaderManager.method_324(var1, true);
        const var2 = field_4634.bindTexture(TextureUnits.field_225, arg0.method_379().method_165(), field_4634.gl.TEXTURE_2D);
        field_4634.gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
        field_4634.gl.uniform2f(var1.method_310(ShaderElement.field_293.id)!, 0, 0);
        method_4244(var1, field_4646, field_4638);
        field_4634.method_382();
        field_4634.method_329();
    }

    // 822 obf: bootstrap.bhn._hvj
    // 822 obf: bootstrap.bhn.t
    static method_716(): boolean {
        return field_4651;
    }

    // 822 obf: bootstrap.bhn._hvk
    // 822 obf: bootstrap.bhn.s
    static method_717(): boolean {
        return field_4652;
    }

    // 822 obf: bootstrap.bhn._hvl
    // 822 obf: bootstrap.bhn.r
    static method_718(arg0: {
        // 822 obf: bootstrap._ufl
        method_310: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4634.bindTexture(TextureUnits.field_222, field_4643!.method_379()!.method_165(), field_4634.gl.TEXTURE_2D);
        field_4634.gl.uniform1i(arg0.method_310(ShaderElement.field_307.id), var1);
    }

    // 822 obf: bootstrap.bhn._hvm
    // 822 obf: bootstrap.bhn.q
    static method_719(arg0: {
        // 822 obf: bootstrap._ufl
        method_310: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4634.bindTexture(TextureUnits.field_221, field_4646!.method_379()!.method_165(), field_4634.gl.TEXTURE_2D);
        field_4634.gl.uniform1i(arg0.method_310(ShaderElement.field_309.id), var1);
    }

    // 822 obf: bootstrap.bhn._hvo
    // 822 obf: bootstrap.bhn.n
    static method_720(arg0: number, arg1: number): void {
        if (!field_4651) {
            throw new Error('983 ');
        }
        field_4634.bindOnscreenFramebuffer(null);
        field_4634.gl.cullFace(field_4634.gl.BACK);
        field_4651 = false;
        field_4634.method_381();
        method_4253(
            field_4643!.method_379() as {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            field_4644,
            field_4655 / arg0,
            0
        );
        method_4253(
            field_4644!.method_379() as {
                // 822 obf: bootstrap._exr
                method_165: () => unknown;
            },
            field_4643,
            0,
            field_4655 / arg1
        );
        field_4634.method_382();
    }

    // 822 obf: bootstrap.bhn._hvq
    // 822 obf: bootstrap.bhn.k
    static method_721(): void {
        if (!field_4652) {
            throw new Error('984 ');
        }
        field_4634.bindOnscreenFramebuffer(null);
        field_4634.gl.cullFace(field_4634.gl.BACK);
        field_4652 = false;
    }

    // 822 obf: bootstrap.bhn._hvs
    // 822 obf: bootstrap.bhn.i
    static method_722(): Texture2D | null | undefined {
        if (field_4643 !== null) {
            return field_4643.method_379();
        }
        return null;
    }

    // 822 obf: bootstrap.bhn._hvu
    // 822 obf: bootstrap.bhn.g
    static method_723(): Texture2D | null | undefined {
        if (field_4646 !== null) {
            return field_4646.method_379();
        }
        return null;
    }
}
