import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceCore } from './InterfaceCore';

// 780 obf: bootstrap.ban.h
let method_5008: (arg0: ClientScriptState, arg1: boolean) => void;
// 780 obf: bootstrap.ban.k
let method_5009: (arg0: ClientScriptState, arg1: boolean) => void;
// 780 obf: bootstrap.ban.j
let method_5010: (arg0: ClientScriptState, arg1: boolean) => void;
// 780 obf: bootstrap.ban.a
let method_5011: (arg0: ClientScriptState, arg1: boolean) => true | undefined;
// 780 obf: bootstrap.ban.f
let method_5012: (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => true | undefined;

// 780 obf: bootstrap.ban.e
let field_6417: {
    // 780 obf: bootstrap._ib
    field_1427: {
        method_1446: (
            arg0: number,
            arg1: number
        ) =>
            { getSize: () => unknown } | { method_2095: () => unknown[]; method_2094: () => number; method_2096: (arg0: number) => number };
    };
    // 780 obf: bootstrap._cko
    field_2980: {
        getInventory: (
            arg0: number,
            arg1: boolean
        ) =>
            | { method_3482: (arg0: { getSize: unknown }) => unknown }
            | { method_3483: (arg0: number) => unknown }
            | { method_3478: (arg0: number) => unknown }
            | { method_3479: (arg0: number) => unknown }
            | { method_3480: (arg0: number) => number }
            | { method_3481: (arg0: number, arg1: boolean) => number };
    };
};
// 780 obf: bootstrap.ban.d
let method_5013: typeof InterfaceCore.method_3572;
// 780 obf: bootstrap.ban.c
let method_5014: typeof InterfaceCore.method_3574;

// 780 obf: bootstrap.ban.g
// 780 obf: bootstrap.ban
export class Inventories_ {
    private constructor() {}

    // 780 obf: bootstrap.ban._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: number
            ) =>
                | { getSize: () => unknown }
                | { method_2095: () => unknown[]; method_2094: () => number; method_2096: (arg0: number) => number };
        };
        // 780 obf: bootstrap._cko
        field_2980: {
            getInventory: (
                arg0: number,
                arg1: boolean
            ) =>
                | { method_3482: (arg0: { getSize: unknown }) => unknown }
                | { method_3483: (arg0: number) => unknown }
                | { method_3478: (arg0: number) => unknown }
                | { method_3479: (arg0: number) => unknown }
                | { method_3480: (arg0: number) => number }
                | { method_3481: (arg0: number, arg1: boolean) => number };
        };
    }): void {
        field_6417 = arg0;
        method_5013 = InterfaceCore.method_3572;
        method_5014 = InterfaceCore.method_3574;
    }
}

