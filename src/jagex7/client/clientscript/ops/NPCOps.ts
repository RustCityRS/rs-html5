import type { NPCEntity } from '../../scene/entities/NPCEntity';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bgy.a
// 858 obf: bootstrap.bgy
export const NPCOps = {};

// 858 obf: bootstrap.bli._tiw._bcc
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: NPCEntity;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = arg0.field_1931;
    const var3 = var2.method_2579(var1);
    const var4 = var2.method_2580(var1);
    arg0.intStack[arg0.intStackPointer++] = var3;
    arg0.intStack[arg0.intStackPointer++] = var4;
};

// 858 obf: bootstrap.bli._tin._bcc
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { method_2581: () => unknown };
    }
) => {
    const var1 = arg0.field_1931;
    let var2 = var1.method_2581();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { getMultiNPC: () => unknown }).getMultiNPC() !== undefined) {
        var2 = (var2 as typeof var2 & { getMultiNPC: () => unknown }).getMultiNPC();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.objectStack[arg0.objectStackPointer++] = var3;
};

// 858 obf: bootstrap.bli._tip._bcc
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { getVisLevel: () => number };
    }
): void => {
    const var1 = arg0.field_1931;
    arg0.intStack[arg0.intStackPointer++] = var1.getVisLevel();
};

// 858 obf: bootstrap.bli._tiy._bcc
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { method_2581: () => { getActive: () => boolean } };
    }
) => {
    const var1 = arg0.field_1931;
    let var2 = false;
    const var3 = var1.method_2581();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.getActive();
    }
    arg0.intStack[arg0.intStackPointer++] = var2 ? 1 : 0;
};

// 858 obf: bootstrap.bli._tiz._bcc
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { method_2581: () => unknown };
    }
) => {
    const var1 = arg0.field_1931;
    const var2 = var1.method_2581();
    if (var2 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = var2 === undefined ? 0 : 1;
};

// 858 obf: bootstrap.bli._tjb._bcc
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { method_2436: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.field_1931.method_2436();
};
