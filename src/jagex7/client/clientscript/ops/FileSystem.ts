import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.qa.a
let field_4630: {
    // 858 obf: bootstrap._cqp
    field_2144: {
        method_2178(): number;
    };
};

// 858 obf: bootstrap.qa.b
// 858 obf: bootstrap.qa
export const FileSystem: {
    method_7(arg0: {
        // 858 obf: bootstrap._cqp
        field_2144: {
            method_2178(): number;
        };
    }): void;
} = {
    // 858 obf: bootstrap.qa.c
    // 858 obf: bootstrap.qa._bf
    method_7(arg0: {
        // 858 obf: bootstrap._cqp
        field_2144: {
            method_2178(): number;
        };
    }) {
        field_4630 = arg0;
    }
};

// 858 obf: bootstrap.bli._tln._bcc
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4630.field_2144.method_2178();
};
