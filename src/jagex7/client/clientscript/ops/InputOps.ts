import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 858 obf: bootstrap.bn.c
// 858 obf: bootstrap.bn
export class InputOps {
    // 858 obf: bootstrap.bn.a
    static #field_4561: unknown;

    // 858 obf: bootstrap.bn.b
    static #field_4562: unknown;

    private constructor() {}

    // 858 obf: bootstrap.bn._bf
    static method_7(arg0: unknown, arg1: unknown): void {
        InputOps.#field_4561 = arg0;
        InputOps.#field_4562 = arg1;
    }
}

// 858 obf: bootstrap.bli._sjo._bcc
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = document.hasFocus() ? 1 : 0;
};

// 858 obf: bootstrap.bli._swc._bcc
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_661()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._swe._bcc
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.isLeftControlDown()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._swg._bcc
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_660()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._skg._bcc
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = Mouse.method_854(Mouse.field_911) ? 1 : 0;
    arg0.intStack[arg0.intStackPointer++] = Mouse.method_854(Mouse.field_912) ? 1 : 0;
    arg0.intStack[arg0.intStackPointer++] = Mouse.method_854(Mouse.field_913) ? 1 : 0;
};
