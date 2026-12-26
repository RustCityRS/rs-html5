import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { class_84 } from '../../../unidentified/class_84';

// 855 obf: bootstrap.bzj.c
let method_5321: (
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

// 855 obf: bootstrap.bzj.d
// 855 obf: bootstrap.bzj
export const DummyGUIManager = new class_84();
// 855 obf: bootstrap.bzj.g
let field_6814: {
    // 855 obf: bootstrap._hpf
    method_487: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;

    // 855 obf: bootstrap.fillRect
    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    // 855 obf: bootstrap._nug
    method_3960: (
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
// 855 obf: bootstrap.bzj.e
let field_6815 = false;

// 855 obf: bootstrap.bzj._lvb
DummyGUIManager.method_468 = (): void => {
    field_6815 = !field_6815;
};

// 855 obf: bootstrap.bzj._bg
(DummyGUIManager.method_1 as
    | (() => void)
    | ((arg0: {
          // 855 obf: bootstrap._bi
          field_129: {
              method_487: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;
              method_3960: (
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
    field_6814 = arg0.field_129;
};
// 855 obf: bootstrap.bzj.h
const method_5322 = DummyGUIManager.method_1;

// 855 obf: bootstrap.bzj._lvc
DummyGUIManager.method_469 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => {
    if (field_6815) {
        return;
    }
    if (!field_6814.method_487(arg0, arg1, arg0 + arg2, arg1 + arg3)) {
        return;
    }
    field_6814.fillRect(arg0, arg1, arg2, arg3, arg4);
};
// 855 obf: bootstrap.bzj.b
const method_5323 = DummyGUIManager.method_469;

// 855 obf: bootstrap.bzj._lve
(DummyGUIManager.method_473 as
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
    method_5321(arg0, arg1, arg0 + arg2, arg1 + arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};
// 855 obf: bootstrap.bzj.a
const method_5324 = DummyGUIManager.method_473;

// 855 obf: bootstrap.bzj._lvf
DummyGUIManager.method_474 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
    arg2--;
    arg3--;
    (method_5323 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5323)(
        arg0,
        arg1,
        arg2,
        arg4,
        arg5
    );
    (method_5323 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5323)(
        arg0,
        arg1 + arg3,
        arg2 + 1,
        arg4,
        arg5
    );
    (method_5323 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5323)(
        arg0,
        arg1,
        arg4,
        arg3,
        arg5
    );
    (method_5323 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof arg5) => void) & typeof method_5323)(
        arg0 + arg2,
        arg1,
        arg4,
        arg3,
        arg5
    );
};

// 855 obf: bootstrap.bzj._lvg
DummyGUIManager.method_475 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5323 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5323)(
        arg0,
        arg1,
        arg3,
        arg2,
        arg4
    );
};

// 855 obf: bootstrap.bzj._lvh
DummyGUIManager.method_476 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    (method_5323 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5323)(
        arg0,
        arg1,
        arg2,
        arg3,
        arg4
    );
};

// 855 obf: bootstrap.bzj._lvi
(DummyGUIManager.method_478 as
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
    method_5321(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 855 obf: bootstrap.bzj._lvj
DummyGUIManager.method_479 = (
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
    method_5321(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
};

// 855 obf: bootstrap.bzj._lvk
DummyGUIManager.method_481 = (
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
            method_5321(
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

// 855 obf: bootstrap.bzj.c
method_5321 = (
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
        (method_5323 as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4_2: typeof arg4) => void) & typeof method_5323)(
            arg0,
            arg1,
            arg2 - arg0,
            arg3 - arg1,
            arg4
        );
        return;
    }
    if (!field_6814.method_487(arg0, arg1, arg2, arg3)) {
        return;
    }
    const var1 = arg9.method_104();
    field_6814.method_3960(var1, arg9.getWidth(), arg9.getHeight(), arg0, arg1, arg2, arg3, arg5, arg6, arg7, arg8);
};

// 855 obf: bootstrap.bzj._bro
DummyGUIManager.method_485 = (): void => {};
