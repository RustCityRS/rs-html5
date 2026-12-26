import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.bzq.b
let method_5076: (arg0: string, arg1: boolean) => number;

// 855 obf: bootstrap.bzq.i
let field_6499: unknown;
// 855 obf: bootstrap.bzq.h
let field_6500: typeof ConfigProvider;
// 855 obf: bootstrap.bzq.j
let field_6501: typeof GameStateManager;

// 855 obf: bootstrap.bzq.g
// 855 obf: bootstrap.bzq
export class ConfigObjects {
    private constructor() {}

    // 855 obf: bootstrap.bzq._bg
    static method_1(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_6499 = arg0;
        field_6500 = arg1;
        field_6501 = arg2;
    }
}

// 855 obf: bootstrap.bzq.c
const method_5077 = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6500.method_1317(Js5ConfigGroup_.field_340.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
    }
    return var2;
};

// 855 obf: bootstrap.cbk._stp._bbz
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2760[arg0.field_2761++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 855 obf: bootstrap.cbk._sts._bbz
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6500.method_1317(Js5ConfigGroup_.field_340.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_1389: () => string[] }).method_1389();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2760[arg0.field_2761++] = var4[var2 - 1];
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._stt._bbz
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6500.method_1317(Js5ConfigGroup_.field_340.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3425: () => string[] }).method_3425();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2760[arg0.field_2761++] = var4[var2 - 1];
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._stv._bbz
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_3430: () => number }).method_3430();
};

// 855 obf: bootstrap.cbk._stw._bbz
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2285: () => number }).method_2285() === 1 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sua._bbz
ClientScriptOpCode._oc_cert.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2271: () => number }).method_2271() === -1 && (var1 as typeof var1 & { method_2272: () => number }).method_2272() >= 0) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2272: () => number }).method_2272();
    } else {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 855 obf: bootstrap.cbk._suc._bbz
ClientScriptOpCode._oc_uncert.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2271: () => number }).method_2271() >= 0 && (var1 as typeof var1 & { method_2272: () => number }).method_2272() >= 0) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2272: () => number }).method_2272();
    } else {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 855 obf: bootstrap.cbk._sud._bbz
ClientScriptOpCode._oc_shard.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2273: () => number }).method_2273() === -1 && (var1 as typeof var1 & { method_2274: () => number }).method_2274() >= 0) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2274: () => number }).method_2274();
    } else {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 855 obf: bootstrap.cbk._suf._bbz
ClientScriptOpCode._oc_unshard.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2273: () => number }).method_2273() >= 0 && (var1 as typeof var1 & { method_2274: () => number }).method_2274() >= 0) {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2274: () => number }).method_2274();
    } else {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 855 obf: bootstrap.cbk._suh._bbz
ClientScriptOpCode._oc_shardcount.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_3440: () => number }).method_3440();
};

// 855 obf: bootstrap.cbk._suj._bbz
ClientScriptOpCode._oc_wearpos.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_3437: () => number }).method_3437();
};

// 855 obf: bootstrap.cbk._suk._bbz
ClientScriptOpCode._oc_wearpos2.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_3438: () => number }).method_3438();
};

// 855 obf: bootstrap.cbk._sun._bbz
ClientScriptOpCode._oc_wearpos3.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_3439: () => number }).method_3439();
};

// 855 obf: bootstrap.cbk._suo._bbz
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sup._bbz
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6500.method_1317(Js5ConfigGroup_.field_340.field_330, var1);
    const var4 = field_6500.method_1317(Js5ConfigGroup_.field_341.field_330, var2);
    if (var3 === null || var4 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    if ((var4 as typeof var4 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var3 as typeof var3 & { method_2003: (arg0: number, arg1: unknown) => string }).method_2003(
            var2,
            (var4 as typeof var4 & { method_3486: () => unknown }).method_3486()
        );
    } else {
        arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var4 as typeof var4 & { method_1386: () => unknown }).method_1386()
        );
    }
};

// 855 obf: bootstrap.cbk._sur._bbz
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] - 1;
    const var3 = field_6500.method_1317(Js5ConfigGroup_.field_340.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3427: (arg0: number) => number }).method_3427(var2);
};

// 855 obf: bootstrap.cbk._sut._bbz
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_3429: () => number }).method_3429();
};

// 855 obf: bootstrap.cbk._suy._bbz
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_1387: () => unknown }).method_1387() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sva._bbz
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: unknown;
    if ((var1 as typeof var1 & { method_1387: () => unknown }).method_1387()) {
        var2 = (var1 as typeof var1 & { method_1388: () => unknown }).method_1388();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = field_6501.method_1307()!.method_1312();
    } else {
        var2 = field_6501.method_1307()!.method_1313();
    }

    arg0.field_2758[arg0.field_2759++] = var2 as number;
};
// 855 obf: bootstrap.bzq.k
let field_6503: { id: number; name: string; getStockMarket: boolean }[] = [];
// 855 obf: bootstrap.bzq.e
let field_6504 = 0;

// 855 obf: bootstrap.cbk._suv._bbz
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_6500.method_3745() === undefined) {
        return true;
    }
    if (!field_6500.method_3745().method_3451()) {
        return true;
    }
    const var1 = arg0.field_2760[--arg0.field_2761].toLowerCase();
    const var2 = arg0.field_2758[--arg0.field_2759] === 1;
    arg0.field_2758[arg0.field_2759++] = method_5076(var1, var2);
};

// 855 obf: bootstrap.cbk._sux._bbz
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_6504 >= field_6503.length) {
        arg0.field_2758[arg0.field_2759++] = -1;
        return;
    }
    arg0.field_2758[arg0.field_2759++] = field_6503[field_6504++].id;
};

// 855 obf: bootstrap.cbk._rrw._bbz
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6504 = 0;
};

// 855 obf: bootstrap.bzq.b
method_5076 = (arg0: string, arg1: boolean): number => {
    field_6503 = [];
    field_6504 = 0;
    const var1 = field_6500.method_3745();
    for (let var2 = 0; var2 < var1.method_3450(); var2++) {
        const var3 = var1.method_1355(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_6503.length >= 250) {
            field_6503.length = 0;
            return -1;
        }
        field_6503[field_6503.length] = var3;
    }
    field_6503.sort(method_5078);
    return field_6503.length;
};

// 855 obf: bootstrap.bzq.d
const method_5078 = (
    arg0: {
        // 855 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 855 obf: bootstrap.name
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

// 855 obf: bootstrap.cbk._stx._bbz
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_1379: () => number }).method_1379();
};

// 855 obf: bootstrap.cbk._sty._bbz
ClientScriptOpCode._oc_hasvarobj.execute = (arg0: ClientScriptState) => {
    const var1 = method_5077(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2285: () => number }).method_2285() === 2 ? 1 : 0;
};
