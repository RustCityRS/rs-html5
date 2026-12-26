import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 780 obf: bootstrap.ga.a
let field_6308: {
    // 780 obf: bootstrap._cnc
    field_3142: {
        method_3235: (arg0: boolean, arg1: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }) => void;
        method_3237: (arg0: boolean, arg1: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }) => void;
    };
    // 780 obf: bootstrap._ob
    field_3124: typeof ScriptRunner;
};
// 780 obf: bootstrap.ga.b
// 780 obf: bootstrap.ga
export class Core {
    private constructor() {}

    // 780 obf: bootstrap.ga._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cnc
        field_3142: {
            method_3235: (arg0: boolean, arg1: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }) => void;
            method_3237: (arg0: boolean, arg1: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }) => void;
        };
        // 780 obf: bootstrap._ob
        field_3124: typeof ScriptRunner;
    }): void {
        field_6308 = arg0;
    }
}

// 780 obf: bootstrap.bfm._wj._bce
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.intOperands[arg0.commandPointer];
};

// 780 obf: bootstrap.bfm._pwp._bce
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ub
        objectOperands: { method_2191: () => { serialID: number }; method_2192: () => { field_2543: unknown } }[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._uru
        field_3872: unknown[];
        // 780 obf: bootstrap._urv
        field_3873: unknown[];
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 780 obf: bootstrap._lax
        method_1976: (arg0: { method_2191: () => { serialID: number }; method_2192: () => { field_2543: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3872[var1.method_2191().serialID] as {
            // 780 obf: bootstrap._lax
            method_1976: (arg0: { method_2191: () => { serialID: number }; method_2192: () => { field_2543: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.field_3873[var1.method_2191().serialID] as {
            // 780 obf: bootstrap._lax
            method_1976: (arg0: { method_2191: () => { serialID: number }; method_2192: () => { field_2543: unknown } }) => unknown;
        };
    }
    const var3 = var1.method_2192().field_2543;
    if (var3 === BaseVarType.field_2537) {
        arg0.field_1998[arg0.field_1999++] = var2.method_1976(var1) as number;
    } else if (var3 === BaseVarType.field_2538) {
        const var4 = var2.method_1976(var1);
        arg0.field_2002[arg0.field_2003++] = var2.method_1976(var1) as NonNullable<typeof arg0.field_2002>[number];
    } else if (var3 === BaseVarType.field_2539) {
        let var5 = var2.method_1976(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.field_2000[arg0.field_2001++] = var5 as string;
    } else {
        throw new Error('1163 ');
    }
};

// 780 obf: bootstrap.bfm._pwr._bce
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ub
        objectOperands: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._uru
        field_3872: unknown[];
        // 780 obf: bootstrap._urv
        field_3873: unknown[];
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 780 obf: bootstrap._laz
        method_2932: (arg0: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3872[(var1.method_2191() as { serialID: number }).serialID] as {
            // 780 obf: bootstrap._laz
            method_2932: (arg0: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.field_3873[(var1.method_2191() as { serialID: number }).serialID] as {
            // 780 obf: bootstrap._laz
            method_2932: (arg0: { method_2191: () => unknown; method_2192: () => { field_2543: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.method_2192().field_2543;
    if (var3 === BaseVarType.field_2537) {
        if (var1.method_2191() === VarDomainType.field_2565) {
            field_6308.field_3142.method_3235(false, var1);
        }
        var2.method_2932(var1, arg0.field_1998[--arg0.field_1999]);
    } else if (var3 === BaseVarType.field_2538) {
        var2.method_2932(var1, arg0.field_2002[--arg0.field_2003]);
    } else if (var3 === BaseVarType.field_2539) {
        if (var1.method_2191() === VarDomainType.field_2565) {
            field_6308.field_3142.method_3237(false, var1);
        }
        var2.method_2932(var1, arg0.field_2000[--arg0.field_2001]);
    } else {
        throw new Error('1164 ');
    }
};

// 780 obf: bootstrap.bfm._pwv._bce
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ub
        objectOperands: string[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_2000[arg0.field_2001++] = arg0.objectOperands[arg0.commandPointer];
};

// 780 obf: bootstrap.bfm._pwx._bce
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 780 obf: bootstrap.bfm._pwz._bce
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1999 -= 2;
    if (arg0.field_1998[arg0.field_1999] !== arg0.field_1998[arg0.field_1999 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pxa._bce
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1999 -= 2;
    if (arg0.field_1998[arg0.field_1999] === arg0.field_1998[arg0.field_1999 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pxc._bce
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1999 -= 2;
    if (arg0.field_1998[arg0.field_1999] < arg0.field_1998[arg0.field_1999 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pxe._bce
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1999 -= 2;
    if (arg0.field_1998[arg0.field_1999] > arg0.field_1998[arg0.field_1999 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._qni._bce
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ud
        field_3874: number;
        // 780 obf: bootstrap._urr
        field_3875: {
            field_3832: { method_3132: () => unknown; method_3133: () => unknown; method_3134: () => unknown };
            commandPointer: unknown;
            field_3833: unknown;
            field_3834: unknown;
            field_3835: unknown;
        }[];
        // 780 obf: bootstrap._tn
        field_3832: { method_3132: () => unknown; method_3133: () => unknown; method_3134: () => unknown };
        // 780 obf: bootstrap._tp
        field_3467: unknown;
        // 780 obf: bootstrap._tv
        intOperands: unknown;
        // 780 obf: bootstrap._ub
        objectOperands: unknown;
        // 780 obf: bootstrap._tj
        commandPointer: unknown;
        // 780 obf: bootstrap._mzj
        field_3833: unknown;
        // 780 obf: bootstrap._mzk
        field_3834: unknown;
        // 780 obf: bootstrap._mzl
        field_3835: unknown;
    }
) => {
    if (arg0.field_3874 === 0) {
        return;
    }
    const var1 = arg0.field_3875[--arg0.field_3874];
    arg0.field_3832 = var1.field_3832;
    arg0.field_3467 = arg0.field_3832.method_3132();
    arg0.intOperands = arg0.field_3832.method_3133();
    arg0.objectOperands = arg0.field_3832.method_3134();
    arg0.commandPointer = var1.commandPointer;
    arg0.field_3833 = var1.field_3833;
    arg0.field_3834 = var1.field_3834;
    arg0.field_3835 = var1.field_3835;
};

// 780 obf: bootstrap.bfm._pwt._bce
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ub
        objectOperands: { method_2224: () => { method_2191: () => unknown } }[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._uru
        field_3872: unknown[];
        // 780 obf: bootstrap._urv
        field_3873: unknown[];
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 780 obf: bootstrap._lbc
        method_1974: (arg0: { method_2224: () => { method_2191: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3872[(var1.method_2224().method_2191() as { serialID: number }).serialID] as {
            // 780 obf: bootstrap._lbc
            method_1974: (arg0: { method_2224: () => { method_2191: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.field_3873[(var1.method_2224().method_2191() as { serialID: number }).serialID] as {
            // 780 obf: bootstrap._lbc
            method_1974: (arg0: { method_2224: () => { method_2191: () => unknown } }) => number;
        };
    }
    arg0.field_1998[arg0.field_1999++] = var2.method_1974(var1);
};

// 780 obf: bootstrap.bfm._pwu._bce
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ub
        objectOperands: { method_2224: () => { method_2191: () => unknown } }[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._uru
        field_3872: unknown[];
        // 780 obf: bootstrap._urv
        field_3873: unknown[];
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 780 obf: bootstrap._lbe
        method_2935: (arg0: { method_2224: () => { method_2191: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.field_3872[(var1.method_2224().method_2191() as { serialID: number }).serialID] as {
            // 780 obf: bootstrap._lbe
            method_2935: (arg0: { method_2224: () => { method_2191: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.field_3873[(var1.method_2224().method_2191() as { serialID: number }).serialID] as {
            // 780 obf: bootstrap._lbe
            method_2935: (arg0: { method_2224: () => { method_2191: () => unknown } }, arg1: number) => void;
        };
    }
    var2.method_2935(var1, arg0.field_1998[--arg0.field_1999]);
};

// 780 obf: bootstrap.bfm._pxg._bce
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1999 -= 2;
    if (arg0.field_1998[arg0.field_1999] <= arg0.field_1998[arg0.field_1999 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pxi._bce
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1999 -= 2;
    if (arg0.field_1998[arg0.field_1999] >= arg0.field_1998[arg0.field_1999 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pxk._bce
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._mzj
        field_3833: number[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3833[arg0.intOperands[arg0.commandPointer]];
};

// 780 obf: bootstrap.bfm._pxm._bce
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._mzj
        field_3833: number[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_3833[arg0.intOperands[arg0.commandPointer]] = arg0.field_1998[--arg0.field_1999];
};

// 780 obf: bootstrap.bfm._pxo._bce
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._mzk
        field_3834: string[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_2000[arg0.field_2001++] = arg0.field_3834[arg0.intOperands[arg0.commandPointer]];
};

// 780 obf: bootstrap.bfm._pxq._bce
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._mzk
        field_3834: string[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_3834[arg0.intOperands[arg0.commandPointer]] = arg0.field_2000[--arg0.field_2001];
};

// 780 obf: bootstrap.bfm._pxr._bce
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2001 -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.field_2000[arg0.field_2001 + var3];
    }
    arg0.field_2000[arg0.field_2001++] = var2;
};

// 780 obf: bootstrap.bfm._pxs._bce
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999--;
};

// 780 obf: bootstrap.bfm._pxt._bce
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001--;
};

// 780 obf: bootstrap.bfm._pxv._ihz
(ClientScriptOpCode._gosub_with_params.method_1551 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_2777(arg1[arg0], false);
};

// 780 obf: bootstrap.bfm._pxv._bce
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tn
        field_3832: {
            method_3135: () => number;
            method_3136: () => number;
            method_3137: () => number;
            method_3138: () => number;
            method_3139: () => number;
            method_3140: () => number;
            method_2834: () => unknown;
            method_3132: () => unknown;
            method_3133: () => number[];
            method_3134: () => unknown;
        };
        // 780 obf: bootstrap._mzj
        field_3833: unknown[];
        // 780 obf: bootstrap._mzk
        field_3834: unknown[];
        // 780 obf: bootstrap._mzl
        field_3835: unknown[];
        // 780 obf: bootstrap._ud
        field_3874: number;
        // 780 obf: bootstrap._urr
        field_3875: GoSubFrame[];
        // 780 obf: bootstrap._tp
        field_3467: unknown;
        // 780 obf: bootstrap._ub
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('1165 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<unknown>((var2 as { method_3135: () => unknown }).method_3135());
    const var4 = new Array<unknown>((var2 as { method_3136: () => unknown }).method_3136());
    const var5 = new Array<unknown>((var2 as { method_3137: () => unknown }).method_3137());
    const var6 = (var2 as { method_3138: () => number }).method_3138();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.field_1998[arg0.field_1999 - var6 + var7];
    }
    const var8 = (var2 as { method_3139: () => number }).method_3139();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.field_2000[arg0.field_2001 - var8 + var9];
    }
    const var10 = (var2 as { method_3140: () => number }).method_3140();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.field_2002[arg0.field_2003 - var10 + var11];
    }
    if (arg0.field_1999 < 0) {
        throw new Error('1166 ' + (var2 as { method_2834: () => string }).method_2834());
    }
    if (arg0.field_2001 < 0) {
        throw new Error('1167 ');
    }
    if (arg0.field_2003 < 0) {
        throw new Error('1168 ');
    }
    arg0.field_1999 -= var6;
    arg0.field_2001 -= var8;
    arg0.field_2003 -= var10;
    const var12 = GoSubFrame();
    (var12.field_3832 as {
        method_3135: () => number;
        method_3136: () => number;
        method_3137: () => number;
        method_3138: () => number;
        method_3139: () => number;
        method_3140: () => number;
        method_2834: () => unknown;
        method_3132: () => unknown;
        method_3133: () => number[];
        method_3134: () => unknown;
    } | null) = arg0.field_3832;
    var12.commandPointer = arg0.commandPointer;
    (var12.field_3833 as unknown[] | null) = arg0.field_3833;
    (var12.field_3834 as unknown[] | null) = arg0.field_3834;
    (var12.field_3835 as unknown[] | null) = arg0.field_3835;
    if (arg0.field_3874 >= arg0.field_3875.length) {
        throw new Error('1169 ' + arg0.field_3875.length + '1169 ');
    }
    arg0.field_3875[arg0.field_3874++] = var12;
    arg0.field_3832 = var2 as {
        method_3135: () => number;
        method_3136: () => number;
        method_3137: () => number;
        method_3138: () => number;
        method_3139: () => number;
        method_3140: () => number;
        method_2834: () => unknown;
        method_3132: () => unknown;
        method_3133: () => number[];
        method_3134: () => unknown;
    };
    arg0.field_3467 = (var2 as { method_3132: () => unknown }).method_3132();
    arg0.intOperands = (var2 as { method_3133: () => number[] }).method_3133();
    arg0.objectOperands = (var2 as { method_3134: () => unknown }).method_3134();
    arg0.commandPointer = -1;
    arg0.field_3833 = var3;
    arg0.field_3834 = var4;
    arg0.field_3835 = var5;
};

// 780 obf: bootstrap.bfm._pxx._bce
ClientScriptOpCode.field_1843.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.field_1998[--arg0.field_1999];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('1170 ' + var3 + '1170 ' + var1);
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

// 780 obf: bootstrap.bfm._pxz._bce
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_1998[--arg0.field_1999];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1171 ' + var2 + '1171 ' + var1);
    }
    arg0.field_1998[arg0.field_1999++] = arg0.arrayData[var1][var2];
};

// 780 obf: bootstrap.bfm._pya._bce
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_1999 -= 2;
    const var2 = arg0.field_1998[arg0.field_1999];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1172 ' + var2 + '1172 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.field_1998[arg0.field_1999 + 1];
};

// 780 obf: bootstrap.bfm._pyc._bce
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tn
        field_3832: { method_3141: () => number[][] };
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.field_3832.method_3141()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.field_1998[--arg0.field_1999]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 780 obf: bootstrap.bfm._wk._bce
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ub
        objectOperands: unknown[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_2002[arg0.field_2003++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.field_2002>[number];
};

// 780 obf: bootstrap.bfm._pye._bce
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2003--;
};

// 780 obf: bootstrap.bfm._pyf._bce
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._mzl
        field_3835: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_2002[arg0.field_2003++] = arg0.field_3835[arg0.intOperands[arg0.commandPointer]] as NonNullable<
        typeof arg0.field_2002
    >[number];
};

// 780 obf: bootstrap.bfm._pyg._bce
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._mzl
        field_3835: unknown[];
        // 780 obf: bootstrap._tv
        intOperands: number[];
        // 780 obf: bootstrap._tj
        commandPointer: number;
    }
): void => {
    arg0.field_3835[arg0.intOperands[arg0.commandPointer]] = arg0.field_2002[--arg0.field_2003];
};

// 780 obf: bootstrap.bfm._pyi._bce
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    arg0.field_2003 -= 2;
    if (arg0.field_2002[arg0.field_2003] != arg0.field_2002[arg0.field_2003 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pyk._bce
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    arg0.field_2003 -= 2;
    if (arg0.field_2002[arg0.field_2003] == arg0.field_2002[arg0.field_2003 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pym._bce
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    arg0.field_2003 -= 2;
    if (arg0.field_2002[arg0.field_2003] < arg0.field_2002[arg0.field_2003 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pyn._bce
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    arg0.field_2003 -= 2;
    if (arg0.field_2002[arg0.field_2003] > arg0.field_2002[arg0.field_2003 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pyo._bce
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    arg0.field_2003 -= 2;
    if (arg0.field_2002[arg0.field_2003] <= arg0.field_2002[arg0.field_2003 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pyp._bce
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    arg0.field_2003 -= 2;
    if (arg0.field_2002[arg0.field_2003] >= arg0.field_2002[arg0.field_2003 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pyr._bce
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    if (arg0.field_1998[--arg0.field_1999] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._pyt._bce
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._tj
        commandPointer: number;
        // 780 obf: bootstrap._tv
        intOperands: number[];
    }
): void => {
    if (arg0.field_1998[--arg0.field_1999] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 780 obf: bootstrap.bfm._sbw._bce
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6308.field_3124.method_3628();
};
