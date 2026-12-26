import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.fe.a
// 822 obf: bootstrap.fe
export const NPCOps = {};

// 822 obf: bootstrap.wt._szn._bcg
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._sm
        field_3723: { method_3462: (arg0: number) => number; method_3463: (arg0: number) => number };
    }
): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = arg0.field_3723;
    const var3 = var2.method_3462(var1);
    const var4 = var2.method_3463(var1);
    arg0.field_2679[arg0.field_2680++] = var3;
    arg0.field_2679[arg0.field_2680++] = var4;
};

// 822 obf: bootstrap.wt._szc._bcg
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_2978: () => unknown };
    }
) => {
    const var1 = arg0.field_3723;
    let var2 = var1.method_2978();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { method_2450: () => unknown }).method_2450() !== undefined) {
        var2 = (var2 as typeof var2 & { method_2450: () => unknown }).method_2450();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.field_2681[arg0.field_2682++] = var3;
};

// 822 obf: bootstrap.wt._sze._bcg
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_2425: () => number };
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.field_3723;
    arg0.field_2679[arg0.field_2680++] = var1.method_2425();
};

// 822 obf: bootstrap.wt._szp._bcg
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_2978: () => { method_2006: () => boolean } };
    }
) => {
    const var1 = arg0.field_3723;
    let var2 = false;
    const var3 = var1.method_2978();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.method_2006();
    }
    arg0.field_2679[arg0.field_2680++] = var2 ? 1 : 0;
};

// 822 obf: bootstrap.wt._szr._bcg
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: { method_2978: () => unknown };
    }
) => {
    const var1 = arg0.field_3723;
    const var2 = var1.method_2978();
    if (var2 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = var2 === undefined ? 0 : 1;
};

// 822 obf: bootstrap.wt._szu._bcg
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._sm
        field_3723: { method_3091: () => number };
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.field_3723.method_3091();
};
