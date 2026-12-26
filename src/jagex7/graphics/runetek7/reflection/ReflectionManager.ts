import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { QuadBuffers } from '../renderer/QuadBuffers';

// 783 obf: bootstrap.bqd.H
let method_4226: () => void;
// 783 obf: bootstrap.bqd.G
let method_4227: () => void;
// 783 obf: bootstrap.bqd.k
let method_4228: (arg0: GLProgram, arg1: unknown, arg2?: unknown) => void;

// 783 obf: bootstrap.bqd.Q
let field_4711: {
    // 783 obf: bootstrap._ltw
    method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 783 obf: bootstrap._lqb
    method_925: () =>
        | { deleteVertexArrayOES: (arg0: undefined) => void }
        | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
    // 783 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 783 obf: bootstrap._lty
    bindOnscreenFramebuffer: (arg0: { method_65: () => void; method_66: () => void; method_718: () => unknown } | null) => void;

    // 783 obf: bootstrap._lsm
    method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: bootstrap._ltf
    method_711: () => void;

    // 783 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 783 obf: bootstrap._ltd
    method_712: () => void;

    // 783 obf: bootstrap._lua
    method_713: () => void;

    // 783 obf: bootstrap._lsk
    setBlendState: (arg0: boolean) => void;
    // 783 obf: bootstrap._lro
    field_1178: number;
};
// 783 obf: bootstrap.bqd.P
let field_4712: unknown;
// 783 obf: bootstrap.bqd.s
const field_4713 = 0;
// 783 obf: bootstrap.bqd.O
let field_4714 = 2;
// 783 obf: bootstrap.bqd.j
let field_4715: number[] | Float32Array<ArrayBufferLike> | null = null;
// 783 obf: bootstrap.bqd.x
let field_4716: WebGLBuffer | null | undefined = undefined;
// 783 obf: bootstrap.bqd.t
let field_4717: WebGLBuffer | null | undefined = undefined;
// 783 obf: bootstrap.bqd.u
let field_4718: unknown = undefined;
// 783 obf: bootstrap.bqd.a
let field_4719 = false;
// 783 obf: bootstrap.bqd.K
let field_4720: Framebuffer | null = null;
// 783 obf: bootstrap.bqd.L
let field_4721: Framebuffer | null = null;
// 783 obf: bootstrap.bqd.M
let field_4722 = false;
// 783 obf: bootstrap.bqd.S
let field_4723: Framebuffer | null = null;
// 783 obf: bootstrap.bqd.v
let field_4724 = -1;
let field_4725 = -1;

// 783 obf: bootstrap.bqd.h
let field_4726 = null;
// 783 obf: bootstrap.bqd.i
let field_4727 = null;
// 783 obf: bootstrap.bqd.I
let field_4728 = false;
// 783 obf: bootstrap.bqd.c
let field_4729 = false;
// 783 obf: bootstrap.bqd.g
let field_4730 = 0;

// 783 obf: bootstrap.bqd.e
let field_4731 = 0;

// 783 obf: bootstrap.bqd.F
let field_4732 = 1;

// 783 obf: bootstrap.bqd.H
method_4226 = (): void => {
    method_4227();
    field_4719 = false;
    field_4722 = false;
    field_4724 = field_4725 = -1;
    field_4726 = null;
    field_4727 = null;
};

// 783 obf: bootstrap.bqd.G
method_4227 = (): void => {
    if (field_4720 !== null) {
        field_4720.method_66();
        field_4720 = null;
    }
    if (field_4721 !== null) {
        field_4721.method_66();
        field_4721 = null;
    }
    if (field_4723 !== null) {
        field_4723.method_66();
        field_4723 = null;
    }
    if (field_4718 !== undefined) {
        (
            field_4711.method_925() as (
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown }
            ) & { deleteVertexArrayOES: (arg0: unknown) => void }
        ).deleteVertexArrayOES(field_4718);
        field_4718 = undefined;
    }
    if (field_4716 !== undefined) {
        field_4711.gl.deleteBuffer(field_4716);
        field_4716 = undefined;
    }
    if (field_4717 !== undefined) {
        field_4711.gl.deleteBuffer(field_4717);
        field_4717 = undefined;
    }
};

// 783 obf: bootstrap.bqd.d
const method_4237 = (
    arg0: {
        // 783 obf: bootstrap._esf
        method_180: () => unknown;
    },
    arg1: unknown,
    arg2: number,
    arg3: number
): void => {
    const var1 = ShaderManager.method_682(ShaderType.field_889.id, undefined);
    ShaderManager.method_695(var1, true);
    const var2 = field_4711.bindTexture(TextureUnits.field_152, arg0.method_180(), field_4711.gl.TEXTURE_2D);
    field_4711.gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
    field_4711.gl.uniform2f(var1.method_658(ShaderElement.field_279.id)!, arg2, arg3);
    method_4228(var1, arg1, field_4715);
    field_4711.method_713();
};

