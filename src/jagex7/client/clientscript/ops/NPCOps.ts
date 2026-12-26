import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bqi.a
// 789 obf: bootstrap.bqi
export const NPCOps = {};

// 789 obf: bootstrap.ww._sqd._bbn
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._sk
        field_3814: { method_3608: (arg0: number) => number; method_3609: (arg0: number) => number };
    }
): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = arg0.field_3814;
    const var3 = var2.method_3608(var1);
    const var4 = var2.method_3609(var1);
    arg0.field_2153[arg0.field_2154++] = var3;
    arg0.field_2153[arg0.field_2154++] = var4;
};

// 789 obf: bootstrap.ww._sps._bbn
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_3610: () => unknown };
    }
) => {
    const var1 = arg0.field_3814;
    let var2 = var1.method_3610();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { method_3612: () => unknown }).method_3612() !== undefined) {
        var2 = (var2 as typeof var2 & { method_3612: () => unknown }).method_3612();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.field_2155[arg0.field_2156++] = var3;
};

// 789 obf: bootstrap.ww._spt._bbn
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_3611: () => number };
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.field_3814;
    arg0.field_2153[arg0.field_2154++] = var1.method_3611();
};

// 789 obf: bootstrap.ww._sqf._bbn
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_3610: () => { method_1942: () => boolean } };
    }
) => {
    const var1 = arg0.field_3814;
    let var2 = false;
    const var3 = var1.method_3610();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.method_1942();
    }
    arg0.field_2153[arg0.field_2154++] = var2 ? 1 : 0;
};

// 789 obf: bootstrap.ww._sqh._bbn
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: { method_3610: () => unknown };
    }
) => {
    const var1 = arg0.field_3814;
    const var2 = var1.method_3610();
    if (var2 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = var2 === undefined ? 0 : 1;
};

// 789 obf: bootstrap.ww._sqk._bbn
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._sk
        field_3814: { method_3412: () => number };
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_3814.method_3412();
};
