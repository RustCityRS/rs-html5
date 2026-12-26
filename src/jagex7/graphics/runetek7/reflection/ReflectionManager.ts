import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 780 obf: bootstrap.kc.A
let method_4222: () => void;
// 780 obf: bootstrap.kc.H
let method_4223: () => void;
// 780 obf: bootstrap.kc.v
let method_4224: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 780 obf: bootstrap.kc.P
let field_4770: {
    // 780 obf: bootstrap._luh
    method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 780 obf: bootstrap._lqq
    method_934: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 780 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 780 obf: bootstrap._lum
    bindOnscreenFramebuffer: (arg0: { method_574: () => void; method_582: () => void; method_575: () => unknown } | null) => void;

    // 780 obf: bootstrap._ltd
    method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: bootstrap._ltr
    method_569: () => void;

    // 780 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 780 obf: bootstrap._ltq
    method_570: () => void;

    // 780 obf: bootstrap._lun
    method_571: () => void;

    // 780 obf: bootstrap._ltc
    setBlendState: (arg0: boolean) => void;
    // 780 obf: bootstrap._lsg
    field_1068: number;
};
// 780 obf: bootstrap.kc.N
let field_4771: unknown;
// 780 obf: bootstrap.kc.C
const field_4772 = 0;
// 780 obf: bootstrap.kc.O
let field_4773 = 2;
// 780 obf: bootstrap.kc.r
let field_4774: number[] | Float32Array<ArrayBufferLike> | null = null;
// 780 obf: bootstrap.kc.F
let field_4775: WebGLBuffer | null | undefined = undefined;
// 780 obf: bootstrap.kc.D
let field_4776: WebGLBuffer | null | undefined = undefined;
// 780 obf: bootstrap.kc.t
let field_4777: unknown = undefined;
// 780 obf: bootstrap.kc.a
let field_4778 = false;
// 780 obf: bootstrap.kc.J
let field_4779: Framebuffer | null = null;
// 780 obf: bootstrap.kc.K
let field_4780: Framebuffer | null = null;
// 780 obf: bootstrap.kc.L
let field_4781 = false;
// 780 obf: bootstrap.kc.R
let field_4782: Framebuffer | null = null;
// 780 obf: bootstrap.kc.E
let field_4783 = -1;
let field_4784 = -1;

// 780 obf: bootstrap.kc.k
let field_4785 = null;
// 780 obf: bootstrap.kc.p
let field_4786 = null;
// 780 obf: bootstrap.kc.I
let field_4787 = false;
// 780 obf: bootstrap.kc.c
let field_4788 = false;
// 780 obf: bootstrap.kc.i
let field_4789 = 0;

// 780 obf: bootstrap.kc.e
let field_4790 = 0;

// 780 obf: bootstrap.kc.G
let field_4791 = 1;

// 780 obf: bootstrap.kc.A
method_4222 = (): void => {
    method_4223();
    field_4778 = false;
    field_4781 = false;
    field_4783 = field_4784 = -1;
    field_4785 = null;
    field_4786 = null;
};

// 780 obf: bootstrap.kc.H
method_4223 = (): void => {
    if (field_4779 !== null) {
        field_4779.method_582();
        field_4779 = null;
    }
    if (field_4780 !== null) {
        field_4780.method_582();
        field_4780 = null;
    }
    if (field_4782 !== null) {
        field_4782.method_582();
        field_4782 = null;
    }
    if (field_4777 !== undefined) {
        (
            field_4770.method_934() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_4777);
        field_4777 = undefined;
    }
    if (field_4775 !== undefined) {
        field_4770.gl.deleteBuffer(field_4775);
        field_4775 = undefined;
    }
    if (field_4776 !== undefined) {
        field_4770.gl.deleteBuffer(field_4776);
        field_4776 = undefined;
    }
};

