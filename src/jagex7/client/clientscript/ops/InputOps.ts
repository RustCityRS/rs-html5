import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 831 obf: bootstrap.caw.b
// 831 obf: bootstrap.caw
export class InputOps {
    // 831 obf: bootstrap.caw.a
    static #field_6707: unknown;

    // 831 obf: bootstrap.caw.d
    static #field_6708: unknown;

    private constructor() {}

    // 831 obf: bootstrap.caw._bg
    static method_21(arg0: unknown, arg1: unknown): void {
        InputOps.#field_6707 = arg0;
        InputOps.#field_6708 = arg1;
    }
}

// 831 obf: bootstrap.re._sjw._bcq
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = document.hasFocus() ? 1 : 0;
};

// 831 obf: bootstrap.re._swj._bcq
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_63()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._swk._bcq
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_64()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._swl._bcq
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_62()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._sko._bcq
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = Mouse.method_107(Mouse.field_547) ? 1 : 0;
    arg0.field_639[arg0.field_640++] = Mouse.method_107(Mouse.field_548) ? 1 : 0;
    arg0.field_639[arg0.field_640++] = Mouse.method_107(Mouse.field_549) ? 1 : 0;
};
