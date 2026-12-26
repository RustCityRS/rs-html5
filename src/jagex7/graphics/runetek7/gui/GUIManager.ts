import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_84 } from '../../../unidentified/class_84';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';

// 855 obf: bootstrap.dk.av
let method_4241: () => void;
// 855 obf: bootstrap.dk.n
let method_4242: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    arg9: Texture2D | undefined,
    arg10: boolean,
    arg11: boolean
) => void;
// 855 obf: bootstrap.dk.K
let method_4243: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: unknown,
    arg10: unknown,
    arg11: unknown,
    arg12: unknown,
    arg13: Texture2D,
    arg14: boolean
) => void;
// 855 obf: bootstrap.dk.ar
let method_4244: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 855 obf: bootstrap.dk.ak
let method_4245: (
    arg0: number[],
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: Texture2D | undefined,
    arg8: boolean
) => void;
// 855 obf: bootstrap.dk.ah
let method_4246: () => void;
// 855 obf: bootstrap.dk.A
let method_4247: () => void;
// 855 obf: bootstrap.dk.m
let method_4248: () => void;

// Candidate method: _bg = init

// 855 obf: bootstrap.dk.V
const field_4594 = false;
// 855 obf: bootstrap.dk.ax
// 855 obf: bootstrap.dk
export const GUIManager = new class_84() as class_84 & {
    field_803: number;
    field_804: number;
    field_805: number;
};
// 855 obf: bootstrap.dk.P
let field_4596: {
    // 855 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 855 obf: bootstrap._hpf
    method_487: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 855 obf: bootstrap._miq
    method_488: (arg0: Float32Array) => void;

    // 855 obf: bootstrap._mhw
    getCanvasHeight: () => number;

    // 855 obf: bootstrap._mid
    setBlendState: (arg0: boolean) => void;

    // 855 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 855 obf: bootstrap._mkf
    method_489: () => void;

    // 855 obf: bootstrap._mju
    method_431: () => void;

    // 855 obf: bootstrap._mhv
    getCanvasWidth: () => number;
};
// 855 obf: bootstrap.dk.g
let field_4597 = false;

// 855 obf: bootstrap.dk._lvb
GUIManager.method_468 = (): void => {
    field_4597 = !field_4597;
};
// 855 obf: bootstrap.dk.x
const field_4598 = 0;
// 855 obf: bootstrap.dk.ay
const field_4599 = 1;
// 855 obf: bootstrap.dk.U
const field_4600 = 2;
// 855 obf: bootstrap.dk._xpl
GUIManager.field_803 = 1;
// 855 obf: bootstrap.dk._xpm
GUIManager.field_804 = 2;
// 855 obf: bootstrap.dk.y
let field_4601 = GUIManager.field_803;
// 855 obf: bootstrap.dk.v
const field_4602 = mat4.create();
// 855 obf: bootstrap.dk.at
let field_4603 = -1;
let field_4604 = -1;
// 855 obf: bootstrap.dk.ae
const field_4605 = new Float32Array(4);
// 855 obf: bootstrap.dk.al
const field_4606 = mat4.method_316();
// 855 obf: bootstrap.dk.i
const field_4607: Record<number, number[]> = {};
// 855 obf: bootstrap.dk.ac
const field_4608 = vec2.create();
// 855 obf: bootstrap.dk.Y
const field_4609 = vec2.create();
// 855 obf: bootstrap.dk.Z
const field_4610 = vec2.create();
// 855 obf: bootstrap.dk.q
const field_4611 = vec2.create();
// 855 obf: bootstrap.dk.E
const field_4612 = vec2.create();
// 855 obf: bootstrap.dk.a
const field_4613 = mat2.create();
// 855 obf: bootstrap.dk.ai
let field_4614:
    | {
          // 855 obf: bootstrap._tro
          method_490: (arg0: boolean) => unknown;

          // 855 obf: bootstrap._trk
          method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };

          // 855 obf: bootstrap._trm
          method_204: () => unknown;
      }
    | undefined = undefined;
// 855 obf: bootstrap.dk.ad
let field_4615:
    | {
          // 855 obf: bootstrap._gih
          field_144: unknown;
          // 855 obf: bootstrap._gij
          field_146: unknown;
          // 855 obf: bootstrap._gil
          field_145: unknown;
          // 855 obf: bootstrap._gin
          field_147: unknown;
      }
    | undefined = undefined;
