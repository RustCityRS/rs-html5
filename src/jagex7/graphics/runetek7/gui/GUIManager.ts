import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_68 } from '../../../unidentified/class_68';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';

// 854 obf: bootstrap.sg.ar
let method_4508: () => void;
// 854 obf: bootstrap.sg.n
let method_4509: (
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
// 854 obf: bootstrap.sg.K
let method_4510: (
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
// 854 obf: bootstrap.sg.aq
let method_4511: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 854 obf: bootstrap.sg.ak
let method_4512: (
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
// 854 obf: bootstrap.sg.ah
let method_4513: () => void;
// 854 obf: bootstrap.sg.v
let method_4514: () => void;
// 854 obf: bootstrap.sg.m
let method_4515: () => void;

// Candidate method: _bg = init

// 854 obf: bootstrap.sg.V
const field_5117 = false;
// 854 obf: bootstrap.sg.au
// 854 obf: bootstrap.sg
export const GUIManager = new class_68() as class_68 & {
    field_1346: number;
    field_1347: number;
    field_1348: number;
};
// 854 obf: bootstrap.sg.P
let field_5119: {
    // 854 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 854 obf: bootstrap._hos
    method_1267: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 854 obf: bootstrap._mih
    method_1268: (arg0: Float32Array) => void;

    // 854 obf: bootstrap._mho
    getCanvasHeight: () => number;

    // 854 obf: bootstrap._mhv
    setBlendState: (arg0: boolean) => void;

    // 854 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 854 obf: bootstrap._mka
    method_1269: () => void;

    // 854 obf: bootstrap._mjn
    method_326: () => void;

    // 854 obf: bootstrap._mhm
    getCanvasWidth: () => number;
};
// 854 obf: bootstrap.sg.g
let field_5120 = false;

// 854 obf: bootstrap.sg._lvg
GUIManager.method_1243 = (): void => {
    field_5120 = !field_5120;
};
// 854 obf: bootstrap.sg.y
const field_5121 = 0;
// 854 obf: bootstrap.sg.aw
const field_5122 = 1;
// 854 obf: bootstrap.sg.U
const field_5123 = 2;
// 854 obf: bootstrap.sg._xpe
GUIManager.field_1346 = 1;
// 854 obf: bootstrap.sg._xpf
GUIManager.field_1347 = 2;
// 854 obf: bootstrap.sg.z
let field_5124 = GUIManager.field_1346;
// 854 obf: bootstrap.sg.x
const field_5125 = mat4.create();
// 854 obf: bootstrap.sg.ax
let field_5126 = -1;
let field_5127 = -1;
// 854 obf: bootstrap.sg.ae
const field_5128 = new Float32Array(4);
// 854 obf: bootstrap.sg.am
const field_5129 = mat4.method_22();
// 854 obf: bootstrap.sg.i
const field_5130: Record<number, number[]> = {};
// 854 obf: bootstrap.sg.ac
const field_5131 = vec2.create();
// 854 obf: bootstrap.sg.Y
const field_5132 = vec2.create();
// 854 obf: bootstrap.sg.Z
const field_5133 = vec2.create();
// 854 obf: bootstrap.sg.q
const field_5134 = vec2.create();
// 854 obf: bootstrap.sg.F
const field_5135 = vec2.create();
// 854 obf: bootstrap.sg.a
const field_5136 = mat2.create();
// 854 obf: bootstrap.sg.ai
let field_5137:
    | {
          // 854 obf: bootstrap._tsi
          method_588: (arg0: boolean) => unknown;

          // 854 obf: bootstrap._tse
          method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };

          // 854 obf: bootstrap._tsg
          method_571: () => unknown;
      }
    | undefined = undefined;
// 854 obf: bootstrap.sg.ad
let field_5138:
    | {
          // 854 obf: bootstrap._gin
          field_570: unknown;
          // 854 obf: bootstrap._gip
          field_571: unknown;
          // 854 obf: bootstrap._gir
          field_572: unknown;
          // 854 obf: bootstrap._gis
          field_573: unknown;
      }
    | undefined = undefined;
// 854 obf: bootstrap.sg.X
let field_5139: unknown = undefined;
// 854 obf: bootstrap.sg.O
const field_5140 = 512;
// 854 obf: bootstrap.sg.I
const field_5141 = 12;
// 854 obf: bootstrap.sg.aj
const field_5142 = 8;
// 854 obf: bootstrap.sg.ab
const field_5143 = field_5140 * 4 * field_5141;
// 854 obf: bootstrap.sg.W
const field_5144 = field_5140 * 6;
// 854 obf: bootstrap.sg.al
let field_5145 = -1;
// 854 obf: bootstrap.sg.ao
let field_5146: ArrayBuffer | null = null;
// 854 obf: bootstrap.sg.N
let field_5147: Uint16Array | null = null;
// 854 obf: bootstrap.sg.R
let field_5148: Uint8Array | null = null;
// 854 obf: bootstrap.sg.T
let field_5149 = -1;
// 854 obf: bootstrap.sg.C
let field_5150 = -1;
// 854 obf: bootstrap.sg.B
let field_5151 = -1;
// 854 obf: bootstrap.sg.at
let field_5152: ArrayBuffer | null = null;
// 854 obf: bootstrap.sg.M
let field_5153: Uint16Array | null = null;
// 854 obf: bootstrap.sg.k
let field_5154 = 0;
// 854 obf: bootstrap.sg.h
let field_5155 = 0;
// 854 obf: bootstrap.sg.d
let field_5156 = 0;
// 854 obf: bootstrap.sg.t
const field_5157 = field_5141 * 4;
// 854 obf: bootstrap.sg.b
const field_5158 = 6;
// 854 obf: bootstrap.sg.c
const field_5159 = field_5142 * 2;
// 854 obf: bootstrap.sg.o
const field_5160 = 2;
// 854 obf: bootstrap.sg.ay
const field_5161 = Math.pow(2, 15) - 1;
// 854 obf: bootstrap.sg._xph
GUIManager.field_1348 = field_5161;
// 854 obf: bootstrap.sg.A
const field_5162 = 0;
// 854 obf: bootstrap.sg.ap
const field_5163 = 1;
// 854 obf: bootstrap.sg.r
const field_5164 = 2;
// 854 obf: bootstrap.sg.u
let field_5165 = field_5163;
// 854 obf: bootstrap.sg.an
let field_5166 = 1;
// 854 obf: bootstrap.sg.af
let field_5167: Texture2D | null | undefined = null;
// 854 obf: bootstrap.sg.L
let field_5168 = false;
// 854 obf: bootstrap.sg.J
let field_5169 = false;

// 854 obf: bootstrap.sg._bg
(GUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 854 obf: bootstrap._bi
          field_261: {
              gl: WebGLRenderingContext;
              method_1267: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              method_1268: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              method_1269: () => void;
              method_326: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_5119 = arg0.field_261;
    if (field_5119.gl !== undefined) {
        field_5145 = field_5119.gl.createBuffer() as number;
        field_5146 = new ArrayBuffer(field_5143);
        field_5147 = new Uint16Array(field_5146);
        field_5148 = new Uint8Array(field_5146);
        field_5151 = field_5119.gl.createBuffer() as number;
        field_5152 = new ArrayBuffer(field_5144 * 2);
        field_5153 = new Uint16Array(field_5152);
        const var1 = new ArrayBuffer(field_5140 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_5149 = field_5119.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_5140; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_5119.gl.bindBuffer(field_5119.gl.ELEMENT_ARRAY_BUFFER, field_5149);
        field_5119.gl.bufferData(field_5119.gl.ELEMENT_ARRAY_BUFFER, var1, field_5119.gl.STATIC_DRAW);
        field_5150 = field_5119.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_5140; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_5119.gl.bindBuffer(field_5119.gl.ELEMENT_ARRAY_BUFFER, field_5150);
        field_5119.gl.bufferData(field_5119.gl.ELEMENT_ARRAY_BUFFER, var1, field_5119.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_5137 = RGBAImage.method_580(var6, 4, 4, 1) as
        | {
              // 854 obf: bootstrap._tsi
              method_588: (arg0: boolean) => unknown;

              // 854 obf: bootstrap._tse
              method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };

              // 854 obf: bootstrap._tsg
              method_571: () => unknown;
          }
        | undefined;
    method_4508();
};
// 854 obf: bootstrap.sg.Q
const method_4516 = GUIManager.method_1;

// 854 obf: bootstrap.sg.s
const method_4517 = (arg0: number, arg1: number): boolean => {
    if (field_5154 + arg0 >= field_5143 || field_5155 + arg1 >= field_5144) {
        return false;
    }
    return true;
};

// 854 obf: bootstrap.sg.j
const method_4518 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_5168) {
        if ((arg0 & 255) === 255) {
            arg1 = field_5168;
        }
    }
    return arg1;
};

// 854 obf: bootstrap.sg.ar
method_4508 = (): void => {
    if (field_5137!.method_588(true)) {
        const var1 = field_5137!.method_586();
        field_5138 = var1.method_564(field_5137!.method_571()) as
            | {
                  // 854 obf: bootstrap._gin
                  field_570: unknown;
                  // 854 obf: bootstrap._gip
                  field_571: unknown;
                  // 854 obf: bootstrap._gir
                  field_572: unknown;
                  // 854 obf: bootstrap._gis
                  field_573: unknown;
              }
            | undefined;
        field_5139 = var1.method_558();
    }
};

// 854 obf: bootstrap.sg.aa
const method_4519 = (arg0: number): void => {
    const var1 = (field_5130[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 854 obf: bootstrap.sg._lvi
GUIManager.method_1244 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_5119.method_1267(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_4518(arg4, arg5);
    method_4508();
    (
        method_4509 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_5139,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4509
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_5138!.field_570,
        field_5138!.field_571,
        field_5138!.field_572,
        field_5138!.field_573,
        field_5139,
        arg5,
        false
    );
};
// 854 obf: bootstrap.sg.H
const method_4520 = GUIManager.method_1244;

// 854 obf: bootstrap.sg._nyk
(GUIManager.method_1245 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_4518(arg2, arg3);
    (
        method_4511 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_5139,
            arg6: boolean
        ) => void) &
            typeof method_4511
    )(arg0, arg1, arg2, field_5138!.field_570, field_5138!.field_571, field_5139, arg3);
};

// 854 obf: bootstrap.sg._nym
GUIManager.method_1246 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_4518(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_5130[arg3] === undefined) {
        method_4519(arg3);
    }
    (
        method_4512 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_5139,
            arg8: boolean
        ) => void) &
            typeof method_4512
    )(field_5130[arg3], arg0, arg1, arg2, arg4, field_5138!.field_570, field_5138!.field_571, field_5139, arg5);
};

// 854 obf: bootstrap.sg._nyo
(GUIManager.method_1247 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_4518(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_5138!.field_570;
        var2 = field_5138!.field_571;
        arg3 = field_5139;
    }
    method_4511(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 854 obf: bootstrap.sg._lvk
(GUIManager.method_1248 as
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
        method_4509 as ((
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
            typeof method_4509
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 854 obf: bootstrap.sg.G
const method_4521 = GUIManager.method_1248;

// 854 obf: bootstrap.sg._lvm
GUIManager.method_1249 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_4520(arg0, arg1, arg2, arg4, arg5, arg6);
    method_4520(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_4520(arg0, arg1, arg4, arg3, arg5, arg6);
    method_4520(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 854 obf: bootstrap.sg._lvn
GUIManager.method_1250 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4520(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 854 obf: bootstrap.sg._lvo
GUIManager.method_1251 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4520(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 854 obf: bootstrap.sg._lvp
(GUIManager.method_1253 as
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
        method_4509 as ((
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
            typeof method_4509
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 854 obf: bootstrap.sg.D
const method_4522 = GUIManager.method_1253;

// 854 obf: bootstrap.sg._lvr
GUIManager.method_1254 = (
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
    method_4509(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 854 obf: bootstrap.sg._nyr
GUIManager.method_1255 = (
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
            method_4509 as ((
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
                typeof method_4509
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_5131[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_5131[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_5131[0] = arg12;
        field_5131[1] = arg13;
    }
    field_5132[0] = (arg0 as number) - field_5131[0];
    field_5132[1] = (arg1 as number) - field_5131[1];
    field_5133[0] = (arg2 as number) - field_5131[0];
    field_5133[1] = (arg1 as number) - field_5131[1];
    field_5135[0] = (arg2 as number) - field_5131[0];
    field_5135[1] = (arg3 as number) - field_5131[1];
    field_5134[0] = (arg0 as number) - field_5131[0];
    field_5134[1] = (arg3 as number) - field_5131[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_5136[0] = var2;
    field_5136[1] = -var1;
    field_5136[2] = var1;
    field_5136[3] = var2;
    mat2.method_1266(field_5136, field_5132);
    vec2.add(field_5132, field_5131);
    mat2.method_1266(field_5136, field_5133);
    vec2.add(field_5133, field_5131);
    mat2.method_1266(field_5136, field_5135);
    vec2.add(field_5135, field_5131);
    mat2.method_1266(field_5136, field_5134);
    vec2.add(field_5134, field_5131);
    method_4510(
        field_5132[0],
        field_5132[1],
        field_5133[0],
        field_5133[1],
        field_5135[0],
        field_5135[1],
        field_5134[0],
        field_5134[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 854 obf: bootstrap.sg.ag
const method_4523 = GUIManager.method_1255;

// 854 obf: bootstrap.sg._lvs
GUIManager.method_1256 = (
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
            method_4509(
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

// 854 obf: bootstrap.sg._nyt
(GUIManager.method_1257 as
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
        field_5131[0] = arg0 + var1 / 2;
        field_5131[1] = arg1 + var2 / 2;
    } else {
        field_5131[0] = arg12;
        field_5131[1] = arg13;
    }
    field_5132[0] = arg0 - field_5131[0];
    field_5132[1] = arg1 - field_5131[1];
    field_5133[0] = arg0 + var1 - field_5131[0];
    field_5133[1] = arg1 - field_5131[1];
    field_5135[0] = arg0 + var1 - field_5131[0];
    field_5135[1] = arg1 + var2 - field_5131[1];
    field_5134[0] = arg0 - field_5131[0];
    field_5134[1] = arg1 + var2 - field_5131[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_5136[0] = var4;
    field_5136[1] = -var3;
    field_5136[2] = var3;
    field_5136[3] = var4;
    mat2.method_1266(field_5136, field_5131);
    mat2.method_1266(field_5136, field_5132);
    vec2.add(field_5132, field_5131);
    mat2.method_1266(field_5136, field_5133);
    vec2.add(field_5133, field_5131);
    mat2.method_1266(field_5136, field_5135);
    vec2.add(field_5135, field_5131);
    mat2.method_1266(field_5136, field_5134);
    vec2.add(field_5134, field_5131);
    field_5131[0] = Math.min(field_5132[0], field_5133[0], field_5134[0], field_5135[0]) - arg0;
    field_5131[1] = Math.min(field_5132[1], field_5133[1], field_5134[1], field_5135[1]) - arg1;
    vec2.method_23(field_5132, field_5131);
    vec2.method_23(field_5133, field_5131);
    vec2.method_23(field_5135, field_5131);
    vec2.method_23(field_5134, field_5131);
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
            method_4510(
                field_5132[0] + var11 * var1,
                field_5132[1] + var12 * var2,
                field_5133[0] + var11 * var1,
                field_5133[1] + var12 * var2,
                field_5135[0] + var11 * var1,
                field_5135[1] + var12 * var2,
                field_5134[0] + var11 * var1,
                field_5134[1] + var12 * var2,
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

// 854 obf: bootstrap.sg._nyv
(GUIManager.method_1258 as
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
    field_5128[0] = arg0[0] as number;
    field_5128[1] = arg0[1] as number;
    field_5128[2] = arg0[2] as number;
    field_5128[3] = 1;
    mat4.method_24(arg3, arg4, field_5129);
    mat4.method_35(field_5129, field_5128);
    field_5128[0] /= field_5128[3];
    field_5128[1] /= field_5128[3];
    field_5128[2] /= field_5128[3];
    field_5128[0] = ((field_5128[0] + 1) / 2) * field_5126;
    field_5128[1] = ((field_5128[1] + 1) / 2) * field_5127;
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    if (arg12 === undefined || arg13 === undefined) {
        var1 = field_5128[0] - arg1 / 2;
        var2 = field_5128[1] - arg2 / 2;
        var3 = field_5128[0] + arg1 / 2;
        var4 = field_5128[1] + arg2 / 2;
    } else {
        var1 = field_5128[0] - arg12;
        var2 = field_5128[1] - arg13;
        var3 = field_5128[0] - arg12 + arg1;
        var4 = field_5128[1] - arg13 + arg2;
    }
    method_4509(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 854 obf: bootstrap.sg.n
method_4509 = (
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
    if (!field_5119.method_1267(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_5156 >= field_5140 || field_5165 !== field_5163 || arg9 !== field_5167 || arg10 !== field_5168 || arg11 !== field_5169) {
        (method_4514 as ((arg0: number) => void) & typeof method_4514)(field_5156 >= field_5140 ? field_5121 : field_5123);
        field_5165 = field_5163;
        field_5167 = arg9;
        field_5168 = arg10;
        field_5169 = arg11;
    }
    let var1 = (field_5156 * 4 * field_5141) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_5119.method_1268(field_5128);
    if (field_5128[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_5128[0]) {
            (arg5 as number) += ((field_5128[0] - arg0) / var6) * var8;
            arg0 = field_5128[0];
        }
        if (arg1 < field_5128[1]) {
            (arg8 as number) -= ((field_5128[1] - arg1) / var7) * var9;
            arg1 = field_5128[1];
        }
        if (arg2 > field_5128[2]) {
            (arg7 as number) -= ((arg2 - field_5128[2]) / var6) * var8;
            arg2 = field_5128[2];
        }
        if (arg3 > field_5128[3]) {
            (arg6 as number) += ((arg3 - field_5128[3]) / var7) * var9;
            arg3 = field_5128[3];
        }
    }
    const var10 = field_5119.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_5161),
        ((arg7 as number) *= field_5161),
        ((arg6 as number) *= field_5161),
        ((arg8 as number) *= field_5161));
    field_5147![var1 * 2] = arg0;
    field_5147![var1 * 2 + 1] = arg3;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg5 as number;
    field_5147![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5147![var1 * 2] = arg2;
    field_5147![var1 * 2 + 1] = arg3;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg7 as number;
    field_5147![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_5147![var1 * 2] = arg2;
    field_5147![var1 * 2 + 1] = arg1;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg7 as number;
    field_5147![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5147![var1 * 2] = arg0;
    field_5147![var1 * 2 + 1] = arg1;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg5 as number;
    field_5147![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_5156++;
};

// 854 obf: bootstrap.sg.K
method_4510 = (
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
    field_5119.method_1268(field_5128);
    if (field_5128[0] !== -1) {
        if (arg0 > field_5128[2] && arg2 > field_5128[2] && arg6 > field_5128[2] && arg4 > field_5128[2]) {
            return;
        }
        if (arg0 < field_5128[0] && arg2 < field_5128[0] && arg6 < field_5128[0] && arg4 < field_5128[0]) {
            return;
        }
        if (arg1 > field_5128[3] && arg3 > field_5128[3] && arg7 > field_5128[3] && arg5 > field_5128[3]) {
            return;
        }
        if (arg1 < field_5128[1] && arg3 < field_5128[1] && arg7 < field_5128[1] && arg5 < field_5128[1]) {
            return;
        }
    }
    if (field_5156 >= field_5140 || field_5165 !== field_5163 || arg13 !== field_5167 || arg14 !== field_5168) {
        (method_4514 as ((arg0: number) => void) & typeof method_4514)(field_5156 >= field_5140 ? field_5121 : field_5123);
        field_5165 = field_5163;
        field_5167 = arg13;
        field_5168 = arg14;
    }
    let var1 = (field_5156 * 4 * field_5141) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_5161),
        ((arg11 as number) *= field_5161),
        ((arg10 as number) *= field_5161),
        ((arg12 as number) *= field_5161));
    const var6 = field_5119.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_5147![var1 * 2] = arg4;
    field_5147![var1 * 2 + 1] = arg5;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg11 as number;
    field_5147![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5147![var1 * 2] = arg2;
    field_5147![var1 * 2 + 1] = arg3;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg11 as number;
    field_5147![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5147![var1 * 2] = arg0;
    field_5147![var1 * 2 + 1] = arg1;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg9 as number;
    field_5147![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_5147![var1 * 2] = arg6;
    field_5147![var1 * 2 + 1] = arg7;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg9 as number;
    field_5147![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_5156++;
};

// 854 obf: bootstrap.sg.aq
method_4511 = (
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
    const var3 = var2 * field_5141;
    const var4 = method_4517(var3, arg1.length);
    if (!var4 || field_5165 !== field_5162 || arg5 !== field_5167 || arg6 !== field_5168) {
        (method_4514 as ((arg0: number) => void) & typeof method_4514)(var4 ? field_5123 : field_5121);
        field_5165 = field_5162;
        field_5167 = arg5;
        field_5168 = arg6;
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
    const var9 = field_5154 / field_5141;
    let var10 = field_5154 / 4;
    const var11 = field_5119.getCanvasHeight();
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
        (arg3 as number) *= field_5161;
        (arg4 as number) *= field_5161;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_5147![var10 * 2] = arg0[var17 + var12] as number;
        field_5147![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_5148![var10 * 4] = var5!;
            field_5148![var10 * 4 + 1] = var6!;
            field_5148![var10 * 4 + 2] = var7!;
            field_5148![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_5148![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_5148![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_5148![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_5148![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_5147![var10 * 2] = arg3 as number;
            field_5147![var10 * 2 + 1] = arg4 as number;
        } else {
            field_5147![var10 * 2] = (arg0[var17 + var15] as number) * field_5161;
            field_5147![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_5161;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_5153![field_5155++] = var9 + arg1[var19];
    }
    field_5154 += var3;
};

// 854 obf: bootstrap.sg.ak
method_4512 = (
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
    field_5119.method_1268(field_5128);
    if (field_5128[0] !== -1) {
        if (arg1 - arg3 > field_5128[2] || arg1 + arg3 < field_5128[0] || arg2 - arg3 > field_5128[3] || arg2 + arg3 < field_5128[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_5141;
    const var4 = (var2 - 1) * 3;
    const var5 = method_4517(var3, var4);
    if (!var5 || field_5165 !== field_5162 || arg7 !== field_5167 || arg8 !== field_5168) {
        (method_4514 as ((arg0: number) => void) & typeof method_4514)(var5 ? field_5123 : field_5121);
        field_5165 = field_5162;
        field_5167 = arg7;
        field_5168 = arg8;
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
    const var10 = field_5154 / field_5141;
    let var11 = field_5154 / 4;
    const var12 = field_5119.getCanvasHeight();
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
        arg5 *= field_5161;
        arg6 *= field_5161;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_5147![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_5147![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_5148![var11 * 4] = var6!;
            field_5148![var11 * 4 + 1] = var7!;
            field_5148![var11 * 4 + 2] = var8!;
            field_5148![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_5148![var11 * 4] = (var19 >> 24) & 255;
            field_5148![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_5148![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_5148![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_5147![var11 * 2] = arg5;
            field_5147![var11 * 2 + 1] = arg6;
        } else {
            field_5147![var11 * 2] = arg0[var18 + var16] * field_5161;
            field_5147![var11 * 2 + 1] = arg0[var18 + var17] * field_5161;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_5153![field_5155++] = var10;
            field_5153![field_5155++] = var10 + var20;
            field_5153![field_5155++] = var10 + 1;
        } else {
            field_5153![field_5155++] = var10;
            field_5153![field_5155++] = var10 + var20;
            field_5153![field_5155++] = var10 + var20 + 1;
        }
    }
    field_5154 += var3;
};

// 854 obf: bootstrap.sg._nyx
(GUIManager.method_1259 as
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
    mat4.method_24(arg3, arg4, field_5129);
    field_5128[0] = arg0[0] as number;
    field_5128[1] = arg0[1] as number;
    field_5128[2] = arg0[2] as number;
    field_5128[3] = 1;
    mat4.method_35(field_5129, field_5128);
    field_5128[0] /= field_5128[3];
    field_5128[1] /= field_5128[3];
    field_5128[2] /= field_5128[3];
    field_5128[0] = ((field_5128[0] + 1) / 2) * field_5126;
    field_5128[1] = ((field_5128[1] + 1) / 2) * field_5127;
    const var1 = field_5128[0];
    const var2 = field_5128[1];
    field_5128[0] = arg1[0] as number;
    field_5128[1] = arg1[1] as number;
    field_5128[2] = arg1[2] as number;
    field_5128[3] = 1;
    mat4.method_35(field_5129, field_5128);
    field_5128[0] /= field_5128[3];
    field_5128[1] /= field_5128[3];
    field_5128[2] /= field_5128[3];
    field_5128[0] = ((field_5128[0] + 1) / 2) * field_5126;
    field_5128[1] = ((field_5128[1] + 1) / 2) * field_5127;
    const var3 = field_5128[0];
    const var4 = field_5128[1];
    (
        method_4513 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_4513
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 854 obf: bootstrap.sg._nyp
(GUIManager.method_1252 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_5119.method_1268(field_5128);
    if (field_5128[0] !== -1) {
        if (arg0 > field_5128[2] && arg2 > field_5128[2]) {
            return;
        }
        if (arg0 < field_5128[0] && arg2 < field_5128[0]) {
            return;
        }
        if (arg1 > field_5128[3] && arg3 > field_5128[3]) {
            return;
        }
        if (arg1 < field_5128[1] && arg3 < field_5128[1]) {
            return;
        }
    }
    if (field_5156 >= field_5140 || field_5165 !== field_5164 || field_5166 !== arg4 || arg6 !== field_5168) {
        (method_4514 as ((arg0: number) => void) & typeof method_4514)(field_5156 >= field_5140 ? field_5121 : field_5123);
        field_5165 = field_5164;
        field_5166 = arg4;
        field_5168 = arg6;
    }
    let var1 = (field_5156 * 2 * field_5142) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_5119.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_5147![var1 * 2] = arg0;
    field_5147![var1 * 2 + 1] = arg1;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5147![var1 * 2] = arg2;
    field_5147![var1 * 2 + 1] = arg3;
    var1++;
    field_5148![var1 * 4] = var2;
    field_5148![var1 * 4 + 1] = var3;
    field_5148![var1 * 4 + 2] = var4;
    field_5148![var1 * 4 + 3] = var5;
    var1++;
    field_5156++;
};
// 854 obf: bootstrap.sg.ah
method_4513 = GUIManager.method_1252;
// 854 obf: bootstrap.sg.e
const field_5170 = new EffectList([EffectType.field_322]);
// 854 obf: bootstrap.sg.S
const field_5171 = new EffectList([EffectType.field_322, EffectType.field_309]);
// 854 obf: bootstrap.sg.E
const field_5172 = new EffectList([EffectType.field_322, EffectType.field_309, EffectType.field_253]);

// 854 obf: bootstrap.sg._bry
GUIManager.method_755 = (arg0?: number) => {
    if (field_5165 === field_5162) {
        if (field_5155 === 0) {
            return;
        }
    } else if (field_5156 === 0) {
        return;
    }

    if (field_5124 === GUIManager.field_1346) {
        method_4515();
    }
    field_5119.setBlendState(!field_5168);
    let var1: GLProgram;
    let var2: number;
    if (field_5165 === field_5164) {
        const var3: EffectList = field_5170;
        var1 = ShaderManager.method_259(ShaderType.field_387.id, var3);
        field_5119.gl.lineWidth(field_5166);
        var2 = field_5142;
    } else {
        let var4: EffectList = field_5170;
        if (field_5169 && field_5167 !== null) {
            var4 = field_5172;
        } else if (field_5167 !== null) {
            var4 = field_5171;
        }

        var1 = ShaderManager.method_259(ShaderType.field_249.id, var4);
        var2 = field_5141;
    }
    ShaderManager.method_288(var1, true);
    field_5119.gl.bindBuffer(field_5119.gl.ARRAY_BUFFER, field_5145);
    field_5119.gl.bufferData(field_5119.gl.ARRAY_BUFFER, field_5146, field_5119.gl.DYNAMIC_DRAW);
    if (field_5165 !== field_5164 && field_5167 !== null) {
        const var5 = field_5119.bindTexture(TextureUnits.field_249, field_5167!.method_130(), field_5119.gl.TEXTURE_2D);
        field_5119.gl.uniform1i(var1.method_274(ShaderElement.field_118.id)!, var5);
    }
    field_5119.gl.uniformMatrix4fv(var1.method_274(ShaderElement.field_101.id)!, false, field_5125);
    field_5119.gl.vertexAttribPointer(var1.method_276(ShaderElement.field_220.id), 2, field_5119.gl.SHORT, false, var2, 0);
    field_5119.gl.vertexAttribPointer(var1.method_276(ShaderElement.field_222.id), 4, field_5119.gl.UNSIGNED_BYTE, false, var2, 4);
    if (field_5165 !== field_5164 && field_5167 !== null) {
        field_5119.gl.vertexAttribPointer(var1.method_276(ShaderElement.field_227.id), 2, field_5119.gl.SHORT, false, var2, 8);
    }
    if (!field_5120) {
        if (field_5165 === field_5163) {
            field_5119.gl.bindBuffer(field_5119.gl.ELEMENT_ARRAY_BUFFER, field_5149);
            field_5119.gl.drawElements(field_5119.gl.TRIANGLES, field_5156 * 6, field_5119.gl.UNSIGNED_SHORT, 0);
        } else if (field_5165 === field_5162) {
            field_5119.gl.bindBuffer(field_5119.gl.ELEMENT_ARRAY_BUFFER, field_5151);
            field_5119.gl.bufferData(field_5119.gl.ELEMENT_ARRAY_BUFFER, field_5152, field_5119.gl.DYNAMIC_DRAW);
            field_5119.gl.drawElements(field_5119.gl.TRIANGLES, field_5155, field_5119.gl.UNSIGNED_SHORT, 0);
        } else if (field_5165 === field_5164) {
            field_5119.gl.bindBuffer(field_5119.gl.ELEMENT_ARRAY_BUFFER, field_5150);
            field_5119.gl.drawElements(field_5119.gl.LINES, field_5156 * 2, field_5119.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_5119.method_1269();
    field_5119.method_326();
    field_5154 = 0;
    field_5155 = 0;
    field_5156 = 0;
};
// 854 obf: bootstrap.sg.v
method_4514 = GUIManager.method_755;

// 854 obf: bootstrap.sg._kqp
GUIManager.method_1260 = (arg0: number, arg1: number, arg2: number): void => {
    field_5124 = arg0;
    if (field_5124 === GUIManager.field_1347) {
        field_5126 = arg1;
        field_5127 = arg2;
    } else {
        field_5126 = field_5119.getCanvasWidth();
        field_5127 = field_5119.getCanvasHeight();
    }
    mat4.ortho(0, field_5126, 0, field_5127, 0.1, 5e3, field_5125);
};

// 854 obf: bootstrap.sg.m
method_4515 = (): void => {
    if (field_5126 !== field_5119.getCanvasWidth() || field_5127 !== field_5119.getCanvasHeight()) {
        field_5126 = field_5119.getCanvasWidth();
        field_5127 = field_5119.getCanvasHeight();
        mat4.ortho(0, field_5126, 0, field_5127, 0.1, 5e3, field_5125);
    }
};
