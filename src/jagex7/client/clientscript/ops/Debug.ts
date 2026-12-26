import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.uj.a
let field_6949: {
    // 831 obf: bootstrap._cpe
    field_4056: typeof RS2ClientConsole;
};

// 831 obf: bootstrap.uj.b
// 831 obf: bootstrap.uj
export const Debug: {
    method_21(arg0: {
        // 831 obf: bootstrap._cpe
        field_4056: typeof RS2ClientConsole;
    }): void;
} = {
    // 831 obf: bootstrap.uj.c
    // 831 obf: bootstrap.uj._bg
    method_21(arg0: {
        // 831 obf: bootstrap._cpe
        field_4056: typeof RS2ClientConsole;
    }) {
        field_6949 = arg0;
    }
};

// 831 obf: bootstrap.re._rto._bcq
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.field_642;
    }
};

// 831 obf: bootstrap.re._rtx._bcq
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_6949.field_4056.method_3703(arg0.field_641[--arg0.field_642], false, false);
};
