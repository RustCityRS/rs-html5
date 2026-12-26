import type { ConfigProvider } from '../../config/ConfigProvider';
import type { GameStateManager } from '../../GameStateManager';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bav.b
let method_4932: (arg0: string, arg1: boolean) => number;

// 780 obf: bootstrap.bav.a
let field_6310: unknown;
// 780 obf: bootstrap.bav.h
let field_6311: typeof ConfigProvider;
// 780 obf: bootstrap.bav.c
let field_6312: typeof GameStateManager;

// 780 obf: bootstrap.bav.f
// 780 obf: bootstrap.bav
export class ConfigObjects {
    private constructor() {}

    // 780 obf: bootstrap.bav._bi
    static method_7(arg0: unknown, arg1: typeof ConfigProvider, arg2: typeof GameStateManager): void {
        field_6310 = arg0;
        field_6311 = arg1;
        field_6312 = arg2;
    }
}

// 780 obf: bootstrap.bav.g
const method_4933 = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6311.method_1446(Js5ConfigGroup_.field_337.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
    }
    return var2;
};

// 780 obf: bootstrap.bfm._rql._bce
ClientScriptOpCode._oc_name.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_2000[arg0.field_2001++] = (var1 as typeof var1 & { getName: () => string }).getName();
};

// 780 obf: bootstrap.bfm._rqn._bce
ClientScriptOpCode._oc_op.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6311.method_1446(Js5ConfigGroup_.field_337.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2000: () => string[] }).method_2000();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2000[arg0.field_2001++] = var4[var2 - 1];
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rqp._bce
ClientScriptOpCode._oc_iop.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6311.method_1446(Js5ConfigGroup_.field_337.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2002: () => string[] }).method_2002();
    if (var2 >= 1 && var2 <= 5 && var4[var2 - 1] !== undefined && var4[var2 - 1] !== null) {
        arg0.field_2000[arg0.field_2001++] = var4[var2 - 1];
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rqr._bce
ClientScriptOpCode._oc_cost.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2008: () => number }).method_2008();
};

// 780 obf: bootstrap.bfm._rqs._bce
ClientScriptOpCode._oc_stackable.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2006: () => number }).method_2006() === 1 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rqu._bce
ClientScriptOpCode.field_1967.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2028: () => number }).method_2028() === -1 && (var1 as typeof var1 & { method_2027: () => number }).method_2027() >= 0) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2027: () => number }).method_2027();
    } else {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 780 obf: bootstrap.bfm._rqw._bce
ClientScriptOpCode.field_1968.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    if ((var1 as typeof var1 & { method_2028: () => number }).method_2028() >= 0 && (var1 as typeof var1 & { method_2027: () => number }).method_2027() >= 0) {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2027: () => number }).method_2027();
    } else {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { getID: () => number }).getID();
    }
};

// 780 obf: bootstrap.bfm._rqy._bce
ClientScriptOpCode.field_1969.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2022: () => number }).method_2022();
};

// 780 obf: bootstrap.bfm._rqz._bce
ClientScriptOpCode.field_1970.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2023: () => number }).method_2023();
};

// 780 obf: bootstrap.bfm._rra._bce
ClientScriptOpCode.field_1971.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2024: () => number }).method_2024();
};

// 780 obf: bootstrap.bfm._rrb._bce
ClientScriptOpCode._oc_members.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { isMembers: () => unknown }).isMembers() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rrc._bce
ClientScriptOpCode._oc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6311.method_1446(Js5ConfigGroup_.field_337.field_327, var1);
    const var4 = field_6311.method_1446(Js5ConfigGroup_.field_338.field_327, var2);
    if (var3 === null || var4 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    if ((var4 as typeof var4 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var3 as typeof var3 & { method_1805: (arg0: number, arg1: unknown) => string }).method_1805(
            var2,
            (var4 as typeof var4 & { method_1987: () => unknown }).method_1987()
        );
    } else {
        arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var4 as typeof var4 & { method_1986: () => unknown }).method_1986()
        );
    }
};

