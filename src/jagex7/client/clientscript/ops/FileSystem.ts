import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.qj.a
let field_5943: {
    // 854 obf: bootstrap._cqi
    field_3211: {
        method_2519(): number;
    };
};

// 854 obf: bootstrap.qj.b
// 854 obf: bootstrap.qj
export const FileSystem: {
    method_1(arg0: {
        // 854 obf: bootstrap._cqi
        field_3211: {
            method_2519(): number;
        };
    }): void;
} = {
    // 854 obf: bootstrap.qj.c
    // 854 obf: bootstrap.qj._bg
    method_1(arg0: {
        // 854 obf: bootstrap._cqi
        field_3211: {
            method_2519(): number;
        };
    }) {
        field_5943 = arg0;
    }
};

// 854 obf: bootstrap.zv._tmu._bcb
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5943.field_3211.method_2519();
};
