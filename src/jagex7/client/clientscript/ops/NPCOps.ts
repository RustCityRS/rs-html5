import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bcq.a
// 783 obf: bootstrap.bcq
export const NPCOps = {};

// 783 obf: bootstrap.bfl._sgv._bbq
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sn
        field_1695: { method_3495: (arg0: number) => number; method_3496: (arg0: number) => number };
    }
): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = arg0.field_1695;
    const var3 = var2.method_3495(var1);
    const var4 = var2.method_3496(var1);
    arg0.field_822[arg0.field_823++] = var3;
    arg0.field_822[arg0.field_823++] = var4;
};

// 783 obf: bootstrap.bfl._sgj._bbq
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2283: () => unknown };
    }
) => {
    const var1 = arg0.field_1695;
    let var2 = var1.method_2283();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { method_1882: () => unknown }).method_1882() !== undefined) {
        var2 = (var2 as typeof var2 & { method_1882: () => unknown }).method_1882();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.field_824[arg0.field_825++] = var3;
};

// 783 obf: bootstrap.bfl._sgl._bbq
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_1848: () => number };
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = arg0.field_1695;
    arg0.field_822[arg0.field_823++] = var1.method_1848();
};

// 783 obf: bootstrap.bfl._sgx._bbq
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2283: () => { method_1864: () => boolean } };
    }
) => {
    const var1 = arg0.field_1695;
    let var2 = false;
    const var3 = var1.method_2283();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.method_1864();
    }
    arg0.field_822[arg0.field_823++] = var2 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._sgy._bbq
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: { method_2283: () => unknown };
    }
) => {
    const var1 = arg0.field_1695;
    const var2 = var1.method_2283();
    if (var2 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = var2 === undefined ? 0 : 1;
};

// 783 obf: bootstrap.bfl._shb._bbq
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._sn
        field_1695: { method_3497: () => number };
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_1695.method_3497();
};
