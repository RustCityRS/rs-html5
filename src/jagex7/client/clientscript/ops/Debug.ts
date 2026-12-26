import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bxc.a
let field_6691: {
    // 783 obf: bootstrap._cmw
    field_3050: typeof RS2ClientConsole;
};

// 783 obf: bootstrap.bxc.b
// 783 obf: bootstrap.bxc
export const Debug: {
    method_1(arg0: {
        // 783 obf: bootstrap._cmw
        field_3050: typeof RS2ClientConsole;
    }): void;
} = {
    // 783 obf: bootstrap.bxc.c
    // 783 obf: bootstrap.bxc._bg
    method_1(arg0: {
        // 783 obf: bootstrap._cmw
        field_3050: typeof RS2ClientConsole;
    }) {
        field_6691 = arg0;
    }
};

// 783 obf: bootstrap.bfl._qsk._bbq
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.field_825;
    }
};

// 783 obf: bootstrap.bfl._qsr._bbq
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_6691.field_3050.method_2263(arg0.field_824[--arg0.field_825], false, false);
};
