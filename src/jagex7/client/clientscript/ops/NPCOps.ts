import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bgk.a
// 854 obf: bootstrap.bgk
export const NPCOps = {};

// 854 obf: bootstrap.zv._tkh._bcb
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._sv
        field_2930: { method_3671: (arg0: number) => number; method_3672: (arg0: number) => number };
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = arg0.field_2930;
    const var3 = var2.method_3671(var1);
    const var4 = var2.method_3672(var1);
    arg0.field_2643[arg0.field_2644++] = var3;
    arg0.field_2643[arg0.field_2644++] = var4;
};

// 854 obf: bootstrap.zv._tjx._bcb
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_2114: () => unknown };
    }
) => {
    const var1 = arg0.field_2930;
    let var2 = var1.method_2114();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { method_2060: () => unknown }).method_2060() !== undefined) {
        var2 = (var2 as typeof var2 & { method_2060: () => unknown }).method_2060();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.field_2645[arg0.field_2646++] = var3;
};

// 854 obf: bootstrap.zv._tjz._bcb
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_2030: () => number };
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.field_2930;
    arg0.field_2643[arg0.field_2644++] = var1.method_2030();
};

// 854 obf: bootstrap.zv._tki._bcb
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_2114: () => { method_1557: () => boolean } };
    }
) => {
    const var1 = arg0.field_2930;
    let var2 = false;
    const var3 = var1.method_2114();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.method_1557();
    }
    arg0.field_2643[arg0.field_2644++] = var2 ? 1 : 0;
};

// 854 obf: bootstrap.zv._tkj._bcb
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: { method_2114: () => unknown };
    }
) => {
    const var1 = arg0.field_2930;
    const var2 = var1.method_2114();
    if (var2 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = var2 === undefined ? 0 : 1;
};

// 854 obf: bootstrap.zv._tkm._bcb
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._sv
        field_2930: { method_3525: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.field_2930.method_3525();
};
