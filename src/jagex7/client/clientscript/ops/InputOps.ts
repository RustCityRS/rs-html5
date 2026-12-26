import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 854 obf: bootstrap.buw.c
// 854 obf: bootstrap.buw
export class InputOps {
    // 854 obf: bootstrap.buw.b
    static #field_6446: unknown;

    // 854 obf: bootstrap.buw.a
    static #field_6447: unknown;

    private constructor() {}

    // 854 obf: bootstrap.buw._bg
    static method_1(arg0: unknown, arg1: unknown): void {
        InputOps.#field_6446 = arg0;
        InputOps.#field_6447 = arg1;
    }
}

// 854 obf: bootstrap.zv._sld._bcb
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = document.hasFocus() ? 1 : 0;
};

// 854 obf: bootstrap.zv._sxi._bcb
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_1164()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._sxk._bcb
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_1165()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._sxm._bcb
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_1163()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._slw._bcb
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = Mouse.method_1105(Mouse.field_1130) ? 1 : 0;
    arg0.field_2643[arg0.field_2644++] = Mouse.method_1105(Mouse.field_1131) ? 1 : 0;
    arg0.field_2643[arg0.field_2644++] = Mouse.method_1105(Mouse.field_1132) ? 1 : 0;
};
