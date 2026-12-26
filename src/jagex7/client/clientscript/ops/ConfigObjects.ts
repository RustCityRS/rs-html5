import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.yn.c
let method_4560: (arg0: string, arg1: boolean) => number;

// 783 obf: bootstrap.yn.i
let field_5611: unknown;
// 783 obf: bootstrap.yn.h
let field_5612: typeof ConfigProvider;
// 783 obf: bootstrap.yn.a
let field_5613: typeof GameStateManager;

// 783 obf: bootstrap.yn.g
// 783 obf: bootstrap.yn
export class ConfigObjects {
    private constructor() {}

    // 783 obf: bootstrap.yn._bg
    static method_1(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_5611 = arg0;
        field_5612 = arg1;
        field_5613 = arg2;
    }
}

// 783 obf: bootstrap.yn.e
const method_4561 = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5612.method_2019(Js5ConfigGroup_.field_1126.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
    }
    return var2;
};

// 783 obf: bootstrap.bfl._rrd._bbq
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_824[arg0.field_825++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 783 obf: bootstrap.bfl._rre._bbq
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5612.method_2019(Js5ConfigGroup_.field_1126.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2574: () => string[] }).method_2574();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_824[arg0.field_825++] = var4[var2 - 1];
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rrf._bbq
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5612.method_2019(Js5ConfigGroup_.field_1126.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2575: () => string[] }).method_2575();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_824[arg0.field_825++] = var4[var2 - 1];
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rrg._bbq
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2563: () => number }).method_2563();
};

// 783 obf: bootstrap.bfl._rri._bbq
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2564: () => number }).method_2564() === 1 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rrm._bbq
ClientScriptOpCode.field_789.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2565: () => number }).method_2565() === -1 && (var1 as typeof var1 & { method_2566: () => number }).method_2566() >= 0) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2566: () => number }).method_2566();
    } else {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 783 obf: bootstrap.bfl._rrn._bbq
ClientScriptOpCode.field_790.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2565: () => number }).method_2565() >= 0 && (var1 as typeof var1 & { method_2566: () => number }).method_2566() >= 0) {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2566: () => number }).method_2566();
    } else {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 783 obf: bootstrap.bfl._rro._bbq
ClientScriptOpCode.field_791.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2567: () => number }).method_2567();
};

// 783 obf: bootstrap.bfl._rrp._bbq
ClientScriptOpCode.field_792.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2568: () => number }).method_2568();
};

// 783 obf: bootstrap.bfl._rrq._bbq
ClientScriptOpCode.field_793.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2569: () => number }).method_2569();
};

// 783 obf: bootstrap.bfl._rrs._bbq
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rru._bbq
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5612.method_2019(Js5ConfigGroup_.field_1126.field_634, var1);
    const var4 = field_5612.method_2019(Js5ConfigGroup_.field_1127.field_634, var2);
    if (var3 === null || var4 === null) {
        arg0.field_823 += 2;
        return true;
    }
    if ((var4 as typeof var4 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var3 as typeof var3 & { method_1764: (arg0: number, arg1: unknown) => string }).method_1764(
            var2,
            (var4 as typeof var4 & { method_2266: () => unknown }).method_2266()
        );
    } else {
        arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var4 as typeof var4 & { method_2265: () => unknown }).method_2265()
        );
    }
};

// 783 obf: bootstrap.bfl._rrv._bbq
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] - 1;
    const var3 = field_5612.method_2019(Js5ConfigGroup_.field_1126.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_2576: (arg0: number) => number }).method_2576(var2);
};

// 783 obf: bootstrap.bfl._rrw._bbq
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2570: () => number }).method_2570();
};

// 783 obf: bootstrap.bfl._rsa._bbq
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2571: () => unknown }).method_2571() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rsb._bbq
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: unknown;
    if ((var1 as typeof var1 & { method_2571: () => unknown }).method_2571()) {
        var2 = (var1 as typeof var1 & { method_2572: () => unknown }).method_2572();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = field_5613.method_2560()!.method_2561();
    } else {
        var2 = field_5613.method_2560()!.method_2562();
    }

    arg0.field_822[arg0.field_823++] = var2 as number;
};
// 783 obf: bootstrap.yn.j
let field_5615: { id: number; name: string; getStockMarket: boolean }[] = [];
// 783 obf: bootstrap.yn.f
let field_5616 = 0;

// 783 obf: bootstrap.bfl._rrx._bbq
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_5612.method_2577() === undefined) {
        return true;
    }
    if (!field_5612.method_2577().method_2578()) {
        return true;
    }
    const var1 = arg0.field_824[--arg0.field_825].toLowerCase();
    const var2 = arg0.field_822[--arg0.field_823] === 1;
    arg0.field_822[arg0.field_823++] = method_4560(var1, var2);
};

// 783 obf: bootstrap.bfl._rrz._bbq
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_5616 >= field_5615.length) {
        arg0.field_822[arg0.field_823++] = -1;
        return;
    }
    arg0.field_822[arg0.field_823++] = field_5615[field_5616++].id;
};

// 783 obf: bootstrap.bfl._qpp._bbq
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_5616 = 0;
};

// 783 obf: bootstrap.yn.c
method_4560 = (arg0: string, arg1: boolean): number => {
    field_5615 = [];
    field_5616 = 0;
    const var1 = field_5612.method_2577();
    for (let var2 = 0; var2 < var1.method_2579(); var2++) {
        const var3 = var1.method_2580(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_5615.length >= 250) {
            field_5615.length = 0;
            return -1;
        }
        field_5615[field_5615.length] = var3;
    }
    field_5615.sort(method_4562);
    return field_5615.length;
};

// 783 obf: bootstrap.yn.d
const method_4562 = (
    arg0: {
        // 783 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 783 obf: bootstrap.name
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

// 783 obf: bootstrap.bfl._rrk._bbq
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_4561(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_2573: () => number }).method_2573();
};
