import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_105 } from '../../../unidentified/class_105';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';

// 822 obf: bootstrap.cba.av
let method_4503: () => void;
// 822 obf: bootstrap.cba.n
let method_4504: (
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
// 822 obf: bootstrap.cba.M
let method_4505: (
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
// 822 obf: bootstrap.cba.at
let method_4506: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 822 obf: bootstrap.cba.an
let method_4507: (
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
// 822 obf: bootstrap.cba.U
let method_4508: () => void;
// 822 obf: bootstrap.cba.C
let method_4509: () => void;
// 822 obf: bootstrap.cba.m
let method_4510: () => void;

// Candidate method: _bg = init

// 822 obf: bootstrap.cba.Z
const field_5048 = false;
// 822 obf: bootstrap.cba.ax
// 822 obf: bootstrap.cba
export const GUIManager = new class_105() as class_105 & {
    field_1256: number;
    field_1257: number;
    field_1258: number;
};
// 822 obf: bootstrap.cba.S
let field_5050: {
    // 822 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 822 obf: bootstrap._hon
    method_1218: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 822 obf: bootstrap._mdo
    method_1219: (arg0: Float32Array) => void;

    // 822 obf: bootstrap._mcv
    getCanvasHeight: () => number;

    // 822 obf: bootstrap._mdb
    setBlendState: (arg0: boolean) => void;

    // 822 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 822 obf: bootstrap._mfe
    method_1220: () => void;

    // 822 obf: bootstrap._mep
    method_329: () => void;

    // 822 obf: bootstrap._mcu
    getCanvasWidth: () => number;
};
// 822 obf: bootstrap.cba.g
let field_5051 = false;

// 822 obf: bootstrap.cba._lqb
GUIManager.method_1205 = (): void => {
    field_5051 = !field_5051;
};
// 822 obf: bootstrap.cba.z
const field_5052 = 0;
// 822 obf: bootstrap.cba.ay
const field_5053 = 1;
// 822 obf: bootstrap.cba.Y
const field_5054 = 2;
// 822 obf: bootstrap.cba._xas
GUIManager.field_1256 = 1;
// 822 obf: bootstrap.cba._xau
GUIManager.field_1257 = 2;
// 822 obf: bootstrap.cba.A
let field_5055 = GUIManager.field_1256;
// 822 obf: bootstrap.cba.ak
const field_5056 = mat4.create();
// 822 obf: bootstrap.cba.G
let field_5057 = -1;
let field_5058 = -1;
// 822 obf: bootstrap.cba.ai
const field_5059 = new Float32Array(4);
// 822 obf: bootstrap.cba.ao
const field_5060 = mat4.method_225();
// 822 obf: bootstrap.cba.i
const field_5061: Record<number, number[]> = {};
// 822 obf: bootstrap.cba.ag
const field_5062 = vec2.create();
// 822 obf: bootstrap.cba.ac
const field_5063 = vec2.create();
// 822 obf: bootstrap.cba.ad
const field_5064 = vec2.create();
// 822 obf: bootstrap.cba.q
const field_5065 = vec2.create();
// 822 obf: bootstrap.cba.J
const field_5066 = vec2.create();
// 822 obf: bootstrap.cba.a
const field_5067 = mat2.create();
// 822 obf: bootstrap.cba.al
let field_5068:
    | {
          // 822 obf: bootstrap._tgj
          method_571: (arg0: boolean) => unknown;

          // 822 obf: bootstrap._tgh
          method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };

          // 822 obf: bootstrap._tgi
          method_554: () => unknown;
      }
    | undefined = undefined;
// 822 obf: bootstrap.cba.ah
let field_5069:
    | {
          // 822 obf: bootstrap._gjn
          field_534: unknown;
          // 822 obf: bootstrap._gjp
          field_535: unknown;
          // 822 obf: bootstrap._gjr
          field_536: unknown;
          // 822 obf: bootstrap._gjt
          field_537: unknown;
      }
    | undefined = undefined;
// 822 obf: bootstrap.cba.ab
let field_5070: unknown = undefined;
// 822 obf: bootstrap.cba.Q
const field_5071 = 512;
// 822 obf: bootstrap.cba.K
const field_5072 = 12;
// 822 obf: bootstrap.cba.am
const field_5073 = 8;
// 822 obf: bootstrap.cba.af
const field_5074 = field_5071 * 4 * field_5072;
// 822 obf: bootstrap.cba.aa
const field_5075 = field_5071 * 6;
// 822 obf: bootstrap.cba.ar
let field_5076 = -1;
// 822 obf: bootstrap.cba.au
let field_5077: ArrayBuffer | null = null;
// 822 obf: bootstrap.cba.P
let field_5078: Uint16Array | null = null;
// 822 obf: bootstrap.cba.V
let field_5079: Uint8Array | null = null;
// 822 obf: bootstrap.cba.X
let field_5080 = -1;
// 822 obf: bootstrap.cba.E
let field_5081 = -1;
// 822 obf: bootstrap.cba.D
let field_5082 = -1;
// 822 obf: bootstrap.cba.aw
let field_5083: ArrayBuffer | null = null;
// 822 obf: bootstrap.cba.O
let field_5084: Uint16Array | null = null;
// 822 obf: bootstrap.cba.k
let field_5085 = 0;
// 822 obf: bootstrap.cba.h
let field_5086 = 0;
// 822 obf: bootstrap.cba.d
let field_5087 = 0;
// 822 obf: bootstrap.cba.t
const field_5088 = field_5072 * 4;
// 822 obf: bootstrap.cba.b
const field_5089 = 6;
// 822 obf: bootstrap.cba.c
const field_5090 = field_5073 * 2;
// 822 obf: bootstrap.cba.o
const field_5091 = 2;
// 822 obf: bootstrap.cba.H
const field_5092 = Math.pow(2, 15) - 1;
// 822 obf: bootstrap.cba._xaw
GUIManager.field_1258 = field_5092;
// 822 obf: bootstrap.cba.B
const field_5093 = 0;
// 822 obf: bootstrap.cba.aq
const field_5094 = 1;
// 822 obf: bootstrap.cba.r
const field_5095 = 2;
// 822 obf: bootstrap.cba.y
let field_5096 = field_5094;
// 822 obf: bootstrap.cba.ap
let field_5097 = 1;
// 822 obf: bootstrap.cba.aj
let field_5098: Texture2D | null | undefined = null;
// 822 obf: bootstrap.cba.N
let field_5099 = false;
// 822 obf: bootstrap.cba.L
let field_5100 = false;

// 822 obf: bootstrap.cba._bg
(GUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 822 obf: bootstrap._bi
          field_236: {
              gl: WebGLRenderingContext;
              method_1218: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              method_1219: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              method_1220: () => void;
              method_329: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_5050 = arg0.field_236;
    if (field_5050.gl !== undefined) {
        field_5076 = field_5050.gl.createBuffer() as number;
        field_5077 = new ArrayBuffer(field_5074);
        field_5078 = new Uint16Array(field_5077);
        field_5079 = new Uint8Array(field_5077);
        field_5082 = field_5050.gl.createBuffer() as number;
        field_5083 = new ArrayBuffer(field_5075 * 2);
        field_5084 = new Uint16Array(field_5083);
        const var1 = new ArrayBuffer(field_5071 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_5080 = field_5050.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_5071; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_5050.gl.bindBuffer(field_5050.gl.ELEMENT_ARRAY_BUFFER, field_5080);
        field_5050.gl.bufferData(field_5050.gl.ELEMENT_ARRAY_BUFFER, var1, field_5050.gl.STATIC_DRAW);
        field_5081 = field_5050.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_5071; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_5050.gl.bindBuffer(field_5050.gl.ELEMENT_ARRAY_BUFFER, field_5081);
        field_5050.gl.bufferData(field_5050.gl.ELEMENT_ARRAY_BUFFER, var1, field_5050.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_5068 = RGBAImage.method_563(var6, 4, 4, 1) as
        | {
              // 822 obf: bootstrap._tgj
              method_571: (arg0: boolean) => unknown;

              // 822 obf: bootstrap._tgh
              method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };

              // 822 obf: bootstrap._tgi
              method_554: () => unknown;
          }
        | undefined;
    method_4503();
};
// 822 obf: bootstrap.cba.T
const method_4511 = GUIManager.method_1;

// 822 obf: bootstrap.cba.s
const method_4512 = (arg0: number, arg1: number): boolean => {
    if (field_5085 + arg0 >= field_5074 || field_5086 + arg1 >= field_5075) {
        return false;
    }
    return true;
};

// 822 obf: bootstrap.cba.j
const method_4513 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_5099) {
        if ((arg0 & 255) === 255) {
            arg1 = field_5099;
        }
    }
    return arg1;
};

// 822 obf: bootstrap.cba.av
method_4503 = (): void => {
    if (field_5068!.method_571(true)) {
        const var1 = field_5068!.method_569();
        field_5069 = var1.method_403(field_5068!.method_554()) as
            | {
                  // 822 obf: bootstrap._gjn
                  field_534: unknown;
                  // 822 obf: bootstrap._gjp
                  field_535: unknown;
                  // 822 obf: bootstrap._gjr
                  field_536: unknown;
                  // 822 obf: bootstrap._gjt
                  field_537: unknown;
              }
            | undefined;
        field_5070 = var1.method_180();
    }
};

// 822 obf: bootstrap.cba.ae
const method_4514 = (arg0: number): void => {
    const var1 = (field_5061[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 822 obf: bootstrap.cba._lqd
GUIManager.method_1206 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_5050.method_1218(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_4513(arg4, arg5);
    method_4503();
    (
        method_4504 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_5070,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4504
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_5069!.field_534,
        field_5069!.field_535,
        field_5069!.field_536,
        field_5069!.field_537,
        field_5070,
        arg5,
        false
    );
};
// 822 obf: bootstrap.cba.x
const method_4515 = GUIManager.method_1206;

// 822 obf: bootstrap.cba._ntu
(GUIManager.method_1207 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_4513(arg2, arg3);
    (
        method_4506 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_5070,
            arg6: boolean
        ) => void) &
            typeof method_4506
    )(arg0, arg1, arg2, field_5069!.field_534, field_5069!.field_535, field_5070, arg3);
};

// 822 obf: bootstrap.cba._ntv
GUIManager.method_1208 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_4513(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_5061[arg3] === undefined) {
        method_4514(arg3);
    }
    (
        method_4507 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_5070,
            arg8: boolean
        ) => void) &
            typeof method_4507
    )(field_5061[arg3], arg0, arg1, arg2, arg4, field_5069!.field_534, field_5069!.field_535, field_5070, arg5);
};

// 822 obf: bootstrap.cba._ntw
(GUIManager.method_1209 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_4513(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_5069!.field_534;
        var2 = field_5069!.field_535;
        arg3 = field_5070;
    }
    method_4506(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 822 obf: bootstrap.cba._lqe
(GUIManager.method_760 as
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
        method_4504 as ((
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
            typeof method_4504
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 822 obf: bootstrap.cba.v
const method_4516 = GUIManager.method_760;

// 822 obf: bootstrap.cba._lqf
GUIManager.method_1210 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_4515(arg0, arg1, arg2, arg4, arg5, arg6);
    method_4515(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_4515(arg0, arg1, arg4, arg3, arg5, arg6);
    method_4515(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 822 obf: bootstrap.cba._lqg
GUIManager.method_1211 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4515(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 822 obf: bootstrap.cba._lqi
GUIManager.method_761 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4515(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 822 obf: bootstrap.cba._lqj
(GUIManager.method_762 as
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
        method_4504 as ((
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
            typeof method_4504
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 822 obf: bootstrap.cba.u
const method_4517 = GUIManager.method_762;

// 822 obf: bootstrap.cba._lqk
GUIManager.method_1213 = (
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
    method_4504(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 822 obf: bootstrap.cba._nua
GUIManager.method_1214 = (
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
            method_4504 as ((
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
                typeof method_4504
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_5062[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_5062[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_5062[0] = arg12;
        field_5062[1] = arg13;
    }
    field_5063[0] = (arg0 as number) - field_5062[0];
    field_5063[1] = (arg1 as number) - field_5062[1];
    field_5064[0] = (arg2 as number) - field_5062[0];
    field_5064[1] = (arg1 as number) - field_5062[1];
    field_5066[0] = (arg2 as number) - field_5062[0];
    field_5066[1] = (arg3 as number) - field_5062[1];
    field_5065[0] = (arg0 as number) - field_5062[0];
    field_5065[1] = (arg3 as number) - field_5062[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_5067[0] = var2;
    field_5067[1] = -var1;
    field_5067[2] = var1;
    field_5067[3] = var2;
    mat2.method_1125(field_5067, field_5063);
    vec2.add(field_5063, field_5062);
    mat2.method_1125(field_5067, field_5064);
    vec2.add(field_5064, field_5062);
    mat2.method_1125(field_5067, field_5066);
    vec2.add(field_5066, field_5062);
    mat2.method_1125(field_5067, field_5065);
    vec2.add(field_5065, field_5062);
    method_4505(
        field_5063[0],
        field_5063[1],
        field_5064[0],
        field_5064[1],
        field_5066[0],
        field_5066[1],
        field_5065[0],
        field_5065[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 822 obf: bootstrap.cba.R
const method_4518 = GUIManager.method_1214;

// 822 obf: bootstrap.cba._lql
GUIManager.method_784 = (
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
            method_4504(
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

// 822 obf: bootstrap.cba._nub
(GUIManager.method_785 as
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
        field_5062[0] = arg0 + var1 / 2;
        field_5062[1] = arg1 + var2 / 2;
    } else {
        field_5062[0] = arg12;
        field_5062[1] = arg13;
    }
    field_5063[0] = arg0 - field_5062[0];
    field_5063[1] = arg1 - field_5062[1];
    field_5064[0] = arg0 + var1 - field_5062[0];
    field_5064[1] = arg1 - field_5062[1];
    field_5066[0] = arg0 + var1 - field_5062[0];
    field_5066[1] = arg1 + var2 - field_5062[1];
    field_5065[0] = arg0 - field_5062[0];
    field_5065[1] = arg1 + var2 - field_5062[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_5067[0] = var4;
    field_5067[1] = -var3;
    field_5067[2] = var3;
    field_5067[3] = var4;
    mat2.method_1125(field_5067, field_5062);
    mat2.method_1125(field_5067, field_5063);
    vec2.add(field_5063, field_5062);
    mat2.method_1125(field_5067, field_5064);
    vec2.add(field_5064, field_5062);
    mat2.method_1125(field_5067, field_5066);
    vec2.add(field_5066, field_5062);
    mat2.method_1125(field_5067, field_5065);
    vec2.add(field_5065, field_5062);
    field_5062[0] = Math.min(field_5063[0], field_5064[0], field_5065[0], field_5066[0]) - arg0;
    field_5062[1] = Math.min(field_5063[1], field_5064[1], field_5065[1], field_5066[1]) - arg1;
    vec2.method_226(field_5063, field_5062);
    vec2.method_226(field_5064, field_5062);
    vec2.method_226(field_5066, field_5062);
    vec2.method_226(field_5065, field_5062);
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
            method_4505(
                field_5063[0] + var11 * var1,
                field_5063[1] + var12 * var2,
                field_5064[0] + var11 * var1,
                field_5064[1] + var12 * var2,
                field_5066[0] + var11 * var1,
                field_5066[1] + var12 * var2,
                field_5065[0] + var11 * var1,
                field_5065[1] + var12 * var2,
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

// 822 obf: bootstrap.cba._nud
(GUIManager.method_1215 as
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
    field_5059[0] = arg0[0] as number;
    field_5059[1] = arg0[1] as number;
    field_5059[2] = arg0[2] as number;
    field_5059[3] = 1;
    mat4.method_227(arg3, arg4, field_5060);
    mat4.method_238(field_5060, field_5059);
    field_5059[0] /= field_5059[3];
    field_5059[1] /= field_5059[3];
    field_5059[2] /= field_5059[3];
    field_5059[0] = ((field_5059[0] + 1) / 2) * field_5057;
    field_5059[1] = ((field_5059[1] + 1) / 2) * field_5058;
    const var1 = field_5059[0] - arg1 / 2;
    const var2 = field_5059[1] - arg2 / 2;
    const var3 = field_5059[0] + arg1 / 2;
    const var4 = field_5059[1] + arg2 / 2;
    method_4504(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 822 obf: bootstrap.cba.n
method_4504 = (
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
    if (!field_5050.method_1218(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_5087 >= field_5071 || field_5096 !== field_5094 || arg9 !== field_5098 || arg10 !== field_5099 || arg11 !== field_5100) {
        (method_4509 as ((arg0: number) => void) & typeof method_4509)(field_5087 >= field_5071 ? field_5052 : field_5054);
        field_5096 = field_5094;
        field_5098 = arg9;
        field_5099 = arg10;
        field_5100 = arg11;
    }
    let var1 = (field_5087 * 4 * field_5072) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_5050.method_1219(field_5059);
    if (field_5059[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_5059[0]) {
            (arg5 as number) += ((field_5059[0] - arg0) / var6) * var8;
            arg0 = field_5059[0];
        }
        if (arg1 < field_5059[1]) {
            (arg8 as number) -= ((field_5059[1] - arg1) / var7) * var9;
            arg1 = field_5059[1];
        }
        if (arg2 > field_5059[2]) {
            (arg7 as number) -= ((arg2 - field_5059[2]) / var6) * var8;
            arg2 = field_5059[2];
        }
        if (arg3 > field_5059[3]) {
            (arg6 as number) += ((arg3 - field_5059[3]) / var7) * var9;
            arg3 = field_5059[3];
        }
    }
    const var10 = field_5050.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_5092),
        ((arg7 as number) *= field_5092),
        ((arg6 as number) *= field_5092),
        ((arg8 as number) *= field_5092));
    field_5078![var1 * 2] = arg0;
    field_5078![var1 * 2 + 1] = arg3;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg5 as number;
    field_5078![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5078![var1 * 2] = arg2;
    field_5078![var1 * 2 + 1] = arg3;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg7 as number;
    field_5078![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5078![var1 * 2] = arg2;
    field_5078![var1 * 2 + 1] = arg1;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg7 as number;
    field_5078![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5078![var1 * 2] = arg0;
    field_5078![var1 * 2 + 1] = arg1;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg5 as number;
    field_5078![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5087++;
};

// 822 obf: bootstrap.cba.M
method_4505 = (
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
    field_5050.method_1219(field_5059);
    if (field_5059[0] !== -1) {
        if (arg0 > field_5059[2] && arg2 > field_5059[2] && arg6 > field_5059[2] && arg4 > field_5059[2]) {
            return;
        }
        if (arg0 < field_5059[0] && arg2 < field_5059[0] && arg6 < field_5059[0] && arg4 < field_5059[0]) {
            return;
        }
        if (arg1 > field_5059[3] && arg3 > field_5059[3] && arg7 > field_5059[3] && arg5 > field_5059[3]) {
            return;
        }
        if (arg1 < field_5059[1] && arg3 < field_5059[1] && arg7 < field_5059[1] && arg5 < field_5059[1]) {
            return;
        }
    }
    if (field_5087 >= field_5071 || field_5096 !== field_5094 || arg13 !== field_5098 || arg14 !== field_5099) {
        (method_4509 as ((arg0: number) => void) & typeof method_4509)(field_5087 >= field_5071 ? field_5052 : field_5054);
        field_5096 = field_5094;
        field_5098 = arg13;
        field_5099 = arg14;
    }
    let var1 = (field_5087 * 4 * field_5072) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_5092),
        ((arg11 as number) *= field_5092),
        ((arg10 as number) *= field_5092),
        ((arg12 as number) *= field_5092));
    const var6 = field_5050.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_5078![var1 * 2] = arg4;
    field_5078![var1 * 2 + 1] = arg5;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg11 as number;
    field_5078![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5078![var1 * 2] = arg2;
    field_5078![var1 * 2 + 1] = arg3;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg11 as number;
    field_5078![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5078![var1 * 2] = arg0;
    field_5078![var1 * 2 + 1] = arg1;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg9 as number;
    field_5078![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5078![var1 * 2] = arg6;
    field_5078![var1 * 2 + 1] = arg7;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg9 as number;
    field_5078![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5087++;
};

// 822 obf: bootstrap.cba.at
method_4506 = (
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
    const var3 = var2 * field_5072;
    const var4 = method_4512(var3, arg1.length);
    if (!var4 || field_5096 !== field_5093 || arg5 !== field_5098 || arg6 !== field_5099) {
        (method_4509 as ((arg0: number) => void) & typeof method_4509)(var4 ? field_5054 : field_5052);
        field_5096 = field_5093;
        field_5098 = arg5;
        field_5099 = arg6;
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
    const var9 = field_5085 / field_5072;
    let var10 = field_5085 / 4;
    const var11 = field_5050.getCanvasHeight();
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
        (arg3 as number) *= field_5092;
        (arg4 as number) *= field_5092;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_5078![var10 * 2] = arg0[var17 + var12] as number;
        field_5078![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_5079![var10 * 4] = var5!;
            field_5079![var10 * 4 + 1] = var6!;
            field_5079![var10 * 4 + 2] = var7!;
            field_5079![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_5079![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_5079![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_5079![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_5079![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_5078![var10 * 2] = arg3 as number;
            field_5078![var10 * 2 + 1] = arg4 as number;
        } else {
            field_5078![var10 * 2] = (arg0[var17 + var15] as number) * field_5092;
            field_5078![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_5092;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_5084![field_5086++] = var9 + arg1[var19];
    }
    field_5085 += var3;
};

// 822 obf: bootstrap.cba.an
method_4507 = (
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
    field_5050.method_1219(field_5059);
    if (field_5059[0] !== -1) {
        if (arg1 - arg3 > field_5059[2] || arg1 + arg3 < field_5059[0] || arg2 - arg3 > field_5059[3] || arg2 + arg3 < field_5059[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_5072;
    const var4 = (var2 - 1) * 3;
    const var5 = method_4512(var3, var4);
    if (!var5 || field_5096 !== field_5093 || arg7 !== field_5098 || arg8 !== field_5099) {
        (method_4509 as ((arg0: number) => void) & typeof method_4509)(var5 ? field_5054 : field_5052);
        field_5096 = field_5093;
        field_5098 = arg7;
        field_5099 = arg8;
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
    const var10 = field_5085 / field_5072;
    let var11 = field_5085 / 4;
    const var12 = field_5050.getCanvasHeight();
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
        arg5 *= field_5092;
        arg6 *= field_5092;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_5078![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_5078![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_5079![var11 * 4] = var6!;
            field_5079![var11 * 4 + 1] = var7!;
            field_5079![var11 * 4 + 2] = var8!;
            field_5079![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_5079![var11 * 4] = (var19 >> 24) & 255;
            field_5079![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_5079![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_5079![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_5078![var11 * 2] = arg5;
            field_5078![var11 * 2 + 1] = arg6;
        } else {
            field_5078![var11 * 2] = arg0[var18 + var16] * field_5092;
            field_5078![var11 * 2 + 1] = arg0[var18 + var17] * field_5092;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_5084![field_5086++] = var10;
            field_5084![field_5086++] = var10 + var20;
            field_5084![field_5086++] = var10 + 1;
        } else {
            field_5084![field_5086++] = var10;
            field_5084![field_5086++] = var10 + var20;
            field_5084![field_5086++] = var10 + var20 + 1;
        }
    }
    field_5085 += var3;
};

// 822 obf: bootstrap.cba._nuf
(GUIManager.method_1216 as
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
    mat4.method_227(arg3, arg4, field_5060);
    field_5059[0] = arg0[0] as number;
    field_5059[1] = arg0[1] as number;
    field_5059[2] = arg0[2] as number;
    field_5059[3] = 1;
    mat4.method_238(field_5060, field_5059);
    field_5059[0] /= field_5059[3];
    field_5059[1] /= field_5059[3];
    field_5059[2] /= field_5059[3];
    field_5059[0] = ((field_5059[0] + 1) / 2) * field_5057;
    field_5059[1] = ((field_5059[1] + 1) / 2) * field_5058;
    const var1 = field_5059[0];
    const var2 = field_5059[1];
    field_5059[0] = arg1[0] as number;
    field_5059[1] = arg1[1] as number;
    field_5059[2] = arg1[2] as number;
    field_5059[3] = 1;
    mat4.method_238(field_5060, field_5059);
    field_5059[0] /= field_5059[3];
    field_5059[1] /= field_5059[3];
    field_5059[2] /= field_5059[3];
    field_5059[0] = ((field_5059[0] + 1) / 2) * field_5057;
    field_5059[1] = ((field_5059[1] + 1) / 2) * field_5058;
    const var3 = field_5059[0];
    const var4 = field_5059[1];
    (
        method_4508 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_4508
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 822 obf: bootstrap.cba._nty
(GUIManager.method_1212 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_5050.method_1219(field_5059);
    if (field_5059[0] !== -1) {
        if (arg0 > field_5059[2] && arg2 > field_5059[2]) {
            return;
        }
        if (arg0 < field_5059[0] && arg2 < field_5059[0]) {
            return;
        }
        if (arg1 > field_5059[3] && arg3 > field_5059[3]) {
            return;
        }
        if (arg1 < field_5059[1] && arg3 < field_5059[1]) {
            return;
        }
    }
    if (field_5087 >= field_5071 || field_5096 !== field_5095 || field_5097 !== arg4 || arg6 !== field_5099) {
        (method_4509 as ((arg0: number) => void) & typeof method_4509)(field_5087 >= field_5071 ? field_5052 : field_5054);
        field_5096 = field_5095;
        field_5097 = arg4;
        field_5099 = arg6;
    }
    let var1 = (field_5087 * 2 * field_5073) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_5050.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_5078![var1 * 2] = arg0;
    field_5078![var1 * 2 + 1] = arg1;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5078![var1 * 2] = arg2;
    field_5078![var1 * 2 + 1] = arg3;
    var1++;
    field_5079![var1 * 4] = var2;
    field_5079![var1 * 4 + 1] = var3;
    field_5079![var1 * 4 + 2] = var4;
    field_5079![var1 * 4 + 3] = var5;
    var1++;
    field_5087++;
};
// 822 obf: bootstrap.cba.U
method_4508 = GUIManager.method_1212;
// 822 obf: bootstrap.cba.e
const field_5101 = new EffectList([EffectType.field_140]);
// 822 obf: bootstrap.cba.W
const field_5102 = new EffectList([EffectType.field_140, EffectType.field_124]);
// 822 obf: bootstrap.cba.I
const field_5103 = new EffectList([EffectType.field_140, EffectType.field_124, EffectType.field_126]);

// 822 obf: bootstrap.cba._brp
GUIManager.method_601 = (arg0?: number) => {
    if (field_5096 === field_5093) {
        if (field_5086 === 0) {
            return;
        }
    } else if (field_5087 === 0) {
        return;
    }

    if (field_5055 === GUIManager.field_1256) {
        method_4510();
    }
    field_5050.setBlendState(!field_5099);
    let var1: GLProgram;
    let var2: number;
    if (field_5096 === field_5095) {
        const var3: EffectList = field_5101;
        var1 = ShaderManager.getShader(ShaderType.field_464.id, var3);
        field_5050.gl.lineWidth(field_5097);
        var2 = field_5073;
    } else {
        let var4: EffectList = field_5101;
        if (field_5100 && field_5098 !== null) {
            var4 = field_5103;
        } else if (field_5098 !== null) {
            var4 = field_5102;
        }

        var1 = ShaderManager.getShader(ShaderType.field_220.id, var4);
        var2 = field_5072;
    }
    ShaderManager.method_324(var1, true);
    field_5050.gl.bindBuffer(field_5050.gl.ARRAY_BUFFER, field_5076);
    field_5050.gl.bufferData(field_5050.gl.ARRAY_BUFFER, field_5077, field_5050.gl.DYNAMIC_DRAW);
    if (field_5096 !== field_5095 && field_5098 !== null) {
        const var5 = field_5050.bindTexture(TextureUnits.field_220, field_5098!.method_165(), field_5050.gl.TEXTURE_2D);
        field_5050.gl.uniform1i(var1.method_310(ShaderElement.field_260.id)!, var5);
    }
    field_5050.gl.uniformMatrix4fv(var1.method_310(ShaderElement.field_243.id)!, false, field_5056);
    field_5050.gl.vertexAttribPointer(var1.method_312(ShaderElement.field_362.id), 2, field_5050.gl.SHORT, false, var2, 0);
    field_5050.gl.vertexAttribPointer(var1.method_312(ShaderElement.field_364.id), 4, field_5050.gl.UNSIGNED_BYTE, false, var2, 4);
    if (field_5096 !== field_5095 && field_5098 !== null) {
        field_5050.gl.vertexAttribPointer(var1.method_312(ShaderElement.field_369.id), 2, field_5050.gl.SHORT, false, var2, 8);
    }
    if (!field_5051) {
        if (field_5096 === field_5094) {
            field_5050.gl.bindBuffer(field_5050.gl.ELEMENT_ARRAY_BUFFER, field_5080);
            field_5050.gl.drawElements(field_5050.gl.TRIANGLES, field_5087 * 6, field_5050.gl.UNSIGNED_SHORT, 0);
        } else if (field_5096 === field_5093) {
            field_5050.gl.bindBuffer(field_5050.gl.ELEMENT_ARRAY_BUFFER, field_5082);
            field_5050.gl.bufferData(field_5050.gl.ELEMENT_ARRAY_BUFFER, field_5083, field_5050.gl.DYNAMIC_DRAW);
            field_5050.gl.drawElements(field_5050.gl.TRIANGLES, field_5086, field_5050.gl.UNSIGNED_SHORT, 0);
        } else if (field_5096 === field_5095) {
            field_5050.gl.bindBuffer(field_5050.gl.ELEMENT_ARRAY_BUFFER, field_5081);
            field_5050.gl.drawElements(field_5050.gl.LINES, field_5087 * 2, field_5050.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_5050.method_1220();
    field_5050.method_329();
    field_5085 = 0;
    field_5086 = 0;
    field_5087 = 0;
};
// 822 obf: bootstrap.cba.C
method_4509 = GUIManager.method_601;

// 822 obf: bootstrap.cba._kmh
GUIManager.method_1217 = (arg0: number, arg1: number, arg2: number): void => {
    field_5055 = arg0;
    if (field_5055 === GUIManager.field_1257) {
        field_5057 = arg1;
        field_5058 = arg2;
    } else {
        field_5057 = field_5050.getCanvasWidth();
        field_5058 = field_5050.getCanvasHeight();
    }
    mat4.ortho(0, field_5057, 0, field_5058, 0.1, 5e3, field_5056);
};

// 822 obf: bootstrap.cba.m
method_4510 = (): void => {
    if (field_5057 !== field_5050.getCanvasWidth() || field_5058 !== field_5050.getCanvasHeight()) {
        field_5057 = field_5050.getCanvasWidth();
        field_5058 = field_5050.getCanvasHeight();
        mat4.ortho(0, field_5057, 0, field_5058, 0.1, 5e3, field_5056);
    }
};
