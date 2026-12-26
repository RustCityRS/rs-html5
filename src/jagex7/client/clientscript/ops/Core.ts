import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 783 obf: bootstrap.sr.a
let field_6453: {
    // 783 obf: bootstrap._cmp
    field_2236: {
        method_1910: (arg0: boolean, arg1: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }) => void;
        method_1912: (arg0: boolean, arg1: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }) => void;
    };
    // 783 obf: bootstrap._of
    field_2840: typeof ScriptRunner;
};
// 783 obf: bootstrap.sr.b
// 783 obf: bootstrap.sr
export class Core {
    private constructor() {}

    // 783 obf: bootstrap.sr._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cmp
        field_2236: {
            method_1910: (arg0: boolean, arg1: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }) => void;
            method_1912: (arg0: boolean, arg1: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }) => void;
        };
        // 783 obf: bootstrap._of
        field_2840: typeof ScriptRunner;
    }): void {
        field_6453 = arg0;
    }
}

// 783 obf: bootstrap.bfl._wg._bbq
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.intOperands[arg0.commandPointer];
};

// 783 obf: bootstrap.bfl._pwk._bbq
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tw
        objectOperands: { method_3756: () => { serialID: number }; method_2477: () => { field_1792: unknown } }[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._usz
        field_3972: unknown[];
        // 783 obf: bootstrap._utb
        field_3973: unknown[];
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 783 obf: bootstrap._lao
        method_1885: (arg0: { method_3756: () => { serialID: number }; method_2477: () => { field_1792: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3972[var1.method_3756().serialID] as {
            // 783 obf: bootstrap._lao
            method_1885: (arg0: { method_3756: () => { serialID: number }; method_2477: () => { field_1792: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.field_3973[var1.method_3756().serialID] as {
            // 783 obf: bootstrap._lao
            method_1885: (arg0: { method_3756: () => { serialID: number }; method_2477: () => { field_1792: unknown } }) => unknown;
        };
    }
    const var3 = var1.method_2477().field_1792;
    if (var3 === BaseVarType.field_1786) {
        arg0.field_822[arg0.field_823++] = var2.method_1885(var1) as number;
    } else if (var3 === BaseVarType.field_1787) {
        const var4 = var2.method_1885(var1);
        arg0.field_826[arg0.field_827++] = var2.method_1885(var1) as NonNullable<typeof arg0.field_826>[number];
    } else if (var3 === BaseVarType.field_1788) {
        let var5 = var2.method_1885(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.field_824[arg0.field_825++] = var5 as string;
    } else {
        throw new Error('1447 ');
    }
};

// 783 obf: bootstrap.bfl._pwl._bbq
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tw
        objectOperands: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._usz
        field_3972: unknown[];
        // 783 obf: bootstrap._utb
        field_3973: unknown[];
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 783 obf: bootstrap._las
        method_2312: (arg0: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3972[(var1.method_3756() as { serialID: number }).serialID] as {
            // 783 obf: bootstrap._las
            method_2312: (arg0: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.field_3973[(var1.method_3756() as { serialID: number }).serialID] as {
            // 783 obf: bootstrap._las
            method_2312: (arg0: { method_3756: () => unknown; method_2477: () => { field_1792: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.method_2477().field_1792;
    if (var3 === BaseVarType.field_1786) {
        if (var1.method_3756() === VarDomainType.field_1817) {
            field_6453.field_2236.method_1910(false, var1);
        }
        var2.method_2312(var1, arg0.field_822[--arg0.field_823]);
    } else if (var3 === BaseVarType.field_1787) {
        var2.method_2312(var1, arg0.field_826[--arg0.field_827]);
    } else if (var3 === BaseVarType.field_1788) {
        if (var1.method_3756() === VarDomainType.field_1817) {
            field_6453.field_2236.method_1912(false, var1);
        }
        var2.method_2312(var1, arg0.field_824[--arg0.field_825]);
    } else {
        throw new Error('1448 ');
    }
};

// 783 obf: bootstrap.bfl._pwp._bbq
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tw
        objectOperands: string[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_824[arg0.field_825++] = arg0.objectOperands[arg0.commandPointer];
};

// 783 obf: bootstrap.bfl._pwr._bbq
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 783 obf: bootstrap.bfl._pws._bbq
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_823 -= 2;
    if (arg0.field_822[arg0.field_823] !== arg0.field_822[arg0.field_823 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pwu._bbq
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_823 -= 2;
    if (arg0.field_822[arg0.field_823] === arg0.field_822[arg0.field_823 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pwv._bbq
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_823 -= 2;
    if (arg0.field_822[arg0.field_823] < arg0.field_822[arg0.field_823 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pwx._bbq
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_823 -= 2;
    if (arg0.field_822[arg0.field_823] > arg0.field_822[arg0.field_823 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._qmv._bbq
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ty
        field_3974: number;
        // 783 obf: bootstrap._usx
        field_3975: {
            field_3039: { method_2509: () => unknown; method_2510: () => unknown; method_2511: () => unknown };
            commandPointer: unknown;
            field_3040: unknown;
            field_3041: unknown;
            field_3042: unknown;
        }[];
        // 783 obf: bootstrap._tq
        field_3039: { method_2509: () => unknown; method_2510: () => unknown; method_2511: () => unknown };
        // 783 obf: bootstrap._ts
        field_3010: unknown;
        // 783 obf: bootstrap._tu
        intOperands: unknown;
        // 783 obf: bootstrap._tw
        objectOperands: unknown;
        // 783 obf: bootstrap._tp
        commandPointer: unknown;
        // 783 obf: bootstrap._myl
        field_3040: unknown;
        // 783 obf: bootstrap._myn
        field_3041: unknown;
        // 783 obf: bootstrap._myo
        field_3042: unknown;
    }
) => {
    if (arg0.field_3974 === 0) {
        return;
    }
    const var1 = arg0.field_3975[--arg0.field_3974];
    arg0.field_3039 = var1.field_3039;
    arg0.field_3010 = arg0.field_3039.method_2509();
    arg0.intOperands = arg0.field_3039.method_2510();
    arg0.objectOperands = arg0.field_3039.method_2511();
    arg0.commandPointer = var1.commandPointer;
    arg0.field_3040 = var1.field_3040;
    arg0.field_3041 = var1.field_3041;
    arg0.field_3042 = var1.field_3042;
};

// 783 obf: bootstrap.bfl._pwn._bbq
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tw
        objectOperands: { method_2310: () => { method_3756: () => unknown } }[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._usz
        field_3972: unknown[];
        // 783 obf: bootstrap._utb
        field_3973: unknown[];
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 783 obf: bootstrap._lav
        method_1883: (arg0: { method_2310: () => { method_3756: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3972[(var1.method_2310().method_3756() as { serialID: number }).serialID] as {
            // 783 obf: bootstrap._lav
            method_1883: (arg0: { method_2310: () => { method_3756: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.field_3973[(var1.method_2310().method_3756() as { serialID: number }).serialID] as {
            // 783 obf: bootstrap._lav
            method_1883: (arg0: { method_2310: () => { method_3756: () => unknown } }) => number;
        };
    }
    arg0.field_822[arg0.field_823++] = var2.method_1883(var1);
};

// 783 obf: bootstrap.bfl._pwo._bbq
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tw
        objectOperands: { method_2310: () => { method_3756: () => unknown } }[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._usz
        field_3972: unknown[];
        // 783 obf: bootstrap._utb
        field_3973: unknown[];
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 783 obf: bootstrap._lax
        method_2314: (arg0: { method_2310: () => { method_3756: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3972[(var1.method_2310().method_3756() as { serialID: number }).serialID] as {
            // 783 obf: bootstrap._lax
            method_2314: (arg0: { method_2310: () => { method_3756: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.field_3973[(var1.method_2310().method_3756() as { serialID: number }).serialID] as {
            // 783 obf: bootstrap._lax
            method_2314: (arg0: { method_2310: () => { method_3756: () => unknown } }, arg1: number) => void;
        };
    }
    var2.method_2314(var1, arg0.field_822[--arg0.field_823]);
};

// 783 obf: bootstrap.bfl._pwz._bbq
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_823 -= 2;
    if (arg0.field_822[arg0.field_823] <= arg0.field_822[arg0.field_823 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pxb._bbq
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_823 -= 2;
    if (arg0.field_822[arg0.field_823] >= arg0.field_822[arg0.field_823 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pxc._bbq
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._myl
        field_3040: number[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_822[arg0.field_823++] = arg0.field_3040[arg0.intOperands[arg0.commandPointer]];
};

// 783 obf: bootstrap.bfl._pxd._bbq
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._myl
        field_3040: number[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_3040[arg0.intOperands[arg0.commandPointer]] = arg0.field_822[--arg0.field_823];
};

// 783 obf: bootstrap.bfl._pxf._bbq
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._myn
        field_3041: string[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_824[arg0.field_825++] = arg0.field_3041[arg0.intOperands[arg0.commandPointer]];
};

// 783 obf: bootstrap.bfl._pxh._bbq
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._myn
        field_3041: string[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_3041[arg0.intOperands[arg0.commandPointer]] = arg0.field_824[--arg0.field_825];
};

// 783 obf: bootstrap.bfl._pxj._bbq
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_825 -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.field_824[arg0.field_825 + var3];
    }
    arg0.field_824[arg0.field_825++] = var2;
};

// 783 obf: bootstrap.bfl._pxk._bbq
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_823--;
};

// 783 obf: bootstrap.bfl._pxm._bbq
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_825--;
};

// 783 obf: bootstrap.bfl._pxo._ihe
(ClientScriptOpCode._gosub_with_params.method_644 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_2520(arg1[arg0], false);
};

// 783 obf: bootstrap.bfl._pxo._bbq
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tq
        field_3039: {
            method_2512: () => number;
            method_2513: () => number;
            method_2514: () => number;
            method_2515: () => number;
            method_2516: () => number;
            method_2517: () => number;
            method_2508: () => unknown;
            method_2509: () => unknown;
            method_2510: () => number[];
            method_2511: () => unknown;
        };
        // 783 obf: bootstrap._myl
        field_3040: unknown[];
        // 783 obf: bootstrap._myn
        field_3041: unknown[];
        // 783 obf: bootstrap._myo
        field_3042: unknown[];
        // 783 obf: bootstrap._ty
        field_3974: number;
        // 783 obf: bootstrap._usx
        field_3975: GoSubFrame[];
        // 783 obf: bootstrap._ts
        field_3010: unknown;
        // 783 obf: bootstrap._tw
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('1449 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<unknown>((var2 as { method_2512: () => unknown }).method_2512());
    const var4 = new Array<unknown>((var2 as { method_2513: () => unknown }).method_2513());
    const var5 = new Array<unknown>((var2 as { method_2514: () => unknown }).method_2514());
    const var6 = (var2 as { method_2515: () => number }).method_2515();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.field_822[arg0.field_823 - var6 + var7];
    }
    const var8 = (var2 as { method_2516: () => number }).method_2516();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.field_824[arg0.field_825 - var8 + var9];
    }
    const var10 = (var2 as { method_2517: () => number }).method_2517();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.field_826[arg0.field_827 - var10 + var11];
    }
    if (arg0.field_823 < 0) {
        throw new Error('1450 ' + (var2 as { method_2508: () => string }).method_2508());
    }
    if (arg0.field_825 < 0) {
        throw new Error('1451 ');
    }
    if (arg0.field_827 < 0) {
        throw new Error('1452 ');
    }
    arg0.field_823 -= var6;
    arg0.field_825 -= var8;
    arg0.field_827 -= var10;
    const var12 = GoSubFrame();
    (var12.field_3039 as {
        method_2512: () => number;
        method_2513: () => number;
        method_2514: () => number;
        method_2515: () => number;
        method_2516: () => number;
        method_2517: () => number;
        method_2508: () => unknown;
        method_2509: () => unknown;
        method_2510: () => number[];
        method_2511: () => unknown;
    } | null) = arg0.field_3039;
    var12.commandPointer = arg0.commandPointer;
    (var12.field_3040 as unknown[] | null) = arg0.field_3040;
    (var12.field_3041 as unknown[] | null) = arg0.field_3041;
    (var12.field_3042 as unknown[] | null) = arg0.field_3042;
    if (arg0.field_3974 >= arg0.field_3975.length) {
        throw new Error('1453 ' + arg0.field_3975.length + '1453 ');
    }
    arg0.field_3975[arg0.field_3974++] = var12;
    arg0.field_3039 = var2 as {
        method_2512: () => number;
        method_2513: () => number;
        method_2514: () => number;
        method_2515: () => number;
        method_2516: () => number;
        method_2517: () => number;
        method_2508: () => unknown;
        method_2509: () => unknown;
        method_2510: () => number[];
        method_2511: () => unknown;
    };
    arg0.field_3010 = (var2 as { method_2509: () => unknown }).method_2509();
    arg0.intOperands = (var2 as { method_2510: () => number[] }).method_2510();
    arg0.objectOperands = (var2 as { method_2511: () => unknown }).method_2511();
    arg0.commandPointer = -1;
    arg0.field_3040 = var3;
    arg0.field_3041 = var4;
    arg0.field_3042 = var5;
};

// 783 obf: bootstrap.bfl._pxp._bbq
ClientScriptOpCode.field_667.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.field_822[--arg0.field_823];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('1454 ' + var3 + '1454 ' + var1);
    }
    arg0.arraySize[var1] = var3;
    let var4 = -1;
    if (var2 === 'i'.charCodeAt(0)) {
        var4 = 0;
    }
    for (let var5 = 0; var5 < var3; var5++) {
        arg0.arrayData[var1][var5] = var4;
    }
};

// 783 obf: bootstrap.bfl._pxq._bbq
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_822[--arg0.field_823];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1455 ' + var2 + '1455 ' + var1);
    }
    arg0.field_822[arg0.field_823++] = arg0.arrayData[var1][var2];
};

// 783 obf: bootstrap.bfl._pxr._bbq
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_823 -= 2;
    const var2 = arg0.field_822[arg0.field_823];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1456 ' + var2 + '1456 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.field_822[arg0.field_823 + 1];
};

// 783 obf: bootstrap.bfl._pxt._bbq
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tq
        field_3039: { method_2518: () => number[][] };
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    const var1 = arg0.field_3039.method_2518()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.field_822[--arg0.field_823]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 783 obf: bootstrap.bfl._wh._bbq
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tw
        objectOperands: unknown[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_826[arg0.field_827++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.field_826>[number];
};

// 783 obf: bootstrap.bfl._pxu._bbq
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_827--;
};

// 783 obf: bootstrap.bfl._pxw._bbq
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._myo
        field_3042: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_826[arg0.field_827++] = arg0.field_3042[arg0.intOperands[arg0.commandPointer]] as NonNullable<typeof arg0.field_826>[number];
};

// 783 obf: bootstrap.bfl._pxy._bbq
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._myo
        field_3042: unknown[];
        // 783 obf: bootstrap._tu
        intOperands: number[];
        // 783 obf: bootstrap._tp
        commandPointer: number;
    }
): void => {
    arg0.field_3042[arg0.intOperands[arg0.commandPointer]] = arg0.field_826[--arg0.field_827];
};

// 783 obf: bootstrap.bfl._pxz._bbq
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.field_827 -= 2;
    if (arg0.field_826[arg0.field_827] != arg0.field_826[arg0.field_827 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pya._bbq
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.field_827 -= 2;
    if (arg0.field_826[arg0.field_827] == arg0.field_826[arg0.field_827 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pyc._bbq
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.field_827 -= 2;
    if (arg0.field_826[arg0.field_827] < arg0.field_826[arg0.field_827 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pye._bbq
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.field_827 -= 2;
    if (arg0.field_826[arg0.field_827] > arg0.field_826[arg0.field_827 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pyf._bbq
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.field_827 -= 2;
    if (arg0.field_826[arg0.field_827] <= arg0.field_826[arg0.field_827 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pyh._bbq
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.field_827 -= 2;
    if (arg0.field_826[arg0.field_827] >= arg0.field_826[arg0.field_827 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pyj._bbq
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    if (arg0.field_822[--arg0.field_823] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._pyk._bbq
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._tp
        commandPointer: number;
        // 783 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    if (arg0.field_822[--arg0.field_823] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 783 obf: bootstrap.bfl._scp._bbq
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6453.field_2840.method_3805();
};
