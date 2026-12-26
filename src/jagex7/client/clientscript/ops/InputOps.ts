import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 855 obf: bootstrap.fk.c
// 855 obf: bootstrap.fk
export class InputOps {
    // 855 obf: bootstrap.fk.b
    static #field_6505: unknown;

    // 855 obf: bootstrap.fk.a
    static #field_6506: unknown;

    private constructor() {}

    // 855 obf: bootstrap.fk._bg
    static method_1(arg0: unknown, arg1: unknown): void {
        InputOps.#field_6505 = arg0;
        InputOps.#field_6506 = arg1;
    }
}

// 855 obf: bootstrap.cbk._skr._bbz
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = document.hasFocus() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sxa._bbz
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_283()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._sxc._bbz
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_284()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._sxd._bbz
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_282()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._sll._bbz
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = Mouse.method_220(Mouse.field_426) ? 1 : 0;
    arg0.field_2758[arg0.field_2759++] = Mouse.method_220(Mouse.field_427) ? 1 : 0;
    arg0.field_2758[arg0.field_2759++] = Mouse.method_220(Mouse.field_428) ? 1 : 0;
};
