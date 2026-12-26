import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_130 } from '../../../unidentified/class_130';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';

// 783 obf: bootstrap.bcu.au
let method_4361: () => void;
// 783 obf: bootstrap.bcu.s
let method_4362: (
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
// 783 obf: bootstrap.bcu.K
let method_4363: (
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
// 783 obf: bootstrap.bcu.ar
let method_4364: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 783 obf: bootstrap.bcu.an
let method_4365: (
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
// 783 obf: bootstrap.bcu.k
let method_4366: () => void;
// 783 obf: bootstrap.bcu.G
let method_4367: () => void;
// 783 obf: bootstrap.bcu.r
let method_4368: () => void;

// Candidate method: _bg = init

// 783 obf: bootstrap.bcu.W
const field_4939 = false;
// 783 obf: bootstrap.bcu.aw
// 783 obf: bootstrap.bcu
export const GUIManager = new class_130() as class_130 & {
    field_1565: number;
    field_1566: number;
    field_1567: number;
};
// 783 obf: bootstrap.bcu.P
let field_4941: {
    // 783 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 783 obf: bootstrap._hih
    method_191: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 783 obf: bootstrap._lsy
    method_1531: (arg0: Float32Array) => void;

    // 783 obf: bootstrap._lse
    getCanvasHeight: () => number;

    // 783 obf: bootstrap._lsk
    setBlendState: (arg0: boolean) => void;

    // 783 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 783 obf: bootstrap._luo
    method_1532: () => void;

    // 783 obf: bootstrap._lua
    method_713: () => void;

    // 783 obf: bootstrap._lsd
    getCanvasWidth: () => number;
};
// 783 obf: bootstrap.bcu.g
let field_4942 = false;

// 783 obf: bootstrap.bcu._lha
GUIManager.method_1461 = (): void => {
    field_4942 = !field_4942;
};
// 783 obf: bootstrap.bcu.A
const field_4943 = 0;
// 783 obf: bootstrap.bcu.ay
const field_4944 = 1;
// 783 obf: bootstrap.bcu.V
const field_4945 = 2;
// 783 obf: bootstrap.bcu._vvf
GUIManager.field_1565 = 1;
// 783 obf: bootstrap.bcu._vvh
GUIManager.field_1566 = 2;
// 783 obf: bootstrap.bcu.B
let field_4946 = GUIManager.field_1565;
// 783 obf: bootstrap.bcu.ak
const field_4947 = mat4.create();
// 783 obf: bootstrap.bcu.h
let field_4948 = -1;
let field_4949 = -1;
// 783 obf: bootstrap.bcu.ai
const field_4950 = new Float32Array(4);
// 783 obf: bootstrap.bcu.ao
const field_4951 = mat4.method_590();
// 783 obf: bootstrap.bcu.n
const field_4952: Record<number, number[]> = {};
// 783 obf: bootstrap.bcu.ag
const field_4953 = vec2.create();
// 783 obf: bootstrap.bcu.aa
const field_4954 = vec2.create();
// 783 obf: bootstrap.bcu.ab
const field_4955 = vec2.create();
// 783 obf: bootstrap.bcu.u
const field_4956 = vec2.create();
// 783 obf: bootstrap.bcu.H
const field_4957 = vec2.create();
// 783 obf: bootstrap.bcu.a
const field_4958 = mat2.create();
// 783 obf: bootstrap.bcu.al
let field_4959:
    | {
          // 783 obf: bootstrap._sjv
          method_922: (arg0: boolean) => unknown;

          // 783 obf: bootstrap._sjt
          method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };

          // 783 obf: bootstrap._sju
          method_784: () => unknown;
      }
    | undefined = undefined;
// 783 obf: bootstrap.bcu.ah
let field_4960:
    | {
          // 783 obf: bootstrap._gcm
          field_907: unknown;
          // 783 obf: bootstrap._gcn
          field_908: unknown;
          // 783 obf: bootstrap._gco
          field_909: unknown;
          // 783 obf: bootstrap._gcq
          field_910: unknown;
      }
    | undefined = undefined;
// 783 obf: bootstrap.bcu.Z
let field_4961: unknown = undefined;
// 783 obf: bootstrap.bcu.O
const field_4962 = 512;
// 783 obf: bootstrap.bcu.I
const field_4963 = 12;
// 783 obf: bootstrap.bcu.am
const field_4964 = 8;
// 783 obf: bootstrap.bcu.af
const field_4965 = field_4962 * 4 * field_4963;
// 783 obf: bootstrap.bcu.X
const field_4966 = field_4962 * 6;
// 783 obf: bootstrap.bcu.at
let field_4967 = -1;
// 783 obf: bootstrap.bcu.ax
let field_4968: ArrayBuffer | null = null;
// 783 obf: bootstrap.bcu.N
let field_4969: Uint16Array | null = null;
// 783 obf: bootstrap.bcu.R
let field_4970: Uint8Array | null = null;
// 783 obf: bootstrap.bcu.U
let field_4971 = -1;
// 783 obf: bootstrap.bcu.E
let field_4972 = -1;
// 783 obf: bootstrap.bcu.D
let field_4973 = -1;
// 783 obf: bootstrap.bcu.av
let field_4974: ArrayBuffer | null = null;
// 783 obf: bootstrap.bcu.M
let field_4975: Uint16Array | null = null;
// 783 obf: bootstrap.bcu.q
let field_4976 = 0;
// 783 obf: bootstrap.bcu.m
let field_4977 = 0;
// 783 obf: bootstrap.bcu.d
let field_4978 = 0;
// 783 obf: bootstrap.bcu.y
const field_4979 = field_4963 * 4;
// 783 obf: bootstrap.bcu.b
const field_4980 = 6;
// 783 obf: bootstrap.bcu.c
const field_4981 = field_4964 * 2;
// 783 obf: bootstrap.bcu.t
const field_4982 = 2;
// 783 obf: bootstrap.bcu.i
const field_4983 = Math.pow(2, 15) - 1;
// 783 obf: bootstrap.bcu._vvi
GUIManager.field_1567 = field_4983;
// 783 obf: bootstrap.bcu.C
const field_4984 = 0;
// 783 obf: bootstrap.bcu.aq
const field_4985 = 1;
// 783 obf: bootstrap.bcu.v
const field_4986 = 2;
// 783 obf: bootstrap.bcu.z
let field_4987 = field_4985;
// 783 obf: bootstrap.bcu.ap
let field_4988 = 1;
// 783 obf: bootstrap.bcu.aj
let field_4989: Texture2D | null | undefined = null;
// 783 obf: bootstrap.bcu.L
let field_4990 = false;
// 783 obf: bootstrap.bcu.J
let field_4991 = false;

// 783 obf: bootstrap.bcu._bg
(GUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 783 obf: bootstrap._bh
          field_159: {
              gl: WebGLRenderingContext;
              method_191: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              method_1531: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              method_1532: () => void;
              method_713: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_4941 = arg0.field_159;
    if (field_4941.gl !== undefined) {
        field_4967 = field_4941.gl.createBuffer() as number;
        field_4968 = new ArrayBuffer(field_4965);
        field_4969 = new Uint16Array(field_4968);
        field_4970 = new Uint8Array(field_4968);
        field_4973 = field_4941.gl.createBuffer() as number;
        field_4974 = new ArrayBuffer(field_4966 * 2);
        field_4975 = new Uint16Array(field_4974);
        const var1 = new ArrayBuffer(field_4962 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_4971 = field_4941.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_4962; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_4941.gl.bindBuffer(field_4941.gl.ELEMENT_ARRAY_BUFFER, field_4971);
        field_4941.gl.bufferData(field_4941.gl.ELEMENT_ARRAY_BUFFER, var1, field_4941.gl.STATIC_DRAW);
        field_4972 = field_4941.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_4962; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_4941.gl.bindBuffer(field_4941.gl.ELEMENT_ARRAY_BUFFER, field_4972);
        field_4941.gl.bufferData(field_4941.gl.ELEMENT_ARRAY_BUFFER, var1, field_4941.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_4959 = RGBAImage.method_914(var6, 4, 4, 1) as
        | {
              // 783 obf: bootstrap._sjv
              method_922: (arg0: boolean) => unknown;

              // 783 obf: bootstrap._sjt
              method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };

              // 783 obf: bootstrap._sju
              method_784: () => unknown;
          }
        | undefined;
    method_4361();
};
// 783 obf: bootstrap.bcu.Q
const method_4369 = GUIManager.method_1;

// 783 obf: bootstrap.bcu.x
const method_4370 = (arg0: number, arg1: number): boolean => {
    if (field_4976 + arg0 >= field_4965 || field_4977 + arg1 >= field_4966) {
        return false;
    }
    return true;
};

// 783 obf: bootstrap.bcu.o
const method_4371 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_4990) {
        if ((arg0 & 255) === 255) {
            arg1 = field_4990;
        }
    }
    return arg1;
};

// 783 obf: bootstrap.bcu.au
method_4361 = (): void => {
    if (field_4959!.method_922(true)) {
        const var1 = field_4959!.method_783();
        field_4960 = var1.method_755(field_4959!.method_784()) as
            | {
                  // 783 obf: bootstrap._gcm
                  field_907: unknown;
                  // 783 obf: bootstrap._gcn
                  field_908: unknown;
                  // 783 obf: bootstrap._gco
                  field_909: unknown;
                  // 783 obf: bootstrap._gcq
                  field_910: unknown;
              }
            | undefined;
        field_4961 = var1.method_749();
    }
};

// 783 obf: bootstrap.bcu.ae
const method_4372 = (arg0: number): void => {
    const var1 = (field_4952[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 783 obf: bootstrap.bcu._lhb
GUIManager.method_35 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_4941.method_191(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_4371(arg4, arg5);
    method_4361();
    (
        method_4362 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_4961,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4362
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_4960!.field_907,
        field_4960!.field_908,
        field_4960!.field_909,
        field_4960!.field_910,
        field_4961,
        arg5,
        false
    );
};
// 783 obf: bootstrap.bcu.ad
const method_4373 = GUIManager.method_35;

// 783 obf: bootstrap.bcu._nee
(GUIManager.method_1462 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_4371(arg2, arg3);
    (
        method_4364 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_4961,
            arg6: boolean
        ) => void) &
            typeof method_4364
    )(arg0, arg1, arg2, field_4960!.field_907, field_4960!.field_908, field_4961, arg3);
};

// 783 obf: bootstrap.bcu._neg
GUIManager.method_1463 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_4371(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_4952[arg3] === undefined) {
        method_4372(arg3);
    }
    (
        method_4365 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_4961,
            arg8: boolean
        ) => void) &
            typeof method_4365
    )(field_4952[arg3], arg0, arg1, arg2, arg4, field_4960!.field_907, field_4960!.field_908, field_4961, arg5);
};

// 783 obf: bootstrap.bcu._neh
(GUIManager.method_1464 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_4371(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_4960!.field_907;
        var2 = field_4960!.field_908;
        arg3 = field_4961;
    }
    method_4364(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 783 obf: bootstrap.bcu._lhc
(GUIManager.method_769 as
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
        method_4362 as ((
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
            typeof method_4362
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 783 obf: bootstrap.bcu.ac
const method_4374 = GUIManager.method_769;

// 783 obf: bootstrap.bcu._lhe
GUIManager.method_1465 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_4373(arg0, arg1, arg2, arg4, arg5, arg6);
    method_4373(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_4373(arg0, arg1, arg4, arg3, arg5, arg6);
    method_4373(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 783 obf: bootstrap.bcu._lhf
GUIManager.method_1466 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4373(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 783 obf: bootstrap.bcu._lhg
GUIManager.method_770 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4373(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 783 obf: bootstrap.bcu._lhi
(GUIManager.method_771 as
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
        method_4362 as ((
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
            typeof method_4362
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 783 obf: bootstrap.bcu.Y
const method_4375 = GUIManager.method_771;

// 783 obf: bootstrap.bcu._lhk
GUIManager.method_1468 = (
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
    method_4362(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 783 obf: bootstrap.bcu._nek
GUIManager.method_1469 = (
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
            method_4362 as ((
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
                typeof method_4362
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_4953[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_4953[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_4953[0] = arg12;
        field_4953[1] = arg13;
    }
    field_4954[0] = (arg0 as number) - field_4953[0];
    field_4954[1] = (arg1 as number) - field_4953[1];
    field_4955[0] = (arg2 as number) - field_4953[0];
    field_4955[1] = (arg1 as number) - field_4953[1];
    field_4957[0] = (arg2 as number) - field_4953[0];
    field_4957[1] = (arg3 as number) - field_4953[1];
    field_4956[0] = (arg0 as number) - field_4953[0];
    field_4956[1] = (arg3 as number) - field_4953[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_4958[0] = var2;
    field_4958[1] = -var1;
    field_4958[2] = var1;
    field_4958[3] = var2;
    mat2.method_1500(field_4958, field_4954);
    vec2.add(field_4954, field_4953);
    mat2.method_1500(field_4958, field_4955);
    vec2.add(field_4955, field_4953);
    mat2.method_1500(field_4958, field_4957);
    vec2.add(field_4957, field_4953);
    mat2.method_1500(field_4958, field_4956);
    vec2.add(field_4956, field_4953);
    method_4363(
        field_4954[0],
        field_4954[1],
        field_4955[0],
        field_4955[1],
        field_4957[0],
        field_4957[1],
        field_4956[0],
        field_4956[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 783 obf: bootstrap.bcu.j
const method_4376 = GUIManager.method_1469;

// 783 obf: bootstrap.bcu._lhm
GUIManager.method_1145 = (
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
            method_4362(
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

// 783 obf: bootstrap.bcu._nel
(GUIManager.method_1146 as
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
        field_4953[0] = arg0 + var1 / 2;
        field_4953[1] = arg1 + var2 / 2;
    } else {
        field_4953[0] = arg12;
        field_4953[1] = arg13;
    }
    field_4954[0] = arg0 - field_4953[0];
    field_4954[1] = arg1 - field_4953[1];
    field_4955[0] = arg0 + var1 - field_4953[0];
    field_4955[1] = arg1 - field_4953[1];
    field_4957[0] = arg0 + var1 - field_4953[0];
    field_4957[1] = arg1 + var2 - field_4953[1];
    field_4956[0] = arg0 - field_4953[0];
    field_4956[1] = arg1 + var2 - field_4953[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_4958[0] = var4;
    field_4958[1] = -var3;
    field_4958[2] = var3;
    field_4958[3] = var4;
    mat2.method_1500(field_4958, field_4953);
    mat2.method_1500(field_4958, field_4954);
    vec2.add(field_4954, field_4953);
    mat2.method_1500(field_4958, field_4955);
    vec2.add(field_4955, field_4953);
    mat2.method_1500(field_4958, field_4957);
    vec2.add(field_4957, field_4953);
    mat2.method_1500(field_4958, field_4956);
    vec2.add(field_4956, field_4953);
    field_4953[0] = Math.min(field_4954[0], field_4955[0], field_4956[0], field_4957[0]) - arg0;
    field_4953[1] = Math.min(field_4954[1], field_4955[1], field_4956[1], field_4957[1]) - arg1;
    vec2.method_597(field_4954, field_4953);
    vec2.method_597(field_4955, field_4953);
    vec2.method_597(field_4957, field_4953);
    vec2.method_597(field_4956, field_4953);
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
            method_4363(
                field_4954[0] + var11 * var1,
                field_4954[1] + var12 * var2,
                field_4955[0] + var11 * var1,
                field_4955[1] + var12 * var2,
                field_4957[0] + var11 * var1,
                field_4957[1] + var12 * var2,
                field_4956[0] + var11 * var1,
                field_4956[1] + var12 * var2,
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

// 783 obf: bootstrap.bcu._nem
(GUIManager.method_1470 as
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
    field_4950[0] = arg0[0] as number;
    field_4950[1] = arg0[1] as number;
    field_4950[2] = arg0[2] as number;
    field_4950[3] = 1;
    mat4.method_598(arg3, arg4, field_4951);
    mat4.method_608(field_4951, field_4950);
    field_4950[0] /= field_4950[3];
    field_4950[1] /= field_4950[3];
    field_4950[2] /= field_4950[3];
    field_4950[0] = ((field_4950[0] + 1) / 2) * field_4948;
    field_4950[1] = ((field_4950[1] + 1) / 2) * field_4949;
    const var1 = field_4950[0] - arg1 / 2;
    const var2 = field_4950[1] - arg2 / 2;
    const var3 = field_4950[0] + arg1 / 2;
    const var4 = field_4950[1] + arg2 / 2;
    method_4362(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 783 obf: bootstrap.bcu.s
method_4362 = (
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
    if (!field_4941.method_191(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_4978 >= field_4962 || field_4987 !== field_4985 || arg9 !== field_4989 || arg10 !== field_4990 || arg11 !== field_4991) {
        (method_4367 as ((arg0: number) => void) & typeof method_4367)(field_4978 >= field_4962 ? field_4943 : field_4945);
        field_4987 = field_4985;
        field_4989 = arg9;
        field_4990 = arg10;
        field_4991 = arg11;
    }
    let var1 = (field_4978 * 4 * field_4963) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_4941.method_1531(field_4950);
    if (field_4950[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_4950[0]) {
            (arg5 as number) += ((field_4950[0] - arg0) / var6) * var8;
            arg0 = field_4950[0];
        }
        if (arg1 < field_4950[1]) {
            (arg8 as number) -= ((field_4950[1] - arg1) / var7) * var9;
            arg1 = field_4950[1];
        }
        if (arg2 > field_4950[2]) {
            (arg7 as number) -= ((arg2 - field_4950[2]) / var6) * var8;
            arg2 = field_4950[2];
        }
        if (arg3 > field_4950[3]) {
            (arg6 as number) += ((arg3 - field_4950[3]) / var7) * var9;
            arg3 = field_4950[3];
        }
    }
    const var10 = field_4941.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_4983),
        ((arg7 as number) *= field_4983),
        ((arg6 as number) *= field_4983),
        ((arg8 as number) *= field_4983));
    field_4969![var1 * 2] = arg0;
    field_4969![var1 * 2 + 1] = arg3;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg5 as number;
    field_4969![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_4969![var1 * 2] = arg2;
    field_4969![var1 * 2 + 1] = arg3;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg7 as number;
    field_4969![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_4969![var1 * 2] = arg2;
    field_4969![var1 * 2 + 1] = arg1;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg7 as number;
    field_4969![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_4969![var1 * 2] = arg0;
    field_4969![var1 * 2 + 1] = arg1;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg5 as number;
    field_4969![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_4978++;
};

// 783 obf: bootstrap.bcu.K
method_4363 = (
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
    field_4941.method_1531(field_4950);
    if (field_4950[0] !== -1) {
        if (arg0 > field_4950[2] && arg2 > field_4950[2] && arg6 > field_4950[2] && arg4 > field_4950[2]) {
            return;
        }
        if (arg0 < field_4950[0] && arg2 < field_4950[0] && arg6 < field_4950[0] && arg4 < field_4950[0]) {
            return;
        }
        if (arg1 > field_4950[3] && arg3 > field_4950[3] && arg7 > field_4950[3] && arg5 > field_4950[3]) {
            return;
        }
        if (arg1 < field_4950[1] && arg3 < field_4950[1] && arg7 < field_4950[1] && arg5 < field_4950[1]) {
            return;
        }
    }
    if (field_4978 >= field_4962 || field_4987 !== field_4985 || arg13 !== field_4989 || arg14 !== field_4990) {
        (method_4367 as ((arg0: number) => void) & typeof method_4367)(field_4978 >= field_4962 ? field_4943 : field_4945);
        field_4987 = field_4985;
        field_4989 = arg13;
        field_4990 = arg14;
    }
    let var1 = (field_4978 * 4 * field_4963) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_4983),
        ((arg11 as number) *= field_4983),
        ((arg10 as number) *= field_4983),
        ((arg12 as number) *= field_4983));
    const var6 = field_4941.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_4969![var1 * 2] = arg4;
    field_4969![var1 * 2 + 1] = arg5;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg11 as number;
    field_4969![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_4969![var1 * 2] = arg2;
    field_4969![var1 * 2 + 1] = arg3;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg11 as number;
    field_4969![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_4969![var1 * 2] = arg0;
    field_4969![var1 * 2 + 1] = arg1;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg9 as number;
    field_4969![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_4969![var1 * 2] = arg6;
    field_4969![var1 * 2 + 1] = arg7;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg9 as number;
    field_4969![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_4978++;
};

// 783 obf: bootstrap.bcu.ar
method_4364 = (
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
    const var3 = var2 * field_4963;
    const var4 = method_4370(var3, arg1.length);
    if (!var4 || field_4987 !== field_4984 || arg5 !== field_4989 || arg6 !== field_4990) {
        (method_4367 as ((arg0: number) => void) & typeof method_4367)(var4 ? field_4945 : field_4943);
        field_4987 = field_4984;
        field_4989 = arg5;
        field_4990 = arg6;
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
    const var9 = field_4976 / field_4963;
    let var10 = field_4976 / 4;
    const var11 = field_4941.getCanvasHeight();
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
        (arg3 as number) *= field_4983;
        (arg4 as number) *= field_4983;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_4969![var10 * 2] = arg0[var17 + var12] as number;
        field_4969![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_4970![var10 * 4] = var5!;
            field_4970![var10 * 4 + 1] = var6!;
            field_4970![var10 * 4 + 2] = var7!;
            field_4970![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_4970![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_4970![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_4970![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_4970![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_4969![var10 * 2] = arg3 as number;
            field_4969![var10 * 2 + 1] = arg4 as number;
        } else {
            field_4969![var10 * 2] = (arg0[var17 + var15] as number) * field_4983;
            field_4969![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_4983;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_4975![field_4977++] = var9 + arg1[var19];
    }
    field_4976 += var3;
};

// 783 obf: bootstrap.bcu.an
method_4365 = (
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
    field_4941.method_1531(field_4950);
    if (field_4950[0] !== -1) {
        if (arg1 - arg3 > field_4950[2] || arg1 + arg3 < field_4950[0] || arg2 - arg3 > field_4950[3] || arg2 + arg3 < field_4950[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_4963;
    const var4 = (var2 - 1) * 3;
    const var5 = method_4370(var3, var4);
    if (!var5 || field_4987 !== field_4984 || arg7 !== field_4989 || arg8 !== field_4990) {
        (method_4367 as ((arg0: number) => void) & typeof method_4367)(var5 ? field_4945 : field_4943);
        field_4987 = field_4984;
        field_4989 = arg7;
        field_4990 = arg8;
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
    const var10 = field_4976 / field_4963;
    let var11 = field_4976 / 4;
    const var12 = field_4941.getCanvasHeight();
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
        arg5 *= field_4983;
        arg6 *= field_4983;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_4969![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_4969![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_4970![var11 * 4] = var6!;
            field_4970![var11 * 4 + 1] = var7!;
            field_4970![var11 * 4 + 2] = var8!;
            field_4970![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_4970![var11 * 4] = (var19 >> 24) & 255;
            field_4970![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_4970![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_4970![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_4969![var11 * 2] = arg5;
            field_4969![var11 * 2 + 1] = arg6;
        } else {
            field_4969![var11 * 2] = arg0[var18 + var16] * field_4983;
            field_4969![var11 * 2 + 1] = arg0[var18 + var17] * field_4983;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_4975![field_4977++] = var10;
            field_4975![field_4977++] = var10 + var20;
            field_4975![field_4977++] = var10 + 1;
        } else {
            field_4975![field_4977++] = var10;
            field_4975![field_4977++] = var10 + var20;
            field_4975![field_4977++] = var10 + var20 + 1;
        }
    }
    field_4976 += var3;
};

// 783 obf: bootstrap.bcu._nen
(GUIManager.method_1471 as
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
    mat4.method_598(arg3, arg4, field_4951);
    field_4950[0] = arg0[0] as number;
    field_4950[1] = arg0[1] as number;
    field_4950[2] = arg0[2] as number;
    field_4950[3] = 1;
    mat4.method_608(field_4951, field_4950);
    field_4950[0] /= field_4950[3];
    field_4950[1] /= field_4950[3];
    field_4950[2] /= field_4950[3];
    field_4950[0] = ((field_4950[0] + 1) / 2) * field_4948;
    field_4950[1] = ((field_4950[1] + 1) / 2) * field_4949;
    const var1 = field_4950[0];
    const var2 = field_4950[1];
    field_4950[0] = arg1[0] as number;
    field_4950[1] = arg1[1] as number;
    field_4950[2] = arg1[2] as number;
    field_4950[3] = 1;
    mat4.method_608(field_4951, field_4950);
    field_4950[0] /= field_4950[3];
    field_4950[1] /= field_4950[3];
    field_4950[2] /= field_4950[3];
    field_4950[0] = ((field_4950[0] + 1) / 2) * field_4948;
    field_4950[1] = ((field_4950[1] + 1) / 2) * field_4949;
    const var3 = field_4950[0];
    const var4 = field_4950[1];
    (
        method_4366 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_4366
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 783 obf: bootstrap.bcu._nej
(GUIManager.method_1467 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_4941.method_1531(field_4950);
    if (field_4950[0] !== -1) {
        if (arg0 > field_4950[2] && arg2 > field_4950[2]) {
            return;
        }
        if (arg0 < field_4950[0] && arg2 < field_4950[0]) {
            return;
        }
        if (arg1 > field_4950[3] && arg3 > field_4950[3]) {
            return;
        }
        if (arg1 < field_4950[1] && arg3 < field_4950[1]) {
            return;
        }
    }
    if (field_4978 >= field_4962 || field_4987 !== field_4986 || field_4988 !== arg4 || arg6 !== field_4990) {
        (method_4367 as ((arg0: number) => void) & typeof method_4367)(field_4978 >= field_4962 ? field_4943 : field_4945);
        field_4987 = field_4986;
        field_4988 = arg4;
        field_4990 = arg6;
    }
    let var1 = (field_4978 * 2 * field_4964) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_4941.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_4969![var1 * 2] = arg0;
    field_4969![var1 * 2 + 1] = arg1;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4969![var1 * 2] = arg2;
    field_4969![var1 * 2 + 1] = arg3;
    var1++;
    field_4970![var1 * 4] = var2;
    field_4970![var1 * 4 + 1] = var3;
    field_4970![var1 * 4 + 2] = var4;
    field_4970![var1 * 4 + 3] = var5;
    var1++;
    field_4978++;
};
// 783 obf: bootstrap.bcu.k
method_4366 = GUIManager.method_1467;
// 783 obf: bootstrap.bcu.e
const field_4992 = new EffectList([EffectType.field_413]);
// 783 obf: bootstrap.bcu.T
const field_4993 = new EffectList([EffectType.field_413, EffectType.field_400]);
// 783 obf: bootstrap.bcu.F
const field_4994 = new EffectList([EffectType.field_413, EffectType.field_400, EffectType.field_151]);

// 783 obf: bootstrap.bcu._bre
GUIManager.method_1120 = (arg0?: number) => {
    if (field_4987 === field_4984) {
        if (field_4977 === 0) {
            return;
        }
    } else if (field_4978 === 0) {
        return;
    }

    if (field_4946 === GUIManager.field_1565) {
        method_4368();
    }
    field_4941.setBlendState(!field_4990);
    let var1: GLProgram;
    let var2: number;
    if (field_4987 === field_4986) {
        const var3: EffectList = field_4992;
        var1 = ShaderManager.method_682(ShaderType.field_77.id, var3);
        field_4941.gl.lineWidth(field_4988);
        var2 = field_4964;
    } else {
        let var4: EffectList = field_4992;
        if (field_4991 && field_4989 !== null) {
            var4 = field_4994;
        } else if (field_4989 !== null) {
            var4 = field_4993;
        }

        var1 = ShaderManager.method_682(ShaderType.field_146.id, var4);
        var2 = field_4963;
    }
    ShaderManager.method_695(var1, true);
    field_4941.gl.bindBuffer(field_4941.gl.ARRAY_BUFFER, field_4967);
    field_4941.gl.bufferData(field_4941.gl.ARRAY_BUFFER, field_4968, field_4941.gl.DYNAMIC_DRAW);
    if (field_4987 !== field_4986 && field_4989 !== null) {
        const var5 = field_4941.bindTexture(TextureUnits.field_146, field_4989!.method_180(), field_4941.gl.TEXTURE_2D);
        field_4941.gl.uniform1i(var1.method_658(ShaderElement.field_246.id)!, var5);
    }
    field_4941.gl.uniformMatrix4fv(var1.method_658(ShaderElement.field_229.id)!, false, field_4947);
    field_4941.gl.vertexAttribPointer(var1.method_660(ShaderElement.field_348.id), 2, field_4941.gl.SHORT, false, var2, 0);
    field_4941.gl.vertexAttribPointer(var1.method_660(ShaderElement.field_350.id), 4, field_4941.gl.UNSIGNED_BYTE, false, var2, 4);
    if (field_4987 !== field_4986 && field_4989 !== null) {
        field_4941.gl.vertexAttribPointer(var1.method_660(ShaderElement.field_355.id), 2, field_4941.gl.SHORT, false, var2, 8);
    }
    if (!field_4942) {
        if (field_4987 === field_4985) {
            field_4941.gl.bindBuffer(field_4941.gl.ELEMENT_ARRAY_BUFFER, field_4971);
            field_4941.gl.drawElements(field_4941.gl.TRIANGLES, field_4978 * 6, field_4941.gl.UNSIGNED_SHORT, 0);
        } else if (field_4987 === field_4984) {
            field_4941.gl.bindBuffer(field_4941.gl.ELEMENT_ARRAY_BUFFER, field_4973);
            field_4941.gl.bufferData(field_4941.gl.ELEMENT_ARRAY_BUFFER, field_4974, field_4941.gl.DYNAMIC_DRAW);
            field_4941.gl.drawElements(field_4941.gl.TRIANGLES, field_4977, field_4941.gl.UNSIGNED_SHORT, 0);
        } else if (field_4987 === field_4986) {
            field_4941.gl.bindBuffer(field_4941.gl.ELEMENT_ARRAY_BUFFER, field_4972);
            field_4941.gl.drawElements(field_4941.gl.LINES, field_4978 * 2, field_4941.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_4941.method_1532();
    field_4941.method_713();
    field_4976 = 0;
    field_4977 = 0;
    field_4978 = 0;
};
// 783 obf: bootstrap.bcu.G
method_4367 = GUIManager.method_1120;

// 783 obf: bootstrap.bcu._keo
GUIManager.method_1472 = (arg0: number, arg1: number, arg2: number): void => {
    field_4946 = arg0;
    if (field_4946 === GUIManager.field_1566) {
        field_4948 = arg1;
        field_4949 = arg2;
    } else {
        field_4948 = field_4941.getCanvasWidth();
        field_4949 = field_4941.getCanvasHeight();
    }
    mat4.ortho(0, field_4948, 0, field_4949, 0.1, 5e3, field_4947);
};

// 783 obf: bootstrap.bcu.r
method_4368 = (): void => {
    if (field_4948 !== field_4941.getCanvasWidth() || field_4949 !== field_4941.getCanvasHeight()) {
        field_4948 = field_4941.getCanvasWidth();
        field_4949 = field_4941.getCanvasHeight();
        mat4.ortho(0, field_4948, 0, field_4949, 0.1, 5e3, field_4947);
    }
};
