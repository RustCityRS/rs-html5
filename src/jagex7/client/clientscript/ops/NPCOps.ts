import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.sx.a
// 855 obf: bootstrap.sx
export const NPCOps = {};

// 855 obf: bootstrap.cbk._tji._bbz
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._sx
        field_3005: { method_3401: (arg0: number) => number; method_3402: (arg0: number) => number };
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = arg0.field_3005;
    const var3 = var2.method_3401(var1);
    const var4 = var2.method_3402(var1);
    arg0.field_2758[arg0.field_2759++] = var3;
    arg0.field_2758[arg0.field_2759++] = var4;
};

// 855 obf: bootstrap.cbk._tja._bbz
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_1346: () => unknown };
    }
) => {
    const var1 = arg0.field_3005;
    let var2 = var1.method_1346();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { method_3393: () => unknown }).method_3393() !== undefined) {
        var2 = (var2 as typeof var2 & { method_3393: () => unknown }).method_3393();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.field_2760[arg0.field_2761++] = var3;
};

// 855 obf: bootstrap.cbk._tjb._bbz
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_1344: () => number };
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.field_3005;
    arg0.field_2758[arg0.field_2759++] = var1.method_1344();
};

// 855 obf: bootstrap.cbk._tjj._bbz
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_1346: () => { method_1347: () => boolean } };
    }
) => {
    const var1 = arg0.field_3005;
    let var2 = false;
    const var3 = var1.method_1346();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.method_1347();
    }
    arg0.field_2758[arg0.field_2759++] = var2 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._tjl._bbz
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: { method_1346: () => unknown };
    }
) => {
    const var1 = arg0.field_3005;
    const var2 = var1.method_1346();
    if (var2 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = var2 === undefined ? 0 : 1;
};

// 855 obf: bootstrap.cbk._tjo._bbz
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._sx
        field_3005: { method_3261: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.field_3005.method_3261();
};