// 855 obf: bootstrap.dk.X
let field_4616: unknown = undefined;
// 855 obf: bootstrap.dk.O
const field_4617 = 512;
// 855 obf: bootstrap.dk.G
const field_4618 = 12;
// 855 obf: bootstrap.dk.aj
const field_4619 = 8;
// 855 obf: bootstrap.dk.ab
const field_4620 = field_4617 * 4 * field_4618;
// 855 obf: bootstrap.dk.W
const field_4621 = field_4617 * 6;
// 855 obf: bootstrap.dk.ao
let field_4622 = -1;
// 855 obf: bootstrap.dk.ap
let field_4623: ArrayBuffer | null = null;
// 855 obf: bootstrap.dk.N
let field_4624: Uint16Array | null = null;
// 855 obf: bootstrap.dk.R
let field_4625: Uint8Array | null = null;
// 855 obf: bootstrap.dk.T
let field_4626 = -1;
// 855 obf: bootstrap.dk.C
let field_4627 = -1;
// 855 obf: bootstrap.dk.B
let field_4628 = -1;
// 855 obf: bootstrap.dk.aw
let field_4629: ArrayBuffer | null = null;
// 855 obf: bootstrap.dk.M
let field_4630: Uint16Array | null = null;
// 855 obf: bootstrap.dk.k
let field_4631 = 0;
// 855 obf: bootstrap.dk.h
let field_4632 = 0;
// 855 obf: bootstrap.dk.d
let field_4633 = 0;
// 855 obf: bootstrap.dk.t
const field_4634 = field_4618 * 4;
// 855 obf: bootstrap.dk.b
const field_4635 = 6;
// 855 obf: bootstrap.dk.c
const field_4636 = field_4619 * 2;
// 855 obf: bootstrap.dk.o
const field_4637 = 2;
// 855 obf: bootstrap.dk.au
const field_4638 = Math.pow(2, 15) - 1;
// 855 obf: bootstrap.dk._xpo
GUIManager.field_805 = field_4638;
// 855 obf: bootstrap.dk.z
const field_4639 = 0;
// 855 obf: bootstrap.dk.an
const field_4640 = 1;
// 855 obf: bootstrap.dk.r
const field_4641 = 2;
// 855 obf: bootstrap.dk.u
let field_4642 = field_4640;
// 855 obf: bootstrap.dk.am
let field_4643 = 1;
// 855 obf: bootstrap.dk.af
let field_4644: Texture2D | null | undefined = null;
// 855 obf: bootstrap.dk.L
let field_4645 = false;
// 855 obf: bootstrap.dk.I
let field_4646 = false;

// 855 obf: bootstrap.dk._bg
(GUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 855 obf: bootstrap._bi
          field_129: {
              gl: WebGLRenderingContext;
              method_487: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              method_488: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              method_489: () => void;
              method_431: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_4596 = arg0.field_129;
    if (field_4596.gl !== undefined) {
        field_4622 = field_4596.gl.createBuffer() as number;
        field_4623 = new ArrayBuffer(field_4620);
        field_4624 = new Uint16Array(field_4623);
        field_4625 = new Uint8Array(field_4623);
        field_4628 = field_4596.gl.createBuffer() as number;
        field_4629 = new ArrayBuffer(field_4621 * 2);
        field_4630 = new Uint16Array(field_4629);
        const var1 = new ArrayBuffer(field_4617 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_4626 = field_4596.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_4617; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_4596.gl.bindBuffer(field_4596.gl.ELEMENT_ARRAY_BUFFER, field_4626);
        field_4596.gl.bufferData(field_4596.gl.ELEMENT_ARRAY_BUFFER, var1, field_4596.gl.STATIC_DRAW);
        field_4627 = field_4596.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_4617; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_4596.gl.bindBuffer(field_4596.gl.ELEMENT_ARRAY_BUFFER, field_4627);
        field_4596.gl.bufferData(field_4596.gl.ELEMENT_ARRAY_BUFFER, var1, field_4596.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_4614 = RGBAImage.method_213(var6, 4, 4, 1) as
        | {
              // 855 obf: bootstrap._tro
              method_490: (arg0: boolean) => unknown;

              // 855 obf: bootstrap._trk
              method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };

              // 855 obf: bootstrap._trm
              method_204: () => unknown;
          }
        | undefined;
    method_4241();
};
// 855 obf: bootstrap.dk.Q
const method_4249 = GUIManager.method_1;

// 855 obf: bootstrap.dk.s
const method_4250 = (arg0: number, arg1: number): boolean => {
    if (field_4631 + arg0 >= field_4620 || field_4632 + arg1 >= field_4621) {
        return false;
    }
    return true;
};

// 855 obf: bootstrap.dk.j
const method_4251 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_4645) {
        if ((arg0 & 255) === 255) {
            arg1 = field_4645;
        }
    }
    return arg1;
};

// 855 obf: bootstrap.dk.av
method_4241 = (): void => {
    if (field_4614!.method_490(true)) {
        const var1 = field_4614!.method_491();
        field_4615 = var1.method_120(field_4614!.method_204()) as
            | {
                  // 855 obf: bootstrap._gih
                  field_144: unknown;
                  // 855 obf: bootstrap._gij
                  field_146: unknown;
                  // 855 obf: bootstrap._gil
                  field_145: unknown;
                  // 855 obf: bootstrap._gin
                  field_147: unknown;
              }
            | undefined;
        field_4616 = var1.method_114();
    }
};

// 855 obf: bootstrap.dk.aa
const method_4252 = (arg0: number): void => {
    const var1 = (field_4607[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 855 obf: bootstrap.dk._lvc
GUIManager.method_469 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_4596.method_487(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_4251(arg4, arg5);
    method_4241();
    (
        method_4242 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_4616,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4242
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_4615!.field_144,
        field_4615!.field_146,
        field_4615!.field_145,
        field_4615!.field_147,
        field_4616,
        arg5,
        false
    );
};
// 855 obf: bootstrap.dk.J
const method_4253 = GUIManager.method_469;

// 855 obf: bootstrap.dk._nyr
(GUIManager.method_470 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_4251(arg2, arg3);
    (
        method_4244 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_4616,
            arg6: boolean
        ) => void) &
            typeof method_4244
    )(arg0, arg1, arg2, field_4615!.field_144, field_4615!.field_146, field_4616, arg3);
};

// 855 obf: bootstrap.dk._nys
GUIManager.method_471 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_4251(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_4607[arg3] === undefined) {
        method_4252(arg3);
    }
    (
        method_4245 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_4616,
            arg8: boolean
        ) => void) &
            typeof method_4245
    )(field_4607[arg3], arg0, arg1, arg2, arg4, field_4615!.field_144, field_4615!.field_146, field_4616, arg5);
};