// 780 obf: bootstrap.ban.b
const method_5015 = (
    arg0: { method_1757: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_1757();
};

// 780 obf: bootstrap.bfm._rdx._bce
ClientScriptOpCode.field_1935.execute = (arg0: ClientScriptState) =>
    (method_5014 as ((arg0_2: typeof arg0, arg1: typeof method_5015) => boolean | undefined) & typeof method_5014)(arg0, method_5015);

// 780 obf: bootstrap.bfm._rca._bce
ClientScriptOpCode.field_1932.execute = (arg0: ClientScriptState) =>
    (method_5013 as ((arg0_2: typeof arg0, arg1: typeof method_5015) => boolean | undefined) & typeof method_5013)(arg0, method_5015);

// 780 obf: bootstrap.ban.i
const method_5016 = (arg0: { method_1757: () => number; method_2460: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_1757() !== -1) {
        arg2.field_1998[arg2.field_1999++] = arg0.method_2460();
    } else {
        arg2.field_1998[arg2.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rdy._bce
ClientScriptOpCode.field_1936.execute = (arg0: ClientScriptState) =>
    (method_5014 as ((arg0_2: typeof arg0, arg1: typeof method_5016) => boolean | undefined) & typeof method_5014)(arg0, method_5016);

// 780 obf: bootstrap.bfm._rcb._bce
ClientScriptOpCode.field_1933.execute = (arg0: ClientScriptState) =>
    (method_5013 as ((arg0_2: typeof arg0, arg1: typeof method_5016) => boolean | undefined) & typeof method_5013)(arg0, method_5016);

// 780 obf: bootstrap.bfm._rfb._bce
ClientScriptOpCode._inv_size.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6417.field_1427.method_1446(Js5ConfigGroup_.field_331.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
};

// 780 obf: bootstrap.bfm._rhk._bce
ClientScriptOpCode._inv_freespace.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6417.field_1427.method_1446(Js5ConfigGroup_.field_331.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    const var3 = field_6417.field_2980.getInventory(var1, false);
    if (var3 === null) {
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { getSize: () => number }).getSize() as number;
    } else {
        arg0.field_1998[arg0.field_1999++] = (
            var3 as typeof var3 & {
                method_3482: (
                    arg0:
                        | { getSize: () => unknown }
                        | { method_2095: () => unknown[]; method_2094: () => number; method_2096: (arg0: number) => number }
                ) => number;
            }
        ).method_3482(var2);
    }
};

// 780 obf: bootstrap.bfm._rey._bce
ClientScriptOpCode._inv_total.execute = (arg0: ClientScriptState): void => {
    method_5008(arg0, false);
};

// 780 obf: bootstrap.bfm._rhm._bce
ClientScriptOpCode._inv_totalparam.execute = (arg0: ClientScriptState): boolean | undefined => method_5012(arg0, false, false);

// 780 obf: bootstrap.bfm._rhn._bce
ClientScriptOpCode._inv_totalparam_stack.execute = (arg0: ClientScriptState): boolean | undefined => method_5012(arg0, false, true);

// 780 obf: bootstrap.bfm._rfa._bce
ClientScriptOpCode._inv_totalcat.execute = (arg0: ClientScriptState): boolean | undefined => method_5011(arg0, false);

// 780 obf: bootstrap.bfm._rfc._bce
ClientScriptOpCode._inv_stockbase.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1998[arg0.field_1999]];
    const var2 = field_6417.field_1427.method_1446(Js5ConfigGroup_.field_331.field_327, var1);
    if (var2 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    let var4 = -1;
    const var5 = (var2 as typeof var2 & { method_2095: () => number[] }).method_2095();
    for (let var6 = 0; var6 < (var2 as typeof var2 & { method_2094: () => number }).method_2094(); var6++) {
        if (var5[var6] === var3) {
            var4 = (var2 as typeof var2 & { method_2096: (arg0: number) => number }).method_2096(var6);
            break;
        }
    }
    arg0.field_1998[arg0.field_1999++] = var4;
};

// 780 obf: bootstrap.bfm._rev._bce
ClientScriptOpCode._inv_getobj.execute = (arg0: ClientScriptState): void => {
    method_5009(arg0, false);
};

// 780 obf: bootstrap.bfm._rew._bce
ClientScriptOpCode._inv_getnum.execute = (arg0: ClientScriptState): void => {
    method_5010(arg0, false);
};

// 780 obf: bootstrap.bfm._rgq._bce
ClientScriptOpCode._invother_total.execute = (arg0: ClientScriptState): void => {
    method_5008(arg0, true);
};

// 780 obf: bootstrap.bfm._rgn._bce
ClientScriptOpCode._invother_getobj.execute = (arg0: ClientScriptState): void => {
    method_5009(arg0, true);
};

// 780 obf: bootstrap.bfm._rgo._bce
ClientScriptOpCode._invother_getnum.execute = (arg0: ClientScriptState): void => {
    method_5010(arg0, true);
};

// 780 obf: bootstrap.ban.h
method_5008 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6417.field_2980.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_3483: (arg0: number) => number }).method_3483(var2) as number;
    }
};

// 780 obf: bootstrap.ban.k
method_5009 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6417.field_2980.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_3478: (arg0: number) => number }).method_3478(var2) as number;
    }
};

// 780 obf: bootstrap.ban.j
method_5010 = (arg0: ClientScriptState, arg1: boolean): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6417.field_2980.getInventory(var1, arg1);
    if (var3 === null) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_3479: (arg0: number) => number }).method_3479(var2) as number;
    }
};

// 780 obf: bootstrap.ban.a
method_5011 = (arg0: ClientScriptState, arg1: boolean) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6417.field_2980.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3480: (arg0: number) => number }).method_3480(var2);
        if (var4 === null) {
            arg0.field_1999 += 2;
            return true;
        }
    }
    arg0.field_1998[arg0.field_1999++] = var4;
};

// 780 obf: bootstrap.ban.f
method_5012 = (arg0: ClientScriptState, arg1: boolean, arg2: boolean) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6417.field_2980.getInventory(var1, arg1);
    let var4 = -1;
    if (var3 !== null) {
        var4 = (var3 as typeof var3 & { method_3481: (arg0: number, arg1: boolean) => number }).method_3481(var2, arg2);
        if (var4 === null) {
            arg0.field_1999 += 2;
            return true;
        }
    }
    arg0.field_1998[arg0.field_1999++] = var4;
};
