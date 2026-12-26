import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bax.a
let field_6037: {
    // 854 obf: bootstrap._cow
    field_2901: typeof RS2ClientConsole;
};

// 854 obf: bootstrap.bax.b
// 854 obf: bootstrap.bax
export const Debug: {
    method_1(arg0: {
        // 854 obf: bootstrap._cow
        field_2901: typeof RS2ClientConsole;
    }): void;
} = {
    // 854 obf: bootstrap.bax.c
    // 854 obf: bootstrap.bax._bg
    method_1(arg0: {
        // 854 obf: bootstrap._cow
        field_2901: typeof RS2ClientConsole;
    }) {
        field_6037 = arg0;
    }
};

// 854 obf: bootstrap.zv._ruy._bcb
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.field_2646;
    }
};

// 854 obf: bootstrap.zv._rvf._bcb
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_6037.field_2901.method_2855(arg0.field_2645[--arg0.field_2646], false, false);
};