// 783 obf: bootstrap.bqd.k
method_4228 = (arg0: GLProgram, arg1: unknown, arg2?: unknown): void => {
    field_4711.bindOnscreenFramebuffer(arg1 as { method_65: () => void; method_66: () => void; method_718: () => unknown } | null);
    field_4711.method_710(0, 0, field_4724, field_4725);
    field_4711.gl.clear(field_4711.gl.COLOR_BUFFER_BIT);
    field_4711.setBlendState(false);
    (
        field_4711.gl.uniformMatrix4fv as ((arg0: {}, arg1: boolean, arg2: typeof field_4715) => void) &
            typeof field_4711.gl.uniformMatrix4fv
    )(arg0.method_658(ShaderElement.field_229.id)!, false, field_4715);
    const var1 = field_4711.method_925();
    if (field_4718 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4718);
    } else {
        if (var1 !== undefined) {
            field_4718 = (var1 as typeof var1 & { createVertexArrayOES: () => unknown }).createVertexArrayOES();
            (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(field_4718);
            field_4711.gl.enableVertexAttribArray(arg0.method_660(ShaderElement.field_348.id));
            field_4711.gl.enableVertexAttribArray(arg0.method_660(ShaderElement.field_355.id));
        }
        field_4711.gl.bindBuffer(field_4711.gl.ARRAY_BUFFER, field_4716!);
        field_4711.gl.bindBuffer(field_4711.gl.ELEMENT_ARRAY_BUFFER, field_4717!);
        field_4711.gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_348.id), 2, field_4711.gl.FLOAT, false, 16, 0);
        field_4711.gl.vertexAttribPointer(arg0.method_660(ShaderElement.field_355.id), 2, field_4711.gl.FLOAT, false, 16, 8);
    }
    field_4711.gl.drawElements(field_4711.field_1178, 6, field_4711.gl.UNSIGNED_SHORT, 0);
    if (var1 !== undefined) {
        (var1 as typeof var1 & { bindVertexArrayOES: (arg0: unknown) => void }).bindVertexArrayOES(null);
    }
};

// 783 obf: bootstrap.bqd.N
// 783 obf: bootstrap.bqd
export class ReflectionManager {
    private constructor() {}

    // 783 obf: bootstrap.bqd._hnj
    static method_926(): number {
        return field_4724;
    }

    // 783 obf: bootstrap.bqd._hnl
    static method_927(): number {
        return field_4725;
    }

    // 783 obf: bootstrap.bqd._hnm
    static method_928(arg0: number): void {
        field_4730 = arg0;
    }

    // 783 obf: bootstrap.bqd._hno
    static method_929(): number {
        return field_4730;
    }

    // 783 obf: bootstrap.bqd._hnp
    static method_930(arg0: number): void {
        field_4731 = arg0;
    }

    // 783 obf: bootstrap.bqd._hnr
    static method_931(): number {
        return field_4731;
    }

    // 783 obf: bootstrap.bqd._hnt
    static method_932(arg0: number): void {
        field_4732 = arg0;
    }

    // 783 obf: bootstrap.bqd._hnv
    static method_933(): number {
        return field_4732;
    }

    // 783 obf: bootstrap.bqd._hnx
    static method_934(arg0: unknown): void {
        field_4714 = parseInt(arg0 as string);
        method_4226();
    }

    // 783 obf: bootstrap.bqd._hnz
    static method_935(): number {
        return field_4714;
    }

