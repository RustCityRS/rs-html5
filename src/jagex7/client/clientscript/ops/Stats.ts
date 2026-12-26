import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.vi.a
let field_6553: {
    // 831 obf: bootstrap._bxs
    field_2119: {
        method_3569(): {
            method_2723(arg1: number): number;
            method_2724(arg1: number): number;
            method_2725(arg1: number): number;
            method_2726(arg1: number): number;
            method_2727(arg1: number): number;
        };
    };
};

// 831 obf: bootstrap.vi.b
// 831 obf: bootstrap.vi
export const Stats: {
    method_21(arg0: {
        // 831 obf: bootstrap._bxs
        field_2119: {
            method_3569(): {
                method_2723(arg1: number): number;
                method_2724(arg1: number): number;
                method_2725(arg1: number): number;
                method_2726(arg1: number): number;
                method_2727(arg1: number): number;
            };
        };
    }): void;
} = {
    // 831 obf: bootstrap.vi.c
    // 831 obf: bootstrap.vi._bg
    method_21(arg0: {
        // 831 obf: bootstrap._bxs
        field_2119: {
            method_3569(): {
                method_2723(arg1: number): number;
                method_2724(arg1: number): number;
                method_2725(arg1: number): number;
                method_2726(arg1: number): number;
                method_2727(arg1: number): number;
            };
        };
    }) {
        field_6553 = arg0;
    }
};

// 831 obf: bootstrap.re._shl._bcq
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6553.field_2119.method_3569().method_2724(var1);
};

// 831 obf: bootstrap.re._shm._bcq
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6553.field_2119.method_3569().method_2725(var1);
};

// 831 obf: bootstrap.re._shn._bcq
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6553.field_2119.method_3569().method_2723(var1);
};

// 831 obf: bootstrap.re._shp._bcq
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6553.field_2119.method_3569().method_2727(var1);
};

// 831 obf: bootstrap.re._shr._bcq
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_6553.field_2119.method_3569().method_2726(var1);
};
