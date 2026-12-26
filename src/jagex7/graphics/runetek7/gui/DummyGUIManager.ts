import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { class_104 } from '../../../unidentified/class_104';

// 780 obf: bootstrap.bqt.b
let method_5071: (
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

// 780 obf: bootstrap.bqt.c
// 780 obf: bootstrap.bqt
export const DummyGUIManager = new class_104();
// 780 obf: bootstrap.bqt.a
let field_6544: {
    // 780 obf: bootstrap._hiw
    method_1229: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 780 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 780 obf: bootstrap._nax
    method_3810: (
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
// 780 obf: bootstrap.bqt.e
let field_6545 = false;

// 780 obf: bootstrap.bqt._lhj
DummyGUIManager.method_1216 = (): void => {
    field_6545 = !field_6545;
};

// 780 obf: bootstrap.bqt._bi
(DummyGUIManager.method_7 as
    | (() => void)
    | ((arg0: {
          // 780 obf: bootstrap._bk
          field_266: {
              method_1229: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_3810: (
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
    field_6544 = arg0.field_266;
};
// 780 obf: bootstrap.bqt.d
const method_5072 = DummyGUIManager.method_7;

// 780 obf: bootstrap.bqt._lhl
DummyGUIManager.method_1217 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_6545) {
        return;
    }
    if (!field_6544.method_1229(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_6544.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 780 obf: bootstrap.bqt.g
const method_5073 = DummyGUIManager.method_1217;

// 780 obf: bootstrap.bqt._lhm
(DummyGUIManager.method_226 as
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
    method_5071(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 780 obf: bootstrap.bqt.f
const method_5074 = DummyGUIManager.method_226;

// 780 obf: bootstrap.bqt._lhn
DummyGUIManager.method_1221 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_5073 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5073)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_5073 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5073)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_5073 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5073)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_5073 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5073)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 780 obf: bootstrap.bqt._lhp
DummyGUIManager.method_1222 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5073 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5073)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 780 obf: bootstrap.bqt._lhq
DummyGUIManager.method_227 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5073 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5073)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 780 obf: bootstrap.bqt._lhs
(DummyGUIManager.method_228 as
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
    method_5071(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 780 obf: bootstrap.bqt._lhu
DummyGUIManager.method_1224 = (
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
    method_5071(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 780 obf: bootstrap.bqt._lhv
DummyGUIManager.method_766 = (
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
            method_5071(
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

// 780 obf: bootstrap.bqt.b
method_5071 = (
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
        (method_5073 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5073)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_6544.method_1229(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_616();
    field_6544.method_3810(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 780 obf: bootstrap.bqt._brk
DummyGUIManager.method_768 = (): void => {};
