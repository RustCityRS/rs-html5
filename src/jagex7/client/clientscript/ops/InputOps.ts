import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 780 obf: bootstrap.jn.c
// 780 obf: bootstrap.jn
export class InputOps {
    // 780 obf: bootstrap.jn.b
    static #field_5845: unknown;

    // 780 obf: bootstrap.jn.a
    static #field_5846: unknown;

    private constructor() {}

    // 780 obf: bootstrap.jn._bi
    static method_7(arg0: unknown, arg1: unknown): void {
        InputOps.#field_5845 = arg0;
        InputOps.#field_5846 = arg1;
    }
}

// 780 obf: bootstrap.bfm._rhw._bce
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = document.hasFocus() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rth._bce
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_389()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rtj._bce
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_390()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rtl._bce
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_388()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._riq._bce
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = Mouse.method_397(Mouse.field_659) ? 1 : 0;
    arg0.field_1998[arg0.field_1999++] = Mouse.method_397(Mouse.field_660) ? 1 : 0;
    arg0.field_1998[arg0.field_1999++] = Mouse.method_397(Mouse.field_661) ? 1 : 0;
};
