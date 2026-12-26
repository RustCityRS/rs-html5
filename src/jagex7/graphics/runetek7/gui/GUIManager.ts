import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat2 } from '../../../glMatrix/mat2';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { RGBAImage } from '../../../image/RGBAImage';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { GUIBase } from './GUIBase';

// 858 obf: bootstrap.bep.av
let method_3302: () => void;
// 858 obf: bootstrap.bep.r
let method_3303: (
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
// 858 obf: bootstrap.bep.L
let method_3304: (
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
// 858 obf: bootstrap.bep.au
let method_3305: (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: Texture2D | undefined,
    arg6: boolean
) => void;
// 858 obf: bootstrap.bep.ap
let method_3306: (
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
// 858 obf: bootstrap.bep.ak
let method_3307: () => void;
// 858 obf: bootstrap.bep.y
let method_3308: () => void;
// 858 obf: bootstrap.bep.q
let method_3309: () => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.bep.Y
const field_3346 = false;
// 858 obf: bootstrap.bep.ax
// 858 obf: bootstrap.bep
export const GUIManager = new GUIBase() as GUIBase & {
    field_1015: number;
    field_1016: number;
    field_1017: number;
};
// 858 obf: bootstrap.bep.S
let field_3348: {
    // 858 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 858 obf: bootstrap._hoo
    isClipped: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;

    // 858 obf: bootstrap._mie
    getClipping: (arg0: Float32Array) => void;

    // 858 obf: bootstrap._mhm
    getCanvasHeight: () => number;

    // 858 obf: bootstrap._mht
    setBlendState: (arg0: boolean) => void;

    // 858 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;

    // 858 obf: bootstrap._mjx
    incrementTotalBatchesCount: () => void;

    // 858 obf: bootstrap._mji
    method_194: () => void;

    // 858 obf: bootstrap._mhk
    getCanvasWidth: () => number;
};
// 858 obf: bootstrap.bep.g
let field_3349 = false;

// 858 obf: bootstrap.bep._lut
GUIManager.method_978 = (): void => {
    field_3349 = !field_3349;
};
// 858 obf: bootstrap.bep.B
const field_3350 = 0;
// 858 obf: bootstrap.bep.ay
const field_3351 = 1;
// 858 obf: bootstrap.bep.X
const field_3352 = 2;
// 858 obf: bootstrap.bep._xoq
GUIManager.field_1015 = 1;
// 858 obf: bootstrap.bep._xos
GUIManager.field_1016 = 2;
// 858 obf: bootstrap.bep.C
let field_3353 = GUIManager.field_1015;
// 858 obf: bootstrap.bep.z
const field_3354 = mat4.create();
// 858 obf: bootstrap.bep.j
let field_3355 = -1;
let field_3356 = -1;
// 858 obf: bootstrap.bep.ah
const field_3357 = new Float32Array(4);
// 858 obf: bootstrap.bep.aq
const field_3358 = mat4.identity();
// 858 obf: bootstrap.bep.m
const field_3359: Record<number, number[]> = {};
// 858 obf: bootstrap.bep.af
const field_3360 = vec2.create();
// 858 obf: bootstrap.bep.ab
const field_3361 = vec2.create();
// 858 obf: bootstrap.bep.ac
const field_3362 = vec2.create();
// 858 obf: bootstrap.bep.t
const field_3363 = vec2.create();
// 858 obf: bootstrap.bep.H
const field_3364 = vec2.create();
// 858 obf: bootstrap.bep.a
const field_3365 = mat2.create();
// 858 obf: bootstrap.bep.an
let field_3366:
    | {
          // 858 obf: bootstrap._tqz
          method_410: (arg0: boolean) => unknown;

          // 858 obf: bootstrap._tqw
          method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };

          // 858 obf: bootstrap._tqx
          method_394: () => unknown;
      }
    | undefined = undefined;
// 858 obf: bootstrap.bep.ag
let field_3367:
    | {
          // 858 obf: bootstrap._ghh
          field_314: unknown;
          // 858 obf: bootstrap._ghi
          field_315: unknown;
          // 858 obf: bootstrap._ghj
          field_316: unknown;
          // 858 obf: bootstrap._ghl
          field_317: unknown;
      }
    | undefined = undefined;
// 858 obf: bootstrap.bep.aa
let field_3368: unknown = undefined;
// 858 obf: bootstrap.bep.R
const field_3369 = 512;
// 858 obf: bootstrap.bep.I
const field_3370 = 12;
// 858 obf: bootstrap.bep.ao
const field_3371 = 8;
// 858 obf: bootstrap.bep.ae
const field_3372 = field_3369 * 4 * field_3370;
// 858 obf: bootstrap.bep.Z
const field_3373 = field_3369 * 6;
// 858 obf: bootstrap.bep.al
let field_3374 = -1;
// 858 obf: bootstrap.bep.am
let field_3375: ArrayBuffer | null = null;
// 858 obf: bootstrap.bep.Q
let field_3376: Uint16Array | null = null;
// 858 obf: bootstrap.bep.U
let field_3377: Uint8Array | null = null;
// 858 obf: bootstrap.bep.W
let field_3378 = -1;
// 858 obf: bootstrap.bep.F
let field_3379 = -1;
// 858 obf: bootstrap.bep.E
let field_3380 = -1;
// 858 obf: bootstrap.bep.aw
let field_3381: ArrayBuffer | null = null;
// 858 obf: bootstrap.bep.P
let field_3382: Uint16Array | null = null;
// 858 obf: bootstrap.bep.o
let field_3383 = 0;
// 858 obf: bootstrap.bep.i
let field_3384 = 0;
// 858 obf: bootstrap.bep.d
let field_3385 = 0;
// 858 obf: bootstrap.bep.x
const field_3386 = field_3370 * 4;
// 858 obf: bootstrap.bep.b
const field_3387 = 6;
// 858 obf: bootstrap.bep.c
const field_3388 = field_3371 * 2;
// 858 obf: bootstrap.bep.s
const field_3389 = 2;
// 858 obf: bootstrap.bep.k
const field_3390 = Math.pow(2, 15) - 1;
// 858 obf: bootstrap.bep._xot
GUIManager.field_1017 = field_3390;
// 858 obf: bootstrap.bep.D
const field_3391 = 0;
// 858 obf: bootstrap.bep.at
const field_3392 = 1;
// 858 obf: bootstrap.bep.u
const field_3393 = 2;
// 858 obf: bootstrap.bep.A
let field_3394 = field_3392;
// 858 obf: bootstrap.bep.ar
let field_3395 = 1;
// 858 obf: bootstrap.bep.ai
let field_3396: Texture2D | null | undefined = null;
// 858 obf: bootstrap.bep.M
let field_3397 = false;
// 858 obf: bootstrap.bep.J
let field_3398 = false;

// 858 obf: bootstrap.bep._bf
(GUIManager.method_7 as
    | (() => void)
    | ((arg0: {
          // 858 obf: bootstrap._bg
          field_33: {
              gl: WebGLRenderingContext;
              isClipped: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown;
              getClipping: (arg0: Float32Array) => void;
              getCanvasHeight: () => number;
              setBlendState: (arg0: boolean) => void;
              bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
              incrementTotalBatchesCount: () => void;
              method_194: () => void;
              getCanvasWidth: () => number;
          };
      }) => void)) = (arg0): void => {
    field_3348 = arg0.field_33;
    if (field_3348.gl !== undefined) {
        field_3374 = field_3348.gl.createBuffer() as number;
        field_3375 = new ArrayBuffer(field_3372);
        field_3376 = new Uint16Array(field_3375);
        field_3377 = new Uint8Array(field_3375);
        field_3380 = field_3348.gl.createBuffer() as number;
        field_3381 = new ArrayBuffer(field_3373 * 2);
        field_3382 = new Uint16Array(field_3381);
        const var1 = new ArrayBuffer(field_3369 * 6 * 2);
        const var2 = new Uint16Array(var1);
        field_3378 = field_3348.gl.createBuffer() as number;
        let var3 = 0;
        for (let var4 = 0; var4 < field_3369; var4++) {
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 1;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4;
            var2[var3++] = var4 * 4 + 2;
            var2[var3++] = var4 * 4 + 3;
        }
        field_3348.gl.bindBuffer(field_3348.gl.ELEMENT_ARRAY_BUFFER, field_3378);
        field_3348.gl.bufferData(field_3348.gl.ELEMENT_ARRAY_BUFFER, var1, field_3348.gl.STATIC_DRAW);
        field_3379 = field_3348.gl.createBuffer() as number;
        var3 = 0;
        for (let var5 = 0; var5 < field_3369; var5++) {
            var2[var3++] = var5 * 2 + 1;
            var2[var3++] = var5 * 2;
        }
        field_3348.gl.bindBuffer(field_3348.gl.ELEMENT_ARRAY_BUFFER, field_3379);
        field_3348.gl.bufferData(field_3348.gl.ELEMENT_ARRAY_BUFFER, var1, field_3348.gl.STATIC_DRAW);
    }
    const var6 = new ArrayBuffer(64);
    const var7 = new Uint32Array(var6);
    for (let var8 = 0; var8 < 16; var8++) {
        var7[var8] = 0xffffffff;
    }
    field_3366 = RGBAImage.method_403(var6, 4, 4, 1) as
        | {
              // 858 obf: bootstrap._tqz
              method_410: (arg0: boolean) => unknown;

              // 858 obf: bootstrap._tqw
              method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };

              // 858 obf: bootstrap._tqx
              method_394: () => unknown;
          }
        | undefined;
    method_3302();
};
// 858 obf: bootstrap.bep.T
const method_3310 = GUIManager.method_7;

// 858 obf: bootstrap.bep.v
const method_3311 = (arg0: number, arg1: number): boolean => {
    if (field_3383 + arg0 >= field_3372 || field_3384 + arg1 >= field_3373) {
        return false;
    }
    return true;
};

// 858 obf: bootstrap.bep.n
const method_3312 = (arg0: number, arg1: boolean): boolean => {
    if (arg1 !== field_3397) {
        if ((arg0 & 255) === 255) {
            arg1 = field_3397;
        }
    }
    return arg1;
};

// 858 obf: bootstrap.bep.av
method_3302 = (): void => {
    if (field_3366!.method_410(true)) {
        const var1 = field_3366!.method_409();
        field_3367 = var1.method_321(field_3366!.method_394()) as
            | {
                  // 858 obf: bootstrap._ghh
                  field_314: unknown;
                  // 858 obf: bootstrap._ghi
                  field_315: unknown;
                  // 858 obf: bootstrap._ghj
                  field_316: unknown;
                  // 858 obf: bootstrap._ghl
                  field_317: unknown;
              }
            | undefined;
        field_3368 = var1.method_315();
    }
};

// 858 obf: bootstrap.bep.ad
const method_3313 = (arg0: number): void => {
    const var1 = (field_3359[arg0] = new Array<number>(0));
    var1.push(0);
    var1.push(0);
    const var2 = (Math.PI * 2) / arg0;
    let var3 = 0;
    for (let var4 = 0; var4 < arg0; var4++, var3 += var2) {
        var1.push(Math.cos(var3));
        var1.push(Math.sin(var3));
    }
};

// 858 obf: bootstrap.bep._luv
GUIManager.method_979 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => {
    if (!field_3348.isClipped(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    arg5 = method_3312(arg4, arg5);
    method_3302();
    (
        method_3303 as ((
            arg0: number,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: typeof field_3368,
            arg10: boolean,
            arg11: boolean
        ) => void) &
            typeof method_3303
    )(
        arg0,
        arg1,
        arg0 + arg2,
        arg1 + arg3,
        arg4,
        field_3367!.field_314,
        field_3367!.field_315,
        field_3367!.field_316,
        field_3367!.field_317,
        field_3368,
        arg5,
        false
    );
};
// 858 obf: bootstrap.bep.O
const method_3314 = GUIManager.method_979;

// 858 obf: bootstrap.bep._nyk
(GUIManager.method_980 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: boolean
): void => {
    arg3 = method_3312(arg2, arg3);
    (
        method_3305 as ((
            arg0_2: typeof arg0,
            arg1_2: typeof arg1,
            arg2: number,
            arg3: unknown,
            arg4: unknown,
            arg5: typeof field_3368,
            arg6: boolean
        ) => void) &
            typeof method_3305
    )(arg0, arg1, arg2, field_3367!.field_314, field_3367!.field_315, field_3368, arg3);
};

// 858 obf: bootstrap.bep._nym
GUIManager.method_981 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    arg5 = method_3312(arg4, arg5);
    arg3 = Math.floor(arg3);
    if (field_3359[arg3] === undefined) {
        method_3313(arg3);
    }
    (
        method_3306 as ((
            arg0: number[],
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: typeof field_3368,
            arg8: boolean
        ) => void) &
            typeof method_3306
    )(field_3359[arg3], arg0, arg1, arg2, arg4, field_3367!.field_314, field_3367!.field_315, field_3368, arg5);
};

// 858 obf: bootstrap.bep._nyo
(GUIManager.method_982 as (() => void) | ((arg0: unknown[], arg1: number[], arg2: number, arg3: unknown, arg4: boolean) => void)) = (
    arg0: unknown[],
    arg1: number[],
    arg2: number,
    arg3: unknown,
    arg4: boolean
): void => {
    arg4 = method_3312(arg2, arg4);
    let var1 = undefined;
    let var2 = undefined;
    if (arg3 === undefined) {
        var1 = field_3367!.field_314;
        var2 = field_3367!.field_315;
        arg3 = field_3368;
    }
    method_3305(arg0, arg1, arg2, var1, var2, arg3 as Texture2D | undefined, arg4);
};

// 858 obf: bootstrap.bep._luw
(GUIManager.method_880 as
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
        method_3303 as ((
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
            typeof method_3303
    )(arg0 as number, arg1, (arg0 as number) + arg2, (arg1 as number) + arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 858 obf: bootstrap.bep.N
const method_3315 = GUIManager.method_880;

// 858 obf: bootstrap.bep._lux
GUIManager.method_983 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean): void => {
    arg2--;
    arg3--;
    method_3314(arg0, arg1, arg2, arg4, arg5, arg6);
    method_3314(arg0, arg1 + arg3, arg2 + 1, arg4, arg5, arg6);
    method_3314(arg0, arg1, arg4, arg3, arg5, arg6);
    method_3314(arg0 + arg2, arg1, arg4, arg3, arg5, arg6);
};

// 858 obf: bootstrap.bep._luy
GUIManager.method_984 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_3314(arg0, arg1, arg3, arg2, arg4, arg5);
};

// 858 obf: bootstrap.bep._luz
GUIManager.method_881 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void => {
    method_3314(arg0, arg1, arg2, arg3, arg4, arg5);
};

// 858 obf: bootstrap.bep._lvb
(GUIManager.method_882 as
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
        method_3303 as ((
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
            typeof method_3303
    )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
};
// 858 obf: bootstrap.bep.K
const method_3316 = GUIManager.method_882;

// 858 obf: bootstrap.bep._lvc
GUIManager.method_986 = (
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
    method_3303(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, true);
};

// 858 obf: bootstrap.bep._nys
GUIManager.method_987 = (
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
            method_3303 as ((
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
                typeof method_3303
        )(arg0 as number, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, false);
        return;
    }
    if (arg12 === undefined) {
        field_3360[0] = ((arg0 as number) + (arg2 as number)) / 2;
        field_3360[1] = ((arg1 as number) + (arg3 as number)) / 2;
    } else {
        field_3360[0] = arg12;
        field_3360[1] = arg13;
    }
    field_3361[0] = (arg0 as number) - field_3360[0];
    field_3361[1] = (arg1 as number) - field_3360[1];
    field_3362[0] = (arg2 as number) - field_3360[0];
    field_3362[1] = (arg1 as number) - field_3360[1];
    field_3364[0] = (arg2 as number) - field_3360[0];
    field_3364[1] = (arg3 as number) - field_3360[1];
    field_3363[0] = (arg0 as number) - field_3360[0];
    field_3363[1] = (arg3 as number) - field_3360[1];
    const var1 = Math.sin(arg11);
    const var2 = Math.cos(arg11);
    field_3365[0] = var2;
    field_3365[1] = -var1;
    field_3365[2] = var1;
    field_3365[3] = var2;
    mat2.method_944(field_3365, field_3361);
    vec2.add(field_3361, field_3360);
    mat2.method_944(field_3365, field_3362);
    vec2.add(field_3362, field_3360);
    mat2.method_944(field_3365, field_3364);
    vec2.add(field_3364, field_3360);
    mat2.method_944(field_3365, field_3363);
    vec2.add(field_3363, field_3360);
    method_3304(
        field_3361[0],
        field_3361[1],
        field_3362[0],
        field_3362[1],
        field_3364[0],
        field_3364[1],
        field_3363[0],
        field_3363[1],
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10
    );
};
// 858 obf: bootstrap.bep.aj
const method_3317 = GUIManager.method_987;

// 858 obf: bootstrap.bep._lve
GUIManager.method_905 = (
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
            method_3303(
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

// 858 obf: bootstrap.bep._nyt
(GUIManager.method_906 as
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
        field_3360[0] = arg0 + var1 / 2;
        field_3360[1] = arg1 + var2 / 2;
    } else {
        field_3360[0] = arg12;
        field_3360[1] = arg13;
    }
    field_3361[0] = arg0 - field_3360[0];
    field_3361[1] = arg1 - field_3360[1];
    field_3362[0] = arg0 + var1 - field_3360[0];
    field_3362[1] = arg1 - field_3360[1];
    field_3364[0] = arg0 + var1 - field_3360[0];
    field_3364[1] = arg1 + var2 - field_3360[1];
    field_3363[0] = arg0 - field_3360[0];
    field_3363[1] = arg1 + var2 - field_3360[1];
    const var3 = Math.sin(arg11);
    const var4 = Math.cos(arg11);
    field_3365[0] = var4;
    field_3365[1] = -var3;
    field_3365[2] = var3;
    field_3365[3] = var4;
    mat2.method_944(field_3365, field_3360);
    mat2.method_944(field_3365, field_3361);
    vec2.add(field_3361, field_3360);
    mat2.method_944(field_3365, field_3362);
    vec2.add(field_3362, field_3360);
    mat2.method_944(field_3365, field_3364);
    vec2.add(field_3364, field_3360);
    mat2.method_944(field_3365, field_3363);
    vec2.add(field_3363, field_3360);
    field_3360[0] = Math.min(field_3361[0], field_3362[0], field_3363[0], field_3364[0]) - arg0;
    field_3360[1] = Math.min(field_3361[1], field_3362[1], field_3363[1], field_3364[1]) - arg1;
    vec2.subtract(field_3361, field_3360);
    vec2.subtract(field_3362, field_3360);
    vec2.subtract(field_3364, field_3360);
    vec2.subtract(field_3363, field_3360);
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
            method_3304(
                field_3361[0] + var11 * var1,
                field_3361[1] + var12 * var2,
                field_3362[0] + var11 * var1,
                field_3362[1] + var12 * var2,
                field_3364[0] + var11 * var1,
                field_3364[1] + var12 * var2,
                field_3363[0] + var11 * var1,
                field_3363[1] + var12 * var2,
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

// 858 obf: bootstrap.bep._nyu
(GUIManager.method_988 as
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
    field_3357[0] = arg0[0] as number;
    field_3357[1] = arg0[1] as number;
    field_3357[2] = arg0[2] as number;
    field_3357[3] = 1;
    mat4.multiply(arg3, arg4, field_3358);
    mat4.multiplyVec4(field_3358, field_3357);
    field_3357[0] /= field_3357[3];
    field_3357[1] /= field_3357[3];
    field_3357[2] /= field_3357[3];
    field_3357[0] = ((field_3357[0] + 1) / 2) * field_3355;
    field_3357[1] = ((field_3357[1] + 1) / 2) * field_3356;
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;
    if (arg12 === undefined || arg13 === undefined) {
        var1 = field_3357[0] - arg1 / 2;
        var2 = field_3357[1] - arg2 / 2;
        var3 = field_3357[0] + arg1 / 2;
        var4 = field_3357[1] + arg2 / 2;
    } else {
        var1 = field_3357[0] - arg12;
        var2 = field_3357[1] - arg13;
        var3 = field_3357[0] - arg12 + arg1;
        var4 = field_3357[1] - arg13 + arg2;
    }
    method_3303(var1, var2, var3, var4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, false);
};

// 858 obf: bootstrap.bep.r
method_3303 = (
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
    if (!field_3348.isClipped(arg0, arg1, arg2, arg3)) {
        return;
    }
    if (field_3385 >= field_3369 || field_3394 !== field_3392 || arg9 !== field_3396 || arg10 !== field_3397 || arg11 !== field_3398) {
        (method_3308 as ((arg0: number) => void) & typeof method_3308)(field_3385 >= field_3369 ? field_3350 : field_3352);
        field_3394 = field_3392;
        field_3396 = arg9;
        field_3397 = arg10;
        field_3398 = arg11;
    }
    let var1 = (field_3385 * 4 * field_3370) / 4;
    const var2 = (arg4 >> 24) & 255;
    const var3 = (arg4 >> 16) & 255;
    const var4 = (arg4 >> 8) & 255;
    const var5 = arg4 & 255;
    field_3348.getClipping(field_3357);
    if (field_3357[0] !== -1) {
        const var6 = arg2 - arg0;
        const var7 = arg3 - arg1;
        const var8 = (arg7 as number) - (arg5 as number);
        const var9 = (arg8 as number) - (arg6 as number);
        if (arg0 < field_3357[0]) {
            (arg5 as number) += ((field_3357[0] - arg0) / var6) * var8;
            arg0 = field_3357[0];
        }
        if (arg1 < field_3357[1]) {
            (arg8 as number) -= ((field_3357[1] - arg1) / var7) * var9;
            arg1 = field_3357[1];
        }
        if (arg2 > field_3357[2]) {
            (arg7 as number) -= ((arg2 - field_3357[2]) / var6) * var8;
            arg2 = field_3357[2];
        }
        if (arg3 > field_3357[3]) {
            (arg6 as number) += ((arg3 - field_3357[3]) / var7) * var9;
            arg3 = field_3357[3];
        }
    }
    const var10 = field_3348.getCanvasHeight();
    arg1 = var10 - arg1;
    arg3 = var10 - arg3;
    (((arg5 as number) *= field_3390),
        ((arg7 as number) *= field_3390),
        ((arg6 as number) *= field_3390),
        ((arg8 as number) *= field_3390));
    field_3376![var1 * 2] = arg0;
    field_3376![var1 * 2 + 1] = arg3;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg5 as number;
    field_3376![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_3376![var1 * 2] = arg2;
    field_3376![var1 * 2 + 1] = arg3;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg7 as number;
    field_3376![var1 * 2 + 1] = arg6 as number;
    var1++;
    field_3376![var1 * 2] = arg2;
    field_3376![var1 * 2 + 1] = arg1;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg7 as number;
    field_3376![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_3376![var1 * 2] = arg0;
    field_3376![var1 * 2 + 1] = arg1;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg5 as number;
    field_3376![var1 * 2 + 1] = arg8 as number;
    var1++;
    field_3385++;
};

// 858 obf: bootstrap.bep.L
method_3304 = (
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
    field_3348.getClipping(field_3357);
    if (field_3357[0] !== -1) {
        if (arg0 > field_3357[2] && arg2 > field_3357[2] && arg6 > field_3357[2] && arg4 > field_3357[2]) {
            return;
        }
        if (arg0 < field_3357[0] && arg2 < field_3357[0] && arg6 < field_3357[0] && arg4 < field_3357[0]) {
            return;
        }
        if (arg1 > field_3357[3] && arg3 > field_3357[3] && arg7 > field_3357[3] && arg5 > field_3357[3]) {
            return;
        }
        if (arg1 < field_3357[1] && arg3 < field_3357[1] && arg7 < field_3357[1] && arg5 < field_3357[1]) {
            return;
        }
    }
    if (field_3385 >= field_3369 || field_3394 !== field_3392 || arg13 !== field_3396 || arg14 !== field_3397) {
        (method_3308 as ((arg0: number) => void) & typeof method_3308)(field_3385 >= field_3369 ? field_3350 : field_3352);
        field_3394 = field_3392;
        field_3396 = arg13;
        field_3397 = arg14;
    }
    let var1 = (field_3385 * 4 * field_3370) / 4;
    const var2 = (arg8 >> 24) & 255;
    const var3 = (arg8 >> 16) & 255;
    const var4 = (arg8 >> 8) & 255;
    const var5 = arg8 & 255;
    (((arg9 as number) *= field_3390),
        ((arg11 as number) *= field_3390),
        ((arg10 as number) *= field_3390),
        ((arg12 as number) *= field_3390));
    const var6 = field_3348.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    arg5 = var6 - arg5;
    arg7 = var6 - arg7;
    field_3376![var1 * 2] = arg4;
    field_3376![var1 * 2 + 1] = arg5;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg11 as number;
    field_3376![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_3376![var1 * 2] = arg2;
    field_3376![var1 * 2 + 1] = arg3;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg11 as number;
    field_3376![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_3376![var1 * 2] = arg0;
    field_3376![var1 * 2 + 1] = arg1;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg9 as number;
    field_3376![var1 * 2 + 1] = arg12 as number;
    var1++;
    field_3376![var1 * 2] = arg6;
    field_3376![var1 * 2 + 1] = arg7;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg9 as number;
    field_3376![var1 * 2 + 1] = arg10 as number;
    var1++;
    field_3385++;
};

// 858 obf: bootstrap.bep.au
method_3305 = (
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
    const var3 = var2 * field_3370;
    const var4 = method_3311(var3, arg1.length);
    if (!var4 || field_3394 !== field_3391 || arg5 !== field_3396 || arg6 !== field_3397) {
        (method_3308 as ((arg0: number) => void) & typeof method_3308)(var4 ? field_3352 : field_3350);
        field_3394 = field_3391;
        field_3396 = arg5;
        field_3397 = arg6;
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
    const var9 = field_3383 / field_3370;
    let var10 = field_3383 / 4;
    const var11 = field_3348.getCanvasHeight();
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
        (arg3 as number) *= field_3390;
        (arg4 as number) *= field_3390;
    }
    for (let var17 = 0; var17 < arg0.length; var17 += var1) {
        field_3376![var10 * 2] = arg0[var17 + var12] as number;
        field_3376![var10 * 2 + 1] = var11 - (arg0[var17 + var13] as number);
        var10++;
        if (var14 < 0) {
            field_3377![var10 * 4] = var5!;
            field_3377![var10 * 4 + 1] = var6!;
            field_3377![var10 * 4 + 2] = var7!;
            field_3377![var10 * 4 + 3] = var8!;
        } else {
            const var18 = arg0[var17 + var14];
            field_3377![var10 * 4] = ((var18 as number) >> 24) & 255;
            field_3377![var10 * 4 + 1] = ((var18 as number) >> 16) & 255;
            field_3377![var10 * 4 + 2] = ((var18 as number) >> 8) & 255;
            field_3377![var10 * 4 + 3] = (var18 as number) & 255;
        }
        var10++;
        if (var15 < 0) {
            field_3376![var10 * 2] = arg3 as number;
            field_3376![var10 * 2 + 1] = arg4 as number;
        } else {
            field_3376![var10 * 2] = (arg0[var17 + var15] as number) * field_3390;
            field_3376![var10 * 2 + 1] = (arg0[var17 + var16] as number) * field_3390;
        }
        var10++;
    }
    for (let var19 = 0; var19 < arg1.length; var19++) {
        field_3382![field_3384++] = var9 + arg1[var19];
    }
    field_3383 += var3;
};

// 858 obf: bootstrap.bep.ap
method_3306 = (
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
    field_3348.getClipping(field_3357);
    if (field_3357[0] !== -1) {
        if (arg1 - arg3 > field_3357[2] || arg1 + arg3 < field_3357[0] || arg2 - arg3 > field_3357[3] || arg2 + arg3 < field_3357[1]) {
            return;
        }
    }
    const var1 = 2 + (arg5 !== undefined ? 0 : 2) + (arg4 !== undefined ? 0 : 1);
    const var2 = arg0.length / var1;
    const var3 = var2 * field_3370;
    const var4 = (var2 - 1) * 3;
    const var5 = method_3311(var3, var4);
    if (!var5 || field_3394 !== field_3391 || arg7 !== field_3396 || arg8 !== field_3397) {
        (method_3308 as ((arg0: number) => void) & typeof method_3308)(var5 ? field_3352 : field_3350);
        field_3394 = field_3391;
        field_3396 = arg7;
        field_3397 = arg8;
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
    const var10 = field_3383 / field_3370;
    let var11 = field_3383 / 4;
    const var12 = field_3348.getCanvasHeight();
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
        arg5 *= field_3390;
        arg6 *= field_3390;
    }
    arg2 = var12 - arg2;
    for (let var18 = 0; var18 < arg0.length; var18 += var1) {
        field_3376![var11 * 2] = arg3 * arg0[var18 + var13] + arg1;
        field_3376![var11 * 2 + 1] = arg3 * arg0[var18 + var14] + arg2;
        var11++;
        if (var15 < 0) {
            field_3377![var11 * 4] = var6!;
            field_3377![var11 * 4 + 1] = var7!;
            field_3377![var11 * 4 + 2] = var8!;
            field_3377![var11 * 4 + 3] = var9!;
        } else {
            const var19 = arg0[var18 + var15];
            field_3377![var11 * 4] = (var19 >> 24) & 255;
            field_3377![var11 * 4 + 1] = (var19 >> 16) & 255;
            field_3377![var11 * 4 + 2] = (var19 >> 8) & 255;
            field_3377![var11 * 4 + 3] = var19 & 255;
        }
        var11++;
        if (var16 < 0) {
            field_3376![var11 * 2] = arg5;
            field_3376![var11 * 2 + 1] = arg6;
        } else {
            field_3376![var11 * 2] = arg0[var18 + var16] * field_3390;
            field_3376![var11 * 2 + 1] = arg0[var18 + var17] * field_3390;
        }
        var11++;
    }
    for (let var20 = 1; var20 < var2; var20++) {
        if (var20 === var2 - 1) {
            field_3382![field_3384++] = var10;
            field_3382![field_3384++] = var10 + var20;
            field_3382![field_3384++] = var10 + 1;
        } else {
            field_3382![field_3384++] = var10;
            field_3382![field_3384++] = var10 + var20;
            field_3382![field_3384++] = var10 + var20 + 1;
        }
    }
    field_3383 += var3;
};

// 858 obf: bootstrap.bep._nyv
(GUIManager.method_989 as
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
    mat4.multiply(arg3, arg4, field_3358);
    field_3357[0] = arg0[0] as number;
    field_3357[1] = arg0[1] as number;
    field_3357[2] = arg0[2] as number;
    field_3357[3] = 1;
    mat4.multiplyVec4(field_3358, field_3357);
    field_3357[0] /= field_3357[3];
    field_3357[1] /= field_3357[3];
    field_3357[2] /= field_3357[3];
    field_3357[0] = ((field_3357[0] + 1) / 2) * field_3355;
    field_3357[1] = ((field_3357[1] + 1) / 2) * field_3356;
    const var1 = field_3357[0];
    const var2 = field_3357[1];
    field_3357[0] = arg1[0] as number;
    field_3357[1] = arg1[1] as number;
    field_3357[2] = arg1[2] as number;
    field_3357[3] = 1;
    mat4.multiplyVec4(field_3358, field_3357);
    field_3357[0] /= field_3357[3];
    field_3357[1] /= field_3357[3];
    field_3357[2] /= field_3357[3];
    field_3357[0] = ((field_3357[0] + 1) / 2) * field_3355;
    field_3357[1] = ((field_3357[1] + 1) / 2) * field_3356;
    const var3 = field_3357[0];
    const var4 = field_3357[1];
    (
        method_3307 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void) &
            typeof method_3307
    )(var1, var2, var3, var4, arg2, arg5, arg6);
};

// 858 obf: bootstrap.bep._nyq
(GUIManager.method_985 as
    (() => void) | ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: boolean
) => {
    field_3348.getClipping(field_3357);
    if (field_3357[0] !== -1) {
        if (arg0 > field_3357[2] && arg2 > field_3357[2]) {
            return;
        }
        if (arg0 < field_3357[0] && arg2 < field_3357[0]) {
            return;
        }
        if (arg1 > field_3357[3] && arg3 > field_3357[3]) {
            return;
        }
        if (arg1 < field_3357[1] && arg3 < field_3357[1]) {
            return;
        }
    }
    if (field_3385 >= field_3369 || field_3394 !== field_3393 || field_3395 !== arg4 || arg6 !== field_3397) {
        (method_3308 as ((arg0: number) => void) & typeof method_3308)(field_3385 >= field_3369 ? field_3350 : field_3352);
        field_3394 = field_3393;
        field_3395 = arg4;
        field_3397 = arg6;
    }
    let var1 = (field_3385 * 2 * field_3371) / 4;
    const var2 = (arg5 >> 24) & 255;
    const var3 = (arg5 >> 16) & 255;
    const var4 = (arg5 >> 8) & 255;
    const var5 = arg5 & 255;
    const var6 = field_3348.getCanvasHeight();
    arg1 = var6 - arg1;
    arg3 = var6 - arg3;
    field_3376![var1 * 2] = arg0;
    field_3376![var1 * 2 + 1] = arg1;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3376![var1 * 2] = arg2;
    field_3376![var1 * 2 + 1] = arg3;
    var1++;
    field_3377![var1 * 4] = var2;
    field_3377![var1 * 4 + 1] = var3;
    field_3377![var1 * 4 + 2] = var4;
    field_3377![var1 * 4 + 3] = var5;
    var1++;
    field_3385++;
};
// 858 obf: bootstrap.bep.ak
method_3307 = GUIManager.method_985;
// 858 obf: bootstrap.bep.e
const field_3399 = new EffectList([EffectType.field_217]);
// 858 obf: bootstrap.bep.V
const field_3400 = new EffectList([EffectType.field_217, EffectType.TEXTURE_ATLAS]);
// 858 obf: bootstrap.bep.G
const field_3401 = new EffectList([EffectType.field_217, EffectType.TEXTURE_ATLAS, EffectType.SHADOW_MAP]);

// 858 obf: bootstrap.bep._bsi
GUIManager.method_486 = (arg0?: number) => {
    if (field_3394 === field_3391) {
        if (field_3384 === 0) {
            return;
        }
    } else if (field_3385 === 0) {
        return;
    }

    if (field_3353 === GUIManager.field_1015) {
        method_3309();
    }
    field_3348.setBlendState(!field_3397);
    let var1: GLProgram;
    let var2: number;
    if (field_3394 === field_3393) {
        const var3: EffectList = field_3399;
        var1 = ShaderManager.getShader(ShaderType.LINE.id, var3);
        field_3348.gl.lineWidth(field_3395);
        var2 = field_3371;
    } else {
        let var4: EffectList = field_3399;
        if (field_3398 && field_3396 !== null) {
            var4 = field_3401;
        } else if (field_3396 !== null) {
            var4 = field_3400;
        }

        var1 = ShaderManager.getShader(ShaderType.field_295.id, var4);
        var2 = field_3370;
    }
    ShaderManager.bindShader(var1, true);
    field_3348.gl.bindBuffer(field_3348.gl.ARRAY_BUFFER, field_3374);
    field_3348.gl.bufferData(field_3348.gl.ARRAY_BUFFER, field_3375, field_3348.gl.DYNAMIC_DRAW);
    if (field_3394 !== field_3393 && field_3396 !== null) {
        const var5 = field_3348.bindTexture(TextureUnits.field_295, field_3396!.getTextureId(), field_3348.gl.TEXTURE_2D);
        field_3348.gl.uniform1i(var1.method_175(ShaderElement.field_109.id)!, var5);
    }
    field_3348.gl.uniformMatrix4fv(var1.method_175(ShaderElement.uProjectionMatrix.id)!, false, field_3354);
    field_3348.gl.vertexAttribPointer(var1.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, field_3348.gl.SHORT, false, var2, 0);
    field_3348.gl.vertexAttribPointer(
        var1.getAttributeLocation(ShaderElement.field_189.id),
        4,
        field_3348.gl.UNSIGNED_BYTE,
        false,
        var2,
        4
    );
    if (field_3394 !== field_3393 && field_3396 !== null) {
        field_3348.gl.vertexAttribPointer(
            var1.getAttributeLocation(ShaderElement.uTextureAtlas.id),
            2,
            field_3348.gl.SHORT,
            false,
            var2,
            8
        );
    }
    if (!field_3349) {
        if (field_3394 === field_3392) {
            field_3348.gl.bindBuffer(field_3348.gl.ELEMENT_ARRAY_BUFFER, field_3378);
            field_3348.gl.drawElements(field_3348.gl.TRIANGLES, field_3385 * 6, field_3348.gl.UNSIGNED_SHORT, 0);
        } else if (field_3394 === field_3391) {
            field_3348.gl.bindBuffer(field_3348.gl.ELEMENT_ARRAY_BUFFER, field_3380);
            field_3348.gl.bufferData(field_3348.gl.ELEMENT_ARRAY_BUFFER, field_3381, field_3348.gl.DYNAMIC_DRAW);
            field_3348.gl.drawElements(field_3348.gl.TRIANGLES, field_3384, field_3348.gl.UNSIGNED_SHORT, 0);
        } else if (field_3394 === field_3393) {
            field_3348.gl.bindBuffer(field_3348.gl.ELEMENT_ARRAY_BUFFER, field_3379);
            field_3348.gl.drawElements(field_3348.gl.LINES, field_3385 * 2, field_3348.gl.UNSIGNED_SHORT, 0);
        }
    }
    field_3348.incrementTotalBatchesCount();
    field_3348.method_194();
    field_3383 = 0;
    field_3384 = 0;
    field_3385 = 0;
};
// 858 obf: bootstrap.bep.y
method_3308 = GUIManager.method_486;

// 858 obf: bootstrap.bep._kqv
GUIManager.method_990 = (arg0: number, arg1: number, arg2: number): void => {
    field_3353 = arg0;
    if (field_3353 === GUIManager.field_1016) {
        field_3355 = arg1;
        field_3356 = arg2;
    } else {
        field_3355 = field_3348.getCanvasWidth();
        field_3356 = field_3348.getCanvasHeight();
    }
    mat4.ortho(0, field_3355, 0, field_3356, 0.1, 5e3, field_3354);
};

// 858 obf: bootstrap.bep.q
method_3309 = (): void => {
    if (field_3355 !== field_3348.getCanvasWidth() || field_3356 !== field_3348.getCanvasHeight()) {
        field_3355 = field_3348.getCanvasWidth();
        field_3356 = field_3348.getCanvasHeight();
        mat4.ortho(0, field_3355, 0, field_3356, 0.1, 5e3, field_3354);
    }
};
