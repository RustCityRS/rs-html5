import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.cal.b
let method_4909: (arg0: string, arg1: boolean) => number;

// 831 obf: bootstrap.cal.i
let field_6372: unknown;
// 831 obf: bootstrap.cal.h
let field_6373: typeof ConfigProvider;
// 831 obf: bootstrap.cal.c
let field_6374: typeof GameStateManager;

// 831 obf: bootstrap.cal.g
// 831 obf: bootstrap.cal
export class ConfigObjects {
    private constructor() {}

    // 831 obf: bootstrap.cal._bg
    static method_21(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_6372 = arg0;
        field_6373 = arg1;
        field_6374 = arg2;
    }
}

// 831 obf: bootstrap.cal.j
const method_4910 = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6373.method_1483(Js5ConfigGroup_.field_1277.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
    }
    return var2;
};

// 831 obf: bootstrap.re._ssu._bcq
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_641[arg0.field_642++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 831 obf: bootstrap.re._ssv._bcq
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6373.method_1483(Js5ConfigGroup_.field_1277.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3258: () => string[] }).method_3258();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_641[arg0.field_642++] = var4[var2 - 1];
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._ssw._bcq
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6373.method_1483(Js5ConfigGroup_.field_1277.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3260: () => string[] }).method_3260();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_641[arg0.field_642++] = var4[var2 - 1];
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._ssy._bcq
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2486: () => number }).method_2486();
};

// 831 obf: bootstrap.re._sta._bcq
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2487: () => number }).method_2487() === 1 ? 1 : 0;
};

// 831 obf: bootstrap.re._ste._bcq
ClientScriptOpCode._oc_cert.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2553: () => number }).method_2553() === -1 && (var1 as typeof var1 & { method_2554: () => number }).method_2554() >= 0) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2554: () => number }).method_2554();
    } else {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 831 obf: bootstrap.re._stg._bcq
ClientScriptOpCode._oc_uncert.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2553: () => number }).method_2553() >= 0 && (var1 as typeof var1 & { method_2554: () => number }).method_2554() >= 0) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2554: () => number }).method_2554();
    } else {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 831 obf: bootstrap.re._sth._bcq
ClientScriptOpCode._oc_shard.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2555: () => number }).method_2555() === -1 && (var1 as typeof var1 & { method_2556: () => number }).method_2556() >= 0) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2556: () => number }).method_2556();
    } else {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 831 obf: bootstrap.re._sti._bcq
ClientScriptOpCode._oc_unshard.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2555: () => number }).method_2555() >= 0 && (var1 as typeof var1 & { method_2556: () => number }).method_2556() >= 0) {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2556: () => number }).method_2556();
    } else {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 831 obf: bootstrap.re._stk._bcq
ClientScriptOpCode._oc_shardcount.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3274: () => number }).method_3274();
};

// 831 obf: bootstrap.re._stl._bcq
ClientScriptOpCode._oc_wearpos.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3271: () => number }).method_3271();
};

// 831 obf: bootstrap.re._stn._bcq
ClientScriptOpCode._oc_wearpos2.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3272: () => number }).method_3272();
};

// 831 obf: bootstrap.re._stp._bcq
ClientScriptOpCode._oc_wearpos3.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3273: () => number }).method_3273();
};

// 831 obf: bootstrap.re._sts._bcq
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 831 obf: bootstrap.re._stu._bcq
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6373.method_1483(Js5ConfigGroup_.field_1277.field_1267, var1);
    const var4 = field_6373.method_1483(Js5ConfigGroup_.field_1278.field_1267, var2);
    if (var3 === null || var4 === null) {
        arg0.field_640 += 2;
        return true;
    }
    if ((var4 as typeof var4 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var3 as typeof var3 & { method_2159: (arg0: number, arg1: unknown) => string }).method_2159(
            var2,
            (var4 as typeof var4 & { method_2706: () => unknown }).method_2706()
        );
    } else {
        arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var4 as typeof var4 & { method_2707: () => unknown }).method_2707()
        );
    }
};

// 831 obf: bootstrap.re._stv._bcq
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] - 1;
    const var3 = field_6373.method_1483(Js5ConfigGroup_.field_1277.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_3262: (arg0: number) => number }).method_3262(var2);
};

// 831 obf: bootstrap.re._stx._bcq
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3264: () => number }).method_3264();
};

// 831 obf: bootstrap.re._suc._bcq
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_3268: () => unknown }).method_3268() ? 1 : 0;
};

// 831 obf: bootstrap.re._sud._bcq
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: unknown;
    if ((var1 as typeof var1 & { method_3268: () => unknown }).method_3268()) {
        var2 = (var1 as typeof var1 & { method_3269: () => unknown }).method_3269();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = field_6374.method_3517()!.method_3518();
    } else {
        var2 = field_6374.method_3517()!.method_3519();
    }

    arg0.field_639[arg0.field_640++] = var2 as number;
};
// 831 obf: bootstrap.cal.k
let field_6376: { id: number; name: string; getStockMarket: boolean }[] = [];
// 831 obf: bootstrap.cal.e
let field_6377 = 0;

// 831 obf: bootstrap.re._stz._bcq
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_6373.method_3520() === undefined) {
        return true;
    }
    if (!field_6373.method_3520().method_3521()) {
        return true;
    }
    const var1 = arg0.field_641[--arg0.field_642].toLowerCase();
    const var2 = arg0.field_639[--arg0.field_640] === 1;
    arg0.field_639[arg0.field_640++] = method_4909(var1, var2);
};

// 831 obf: bootstrap.re._sua._bcq
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_6377 >= field_6376.length) {
        arg0.field_639[arg0.field_640++] = -1;
        return;
    }
    arg0.field_639[arg0.field_640++] = field_6376[field_6377++].id;
};

// 831 obf: bootstrap.re._rqu._bcq
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6377 = 0;
};

// 831 obf: bootstrap.cal.b
method_4909 = (arg0: string, arg1: boolean): number => {
    field_6376 = [];
    field_6377 = 0;
    const var1 = field_6373.method_3520();
    for (let var2 = 0; var2 < var1.method_3522(); var2++) {
        const var3 = var1.method_2476(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_6376.length >= 250) {
            field_6376.length = 0;
            return -1;
        }
        field_6376[field_6376.length] = var3;
    }
    field_6376.sort(method_4911);
    return field_6376.length;
};

// 831 obf: bootstrap.cal.d
const method_4911 = (
    arg0: {
        // 831 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 831 obf: bootstrap.name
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

// 831 obf: bootstrap.re._stb._bcq
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2405: () => number }).method_2405();
};

// 831 obf: bootstrap.re._std._bcq
ClientScriptOpCode._oc_hasvarobj.execute = (arg0: ClientScriptState) => {
    const var1 = method_4910(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_2487: () => number }).method_2487() === 2 ? 1 : 0;
};
