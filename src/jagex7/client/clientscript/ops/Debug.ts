import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bcg.a
let field_4565: {
    // 858 obf: bootstrap._cpg
    console: typeof RS2ClientConsole;
};

// 858 obf: bootstrap.bcg.b
// 858 obf: bootstrap.bcg
export const Debug: {
    method_7(arg0: {
        // 858 obf: bootstrap._cpg
        console: typeof RS2ClientConsole;
    }): void;
} = {
    // 858 obf: bootstrap.bcg.c
    // 858 obf: bootstrap.bcg._bf
    method_7(arg0: {
        // 858 obf: bootstrap._cpg
        console: typeof RS2ClientConsole;
    }) {
        field_4565 = arg0;
    }
};

// 858 obf: bootstrap.bli._rtc._bcc
ClientScriptOpCode._writeconsole.execute = (arg0: ClientScriptState): void => {
    {
        --arg0.objectStackPointer;
    }
};

// 858 obf: bootstrap.bli._rtk._bcc
ClientScriptOpCode._docheat.execute = (arg0: ClientScriptState<string>): void => {
    field_4565.console.executeCommand(arg0.objectStack[--arg0.objectStackPointer], false, false);
};
