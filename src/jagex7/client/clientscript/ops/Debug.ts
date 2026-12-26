import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.ff.a
let field_6029: {
    // 789 obf: bootstrap._cnw
    field_3249: typeof RS2ClientConsole;
};

// 789 obf: bootstrap.ff.b
// 789 obf: bootstrap.ff
export const Debug: {
    method_27(arg0: {
        // 789 obf: bootstrap._cnw
        field_3249: typeof RS2ClientConsole;
    }): void;
} = {
    // 789 obf: bootstrap.ff.c
    // 789 obf: bootstrap.ff._bi
    method_27(arg0: {
        // 789 obf: bootstrap._cnw
        field_3249: typeof RS2ClientConsole;
    }) {
        field_6029 = arg0;
    }
};

// 789 obf: bootstrap.ww._rat._bbn
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.field_2156;
    }
};

// 789 obf: bootstrap.ww._ray._bbn
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_6029.field_3249.method_3155(arg0.field_2155[--arg0.field_2156], false, false);
};
