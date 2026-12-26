import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { class_68 } from '../../../unidentified/class_68';

// 854 obf: bootstrap.bds.b
let method_5198: (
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

// 854 obf: bootstrap.bds.c
// 854 obf: bootstrap.bds
export const DummyGUIManager = new class_68();
// 854 obf: bootstrap.bds.g
let field_6597: {
    // 854 obf: bootstrap._hos
    method_1267: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 854 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 854 obf: bootstrap._nuc
    method_3796: (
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
// 854 obf: bootstrap.bds.e
let field_6598 = false;

// 854 obf: bootstrap.bds._lvg
DummyGUIManager.method_1243 = (): void => {
    field_6598 = !field_6598;
};

// 854 obf: bootstrap.bds._bg
(DummyGUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 854 obf: bootstrap._bi
          field_261: {
              method_1267: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_3796: (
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
    field_6597 = arg0.field_261;
};
// 854 obf: bootstrap.bds.h
const method_5199 = DummyGUIManager.method_1;

// 854 obf: bootstrap.bds._lvi
DummyGUIManager.method_1244 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_6598) {
        return;
    }
    if (!field_6597.method_1267(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_6597.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 854 obf: bootstrap.bds.d
const method_5200 = DummyGUIManager.method_1244;

// 854 obf: bootstrap.bds._lvk
(DummyGUIManager.method_1248 as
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
    method_5198(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 854 obf: bootstrap.bds.a
const method_5201 = DummyGUIManager.method_1248;

// 854 obf: bootstrap.bds._lvm
DummyGUIManager.method_1249 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_5200 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5200)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_5200 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5200)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_5200 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5200)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_5200 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5200)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 854 obf: bootstrap.bds._lvn
DummyGUIManager.method_1250 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5200 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5200)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 854 obf: bootstrap.bds._lvo
DummyGUIManager.method_1251 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5200 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5200)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 854 obf: bootstrap.bds._lvp
(DummyGUIManager.method_1253 as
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
    method_5198(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 854 obf: bootstrap.bds._lvr
DummyGUIManager.method_1254 = (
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
    method_5198(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 854 obf: bootstrap.bds._lvs
DummyGUIManager.method_1256 = (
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
            method_5198(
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

// 854 obf: bootstrap.bds.b
method_5198 = (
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
        (method_5200 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5200)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_6597.method_1267(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_314();
    field_6597.method_3796(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 854 obf: bootstrap.bds._bry
DummyGUIManager.method_755 = (): void => {};
