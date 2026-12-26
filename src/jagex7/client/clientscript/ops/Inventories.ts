import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 858 obf: bootstrap.cck.b
let method_3910: (arg0: { method_1550: () => number }, arg1: unknown, arg2: ClientScriptState) => void;
// 858 obf: bootstrap.cck.k
let method_3911: (arg0: { method_1550: () => number; method_1573: () => number }, arg1: unknown, arg2: ClientScriptState) => void;
// 858 obf: bootstrap.cck.i
let method_3912: (arg0: ClientScriptState, arg1: boolean) => void;
// 858 obf: bootstrap.cck.n
let method_3913: (arg0: ClientScriptState, arg1: boolean) => void;
// 858 obf: bootstrap.cck.m
let method_3914: (arg0: ClientScriptState, arg1: boolean) => void;
// 858 obf: bootstrap.cck.a
let method_3915: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 858 obf: bootstrap.cck.e
let method_3916: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 858 obf: bootstrap.cck.c
let field_4585: {
    // 858 obf: bootstrap._ib
    configProvider: {
        getConfigType: (
            arg0: number,
            arg1: number
        ) =>
            | { getSize: () => number }
            | { getSize: () => unknown }
            | { getStockObjs: () => unknown[]; getStockLength: () => number; getStockCounts: (arg0: number) => number };
    };
    // 858 obf: bootstrap._cml
    inventoryManager: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { getFreeSpace: (arg0: { getSize: unknown }) => unknown }
            | { getItemCount: (arg0: number) => unknown }
            | { getSlotItem: (arg0: number) => unknown }
            | { getSlotTotal: (arg0: number) => unknown }
            | { getTotalCat: (arg0: number) => number }
            | { getTotalParam: (arg0: number, arg1: boolean) => number };
    };
};
// 858 obf: bootstrap.cck.j
let method_3917: typeof InterfaceCore.method_1693;
// 858 obf: bootstrap.cck.h
let method_3918: typeof InterfaceCore.method_1695;

// 858 obf: bootstrap.cck.g
// 858 obf: bootstrap.cck
export class Inventories {
    private constructor() {}

    // 858 obf: bootstrap.cck._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => number }
                | { getSize: () => unknown }
                | { getStockObjs: () => unknown[]; getStockLength: () => number; getStockCounts: (arg0: number) => number };
        };
        // 858 obf: bootstrap._cml
        inventoryManager: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { getFreeSpace: (arg0: { getSize: unknown }) => unknown }
                | { getItemCount: (arg0: number) => unknown }
                | { getSlotItem: (arg0: number) => unknown }
                | { getSlotTotal: (arg0: number) => unknown }
                | { getTotalCat: (arg0: number) => number }
                | { getTotalParam: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_4585 = arg0;
        {
            method_3917 = InterfaceCore.method_1693;
            method_3918 = InterfaceCore.method_1695;
        }
    }
}
{
    method_3910 = (arg0, arg1: unknown, arg2: ClientScriptState): void => {
        arg2.intStack[arg2.intStackPointer++] = arg0.method_1550();
    };

    ClientScriptOpCode._if_getinvobject.execute = (arg0: ClientScriptState) =>
        (method_3918 as ((arg0_2: typeof arg0, arg1: typeof method_3910) => boolean | undefined) & typeof method_3918)(arg0, method_3910);

    ClientScriptOpCode._cc_getinvobject.execute = (arg0: ClientScriptState) =>
        (method_3917 as ((arg0_2: typeof arg0, arg1: typeof method_3910) => boolean | undefined) & typeof method_3917)(arg0, method_3910);

    method_3911 = (arg0, arg1: unknown, arg2: ClientScriptState): void => {
        if (arg0.method_1550() !== -1) {
            arg2.intStack[arg2.intStackPointer++] = arg0.method_1573();
        } else {
            arg2.intStack[arg2.intStackPointer++] = 0;
        }
    };

    ClientScriptOpCode._if_getinvcount.execute = (arg0: ClientScriptState) =>
        (method_3918 as ((arg0_2: typeof arg0, arg1: typeof method_3911) => boolean | undefined) & typeof method_3918)(arg0, method_3911);

    ClientScriptOpCode._cc_getinvcount.execute = (arg0: ClientScriptState) =>
        (method_3917 as ((arg0_2: typeof arg0, arg1: typeof method_3911) => boolean | undefined) & typeof method_3917)(arg0, method_3911);
}

// 858 obf: bootstrap.bli._sgt._bcc
ClientScriptOpCode._inv_size.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4585.configProvider.getConfigType(Js5ConfigGroup_.INVTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 858 obf: bootstrap.bli._sjd._bcc
ClientScriptOpCode._inv_freespace.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4585.configProvider.getConfigType(Js5ConfigGroup_.INVTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    const var3 = field_4585.inventoryManager.getInventory(var1, false);
    if (var3 === null) {
        arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.intStack[arg0.intStackPointer++] = (
            var3 as typeof var3 & {
                getFreeSpace: (
                    arg0:
                        | { getSize: () => number }
                        | { getSize: () => unknown }
                        | { getStockObjs: () => unknown[]; getStockLength: () => number; getStockCounts: (arg0: number) => number }
                ) => number;
            }
        ).getFreeSpace(var2);
    }
};

// 858 obf: bootstrap.bli._sgr._bcc
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_3912(arg0, false);
};

// 858 obf: bootstrap.bli._sje._bcc
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_3916(arg0, false, false);

// 858 obf: bootstrap.bli._sjg._bcc
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_3916(arg0, false, true);

// 858 obf: bootstrap.bli._sgs._bcc
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_3915(arg0, false);

// 858 obf: bootstrap.bli._sgv._bcc
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStack[arg0.intStackPointer]];
    const var2 = field_4585.configProvider.getConfigType(Js5ConfigGroup_.INVTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { getStockObjs: () => number[] }).getStockObjs();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { getStockLength: () => number }).getStockLength(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { getStockCounts: (arg0: number) => number }).getStockCounts(var6);
            break;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = var4;
};

// 858 obf: bootstrap.bli._sgn._bcc
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_3913(arg0, false);
};

// 858 obf: bootstrap.bli._sgp._bcc
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_3914(arg0, false);
};

// 858 obf: bootstrap.bli._sij._bcc
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_3912(arg0, true);
};

// 858 obf: bootstrap.bli._sif._bcc
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_3913(arg0, true);
};

// 858 obf: bootstrap.bli._sih._bcc
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_3914(arg0, true);
};

// 858 obf: bootstrap.cck.i
method_3912 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4585.inventoryManager.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { getItemCount: (arg0: number) => number }).getItemCount(
            var2
        ) as number;
    }
};

// 858 obf: bootstrap.cck.n
method_3913 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4585.inventoryManager.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { getSlotItem: (arg0: number) => number }).getSlotItem(
            var2
        ) as number;
    }
};

// 858 obf: bootstrap.cck.m
method_3914 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4585.inventoryManager.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { getSlotTotal: (arg0: number) => number }).getSlotTotal(
            var2
        ) as number;
    }
};

// 858 obf: bootstrap.cck.a
method_3915 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4585.inventoryManager.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { getTotalCat: (arg0: number) => number }).getTotalCat(var2);
        if (var4 === null) {
            arg0.intStackPointer += 2;
            return true;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = var4;
};

// 858 obf: bootstrap.cck.e
method_3916 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4585.inventoryManager.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { getTotalParam: (arg0: number, arg1: boolean) => number }).getTotalParam(var2, arg2);
        if (var4 === null) {
            arg0.intStackPointer += 2;
            return true;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = var4;
};
