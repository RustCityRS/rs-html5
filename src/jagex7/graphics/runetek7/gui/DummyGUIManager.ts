import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { GUIBase } from './GUIBase';

// 858 obf: bootstrap.vh.c
let method_4042: (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D
) => void;

// 858 obf: bootstrap.vh.d
// 858 obf: bootstrap.vh
export const DummyGUIManager = new GUIBase();
// 858 obf: bootstrap.vh.g
let field_4851: {
    // 858 obf: bootstrap._hoo
    isClipped: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 858 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 858 obf: bootstrap._nuc
    method_2708: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number
    ) => void;
};
// 858 obf: bootstrap.vh.e
let field_4852 = false;

// 858 obf: bootstrap.vh._lut
DummyGUIManager.method_978 = (): void => {
    field_4852 = !field_4852;
};

// 858 obf: bootstrap.vh._bf
(DummyGUIManager.method_7 as
    | (() => void)
    | ((arg0: {
          // 858 obf: bootstrap._bg
          field_33: {
              isClipped: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_2708: (
                  arg0: unknown,
                  arg1: unknown,
                  arg2: unknown,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: number,
                  arg8: number,
                  arg9: number,
                  arg10: number
              ) => void;
          };
      }) => void)) = (arg0): void => {
    field_4851 = arg0.field_33;
};
// 858 obf: bootstrap.vh.h
const method_4043 = DummyGUIManager.method_7;

// 858 obf: bootstrap.vh._luv
DummyGUIManager.method_979 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_4852) {
        return;
    }
    if (!field_4851.isClipped(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_4851.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 858 obf: bootstrap.vh.b
const method_4044 = DummyGUIManager.method_979;

// 858 obf: bootstrap.vh._luw
(DummyGUIManager.method_880 as
    | (() => void)
    | ((
          arg0: number,
          arg1: number,
          arg2: number,
          arg3: number,
          arg4: unknown,
          arg5: number,
          arg6: number,
          arg7: number,
          arg8: number,
          arg9: Texture2D
      ) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D
): void => {
    method_4042(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 858 obf: bootstrap.vh.a
const method_4045 = DummyGUIManager.method_880;

// 858 obf: bootstrap.vh._lux
DummyGUIManager.method_983 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_4044 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4044)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_4044 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4044)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_4044 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4044)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_4044 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4044)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 858 obf: bootstrap.vh._luy
DummyGUIManager.method_984 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4044 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4044)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 858 obf: bootstrap.vh._luz
DummyGUIManager.method_881 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4044 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4044)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 858 obf: bootstrap.vh._lvb
(DummyGUIManager.method_882 as
    | (() => void)
    | ((
          arg0: number,
          arg1: number,
          arg2: number,
          arg3: number,
          arg4: unknown,
          arg5: number,
          arg6: number,
          arg7: number,
          arg8: number,
          arg9: Texture2D
      ) => void)) = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D
): void => {
    method_4042(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 858 obf: bootstrap.vh._lvc
DummyGUIManager.method_986 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D
): void => {
    method_4042(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 858 obf: bootstrap.vh._lve
DummyGUIManager.method_905 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D
): void => {
    const var1 = arg9.getWidth() * Math.abs(arg7 - arg5);
    const var2 = arg9.getHeight() * Math.abs(arg8 - arg6);
    const var3 = arg2 - arg0;
    const var4 = arg3 - arg1;
    const var5 = Math.ceil(var3 / var1);
    const var6 = Math.ceil(var4 / var2);
    for (let var7 = 0; var7 < var5; var7++) {
        for (let var8 = 0; var8 < var6; var8++) {
            method_4042(
                arg0 + var7 * var1,
                arg1 + var8 * var2,
                arg0 + var7 * var1 + var1,
                arg1 + var8 * var2 + var2,
                arg4,
                arg5,
                arg6,
                arg7,
                arg8,
                arg9
            );
        }
    }
};

// 858 obf: bootstrap.vh.c
method_4042 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: number,
    arg9: Texture2D
) => {
    if (arg9 === null) {
        (method_4044 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4044)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_4851.isClipped(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_162();
    field_4851.method_2708(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 858 obf: bootstrap.vh._bsi
DummyGUIManager.method_486 = (): void => {};
