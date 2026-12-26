import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.ge.a
let field_6389: {
    // 855 obf: bootstrap._cpr
    field_3615: {
        method_3690(): number;
    };
};

// 855 obf: bootstrap.ge.b
// 855 obf: bootstrap.ge
export const FileSystem: {
    method_1(arg0: {
        // 855 obf: bootstrap._cpr
        field_3615: {
            method_3690(): number;
        };
    }): void;
} = {
    // 855 obf: bootstrap.ge.c
    // 855 obf: bootstrap.ge._bg
    method_1(arg0: {
        // 855 obf: bootstrap._cpr
        field_3615: {
            method_3690(): number;
        };
    }) {
        field_6389 = arg0;
    }
};

// 855 obf: bootstrap.cbk._tmc._bbz
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6389.field_3615.method_3690();
};
