import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_3 } from '../../../unidentified/class_3';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';

// 831 obf: bootstrap.bfk.av
let method_4423: () => void;
// 831 obf: bootstrap.bfk.n
let method_4424: (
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
// 831 obf: bootstrap.bfk.J
let method_4425: (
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
// 831 obf: bootstrap.bfk.au
let method_4426: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 831 obf: bootstrap.bfk.ao
let method_4427: (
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
// 831 obf: bootstrap.bfk.X
let method_4428: () => void;
// 831 obf: bootstrap.bfk.r
let method_4429: () => void;
// 831 obf: bootstrap.bfk.m
let method_4430: () => void;

// Candidate method: _bg = init

// 831 obf: bootstrap.bfk.U
const field_5012 = false;
// 831 obf: bootstrap.bfk.ax
// 831 obf: bootstrap.bfk
export const GUIManager = new class_3() as class_3 & {
    field_1521: number;
    field_1522: number;
    field_1523: number;
};
// 831 obf: bootstrap.bfk.O
let field_5014: {
    // 831 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 831 obf: bootstrap._hql
    method_1080: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 831 obf: bootstrap._mjr
    method_1081: (arg0: Float32Array) => void;

    // 831 obf: bootstrap._mja
    getCanvasHeight: () => number;

    // 831 obf: bootstrap._mjh
    setBlendState: (arg0: boolean) => void;

    // 831 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 831 obf: bootstrap._mlf
    method_1082: () => void;

    // 831 obf: bootstrap._mks
    method_484: () => void;

    // 831 obf: bootstrap._miy
    getCanvasWidth: () => number;
};
// 831 obf: bootstrap.bfk.g
let field_5015 = false;

// 831 obf: bootstrap.bfk._lvy
GUIManager.method_1062 = (): void => {
    field_5015 = !field_5015;
};
// 831 obf: bootstrap.bfk.A
const field_5016 = 0;
// 831 obf: bootstrap.bfk.ay
const field_5017 = 1;
// 831 obf: bootstrap.bfk.T
const field_5018 = 2;
// 831 obf: bootstrap.bfk._xla
GUIManager.field_1521 = 1;
// 831 obf: bootstrap.bfk._xlc
GUIManager.field_1522 = 2;
// 831 obf: bootstrap.bfk.B
let field_5019 = GUIManager.field_1521;
// 831 obf: bootstrap.bfk.ar
const field_5020 = mat4.create();
// 831 obf: bootstrap.bfk.Y
let field_5021 = -1;
let field_5022 = -1;
// 831 obf: bootstrap.bfk.ai
const field_5023 = new Float32Array(4);
// 831 obf: bootstrap.bfk.ap
const field_5024 = mat4.method_168();
// 831 obf: bootstrap.bfk.i
const field_5025: Record<number, number[]> = {};
// 831 obf: bootstrap.bfk.ag
const field_5026 = vec2.create();
// 831 obf: bootstrap.bfk.ac
const field_5027 = vec2.create();
// 831 obf: bootstrap.bfk.ad
const field_5028 = vec2.create();
// 831 obf: bootstrap.bfk.q
const field_5029 = vec2.create();
// 831 obf: bootstrap.bfk.G
const field_5030 = vec2.create();
// 831 obf: bootstrap.bfk.a
const field_5031 = mat2.create();
// 831 obf: bootstrap.bfk.am
let field_5032:
    | {
          // 831 obf: bootstrap._tqe
          method_816: (arg0: boolean) => unknown;

          // 831 obf: bootstrap._tqc
          method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };

          // 831 obf: bootstrap._tqd
          method_798: () => unknown;
      }
    | undefined = undefined;
// 831 obf: bootstrap.bfk.ah
let field_5033:
    | {
          // 831 obf: bootstrap._gko
          field_1094: unknown;
          // 831 obf: bootstrap._gkp
          field_1095: unknown;
          // 831 obf: bootstrap._gkq
          field_1096: unknown;
          // 831 obf: bootstrap._gkr
          field_1097: unknown;
      }
    | undefined = undefined;
// 831 obf: bootstrap.bfk.ab
let field_5034: unknown = undefined;
// 831 obf: bootstrap.bfk.N
const field_5035 = 512;
// 831 obf: bootstrap.bfk.H
const field_5036 = 12;
// 831 obf: bootstrap.bfk.an
const field_5037 = 8;
// 831 obf: bootstrap.bfk.af
const field_5038 = field_5035 * 4 * field_5036;
// 831 obf: bootstrap.bfk.aa
const field_5039 = field_5035 * 6;
// 831 obf: bootstrap.bfk.ak
let field_5040 = -1;
// 831 obf: bootstrap.bfk.al
let field_5041: ArrayBuffer | null = null;
// 831 obf: bootstrap.bfk.M
let field_5042: Uint16Array | null = null;
// 831 obf: bootstrap.bfk.Q
let field_5043: Uint8Array | null = null;
// 831 obf: bootstrap.bfk.S
let field_5044 = -1;
// 831 obf: bootstrap.bfk.E
let field_5045 = -1;
// 831 obf: bootstrap.bfk.D
let field_5046 = -1;
// 831 obf: bootstrap.bfk.aw
let field_5047: ArrayBuffer | null = null;
// 831 obf: bootstrap.bfk.L
let field_5048: Uint16Array | null = null;
// 831 obf: bootstrap.bfk.k
let field_5049 = 0;
// 831 obf: bootstrap.bfk.h
let field_5050 = 0;
// 831 obf: bootstrap.bfk.d
let field_5051 = 0;
// 831 obf: bootstrap.bfk.u
const field_5052 = field_5036 * 4;
// 831 obf: bootstrap.bfk.b
const field_5053 = 6;
// 831 obf: bootstrap.bfk.c
const field_5054 = field_5037 * 2;
// 831 obf: bootstrap.bfk.o
const field_5055 = 2;
// 831 obf: bootstrap.bfk.Z
const field_5056 = Math.pow(2, 15) - 1;
// 831 obf: bootstrap.bfk._xld
GUIManager.field_1523 = field_5056;
// 831 obf: bootstrap.bfk.C
const field_5057 = 0;
// 831 obf: bootstrap.bfk.at
const field_5058 = 1;
// 831 obf: bootstrap.bfk.s
const field_5059 = 2;
// 831 obf: bootstrap.bfk.x
let field_5060 = field_5058;
// 831 obf: bootstrap.bfk.aq
let field_5061 = 1;
// 831 obf: bootstrap.bfk.aj
let field_5062: Texture2D | null | undefined = null;
// 831 obf: bootstrap.bfk.K
let field_5063 = false;
// 831 obf: bootstrap.bfk.I
let field_5064 = false;

// 831 obf: bootstrap.bfk._bg
(GUIManager.method_21 as
    | (() => void)
    | ((arg0: {
          // 831 obf: bootstrap._bh
          field_936: {
              gl: WebGLRenderingContext;
              method_1080: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              method_1081: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              method_1082: () => void;
              method_484: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_5014 = arg0.field_936;
    if (field_5014.gl !== undefined) {
        field_5040 = field_5014.gl.createBuffer() as number;
        field_5041 = new ArrayBuffer(field_5038);
        field_5042 = new Uint16Array(field_5041);
        field_5043 = new Uint8Array(field_5041);
        field_5046 = field_5014.gl.createBuffer() as number;
        field_5047 = new ArrayBuffer(field_5039 * 2);
        field_5048 = new Uint16Array(field_5047);
        const var1 = new ArrayBuffer(field_5035 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_5044 = field_5014.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_5035; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_5014.gl.bindBuffer(field_5014.gl.ELEMENT_ARRAY_BUFFER, field_5044);
        field_5014.gl.bufferData(field_5014.gl.ELEMENT_ARRAY_BUFFER, var1, field_5014.gl.STATIC_DRAW);
        field_5045 = field_5014.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_5035; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_5014.gl.bindBuffer(field_5014.gl.ELEMENT_ARRAY_BUFFER, field_5045);
        field_5014.gl.bufferData(field_5014.gl.ELEMENT_ARRAY_BUFFER, var1, field_5014.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_5032 = RGBAImage.method_807(var6, 4, 4, 1) as
        | {
              // 831 obf: bootstrap._tqe
              method_816: (arg0: boolean) => unknown;

              // 831 obf: bootstrap._tqc
              method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };

              // 831 obf: bootstrap._tqd
              method_798: () => unknown;
          }
        | undefined;
    method_4423();
};
// 831 obf: bootstrap.bfk.P
const method_4431 = GUIManager.method_21;

// 831 obf: bootstrap.bfk.t
const method_4432 = (arg0: number, arg1: number): boolean => {
    if (field_5049 + arg0 >= field_5038 || field_5050 + arg1 >= field_5039) {
        return false;
    }
    return true;
};

// 831 obf: bootstrap.bfk.j
const method_4433 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_5063) {
        if ((arg0 & 255) === 255) {
            arg1 = field_5063;
        }
    }
    return arg1;
};

// 831 obf: bootstrap.bfk.av
method_4423 = (): void => {
    if (field_5032!.method_816(true)) {
        const var1 = field_5032!.method_814();
        field_5033 = var1.method_791(field_5032!.method_798()) as
            | {
                  // 831 obf: bootstrap._gko
                  field_1094: unknown;
                  // 831 obf: bootstrap._gkp
                  field_1095: unknown;
                  // 831 obf: bootstrap._gkq
                  field_1096: unknown;
                  // 831 obf: bootstrap._gkr
                  field_1097: unknown;
              }
            | undefined;
        field_5034 = var1.method_767();
    }
};

// 831 obf: bootstrap.bfk.ae
const method_4434 = (arg0: number): void => {
    const var1 = (field_5025[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 831 obf: bootstrap.bfk._lwa
GUIManager.method_1063 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_5014.method_1080(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_4433(arg4, arg5);
    method_4423();
    (
        method_4424 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_5034,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4424
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_5033!.field_1094,
        field_5033!.field_1095,
        field_5033!.field_1096,
        field_5033!.field_1097,
        field_5034,
        arg5,
        false
    );
};
// 831 obf: bootstrap.bfk.z
const method_4435 = GUIManager.method_1063;

// 831 obf: bootstrap.bfk._nzi
(GUIManager.method_1064 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_4433(arg2, arg3);
    (
        method_4426 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_5034,
            arg6: boolean
        ) => void) &
            typeof method_4426
    )(arg0, arg1, arg2, field_5033!.field_1094, field_5033!.field_1095, field_5034, arg3);
};

// 831 obf: bootstrap.bfk._nzk
GUIManager.method_1065 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_4433(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_5025[arg3] === undefined) {
        method_4434(arg3);
    }
    (
        method_4427 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_5034,
            arg8: boolean
        ) => void) &
            typeof method_4427
    )(field_5025[arg3], arg0, arg1, arg2, arg4, field_5033!.field_1094, field_5033!.field_1095, field_5034, arg5);
};

// 831 obf: bootstrap.bfk._nzm
(GUIManager.method_1066 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_4433(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_5033!.field_1094;
        var2 = field_5033!.field_1095;
        arg3 = field_5034;
    }
    method_4426(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 831 obf: bootstrap.bfk._lwc
(GUIManager.method_1067 as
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
        method_4424 as ((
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
            typeof method_4424
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 831 obf: bootstrap.bfk.y
const method_4436 = GUIManager.method_1067;

// 831 obf: bootstrap.bfk._lwe
GUIManager.method_1068 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_4435(arg0, arg1, arg2, arg4, arg5, arg6);
    method_4435(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_4435(arg0, arg1, arg4, arg3, arg5, arg6);
    method_4435(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 831 obf: bootstrap.bfk._lwf
GUIManager.method_1069 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4435(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 831 obf: bootstrap.bfk._lwh
GUIManager.method_1070 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4435(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 831 obf: bootstrap.bfk._lwj
(GUIManager.method_1072 as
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
        method_4424 as ((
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
            typeof method_4424
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 831 obf: bootstrap.bfk.v
const method_4437 = GUIManager.method_1072;

// 831 obf: bootstrap.bfk._lwk
GUIManager.method_1073 = (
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
    method_4424(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 831 obf: bootstrap.bfk._nzp
GUIManager.method_1074 = (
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
            method_4424 as ((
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
                typeof method_4424
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_5026[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_5026[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_5026[0] = arg12;
        field_5026[1] = arg13;
    }
    field_5027[0] = (arg0 as number) - field_5026[0];
    field_5027[1] = (arg1 as number) - field_5026[1];
    field_5028[0] = (arg2 as number) - field_5026[0];
    field_5028[1] = (arg1 as number) - field_5026[1];
    field_5030[0] = (arg2 as number) - field_5026[0];
    field_5030[1] = (arg3 as number) - field_5026[1];
    field_5029[0] = (arg0 as number) - field_5026[0];
    field_5029[1] = (arg3 as number) - field_5026[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_5031[0] = var2;
    field_5031[1] = -var1;
    field_5031[2] = var1;
    field_5031[3] = var2;
    mat2.method_171(field_5031, field_5027);
    vec2.add(field_5027, field_5026);
    mat2.method_171(field_5031, field_5028);
    vec2.add(field_5028, field_5026);
    mat2.method_171(field_5031, field_5030);
    vec2.add(field_5030, field_5026);
    mat2.method_171(field_5031, field_5029);
    vec2.add(field_5029, field_5026);
    method_4425(
        field_5027[0],
        field_5027[1],
        field_5028[0],
        field_5028[1],
        field_5030[0],
        field_5030[1],
        field_5029[0],
        field_5029[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 831 obf: bootstrap.bfk.V
const method_4438 = GUIManager.method_1074;

// 831 obf: bootstrap.bfk._lwm
GUIManager.method_1075 = (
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
            method_4424(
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

// 831 obf: bootstrap.bfk._nzq
(GUIManager.method_1076 as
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
        field_5026[0] = arg0 + var1 / 2;
        field_5026[1] = arg1 + var2 / 2;
    } else {
        field_5026[0] = arg12;
        field_5026[1] = arg13;
    }
    field_5027[0] = arg0 - field_5026[0];
    field_5027[1] = arg1 - field_5026[1];
    field_5028[0] = arg0 + var1 - field_5026[0];
    field_5028[1] = arg1 - field_5026[1];
    field_5030[0] = arg0 + var1 - field_5026[0];
    field_5030[1] = arg1 + var2 - field_5026[1];
    field_5029[0] = arg0 - field_5026[0];
    field_5029[1] = arg1 + var2 - field_5026[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_5031[0] = var4;
    field_5031[1] = -var3;
    field_5031[2] = var3;
    field_5031[3] = var4;
    mat2.method_171(field_5031, field_5026);
    mat2.method_171(field_5031, field_5027);
    vec2.add(field_5027, field_5026);
    mat2.method_171(field_5031, field_5028);
    vec2.add(field_5028, field_5026);
    mat2.method_171(field_5031, field_5030);
    vec2.add(field_5030, field_5026);
    mat2.method_171(field_5031, field_5029);
    vec2.add(field_5029, field_5026);
    field_5026[0] = Math.min(field_5027[0], field_5028[0], field_5029[0], field_5030[0]) - arg0;
    field_5026[1] = Math.min(field_5027[1], field_5028[1], field_5029[1], field_5030[1]) - arg1;
    vec2.method_184(field_5027, field_5026);
    vec2.method_184(field_5028, field_5026);
    vec2.method_184(field_5030, field_5026);
    vec2.method_184(field_5029, field_5026);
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
            method_4425(
                field_5027[0] + var11 * var1,
                field_5027[1] + var12 * var2,
                field_5028[0] + var11 * var1,
                field_5028[1] + var12 * var2,
                field_5030[0] + var11 * var1,
                field_5030[1] + var12 * var2,
                field_5029[0] + var11 * var1,
                field_5029[1] + var12 * var2,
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

// 831 obf: bootstrap.bfk._nzs
(GUIManager.method_1077 as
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
          arg11: boolean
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
    arg11: boolean
): void => {
    field_5023[0] = arg0[0] as number;
    field_5023[1] = arg0[1] as number;
    field_5023[2] = arg0[2] as number;
    field_5023[3] = 1;
    mat4.method_185(arg3, arg4, field_5024);
    mat4.method_195(field_5024, field_5023);
    field_5023[0] /= field_5023[3];
    field_5023[1] /= field_5023[3];
    field_5023[2] /= field_5023[3];
    field_5023[0] = ((field_5023[0] + 1) / 2) * field_5021;
    field_5023[1] = ((field_5023[1] + 1) / 2) * field_5022;
    const var1 = field_5023[0] - arg1 / 2;
    const var2 = field_5023[1] - arg2 / 2;
    const var3 = field_5023[0] + arg1 / 2;
    const var4 = field_5023[1] + arg2 / 2;
    method_4424(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 831 obf: bootstrap.bfk.n
method_4424 = (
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
    if (!field_5014.method_1080(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_5051 >= field_5035 || field_5060 !== field_5058 || arg9 !== field_5062 || arg10 !== field_5063 || arg11 !== field_5064) {
        (method_4429 as ((arg0: number) => void) & typeof method_4429)(field_5051 >= field_5035 ? field_5016 : field_5018);
        field_5060 = field_5058;
        field_5062 = arg9;
        field_5063 = arg10;
        field_5064 = arg11;
    }
    let var1 = (field_5051 * 4 * field_5036) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_5014.method_1081(field_5023);
    if (field_5023[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_5023[0]) {
            (arg5 as number) += ((field_5023[0] - arg0) / var6) * var8;
            arg0 = field_5023[0];
        }
        if (arg1 < field_5023[1]) {
            (arg8 as number) -= ((field_5023[1] - arg1) / var7) * var9;
            arg1 = field_5023[1];
        }
        if (arg2 > field_5023[2]) {
            (arg7 as number) -= ((arg2 - field_5023[2]) / var6) * var8;
            arg2 = field_5023[2];
        }
        if (arg3 > field_5023[3]) {
            (arg6 as number) += ((arg3 - field_5023[3]) / var7) * var9;
            arg3 = field_5023[3];
        }
    }
    const var10 = field_5014.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_5056),
        ((arg7 as number) *= field_5056),
        ((arg6 as number) *= field_5056),
        ((arg8 as number) *= field_5056));
    field_5042![var1 * 2] = arg0;
    field_5042![var1 * 2 + 1] = arg3;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg5 as number;
    field_5042![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5042![var1 * 2] = arg2;
    field_5042![var1 * 2 + 1] = arg3;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg7 as number;
    field_5042![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5042![var1 * 2] = arg2;
    field_5042![var1 * 2 + 1] = arg1;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg7 as number;
    field_5042![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5042![var1 * 2] = arg0;
    field_5042![var1 * 2 + 1] = arg1;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg5 as number;
    field_5042![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5051++;
};

// 831 obf: bootstrap.bfk.J
method_4425 = (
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
    field_5014.method_1081(field_5023);
    if (field_5023[0] !== -1) {
        if (arg0 > field_5023[2] && arg2 > field_5023[2] && arg6 > field_5023[2] && arg4 > field_5023[2]) {
            return;
        }
        if (arg0 < field_5023[0] && arg2 < field_5023[0] && arg6 < field_5023[0] && arg4 < field_5023[0]) {
            return;
        }
        if (arg1 > field_5023[3] && arg3 > field_5023[3] && arg7 > field_5023[3] && arg5 > field_5023[3]) {
            return;
        }
        if (arg1 < field_5023[1] && arg3 < field_5023[1] && arg7 < field_5023[1] && arg5 < field_5023[1]) {
            return;
        }
    }
    if (field_5051 >= field_5035 || field_5060 !== field_5058 || arg13 !== field_5062 || arg14 !== field_5063) {
        (method_4429 as ((arg0: number) => void) & typeof method_4429)(field_5051 >= field_5035 ? field_5016 : field_5018);
        field_5060 = field_5058;
        field_5062 = arg13;
        field_5063 = arg14;
    }
    let var1 = (field_5051 * 4 * field_5036) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_5056),
        ((arg11 as number) *= field_5056),
        ((arg10 as number) *= field_5056),
        ((arg12 as number) *= field_5056));
    const var6 = field_5014.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_5042![var1 * 2] = arg4;
    field_5042![var1 * 2 + 1] = arg5;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg11 as number;
    field_5042![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5042![var1 * 2] = arg2;
    field_5042![var1 * 2 + 1] = arg3;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg11 as number;
    field_5042![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5042![var1 * 2] = arg0;
    field_5042![var1 * 2 + 1] = arg1;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg9 as number;
    field_5042![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5042![var1 * 2] = arg6;
    field_5042![var1 * 2 + 1] = arg7;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg9 as number;
    field_5042![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5051++;
};

// 831 obf: bootstrap.bfk.au
method_4426 = (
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
    const var3 = var2 * field_5036;
    const var4 = method_4432(var3, arg1.length);
    if (!var4 || field_5060 !== field_5057 || arg5 !== field_5062 || arg6 !== field_5063) {
        (method_4429 as ((arg0: number) => void) & typeof method_4429)(var4 ? field_5018 : field_5016);
        field_5060 = field_5057;
        field_5062 = arg5;
        field_5063 = arg6;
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
    const var9 = field_5049 / field_5036;
    let var10 = field_5049 / 4;
    const var11 = field_5014.getCanvasHeight();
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
        (arg3 as number) *= field_5056;
        (arg4 as number) *= field_5056;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_5042![var10 * 2] = arg0[var17 + var12] as number;
        field_5042![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_5043![var10 * 4] = var5!;
            field_5043![var10 * 4 + 1] = var6!;
            field_5043![var10 * 4 + 2] = var7!;
            field_5043![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_5043![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_5043![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_5043![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_5043![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_5042![var10 * 2] = arg3 as number;
            field_5042![var10 * 2 + 1] = arg4 as number;
        } else {
            field_5042![var10 * 2] = (arg0[var17 + var15] as number) * field_5056;
            field_5042![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_5056;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_5048![field_5050++] = var9 + arg1[var19];
    }
    field_5049 += var3;
};

// 831 obf: bootstrap.bfk.ao
method_4427 = (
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
    field_5014.method_1081(field_5023);
    if (field_5023[0] !== -1) {
        if (arg1 - arg3 > field_5023[2] || arg1 + arg3 < field_5023[0] || arg2 - arg3 > field_5023[3] || arg2 + arg3 < field_5023[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_5036;
    const var4 = (var2 - 1) * 3;
    const var5 = method_4432(var3, var4);
    if (!var5 || field_5060 !== field_5057 || arg7 !== field_5062 || arg8 !== field_5063) {
        (method_4429 as ((arg0: number) => void) & typeof method_4429)(var5 ? field_5018 : field_5016);
        field_5060 = field_5057;
        field_5062 = arg7;
        field_5063 = arg8;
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
    const var10 = field_5049 / field_5036;
    let var11 = field_5049 / 4;
    const var12 = field_5014.getCanvasHeight();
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
        arg5 *= field_5056;
        arg6 *= field_5056;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_5042![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_5042![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_5043![var11 * 4] = var6!;
            field_5043![var11 * 4 + 1] = var7!;
            field_5043![var11 * 4 + 2] = var8!;
            field_5043![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_5043![var11 * 4] = (var19 >> 24) & 255;
            field_5043![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_5043![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_5043![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_5042![var11 * 2] = arg5;
            field_5042![var11 * 2 + 1] = arg6;
        } else {
            field_5042![var11 * 2] = arg0[var18 + var16] * field_5056;
            field_5042![var11 * 2 + 1] = arg0[var18 + var17] * field_5056;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_5048![field_5050++] = var10;
            field_5048![field_5050++] = var10 + var20;
            field_5048![field_5050++] = var10 + 1;
        } else {
            field_5048![field_5050++] = var10;
            field_5048![field_5050++] = var10 + var20;
            field_5048![field_5050++] = var10 + var20 + 1;
        }
    }
    field_5049 += var3;
};

// 831 obf: bootstrap.bfk._nzu
(GUIManager.method_1078 as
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
    mat4.method_185(arg3, arg4, field_5024);
    field_5023[0] = arg0[0] as number;
    field_5023[1] = arg0[1] as number;
    field_5023[2] = arg0[2] as number;
    field_5023[3] = 1;
    mat4.method_195(field_5024, field_5023);
    field_5023[0] /= field_5023[3];
    field_5023[1] /= field_5023[3];
    field_5023[2] /= field_5023[3];
    field_5023[0] = ((field_5023[0] + 1) / 2) * field_5021;
    field_5023[1] = ((field_5023[1] + 1) / 2) * field_5022;
    const var1 = field_5023[0];
    const var2 = field_5023[1];
    field_5023[0] = arg1[0] as number;
    field_5023[1] = arg1[1] as number;
    field_5023[2] = arg1[2] as number;
    field_5023[3] = 1;
    mat4.method_195(field_5024, field_5023);
    field_5023[0] /= field_5023[3];
    field_5023[1] /= field_5023[3];
    field_5023[2] /= field_5023[3];
    field_5023[0] = ((field_5023[0] + 1) / 2) * field_5021;
    field_5023[1] = ((field_5023[1] + 1) / 2) * field_5022;
    const var3 = field_5023[0];
    const var4 = field_5023[1];
    (
        method_4428 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_4428
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 831 obf: bootstrap.bfk._nzn
(GUIManager.method_1071 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_5014.method_1081(field_5023);
    if (field_5023[0] !== -1) {
        if (arg0 > field_5023[2] && arg2 > field_5023[2]) {
            return;
        }
        if (arg0 < field_5023[0] && arg2 < field_5023[0]) {
            return;
        }
        if (arg1 > field_5023[3] && arg3 > field_5023[3]) {
            return;
        }
        if (arg1 < field_5023[1] && arg3 < field_5023[1]) {
            return;
        }
    }
    if (field_5051 >= field_5035 || field_5060 !== field_5059 || field_5061 !== arg4 || arg6 !== field_5063) {
        (method_4429 as ((arg0: number) => void) & typeof method_4429)(field_5051 >= field_5035 ? field_5016 : field_5018);
        field_5060 = field_5059;
        field_5061 = arg4;
        field_5063 = arg6;
    }
    let var1 = (field_5051 * 2 * field_5037) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_5014.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_5042![var1 * 2] = arg0;
    field_5042![var1 * 2 + 1] = arg1;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5042![var1 * 2] = arg2;
    field_5042![var1 * 2 + 1] = arg3;
    var1++;
    field_5043![var1 * 4] = var2;
    field_5043![var1 * 4 + 1] = var3;
    field_5043![var1 * 4 + 2] = var4;
    field_5043![var1 * 4 + 3] = var5;
    var1++;
    field_5051++;
};
// 831 obf: bootstrap.bfk.X
method_4428 = GUIManager.method_1071;
// 831 obf: bootstrap.bfk.e
const field_5065 = new EffectList([EffectType.field_680]);
// 831 obf: bootstrap.bfk.R
const field_5066 = new EffectList([EffectType.field_680, EffectType.field_666]);
// 831 obf: bootstrap.bfk.F
const field_5067 = new EffectList([EffectType.field_680, EffectType.field_666, EffectType.field_668]);

// 831 obf: bootstrap.bfk._bsm
GUIManager.method_844 = (arg0?: number) => {
    if (field_5060 === field_5057) {
        if (field_5050 === 0) {
            return;
        }
    } else if (field_5051 === 0) {
        return;
    }

    if (field_5019 === GUIManager.field_1521) {
        method_4430();
    }
    field_5014.setBlendState(!field_5063);
    let var1: GLProgram;
    let var2: number;
    if (field_5060 === field_5059) {
        const var3: EffectList = field_5065;
        var1 = ShaderManager.method_394(ShaderType.field_988.id, var3);
        field_5014.gl.lineWidth(field_5061);
        var2 = field_5037;
    } else {
        let var4: EffectList = field_5065;
        if (field_5064 && field_5062 !== null) {
            var4 = field_5067;
        } else if (field_5062 !== null) {
            var4 = field_5066;
        }

        var1 = ShaderManager.method_394(ShaderType.field_980.id, var4);
        var2 = field_5036;
    }
    ShaderManager.method_431(var1, true);
    field_5014.gl.bindBuffer(field_5014.gl.ARRAY_BUFFER, field_5040);
    field_5014.gl.bufferData(field_5014.gl.ARRAY_BUFFER, field_5041, field_5014.gl.DYNAMIC_DRAW);
    if (field_5060 !== field_5059 && field_5062 !== null) {
        const var5 = field_5014.bindTexture(TextureUnits.field_980, field_5062!.method_442(), field_5014.gl.TEXTURE_2D);
        field_5014.gl.uniform1i(var1.method_410(ShaderElement.field_725.id)!, var5);
    }
    field_5014.gl.uniformMatrix4fv(var1.method_410(ShaderElement.field_708.id)!, false, field_5020);
    field_5014.gl.vertexAttribPointer(var1.method_412(ShaderElement.field_827.id), 2, field_5014.gl.SHORT, false, var2, 0);
    field_5014.gl.vertexAttribPointer(var1.method_412(ShaderElement.field_829.id), 4, field_5014.gl.UNSIGNED_BYTE, false, var2, 4);
    if (field_5060 !== field_5059 && field_5062 !== null) {
        field_5014.gl.vertexAttribPointer(var1.method_412(ShaderElement.field_834.id), 2, field_5014.gl.SHORT, false, var2, 8);
    }
    if (!field_5015) {
        if (field_5060 === field_5058) {
            field_5014.gl.bindBuffer(field_5014.gl.ELEMENT_ARRAY_BUFFER, field_5044);
            field_5014.gl.drawElements(field_5014.gl.TRIANGLES, field_5051 * 6, field_5014.gl.UNSIGNED_SHORT, 0);
        } else if (field_5060 === field_5057) {
            field_5014.gl.bindBuffer(field_5014.gl.ELEMENT_ARRAY_BUFFER, field_5046);
            field_5014.gl.bufferData(field_5014.gl.ELEMENT_ARRAY_BUFFER, field_5047, field_5014.gl.DYNAMIC_DRAW);
            field_5014.gl.drawElements(field_5014.gl.TRIANGLES, field_5050, field_5014.gl.UNSIGNED_SHORT, 0);
        } else if (field_5060 === field_5059) {
            field_5014.gl.bindBuffer(field_5014.gl.ELEMENT_ARRAY_BUFFER, field_5045);
            field_5014.gl.drawElements(field_5014.gl.LINES, field_5051 * 2, field_5014.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_5014.method_1082();
    field_5014.method_484();
    field_5049 = 0;
    field_5050 = 0;
    field_5051 = 0;
};
// 831 obf: bootstrap.bfk.r
method_4429 = GUIManager.method_844;

// 831 obf: bootstrap.bfk._ksr
GUIManager.method_1079 = (arg0: number, arg1: number, arg2: number): void => {
    field_5019 = arg0;
    if (field_5019 === GUIManager.field_1522) {
        field_5021 = arg1;
        field_5022 = arg2;
    } else {
        field_5021 = field_5014.getCanvasWidth();
        field_5022 = field_5014.getCanvasHeight();
    }
    mat4.ortho(0, field_5021, 0, field_5022, 0.1, 5e3, field_5020);
};

// 831 obf: bootstrap.bfk.m
method_4430 = (): void => {
    if (field_5021 !== field_5014.getCanvasWidth() || field_5022 !== field_5014.getCanvasHeight()) {
        field_5021 = field_5014.getCanvasWidth();
        field_5022 = field_5014.getCanvasHeight();
        mat4.ortho(0, field_5021, 0, field_5022, 0.1, 5e3, field_5020);
    }
};
