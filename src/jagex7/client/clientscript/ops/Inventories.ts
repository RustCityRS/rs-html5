import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 854 obf: bootstrap.boh.b
let method_5111: (
    arg0: { method_2693: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
    }
) => void;
// 854 obf: bootstrap.boh.k
let method_5112: (arg0: { method_2693: () => number; method_3033: () => number }, arg1: unknown, arg2: ClientScriptState) => void;
// 854 obf: bootstrap.boh.i
let method_5113: (arg0: ClientScriptState, arg1: boolean) => void;
// 854 obf: bootstrap.boh.n
let method_5114: (arg0: ClientScriptState, arg1: boolean) => void;
// 854 obf: bootstrap.boh.m
let method_5115: (arg0: ClientScriptState, arg1: boolean) => void;
// 854 obf: bootstrap.boh.a
let method_5116: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 854 obf: bootstrap.boh.d
let method_5117: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 854 obf: bootstrap.boh.g
let field_6451: {
    // 854 obf: bootstrap._iv
    field_1662: {
        method_1522: (
            arg0: number,
            arg1: number
        ) =>
            { getSize: () => unknown } | { method_3572: () => unknown[]; method_3573: () => number; method_3574: (arg0: number) => number };
    };
    // 854 obf: bootstrap._cls
    field_3416: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { method_2229: (arg0: { getSize: unknown }) => unknown }
            | { method_2231: (arg0: number) => unknown }
            | { method_2225: (arg0: number) => unknown }
            | { method_2226: (arg0: number) => unknown }
            | { method_2227: (arg0: number) => number }
            | { method_2228: (arg0: number, arg1: boolean) => number };
    };
};
// 854 obf: bootstrap.boh.j
let method_5118: typeof InterfaceCore.method_2742;
// 854 obf: bootstrap.boh.h
let method_5119: typeof InterfaceCore.method_2744;

// 854 obf: bootstrap.boh.e
// 854 obf: bootstrap.boh
export class Inventories {
    private constructor() {}

    // 854 obf: bootstrap.boh._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => unknown }
                | { method_3572: () => unknown[]; method_3573: () => number; method_3574: (arg0: number) => number };
        };
        // 854 obf: bootstrap._cls
        field_3416: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { method_2229: (arg0: { getSize: unknown }) => unknown }
                | { method_2231: (arg0: number) => unknown }
                | { method_2225: (arg0: number) => unknown }
                | { method_2226: (arg0: number) => unknown }
                | { method_2227: (arg0: number) => number }
                | { method_2228: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_6451 = arg0;
        {
            method_5118 = InterfaceCore.method_2742;
            method_5119 = InterfaceCore.method_2744;
        }
    }
}
{
    method_5111 = (arg0, arg1: unknown, arg2): void => {
        arg2.field_2643[arg2.field_2644++] = arg0.method_2693();
    };

    ClientScriptOpCode._if_getinvobject.execute = (arg0: ClientScriptState) =>
        (method_5119 as ((arg0_2: typeof arg0, arg1: typeof method_5111) => boolean | undefined) & typeof method_5119)(arg0, method_5111);

    ClientScriptOpCode._cc_getinvobject.execute = (arg0: ClientScriptState) =>
        (method_5118 as ((arg0_2: typeof arg0, arg1: typeof method_5111) => boolean | undefined) & typeof method_5118)(arg0, method_5111);

    method_5112 = (arg0, arg1: unknown, arg2: ClientScriptState): void => {
        if (arg0.method_2693() !== -1) {
            arg2.field_2643[arg2.field_2644++] = arg0.method_3033();
        } else {
            arg2.field_2643[arg2.field_2644++] = 0;
        }
    };

    ClientScriptOpCode._if_getinvcount.execute = (arg0: ClientScriptState) =>
        (method_5119 as ((arg0_2: typeof arg0, arg1: typeof method_5112) => boolean | undefined) & typeof method_5119)(arg0, method_5112);

    ClientScriptOpCode._cc_getinvcount.execute = (arg0: ClientScriptState) =>
        (method_5118 as ((arg0_2: typeof arg0, arg1: typeof method_5112) => boolean | undefined) & typeof method_5118)(arg0, method_5112);
}

// 854 obf: bootstrap.zv._sil._bcb
ClientScriptOpCode._inv_size.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6451.field_1662.method_1522(Js5ConfigGroup_.field_591.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 854 obf: bootstrap.zv._skt._bcb
ClientScriptOpCode._inv_freespace.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6451.field_1662.method_1522(Js5ConfigGroup_.field_591.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    const var3 = field_6451.field_3416.getInventory(var1, false);
    if (var3 === null) {
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.field_2643[arg0.field_2644++] = (
            var3 as typeof var3 & {
                method_2229: (
                    arg0:
                        | { getSize: () => unknown }
                        | { method_3572: () => unknown[]; method_3573: () => number; method_3574: (arg0: number) => number }
                ) => number;
            }
        ).method_2229(var2);
    }
};

// 854 obf: bootstrap.zv._sii._bcb
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_5113(arg0, false);
};

// 854 obf: bootstrap.zv._skv._bcb
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_5117(arg0, false, false);

// 854 obf: bootstrap.zv._skw._bcb
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_5117(arg0, false, true);

// 854 obf: bootstrap.zv._sij._bcb
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_5116(arg0, false);

// 854 obf: bootstrap.zv._sio._bcb
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2643[arg0.field_2644]];
    const var2 = field_6451.field_1662.method_1522(Js5ConfigGroup_.field_591.field_587, var1);
    if (var2 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { method_3572: () => number[] }).method_3572();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { method_3573: () => number }).method_3573(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { method_3574: (arg0: number) => number }).method_3574(var6);
            break;
        }
    }
    arg0.field_2643[arg0.field_2644++] = var4;
};

// 854 obf: bootstrap.zv._sif._bcb
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_5114(arg0, false);
};

// 854 obf: bootstrap.zv._sig._bcb
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_5115(arg0, false);
};

// 854 obf: bootstrap.zv._ska._bcb
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_5113(arg0, true);
};

// 854 obf: bootstrap.zv._sjy._bcb
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_5114(arg0, true);
};

// 854 obf: bootstrap.zv._sjz._bcb
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_5115(arg0, true);
};

// 854 obf: bootstrap.boh.i
method_5113 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6451.field_3416.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_2231: (arg0: number) => number }).method_2231(var2) as number;
    }
};

// 854 obf: bootstrap.boh.n
method_5114 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6451.field_3416.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_2225: (arg0: number) => number }).method_2225(var2) as number;
    }
};

// 854 obf: bootstrap.boh.m
method_5115 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6451.field_3416.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_2226: (arg0: number) => number }).method_2226(var2) as number;
    }
};

// 854 obf: bootstrap.boh.a
method_5116 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6451.field_3416.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_2227: (arg0: number) => number }).method_2227(var2);
        if (var4 === null) {
            arg0.field_2644 += 2;
            return true;
        }
    }
    arg0.field_2643[arg0.field_2644++] = var4;
};

// 854 obf: bootstrap.boh.d
method_5117 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6451.field_3416.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_2228: (arg0: number, arg1: boolean) => number }).method_2228(var2, arg2);
        if (var4 === null) {
            arg0.field_2644 += 2;
            return true;
        }
    }
    arg0.field_2643[arg0.field_2644++] = var4;
};
