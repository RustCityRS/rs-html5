import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 783 obf: bootstrap.sk.b
// 783 obf: bootstrap.sk
export class InputOps {
    // 783 obf: bootstrap.sk.a
    static #field_5370: unknown;

    // 783 obf: bootstrap.sk.d
    static #field_5371: unknown;

    private constructor() {}

    // 783 obf: bootstrap.sk._bg
    static method_1(arg0: unknown, arg1: unknown): void {
        InputOps.#field_5370 = arg0;
        InputOps.#field_5371 = arg1;
    }
}

// 783 obf: bootstrap.bfl._rit._bbq
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = document.hasFocus() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rty._bbq
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_321()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rtz._bbq
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_322()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rub._bbq
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_320()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rjm._bbq
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = Mouse.method_330(Mouse.field_512) ? 1 : 0;
    arg0.field_822[arg0.field_823++] = Mouse.method_330(Mouse.field_513) ? 1 : 0;
    arg0.field_822[arg0.field_823++] = Mouse.method_330(Mouse.field_514) ? 1 : 0;
};
