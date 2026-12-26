import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.zr.b
let method_5088: (arg0: string, arg1: boolean) => number;

// 822 obf: bootstrap.zr.h
let field_6649: unknown;
// 822 obf: bootstrap.zr.c
let field_6650: typeof ConfigProvider;
// 822 obf: bootstrap.zr.j
let field_6651: typeof GameStateManager;

// 822 obf: bootstrap.zr.g
// 822 obf: bootstrap.zr
export class ConfigObjects {
    private constructor() {}

    // 822 obf: bootstrap.zr._bg
    static method_1(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_6649 = arg0;
        field_6650 = arg1;
        field_6651 = arg2;
    }
}

// 822 obf: bootstrap.zr.i
const method_5089 = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6650.method_1505(Js5ConfigGroup_.field_624.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
    }
    return var2;
};

// 822 obf: bootstrap.wt._sjm._bcg
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2681[arg0.field_2682++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 822 obf: bootstrap.wt._sjo._bcg
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6650.method_1505(Js5ConfigGroup_.field_624.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3707: () => string[] }).method_3707();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2681[arg0.field_2682++] = var4[var2 - 1];
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sjp._bcg
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6650.method_1505(Js5ConfigGroup_.field_624.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3887: () => string[] }).method_3887();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2681[arg0.field_2682++] = var4[var2 - 1];
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sjr._bcg
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3854: () => number }).method_3854();
};

// 822 obf: bootstrap.wt._sjs._bcg
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3198: () => number }).method_3198() === 1 ? 1 : 0;
};

// 822 obf: bootstrap.wt._sjw._bcg
ClientScriptOpCode._oc_cert.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3187: () => number }).method_3187() === -1 && (var1 as typeof var1 & { method_3188: () => number }).method_3188() >= 0) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3188: () => number }).method_3188();
    } else {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 822 obf: bootstrap.wt._sjy._bcg
ClientScriptOpCode._oc_uncert.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3187: () => number }).method_3187() >= 0 && (var1 as typeof var1 & { method_3188: () => number }).method_3188() >= 0) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3188: () => number }).method_3188();
    } else {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 822 obf: bootstrap.wt._ska._bcg
ClientScriptOpCode._oc_shard.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3189: () => number }).method_3189() === -1 && (var1 as typeof var1 & { method_3190: () => number }).method_3190() >= 0) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3190: () => number }).method_3190();
    } else {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 822 obf: bootstrap.wt._skb._bcg
ClientScriptOpCode._oc_unshard.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_3189: () => number }).method_3189() >= 0 && (var1 as typeof var1 & { method_3190: () => number }).method_3190() >= 0) {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3190: () => number }).method_3190();
    } else {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 822 obf: bootstrap.wt._skc._bcg
ClientScriptOpCode._oc_shardcount.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3882: () => number }).method_3882();
};

// 822 obf: bootstrap.wt._ske._bcg
ClientScriptOpCode._oc_wearpos.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3883: () => number }).method_3883();
};

// 822 obf: bootstrap.wt._skg._bcg
ClientScriptOpCode._oc_wearpos2.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3884: () => number }).method_3884();
};

// 822 obf: bootstrap.wt._skh._bcg
ClientScriptOpCode._oc_wearpos3.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3885: () => number }).method_3885();
};

// 822 obf: bootstrap.wt._ski._bcg
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 822 obf: bootstrap.wt._skj._bcg
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6650.method_1505(Js5ConfigGroup_.field_624.field_614, var1);
    const var4 = field_6650.method_1505(Js5ConfigGroup_.field_625.field_614, var2);
    if (var3 === null || var4 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    if ((var4 as typeof var4 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var3 as typeof var3 & { method_2453: (arg0: number, arg1: unknown) => string }).method_2453(
            var2,
            (var4 as typeof var4 & { method_2462: () => unknown }).method_2462()
        );
    } else {
        arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var4 as typeof var4 & { method_2463: () => unknown }).method_2463()
        );
    }
};

// 822 obf: bootstrap.wt._skl._bcg
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] - 1;
    const var3 = field_6650.method_1505(Js5ConfigGroup_.field_624.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3888: (arg0: number) => number }).method_3888(var2);
};

// 822 obf: bootstrap.wt._skn._bcg
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3886: () => number }).method_3886();
};

// 822 obf: bootstrap.wt._skt._bcg
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3705: () => unknown }).method_3705() ? 1 : 0;
};

// 822 obf: bootstrap.wt._skv._bcg
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: unknown;
    if ((var1 as typeof var1 & { method_3705: () => unknown }).method_3705()) {
        var2 = (var1 as typeof var1 & { method_3706: () => unknown }).method_3706();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = field_6651.method_3027()!.method_3015();
    } else {
        var2 = field_6651.method_3027()!.method_3016();
    }

    arg0.field_2679[arg0.field_2680++] = var2 as number;
};
// 822 obf: bootstrap.zr.k
let field_6653: { id: number; name: string; getStockMarket: boolean }[] = [];
// 822 obf: bootstrap.zr.e
let field_6654 = 0;

// 822 obf: bootstrap.wt._skp._bcg
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_6650.method_3889() === undefined) {
        return true;
    }
    if (!field_6650.method_3889().method_3890()) {
        return true;
    }
    const var1 = arg0.field_2681[--arg0.field_2682].toLowerCase();
    const var2 = arg0.field_2679[--arg0.field_2680] === 1;
    arg0.field_2679[arg0.field_2680++] = method_5088(var1, var2);
};

// 822 obf: bootstrap.wt._skr._bcg
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_6654 >= field_6653.length) {
        arg0.field_2679[arg0.field_2680++] = -1;
        return;
    }
    arg0.field_2679[arg0.field_2680++] = field_6653[field_6654++].id;
};

// 822 obf: bootstrap.wt._rib._bcg
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6654 = 0;
};

// 822 obf: bootstrap.zr.b
method_5088 = (arg0: string, arg1: boolean): number => {
    field_6653 = [];
    field_6654 = 0;
    const var1 = field_6650.method_3889();
    for (let var2 = 0; var2 < var1.method_3891(); var2++) {
        const var3 = var1.method_3697(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_6653.length >= 250) {
            field_6653.length = 0;
            return -1;
        }
        field_6653[field_6653.length] = var3;
    }
    field_6653.sort(method_5090);
    return field_6653.length;
};

// 822 obf: bootstrap.zr.d
const method_5090 = (
    arg0: {
        // 822 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 822 obf: bootstrap.name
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

// 822 obf: bootstrap.wt._sjt._bcg
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_2460: () => number }).method_2460();
};

// 822 obf: bootstrap.wt._sju._bcg
ClientScriptOpCode._oc_hasvarobj.execute = (arg0: ClientScriptState) => {
    const var1 = method_5089(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_3198: () => number }).method_3198() === 2 ? 1 : 0;
};
