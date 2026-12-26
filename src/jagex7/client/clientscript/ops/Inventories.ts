import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 789 obf: bootstrap.ve.b
let method_5130: (
    arg0: { method_2123: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
    }
) => void;
// 789 obf: bootstrap.ve.i
let method_5131: (arg0: { method_2123: () => number; method_3075: () => number }, arg1: unknown, arg2: ClientScriptState) => void;
// 789 obf: bootstrap.ve.g
let method_5132: (arg0: ClientScriptState, arg1: boolean) => void;
// 789 obf: bootstrap.ve.k
let method_5133: (arg0: ClientScriptState, arg1: boolean) => void;
// 789 obf: bootstrap.ve.j
let method_5134: (arg0: ClientScriptState, arg1: boolean) => void;
// 789 obf: bootstrap.ve.a
let method_5135: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 789 obf: bootstrap.ve.c
let method_5136: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 789 obf: bootstrap.ve.h
let field_6486: {
    // 789 obf: bootstrap._ih
    field_1523: {
        method_1493: (
            arg0: number,
            arg1: number
        ) =>
            { getSize: () => unknown } | { method_2900: () => unknown[]; method_2899: () => number; method_2901: (arg0: number) => number };
    };
    // 789 obf: bootstrap._ckv
    field_3253: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { method_2838: (arg0: { getSize: unknown }) => unknown }
            | { method_2839: (arg0: number) => unknown }
            | { method_2834: (arg0: number) => unknown }
            | { method_2835: (arg0: number) => unknown }
            | { method_2836: (arg0: number) => number }
            | { method_2837: (arg0: number, arg1: boolean) => number };
    };
};
// 789 obf: bootstrap.ve.f
let method_5137: typeof InterfaceCore.method_3625;
// 789 obf: bootstrap.ve.d
let method_5138: typeof InterfaceCore.method_3627;

// 789 obf: bootstrap.ve.e
// 789 obf: bootstrap.ve
export class Inventories {
    private constructor() {}

    // 789 obf: bootstrap.ve._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => unknown }
                | { method_2900: () => unknown[]; method_2899: () => number; method_2901: (arg0: number) => number };
        };
        // 789 obf: bootstrap._ckv
        field_3253: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { method_2838: (arg0: { getSize: unknown }) => unknown }
                | { method_2839: (arg0: number) => unknown }
                | { method_2834: (arg0: number) => unknown }
                | { method_2835: (arg0: number) => unknown }
                | { method_2836: (arg0: number) => number }
                | { method_2837: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_6486 = arg0;
        {
            method_5137 = InterfaceCore.method_3625;
            method_5138 = InterfaceCore.method_3627;
        }
    }
}
{
    method_5130 = (arg0, arg1: unknown, arg2): void => {
        arg2.field_2153[arg2.field_2154++] = arg0.method_2123();
    };

    ClientScriptOpCode.field_2096.execute = (arg0: ClientScriptState) =>
        (method_5138 as ((arg0_2: typeof arg0, arg1: typeof method_5130) => boolean | undefined) & typeof method_5138)(arg0, method_5130);

    ClientScriptOpCode.field_2094.execute = (arg0: ClientScriptState) =>
        (method_5137 as ((arg0_2: typeof arg0, arg1: typeof method_5130) => boolean | undefined) & typeof method_5137)(arg0, method_5130);

    method_5131 = (arg0, arg1: unknown, arg2: ClientScriptState): void => {
        if (arg0.method_2123() !== -1) {
            arg2.field_2153[arg2.field_2154++] = arg0.method_3075();
        } else {
            arg2.field_2153[arg2.field_2154++] = 0;
        }
    };

    ClientScriptOpCode.field_2097.execute = (arg0: ClientScriptState) =>
        (method_5138 as ((arg0_2: typeof arg0, arg1: typeof method_5131) => boolean | undefined) & typeof method_5138)(arg0, method_5131);

    ClientScriptOpCode.field_2095.execute = (arg0: ClientScriptState) =>
        (method_5137 as ((arg0_2: typeof arg0, arg1: typeof method_5131) => boolean | undefined) & typeof method_5137)(arg0, method_5131);
}

// 789 obf: bootstrap.ww._rnx._bbn
ClientScriptOpCode._inv_size.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6486.field_1523.method_1493(Js5ConfigGroup_.field_484.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 789 obf: bootstrap.ww._rqe._bbn
ClientScriptOpCode._inv_freespace.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6486.field_1523.method_1493(Js5ConfigGroup_.field_484.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    const var3 = field_6486.field_3253.getInventory(var1, false);
    if (var3 === null) {
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.field_2153[arg0.field_2154++] = (
            var3 as typeof var3 & {
                method_2838: (
                    arg0:
                        | { getSize: () => unknown }
                        | { method_2900: () => unknown[]; method_2899: () => number; method_2901: (arg0: number) => number }
                ) => number;
            }
        ).method_2838(var2);
    }
};

// 789 obf: bootstrap.ww._rnu._bbn
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_5132(arg0, false);
};

// 789 obf: bootstrap.ww._rqg._bbn
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_5136(arg0, false, false);

// 789 obf: bootstrap.ww._rqi._bbn
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_5136(arg0, false, true);

// 789 obf: bootstrap.ww._rnw._bbn
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_5135(arg0, false);

// 789 obf: bootstrap.ww._rny._bbn
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2153[arg0.field_2154]];
    const var2 = field_6486.field_1523.method_1493(Js5ConfigGroup_.field_484.field_480, var1);
    if (var2 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { method_2900: () => number[] }).method_2900();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { method_2899: () => number }).method_2899(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { method_2901: (arg0: number) => number }).method_2901(var6);
            break;
        }
    }
    arg0.field_2153[arg0.field_2154++] = var4;
};

// 789 obf: bootstrap.ww._rnr._bbn
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_5133(arg0, false);
};

// 789 obf: bootstrap.ww._rnt._bbn
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_5134(arg0, false);
};

// 789 obf: bootstrap.ww._rpm._bbn
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_5132(arg0, true);
};

// 789 obf: bootstrap.ww._rpj._bbn
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_5133(arg0, true);
};

// 789 obf: bootstrap.ww._rpk._bbn
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_5134(arg0, true);
};

// 789 obf: bootstrap.ve.g
method_5132 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6486.field_3253.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_2839: (arg0: number) => number }).method_2839(var2) as number;
    }
};

// 789 obf: bootstrap.ve.k
method_5133 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6486.field_3253.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_2834: (arg0: number) => number }).method_2834(var2) as number;
    }
};

// 789 obf: bootstrap.ve.j
method_5134 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6486.field_3253.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_2835: (arg0: number) => number }).method_2835(var2) as number;
    }
};

// 789 obf: bootstrap.ve.a
method_5135 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6486.field_3253.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_2836: (arg0: number) => number }).method_2836(var2);
        if (var4 === null) {
            arg0.field_2154 += 2;
            return true;
        }
    }
    arg0.field_2153[arg0.field_2154++] = var4;
};

// 789 obf: bootstrap.ve.c
method_5136 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6486.field_3253.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_2837: (arg0: number, arg1: boolean) => number }).method_2837(var2, arg2);
        if (var4 === null) {
            arg0.field_2154 += 2;
            return true;
        }
    }
    arg0.field_2153[arg0.field_2154++] = var4;
};
