import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 822 obf: bootstrap.bdk.c
// 822 obf: bootstrap.bdk
export class InputOps {
    // 822 obf: bootstrap.bdk.a
    static #field_6724: unknown;

    // 822 obf: bootstrap.bdk.b
    static #field_6725: unknown;

    private constructor() {}

    // 822 obf: bootstrap.bdk._bg
    static method_1(arg0: unknown, arg1: unknown): void {
        InputOps.#field_6724 = arg0;
        InputOps.#field_6725 = arg1;
    }
}

// 822 obf: bootstrap.wt._saz._bcg
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = document.hasFocus() ? 1 : 0;
};

// 822 obf: bootstrap.wt._smt._bcg
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_803()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._smu._bcg
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_804()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._smv._bcg
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_802()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sbs._bcg
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = Mouse.method_987(Mouse.field_1001) ? 1 : 0;
    arg0.field_2679[arg0.field_2680++] = Mouse.method_987(Mouse.field_1002) ? 1 : 0;
    arg0.field_2679[arg0.field_2680++] = Mouse.method_987(Mouse.field_1003) ? 1 : 0;
};