// 780 obf: bootstrap.kc.d
const method_4233 = (
    arg0: {
        // 780 obf: bootstrap._esu
        method_573: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.method_555(ShaderType.field_777.id, undefined);
    ShaderManager.method_564(var1, true);
    const var2 = field_4770.bindTexture(TextureUnits.field_808, arg0.method_573(), field_4770.gl.TEXTURE_2D);
    field_4770.gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
    field_4770.gl.uniform2f(var1.method_149(ShaderElement.field_113.id)!, arg2, arg3);
    method_4224(var1, arg1, field_4774);
    field_4770.method_571();
};

// 780 obf: bootstrap.kc.v
method_4224 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_4770.bindOnscreenFramebuffer(arg1 as { method_574: () => void; method_582: () => void; method_575: () => unknown } | null);
    field_4770.method_572(0, 0, field_4783, field_4784);
    field_4770.gl.clear(field_4770.gl.COLOR_BUFFER_BIT);
    field_4770.setBlendState(false);
    (
        field_4770.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_4774) => void) &
            typeof field_4770.gl.uniformMatrix4fv
    )(arg0.method_149(ShaderElement.field_63.id)!, false, field_4774);
    const var1 = field_4770.method_934();
    if (field_4777 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4777);
    } else {
        if (var1 !== undefined) {
            field_4777 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4777);
            field_4770.gl.enableVertexAttribArray(arg0.method_151(ShaderElement.field_182.id));
            field_4770.gl.enableVertexAttribArray(arg0.method_151(ShaderElement.field_189.id));
        }
        field_4770.gl.bindBuffer(field_4770.gl.ARRAY_BUFFER, field_4775!);
        field_4770.gl.bindBuffer(field_4770.gl.ELEMENT_ARRAY_BUFFER, field_4776!);
        field_4770.gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_182.id), 2, field_4770.gl.FLOAT, false, 16, 0);
        field_4770.gl.vertexAttribPointer(arg0.method_151(ShaderElement.field_189.id), 2, field_4770.gl.FLOAT, false, 16, 8);
    }
    field_4770.gl.drawElements(field_4770.field_1068, 6, field_4770.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 780 obf: bootstrap.kc.M
// 780 obf: bootstrap.kc
export class ReflectionManager {
    private constructor() {}

    // 780 obf: bootstrap.kc._hod
    static method_935(): number {
        return field_4783;
    }

    // 780 obf: bootstrap.kc._hof
    static method_936(): number {
        return field_4784;
    }

    // 780 obf: bootstrap.kc._hog
    static method_937(arg0: number): void {
        field_4789 = arg0;
    }

    // 780 obf: bootstrap.kc._hoh
    static method_938(): number {
        return field_4789;
    }

    // 780 obf: bootstrap.kc._hoj
    static method_939(arg0: number): void {
        field_4790 = arg0;
    }

    // 780 obf: bootstrap.kc._hok
    static method_940(): number {
        return field_4790;
    }

    // 780 obf: bootstrap.kc._hom
    static method_941(arg0: number): void {
        field_4791 = arg0;
    }

    // 780 obf: bootstrap.kc._hon
    static method_942(): number {
        return field_4791;
    }

    // 780 obf: bootstrap.kc._hop
    static method_943(arg0: unknown): void {
        field_4773 = parseInt(arg0 as string);
        method_4222();
    }

    // 780 obf: bootstrap.kc._hoq
    static method_944(): number {
        return field_4773;
    }

    // 780 obf: bootstrap.kc._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_934: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: { method_574: () => void; method_582: () => void; method_575: () => unknown } | null) => void;
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_569: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_570: () => void;
            method_571: () => void;
            setBlendState: (arg0: boolean) => void;
            field_1068: number;
        };
    }): void {
        field_4770 = arg0.field_266;
    }

    // 780 obf: bootstrap.kc._hos
    static method_945(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_4773);
        const var2 = Math.floor(arg1 / field_4773);
        if (field_4783 !== var1 || field_4784 !== var2) {
            method_4223();
            field_4783 = var1;
            field_4784 = var2;
            field_4779 = field_4770.method_568(field_4783, field_4784, true, false, false);
            field_4779.method_574();
            field_4780 = field_4770.method_568(field_4783, field_4784, true, false, false);
            field_4780.method_574();
            field_4782 = field_4770.method_568(field_4783, field_4784, true, false, false);
            field_4782.method_574();
            field_4774 = mat4.ortho(0, field_4783, 0, field_4784, 0.1, 5e3, field_4774);
            const var3 = QuadBuffers.method_554(field_4770, 0, 0, field_4783, field_4784);
            field_4775 = var3.field_794;
            field_4776 = var3.field_795;
        }
    }

    // 780 obf: bootstrap.kc._hou
    static readonly method_734: () => void = method_4222;

    // 780 obf: bootstrap.kc._hov
    static method_733(): void {
        field_4778 = true;
    }

    // 780 obf: bootstrap.kc._how
    // 780 obf: bootstrap.kc.z
    static method_732(): boolean {
        return field_4778;
    }

    // 780 obf: bootstrap.kc._hox
    // 780 obf: bootstrap.kc.y
    static method_946(): void {
        field_4770.bindOnscreenFramebuffer(field_4779);
        field_4770.method_572(0, 0, field_4783, field_4784);
        field_4770.gl.clear(field_4770.gl.COLOR_BUFFER_BIT | field_4770.gl.DEPTH_BUFFER_BIT);
        field_4770.gl.cullFace(field_4770.gl.FRONT);
        field_4787 = true;
    }

    // 780 obf: bootstrap.kc._hoy
    // 780 obf: bootstrap.kc.x
    static method_947(): void {
        field_4770.bindOnscreenFramebuffer(field_4782);
        field_4770.method_572(0, 0, field_4783, field_4784);
        field_4770.gl.clear(field_4770.gl.COLOR_BUFFER_BIT | field_4770.gl.DEPTH_BUFFER_BIT);
        field_4770.gl.cullFace(field_4770.gl.BACK);
        field_4788 = true;
    }

    // 780 obf: bootstrap.kc._hpa
    // 780 obf: bootstrap.kc.u
    static method_948(arg0: {
        // 780 obf: bootstrap._egh
        method_575: () => { method_573: () => unknown };
    }): void {
        field_4770.method_569();
        const var1 = ShaderManager.method_555(ShaderType.field_777.id, undefined);
        ShaderManager.method_564(var1, true);
        const var2 = field_4770.bindTexture(TextureUnits.field_808, arg0.method_575().method_573(), field_4770.gl.TEXTURE_2D);
        field_4770.gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
        field_4770.gl.uniform2f(var1.method_149(ShaderElement.field_113.id)!, 0, 0);
        method_4224(var1, field_4782, field_4774);
        field_4770.method_570();
        field_4770.method_571();
    }

    // 780 obf: bootstrap.kc._hpb
    // 780 obf: bootstrap.kc.s
    static method_949(): boolean {
        return field_4787;
    }

    // 780 obf: bootstrap.kc._hpd
    // 780 obf: bootstrap.kc.q
    static method_950(): boolean {
        return field_4788;
    }

    // 780 obf: bootstrap.kc._hpf
    // 780 obf: bootstrap.kc.o
    static method_951(arg0: {
        // 780 obf: bootstrap._tek
        method_149: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4770.bindTexture(TextureUnits.field_806, field_4779!.method_575()!.method_573(), field_4770.gl.TEXTURE_2D);
        field_4770.gl.uniform1i(arg0.method_149(ShaderElement.field_127.id), var1);
    }

    // 780 obf: bootstrap.kc._hpg
    // 780 obf: bootstrap.kc.n
    static method_952(arg0: {
        // 780 obf: bootstrap._tek
        method_149: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4770.bindTexture(TextureUnits.field_805, field_4782!.method_575()!.method_573(), field_4770.gl.TEXTURE_2D);
        field_4770.gl.uniform1i(arg0.method_149(ShaderElement.field_129.id), var1);
    }

    // 780 obf: bootstrap.kc._hpi
    // 780 obf: bootstrap.kc.m
    static method_953(arg0: number, arg1: number): void {
        if (!field_4787) {
            throw new Error('861 ');
        }
        field_4770.bindOnscreenFramebuffer(null);
        field_4770.gl.cullFace(field_4770.gl.BACK);
        field_4787 = false;
        field_4770.method_569();
        method_4233(
            field_4779!.method_575() as {
                // 780 obf: bootstrap._esu
                method_573: () => unknown;
            },
            field_4780,
            field_4791 / arg0,
            0
        );
        method_4233(
            field_4780!.method_575() as {
                // 780 obf: bootstrap._esu
                method_573: () => unknown;
            },
            field_4779,
            0,
            field_4791 / arg1
        );
        field_4770.method_570();
    }

    // 780 obf: bootstrap.kc._hpk
    // 780 obf: bootstrap.kc.j
    static method_954(): void {
        if (!field_4788) {
            throw new Error('862 ');
        }
        field_4770.bindOnscreenFramebuffer(null);
        field_4770.gl.cullFace(field_4770.gl.BACK);
        field_4788 = false;
    }

    // 780 obf: bootstrap.kc._hpl
    // 780 obf: bootstrap.kc.h
    static method_955(): Texture2D | null | undefined {
        if (field_4779 !== null) {
            return field_4779.method_575();
        }
        return null;
    }

    // 780 obf: bootstrap.kc._hpn
    // 780 obf: bootstrap.kc.g
    static method_956(): Texture2D | null | undefined {
        if (field_4782 !== null) {
            return field_4782.method_575();
        }
        return null;
    }
}
