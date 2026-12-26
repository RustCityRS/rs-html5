import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.ml.a
let field_6715: {
    // 822 obf: bootstrap._coi
    field_3352: typeof RS2ClientConsole;
};

// 822 obf: bootstrap.ml.b
// 822 obf: bootstrap.ml
export const Debug: {
    method_1(arg0: {
        // 822 obf: bootstrap._coi
        field_3352: typeof RS2ClientConsole;
    }): void;
} = {
    // 822 obf: bootstrap.ml.c
    // 822 obf: bootstrap.ml._bg
    method_1(arg0: {
        // 822 obf: bootstrap._coi
        field_3352: typeof RS2ClientConsole;
    }) {
        field_6715 = arg0;
    }
};

// 822 obf: bootstrap.wt._rkm._bcg
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.field_2682;
    }
};

// 822 obf: bootstrap.wt._rkv._bcg
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_6715.field_3352.method_2181(arg0.field_2681[--arg0.field_2682], false, false);
};
