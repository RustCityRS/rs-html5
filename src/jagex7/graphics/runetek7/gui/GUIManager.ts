import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_131 } from '../../../unidentified/class_131';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';

// 789 obf: bootstrap.bvr.aq
let method_4444: () => void;
// 789 obf: bootstrap.bvr.q
let method_4445: (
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
// 789 obf: bootstrap.bvr.I
let method_4446: (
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
// 789 obf: bootstrap.bvr.an
let method_4447: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 789 obf: bootstrap.bvr.aj
let method_4448: (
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
// 789 obf: bootstrap.bvr.ag
let method_4449: () => void;
// 789 obf: bootstrap.bvr.B
let method_4450: () => void;
// 789 obf: bootstrap.bvr.o
let method_4451: () => void;

// Candidate method: _bi = init

// 789 obf: bootstrap.bvr.T
const field_5036 = false;
// 789 obf: bootstrap.bvr.au
// 789 obf: bootstrap.bvr
export const GUIManager = new class_131() as class_131 & {
    field_1297: number;
    field_1298: number;
    field_1299: number;
};
// 789 obf: bootstrap.bvr.N
let field_5038: {
    // 789 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 789 obf: bootstrap._hkv
    method_1203: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 789 obf: bootstrap._lxw
    method_1204: (arg0: Float32Array) => void;

    // 789 obf: bootstrap._lxf
    getCanvasHeight: () => number;

    // 789 obf: bootstrap._lxl
    setBlendState: (arg0: boolean) => void;

    // 789 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 789 obf: bootstrap._lzh
    method_1205: () => void;

    // 789 obf: bootstrap._lyv
    method_511: () => void;

    // 789 obf: bootstrap._lxd
    getCanvasWidth: () => number;
};
// 789 obf: bootstrap.bvr.i
let field_5039 = false;

// 789 obf: bootstrap.bvr._llk
GUIManager.method_1190 = (): void => {
    field_5039 = !field_5039;
};
// 789 obf: bootstrap.bvr.y
const field_5040 = 0;
// 789 obf: bootstrap.bvr.av
const field_5041 = 1;
// 789 obf: bootstrap.bvr.S
const field_5042 = 2;
// 789 obf: bootstrap.bvr._wiz
GUIManager.field_1297 = 1;
// 789 obf: bootstrap.bvr._wja
GUIManager.field_1298 = 2;
// 789 obf: bootstrap.bvr.z
let field_5043 = GUIManager.field_1297;
// 789 obf: bootstrap.bvr.V
const field_5044 = mat4.create();
// 789 obf: bootstrap.bvr.b
let field_5045 = -1;
let field_5046 = -1;
// 789 obf: bootstrap.bvr.ad
const field_5047 = new Float32Array(4);
// 789 obf: bootstrap.bvr.ak
const field_5048 = mat4.method_369();
// 789 obf: bootstrap.bvr.k
const field_5049: Record<number, number[]> = {};
// 789 obf: bootstrap.bvr.ab
const field_5050 = vec2.create();
// 789 obf: bootstrap.bvr.X
const field_5051 = vec2.create();
// 789 obf: bootstrap.bvr.Y
const field_5052 = vec2.create();
// 789 obf: bootstrap.bvr.s
const field_5053 = vec2.create();
// 789 obf: bootstrap.bvr.F
const field_5054 = vec2.create();
// 789 obf: bootstrap.bvr.c
const field_5055 = mat2.create();
// 789 obf: bootstrap.bvr.ah
let field_5056:
    | {
          // 789 obf: bootstrap._stm
          method_857: (arg0: boolean) => unknown;

          // 789 obf: bootstrap._stk
          method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };

          // 789 obf: bootstrap._stl
          method_249: () => unknown;
      }
    | undefined = undefined;
// 789 obf: bootstrap.bvr.ac
let field_5057:
    | {
          // 789 obf: bootstrap._gfr
          field_319: unknown;
          // 789 obf: bootstrap._gft
          field_321: unknown;
          // 789 obf: bootstrap._gfv
          field_320: unknown;
          // 789 obf: bootstrap._gfw
          field_322: unknown;
      }
    | undefined = undefined;
// 789 obf: bootstrap.bvr.W
let field_5058: unknown = undefined;
// 789 obf: bootstrap.bvr.M
const field_5059 = 512;
// 789 obf: bootstrap.bvr.G
const field_5060 = 12;
// 789 obf: bootstrap.bvr.ai
const field_5061 = 8;
// 789 obf: bootstrap.bvr.aa
const field_5062 = field_5059 * 4 * field_5060;
// 789 obf: bootstrap.bvr.U
const field_5063 = field_5059 * 6;
// 789 obf: bootstrap.bvr.ap
let field_5064 = -1;
// 789 obf: bootstrap.bvr.at
let field_5065: ArrayBuffer | null = null;
// 789 obf: bootstrap.bvr.L
let field_5066: Uint16Array | null = null;
// 789 obf: bootstrap.bvr.P
let field_5067: Uint8Array | null = null;
// 789 obf: bootstrap.bvr.R
let field_5068 = -1;
// 789 obf: bootstrap.bvr.D
let field_5069 = -1;
// 789 obf: bootstrap.bvr.C
let field_5070 = -1;
// 789 obf: bootstrap.bvr.ar
let field_5071: ArrayBuffer | null = null;
// 789 obf: bootstrap.bvr.K
let field_5072: Uint16Array | null = null;
// 789 obf: bootstrap.bvr.n
let field_5073 = 0;
// 789 obf: bootstrap.bvr.j
let field_5074 = 0;
// 789 obf: bootstrap.bvr.g
let field_5075 = 0;
// 789 obf: bootstrap.bvr.v
const field_5076 = field_5060 * 4;
// 789 obf: bootstrap.bvr.d
const field_5077 = 6;
// 789 obf: bootstrap.bvr.f
const field_5078 = field_5061 * 2;
// 789 obf: bootstrap.bvr.r
const field_5079 = 2;
// 789 obf: bootstrap.bvr.e
const field_5080 = Math.pow(2, 15) - 1;
// 789 obf: bootstrap.bvr._wjc
GUIManager.field_1299 = field_5080;
// 789 obf: bootstrap.bvr.A
const field_5081 = 0;
// 789 obf: bootstrap.bvr.am
const field_5082 = 1;
// 789 obf: bootstrap.bvr.t
const field_5083 = 2;
// 789 obf: bootstrap.bvr.x
let field_5084 = field_5082;
// 789 obf: bootstrap.bvr.al
let field_5085 = 1;
// 789 obf: bootstrap.bvr.ae
let field_5086: Texture2D | null | undefined = null;
// 789 obf: bootstrap.bvr.J
let field_5087 = false;
// 789 obf: bootstrap.bvr.H
let field_5088 = false;

// 789 obf: bootstrap.bvr._bi
(GUIManager.method_27 as
    | (() => void)
    | ((arg0: {
          // 789 obf: bootstrap._bj
          field_259: {
              gl: WebGLRenderingContext;
              method_1203: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              method_1204: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              method_1205: () => void;
              method_511: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_5038 = arg0.field_259;
    if (field_5038.gl !== undefined) {
        field_5064 = field_5038.gl.createBuffer() as number;
        field_5065 = new ArrayBuffer(field_5062);
        field_5066 = new Uint16Array(field_5065);
        field_5067 = new Uint8Array(field_5065);
        field_5070 = field_5038.gl.createBuffer() as number;
        field_5071 = new ArrayBuffer(field_5063 * 2);
        field_5072 = new Uint16Array(field_5071);
        const var1 = new ArrayBuffer(field_5059 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_5068 = field_5038.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_5059; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_5038.gl.bindBuffer(field_5038.gl.ELEMENT_ARRAY_BUFFER, field_5068);
        field_5038.gl.bufferData(field_5038.gl.ELEMENT_ARRAY_BUFFER, var1, field_5038.gl.STATIC_DRAW);
        field_5069 = field_5038.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_5059; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_5038.gl.bindBuffer(field_5038.gl.ELEMENT_ARRAY_BUFFER, field_5069);
        field_5038.gl.bufferData(field_5038.gl.ELEMENT_ARRAY_BUFFER, var1, field_5038.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_5056 = RGBAImage.method_258(var6, 4, 4, 1) as
        | {
              // 789 obf: bootstrap._stm
              method_857: (arg0: boolean) => unknown;

              // 789 obf: bootstrap._stk
              method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };

              // 789 obf: bootstrap._stl
              method_249: () => unknown;
          }
        | undefined;
    method_4444();
};
// 789 obf: bootstrap.bvr.O
const method_4452 = GUIManager.method_27;

// 789 obf: bootstrap.bvr.u
const method_4453 = (arg0: number, arg1: number): boolean => {
    if (field_5073 + arg0 >= field_5062 || field_5074 + arg1 >= field_5063) {
        return false;
    }
    return true;
};

// 789 obf: bootstrap.bvr.m
const method_4454 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_5087) {
        if ((arg0 & 255) === 255) {
            arg1 = field_5087;
        }
    }
    return arg1;
};

// 789 obf: bootstrap.bvr.aq
method_4444 = (): void => {
    if (field_5056!.method_857(true)) {
        const var1 = field_5056!.method_824();
        field_5057 = var1.method_237(field_5056!.method_249()) as
            | {
                  // 789 obf: bootstrap._gfr
                  field_319: unknown;
                  // 789 obf: bootstrap._gft
                  field_321: unknown;
                  // 789 obf: bootstrap._gfv
                  field_320: unknown;
                  // 789 obf: bootstrap._gfw
                  field_322: unknown;
              }
            | undefined;
        field_5058 = var1.method_195();
    }
};

// 789 obf: bootstrap.bvr.Z
const method_4455 = (arg0: number): void => {
    const var1 = (field_5049[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 789 obf: bootstrap.bvr._llm
GUIManager.method_1191 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_5038.method_1203(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_4454(arg4, arg5);
    method_4444();
    (
        method_4445 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_5058,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4445
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_5057!.field_319,
        field_5057!.field_321,
        field_5057!.field_320,
        field_5057!.field_322,
        field_5058,
        arg5,
        false
    );
};
// 789 obf: bootstrap.bvr.ax
const method_4456 = GUIManager.method_1191;

// 789 obf: bootstrap.bvr._nmb
(GUIManager.method_1192 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_4454(arg2, arg3);
    (
        method_4447 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_5058,
            arg6: boolean
        ) => void) &
            typeof method_4447
    )(arg0, arg1, arg2, field_5057!.field_319, field_5057!.field_321, field_5058, arg3);
};

// 789 obf: bootstrap.bvr._nmc
GUIManager.method_1193 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_4454(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_5049[arg3] === undefined) {
        method_4455(arg3);
    }
    (
        method_4448 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_5058,
            arg8: boolean
        ) => void) &
            typeof method_4448
    )(field_5049[arg3], arg0, arg1, arg2, arg4, field_5057!.field_319, field_5057!.field_321, field_5058, arg5);
};

// 789 obf: bootstrap.bvr._nmd
(GUIManager.method_1194 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_4454(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_5057!.field_319;
        var2 = field_5057!.field_321;
        arg3 = field_5058;
    }
    method_4447(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 789 obf: bootstrap.bvr._lln
(GUIManager.method_810 as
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
        method_4445 as ((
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
            typeof method_4445
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 789 obf: bootstrap.bvr.aw
const method_4457 = GUIManager.method_810;

// 789 obf: bootstrap.bvr._llp
GUIManager.method_1195 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_4456(arg0, arg1, arg2, arg4, arg5, arg6);
    method_4456(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_4456(arg0, arg1, arg4, arg3, arg5, arg6);
    method_4456(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 789 obf: bootstrap.bvr._llq
GUIManager.method_1196 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4456(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 789 obf: bootstrap.bvr._lls
GUIManager.method_811 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4456(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 789 obf: bootstrap.bvr._llu
(GUIManager.method_812 as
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
        method_4445 as ((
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
            typeof method_4445
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 789 obf: bootstrap.bvr.ao
const method_4458 = GUIManager.method_812;

// 789 obf: bootstrap.bvr._llw
GUIManager.method_1198 = (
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
    method_4445(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 789 obf: bootstrap.bvr._nmg
GUIManager.method_1199 = (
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
            method_4445 as ((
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
                typeof method_4445
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_5050[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_5050[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_5050[0] = arg12;
        field_5050[1] = arg13;
    }
    field_5051[0] = (arg0 as number) - field_5050[0];
    field_5051[1] = (arg1 as number) - field_5050[1];
    field_5052[0] = (arg2 as number) - field_5050[0];
    field_5052[1] = (arg1 as number) - field_5050[1];
    field_5054[0] = (arg2 as number) - field_5050[0];
    field_5054[1] = (arg3 as number) - field_5050[1];
    field_5053[0] = (arg0 as number) - field_5050[0];
    field_5053[1] = (arg3 as number) - field_5050[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_5055[0] = var2;
    field_5055[1] = -var1;
    field_5055[2] = var1;
    field_5055[3] = var2;
    mat2.method_1189(field_5055, field_5051);
    vec2.add(field_5051, field_5050);
    mat2.method_1189(field_5055, field_5052);
    vec2.add(field_5052, field_5050);
    mat2.method_1189(field_5055, field_5054);
    vec2.add(field_5054, field_5050);
    mat2.method_1189(field_5055, field_5053);
    vec2.add(field_5053, field_5050);
    method_4446(
        field_5051[0],
        field_5051[1],
        field_5052[0],
        field_5052[1],
        field_5054[0],
        field_5054[1],
        field_5053[0],
        field_5053[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 789 obf: bootstrap.bvr.af
const method_4459 = GUIManager.method_1199;

// 789 obf: bootstrap.bvr._lly
GUIManager.method_925 = (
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
            method_4445(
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

// 789 obf: bootstrap.bvr._nmi
(GUIManager.method_926 as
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
        field_5050[0] = arg0 + var1 / 2;
        field_5050[1] = arg1 + var2 / 2;
    } else {
        field_5050[0] = arg12;
        field_5050[1] = arg13;
    }
    field_5051[0] = arg0 - field_5050[0];
    field_5051[1] = arg1 - field_5050[1];
    field_5052[0] = arg0 + var1 - field_5050[0];
    field_5052[1] = arg1 - field_5050[1];
    field_5054[0] = arg0 + var1 - field_5050[0];
    field_5054[1] = arg1 + var2 - field_5050[1];
    field_5053[0] = arg0 - field_5050[0];
    field_5053[1] = arg1 + var2 - field_5050[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_5055[0] = var4;
    field_5055[1] = -var3;
    field_5055[2] = var3;
    field_5055[3] = var4;
    mat2.method_1189(field_5055, field_5050);
    mat2.method_1189(field_5055, field_5051);
    vec2.add(field_5051, field_5050);
    mat2.method_1189(field_5055, field_5052);
    vec2.add(field_5052, field_5050);
    mat2.method_1189(field_5055, field_5054);
    vec2.add(field_5054, field_5050);
    mat2.method_1189(field_5055, field_5053);
    vec2.add(field_5053, field_5050);
    field_5050[0] = Math.min(field_5051[0], field_5052[0], field_5053[0], field_5054[0]) - arg0;
    field_5050[1] = Math.min(field_5051[1], field_5052[1], field_5053[1], field_5054[1]) - arg1;
    vec2.method_370(field_5051, field_5050);
    vec2.method_370(field_5052, field_5050);
    vec2.method_370(field_5054, field_5050);
    vec2.method_370(field_5053, field_5050);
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
            method_4446(
                field_5051[0] + var11 * var1,
                field_5051[1] + var12 * var2,
                field_5052[0] + var11 * var1,
                field_5052[1] + var12 * var2,
                field_5054[0] + var11 * var1,
                field_5054[1] + var12 * var2,
                field_5053[0] + var11 * var1,
                field_5053[1] + var12 * var2,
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

// 789 obf: bootstrap.bvr._nmj
(GUIManager.method_1200 as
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
    field_5047[0] = arg0[0] as number;
    field_5047[1] = arg0[1] as number;
    field_5047[2] = arg0[2] as number;
    field_5047[3] = 1;
    mat4.method_371(arg3, arg4, field_5048);
    mat4.method_382(field_5048, field_5047);
    field_5047[0] /= field_5047[3];
    field_5047[1] /= field_5047[3];
    field_5047[2] /= field_5047[3];
    field_5047[0] = ((field_5047[0] + 1) / 2) * field_5045;
    field_5047[1] = ((field_5047[1] + 1) / 2) * field_5046;
    const var1 = field_5047[0] - arg1 / 2;
    const var2 = field_5047[1] - arg2 / 2;
    const var3 = field_5047[0] + arg1 / 2;
    const var4 = field_5047[1] + arg2 / 2;
    method_4445(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 789 obf: bootstrap.bvr.q
method_4445 = (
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
    if (!field_5038.method_1203(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_5075 >= field_5059 || field_5084 !== field_5082 || arg9 !== field_5086 || arg10 !== field_5087 || arg11 !== field_5088) {
        (method_4450 as ((arg0: number) => void) & typeof method_4450)(field_5075 >= field_5059 ? field_5040 : field_5042);
        field_5084 = field_5082;
        field_5086 = arg9;
        field_5087 = arg10;
        field_5088 = arg11;
    }
    let var1 = (field_5075 * 4 * field_5060) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_5038.method_1204(field_5047);
    if (field_5047[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_5047[0]) {
            (arg5 as number) += ((field_5047[0] - arg0) / var6) * var8;
            arg0 = field_5047[0];
        }
        if (arg1 < field_5047[1]) {
            (arg8 as number) -= ((field_5047[1] - arg1) / var7) * var9;
            arg1 = field_5047[1];
        }
        if (arg2 > field_5047[2]) {
            (arg7 as number) -= ((arg2 - field_5047[2]) / var6) * var8;
            arg2 = field_5047[2];
        }
        if (arg3 > field_5047[3]) {
            (arg6 as number) += ((arg3 - field_5047[3]) / var7) * var9;
            arg3 = field_5047[3];
        }
    }
    const var10 = field_5038.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_5080),
        ((arg7 as number) *= field_5080),
        ((arg6 as number) *= field_5080),
        ((arg8 as number) *= field_5080));
    field_5066![var1 * 2] = arg0;
    field_5066![var1 * 2 + 1] = arg3;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg5 as number;
    field_5066![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5066![var1 * 2] = arg2;
    field_5066![var1 * 2 + 1] = arg3;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg7 as number;
    field_5066![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5066![var1 * 2] = arg2;
    field_5066![var1 * 2 + 1] = arg1;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg7 as number;
    field_5066![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5066![var1 * 2] = arg0;
    field_5066![var1 * 2 + 1] = arg1;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg5 as number;
    field_5066![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5075++;
};

// 789 obf: bootstrap.bvr.I
method_4446 = (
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
    field_5038.method_1204(field_5047);
    if (field_5047[0] !== -1) {
        if (arg0 > field_5047[2] && arg2 > field_5047[2] && arg6 > field_5047[2] && arg4 > field_5047[2]) {
            return;
        }
        if (arg0 < field_5047[0] && arg2 < field_5047[0] && arg6 < field_5047[0] && arg4 < field_5047[0]) {
            return;
        }
        if (arg1 > field_5047[3] && arg3 > field_5047[3] && arg7 > field_5047[3] && arg5 > field_5047[3]) {
            return;
        }
        if (arg1 < field_5047[1] && arg3 < field_5047[1] && arg7 < field_5047[1] && arg5 < field_5047[1]) {
            return;
        }
    }
    if (field_5075 >= field_5059 || field_5084 !== field_5082 || arg13 !== field_5086 || arg14 !== field_5087) {
        (method_4450 as ((arg0: number) => void) & typeof method_4450)(field_5075 >= field_5059 ? field_5040 : field_5042);
        field_5084 = field_5082;
        field_5086 = arg13;
        field_5087 = arg14;
    }
    let var1 = (field_5075 * 4 * field_5060) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_5080),
        ((arg11 as number) *= field_5080),
        ((arg10 as number) *= field_5080),
        ((arg12 as number) *= field_5080));
    const var6 = field_5038.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_5066![var1 * 2] = arg4;
    field_5066![var1 * 2 + 1] = arg5;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg11 as number;
    field_5066![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5066![var1 * 2] = arg2;
    field_5066![var1 * 2 + 1] = arg3;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg11 as number;
    field_5066![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5066![var1 * 2] = arg0;
    field_5066![var1 * 2 + 1] = arg1;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg9 as number;
    field_5066![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5066![var1 * 2] = arg6;
    field_5066![var1 * 2 + 1] = arg7;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg9 as number;
    field_5066![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5075++;
};

// 789 obf: bootstrap.bvr.an
method_4447 = (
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
    const var3 = var2 * field_5060;
    const var4 = method_4453(var3, arg1.length);
    if (!var4 || field_5084 !== field_5081 || arg5 !== field_5086 || arg6 !== field_5087) {
        (method_4450 as ((arg0: number) => void) & typeof method_4450)(var4 ? field_5042 : field_5040);
        field_5084 = field_5081;
        field_5086 = arg5;
        field_5087 = arg6;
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
    const var9 = field_5073 / field_5060;
    let var10 = field_5073 / 4;
    const var11 = field_5038.getCanvasHeight();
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
        (arg3 as number) *= field_5080;
        (arg4 as number) *= field_5080;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_5066![var10 * 2] = arg0[var17 + var12] as number;
        field_5066![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_5067![var10 * 4] = var5!;
            field_5067![var10 * 4 + 1] = var6!;
            field_5067![var10 * 4 + 2] = var7!;
            field_5067![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_5067![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_5067![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_5067![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_5067![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_5066![var10 * 2] = arg3 as number;
            field_5066![var10 * 2 + 1] = arg4 as number;
        } else {
            field_5066![var10 * 2] = (arg0[var17 + var15] as number) * field_5080;
            field_5066![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_5080;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_5072![field_5074++] = var9 + arg1[var19];
    }
    field_5073 += var3;
};

// 789 obf: bootstrap.bvr.aj
method_4448 = (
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
    field_5038.method_1204(field_5047);
    if (field_5047[0] !== -1) {
        if (arg1 - arg3 > field_5047[2] || arg1 + arg3 < field_5047[0] || arg2 - arg3 > field_5047[3] || arg2 + arg3 < field_5047[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_5060;
    const var4 = (var2 - 1) * 3;
    const var5 = method_4453(var3, var4);
    if (!var5 || field_5084 !== field_5081 || arg7 !== field_5086 || arg8 !== field_5087) {
        (method_4450 as ((arg0: number) => void) & typeof method_4450)(var5 ? field_5042 : field_5040);
        field_5084 = field_5081;
        field_5086 = arg7;
        field_5087 = arg8;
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
    const var10 = field_5073 / field_5060;
    let var11 = field_5073 / 4;
    const var12 = field_5038.getCanvasHeight();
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
        arg5 *= field_5080;
        arg6 *= field_5080;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_5066![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_5066![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_5067![var11 * 4] = var6!;
            field_5067![var11 * 4 + 1] = var7!;
            field_5067![var11 * 4 + 2] = var8!;
            field_5067![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_5067![var11 * 4] = (var19 >> 24) & 255;
            field_5067![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_5067![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_5067![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_5066![var11 * 2] = arg5;
            field_5066![var11 * 2 + 1] = arg6;
        } else {
            field_5066![var11 * 2] = arg0[var18 + var16] * field_5080;
            field_5066![var11 * 2 + 1] = arg0[var18 + var17] * field_5080;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_5072![field_5074++] = var10;
            field_5072![field_5074++] = var10 + var20;
            field_5072![field_5074++] = var10 + 1;
        } else {
            field_5072![field_5074++] = var10;
            field_5072![field_5074++] = var10 + var20;
            field_5072![field_5074++] = var10 + var20 + 1;
        }
    }
    field_5073 += var3;
};

// 789 obf: bootstrap.bvr._nmk
(GUIManager.method_1201 as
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
    mat4.method_371(arg3, arg4, field_5048);
    field_5047[0] = arg0[0] as number;
    field_5047[1] = arg0[1] as number;
    field_5047[2] = arg0[2] as number;
    field_5047[3] = 1;
    mat4.method_382(field_5048, field_5047);
    field_5047[0] /= field_5047[3];
    field_5047[1] /= field_5047[3];
    field_5047[2] /= field_5047[3];
    field_5047[0] = ((field_5047[0] + 1) / 2) * field_5045;
    field_5047[1] = ((field_5047[1] + 1) / 2) * field_5046;
    const var1 = field_5047[0];
    const var2 = field_5047[1];
    field_5047[0] = arg1[0] as number;
    field_5047[1] = arg1[1] as number;
    field_5047[2] = arg1[2] as number;
    field_5047[3] = 1;
    mat4.method_382(field_5048, field_5047);
    field_5047[0] /= field_5047[3];
    field_5047[1] /= field_5047[3];
    field_5047[2] /= field_5047[3];
    field_5047[0] = ((field_5047[0] + 1) / 2) * field_5045;
    field_5047[1] = ((field_5047[1] + 1) / 2) * field_5046;
    const var3 = field_5047[0];
    const var4 = field_5047[1];
    (
        method_4449 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_4449
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 789 obf: bootstrap.bvr._nmf
(GUIManager.method_1197 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_5038.method_1204(field_5047);
    if (field_5047[0] !== -1) {
        if (arg0 > field_5047[2] && arg2 > field_5047[2]) {
            return;
        }
        if (arg0 < field_5047[0] && arg2 < field_5047[0]) {
            return;
        }
        if (arg1 > field_5047[3] && arg3 > field_5047[3]) {
            return;
        }
        if (arg1 < field_5047[1] && arg3 < field_5047[1]) {
            return;
        }
    }
    if (field_5075 >= field_5059 || field_5084 !== field_5083 || field_5085 !== arg4 || arg6 !== field_5087) {
        (method_4450 as ((arg0: number) => void) & typeof method_4450)(field_5075 >= field_5059 ? field_5040 : field_5042);
        field_5084 = field_5083;
        field_5085 = arg4;
        field_5087 = arg6;
    }
    let var1 = (field_5075 * 2 * field_5061) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_5038.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_5066![var1 * 2] = arg0;
    field_5066![var1 * 2 + 1] = arg1;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5066![var1 * 2] = arg2;
    field_5066![var1 * 2 + 1] = arg3;
    var1++;
    field_5067![var1 * 4] = var2;
    field_5067![var1 * 4 + 1] = var3;
    field_5067![var1 * 4 + 2] = var4;
    field_5067![var1 * 4 + 3] = var5;
    var1++;
    field_5075++;
};
// 789 obf: bootstrap.bvr.ag
method_4449 = GUIManager.method_1197;
// 789 obf: bootstrap.bvr.h
const field_5089 = new EffectList([EffectType.field_610]);
// 789 obf: bootstrap.bvr.Q
const field_5090 = new EffectList([EffectType.field_610, EffectType.field_597]);
// 789 obf: bootstrap.bvr.E
const field_5091 = new EffectList([EffectType.field_610, EffectType.field_597, EffectType.field_251]);

// 789 obf: bootstrap.bvr._brn
GUIManager.method_870 = (arg0?: number) => {
    if (field_5084 === field_5081) {
        if (field_5074 === 0) {
            return;
        }
    } else if (field_5075 === 0) {
        return;
    }

    if (field_5043 === GUIManager.field_1297) {
        method_4451();
    }
    field_5038.setBlendState(!field_5087);
    let var1: GLProgram;
    let var2: number;
    if (field_5084 === field_5083) {
        const var3: EffectList = field_5089;
        var1 = ShaderManager.getShader(ShaderType.field_675.id, var3);
        field_5038.gl.lineWidth(field_5085);
        var2 = field_5061;
    } else {
        let var4: EffectList = field_5089;
        if (field_5088 && field_5086 !== null) {
            var4 = field_5091;
        } else if (field_5086 !== null) {
            var4 = field_5090;
        }

        var1 = ShaderManager.getShader(ShaderType.field_246.id, var4);
        var2 = field_5060;
    }
    ShaderManager.method_507(var1, true);
    field_5038.gl.bindBuffer(field_5038.gl.ARRAY_BUFFER, field_5064);
    field_5038.gl.bufferData(field_5038.gl.ARRAY_BUFFER, field_5065, field_5038.gl.DYNAMIC_DRAW);
    if (field_5084 !== field_5083 && field_5086 !== null) {
        const var5 = field_5038.bindTexture(TextureUnits.field_246, field_5086!.method_178(), field_5038.gl.TEXTURE_2D);
        field_5038.gl.uniform1i(var1.method_488(ShaderElement.field_357.id)!, var5);
    }
    field_5038.gl.uniformMatrix4fv(var1.method_488(ShaderElement.field_340.id)!, false, field_5044);
    field_5038.gl.vertexAttribPointer(var1.method_490(ShaderElement.field_459.id), 2, field_5038.gl.SHORT, false, var2, 0);
    field_5038.gl.vertexAttribPointer(var1.method_490(ShaderElement.field_461.id), 4, field_5038.gl.UNSIGNED_BYTE, false, var2, 4);
    if (field_5084 !== field_5083 && field_5086 !== null) {
        field_5038.gl.vertexAttribPointer(var1.method_490(ShaderElement.field_466.id), 2, field_5038.gl.SHORT, false, var2, 8);
    }
    if (!field_5039) {
        if (field_5084 === field_5082) {
            field_5038.gl.bindBuffer(field_5038.gl.ELEMENT_ARRAY_BUFFER, field_5068);
            field_5038.gl.drawElements(field_5038.gl.TRIANGLES, field_5075 * 6, field_5038.gl.UNSIGNED_SHORT, 0);
        } else if (field_5084 === field_5081) {
            field_5038.gl.bindBuffer(field_5038.gl.ELEMENT_ARRAY_BUFFER, field_5070);
            field_5038.gl.bufferData(field_5038.gl.ELEMENT_ARRAY_BUFFER, field_5071, field_5038.gl.DYNAMIC_DRAW);
            field_5038.gl.drawElements(field_5038.gl.TRIANGLES, field_5074, field_5038.gl.UNSIGNED_SHORT, 0);
        } else if (field_5084 === field_5083) {
            field_5038.gl.bindBuffer(field_5038.gl.ELEMENT_ARRAY_BUFFER, field_5069);
            field_5038.gl.drawElements(field_5038.gl.LINES, field_5075 * 2, field_5038.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_5038.method_1205();
    field_5038.method_511();
    field_5073 = 0;
    field_5074 = 0;
    field_5075 = 0;
};
// 789 obf: bootstrap.bvr.B
method_4450 = GUIManager.method_870;

// 789 obf: bootstrap.bvr._kio
GUIManager.method_1202 = (arg0: number, arg1: number, arg2: number): void => {
    field_5043 = arg0;
    if (field_5043 === GUIManager.field_1298) {
        field_5045 = arg1;
        field_5046 = arg2;
    } else {
        field_5045 = field_5038.getCanvasWidth();
        field_5046 = field_5038.getCanvasHeight();
    }
    mat4.ortho(0, field_5045, 0, field_5046, 0.1, 5e3, field_5044);
};

// 789 obf: bootstrap.bvr.o
method_4451 = (): void => {
    if (field_5045 !== field_5038.getCanvasWidth() || field_5046 !== field_5038.getCanvasHeight()) {
        field_5045 = field_5038.getCanvasWidth();
        field_5046 = field_5038.getCanvasHeight();
        mat4.ortho(0, field_5045, 0, field_5046, 0.1, 5e3, field_5044);
    }
};
