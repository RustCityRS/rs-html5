import type { NPCEntity } from '../../scene/entities/NPCEntity';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.wq.a
// 831 obf: bootstrap.wq
export const NPCOps = {};

// 831 obf: bootstrap.re._tjd._bcq
ClientScriptOpCode._get_npc_stat.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._th
        field_3417: NPCEntity;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = arg0.field_3417;
    const var3 = var2.method_3649(var1);
    const var4 = var2.method_3650(var1);
    arg0.field_639[arg0.field_640++] = var3;
    arg0.field_639[arg0.field_640++] = var4;
};

// 831 obf: bootstrap.re._tis._bcq
ClientScriptOpCode._get_npc_name.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_3257: () => unknown };
    }
) => {
    const var1 = arg0.field_3417;
    let var2 = var1.method_3257();
    if (var2 === null) {
        return true;
    }
    let var3 = (var2 as typeof var2 & { getName: () => string }).getName();
    if ((var2 as typeof var2 & { method_2658: () => unknown }).method_2658() !== undefined) {
        var2 = (var2 as typeof var2 & { method_2658: () => unknown }).method_2658();
        if (var2 === undefined) {
            var3 = '';
        } else {
            var3 = (var2 as typeof var2 & { getName: () => string }).getName();
        }
    }
    if (var3 === undefined) {
        var3 = '';
    }
    arg0.field_641[arg0.field_642++] = var3;
};

// 831 obf: bootstrap.re._tiu._bcq
ClientScriptOpCode._get_npc_vislevel.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_2628: () => number };
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.field_3417;
    arg0.field_639[arg0.field_640++] = var1.method_2628();
};

// 831 obf: bootstrap.re._tjf._bcq
ClientScriptOpCode._is_npc_active.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_3257: () => { method_2472: () => boolean } };
    }
) => {
    const var1 = arg0.field_3417;
    let var2 = false;
    const var3 = var1.method_3257();
    if (var3 === null) {
        return true;
    }
    if (var3 !== undefined) {
        var2 = var3.method_2472();
    }
    arg0.field_639[arg0.field_640++] = var2 ? 1 : 0;
};

// 831 obf: bootstrap.re._tjh._bcq
ClientScriptOpCode._is_npc_visible.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: { method_3257: () => unknown };
    }
) => {
    const var1 = arg0.field_3417;
    const var2 = var1.method_3257();
    if (var2 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = var2 === undefined ? 0 : 1;
};

// 831 obf: bootstrap.re._tjk._bcq
ClientScriptOpCode._npc_type.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._th
        field_3417: { method_3643: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.field_3417.method_3643();
};
