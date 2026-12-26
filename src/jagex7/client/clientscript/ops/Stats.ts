import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.ru.a
let field_6035: {
    // 780 obf: bootstrap._bwp
    field_1459: {
        method_3361(): {
            method_3362(arg1: number): number;
            method_3363(arg1: number): number;
            method_2097(arg1: number): number;
            method_3364(arg1: number): number;
            method_3365(arg1: number): number;
        };
    };
};

// 780 obf: bootstrap.ru.b
// 780 obf: bootstrap.ru
export const Stats: {
    method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: {
            method_3361(): {
                method_3362(arg1: number): number;
                method_3363(arg1: number): number;
                method_2097(arg1: number): number;
                method_3364(arg1: number): number;
                method_3365(arg1: number): number;
            };
        };
    }): void;
} = {
    // 780 obf: bootstrap.ru.c
    // 780 obf: bootstrap.ru._bi
    method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: {
            method_3361(): {
                method_3362(arg1: number): number;
                method_3363(arg1: number): number;
                method_2097(arg1: number): number;
                method_3364(arg1: number): number;
                method_3365(arg1: number): number;
            };
        };
    }) {
        field_6035 = arg0;
    }
};

// 780 obf: bootstrap.bfm._rfd._bce
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6035.field_1459.method_3361().method_3363(var1);
};

// 780 obf: bootstrap.bfm._rff._bce
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6035.field_1459.method_3361().method_2097(var1);
};

// 780 obf: bootstrap.bfm._rfg._bce
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6035.field_1459.method_3361().method_3362(var1);
};

// 780 obf: bootstrap.bfm._rfi._bce
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6035.field_1459.method_3361().method_3365(var1);
};

// 780 obf: bootstrap.bfm._rfj._bce
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_6035.field_1459.method_3361().method_3364(var1);
};
