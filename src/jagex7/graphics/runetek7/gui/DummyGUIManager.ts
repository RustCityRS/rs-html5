import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { class_131 } from '../../../unidentified/class_131';

// 789 obf: bootstrap.fj.c
let method_4683: (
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

// 789 obf: bootstrap.fj.e
// 789 obf: bootstrap.fj
export const DummyGUIManager = new class_131();
// 789 obf: bootstrap.fj.d
let field_5874: {
    // 789 obf: bootstrap._hkv
    method_1203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 789 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 789 obf: bootstrap._nhr
    method_2848: (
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
// 789 obf: bootstrap.fj.g
let field_5875 = false;

// 789 obf: bootstrap.fj._llk
DummyGUIManager.method_1190 = (): void => {
    field_5875 = !field_5875;
};

// 789 obf: bootstrap.fj._bi
(DummyGUIManager.method_27 as
    | (() => void)
    | ((arg0: {
          // 789 obf: bootstrap._bj
          field_259: {
              method_1203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_2848: (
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
    field_5874 = arg0.field_259;
};
// 789 obf: bootstrap.fj.f
const method_4684 = DummyGUIManager.method_27;

// 789 obf: bootstrap.fj._llm
DummyGUIManager.method_1191 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_5875) {
        return;
    }
    if (!field_5874.method_1203(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_5874.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 789 obf: bootstrap.fj.b
const method_4685 = DummyGUIManager.method_1191;

// 789 obf: bootstrap.fj._lln
(DummyGUIManager.method_810 as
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
    method_4683(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 789 obf: bootstrap.fj.a
const method_4686 = DummyGUIManager.method_810;

// 789 obf: bootstrap.fj._llp
DummyGUIManager.method_1195 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_4685 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4685)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_4685 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4685)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_4685 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4685)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_4685 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4685)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 789 obf: bootstrap.fj._llq
DummyGUIManager.method_1196 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4685 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4685)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 789 obf: bootstrap.fj._lls
DummyGUIManager.method_811 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4685 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4685)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 789 obf: bootstrap.fj._llu
(DummyGUIManager.method_812 as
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
    method_4683(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 789 obf: bootstrap.fj._llw
DummyGUIManager.method_1198 = (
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
    method_4683(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 789 obf: bootstrap.fj._lly
DummyGUIManager.method_925 = (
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
            method_4683(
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

// 789 obf: bootstrap.fj.c
method_4683 = (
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
        (method_4685 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4685)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_5874.method_1203(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_181();
    field_5874.method_2848(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 789 obf: bootstrap.fj._brn
DummyGUIManager.method_870 = (): void => {};