// 780 obf: bootstrap.bfm._rrd._bce
ClientScriptOpCode._oc_icursor.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] - 1;
    const var3 = field_6311.method_1446(Js5ConfigGroup_.field_337.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_2004: (arg0: number) => number }).method_2004(var2);
};

// 780 obf: bootstrap.bfm._rrf._bce
ClientScriptOpCode._oc_multistacksize.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2007: () => number }).method_2007();
};

// 780 obf: bootstrap.bfm._rrj._bce
ClientScriptOpCode._oc_minimenu_colour_overridden.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2013: () => unknown }).method_2013() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rrl._bce
ClientScriptOpCode._oc_minimenu_colour.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    let var2: unknown;
    if ((var1 as typeof var1 & { method_2013: () => unknown }).method_2013()) {
        var2 = (var1 as typeof var1 & { method_2014: () => unknown }).method_2014();
    } else if ((var1 as typeof var1 & { isMembers: () => unknown }).isMembers()) {
        var2 = field_6312.method_3629()!.method_3588();
    } else {
        var2 = field_6312.method_3629()!.method_3589();
    }

    arg0.field_1998[arg0.field_1999++] = var2 as number;
};
// 780 obf: bootstrap.bav.j
let field_6314: { id: number; name: string; getStockMarket: boolean }[] = [];
// 780 obf: bootstrap.bav.e
let field_6315 = 0;

// 780 obf: bootstrap.bfm._rrg._bce
ClientScriptOpCode._oc_find.execute = (arg0: ClientScriptState) => {
    if (field_6311.method_2258() === undefined) {
        return true;
    }
    if (!field_6311.method_2258().method_2074()) {
        return true;
    }
    const var1 = arg0.field_2000[--arg0.field_2001].toLowerCase();
    const var2 = arg0.field_1998[--arg0.field_1999] === 1;
    arg0.field_1998[arg0.field_1999++] = method_4932(var1, var2);
};

// 780 obf: bootstrap.bfm._rrh._bce
ClientScriptOpCode._oc_findnext.execute = (arg0: ClientScriptState) => {
    if (field_6315 >= field_6314.length) {
        arg0.field_1998[arg0.field_1999++] = -1;
        return;
    }
    arg0.field_1998[arg0.field_1999++] = field_6314[field_6315++].id;
};

// 780 obf: bootstrap.bfm._qpo._bce
ClientScriptOpCode._oc_findrestart.execute = (arg0?: ClientScriptState): void => {
    field_6315 = 0;
};

// 780 obf: bootstrap.bav.b
method_4932 = (arg0: string, arg1: boolean): number => {
    field_6314 = [];
    field_6315 = 0;
    const var1 = field_6311.method_2258();
    for (let var2 = 0; var2 < var1.method_2072(); var2++) {
        const var3 = var1.method_2073(var2);
        if (var3 === null || var3 === undefined) {
            continue;
        }
        if (arg1 && !var3.getStockMarket) {
            continue;
        }
        if (var3.name.toLowerCase().indexOf(arg0) === -1) {
            continue;
        }
        if (field_6314.length >= 250) {
            field_6314.length = 0;
            return -1;
        }
        field_6314[field_6314.length] = var3;
    }
    field_6314.sort(method_4934);
    return field_6314.length;
};

// 780 obf: bootstrap.bav.d
const method_4934 = (
    arg0: {
        // 780 obf: bootstrap.name
        name: string;
    },
    arg1: {
        // 780 obf: bootstrap.name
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

// 780 obf: bootstrap.bfm._rqt._bce
ClientScriptOpCode._oc_category.execute = (arg0: ClientScriptState) => {
    const var1 = method_4933(arg0);
    if (var1 === null) {
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_2015: () => number }).method_2015();
};
