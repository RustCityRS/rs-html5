import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bxo.a
let field_6408: {
    // 780 obf: bootstrap._cnl
    field_3123: typeof RS2ClientConsole;
};

// 780 obf: bootstrap.bxo.b
// 780 obf: bootstrap.bxo
export const Debug: {
    method_7(arg0: {
        // 780 obf: bootstrap._cnl
        field_3123: typeof RS2ClientConsole;
    }): void;
} = {
    // 780 obf: bootstrap.bxo.c
    // 780 obf: bootstrap.bxo._bi
    method_7(arg0: {
        // 780 obf: bootstrap._cnl
        field_3123: typeof RS2ClientConsole;
    }) {
        field_6408 = arg0;
    }
};

// 780 obf: bootstrap.bfm._qsa._bce
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.field_2001;
    }
};

// 780 obf: bootstrap.bfm._qsg._bce
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_6408.field_3123.method_3433(arg0.field_2000[--arg0.field_2001], false, false);
};
