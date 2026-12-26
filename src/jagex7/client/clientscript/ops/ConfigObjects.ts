import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.ju.a
let method_4652: (arg0: string, arg1: boolean) => number;

// 789 obf: bootstrap.ju.g
let field_5615: unknown;
// 789 obf: bootstrap.ju.f
let field_5616: typeof ConfigProvider;
// 789 obf: bootstrap.ju.d
let field_5617: typeof GameStateManager;

// 789 obf: bootstrap.ju.e
// 789 obf: bootstrap.ju
export class ConfigObjects {
    private constructor() {}

    // 789 obf: bootstrap.ju._bi
    static method_27(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_5615 = arg0;
        field_5616 = arg1;
        field_5617 = arg2;
    }
}

// 789 obf: bootstrap.ju.h
const method_4653 = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5616.method_1493(Js5ConfigGroup_.field_490.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
    }
    return var2;
};

// 789 obf: bootstrap.ww._rzo._bbn
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2155[arg0.field_2156++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 789 obf: bootstrap.ww._rzp._bbn
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_5616.method_1493(Js5ConfigGroup_.field_490.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2388: () => string[] }).method_2388();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2155[arg0.field_2156++] = var4[var2 - 1];
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rzr._bbn
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_5616.method_1493(Js5ConfigGroup_.field_490.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2389: () => string[] }).method_2389();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2155[arg0.field_2156++] = var4[var2 - 1];
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rzs._bbn
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2375: () => number }).method_2375();
};

// 789 obf: bootstrap.ww._rzt._bbn
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2376: () => number }).method_2376() === 1 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rzw._bbn
ClientScriptOpCode._oc_cert.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2377: () => number }).method_2377() === -1 && (var1 as typeof var1 & { method_2378: () => number }).method_2378() >= 0) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2378: () => number }).method_2378();
    } else {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 789 obf: bootstrap.ww._rzx._bbn
ClientScriptOpCode._oc_uncert.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2377: () => number }).method_2377() >= 0 && (var1 as typeof var1 & { method_2378: () => number }).method_2378() >= 0) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2378: () => number }).method_2378();
    } else {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 789 obf: bootstrap.ww._rzz._bbn
ClientScriptOpCode._oc_shard.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2379: () => number }).method_2379() === -1 && (var1 as typeof var1 & { method_2380: () => number }).method_2380() >= 0) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2380: () => number }).method_2380();
    } else {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 789 obf: bootstrap.ww._sab._bbn
ClientScriptOpCode._oc_unshard.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2379: () => number }).method_2379() >= 0 && (var1 as typeof var1 & { method_2380: () => number }).method_2380() >= 0) {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2380: () => number }).method_2380();
    } else {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 789 obf: bootstrap.ww._sad._bbn
ClientScriptOpCode._oc_shardcount.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2381: () => number }).method_2381();
};

// 789 obf: bootstrap.ww._saf._bbn
ClientScriptOpCode._oc_wearpos.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2382: () => number }).method_2382();
};

// 789 obf: bootstrap.ww._sah._bbn
ClientScriptOpCode._oc_wearpos2.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2383: () => number }).method_2383();
};

// 789 obf: bootstrap.ww._saj._bbn
ClientScriptOpCode._oc_wearpos3.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2384: () => number }).method_2384();
};

// 789 obf: bootstrap.ww._sak._bbn
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 789 obf: bootstrap.ww._sam._bbn
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_5616.method_1493(Js5ConfigGroup_.field_490.field_480, var1);
    const var4 = field_5616.method_1493(Js5ConfigGroup_.field_491.field_480, var2);
    if (var3 === null || var4 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    if ((var4 as typeof var4 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var3 as typeof var3 & { method_2390: (arg0: number, arg1: unknown) => string }).method_2390(
            var2,
            (var4 as typeof var4 & { method_2392: () => unknown }).method_2392()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var4 as typeof var4 & { method_2393: () => unknown }).method_2393()
        );
    }
};

// 789 obf: bootstrap.ww._sao._bbn
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] - 1;
    const var3 = field_5616.method_1493(Js5ConfigGroup_.field_490.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_2394: (arg0: number) => number }).method_2394(var2);
};

// 789 obf: bootstrap.ww._saq._bbn
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2385: () => number }).method_2385();
};

// 789 obf: bootstrap.ww._saw._bbn
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2386: () => unknown }).method_2386() ? 1 : 0;
};

// 789 obf: bootstrap.ww._sax._bbn
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: unknown;
    if ((var1 as typeof var1 & { method_2386: () => unknown }).method_2386()) {
        var2 = (var1 as typeof var1 & { method_2387: () => unknown }).method_2387();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = field_5617.method_2372()!.method_2373();
    } else {
        var2 = field_5617.method_2372()!.method_2374();
    }

    arg0.field_2153[arg0.field_2154++] = var2 as number;
};
// 789 obf: bootstrap.ju.j
let field_5619: { id: number; name: string; getStockMarket: boolean }[] = [];
// 789 obf: bootstrap.ju.c
let field_5620 = 0;

// 789 obf: bootstrap.ww._sas._bbn
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_5616.method_2395() === undefined) {
        return true;
    }
    if (!field_5616.method_2395().method_2396()) {
        return true;
    }
    const var1 = arg0.field_2155[--arg0.field_2156].toLowerCase();
    const var2 = arg0.field_2153[--arg0.field_2154] === 1;
    arg0.field_2153[arg0.field_2154++] = method_4652(var1, var2);
};

// 789 obf: bootstrap.ww._sau._bbn
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_5620 >= field_5619.length) {
        arg0.field_2153[arg0.field_2154++] = -1;
        return;
    }
    arg0.field_2153[arg0.field_2154++] = field_5619[field_5620++].id;
};

// 789 obf: bootstrap.ww._qyc._bbn
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_5620 = 0;
};

// 789 obf: bootstrap.ju.a
method_4652 = (arg0: string, arg1: boolean): number => {
    field_5619 = [];
    field_5620 = 0;
    const var1 = field_5616.method_2395();
    for (let var2 = 0; var2 < var1.method_2397(); var2++) {
        const var3 = var1.method_2398(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_5619.length >= 250) {
            field_5619.length = 0;
            return -1;
        }
        field_5619[field_5619.length] = var3;
    }
    field_5619.sort(method_4654);
    return field_5619.length;
};

// 789 obf: bootstrap.ju.b
const method_4654 = (
    arg0: {
        // 789 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 789 obf: bootstrap.name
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

// 789 obf: bootstrap.ww._rzu._bbn
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_4653(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_1882: () => number }).method_1882();
};
