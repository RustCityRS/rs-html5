import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_104 } from '../../../unidentified/class_104';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';

// 780 obf: bootstrap.nv.au
let method_4303: () => void;
// 780 obf: bootstrap.nv.m
let method_4304: (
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
// 780 obf: bootstrap.nv.H
let method_4305: (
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
// 780 obf: bootstrap.nv.ar
let method_4306: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 780 obf: bootstrap.nv.ak
let method_4307: (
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
// 780 obf: bootstrap.nv.at
let method_4308: () => void;
// 780 obf: bootstrap.nv.C
let method_4309: () => void;
// 780 obf: bootstrap.nv.k
let method_4310: () => void;

// Candidate method: _bi = init

// 780 obf: bootstrap.nv.U
const field_4853 = false;
// 780 obf: bootstrap.nv.aw
// 780 obf: bootstrap.nv
export const GUIManager = new class_104() as class_104 & {
    field_1216: number;
    field_1217: number;
    field_1218: number;
};
// 780 obf: bootstrap.nv.M
let field_4855: {
    // 780 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 780 obf: bootstrap._hiw
    method_1229: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 780 obf: bootstrap._ltk
    method_1230: (arg0: Float32Array) => void;

    // 780 obf: bootstrap._lsv
    getCanvasHeight: () => number;

    // 780 obf: bootstrap._ltc
    setBlendState: (arg0: boolean) => void;

    // 780 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 780 obf: bootstrap._lvc
    method_1231: () => void;

    // 780 obf: bootstrap._lun
    method_571: () => void;

    // 780 obf: bootstrap._lst
    getCanvasWidth: () => number;
};
// 780 obf: bootstrap.nv.f
let field_4856 = false;

// 780 obf: bootstrap.nv._lhj
GUIManager.method_1216 = (): void => {
    field_4856 = !field_4856;
};
// 780 obf: bootstrap.nv.x
const field_4857 = 0;
// 780 obf: bootstrap.nv.ax
const field_4858 = 1;
// 780 obf: bootstrap.nv.T
const field_4859 = 2;
// 780 obf: bootstrap.nv._vug
GUIManager.field_1216 = 1;
// 780 obf: bootstrap.nv._vui
GUIManager.field_1217 = 2;
// 780 obf: bootstrap.nv.y
let field_4860 = GUIManager.field_1216;
// 780 obf: bootstrap.nv.ah
const field_4861 = mat4.create();
// 780 obf: bootstrap.nv.t
let field_4862 = -1;
let field_4863 = -1;
// 780 obf: bootstrap.nv.af
const field_4864 = new Float32Array(4);
// 780 obf: bootstrap.nv.al
const field_4865 = mat4.method_22();
// 780 obf: bootstrap.nv.h
const field_4866: Record<number, number[]> = {};
// 780 obf: bootstrap.nv.ad
const field_4867 = vec2.create();
// 780 obf: bootstrap.nv.Z
const field_4868 = vec2.create();
// 780 obf: bootstrap.nv.aa
const field_4869 = vec2.create();
// 780 obf: bootstrap.nv.o
const field_4870 = vec2.create();
// 780 obf: bootstrap.nv.E
const field_4871 = vec2.create();
// 780 obf: bootstrap.nv.a
const field_4872 = mat2.create();
// 780 obf: bootstrap.nv.ai
let field_4873:
    | {
          // 780 obf: bootstrap._sjm
          method_933: (arg0: boolean) => unknown;

          // 780 obf: bootstrap._sjk
          method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };

          // 780 obf: bootstrap._sjl
          method_243: () => unknown;
      }
    | undefined = undefined;
// 780 obf: bootstrap.nv.ae
let field_4874:
    | {
          // 780 obf: bootstrap._gco
          field_461: unknown;
          // 780 obf: bootstrap._gcp
          field_462: unknown;
          // 780 obf: bootstrap._gcq
          field_463: unknown;
          // 780 obf: bootstrap._gcr
          field_464: unknown;
      }
    | undefined = undefined;
// 780 obf: bootstrap.nv.Y
let field_4875: unknown = undefined;
// 780 obf: bootstrap.nv.L
const field_4876 = 512;
// 780 obf: bootstrap.nv.F
const field_4877 = 12;
// 780 obf: bootstrap.nv.aj
const field_4878 = 8;
// 780 obf: bootstrap.nv.ac
const field_4879 = field_4876 * 4 * field_4877;
// 780 obf: bootstrap.nv.X
const field_4880 = field_4876 * 6;
// 780 obf: bootstrap.nv.an
let field_4881 = -1;
// 780 obf: bootstrap.nv.ap
let field_4882: ArrayBuffer | null = null;
// 780 obf: bootstrap.nv.K
let field_4883: Uint16Array | null = null;
// 780 obf: bootstrap.nv.O
let field_4884: Uint8Array | null = null;
// 780 obf: bootstrap.nv.R
let field_4885 = -1;
// 780 obf: bootstrap.nv.B
let field_4886 = -1;
// 780 obf: bootstrap.nv.A
let field_4887 = -1;
// 780 obf: bootstrap.nv.av
let field_4888: ArrayBuffer | null = null;
// 780 obf: bootstrap.nv.J
let field_4889: Uint16Array | null = null;
// 780 obf: bootstrap.nv.j
let field_4890 = 0;
// 780 obf: bootstrap.nv.g
let field_4891 = 0;
// 780 obf: bootstrap.nv.d
let field_4892 = 0;
// 780 obf: bootstrap.nv.r
const field_4893 = field_4877 * 4;
// 780 obf: bootstrap.nv.b
const field_4894 = 6;
// 780 obf: bootstrap.nv.c
const field_4895 = field_4878 * 2;
// 780 obf: bootstrap.nv.n
const field_4896 = 2;
// 780 obf: bootstrap.nv.u
const field_4897 = Math.pow(2, 15) - 1;
// 780 obf: bootstrap.nv._vuk
GUIManager.field_1218 = field_4897;
// 780 obf: bootstrap.nv.z
const field_4898 = 0;
// 780 obf: bootstrap.nv.ao
const field_4899 = 1;
// 780 obf: bootstrap.nv.p
const field_4900 = 2;
// 780 obf: bootstrap.nv.v
let field_4901 = field_4899;
// 780 obf: bootstrap.nv.am
let field_4902 = 1;
// 780 obf: bootstrap.nv.ag
let field_4903: Texture2D | null | undefined = null;
// 780 obf: bootstrap.nv.I
let field_4904 = false;
// 780 obf: bootstrap.nv.G
let field_4905 = false;

// 780 obf: bootstrap.nv._bi
(GUIManager.method_7 as
    | (() => void)
    | ((arg0: {
          // 780 obf: bootstrap._bk
          field_266: {
              gl: WebGLRenderingContext;
              method_1229: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              method_1230: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              method_1231: () => void;
              method_571: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_4855 = arg0.field_266;
    if (field_4855.gl !== undefined) {
        field_4881 = field_4855.gl.createBuffer() as number;
        field_4882 = new ArrayBuffer(field_4879);
        field_4883 = new Uint16Array(field_4882);
        field_4884 = new Uint8Array(field_4882);
        field_4887 = field_4855.gl.createBuffer() as number;
        field_4888 = new ArrayBuffer(field_4880 * 2);
        field_4889 = new Uint16Array(field_4888);
        const var1 = new ArrayBuffer(field_4876 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_4885 = field_4855.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_4876; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_4855.gl.bindBuffer(field_4855.gl.ELEMENT_ARRAY_BUFFER, field_4885);
        field_4855.gl.bufferData(field_4855.gl.ELEMENT_ARRAY_BUFFER, var1, field_4855.gl.STATIC_DRAW);
        field_4886 = field_4855.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_4876; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_4855.gl.bindBuffer(field_4855.gl.ELEMENT_ARRAY_BUFFER, field_4886);
        field_4855.gl.bufferData(field_4855.gl.ELEMENT_ARRAY_BUFFER, var1, field_4855.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_4873 = RGBAImage.method_925(var6, 4, 4, 1) as
        | {
              // 780 obf: bootstrap._sjm
              method_933: (arg0: boolean) => unknown;

              // 780 obf: bootstrap._sjk
              method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };

              // 780 obf: bootstrap._sjl
              method_243: () => unknown;
          }
        | undefined;
    method_4303();
};
// 780 obf: bootstrap.nv.N
const method_4311 = GUIManager.method_7;

// 780 obf: bootstrap.nv.q
const method_4312 = (arg0: number, arg1: number): boolean => {
    if (field_4890 + arg0 >= field_4879 || field_4891 + arg1 >= field_4880) {
        return false;
    }
    return true;
};

// 780 obf: bootstrap.nv.i
const method_4313 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_4904) {
        if ((arg0 & 255) === 255) {
            arg1 = field_4904;
        }
    }
    return arg1;
};

// 780 obf: bootstrap.nv.au
method_4303 = (): void => {
    if (field_4873!.method_933(true)) {
        const var1 = field_4873!.method_240();
        field_4874 = var1.method_241(field_4873!.method_243()) as
            | {
                  // 780 obf: bootstrap._gco
                  field_461: unknown;
                  // 780 obf: bootstrap._gcp
                  field_462: unknown;
                  // 780 obf: bootstrap._gcq
                  field_463: unknown;
                  // 780 obf: bootstrap._gcr
                  field_464: unknown;
              }
            | undefined;
        field_4875 = var1.method_242();
    }
};

// 780 obf: bootstrap.nv.ab
const method_4314 = (arg0: number): void => {
    const var1 = (field_4866[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 780 obf: bootstrap.nv._lhl
GUIManager.method_1217 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_4855.method_1229(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_4313(arg4, arg5);
    method_4303();
    (
        method_4304 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_4875,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_4304
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_4874!.field_461,
        field_4874!.field_462,
        field_4874!.field_463,
        field_4874!.field_464,
        field_4875,
        arg5,
        false
    );
};
// 780 obf: bootstrap.nv.W
const method_4315 = GUIManager.method_1217;

// 780 obf: bootstrap.nv._nfb
(GUIManager.method_1218 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_4313(arg2, arg3);
    (
        method_4306 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_4875,
            arg6: boolean
        ) => void) &
            typeof method_4306
    )(arg0, arg1, arg2, field_4874!.field_461, field_4874!.field_462, field_4875, arg3);
};

// 780 obf: bootstrap.nv._nfc
GUIManager.method_1219 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_4313(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_4866[arg3] === undefined) {
        method_4314(arg3);
    }
    (
        method_4307 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_4875,
            arg8: boolean
        ) => void) &
            typeof method_4307
    )(field_4866[arg3], arg0, arg1, arg2, arg4, field_4874!.field_461, field_4874!.field_462, field_4875, arg5);
};

// 780 obf: bootstrap.nv._nfd
(GUIManager.method_1220 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_4313(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_4874!.field_461;
        var2 = field_4874!.field_462;
        arg3 = field_4875;
    }
    method_4306(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 780 obf: bootstrap.nv._lhm
(GUIManager.method_226 as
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
        method_4304 as ((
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
            typeof method_4304
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 780 obf: bootstrap.nv.V
const method_4316 = GUIManager.method_226;

// 780 obf: bootstrap.nv._lhn
GUIManager.method_1221 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_4315(arg0, arg1, arg2, arg4, arg5, arg6);
    method_4315(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_4315(arg0, arg1, arg4, arg3, arg5, arg6);
    method_4315(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 780 obf: bootstrap.nv._lhp
GUIManager.method_1222 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4315(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 780 obf: bootstrap.nv._lhq
GUIManager.method_227 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_4315(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 780 obf: bootstrap.nv._lhs
(GUIManager.method_228 as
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
        method_4304 as ((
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
            typeof method_4304
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 780 obf: bootstrap.nv.S
const method_4317 = GUIManager.method_228;

// 780 obf: bootstrap.nv._lhu
GUIManager.method_1224 = (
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
    method_4304(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 780 obf: bootstrap.nv._nff
GUIManager.method_1225 = (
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
            method_4304 as ((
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
                typeof method_4304
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_4867[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_4867[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_4867[0] = arg12;
        field_4867[1] = arg13;
    }
    field_4868[0] = (arg0 as number) - field_4867[0];
    field_4868[1] = (arg1 as number) - field_4867[1];
    field_4869[0] = (arg2 as number) - field_4867[0];
    field_4869[1] = (arg1 as number) - field_4867[1];
    field_4871[0] = (arg2 as number) - field_4867[0];
    field_4871[1] = (arg3 as number) - field_4867[1];
    field_4870[0] = (arg0 as number) - field_4867[0];
    field_4870[1] = (arg3 as number) - field_4867[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_4872[0] = var2;
    field_4872[1] = -var1;
    field_4872[2] = var1;
    field_4872[3] = var2;
    mat2.method_1215(field_4872, field_4868);
    vec2.add(field_4868, field_4867);
    mat2.method_1215(field_4872, field_4869);
    vec2.add(field_4869, field_4867);
    mat2.method_1215(field_4872, field_4871);
    vec2.add(field_4871, field_4867);
    mat2.method_1215(field_4872, field_4870);
    vec2.add(field_4870, field_4867);
    method_4305(
        field_4868[0],
        field_4868[1],
        field_4869[0],
        field_4869[1],
        field_4871[0],
        field_4871[1],
        field_4870[0],
        field_4870[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 780 obf: bootstrap.nv.aq
const method_4318 = GUIManager.method_1225;

// 780 obf: bootstrap.nv._lhv
GUIManager.method_766 = (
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
            method_4304(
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

// 780 obf: bootstrap.nv._nfh
(GUIManager.method_767 as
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
        field_4867[0] = arg0 + var1 / 2;
        field_4867[1] = arg1 + var2 / 2;
    } else {
        field_4867[0] = arg12;
        field_4867[1] = arg13;
    }
    field_4868[0] = arg0 - field_4867[0];
    field_4868[1] = arg1 - field_4867[1];
    field_4869[0] = arg0 + var1 - field_4867[0];
    field_4869[1] = arg1 - field_4867[1];
    field_4871[0] = arg0 + var1 - field_4867[0];
    field_4871[1] = arg1 + var2 - field_4867[1];
    field_4870[0] = arg0 - field_4867[0];
    field_4870[1] = arg1 + var2 - field_4867[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_4872[0] = var4;
    field_4872[1] = -var3;
    field_4872[2] = var3;
    field_4872[3] = var4;
    mat2.method_1215(field_4872, field_4867);
    mat2.method_1215(field_4872, field_4868);
    vec2.add(field_4868, field_4867);
    mat2.method_1215(field_4872, field_4869);
    vec2.add(field_4869, field_4867);
    mat2.method_1215(field_4872, field_4871);
    vec2.add(field_4871, field_4867);
    mat2.method_1215(field_4872, field_4870);
    vec2.add(field_4870, field_4867);
    field_4867[0] = Math.min(field_4868[0], field_4869[0], field_4870[0], field_4871[0]) - arg0;
    field_4867[1] = Math.min(field_4868[1], field_4869[1], field_4870[1], field_4871[1]) - arg1;
    vec2.method_23(field_4868, field_4867);
    vec2.method_23(field_4869, field_4867);
    vec2.method_23(field_4871, field_4867);
    vec2.method_23(field_4870, field_4867);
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
            method_4305(
                field_4868[0] + var11 * var1,
                field_4868[1] + var12 * var2,
                field_4869[0] + var11 * var1,
                field_4869[1] + var12 * var2,
                field_4871[0] + var11 * var1,
                field_4871[1] + var12 * var2,
                field_4870[0] + var11 * var1,
                field_4870[1] + var12 * var2,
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

// 780 obf: bootstrap.nv._nfi
(GUIManager.method_1226 as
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
    field_4864[0] = arg0[0] as number;
    field_4864[1] = arg0[1] as number;
    field_4864[2] = arg0[2] as number;
    field_4864[3] = 1;
    mat4.method_24(arg3, arg4, field_4865);
    mat4.method_35(field_4865, field_4864);
    field_4864[0] /= field_4864[3];
    field_4864[1] /= field_4864[3];
    field_4864[2] /= field_4864[3];
    field_4864[0] = ((field_4864[0] + 1) / 2) * field_4862;
    field_4864[1] = ((field_4864[1] + 1) / 2) * field_4863;
    const var1 = field_4864[0] - arg1 / 2;
    const var2 = field_4864[1] - arg2 / 2;
    const var3 = field_4864[0] + arg1 / 2;
    const var4 = field_4864[1] + arg2 / 2;
    method_4304(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 780 obf: bootstrap.nv.m
method_4304 = (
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
    if (!field_4855.method_1229(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_4892 >= field_4876 || field_4901 !== field_4899 || arg9 !== field_4903 || arg10 !== field_4904 || arg11 !== field_4905) {
        (method_4309 as ((arg0: number) => void) & typeof method_4309)(field_4892 >= field_4876 ? field_4857 : field_4859);
        field_4901 = field_4899;
        field_4903 = arg9;
        field_4904 = arg10;
        field_4905 = arg11;
    }
    let var1 = (field_4892 * 4 * field_4877) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_4855.method_1230(field_4864);
    if (field_4864[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_4864[0]) {
            (arg5 as number) += ((field_4864[0] - arg0) / var6) * var8;
            arg0 = field_4864[0];
        }
        if (arg1 < field_4864[1]) {
            (arg8 as number) -= ((field_4864[1] - arg1) / var7) * var9;
            arg1 = field_4864[1];
        }
        if (arg2 > field_4864[2]) {
            (arg7 as number) -= ((arg2 - field_4864[2]) / var6) * var8;
            arg2 = field_4864[2];
        }
        if (arg3 > field_4864[3]) {
            (arg6 as number) += ((arg3 - field_4864[3]) / var7) * var9;
            arg3 = field_4864[3];
        }
    }
    const var10 = field_4855.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_4897),
        ((arg7 as number) *= field_4897),
        ((arg6 as number) *= field_4897),
        ((arg8 as number) *= field_4897));
    field_4883![var1 * 2] = arg0;
    field_4883![var1 * 2 + 1] = arg3;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg5 as number;
    field_4883![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_4883![var1 * 2] = arg2;
    field_4883![var1 * 2 + 1] = arg3;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg7 as number;
    field_4883![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_4883![var1 * 2] = arg2;
    field_4883![var1 * 2 + 1] = arg1;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg7 as number;
    field_4883![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_4883![var1 * 2] = arg0;
    field_4883![var1 * 2 + 1] = arg1;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg5 as number;
    field_4883![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_4892++;
};

// 780 obf: bootstrap.nv.H
method_4305 = (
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
    field_4855.method_1230(field_4864);
    if (field_4864[0] !== -1) {
        if (arg0 > field_4864[2] && arg2 > field_4864[2] && arg6 > field_4864[2] && arg4 > field_4864[2]) {
            return;
        }
        if (arg0 < field_4864[0] && arg2 < field_4864[0] && arg6 < field_4864[0] && arg4 < field_4864[0]) {
            return;
        }
        if (arg1 > field_4864[3] && arg3 > field_4864[3] && arg7 > field_4864[3] && arg5 > field_4864[3]) {
            return;
        }
        if (arg1 < field_4864[1] && arg3 < field_4864[1] && arg7 < field_4864[1] && arg5 < field_4864[1]) {
            return;
        }
    }
    if (field_4892 >= field_4876 || field_4901 !== field_4899 || arg13 !== field_4903 || arg14 !== field_4904) {
        (method_4309 as ((arg0: number) => void) & typeof method_4309)(field_4892 >= field_4876 ? field_4857 : field_4859);
        field_4901 = field_4899;
        field_4903 = arg13;
        field_4904 = arg14;
    }
    let var1 = (field_4892 * 4 * field_4877) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_4897),
        ((arg11 as number) *= field_4897),
        ((arg10 as number) *= field_4897),
        ((arg12 as number) *= field_4897));
    const var6 = field_4855.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_4883![var1 * 2] = arg4;
    field_4883![var1 * 2 + 1] = arg5;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg11 as number;
    field_4883![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_4883![var1 * 2] = arg2;
    field_4883![var1 * 2 + 1] = arg3;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg11 as number;
    field_4883![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_4883![var1 * 2] = arg0;
    field_4883![var1 * 2 + 1] = arg1;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg9 as number;
    field_4883![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_4883![var1 * 2] = arg6;
    field_4883![var1 * 2 + 1] = arg7;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg9 as number;
    field_4883![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_4892++;
};

// 780 obf: bootstrap.nv.ar
method_4306 = (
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
    const var3 = var2 * field_4877;
    const var4 = method_4312(var3, arg1.length);
    if (!var4 || field_4901 !== field_4898 || arg5 !== field_4903 || arg6 !== field_4904) {
        (method_4309 as ((arg0: number) => void) & typeof method_4309)(var4 ? field_4859 : field_4857);
        field_4901 = field_4898;
        field_4903 = arg5;
        field_4904 = arg6;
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
    const var9 = field_4890 / field_4877;
    let var10 = field_4890 / 4;
    const var11 = field_4855.getCanvasHeight();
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
        (arg3 as number) *= field_4897;
        (arg4 as number) *= field_4897;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_4883![var10 * 2] = arg0[var17 + var12] as number;
        field_4883![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_4884![var10 * 4] = var5!;
            field_4884![var10 * 4 + 1] = var6!;
            field_4884![var10 * 4 + 2] = var7!;
            field_4884![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_4884![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_4884![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_4884![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_4884![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_4883![var10 * 2] = arg3 as number;
            field_4883![var10 * 2 + 1] = arg4 as number;
        } else {
            field_4883![var10 * 2] = (arg0[var17 + var15] as number) * field_4897;
            field_4883![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_4897;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_4889![field_4891++] = var9 + arg1[var19];
    }
    field_4890 += var3;
};

// 780 obf: bootstrap.nv.ak
method_4307 = (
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
    field_4855.method_1230(field_4864);
    if (field_4864[0] !== -1) {
        if (arg1 - arg3 > field_4864[2] || arg1 + arg3 < field_4864[0] || arg2 - arg3 > field_4864[3] || arg2 + arg3 < field_4864[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_4877;
    const var4 = (var2 - 1) * 3;
    const var5 = method_4312(var3, var4);
    if (!var5 || field_4901 !== field_4898 || arg7 !== field_4903 || arg8 !== field_4904) {
        (method_4309 as ((arg0: number) => void) & typeof method_4309)(var5 ? field_4859 : field_4857);
        field_4901 = field_4898;
        field_4903 = arg7;
        field_4904 = arg8;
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
    const var10 = field_4890 / field_4877;
    let var11 = field_4890 / 4;
    const var12 = field_4855.getCanvasHeight();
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
        arg5 *= field_4897;
        arg6 *= field_4897;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_4883![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_4883![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_4884![var11 * 4] = var6!;
            field_4884![var11 * 4 + 1] = var7!;
            field_4884![var11 * 4 + 2] = var8!;
            field_4884![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_4884![var11 * 4] = (var19 >> 24) & 255;
            field_4884![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_4884![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_4884![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_4883![var11 * 2] = arg5;
            field_4883![var11 * 2 + 1] = arg6;
        } else {
            field_4883![var11 * 2] = arg0[var18 + var16] * field_4897;
            field_4883![var11 * 2 + 1] = arg0[var18 + var17] * field_4897;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_4889![field_4891++] = var10;
            field_4889![field_4891++] = var10 + var20;
            field_4889![field_4891++] = var10 + 1;
        } else {
            field_4889![field_4891++] = var10;
            field_4889![field_4891++] = var10 + var20;
            field_4889![field_4891++] = var10 + var20 + 1;
        }
    }
    field_4890 += var3;
};

// 780 obf: bootstrap.nv._nfk
(GUIManager.method_1227 as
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
    mat4.method_24(arg3, arg4, field_4865);
    field_4864[0] = arg0[0] as number;
    field_4864[1] = arg0[1] as number;
    field_4864[2] = arg0[2] as number;
    field_4864[3] = 1;
    mat4.method_35(field_4865, field_4864);
    field_4864[0] /= field_4864[3];
    field_4864[1] /= field_4864[3];
    field_4864[2] /= field_4864[3];
    field_4864[0] = ((field_4864[0] + 1) / 2) * field_4862;
    field_4864[1] = ((field_4864[1] + 1) / 2) * field_4863;
    const var1 = field_4864[0];
    const var2 = field_4864[1];
    field_4864[0] = arg1[0] as number;
    field_4864[1] = arg1[1] as number;
    field_4864[2] = arg1[2] as number;
    field_4864[3] = 1;
    mat4.method_35(field_4865, field_4864);
    field_4864[0] /= field_4864[3];
    field_4864[1] /= field_4864[3];
    field_4864[2] /= field_4864[3];
    field_4864[0] = ((field_4864[0] + 1) / 2) * field_4862;
    field_4864[1] = ((field_4864[1] + 1) / 2) * field_4863;
    const var3 = field_4864[0];
    const var4 = field_4864[1];
    (
        method_4308 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_4308
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 780 obf: bootstrap.nv._nfe
(GUIManager.method_1223 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_4855.method_1230(field_4864);
    if (field_4864[0] !== -1) {
        if (arg0 > field_4864[2] && arg2 > field_4864[2]) {
            return;
        }
        if (arg0 < field_4864[0] && arg2 < field_4864[0]) {
            return;
        }
        if (arg1 > field_4864[3] && arg3 > field_4864[3]) {
            return;
        }
        if (arg1 < field_4864[1] && arg3 < field_4864[1]) {
            return;
        }
    }
    if (field_4892 >= field_4876 || field_4901 !== field_4900 || field_4902 !== arg4 || arg6 !== field_4904) {
        (method_4309 as ((arg0: number) => void) & typeof method_4309)(field_4892 >= field_4876 ? field_4857 : field_4859);
        field_4901 = field_4900;
        field_4902 = arg4;
        field_4904 = arg6;
    }
    let var1 = (field_4892 * 2 * field_4878) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_4855.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_4883![var1 * 2] = arg0;
    field_4883![var1 * 2 + 1] = arg1;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4883![var1 * 2] = arg2;
    field_4883![var1 * 2 + 1] = arg3;
    var1++;
    field_4884![var1 * 4] = var2;
    field_4884![var1 * 4 + 1] = var3;
    field_4884![var1 * 4 + 2] = var4;
    field_4884![var1 * 4 + 3] = var5;
    var1++;
    field_4892++;
};
// 780 obf: bootstrap.nv.at
method_4308 = GUIManager.method_1223;
// 780 obf: bootstrap.nv.e
const field_4906 = new EffectList([EffectType.field_304]);
// 780 obf: bootstrap.nv.Q
const field_4907 = new EffectList([EffectType.field_304, EffectType.field_288]);
// 780 obf: bootstrap.nv.D
const field_4908 = new EffectList([EffectType.field_304, EffectType.field_288, EffectType.field_290]);

// 780 obf: bootstrap.nv._brk
GUIManager.method_768 = (arg0?: number) => {
    if (field_4901 === field_4898) {
        if (field_4891 === 0) {
            return;
        }
    } else if (field_4892 === 0) {
        return;
    }

    if (field_4860 === GUIManager.field_1216) {
        method_4310();
    }
    field_4855.setBlendState(!field_4904);
    let var1: GLProgram;
    let var2: number;
    if (field_4901 === field_4900) {
        const var3: EffectList = field_4906;
        var1 = ShaderManager.method_555(ShaderType.field_781.id, var3);
        field_4855.gl.lineWidth(field_4902);
        var2 = field_4878;
    } else {
        let var4: EffectList = field_4906;
        if (field_4905 && field_4903 !== null) {
            var4 = field_4908;
        } else if (field_4903 !== null) {
            var4 = field_4907;
        }

        var1 = ShaderManager.method_555(ShaderType.field_773.id, var4);
        var2 = field_4877;
    }
    ShaderManager.method_564(var1, true);
    field_4855.gl.bindBuffer(field_4855.gl.ARRAY_BUFFER, field_4881);
    field_4855.gl.bufferData(field_4855.gl.ARRAY_BUFFER, field_4882, field_4855.gl.DYNAMIC_DRAW);
    if (field_4901 !== field_4900 && field_4903 !== null) {
        const var5 = field_4855.bindTexture(TextureUnits.field_773, field_4903!.method_573(), field_4855.gl.TEXTURE_2D);
        field_4855.gl.uniform1i(var1.method_149(ShaderElement.field_80.id)!, var5);
    }
    field_4855.gl.uniformMatrix4fv(var1.method_149(ShaderElement.field_63.id)!, false, field_4861);
    field_4855.gl.vertexAttribPointer(var1.method_151(ShaderElement.field_182.id), 2, field_4855.gl.SHORT, false, var2, 0);
    field_4855.gl.vertexAttribPointer(var1.method_151(ShaderElement.field_184.id), 4, field_4855.gl.UNSIGNED_BYTE, false, var2, 4);
    if (field_4901 !== field_4900 && field_4903 !== null) {
        field_4855.gl.vertexAttribPointer(var1.method_151(ShaderElement.field_189.id), 2, field_4855.gl.SHORT, false, var2, 8);
    }
    if (!field_4856) {
        if (field_4901 === field_4899) {
            field_4855.gl.bindBuffer(field_4855.gl.ELEMENT_ARRAY_BUFFER, field_4885);
            field_4855.gl.drawElements(field_4855.gl.TRIANGLES, field_4892 * 6, field_4855.gl.UNSIGNED_SHORT, 0);
        } else if (field_4901 === field_4898) {
            field_4855.gl.bindBuffer(field_4855.gl.ELEMENT_ARRAY_BUFFER, field_4887);
            field_4855.gl.bufferData(field_4855.gl.ELEMENT_ARRAY_BUFFER, field_4888, field_4855.gl.DYNAMIC_DRAW);
            field_4855.gl.drawElements(field_4855.gl.TRIANGLES, field_4891, field_4855.gl.UNSIGNED_SHORT, 0);
        } else if (field_4901 === field_4900) {
            field_4855.gl.bindBuffer(field_4855.gl.ELEMENT_ARRAY_BUFFER, field_4886);
            field_4855.gl.drawElements(field_4855.gl.LINES, field_4892 * 2, field_4855.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_4855.method_1231();
    field_4855.method_571();
    field_4890 = 0;
    field_4891 = 0;
    field_4892 = 0;
};
// 780 obf: bootstrap.nv.C
method_4309 = GUIManager.method_768;

// 780 obf: bootstrap.nv._ker
GUIManager.method_1228 = (arg0: number, arg1: number, arg2: number): void => {
    field_4860 = arg0;
    if (field_4860 === GUIManager.field_1217) {
        field_4862 = arg1;
        field_4863 = arg2;
    } else {
        field_4862 = field_4855.getCanvasWidth();
        field_4863 = field_4855.getCanvasHeight();
    }
    mat4.ortho(0, field_4862, 0, field_4863, 0.1, 5e3, field_4861);
};

// 780 obf: bootstrap.nv.k
method_4310 = (): void => {
    if (field_4862 !== field_4855.getCanvasWidth() || field_4863 !== field_4855.getCanvasHeight()) {
        field_4862 = field_4855.getCanvasWidth();
        field_4863 = field_4855.getCanvasHeight();
        mat4.ortho(0, field_4862, 0, field_4863, 0.1, 5e3, field_4861);
    }
};
