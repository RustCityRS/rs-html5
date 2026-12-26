import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bwd.a
let field_6597: {
    // 783 obf: bootstrap._bwm
    field_1693: {
        method_1921(): {
            method_2655(arg1: number): number;
            method_2656(arg1: number): number;
            method_2657(arg1: number): number;
            method_2658(arg1: number): number;
            method_2659(arg1: number): number;
        };
    };
};

// 783 obf: bootstrap.bwd.b
// 783 obf: bootstrap.bwd
export const class_79: {
    method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: {
            method_1921(): {
                method_2655(arg1: number): number;
                method_2656(arg1: number): number;
                method_2657(arg1: number): number;
                method_2658(arg1: number): number;
                method_2659(arg1: number): number;
            };
        };
    }): void;
} = {
    // 783 obf: bootstrap.bwd.c
    // 783 obf: bootstrap.bwd._bg
    method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: {
            method_1921(): {
                method_2655(arg1: number): number;
                method_2656(arg1: number): number;
                method_2657(arg1: number): number;
                method_2658(arg1: number): number;
                method_2659(arg1: number): number;
            };
        };
    }) {
        field_6597 = arg0;
    }
};

// 783 obf: bootstrap.bfl._rgh._bbq
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6597.field_1693.method_1921().method_2656(var1);
};

// 783 obf: bootstrap.bfl._rgi._bbq
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6597.field_1693.method_1921().method_2657(var1);
};

// 783 obf: bootstrap.bfl._rgk._bbq
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6597.field_1693.method_1921().method_2655(var1);
};

// 783 obf: bootstrap.bfl._rgl._bbq
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6597.field_1693.method_1921().method_2659(var1);
};

// 783 obf: bootstrap.bfl._rgm._bbq
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6597.field_1693.method_1921().method_2658(var1);
};
