import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 783 obf: bootstrap.kg.g
let method_4551: (arg0: ClientScriptState, arg1: boolean) => void;
// 783 obf: bootstrap.kg.k
let method_4552: (arg0: ClientScriptState, arg1: boolean) => void;
// 783 obf: bootstrap.kg.j
let method_4553: (arg0: ClientScriptState, arg1: boolean) => void;
// 783 obf: bootstrap.kg.a
let method_4554: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 783 obf: bootstrap.kg.e
let method_4555: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 783 obf: bootstrap.kg.h
let field_5609: {
    // 783 obf: bootstrap._ie
    field_2052: {
        method_2019: (
            arg0: number,
            arg1: number
        ) =>
            { getSize: () => unknown } | { method_2543: () => unknown[]; method_2544: () => number; method_2545: (arg0: number) => number };
    };
    // 783 obf: bootstrap._ckb
    field_3046: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { method_2546: (arg0: { getSize: unknown }) => unknown }
            | { method_2547: (arg0: number) => unknown }
            | { method_2548: (arg0: number) => unknown }
            | { method_2549: (arg0: number) => unknown }
            | { method_2550: (arg0: number) => number }
            | { method_2551: (arg0: number, arg1: boolean) => number };
    };
};
// 783 obf: bootstrap.kg.c
let method_4556: typeof InterfaceCore.method_2531;
// 783 obf: bootstrap.kg.m
let method_4557: typeof InterfaceCore.method_2533;

// 783 obf: bootstrap.kg.f
// 783 obf: bootstrap.kg
export class Inventories {
    private constructor() {}

    // 783 obf: bootstrap.kg._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => unknown }
                | { method_2543: () => unknown[]; method_2544: () => number; method_2545: (arg0: number) => number };
        };
        // 783 obf: bootstrap._ckb
        field_3046: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { method_2546: (arg0: { getSize: unknown }) => unknown }
                | { method_2547: (arg0: number) => unknown }
                | { method_2548: (arg0: number) => unknown }
                | { method_2549: (arg0: number) => unknown }
                | { method_2550: (arg0: number) => number }
                | { method_2551: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_5609 = arg0;
        method_4556 = InterfaceCore.method_2531;
        method_4557 = InterfaceCore.method_2533;
    }
}

// 783 obf: bootstrap.kg.b
const method_4558 = (
    arg0: { method_270: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_270();
};

// 783 obf: bootstrap.bfl._rfg._bbq
ClientScriptOpCode.field_757.execute = (arg0: ClientScriptState) =>
    (method_4557 as ((arg0_2: typeof arg0, arg1: typeof method_4558) => boolean | undefined) & typeof method_4557)(arg0, method_4558);

// 783 obf: bootstrap.bfl._rde._bbq
ClientScriptOpCode.field_754.execute = (arg0: ClientScriptState) =>
    (method_4556 as ((arg0_2: typeof arg0, arg1: typeof method_4558) => boolean | undefined) & typeof method_4556)(arg0, method_4558);

// 783 obf: bootstrap.kg.i
const method_4559 = (arg0: { method_270: () => number; method_2552: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_270() !== -1) {
        arg2.field_822[arg2.field_823++] = arg0.method_2552();
    } else {
        arg2.field_822[arg2.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rfh._bbq
ClientScriptOpCode.field_758.execute = (arg0: ClientScriptState) =>
    (method_4557 as ((arg0_2: typeof arg0, arg1: typeof method_4559) => boolean | undefined) & typeof method_4557)(arg0, method_4559);

// 783 obf: bootstrap.bfl._rdg._bbq
ClientScriptOpCode.field_755.execute = (arg0: ClientScriptState) =>
    (method_4556 as ((arg0_2: typeof arg0, arg1: typeof method_4559) => boolean | undefined) & typeof method_4556)(arg0, method_4559);

// 783 obf: bootstrap.bfl._rgf._bbq
ClientScriptOpCode._inv_size.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5609.field_2052.method_2019(Js5ConfigGroup_.field_1120.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 783 obf: bootstrap.bfl._rig._bbq
ClientScriptOpCode._inv_freespace.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5609.field_2052.method_2019(Js5ConfigGroup_.field_1120.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    const var3 = field_5609.field_3046.getInventory(var1, false);
    if (var3 === null) {
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.field_822[arg0.field_823++] = (
            var3 as typeof var3 & {
                method_2546: (
                    arg0:
                        | { getSize: () => unknown }
                        | { method_2543: () => unknown[]; method_2544: () => number; method_2545: (arg0: number) => number }
                ) => number;
            }
        ).method_2546(var2);
    }
};

// 783 obf: bootstrap.bfl._rgc._bbq
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_4551(arg0, false);
};

// 783 obf: bootstrap.bfl._rii._bbq
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_4555(arg0, false, false);

// 783 obf: bootstrap.bfl._rik._bbq
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_4555(arg0, false, true);

// 783 obf: bootstrap.bfl._rge._bbq
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_4554(arg0, false);

// 783 obf: bootstrap.bfl._rgg._bbq
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_822[arg0.field_823]];
    const var2 = field_5609.field_2052.method_2019(Js5ConfigGroup_.field_1120.field_634, var1);
    if (var2 === null) {
        arg0.field_823 += 2;
        return true;
    }
    const var3 = arg0.field_822[arg0.field_823 + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { method_2543: () => number[] }).method_2543();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { method_2544: () => number }).method_2544(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { method_2545: (arg0: number) => number }).method_2545(var6);
            break;
        }
    }
    arg0.field_822[arg0.field_823++] = var4;
};

// 783 obf: bootstrap.bfl._rfx._bbq
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_4552(arg0, false);
};

// 783 obf: bootstrap.bfl._rfz._bbq
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_4553(arg0, false);
};

// 783 obf: bootstrap.bfl._rhq._bbq
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_4551(arg0, true);
};

// 783 obf: bootstrap.bfl._rhn._bbq
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_4552(arg0, true);
};

// 783 obf: bootstrap.bfl._rhp._bbq
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_4553(arg0, true);
};

// 783 obf: bootstrap.kg.g
method_4551 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5609.field_3046.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_2547: (arg0: number) => number }).method_2547(var2) as number;
    }
};

// 783 obf: bootstrap.kg.k
method_4552 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5609.field_3046.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_2548: (arg0: number) => number }).method_2548(var2) as number;
    }
};

// 783 obf: bootstrap.kg.j
method_4553 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5609.field_3046.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_2549: (arg0: number) => number }).method_2549(var2) as number;
    }
};

// 783 obf: bootstrap.kg.a
method_4554 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5609.field_3046.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_2550: (arg0: number) => number }).method_2550(var2);
        if (var4 === null) {
            arg0.field_823 += 2;
            return true;
        }
    }
    arg0.field_822[arg0.field_823++] = var4;
};

// 783 obf: bootstrap.kg.e
method_4555 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5609.field_3046.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_2551: (arg0: number, arg1: boolean) => number }).method_2551(var2, arg2);
        if (var4 === null) {
            arg0.field_823 += 2;
            return true;
        }
    }
    arg0.field_822[arg0.field_823++] = var4;
};