// 855 obf: bootstrap.dk._nyu
(GUIManager.method_472 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_4251(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_4615!.field_144;
        var2 = field_4615!.field_146;
        arg3 = field_4616;
    }
    method_4244(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 855 obf: bootstrap.dk._lve
(GUIManager.method_473 as
    | (() => void)
    | ((
          arg0: unknown,
          arg1: unknown,
          arg2: number,
          arg3: number,
          arg4: number,
          arg5: unknown,
          arg6: unknown,
          arg7: unknown,
          arg8: unknown,
          arg9: Texture2D,
          arg10: boolean
      ) => void)) = (
    arg0: unknown,
    arg1: unknown,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    arg9: Texture2D,
    arg10: boolean
): void => {
    (
        method_4242 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6,
            arg7_2: typeof arg7,
            arg8_2: typeof arg8,
            arg9_2: typeof arg9,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4242
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 855 obf: bootstrap.dk.H
const method_4254 = GUIManager.method_473;

// 855 obf: bootstrap.dk._lvf
GUIManager.method_474 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_4253(arg0, arg1, arg2, arg4, arg5, arg6);
    method_4253(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_4253(arg0, arg1, arg4, arg3, arg5, arg6);
    method_4253(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 855 obf: bootstrap.dk._lvg
GUIManager.method_475 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4253(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 855 obf: bootstrap.dk._lvh
GUIManager.method_476 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4253(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 855 obf: bootstrap.dk._lvi
(GUIManager.method_478 as
    | (() => void)
    | ((
          arg0: unknown,
          arg1: unknown,
          arg2: unknown,
          arg3: unknown,
          arg4: number,
          arg5: unknown,
          arg6: unknown,
          arg7: unknown,
          arg8: unknown,
          arg9: Texture2D,
          arg10: boolean
      ) => void)) = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: number,
    arg5: unknown,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    arg9: Texture2D,
    arg10: boolean
): void => {
    (
        method_4242 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2_2: typeof arg2,
            arg3_2: typeof arg3,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6,
            arg7_2: typeof arg7,
            arg8_2: typeof arg8,
            arg9_2: typeof arg9,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4242
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 855 obf: bootstrap.dk.F
const method_4255 = GUIManager.method_478;

// 855 obf: bootstrap.dk._lvj
GUIManager.method_479 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D,
    arg10: boolean
): void => {
    method_4242(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 855 obf: bootstrap.dk._nyx
GUIManager.method_480 = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: number,
    arg5: unknown,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    arg9: Texture2D,
    arg10: boolean,
    arg11: number,
    arg12: number,
    arg13: number
) => {
    if (arg11 === 0) {
        (
            method_4242 as ((
                arg0: number,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof arg3,
                arg4: number,
                arg5_2: typeof arg5,
                arg6_2: typeof arg6,
                arg7_2: typeof arg7,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9,
                arg10: boolean,
                arg11: boolean
            ) => void) &
                typeof method_4242
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_4608[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_4608[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_4608[0] = arg12;
        field_4608[1] = arg13;
    }
    field_4609[0] = (arg0 as number) - field_4608[0];
    field_4609[1] = (arg1 as number) - field_4608[1];
    field_4610[0] = (arg2 as number) - field_4608[0];
    field_4610[1] = (arg1 as number) - field_4608[1];
    field_4612[0] = (arg2 as number) - field_4608[0];
    field_4612[1] = (arg3 as number) - field_4608[1];
    field_4611[0] = (arg0 as number) - field_4608[0];
    field_4611[1] = (arg3 as number) - field_4608[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_4613[0] = var2;
    field_4613[1] = -var1;
    field_4613[2] = var1;
    field_4613[3] = var2;
    mat2.method_467(field_4613, field_4609);
    vec2.add(field_4609, field_4608);
    mat2.method_467(field_4613, field_4610);
    vec2.add(field_4610, field_4608);
    mat2.method_467(field_4613, field_4612);
    vec2.add(field_4612, field_4608);
    mat2.method_467(field_4613, field_4611);
    vec2.add(field_4611, field_4608);
    method_4243(
        field_4609[0],
        field_4609[1],
        field_4610[0],
        field_4610[1],
        field_4612[0],
        field_4612[1],
        field_4611[0],
        field_4611[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 855 obf: bootstrap.dk.ag
const method_4256 = GUIManager.method_480;

// 855 obf: bootstrap.dk._lvk
GUIManager.method_481 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D,
    arg10: boolean
): void => {
    const var1 = arg9.getWidth() * Math.abs(arg7 - arg5);
    const var2 = arg9.getHeight() * Math.abs(arg8 - arg6);
    const var3 = arg2 - arg0;
    const var4 = arg3 - arg1;
    const var5 = Math.ceil(var3 / var1);
    const var6 = Math.ceil(var4 / var2);
    for (let var7 = 0; var7 < var5; var7++) {
        for (let var8 = 0; var8 < var6; var8++) {
            method_4242(
                arg0 + var7 * var1,
                arg1 + var8 * var2,
                arg0 + var7 * var1 + var1,
                arg1 + var8 * var2 + var2,
                arg4,
                arg5,
                arg6,
                arg7,
                arg8,
                arg9,
                arg10,
                false
            );
        }
    }
};

// 855 obf: bootstrap.dk._nyz
(GUIManager.method_482 as
    | (() => void)
    | ((
          arg0: number,
          arg1: number,
          arg2: number,
          arg3: number,
          arg4: number,
          arg5: unknown,
          arg6: unknown,
          arg7: unknown,
          arg8: unknown,
          arg9: Texture2D,
          arg10: boolean,
          arg11: number,
          arg12: number,
          arg13: number
      ) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    arg9: Texture2D,
    arg10: boolean,
    arg11: number,
    arg12: number,
    arg13: number
): void => {
    let var1 = arg9.getWidth() * Math.abs((arg7 as number) - (arg5 as number));
    let var2 = arg9.getHeight() * Math.abs((arg8 as number) - (arg6 as number));
    if (arg12 === undefined) {
        field_4608[0] = arg0 + var1 / 2;
        field_4608[1] = arg1 + var2 / 2;
    } else {
        field_4608[0] = arg12;
        field_4608[1] = arg13;
    }
    field_4609[0] = arg0 - field_4608[0];
    field_4609[1] = arg1 - field_4608[1];
    field_4610[0] = arg0 + var1 - field_4608[0];
    field_4610[1] = arg1 - field_4608[1];
    field_4612[0] = arg0 + var1 - field_4608[0];
    field_4612[1] = arg1 + var2 - field_4608[1];
    field_4611[0] = arg0 - field_4608[0];
    field_4611[1] = arg1 + var2 - field_4608[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_4613[0] = var4;
    field_4613[1] = -var3;
    field_4613[2] = var3;
    field_4613[3] = var4;
    mat2.method_467(field_4613, field_4608);
    mat2.method_467(field_4613, field_4609);
    vec2.add(field_4609, field_4608);
    mat2.method_467(field_4613, field_4610);
    vec2.add(field_4610, field_4608);
    mat2.method_467(field_4613, field_4612);
    vec2.add(field_4612, field_4608);
    mat2.method_467(field_4613, field_4611);
    vec2.add(field_4611, field_4608);
    field_4608[0] = Math.min(field_4609[0], field_4610[0], field_4611[0], field_4612[0]) - arg0;
    field_4608[1] = Math.min(field_4609[1], field_4610[1], field_4611[1], field_4612[1]) - arg1;
    vec2.method_325(field_4609, field_4608);
    vec2.method_325(field_4610, field_4608);
    vec2.method_325(field_4612, field_4608);
    vec2.method_325(field_4611, field_4608);
    const var5 = arg2 - arg0;
    const var6 = arg3 - arg1;
    const var7 = var1;
    const var8 = var2;
    var1 = Math.abs(Math.cos(arg11) * var7) + Math.abs(Math.sin(arg11) * var8);
    var2 = Math.abs(Math.cos(arg11) * var8) + Math.abs(Math.sin(arg11) * var7);
    const var9 = Math.ceil(var5 / var1);
    const var10 = Math.ceil(var6 / var2);
    for (let var11 = 0; var11 < var9; var11++) {
        for (let var12 = 0; var12 < var10; var12++) {
            method_4243(
                field_4609[0] + var11 * var1,
                field_4609[1] + var12 * var2,
                field_4610[0] + var11 * var1,
                field_4610[1] + var12 * var2,
                field_4612[0] + var11 * var1,
                field_4612[1] + var12 * var2,
                field_4611[0] + var11 * var1,
                field_4611[1] + var12 * var2,
                arg4,
                arg5,
                arg6,
                arg7,
                arg8,
                arg9,
                arg10
            );
        }
    }
};

// 855 obf: bootstrap.dk._nzb
(GUIManager.method_483 as
    | (() => void)
    | ((
          arg0: unknown[],
          arg1: number,
          arg2: number,
          arg3: Float32Array | number[],
          arg4: Float32Array | number[],
          arg5: number,
          arg6: unknown,
          arg7: unknown,
          arg8: unknown,
          arg9: unknown,
          arg10: Texture2D,
          arg11: boolean,
          arg12?: number,
          arg13?: number
      ) => void)) = (
    arg0: unknown[],
    arg1: number,
    arg2: number,
    arg3: Float32Array | number[],
    arg4: Float32Array | number[],
    arg5: number,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    arg9: unknown,
    arg10: Texture2D,
    arg11: boolean,
    arg12?: number,
    arg13?: number
): void => {
    field_4605[0] = arg0[0] as number;
    field_4605[1] = arg0[1] as number;
    field_4605[2] = arg0[2] as number;
    field_4605[3] = 1;
    mat4.method_326(arg3, arg4, field_4606);
    mat4.method_336(field_4606, field_4605);
    field_4605[0] /= field_4605[3];
    field_4605[1] /= field_4605[3];
    field_4605[2] /= field_4605[3];
    field_4605[0] = ((field_4605[0] + 1) / 2) * field_4603;
    field_4605[1] = ((field_4605[1] + 1) / 2) * field_4604;
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    if (arg12 === undefined || arg13 === undefined) {
        var1 = field_4605[0] - arg1 / 2;
        var2 = field_4605[1] - arg2 / 2;
        var3 = field_4605[0] + arg1 / 2;
        var4 = field_4605[1] + arg2 / 2;
    } else {
        var1 = field_4605[0] - arg12;
        var2 = field_4605[1] - arg13;
        var3 = field_4605[0] - arg12 + arg1;
        var4 = field_4605[1] - arg13 + arg2;
    }
    method_4242(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 855 obf: bootstrap.dk.n
method_4242 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    arg9: Texture2D | undefined,
    arg10: boolean,
    arg11: boolean
) => {
    if (!field_4596.method_487(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_4633 >= field_4617 || field_4642 !== field_4640 || arg9 !== field_4644 || arg10 !== field_4645 || arg11 !== field_4646) {
        (method_4247 as ((arg0: number) => void) & typeof method_4247)(field_4633 >= field_4617 ? field_4598 : field_4600);
        field_4642 = field_4640;
        field_4644 = arg9;
        field_4645 = arg10;
        field_4646 = arg11;
    }
    let var1 = (field_4633 * 4 * field_4618) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_4596.method_488(field_4605);
    if (field_4605[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_4605[0]) {
            (arg5 as number) += ((field_4605[0] - arg0) / var6) * var8;
            arg0 = field_4605[0];
        }
        if (arg1 < field_4605[1]) {
            (arg8 as number) -= ((field_4605[1] - arg1) / var7) * var9;
            arg1 = field_4605[1];
        }
        if (arg2 > field_4605[2]) {
            (arg7 as number) -= ((arg2 - field_4605[2]) / var6) * var8;
            arg2 = field_4605[2];
        }
        if (arg3 > field_4605[3]) {
            (arg6 as number) += ((arg3 - field_4605[3]) / var7) * var9;
            arg3 = field_4605[3];
        }
    }
    const var10 = field_4596.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_4638),
        ((arg7 as number) *= field_4638),
        ((arg6 as number) *= field_4638),
        ((arg8 as number) *= field_4638));
    field_4624![var1 * 2] = arg0;
    field_4624![var1 * 2 + 1] = arg3;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg5 as number;
    field_4624![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_4624![var1 * 2] = arg2;
    field_4624![var1 * 2 + 1] = arg3;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg7 as number;
    field_4624![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_4624![var1 * 2] = arg2;
    field_4624![var1 * 2 + 1] = arg1;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg7 as number;
    field_4624![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_4624![var1 * 2] = arg0;
    field_4624![var1 * 2 + 1] = arg1;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg5 as number;
    field_4624![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_4633++;
};

// 855 obf: bootstrap.dk.K
method_4243 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: unknown,
    arg10: unknown,
    arg11: unknown,
    arg12: unknown,
    arg13: Texture2D,
    arg14: boolean
) => {
    field_4596.method_488(field_4605);
    if (field_4605[0] !== -1) {
        if (arg0 > field_4605[2] && arg2 > field_4605[2] && arg6 > field_4605[2] && arg4 > field_4605[2]) {
            return;
        }
        if (arg0 < field_4605[0] && arg2 < field_4605[0] && arg6 < field_4605[0] && arg4 < field_4605[0]) {
            return;
        }
        if (arg1 > field_4605[3] && arg3 > field_4605[3] && arg7 > field_4605[3] && arg5 > field_4605[3]) {
            return;
        }
        if (arg1 < field_4605[1] && arg3 < field_4605[1] && arg7 < field_4605[1] && arg5 < field_4605[1]) {
            return;
        }
    }
    if (field_4633 >= field_4617 || field_4642 !== field_4640 || arg13 !== field_4644 || arg14 !== field_4645) {
        (method_4247 as ((arg0: number) => void) & typeof method_4247)(field_4633 >= field_4617 ? field_4598 : field_4600);
        field_4642 = field_4640;
        field_4644 = arg13;
        field_4645 = arg14;
    }
    let var1 = (field_4633 * 4 * field_4618) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_4638),
        ((arg11 as number) *= field_4638),
        ((arg10 as number) *= field_4638),
        ((arg12 as number) *= field_4638));
    const var6 = field_4596.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_4624![var1 * 2] = arg4;
    field_4624![var1 * 2 + 1] = arg5;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg11 as number;
    field_4624![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_4624![var1 * 2] = arg2;
    field_4624![var1 * 2 + 1] = arg3;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg11 as number;
    field_4624![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_4624![var1 * 2] = arg0;
    field_4624![var1 * 2 + 1] = arg1;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg9 as number;
    field_4624![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_4624![var1 * 2] = arg6;
    field_4624![var1 * 2 + 1] = arg7;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg9 as number;
    field_4624![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_4633++;
};

// 855 obf: bootstrap.dk.ar
method_4244 = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
): void => {
    const var1 = 2 + (arg3 !== undefined ? 0 : 2) + (arg2 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_4618;
    const var4 = method_4250(var3, arg1.length);
    if (!var4 || field_4642 !== field_4639 || arg5 !== field_4644 || arg6 !== field_4645) {
        (method_4247 as ((arg0: number) => void) & typeof method_4247)(var4 ? field_4600 : field_4598);
        field_4642 = field_4639;
        field_4644 = arg5;
        field_4645 = arg6;
    }
    let var5: number | undefined;
    let var6: number | undefined;
    let var7: number | undefined;
    let var8: number | undefined;
    if (arg2 !== undefined) {
        var5 = (arg2 >> 24) & 255;
        var6 = (arg2 >> 16) & 255;
        var7 = (arg2 >> 8) & 255;
        var8 = arg2 & 255;
    }
    const var9 = field_4631 / field_4618;
    let var10 = field_4631 / 4;
    const var11 = field_4596.getCanvasHeight();
    const var12 = 0;
    const var13 = 1;
    let var14: number;
    let var15: number;
    let var16: number;
    if (arg3 === undefined && arg2 === undefined) {
        var15 = 2;
        var16 = 3;
        var14 = 4;
    } else if (arg3 === undefined) {
        var15 = 2;
        var16 = 3;
        var14 = -1;
    } else if (arg2 === undefined) {
        var15 = -1;
        var16 = -1;
        var14 = 2;
    } else {
        var15 = -1;
        var16 = -1;
        var14 = -1;
    }

    if (arg3 !== undefined) {
        (arg3 as number) *= field_4638;
        (arg4 as number) *= field_4638;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_4624![var10 * 2] = arg0[var17 + var12] as number;
        field_4624![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_4625![var10 * 4] = var5!;
            field_4625![var10 * 4 + 1] = var6!;
            field_4625![var10 * 4 + 2] = var7!;
            field_4625![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_4625![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_4625![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_4625![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_4625![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_4624![var10 * 2] = arg3 as number;
            field_4624![var10 * 2 + 1] = arg4 as number;
        } else {
            field_4624![var10 * 2] = (arg0[var17 + var15] as number) * field_4638;
            field_4624![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_4638;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_4630![field_4632++] = var9 + arg1[var19];
    }
    field_4631 += var3;
};

// 855 obf: bootstrap.dk.ak
method_4245 = (
    arg0: number[],
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: Texture2D | undefined,
    arg8: boolean
) => {
    field_4596.method_488(field_4605);
    if (field_4605[0] !== -1) {
        if (arg1 - arg3 > field_4605[2] || arg1 + arg3 < field_4605[0] || arg2 - arg3 > field_4605[3] || arg2 + arg3 < field_4605[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_4618;
    const var4 = (var2 - 1) * 3;
    const var5 = method_4250(var3, var4);
    if (!var5 || field_4642 !== field_4639 || arg7 !== field_4644 || arg8 !== field_4645) {
        (method_4247 as ((arg0: number) => void) & typeof method_4247)(var5 ? field_4600 : field_4598);
        field_4642 = field_4639;
        field_4644 = arg7;
        field_4645 = arg8;
    }
    let var6: number | undefined;
    let var7: number | undefined;
    let var8: number | undefined;
    let var9: number | undefined;
    if (arg4 !== undefined) {
        var6 = (arg4 >> 24) & 255;
        var7 = (arg4 >> 16) & 255;
        var8 = (arg4 >> 8) & 255;
        var9 = arg4 & 255;
    }
    const var10 = field_4631 / field_4618;
    let var11 = field_4631 / 4;
    const var12 = field_4596.getCanvasHeight();
    const var13 = 0;
    const var14 = 1;
    let var15: number;
    let var16: number;
    let var17: number;
    if (arg5 === undefined && arg4 === undefined) {
        var16 = 2;
        var17 = 3;
        var15 = 4;
    } else if (arg5 === undefined) {
        var16 = 2;
        var17 = 3;
        var15 = -1;
    } else if (arg4 === undefined) {
        var16 = -1;
        var17 = -1;
        var15 = 2;
    } else {
        var16 = -1;
        var17 = -1;
        var15 = -1;
    }

    if (arg5 !== undefined) {
        arg5 *= field_4638;
        arg6 *= field_4638;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_4624![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_4624![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_4625![var11 * 4] = var6!;
            field_4625![var11 * 4 + 1] = var7!;
            field_4625![var11 * 4 + 2] = var8!;
            field_4625![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_4625![var11 * 4] = (var19 >> 24) & 255;
            field_4625![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_4625![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_4625![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_4624![var11 * 2] = arg5;
            field_4624![var11 * 2 + 1] = arg6;
        } else {
            field_4624![var11 * 2] = arg0[var18 + var16] * field_4638;
            field_4624![var11 * 2 + 1] = arg0[var18 + var17] * field_4638;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_4630![field_4632++] = var10;
            field_4630![field_4632++] = var10 + var20;
            field_4630![field_4632++] = var10 + 1;
        } else {
            field_4630![field_4632++] = var10;
            field_4630![field_4632++] = var10 + var20;
            field_4630![field_4632++] = var10 + var20 + 1;
        }
    }
    field_4631 += var3;
};

// 855 obf: bootstrap.dk._nzd
(GUIManager.method_484 as
    | (() => void)
    | ((
          arg0: unknown[],
          arg1: unknown[],
          arg2: number,
          arg3: Float32Array | number[],
          arg4: Float32Array | number[],
          arg5: number,
          arg6: boolean
      ) => void)) = (
    arg0: unknown[],
    arg1: unknown[],
    arg2: number,
    arg3: Float32Array | number[],
    arg4: Float32Array | number[],
    arg5: number,
    arg6: boolean
): void => {
    mat4.method_326(arg3, arg4, field_4606);
    field_4605[0] = arg0[0] as number;
    field_4605[1] = arg0[1] as number;
    field_4605[2] = arg0[2] as number;
    field_4605[3] = 1;
    mat4.method_336(field_4606, field_4605);
    field_4605[0] /= field_4605[3];
    field_4605[1] /= field_4605[3];
    field_4605[2] /= field_4605[3];
    field_4605[0] = ((field_4605[0] + 1) / 2) * field_4603;
    field_4605[1] = ((field_4605[1] + 1) / 2) * field_4604;
    const var1 = field_4605[0];
    const var2 = field_4605[1];
    field_4605[0] = arg1[0] as number;
    field_4605[1] = arg1[1] as number;
    field_4605[2] = arg1[2] as number;
    field_4605[3] = 1;
    mat4.method_336(field_4606, field_4605);
    field_4605[0] /= field_4605[3];
    field_4605[1] /= field_4605[3];
    field_4605[2] /= field_4605[3];
    field_4605[0] = ((field_4605[0] + 1) / 2) * field_4603;
    field_4605[1] = ((field_4605[1] + 1) / 2) * field_4604;
    const var3 = field_4605[0];
    const var4 = field_4605[1];
    (
        method_4246 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_4246
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 855 obf: bootstrap.dk._nyv
(GUIManager.method_477 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_4596.method_488(field_4605);
    if (field_4605[0] !== -1) {
        if (arg0 > field_4605[2] && arg2 > field_4605[2]) {
            return;
        }
        if (arg0 < field_4605[0] && arg2 < field_4605[0]) {
            return;
        }
        if (arg1 > field_4605[3] && arg3 > field_4605[3]) {
            return;
        }
        if (arg1 < field_4605[1] && arg3 < field_4605[1]) {
            return;
        }
    }
    if (field_4633 >= field_4617 || field_4642 !== field_4641 || field_4643 !== arg4 || arg6 !== field_4645) {
        (method_4247 as ((arg0: number) => void) & typeof method_4247)(field_4633 >= field_4617 ? field_4598 : field_4600);
        field_4642 = field_4641;
        field_4643 = arg4;
        field_4645 = arg6;
    }
    let var1 = (field_4633 * 2 * field_4619) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_4596.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_4624![var1 * 2] = arg0;
    field_4624![var1 * 2 + 1] = arg1;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4624![var1 * 2] = arg2;
    field_4624![var1 * 2 + 1] = arg3;
    var1++;
    field_4625![var1 * 4] = var2;
    field_4625![var1 * 4 + 1] = var3;
    field_4625![var1 * 4 + 2] = var4;
    field_4625![var1 * 4 + 3] = var5;
    var1++;
    field_4633++;
};
// 855 obf: bootstrap.dk.ah
method_4246 = GUIManager.method_477;
// 855 obf: bootstrap.dk.e
const field_4647 = new EffectList([EffectType.field_641]);
// 855 obf: bootstrap.dk.S
const field_4648 = new EffectList([EffectType.field_641, EffectType.field_626]);
// 855 obf: bootstrap.dk.D
const field_4649 = new EffectList([EffectType.field_641, EffectType.field_626, EffectType.field_103]);

// 855 obf: bootstrap.dk._bro
GUIManager.method_485 = (arg0?: number) => {
    if (field_4642 === field_4639) {
        if (field_4632 === 0) {
            return;
        }
    } else if (field_4633 === 0) {
        return;
    }

    if (field_4601 === GUIManager.field_803) {
        method_4248();
    }
    field_4596.setBlendState(!field_4645);
    let var1: GLProgram;
    let var2: number;
    if (field_4642 === field_4641) {
        const var3: EffectList = field_4647;
        var1 = ShaderManager.method_391(ShaderType.field_711.id, var3);
        field_4596.gl.lineWidth(field_4643);
        var2 = field_4619;
    } else {
        let var4: EffectList = field_4647;
        if (field_4646 && field_4644 !== null) {
            var4 = field_4649;
        } else if (field_4644 !== null) {
            var4 = field_4648;
        }

        var1 = ShaderManager.method_391(ShaderType.field_98.id, var4);
        var2 = field_4618;
    }
    ShaderManager.method_425(var1, true);
    field_4596.gl.bindBuffer(field_4596.gl.ARRAY_BUFFER, field_4622);
    field_4596.gl.bufferData(field_4596.gl.ARRAY_BUFFER, field_4623, field_4596.gl.DYNAMIC_DRAW);
    if (field_4642 !== field_4641 && field_4644 !== null) {
        const var5 = field_4596.bindTexture(TextureUnits.field_98, field_4644!.method_101(), field_4596.gl.TEXTURE_2D);
        field_4596.gl.uniform1i(var1.method_407(ShaderElement.field_188.id)!, var5);
    }
    field_4596.gl.uniformMatrix4fv(var1.method_407(ShaderElement.field_171.id)!, false, field_4602);
    field_4596.gl.vertexAttribPointer(var1.method_409(ShaderElement.field_290.id), 2, field_4596.gl.SHORT, false, var2, 0);
    field_4596.gl.vertexAttribPointer(var1.method_409(ShaderElement.field_292.id), 4, field_4596.gl.UNSIGNED_BYTE, false, var2, 4);
    if (field_4642 !== field_4641 && field_4644 !== null) {
        field_4596.gl.vertexAttribPointer(var1.method_409(ShaderElement.field_297.id), 2, field_4596.gl.SHORT, false, var2, 8);
    }
    if (!field_4597) {
        if (field_4642 === field_4640) {
            field_4596.gl.bindBuffer(field_4596.gl.ELEMENT_ARRAY_BUFFER, field_4626);
            field_4596.gl.drawElements(field_4596.gl.TRIANGLES, field_4633 * 6, field_4596.gl.UNSIGNED_SHORT, 0);
        } else if (field_4642 === field_4639) {
            field_4596.gl.bindBuffer(field_4596.gl.ELEMENT_ARRAY_BUFFER, field_4628);
            field_4596.gl.bufferData(field_4596.gl.ELEMENT_ARRAY_BUFFER, field_4629, field_4596.gl.DYNAMIC_DRAW);
            field_4596.gl.drawElements(field_4596.gl.TRIANGLES, field_4632, field_4596.gl.UNSIGNED_SHORT, 0);
        } else if (field_4642 === field_4641) {
            field_4596.gl.bindBuffer(field_4596.gl.ELEMENT_ARRAY_BUFFER, field_4627);
            field_4596.gl.drawElements(field_4596.gl.LINES, field_4633 * 2, field_4596.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_4596.method_489();
    field_4596.method_431();
    field_4631 = 0;
    field_4632 = 0;
    field_4633 = 0;
};
// 855 obf: bootstrap.dk.A
method_4247 = GUIManager.method_485;

// 855 obf: bootstrap.dk._krg
GUIManager.method_486 = (arg0: number, arg1: number, arg2: number): void => {
    field_4601 = arg0;
    if (field_4601 === GUIManager.field_804) {
        field_4603 = arg1;
        field_4604 = arg2;
    } else {
        field_4603 = field_4596.getCanvasWidth();
        field_4604 = field_4596.getCanvasHeight();
    }
    mat4.ortho(0, field_4603, 0, field_4604, 0.1, 5e3, field_4602);
};

// 855 obf: bootstrap.dk.m
method_4248 = (): void => {
    if (field_4603 !== field_4596.getCanvasWidth() || field_4604 !== field_4596.getCanvasHeight()) {
        field_4603 = field_4596.getCanvasWidth();
        field_4604 = field_4596.getCanvasHeight();
        mat4.ortho(0, field_4603, 0, field_4604, 0.1, 5e3, field_4602);
    }
};
