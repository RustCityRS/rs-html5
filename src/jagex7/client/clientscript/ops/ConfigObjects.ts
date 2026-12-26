import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.yr.b
let method_5165: (arg0: string, arg1: boolean) => number;

// 854 obf: bootstrap.yr.h
let field_6473: unknown;
// 854 obf: bootstrap.yr.j
let field_6474: typeof ConfigProvider;
// 854 obf: bootstrap.yr.i
let field_6475: typeof GameStateManager;

// 854 obf: bootstrap.yr.g
// 854 obf: bootstrap.yr
export class ConfigObjects {
    private constructor() {}

    // 854 obf: bootstrap.yr._bg
    static method_1(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_6473 = arg0;
        field_6474 = arg1;
        field_6475 = arg2;
    }
}

// 854 obf: bootstrap.yr.e
const method_5166 = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6474.method_1522(Js5ConfigGroup_.field_597.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
    }
    return var2;
};

// 854 obf: bootstrap.zv._sua._bcb
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2645[arg0.field_2646++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 854 obf: bootstrap.zv._sud._bcb
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6474.method_1522(Js5ConfigGroup_.field_597.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3618: () => string[] }).method_3618();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2645[arg0.field_2646++] = var4[var2 - 1];
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._sue._bcb
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6474.method_1522(Js5ConfigGroup_.field_597.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3619: () => string[] }).method_3619();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2645[arg0.field_2646++] = var4[var2 - 1];
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._suf._bcb
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3610: () => number }).method_3610();
};

// 854 obf: bootstrap.zv._suh._bcb
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3072: () => number }).method_3072() === 1 ? 1 : 0;
};

// 854 obf: bootstrap.zv._sul._bcb
ClientScriptOpCode._oc_cert.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3061: () => number }).method_3061() === -1 && (var1 as typeof var1 & { method_3062: () => number }).method_3062() >= 0) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3062: () => number }).method_3062();
    } else {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 854 obf: bootstrap.zv._sun._bcb
ClientScriptOpCode._oc_uncert.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3061: () => number }).method_3061() >= 0 && (var1 as typeof var1 & { method_3062: () => number }).method_3062() >= 0) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3062: () => number }).method_3062();
    } else {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 854 obf: bootstrap.zv._suo._bcb
ClientScriptOpCode._oc_shard.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3063: () => number }).method_3063() === -1 && (var1 as typeof var1 & { method_3064: () => number }).method_3064() >= 0) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3064: () => number }).method_3064();
    } else {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 854 obf: bootstrap.zv._suq._bcb
ClientScriptOpCode._oc_unshard.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3063: () => number }).method_3063() >= 0 && (var1 as typeof var1 & { method_3064: () => number }).method_3064() >= 0) {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3064: () => number }).method_3064();
    } else {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 854 obf: bootstrap.zv._sur._bcb
ClientScriptOpCode._oc_shardcount.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3611: () => number }).method_3611();
};

// 854 obf: bootstrap.zv._sus._bcb
ClientScriptOpCode._oc_wearpos.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3612: () => number }).method_3612();
};

// 854 obf: bootstrap.zv._sut._bcb
ClientScriptOpCode._oc_wearpos2.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3613: () => number }).method_3613();
};

// 854 obf: bootstrap.zv._suu._bcb
ClientScriptOpCode._oc_wearpos3.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3614: () => number }).method_3614();
};

// 854 obf: bootstrap.zv._suw._bcb
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 854 obf: bootstrap.zv._sux._bcb
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6474.method_1522(Js5ConfigGroup_.field_597.field_587, var1);
    const var4 = field_6474.method_1522(Js5ConfigGroup_.field_598.field_587, var2);
    if (var3 === null || var4 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    if ((var4 as typeof var4 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var3 as typeof var3 & { method_2068: (arg0: number, arg1: unknown) => string }).method_2068(
            var2,
            (var4 as typeof var4 & { method_3177: () => unknown }).method_3177()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var4 as typeof var4 & { method_2237: () => unknown }).method_2237()
        );
    }
};

// 854 obf: bootstrap.zv._suy._bcb
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] - 1;
    const var3 = field_6474.method_1522(Js5ConfigGroup_.field_597.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_3620: (arg0: number) => number }).method_3620(var2);
};

// 854 obf: bootstrap.zv._sva._bcb
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3615: () => number }).method_3615();
};

// 854 obf: bootstrap.zv._svg._bcb
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3616: () => unknown }).method_3616() ? 1 : 0;
};

// 854 obf: bootstrap.zv._svh._bcb
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: unknown;
    if ((var1 as typeof var1 & { method_3616: () => unknown }).method_3616()) {
        var2 = (var1 as typeof var1 & { method_3617: () => unknown }).method_3617();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = field_6475.method_2988()!.method_2979();
    } else {
        var2 = field_6475.method_2988()!.method_2980();
    }

    arg0.field_2643[arg0.field_2644++] = var2 as number;
};
// 854 obf: bootstrap.yr.k
let field_6477: { id: number; name: string; getStockMarket: boolean }[] = [];
// 854 obf: bootstrap.yr.d
let field_6478 = 0;

// 854 obf: bootstrap.zv._svc._bcb
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_6474.method_3621() === undefined) {
        return true;
    }
    if (!field_6474.method_3621().method_3622()) {
        return true;
    }
    const var1 = arg0.field_2645[--arg0.field_2646].toLowerCase();
    const var2 = arg0.field_2643[--arg0.field_2644] === 1;
    arg0.field_2643[arg0.field_2644++] = method_5165(var1, var2);
};

// 854 obf: bootstrap.zv._sve._bcb
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_6478 >= field_6477.length) {
        arg0.field_2643[arg0.field_2644++] = -1;
        return;
    }
    arg0.field_2643[arg0.field_2644++] = field_6477[field_6478++].id;
};

// 854 obf: bootstrap.zv._rsn._bcb
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6478 = 0;
};

// 854 obf: bootstrap.yr.b
method_5165 = (arg0: string, arg1: boolean): number => {
    field_6477 = [];
    field_6478 = 0;
    const var1 = field_6474.method_3621();
    for (let var2 = 0; var2 < var1.method_3623(); var2++) {
        const var3 = var1.method_3624(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_6477.length >= 250) {
            field_6477.length = 0;
            return -1;
        }
        field_6477[field_6477.length] = var3;
    }
    field_6477.sort(method_5167);
    return field_6477.length;
};

// 854 obf: bootstrap.yr.c
const method_5167 = (
    arg0: {
        // 854 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 854 obf: bootstrap.name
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

// 854 obf: bootstrap.zv._suj._bcb
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_2236: () => number }).method_2236();
};

// 854 obf: bootstrap.zv._suk._bcb
ClientScriptOpCode._oc_hasvarobj.execute = (arg0: ClientScriptState) => {
    const var1 = method_5166(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_3072: () => number }).method_3072() === 2 ? 1 : 0;
};
