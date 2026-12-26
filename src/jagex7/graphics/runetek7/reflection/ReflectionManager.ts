import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 789 obf: bootstrap.tk.L
let method_4245: () => void;
// 789 obf: bootstrap.tk.y
let method_4246: () => void;
// 789 obf: bootstrap.tk.j
let method_4247: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 789 obf: bootstrap.tk.P
let field_4655: {
    // 789 obf: bootstrap._lyp
    method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 789 obf: bootstrap._lva
    method_787: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 789 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 789 obf: bootstrap._lyt
    bindOnscreenFramebuffer: (arg0: { method_166: () => void; method_167: () => void; method_518: () => unknown } | null) => void;

    // 789 obf: bootstrap._lxm
    method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: bootstrap._lyd
    method_510: () => void;

    // 789 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 789 obf: bootstrap._lyc
    method_512: () => void;

    // 789 obf: bootstrap._lyv
    method_511: () => void;

    // 789 obf: bootstrap._lxl
    setBlendState: (arg0: boolean) => void;
    // 789 obf: bootstrap._lwq
    field_854: number;
};
// 789 obf: bootstrap.tk.O
let field_4656: unknown;
// 789 obf: bootstrap.tk.n
const field_4657 = 0;
// 789 obf: bootstrap.tk.M
let field_4658 = 2;
// 789 obf: bootstrap.tk.i
let field_4659: number[] | Float32Array<ArrayBufferLike> | null = null;
// 789 obf: bootstrap.tk.m
let field_4660: WebGLBuffer | null | undefined = undefined;
// 789 obf: bootstrap.tk.k
let field_4661: WebGLBuffer | null | undefined = undefined;
// 789 obf: bootstrap.tk.o
let field_4662: unknown = undefined;
// 789 obf: bootstrap.tk.a
let field_4663 = false;
// 789 obf: bootstrap.tk.D
let field_4664: Framebuffer | null = null;
// 789 obf: bootstrap.tk.E
let field_4665: Framebuffer | null = null;
// 789 obf: bootstrap.tk.G
let field_4666 = false;
// 789 obf: bootstrap.tk.R
let field_4667: Framebuffer | null = null;
// 789 obf: bootstrap.tk.q
let field_4668 = -1;
let field_4669 = -1;

// 789 obf: bootstrap.tk.g
let field_4670 = null;
// 789 obf: bootstrap.tk.h
let field_4671 = null;
// 789 obf: bootstrap.tk.z
let field_4672 = false;
// 789 obf: bootstrap.tk.c
let field_4673 = false;
// 789 obf: bootstrap.tk.f
let field_4674 = 0;

// 789 obf: bootstrap.tk.e
let field_4675 = 0;

// 789 obf: bootstrap.tk.x
let field_4676 = 1;

// 789 obf: bootstrap.tk.L
method_4245 = (): void => {
    method_4246();
    field_4663 = false;
    field_4666 = false;
    field_4668 = field_4669 = -1;
    field_4670 = null;
    field_4671 = null;
};

// 789 obf: bootstrap.tk.y
method_4246 = (): void => {
    if (field_4664 !== null) {
        field_4664.method_167();
        field_4664 = null;
    }
    if (field_4665 !== null) {
        field_4665.method_167();
        field_4665 = null;
    }
    if (field_4667 !== null) {
        field_4667.method_167();
        field_4667 = null;
    }
    if (field_4662 !== undefined) {
        (
            field_4655.method_787() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_4662);
        field_4662 = undefined;
    }
    if (field_4660 !== undefined) {
        field_4655.gl.deleteBuffer(field_4660);
        field_4660 = undefined;
    }
    if (field_4661 !== undefined) {
        field_4655.gl.deleteBuffer(field_4661);
        field_4661 = undefined;
    }
};

