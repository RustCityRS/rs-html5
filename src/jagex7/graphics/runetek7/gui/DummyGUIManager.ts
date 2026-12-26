import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { class_130 } from '../../../unidentified/class_130';

// 783 obf: bootstrap.byz.a
let method_4593: (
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

// 783 obf: bootstrap.byz.b
// 783 obf: bootstrap.byz
export const DummyGUIManager = new class_130();
// 783 obf: bootstrap.byz.f
let field_5681: {
    // 783 obf: bootstrap._hih
    method_191: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 783 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 783 obf: bootstrap._mzz
    method_2703: (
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
// 783 obf: bootstrap.byz.d
let field_5682 = false;

// 783 obf: bootstrap.byz._lha
DummyGUIManager.method_1461 = (): void => {
    field_5682 = !field_5682;
};

// 783 obf: bootstrap.byz._bg
(DummyGUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 783 obf: bootstrap._bh
          field_159: {
              method_191: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_2703: (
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
    field_5681 = arg0.field_159;
};
// 783 obf: bootstrap.byz.g
const method_4594 = DummyGUIManager.method_1;

// 783 obf: bootstrap.byz._lhb
DummyGUIManager.method_35 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_5682) {
        return;
    }
    if (!field_5681.method_191(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_5681.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 783 obf: bootstrap.byz.e
const method_4595 = DummyGUIManager.method_35;

// 783 obf: bootstrap.byz._lhc
(DummyGUIManager.method_769 as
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
    method_4593(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 783 obf: bootstrap.byz.c
const method_4596 = DummyGUIManager.method_769;

// 783 obf: bootstrap.byz._lhe
DummyGUIManager.method_1465 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_4595 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4595)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_4595 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4595)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_4595 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4595)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_4595 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4595)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 783 obf: bootstrap.byz._lhf
DummyGUIManager.method_1466 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4595 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4595)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 783 obf: bootstrap.byz._lhg
DummyGUIManager.method_770 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4595 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4595)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 783 obf: bootstrap.byz._lhi
(DummyGUIManager.method_771 as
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
    method_4593(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 783 obf: bootstrap.byz._lhk
DummyGUIManager.method_1468 = (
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
    method_4593(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 783 obf: bootstrap.byz._lhm
DummyGUIManager.method_1145 = (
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
            method_4593(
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

// 783 obf: bootstrap.byz.a
method_4593 = (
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
        (method_4595 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4595)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_5681.method_191(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_183();
    field_5681.method_2703(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 783 obf: bootstrap.byz._bre
DummyGUIManager.method_1120 = (): void => {};
