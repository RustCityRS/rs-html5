import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { class_105 } from '../../../unidentified/class_105';

// 822 obf: bootstrap.rw.c
let method_4740: (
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

// 822 obf: bootstrap.rw.d
// 822 obf: bootstrap.rw
export const DummyGUIManager = new class_105();
// 822 obf: bootstrap.rw.g
let field_5821: {
    // 822 obf: bootstrap._hon
    method_1218: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 822 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 822 obf: bootstrap._npk
    method_2342: (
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
// 822 obf: bootstrap.rw.e
let field_5822 = false;

// 822 obf: bootstrap.rw._lqb
DummyGUIManager.method_1205 = (): void => {
    field_5822 = !field_5822;
};

// 822 obf: bootstrap.rw._bg
(DummyGUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 822 obf: bootstrap._bi
          field_236: {
              method_1218: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_2342: (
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
    field_5821 = arg0.field_236;
};
// 822 obf: bootstrap.rw.h
const method_4741 = DummyGUIManager.method_1;

// 822 obf: bootstrap.rw._lqd
DummyGUIManager.method_1206 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_5822) {
        return;
    }
    if (!field_5821.method_1218(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_5821.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 822 obf: bootstrap.rw.b
const method_4742 = DummyGUIManager.method_1206;

// 822 obf: bootstrap.rw._lqe
(DummyGUIManager.method_760 as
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
    method_4740(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 822 obf: bootstrap.rw.a
const method_4743 = DummyGUIManager.method_760;

// 822 obf: bootstrap.rw._lqf
DummyGUIManager.method_1210 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_4742 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4742)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_4742 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4742)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_4742 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4742)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_4742 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_4742)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 822 obf: bootstrap.rw._lqg
DummyGUIManager.method_1211 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4742 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4742)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 822 obf: bootstrap.rw._lqi
DummyGUIManager.method_761 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_4742 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4742)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 822 obf: bootstrap.rw._lqj
(DummyGUIManager.method_762 as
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
    method_4740(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 822 obf: bootstrap.rw._lqk
DummyGUIManager.method_1213 = (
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
    method_4740(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 822 obf: bootstrap.rw._lql
DummyGUIManager.method_784 = (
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
            method_4740(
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

// 822 obf: bootstrap.rw.c
method_4740 = (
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
        (method_4742 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_4742)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_5821.method_1218(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_168();
    field_5821.method_2342(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 822 obf: bootstrap.rw._brp
DummyGUIManager.method_601 = (): void => {};
