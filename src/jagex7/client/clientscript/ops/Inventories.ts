import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 831 obf: bootstrap.hf.b
let method_5003: (
    arg0: { method_2303: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
    }
) => void;
// 831 obf: bootstrap.hf.k
let method_5004: (arg0: { method_2303: () => number; method_2523: () => number }, arg1: unknown, arg2: ClientScriptState) => void;
// 831 obf: bootstrap.hf.j
let method_5005: (arg0: ClientScriptState, arg1: boolean) => void;
// 831 obf: bootstrap.hf.n
let method_5006: (arg0: ClientScriptState, arg1: boolean) => void;
// 831 obf: bootstrap.hf.m
let method_5007: (arg0: ClientScriptState, arg1: boolean) => void;
// 831 obf: bootstrap.hf.a
let method_5008: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 831 obf: bootstrap.hf.d
let method_5009: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 831 obf: bootstrap.hf.i
let field_6550: {
    // 831 obf: bootstrap._il
    field_1946: {
        method_1483: (
            arg0: number,
            arg1: number
        ) =>
            { getSize: () => unknown } | { method_3352: () => unknown[]; method_3351: () => number; method_3353: (arg0: number) => number };
    };
    // 831 obf: bootstrap._cly
    field_3502: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { method_3707: (arg0: { getSize: unknown }) => unknown }
            | { method_3708: (arg0: number) => unknown }
            | { method_3709: (arg0: number) => unknown }
            | { method_3710: (arg0: number) => unknown }
            | { method_3711: (arg0: number) => number }
            | { method_3712: (arg0: number, arg1: boolean) => number };
    };
};
// 831 obf: bootstrap.hf.h
let method_5010: typeof InterfaceCore.method_2326;
// 831 obf: bootstrap.hf.e
let method_5011: typeof InterfaceCore.method_2328;

// 831 obf: bootstrap.hf.g
// 831 obf: bootstrap.hf
export class Inventories {
    private constructor() {}

    // 831 obf: bootstrap.hf._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._il
        field_1946: {
            method_1483: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => unknown }
                | { method_3352: () => unknown[]; method_3351: () => number; method_3353: (arg0: number) => number };
        };
        // 831 obf: bootstrap._cly
        field_3502: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { method_3707: (arg0: { getSize: unknown }) => unknown }
                | { method_3708: (arg0: number) => unknown }
                | { method_3709: (arg0: number) => unknown }
                | { method_3710: (arg0: number) => unknown }
                | { method_3711: (arg0: number) => number }
                | { method_3712: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_6550 = arg0;
        {
            method_5010 = InterfaceCore.method_2326;
            method_5011 = InterfaceCore.method_2328;
        }
    }
}
{
    method_5003 = (arg0, arg1: unknown, arg2): void => {
        arg2.field_639[arg2.field_640++] = arg0.method_2303();
    };

    ClientScriptOpCode.field_598.execute = (arg0: ClientScriptState) =>
        (method_5011 as ((arg0_2: typeof arg0, arg1: typeof method_5003) => boolean | undefined) & typeof method_5011)(arg0, method_5003);

    ClientScriptOpCode.field_596.execute = (arg0: ClientScriptState) =>
        (method_5010 as ((arg0_2: typeof arg0, arg1: typeof method_5003) => boolean | undefined) & typeof method_5010)(arg0, method_5003);

    method_5004 = (arg0, arg1: unknown, arg2: ClientScriptState): void => {
        if (arg0.method_2303() !== -1) {
            arg2.field_639[arg2.field_640++] = arg0.method_2523();
        } else {
            arg2.field_639[arg2.field_640++] = 0;
        }
    };

    ClientScriptOpCode.field_599.execute = (arg0: ClientScriptState) =>
        (method_5011 as ((arg0_2: typeof arg0, arg1: typeof method_5004) => boolean | undefined) & typeof method_5011)(arg0, method_5004);

    ClientScriptOpCode.field_597.execute = (arg0: ClientScriptState) =>
        (method_5010 as ((arg0_2: typeof arg0, arg1: typeof method_5004) => boolean | undefined) & typeof method_5010)(arg0, method_5004);
}

// 831 obf: bootstrap.re._shh._bcq
ClientScriptOpCode._inv_size.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6550.field_1946.method_1483(Js5ConfigGroup_.field_1271.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 831 obf: bootstrap.re._sjm._bcq
ClientScriptOpCode._inv_freespace.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6550.field_1946.method_1483(Js5ConfigGroup_.field_1271.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    const var3 = field_6550.field_3502.getInventory(var1, false);
    if (var3 === null) {
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.field_639[arg0.field_640++] = (
            var3 as typeof var3 & {
                method_3707: (
                    arg0:
                        | { getSize: () => unknown }
                        | { method_3352: () => unknown[]; method_3351: () => number; method_3353: (arg0: number) => number }
                ) => number;
            }
        ).method_3707(var2);
    }
};

// 831 obf: bootstrap.re._shd._bcq
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_5005(arg0, false);
};

// 831 obf: bootstrap.re._sjo._bcq
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_5009(arg0, false, false);

// 831 obf: bootstrap.re._sjp._bcq
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_5009(arg0, false, true);

// 831 obf: bootstrap.re._shf._bcq
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_5008(arg0, false);

// 831 obf: bootstrap.re._shj._bcq
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_639[arg0.field_640]];
    const var2 = field_6550.field_1946.method_1483(Js5ConfigGroup_.field_1271.field_1267, var1);
    if (var2 === null) {
        arg0.field_640 += 2;
        return true;
    }
    const var3 = arg0.field_639[arg0.field_640 + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { method_3352: () => number[] }).method_3352();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { method_3351: () => number }).method_3351(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { method_3353: (arg0: number) => number }).method_3353(var6);
            break;
        }
    }
    arg0.field_639[arg0.field_640++] = var4;
};

// 831 obf: bootstrap.re._sha._bcq
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_5006(arg0, false);
};

// 831 obf: bootstrap.re._shc._bcq
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_5007(arg0, false);
};

// 831 obf: bootstrap.re._six._bcq
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_5005(arg0, true);
};

// 831 obf: bootstrap.re._siu._bcq
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_5006(arg0, true);
};

// 831 obf: bootstrap.re._siv._bcq
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_5007(arg0, true);
};

// 831 obf: bootstrap.hf.j
method_5005 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6550.field_3502.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_3708: (arg0: number) => number }).method_3708(var2) as number;
    }
};

// 831 obf: bootstrap.hf.n
method_5006 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6550.field_3502.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_3709: (arg0: number) => number }).method_3709(var2) as number;
    }
};

// 831 obf: bootstrap.hf.m
method_5007 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6550.field_3502.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_3710: (arg0: number) => number }).method_3710(var2) as number;
    }
};

// 831 obf: bootstrap.hf.a
method_5008 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6550.field_3502.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3711: (arg0: number) => number }).method_3711(var2);
        if (var4 === null) {
            arg0.field_640 += 2;
            return true;
        }
    }
    arg0.field_639[arg0.field_640++] = var4;
};

// 831 obf: bootstrap.hf.d
method_5009 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6550.field_3502.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3712: (arg0: number, arg1: boolean) => number }).method_3712(var2, arg2);
        if (var4 === null) {
            arg0.field_640 += 2;
            return true;
        }
    }
    arg0.field_639[arg0.field_640++] = var4;
};
