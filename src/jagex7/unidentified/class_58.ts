import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bmf.a
let field_6236: {
    // 789 obf: bootstrap._bxb
    field_1482: {
        method_2822(): {
            method_2766(arg1: number): number;
            method_2767(arg1: number): number;
            method_2399(arg1: number): number;
            method_2768(arg1: number): number;
            method_2769(arg1: number): number;
        };
    };
};

// 789 obf: bootstrap.bmf.b
// 789 obf: bootstrap.bmf
export const class_58: {
    method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: {
            method_2822(): {
                method_2766(arg1: number): number;
                method_2767(arg1: number): number;
                method_2399(arg1: number): number;
                method_2768(arg1: number): number;
                method_2769(arg1: number): number;
            };
        };
    }): void;
} = {
    // 789 obf: bootstrap.bmf.c
    // 789 obf: bootstrap.bmf._bi
    method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: {
            method_2822(): {
                method_2766(arg1: number): number;
                method_2767(arg1: number): number;
                method_2399(arg1: number): number;
                method_2768(arg1: number): number;
                method_2769(arg1: number): number;
            };
        };
    }) {
        field_6236 = arg0;
    }
};

// 789 obf: bootstrap.ww._roa._bbn
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6236.field_1482.method_2822().method_2767(var1);
};

// 789 obf: bootstrap.ww._rob._bbn
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6236.field_1482.method_2822().method_2399(var1);
};

// 789 obf: bootstrap.ww._rod._bbn
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6236.field_1482.method_2822().method_2766(var1);
};

// 789 obf: bootstrap.ww._rof._bbn
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6236.field_1482.method_2822().method_2769(var1);
};

// 789 obf: bootstrap.ww._roh._bbn
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_6236.field_1482.method_2822().method_2768(var1);
};
