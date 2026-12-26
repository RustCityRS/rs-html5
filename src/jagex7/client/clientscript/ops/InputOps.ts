import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';

// 789 obf: bootstrap.bdh.c
// 789 obf: bootstrap.bdh
export class InputOps {
    // 789 obf: bootstrap.bdh.b
    static #field_5876: unknown;

    // 789 obf: bootstrap.bdh.a
    static #field_5877: unknown;

    private constructor() {}

    // 789 obf: bootstrap.bdh._bi
    static method_27(arg0: unknown, arg1: unknown): void {
        InputOps.#field_5876 = arg0;
        InputOps.#field_5877 = arg1;
    }
}

// 789 obf: bootstrap.ww._rqr._bbn
ClientScriptOpCode._applet_hasfocus.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = document.hasFocus() ? 1 : 0;
};

// 789 obf: bootstrap.ww._sda._bbn
ClientScriptOpCode._keyheld_alt.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_938()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._sdb._bbn
ClientScriptOpCode._keyheld_ctrl.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_939()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._sdd._bbn
ClientScriptOpCode._keyheld_shift.execute = (arg0: ClientScriptState): void => {
    if (Keyboard.method_937()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rri._bbn
ClientScriptOpCode._get_mousebuttons.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = Mouse.method_718(Mouse.field_759) ? 1 : 0;
    arg0.field_2153[arg0.field_2154++] = Mouse.method_718(Mouse.field_760) ? 1 : 0;
    arg0.field_2153[arg0.field_2154++] = Mouse.method_718(Mouse.field_761) ? 1 : 0;
};
