import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 822 obf: bootstrap.buk.b
let method_5011: (
    arg0: { method_2857: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
    }
) => void;
// 822 obf: bootstrap.buk.k
let method_5012: (arg0: { method_2857: () => number; method_2897: () => number }, arg1: unknown, arg2: ClientScriptState) => void;
// 822 obf: bootstrap.buk.j
let method_5013: (arg0: ClientScriptState, arg1: boolean) => void;
// 822 obf: bootstrap.buk.n
let method_5014: (arg0: ClientScriptState, arg1: boolean) => void;
// 822 obf: bootstrap.buk.m
let method_5015: (arg0: ClientScriptState, arg1: boolean) => void;
// 822 obf: bootstrap.buk.a
let method_5016: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 822 obf: bootstrap.buk.d
let method_5017: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 822 obf: bootstrap.buk.i
let field_6492: {
    // 822 obf: bootstrap._ir
    field_1488: {
        method_1505: (
            arg0: number,
            arg1: number
        ) =>
            { getSize: () => unknown } | { method_3709: () => unknown[]; method_3708: () => number; method_3710: (arg0: number) => number };
    };
    // 822 obf: bootstrap._clc
    field_3246: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { method_3721: (arg0: { getSize: unknown }) => unknown }
            | { method_3722: (arg0: number) => unknown }
            | { method_3723: (arg0: number) => unknown }
            | { method_3724: (arg0: number) => unknown }
            | { method_3725: (arg0: number) => number }
            | { method_3726: (arg0: number, arg1: boolean) => number };
    };
};
// 822 obf: bootstrap.buk.h
let method_5018: typeof InterfaceCore.method_3670;
// 822 obf: bootstrap.buk.g
let method_5019: typeof InterfaceCore.method_3672;

// 822 obf: bootstrap.buk.e
// 822 obf: bootstrap.buk
export class Inventories_ {
    private constructor() {}

    // 822 obf: bootstrap.buk._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1505: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => unknown }
                | { method_3709: () => unknown[]; method_3708: () => number; method_3710: (arg0: number) => number };
        };
        // 822 obf: bootstrap._clc
        field_3246: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { method_3721: (arg0: { getSize: unknown }) => unknown }
                | { method_3722: (arg0: number) => unknown }
                | { method_3723: (arg0: number) => unknown }
                | { method_3724: (arg0: number) => unknown }
                | { method_3725: (arg0: number) => number }
                | { method_3726: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_6492 = arg0;
        {
            method_5018 = InterfaceCore.method_3670;
            method_5019 = InterfaceCore.method_3672;
        }
    }
}
{
    method_5011 = (arg0, arg1: unknown, arg2): void => {
        arg2.field_2679[arg2.field_2680++] = arg0.method_2857();
    };

    ClientScriptOpCode.field_2631.execute = (arg0: ClientScriptState) =>
        (method_5019 as ((arg0_2: typeof arg0, arg1: typeof method_5011) => boolean | undefined) & typeof method_5019)(arg0, method_5011);

    ClientScriptOpCode.field_2629.execute = (arg0: ClientScriptState) =>
        (method_5018 as ((arg0_2: typeof arg0, arg1: typeof method_5011) => boolean | undefined) & typeof method_5018)(arg0, method_5011);

    method_5012 = (arg0, arg1: unknown, arg2: ClientScriptState): void => {
        if (arg0.method_2857() !== -1) {
            arg2.field_2679[arg2.field_2680++] = arg0.method_2897();
        } else {
            arg2.field_2679[arg2.field_2680++] = 0;
        }
    };

    ClientScriptOpCode.field_2632.execute = (arg0: ClientScriptState) =>
        (method_5019 as ((arg0_2: typeof arg0, arg1: typeof method_5012) => boolean | undefined) & typeof method_5019)(arg0, method_5012);

    ClientScriptOpCode.field_2630.execute = (arg0: ClientScriptState) =>
        (method_5018 as ((arg0_2: typeof arg0, arg1: typeof method_5012) => boolean | undefined) & typeof method_5018)(arg0, method_5012);
}

// 822 obf: bootstrap.wt._ryk._bcg
ClientScriptOpCode._inv_size.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6492.field_1488.method_1505(Js5ConfigGroup_.field_618.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 822 obf: bootstrap.wt._sam._bcg
ClientScriptOpCode._inv_freespace.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6492.field_1488.method_1505(Js5ConfigGroup_.field_618.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    const var3 = field_6492.field_3246.getInventory(var1, false);
    if (var3 === null) {
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.field_2679[arg0.field_2680++] = (
            var3 as typeof var3 & {
                method_3721: (
                    arg0:
                        | { getSize: () => unknown }
                        | { method_3709: () => unknown[]; method_3708: () => number; method_3710: (arg0: number) => number }
                ) => number;
            }
        ).method_3721(var2);
    }
};

// 822 obf: bootstrap.wt._ryg._bcg
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_5013(arg0, false);
};

// 822 obf: bootstrap.wt._sao._bcg
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_5017(arg0, false, false);

// 822 obf: bootstrap.wt._saq._bcg
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_5017(arg0, false, true);

// 822 obf: bootstrap.wt._ryi._bcg
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_5016(arg0, false);

// 822 obf: bootstrap.wt._ryl._bcg
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2679[arg0.field_2680]];
    const var2 = field_6492.field_1488.method_1505(Js5ConfigGroup_.field_618.field_614, var1);
    if (var2 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { method_3709: () => number[] }).method_3709();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { method_3708: () => number }).method_3708(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { method_3710: (arg0: number) => number }).method_3710(var6);
            break;
        }
    }
    arg0.field_2679[arg0.field_2680++] = var4;
};

// 822 obf: bootstrap.wt._rye._bcg
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_5014(arg0, false);
};

// 822 obf: bootstrap.wt._ryf._bcg
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_5015(arg0, false);
};

// 822 obf: bootstrap.wt._rzu._bcg
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_5013(arg0, true);
};

// 822 obf: bootstrap.wt._rzr._bcg
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_5014(arg0, true);
};

// 822 obf: bootstrap.wt._rzt._bcg
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_5015(arg0, true);
};

// 822 obf: bootstrap.buk.j
method_5013 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6492.field_3246.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3722: (arg0: number) => number }).method_3722(var2) as number;
    }
};

// 822 obf: bootstrap.buk.n
method_5014 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6492.field_3246.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3723: (arg0: number) => number }).method_3723(var2) as number;
    }
};

// 822 obf: bootstrap.buk.m
method_5015 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6492.field_3246.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3724: (arg0: number) => number }).method_3724(var2) as number;
    }
};

// 822 obf: bootstrap.buk.a
method_5016 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6492.field_3246.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3725: (arg0: number) => number }).method_3725(var2);
        if (var4 === null) {
            arg0.field_2680 += 2;
            return true;
        }
    }
    arg0.field_2679[arg0.field_2680++] = var4;
};

// 822 obf: bootstrap.buk.d
method_5017 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6492.field_3246.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3726: (arg0: number, arg1: boolean) => number }).method_3726(var2, arg2);
        if (var4 === null) {
            arg0.field_2680 += 2;
            return true;
        }
    }
    arg0.field_2679[arg0.field_2680++] = var4;
};
