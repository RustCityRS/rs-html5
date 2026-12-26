import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { class_3 } from '../../../unidentified/class_3';

// 831 obf: bootstrap.sm.b
let method_5089: (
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

// 831 obf: bootstrap.sm.d
// 831 obf: bootstrap.sm
export const DummyGUIManager = new class_3();
// 831 obf: bootstrap.sm.g
let field_6718: {
    // 831 obf: bootstrap._hql
    method_1080: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 831 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 831 obf: bootstrap._nva
    method_3865: (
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
// 831 obf: bootstrap.sm.e
let field_6719 = false;

// 831 obf: bootstrap.sm._lvy
DummyGUIManager.method_1062 = (): void => {
    field_6719 = !field_6719;
};

// 831 obf: bootstrap.sm._bg
(DummyGUIManager.method_21 as
    | (() => void)
    | ((arg0: {
          // 831 obf: bootstrap._bh
          field_936: {
              method_1080: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_3865: (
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
    field_6718 = arg0.field_936;
};
// 831 obf: bootstrap.sm.h
const method_5090 = DummyGUIManager.method_21;

// 831 obf: bootstrap.sm._lwa
DummyGUIManager.method_1063 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_6719) {
        return;
    }
    if (!field_6718.method_1080(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_6718.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 831 obf: bootstrap.sm.c
const method_5091 = DummyGUIManager.method_1063;

// 831 obf: bootstrap.sm._lwc
(DummyGUIManager.method_1067 as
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
    method_5089(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 831 obf: bootstrap.sm.a
const method_5092 = DummyGUIManager.method_1067;

// 831 obf: bootstrap.sm._lwe
DummyGUIManager.method_1068 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_5091 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5091)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_5091 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5091)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_5091 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5091)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_5091 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5091)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 831 obf: bootstrap.sm._lwf
DummyGUIManager.method_1069 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5091 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5091)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 831 obf: bootstrap.sm._lwh
DummyGUIManager.method_1070 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5091 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5091)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 831 obf: bootstrap.sm._lwj
(DummyGUIManager.method_1072 as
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
    method_5089(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 831 obf: bootstrap.sm._lwk
DummyGUIManager.method_1073 = (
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
    method_5089(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 831 obf: bootstrap.sm._lwm
DummyGUIManager.method_1075 = (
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
            method_5089(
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

// 831 obf: bootstrap.sm.b
method_5089 = (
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
        (method_5091 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5091)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_6718.method_1080(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_445();
    field_6718.method_3865(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 831 obf: bootstrap.sm._bsm
DummyGUIManager.method_844 = (): void => {};
