import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bzo.a
let field_4579: {
    // 858 obf: bootstrap._bxu
    field_1434: {
        getPlayerStats(): {
            getActualStatBaseLevel(arg1: number): number;
            getActualStatXP(arg1: number): number;
            getStatBaseLevel(arg1: number): number;
            getStatLevel(arg1: number): number;
            getStatVisibleXP(arg1: number): number;
        };
    };
};

// 858 obf: bootstrap.bzo.b
// 858 obf: bootstrap.bzo
export const Stats: {
    method_7(arg0: {
        // 858 obf: bootstrap._bxu
        field_1434: {
            getPlayerStats(): {
                getActualStatBaseLevel(arg1: number): number;
                getActualStatXP(arg1: number): number;
                getStatBaseLevel(arg1: number): number;
                getStatLevel(arg1: number): number;
                getStatVisibleXP(arg1: number): number;
            };
        };
    }): void;
} = {
    // 858 obf: bootstrap.bzo.c
    // 858 obf: bootstrap.bzo._bf
    method_7(arg0: {
        // 858 obf: bootstrap._bxu
        field_1434: {
            getPlayerStats(): {
                getActualStatBaseLevel(arg1: number): number;
                getActualStatXP(arg1: number): number;
                getStatBaseLevel(arg1: number): number;
                getStatLevel(arg1: number): number;
                getStatVisibleXP(arg1: number): number;
            };
        };
    }) {
        field_4579 = arg0;
    }
};

// 858 obf: bootstrap.bli._sgx._bcc
ClientScriptOpCode._stat.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4579.field_1434.getPlayerStats().getStatLevel(var1);
};

// 858 obf: bootstrap.bli._sgz._bcc
ClientScriptOpCode._stat_base.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4579.field_1434.getPlayerStats().getStatBaseLevel(var1);
};

// 858 obf: bootstrap.bli._sha._bcc
ClientScriptOpCode._stat_visible_xp.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4579.field_1434.getPlayerStats().getStatVisibleXP(var1);
};

// 858 obf: bootstrap.bli._shb._bcc
ClientScriptOpCode._stat_base_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4579.field_1434.getPlayerStats().getActualStatBaseLevel(var1);
};

// 858 obf: bootstrap.bli._shd._bcc
ClientScriptOpCode._stat_visible_xp_actual.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4579.field_1434.getPlayerStats().getActualStatXP(var1);
};
