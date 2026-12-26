import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bzg.a
// 780 obf: bootstrap.bzg
export const NPCOps = {};

// 780 obf: bootstrap.bfm._sgb._bce
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._sk
        field_3540: { method_3064: (arg0: number) => number; method_3065: (arg0: number) => number };
    }
): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = arg0.field_3540;
    const var3 = var2.method_3064(var1);
    const var4 = var2.method_3065(var1);
    arg0.field_1998[arg0.field_1999++] = var3;
    arg0.field_1998[arg0.field_1999++] = var4;
};

// 780 obf: bootstrap.bfm._sfr._bce
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_3062: () => unknown };
    }
) => {
    const var1 = arg0.field_3540;
    let var2 = var1.method_3062();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { method_2189: () => unknown }).method_2189() !== undefined) {
        var2 = (var2 as typeof var2 & { method_2189: () => unknown }).method_2189();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.field_2000[arg0.field_2001++] = var3;
};

// 780 obf: bootstrap.bfm._sft._bce
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_2172: () => number };
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = arg0.field_3540;
    arg0.field_1998[arg0.field_1999++] = var1.method_2172();
};

// 780 obf: bootstrap.bfm._sgd._bce
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_3062: () => { method_1936: () => boolean } };
    }
) => {
    const var1 = arg0.field_3540;
    let var2 = false;
    const var3 = var1.method_3062();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.method_1936();
    }
    arg0.field_1998[arg0.field_1999++] = var2 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._sgf._bce
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_3062: () => unknown };
    }
) => {
    const var1 = arg0.field_3540;
    const var2 = var1.method_3062();
    if (var2 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = var2 === undefined ? 0 : 1;
};

// 780 obf: bootstrap.bfm._sgj._bce
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._sk
        field_3540: { method_2685: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3540.method_2685();
};