    // 783 obf: bootstrap.bqd._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_925: () =>
                | { deleteVertexArrayOES: (arg0: undefined) => void }
                | { bindVertexArrayOES: (arg0: null | undefined) => void; createVertexArrayOES: () => unknown };
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: { method_65: () => void; method_66: () => void; method_718: () => unknown } | null) => void;
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_711: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            method_712: () => void;
            method_713: () => void;
            setBlendState: (arg0: boolean) => void;
            field_1178: number;
        };
    }): void {
        field_4711 = arg0.field_159;
    }

    // 783 obf: bootstrap.bqd._hob
    static method_936(arg0: number, arg1: number): void {
        const var1 = Math.floor(arg0 / field_4714);
        const var2 = Math.floor(arg1 / field_4714);
        if (field_4724 !== var1 || field_4725 !== var2) {
            method_4227();
            field_4724 = var1;
            field_4725 = var2;
            field_4720 = field_4711.method_709(field_4724, field_4725, true, false, false);
            field_4720.method_65();
            field_4721 = field_4711.method_709(field_4724, field_4725, true, false, false);
            field_4721.method_65();
            field_4723 = field_4711.method_709(field_4724, field_4725, true, false, false);
            field_4723.method_65();
            field_4715 = mat4.ortho(0, field_4724, 0, field_4725, 0.1, 5e3, field_4715);
            const var3 = QuadBuffers.method_681(field_4711, 0, 0, field_4724, field_4725);
            field_4716 = var3.field_903;
            field_4717 = var3.field_904;
        }
    }

    // 783 obf: bootstrap.bqd._hod
    static readonly method_937: () => void = method_4226;

    // 783 obf: bootstrap.bqd._hoe
    static method_938(): void {
        field_4719 = true;
    }

    // 783 obf: bootstrap.bqd._hof
    // 783 obf: bootstrap.bqd.E
    static method_939(): boolean {
        return field_4719;
    }

    // 783 obf: bootstrap.bqd._hoh
    // 783 obf: bootstrap.bqd.D
    static method_940(): void {
        field_4711.bindOnscreenFramebuffer(field_4720);
        field_4711.method_710(0, 0, field_4724, field_4725);
        field_4711.gl.clear(field_4711.gl.COLOR_BUFFER_BIT | field_4711.gl.DEPTH_BUFFER_BIT);
        field_4711.gl.cullFace(field_4711.gl.FRONT);
        field_4728 = true;
    }

    // 783 obf: bootstrap.bqd._hoj
    // 783 obf: bootstrap.bqd.C
    static method_941(): void {
        field_4711.bindOnscreenFramebuffer(field_4723);
        field_4711.method_710(0, 0, field_4724, field_4725);
        field_4711.gl.clear(field_4711.gl.COLOR_BUFFER_BIT | field_4711.gl.DEPTH_BUFFER_BIT);
        field_4711.gl.cullFace(field_4711.gl.BACK);
        field_4729 = true;
    }

    // 783 obf: bootstrap.bqd._hok
    // 783 obf: bootstrap.bqd.B
    static method_942(arg0: {
        // 783 obf: bootstrap._efv
        method_718: () => { method_180: () => unknown };
    }): void {
        field_4711.method_711();
        const var1 = ShaderManager.method_682(ShaderType.field_889.id, undefined);
        ShaderManager.method_695(var1, true);
        const var2 = field_4711.bindTexture(TextureUnits.field_152, arg0.method_718().method_180(), field_4711.gl.TEXTURE_2D);
        field_4711.gl.uniform1i(var1.method_658(ShaderElement.field_276.id)!, var2);
        field_4711.gl.uniform2f(var1.method_658(ShaderElement.field_279.id)!, 0, 0);
        method_4228(var1, field_4723, field_4715);
        field_4711.method_712();
        field_4711.method_713();
    }

    // 783 obf: bootstrap.bqd._hol
    // 783 obf: bootstrap.bqd.A
    static method_943(): boolean {
        return field_4728;
    }

    // 783 obf: bootstrap.bqd._hon
    // 783 obf: bootstrap.bqd.z
    static method_944(): boolean {
        return field_4729;
    }

    // 783 obf: bootstrap.bqd._hoo
    // 783 obf: bootstrap.bqd.y
    static method_945(arg0: {
        // 783 obf: bootstrap._tfq
        method_658: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4711.bindTexture(TextureUnits.field_148, field_4720!.method_718()!.method_180(), field_4711.gl.TEXTURE_2D);
        field_4711.gl.uniform1i(arg0.method_658(ShaderElement.field_293.id), var1);
    }

    // 783 obf: bootstrap.bqd._hoq
    // 783 obf: bootstrap.bqd.r
    static method_946(arg0: {
        // 783 obf: bootstrap._tfq
        method_658: (arg0: number) => WebGLUniformLocation | null;
    }): void {
        const var1 = field_4711.bindTexture(TextureUnits.field_147, field_4723!.method_718()!.method_180(), field_4711.gl.TEXTURE_2D);
        field_4711.gl.uniform1i(arg0.method_658(ShaderElement.field_295.id), var1);
    }

    // 783 obf: bootstrap.bqd._hos
    // 783 obf: bootstrap.bqd.q
    static method_947(arg0: number, arg1: number): void {
        if (!field_4728) {
            throw new Error('1137 ');
        }
        field_4711.bindOnscreenFramebuffer(null);
        field_4711.gl.cullFace(field_4711.gl.BACK);
        field_4728 = false;
        field_4711.method_711();
        method_4237(
            field_4720!.method_718() as {
                // 783 obf: bootstrap._esf
                method_180: () => unknown;
            },
            field_4721,
            field_4732 / arg0,
            0
        );
        method_4237(
            field_4721!.method_718() as {
                // 783 obf: bootstrap._esf
                method_180: () => unknown;
            },
            field_4720,
            0,
            field_4732 / arg1
        );
        field_4711.method_712();
    }

    // 783 obf: bootstrap.bqd._hot
    // 783 obf: bootstrap.bqd.o
    static method_948(): void {
        if (!field_4729) {
            throw new Error('1138 ');
        }
        field_4711.bindOnscreenFramebuffer(null);
        field_4711.gl.cullFace(field_4711.gl.BACK);
        field_4729 = false;
    }

    // 783 obf: bootstrap.bqd._hov
    // 783 obf: bootstrap.bqd.n
    static method_949(): Texture2D | null | undefined {
        if (field_4720 !== null) {
            return field_4720.method_718();
        }
        return null;
    }

    // 783 obf: bootstrap.bqd._hox
    // 783 obf: bootstrap.bqd.m
    static method_950(): Texture2D | null | undefined {
        if (field_4723 !== null) {
            return field_4723.method_718();
        }
        return null;
    }
}
