import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 855 obf: bootstrap.bjh.b
let method_4969: (
    arg0: { method_1259: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
    }
) => void;
// 855 obf: bootstrap.bjh.k
let method_4970: (arg0: { method_1259: () => number; method_2241: () => number }, arg1: unknown, arg2: ClientScriptState) => void;
// 855 obf: bootstrap.bjh.j
let method_4971: (arg0: ClientScriptState, arg1: boolean) => void;
// 855 obf: bootstrap.bjh.n
let method_4972: (arg0: ClientScriptState, arg1: boolean) => void;
// 855 obf: bootstrap.bjh.m
let method_4973: (arg0: ClientScriptState, arg1: boolean) => void;
// 855 obf: bootstrap.bjh.a
let method_4974: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 855 obf: bootstrap.bjh.d
let method_4975: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 855 obf: bootstrap.bjh.h
let field_6380: {
    // 855 obf: bootstrap._il
    field_1634: {
        method_1317: (
            arg0: number,
            arg1: number
        ) =>
            { getSize: () => unknown } | { method_3681: () => unknown[]; method_3682: () => number; method_3683: (arg0: number) => number };
    };
    // 855 obf: bootstrap._ckz
    field_3125: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { method_3684: (arg0: { getSize: unknown }) => unknown }
            | { method_3685: (arg0: number) => unknown }
            | { method_3686: (arg0: number) => unknown }
            | { method_3687: (arg0: number) => unknown }
            | { method_3688: (arg0: number) => number }
            | { method_3689: (arg0: number, arg1: boolean) => number };
    };
};
// 855 obf: bootstrap.bjh.i
let method_4976: typeof InterfaceCore.method_3665;
// 855 obf: bootstrap.bjh.g
let method_4977: typeof InterfaceCore.method_3667;

// 855 obf: bootstrap.bjh.e
// 855 obf: bootstrap.bjh
export class Inventories_ {
    private constructor() {}

    // 855 obf: bootstrap.bjh._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => unknown }
                | { method_3681: () => unknown[]; method_3682: () => number; method_3683: (arg0: number) => number };
        };
        // 855 obf: bootstrap._ckz
        field_3125: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { method_3684: (arg0: { getSize: unknown }) => unknown }
                | { method_3685: (arg0: number) => unknown }
                | { method_3686: (arg0: number) => unknown }
                | { method_3687: (arg0: number) => unknown }
                | { method_3688: (arg0: number) => number }
                | { method_3689: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_6380 = arg0;
        {
            method_4976 = InterfaceCore.method_3665;
            method_4977 = InterfaceCore.method_3667;
        }
    }
}
{
    method_4969 = (arg0, arg1: unknown, arg2): void => {
        arg2.field_2758[arg2.field_2759++] = arg0.method_1259();
    };

    ClientScriptOpCode._if_getinvobject.execute = (arg0: ClientScriptState) =>
        (method_4977 as ((arg0_2: typeof arg0, arg1: typeof method_4969) => boolean | undefined) & typeof method_4977)(arg0, method_4969);

    ClientScriptOpCode._cc_getinvobject.execute = (arg0: ClientScriptState) =>
        (method_4976 as ((arg0_2: typeof arg0, arg1: typeof method_4969) => boolean | undefined) & typeof method_4976)(arg0, method_4969);

    method_4970 = (arg0, arg1: unknown, arg2: ClientScriptState): void => {
        if (arg0.method_1259() !== -1) {
            arg2.field_2758[arg2.field_2759++] = arg0.method_2241();
        } else {
            arg2.field_2758[arg2.field_2759++] = 0;
        }
    };

    ClientScriptOpCode._if_getinvcount.execute = (arg0: ClientScriptState) =>
        (method_4977 as ((arg0_2: typeof arg0, arg1: typeof method_4970) => boolean | undefined) & typeof method_4977)(arg0, method_4970);

    ClientScriptOpCode._cc_getinvcount.execute = (arg0: ClientScriptState) =>
        (method_4976 as ((arg0_2: typeof arg0, arg1: typeof method_4970) => boolean | undefined) & typeof method_4976)(arg0, method_4970);
}

// 855 obf: bootstrap.cbk._shz._bbz
ClientScriptOpCode._inv_size.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6380.field_1634.method_1317(Js5ConfigGroup_.field_334.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 855 obf: bootstrap.cbk._skg._bbz
ClientScriptOpCode._inv_freespace.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6380.field_1634.method_1317(Js5ConfigGroup_.field_334.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    const var3 = field_6380.field_3125.getInventory(var1, false);
    if (var3 === null) {
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.field_2758[arg0.field_2759++] = (
            var3 as typeof var3 & {
                method_3684: (
                    arg0:
                        | { getSize: () => unknown }
                        | { method_3681: () => unknown[]; method_3682: () => number; method_3683: (arg0: number) => number }
                ) => number;
            }
        ).method_3684(var2);
    }
};

// 855 obf: bootstrap.cbk._shw._bbz
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_4971(arg0, false);
};

// 855 obf: bootstrap.cbk._skh._bbz
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_4975(arg0, false, false);

// 855 obf: bootstrap.cbk._skj._bbz
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_4975(arg0, false, true);

// 855 obf: bootstrap.cbk._shx._bbz
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_4974(arg0, false);

// 855 obf: bootstrap.cbk._sia._bbz
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2758[arg0.field_2759]];
    const var2 = field_6380.field_1634.method_1317(Js5ConfigGroup_.field_334.field_330, var1);
    if (var2 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { method_3681: () => number[] }).method_3681();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { method_3682: () => number }).method_3682(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { method_3683: (arg0: number) => number }).method_3683(var6);
            break;
        }
    }
    arg0.field_2758[arg0.field_2759++] = var4;
};

// 855 obf: bootstrap.cbk._sht._bbz
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_4972(arg0, false);
};

// 855 obf: bootstrap.cbk._shu._bbz
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_4973(arg0, false);
};

// 855 obf: bootstrap.cbk._sjn._bbz
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_4971(arg0, true);
};

// 855 obf: bootstrap.cbk._sjj._bbz
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_4972(arg0, true);
};

// 855 obf: bootstrap.cbk._sjl._bbz
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_4973(arg0, true);
};

// 855 obf: bootstrap.bjh.j
method_4971 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6380.field_3125.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3685: (arg0: number) => number }).method_3685(var2) as number;
    }
};

// 855 obf: bootstrap.bjh.n
method_4972 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6380.field_3125.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3686: (arg0: number) => number }).method_3686(var2) as number;
    }
};

// 855 obf: bootstrap.bjh.m
method_4973 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6380.field_3125.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3687: (arg0: number) => number }).method_3687(var2) as number;
    }
};

// 855 obf: bootstrap.bjh.a
method_4974 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6380.field_3125.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3688: (arg0: number) => number }).method_3688(var2);
        if (var4 === null) {
            arg0.field_2759 += 2;
            return true;
        }
    }
    arg0.field_2758[arg0.field_2759++] = var4;
};

// 855 obf: bootstrap.bjh.d
method_4975 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6380.field_3125.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3689: (arg0: number, arg1: boolean) => number }).method_3689(var2, arg2);
        if (var4 === null) {
            arg0.field_2759 += 2;
            return true;
        }
    }
    arg0.field_2758[arg0.field_2759++] = var4;
};
