import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.boa.a
let field_6491: {
    // 855 obf: bootstrap._cny
    field_1578: typeof RS2ClientConsole;
};

// 855 obf: bootstrap.boa.b
// 855 obf: bootstrap.boa
export const Debug: {
    method_1(arg0: {
        // 855 obf: bootstrap._cny
        field_1578: typeof RS2ClientConsole;
    }): void;
} = {
    // 855 obf: bootstrap.boa.c
    // 855 obf: bootstrap.boa._bg
    method_1(arg0: {
        // 855 obf: bootstrap._cny
        field_1578: typeof RS2ClientConsole;
    }) {
        field_6491 = arg0;
    }
};

// 855 obf: bootstrap.cbk._rue._bbz
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.field_2761;
    }
};

// 855 obf: bootstrap.cbk._ruk._bbz
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_6491.field_1578.method_3350(arg0.field_2760[--arg0.field_2761], false, false);
};
