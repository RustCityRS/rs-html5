import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bob.a
let field_6723: {
    // 822 obf: bootstrap._bwx
    field_1612: {
        method_3030(): {
            method_2321(arg1: number): number;
            method_2322(arg1: number): number;
            method_2323(arg1: number): number;
            method_2324(arg1: number): number;
            method_2325(arg1: number): number;
        };
    };
};

// 822 obf: bootstrap.bob.b
// 822 obf: bootstrap.bob
export const class_43: {
    method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: {
            method_3030(): {
                method_2321(arg1: number): number;
                method_2322(arg1: number): number;
                method_2323(arg1: number): number;
                method_2324(arg1: number): number;
                method_2325(arg1: number): number;
            };
        };
    }): void;
} = {
    // 822 obf: bootstrap.bob.c
    // 822 obf: bootstrap.bob._bg
    method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: {
            method_3030(): {
                method_2321(arg1: number): number;
                method_2322(arg1: number): number;
                method_2323(arg1: number): number;
                method_2324(arg1: number): number;
                method_2325(arg1: number): number;
            };
        };
    }) {
        field_6723 = arg0;
    }
};

// 822 obf: bootstrap.wt._ryn._bcg
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6723.field_1612.method_3030().method_2322(var1);
};

// 822 obf: bootstrap.wt._ryp._bcg
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6723.field_1612.method_3030().method_2323(var1);
};

// 822 obf: bootstrap.wt._ryq._bcg
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6723.field_1612.method_3030().method_2321(var1);
};

// 822 obf: bootstrap.wt._ryr._bcg
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6723.field_1612.method_3030().method_2325(var1);
};

// 822 obf: bootstrap.wt._rys._bcg
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6723.field_1612.method_3030().method_2324(var1);
};
