import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.biq.a
let field_6161: {
    // 854 obf: bootstrap._bwz
    field_2329: {
        method_2992(): {
            method_2959(arg1: number): number;
            method_2960(arg1: number): number;
            method_2961(arg1: number): number;
            method_2962(arg1: number): number;
            method_2963(arg1: number): number;
        };
    };
};

// 854 obf: bootstrap.biq.b
// 854 obf: bootstrap.biq
export const class_25: {
    method_1(arg0: {
        // 854 obf: bootstrap._bwz
        field_2329: {
            method_2992(): {
                method_2959(arg1: number): number;
                method_2960(arg1: number): number;
                method_2961(arg1: number): number;
                method_2962(arg1: number): number;
                method_2963(arg1: number): number;
            };
        };
    }): void;
} = {
    // 854 obf: bootstrap.biq.c
    // 854 obf: bootstrap.biq._bg
    method_1(arg0: {
        // 854 obf: bootstrap._bwz
        field_2329: {
            method_2992(): {
                method_2959(arg1: number): number;
                method_2960(arg1: number): number;
                method_2961(arg1: number): number;
                method_2962(arg1: number): number;
                method_2963(arg1: number): number;
            };
        };
    }) {
        field_6161 = arg0;
    }
};

// 854 obf: bootstrap.zv._sip._bcb
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6161.field_2329.method_2992().method_2960(var1);
};

// 854 obf: bootstrap.zv._sir._bcb
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6161.field_2329.method_2992().method_2961(var1);
};

// 854 obf: bootstrap.zv._sis._bcb
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6161.field_2329.method_2992().method_2959(var1);
};

// 854 obf: bootstrap.zv._siu._bcb
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6161.field_2329.method_2992().method_2963(var1);
};

// 854 obf: bootstrap.zv._siw._bcb
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_6161.field_2329.method_2992().method_2962(var1);
};
