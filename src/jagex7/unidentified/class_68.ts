import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.ccu.a
let field_6568: {
    // 855 obf: bootstrap._bwq
    field_1322: {
        method_2485(): {
            method_3550(arg1: number): number;
            method_3551(arg1: number): number;
            method_3552(arg1: number): number;
            method_3553(arg1: number): number;
            method_3554(arg1: number): number;
        };
    };
};

// 855 obf: bootstrap.ccu.b
// 855 obf: bootstrap.ccu
export const class_68: {
    method_1(arg0: {
        // 855 obf: bootstrap._bwq
        field_1322: {
            method_2485(): {
                method_3550(arg1: number): number;
                method_3551(arg1: number): number;
                method_3552(arg1: number): number;
                method_3553(arg1: number): number;
                method_3554(arg1: number): number;
            };
        };
    }): void;
} = {
    // 855 obf: bootstrap.ccu.c
    // 855 obf: bootstrap.ccu._bg
    method_1(arg0: {
        // 855 obf: bootstrap._bwq
        field_1322: {
            method_2485(): {
                method_3550(arg1: number): number;
                method_3551(arg1: number): number;
                method_3552(arg1: number): number;
                method_3553(arg1: number): number;
                method_3554(arg1: number): number;
            };
        };
    }) {
        field_6568 = arg0;
    }
};

// 855 obf: bootstrap.cbk._sib._bbz
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6568.field_1322.method_2485().method_3551(var1);
};

// 855 obf: bootstrap.cbk._sid._bbz
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6568.field_1322.method_2485().method_3552(var1);
};

// 855 obf: bootstrap.cbk._sif._bbz
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6568.field_1322.method_2485().method_3550(var1);
};

// 855 obf: bootstrap.cbk._sih._bbz
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6568.field_1322.method_2485().method_3554(var1);
};

// 855 obf: bootstrap.cbk._sij._bbz
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6568.field_1322.method_2485().method_3553(var1);
};
