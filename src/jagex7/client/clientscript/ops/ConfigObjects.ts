import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bca.c
let method_3901: (arg0: string, arg1: boolean) => number;

// 858 obf: bootstrap.bca.a
let field_4549: unknown;
// 858 obf: bootstrap.bca.i
let field_4550: typeof ConfigProvider;
// 858 obf: bootstrap.bca.j
let field_4551: typeof GameStateManager;

// 858 obf: bootstrap.bca.h
// 858 obf: bootstrap.bca
export class ConfigObjects {
    private constructor() {}

    // 858 obf: bootstrap.bca._bf
    static method_7(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_4549 = arg0;
        field_4550 = arg1;
        field_4551 = arg2;
    }
}

// 858 obf: bootstrap.bca.g
const method_3902 = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4550.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
    }
    return var2;
};

// 858 obf: bootstrap.bli._sss._bcc
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.objectStack[arg0.objectStackPointer++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 858 obf: bootstrap.bli._sst._bcc
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4550.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { getGroundOps: () => string[] }).getGroundOps();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.objectStack[arg0.objectStackPointer++] = var4[var2 - 1];
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._ssu._bcc
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4550.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { getInventoryOps: () => string[] }).getInventoryOps();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.objectStack[arg0.objectStackPointer++] = var4[var2 - 1];
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._ssw._bcc
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getCost: () => number }).getCost();
};

// 858 obf: bootstrap.bli._ssx._bcc
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getStackable: () => number }).getStackable() === 1 ? 1 : 0;
};

// 858 obf: bootstrap.bli._std._bcc
ClientScriptOpCode._oc_cert.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { getCertTemplate: () => number }).getCertTemplate() === -1 && (var1 as typeof var1 & { getCertLink: () => number }).getCertLink() >= 0) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getCertLink: () => number }).getCertLink();
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 858 obf: bootstrap.bli._stf._bcc
ClientScriptOpCode._oc_uncert.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { getCertTemplate: () => number }).getCertTemplate() >= 0 && (var1 as typeof var1 & { getCertLink: () => number }).getCertLink() >= 0) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getCertLink: () => number }).getCertLink();
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 858 obf: bootstrap.bli._sth._bcc
ClientScriptOpCode._oc_shard.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { getShardTemplate: () => number }).getShardTemplate() === -1 && (var1 as typeof var1 & { getShardLink: () => number }).getShardLink() >= 0) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getShardLink: () => number }).getShardLink();
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 858 obf: bootstrap.bli._stj._bcc
ClientScriptOpCode._oc_unshard.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { getShardTemplate: () => number }).getShardTemplate() >= 0 && (var1 as typeof var1 & { getShardLink: () => number }).getShardLink() >= 0) {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getShardLink: () => number }).getShardLink();
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 858 obf: bootstrap.bli._stk._bcc
ClientScriptOpCode._oc_shardcount.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getShardCount: () => number }).getShardCount();
};

// 858 obf: bootstrap.bli._stm._bcc
ClientScriptOpCode._oc_wearpos.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getWearPos: () => number }).getWearPos();
};

// 858 obf: bootstrap.bli._stn._bcc
ClientScriptOpCode._oc_wearpos2.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getWearPos2: () => number }).getWearPos2();
};

// 858 obf: bootstrap.bli._stp._bcc
ClientScriptOpCode._oc_wearpos3.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getWearPos3: () => number }).getWearPos3();
};

// 858 obf: bootstrap.bli._stt._bcc
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 858 obf: bootstrap.bli._stv._bcc
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4550.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var1);
    const var4 = field_4550.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var2);
    if (var3 === null || var4 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    if (var4.isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (
            var3 as typeof var3 & { getConfigParam: (arg0: number, arg1: unknown) => string }
        ).getConfigParam(var2, var4.getDefaultStr());
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            var4.method_1436()
        );
    }
};

// 858 obf: bootstrap.bli._stx._bcc
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] - 1;
    const var3 = field_4550.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { getInventoryCursor: (arg0: number) => number }).getInventoryCursor(
        var2
    );
};

// 858 obf: bootstrap.bli._sty._bcc
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getMultistack: () => number }).getMultistack();
};

// 858 obf: bootstrap.bli._sud._bcc
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { hasMinimenuColourOverride: () => unknown }).hasMinimenuColourOverride()
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._suf._bcc
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: number;
    if ((var1 as typeof var1 & { hasMinimenuColourOverride: () => unknown }).hasMinimenuColourOverride()) {
        var2 = (var1 as typeof var1 & { getMinimenuColour: () => number }).getMinimenuColour();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = (
            field_4551.getMiniMenuDefaults() as ({ method_2569: () => number } | { method_2570: () => number }) & {
                method_2569: () => number;
            }
        ).method_2569();
    } else {
        var2 = (
            field_4551.getMiniMenuDefaults() as ({ method_2569: () => number } | { method_2570: () => number }) & {
                method_2570: () => number;
            }
        ).method_2570();
    }

    arg0.intStack[arg0.intStackPointer++] = var2;
};
// 858 obf: bootstrap.bca.k
let field_4553: { id: number; name: string; getStockMarket: boolean }[] = [];
// 858 obf: bootstrap.bca.e
let field_4554 = 0;

// 858 obf: bootstrap.bli._sua._bcc
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_4550.getObjTypeList() === undefined) {
        return true;
    }
    if (!field_4550.getObjTypeList().method_2571()) {
        return true;
    }
    const var1 = arg0.objectStack[--arg0.objectStackPointer].toLowerCase();
    const var2 = arg0.intStack[--arg0.intStackPointer] === 1;
    arg0.intStack[arg0.intStackPointer++] = method_3901(var1, var2);
};

// 858 obf: bootstrap.bli._suc._bcc
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_4554 >= field_4553.length) {
        arg0.intStack[arg0.intStackPointer++] = -1;
        return;
    }
    arg0.intStack[arg0.intStackPointer++] = field_4553[field_4554++].id;
};

// 858 obf: bootstrap.bli._rqp._bcc
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_4554 = 0;
};

// 858 obf: bootstrap.bca.c
method_3901 = (arg0: string, arg1: boolean): number => {
    field_4553 = [];
    field_4554 = 0;
    const var1 = field_4550.getObjTypeList();
    for (let var2 = 0; var2 < var1.method_2572(); var2++) {
        const var3 = var1.method_2573(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_4553.length >= 250) {
            field_4553.length = 0;
            return -1;
        }
        field_4553[field_4553.length] = var3;
    }
    field_4553.sort(method_3903);
    return field_4553.length;
};

// 858 obf: bootstrap.bca.d
const method_3903 = (
    arg0: {
        // 858 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 858 obf: bootstrap.name
        name: string;
    }
) => {
    const var1 = arg0.name;
    const var2 = arg1.name;
    if (var1 > var2) {
        return 1;
    } else if (var1 < var2) {
        return -1;
    } else {
        return 0;
    }
};

// 858 obf: bootstrap.bli._ssz._bcc
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getCategory: () => number }).getCategory();
};

// 858 obf: bootstrap.bli._stb._bcc
ClientScriptOpCode._oc_hasvarobj.execute = (arg0: ClientScriptState) => {
    const var1 = method_3902(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getStackable: () => number }).getStackable() === 2 ? 1 : 0;
};