// 789 obf: bootstrap.tk.d
const method_4256 = (
    arg0: {
        // 789 obf: bootstrap._eup
        method_178: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.getShader(ShaderType.field_671.id, undefined);
    ShaderManager.method_507(var1, true);
    const var2 = field_4655.bindTexture(TextureUnits.field_252, arg0.method_178(), field_4655.gl.TEXTURE_2D);
    field_4655.gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
    field_4655.gl.uniform2f(var1.method_488(ShaderElement.field_390.id)!, arg2, arg3);
    method_4247(var1, arg1, field_4659);
    field_4655.method_511();
};

// 789 obf: bootstrap.tk.j
method_4247 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_4655.bindOnscreenFramebuffer(arg1 as { method_166: () => void; method_167: () => void; method_518: () => unknown } | null);
    field_4655.method_248(0, 0, field_4668, field_4669);
    field_4655.gl.clear(field_4655.gl.COLOR_BUFFER_BIT);
    field_4655.setBlendState(false);
    (
        field_4655.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_4659) => void) &
            typeof field_4655.gl.uniformMatrix4fv
    )(arg0.method_488(ShaderElement.field_340.id)!, false, field_4659);
    const var1 = field_4655.method_787();
    if (field_4662 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4662);
    } else {
        if (var1 !== undefined) {
            field_4662 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4662);
            field_4655.gl.enableVertexAttribArray(arg0.method_490(ShaderElement.field_459.id));
            field_4655.gl.enableVertexAttribArray(arg0.method_490(ShaderElement.field_466.id));
        }
        field_4655.gl.bindBuffer(field_4655.gl.ARRAY_BUFFER, field_4660!);
        field_4655.gl.bindBuffer(field_4655.gl.ELEMENT_ARRAY_BUFFER, field_4661!);
        field_4655.gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_459.id), 2, field_4655.gl.FLOAT, false, 16, 0);
        field_4655.gl.vertexAttribPointer(arg0.method_490(ShaderElement.field_466.id), 2, field_4655.gl.FLOAT, false, 16, 8);
    }
    field_4655.gl.drawElements(field_4655.field_854, 6, field_4655.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 789 obf: bootstrap.tk.H
// 789 obf: bootstrap.tk
export class ReflectionManager {
    private constructor() {}

    // 789 obf: bootstrap.tk._hqb
    static method_788(): number {
        return field_4668;
    }

    // 789 obf: bootstrap.tk._hqc
    static method_789(): number {
        return field_4669;
    }

    // 789 obf: bootstrap.tk._hqd
    static method_790(arg0: number): void {
        field_4674 = arg0;
    }

    // 789 obf: bootstrap.tk._hqf
    static method_791(): number {
        return field_4674;
    }

    // 789 obf: bootstrap.tk._hqh
    static method_792(arg0: number): void {
        field_4675 = arg0;
    }

    // 789 obf: bootstrap.tk._hqi
    static method_793(): number {
        return field_4675;
    }

    // 789 obf: bootstrap.tk._hqk
    static method_794(arg0: number): void {
        field_4676 = arg0;
    }

    // 789 obf: bootstrap.tk._hql
    static method_795(): number {
        return field_4676;
    }

    // 789 obf: bootstrap.tk._hqn
    static method_796(arg0: unknown): void {
        field_4658 = parseInt(arg0 as string);
        method_4245();
    }

    // 789 obf: bootstrap.tk._hqo
    static method_797(): number {
        return field_4658;
    }

    // 789 obf: bootstrap.tk._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_787: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: { method_166: () => void; method_167: () => void; method_518: () => unknown } | null) => void;
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_510: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_512: () => void;
            method_511: () => void;
            setBlendState: (arg0: boolean) => void;
            field_854: number;
        };
    }): void {
        field_4655 = arg0.field_259;
    }

    // 789 obf: bootstrap.tk._hqq
    static method_798(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_4658);
        const var2 = Math.floor(arg1 / field_4658);
        if (field_4668 !== var1 || field_4669 !== var2) {
            method_4246();
            field_4668 = var1;
            field_4669 = var2;
            field_4664 = field_4655.method_188(field_4668, field_4669, true, false, false);
            field_4664.method_166();
            field_4665 = field_4655.method_188(field_4668, field_4669, true, false, false);
            field_4665.method_166();
            field_4667 = field_4655.method_188(field_4668, field_4669, true, false, false);
            field_4667.method_166();
            field_4659 = mat4.ortho(0, field_4668, 0, field_4669, 0.1, 5e3, field_4659);
            const var3 = QuadBuffers.method_499(field_4655, 0, 0, field_4668, field_4669);
            field_4660 = var3.field_704;
            field_4661 = var3.field_705;
        }
    }

    // 789 obf: bootstrap.tk._hqs
    static readonly method_710: () => void = method_4245;

    // 789 obf: bootstrap.tk._hqt
    static method_709(): void {
        field_4663 = true;
    }

    // 789 obf: bootstrap.tk._hqu
    // 789 obf: bootstrap.tk.K
    static method_708(): boolean {
        return field_4663;
    }

    // 789 obf: bootstrap.tk._hqv
    // 789 obf: bootstrap.tk.J
    static method_799(): void {
        field_4655.bindOnscreenFramebuffer(field_4664);
        field_4655.method_248(0, 0, field_4668, field_4669);
        field_4655.gl.clear(field_4655.gl.COLOR_BUFFER_BIT | field_4655.gl.DEPTH_BUFFER_BIT);
        field_4655.gl.cullFace(field_4655.gl.FRONT);
        field_4672 = true;
    }

    // 789 obf: bootstrap.tk._hqx
    // 789 obf: bootstrap.tk.I
    static method_800(): void {
        field_4655.bindOnscreenFramebuffer(field_4667);
        field_4655.method_248(0, 0, field_4668, field_4669);
        field_4655.gl.clear(field_4655.gl.COLOR_BUFFER_BIT | field_4655.gl.DEPTH_BUFFER_BIT);
        field_4655.gl.cullFace(field_4655.gl.BACK);
        field_4673 = true;
    }

    // 789 obf: bootstrap.tk._hqz
    // 789 obf: bootstrap.tk.F
    static method_801(arg0: {
        // 789 obf: bootstrap._eii
        method_518: () => { method_178: () => unknown };
    }): void {
        field_4655.method_510();
        const var1 = ShaderManager.getShader(ShaderType.field_671.id, undefined);
        ShaderManager.method_507(var1, true);
        const var2 = field_4655.bindTexture(TextureUnits.field_252, arg0.method_518().method_178(), field_4655.gl.TEXTURE_2D);
        field_4655.gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
        field_4655.gl.uniform2f(var1.method_488(ShaderElement.field_390.id)!, 0, 0);
        method_4247(var1, field_4667, field_4659);
        field_4655.method_512();
        field_4655.method_511();
    }

    // 789 obf: bootstrap.tk._hrb
    // 789 obf: bootstrap.tk.C
    static method_802(): boolean {
        return field_4672;
    }

    // 789 obf: bootstrap.tk._hrd
    // 789 obf: bootstrap.tk.B
    static method_803(): boolean {
        return field_4673;
    }

    // 789 obf: bootstrap.tk._hre
    // 789 obf: bootstrap.tk.A
    static method_804(arg0: {
        // 789 obf: bootstrap._tqo
        method_488: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4655.bindTexture(TextureUnits.field_248, field_4664!.method_518()!.method_178(), field_4655.gl.TEXTURE_2D);
        field_4655.gl.uniform1i(arg0.method_488(ShaderElement.field_404.id), var1);
    }

    // 789 obf: bootstrap.tk._hrg
    // 789 obf: bootstrap.tk.v
    static method_805(arg0: {
        // 789 obf: bootstrap._tqo
        method_488: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4655.bindTexture(TextureUnits.field_247, field_4667!.method_518()!.method_178(), field_4655.gl.TEXTURE_2D);
        field_4655.gl.uniform1i(arg0.method_488(ShaderElement.field_406.id), var1);
    }

    // 789 obf: bootstrap.tk._hri
    // 789 obf: bootstrap.tk.u
    static method_806(arg0: number, arg1: number): void {
        if (!field_4672) {
            throw new Error('675 ');
        }
        field_4655.bindOnscreenFramebuffer(null);
        field_4655.gl.cullFace(field_4655.gl.BACK);
        field_4672 = false;
        field_4655.method_510();
        method_4256(
            field_4664!.method_518() as {
                // 789 obf: bootstrap._eup
                method_178: () => unknown;
            },
            field_4665,
            field_4676 / arg0,
            0
        );
        method_4256(
            field_4665!.method_518() as {
                // 789 obf: bootstrap._eup
                method_178: () => unknown;
            },
            field_4664,
            0,
            field_4676 / arg1
        );
        field_4655.method_512();
    }

    // 789 obf: bootstrap.tk._hrj
    // 789 obf: bootstrap.tk.t
    static method_807(): void {
        if (!field_4673) {
            throw new Error('676 ');
        }
        field_4655.bindOnscreenFramebuffer(null);
        field_4655.gl.cullFace(field_4655.gl.BACK);
        field_4673 = false;
    }

    // 789 obf: bootstrap.tk._hrl
    // 789 obf: bootstrap.tk.s
    static method_808(): Texture2D | null | undefined {
        if (field_4664 !== null) {
            return field_4664.method_518();
        }
        return null;
    }

    // 789 obf: bootstrap.tk._hrn
    // 789 obf: bootstrap.tk.r
    static method_809(): Texture2D | null | undefined {
        if (field_4667 !== null) {
            return field_4667.method_518();
        }
        return null;
    }
}
