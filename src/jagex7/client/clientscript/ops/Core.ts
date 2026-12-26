import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { ScriptVarType } from '../../../game/runetek5/config/vartype/ScriptVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 831 obf: bootstrap.bfa.a
let field_6435: {
    // 831 obf: bootstrap._cnq
    field_287: {
        method_3605: (arg0: boolean, arg1: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }) => void;
        method_3607: (arg0: boolean, arg1: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }) => void;
    };
    // 831 obf: bootstrap._on
    field_2256: typeof ScriptRunner;
};
// 831 obf: bootstrap.bfa.b
// 831 obf: bootstrap.bfa
export class Core {
    private constructor() {}

    // 831 obf: bootstrap.bfa._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnq
        field_287: {
            method_3605: (arg0: boolean, arg1: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }) => void;
            method_3607: (arg0: boolean, arg1: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }) => void;
        };
        // 831 obf: bootstrap._on
        field_2256: typeof ScriptRunner;
    }): void {
        field_6435 = arg0;
    }
}

// 831 obf: bootstrap.re._xb._bcq
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.intOperands[arg0.commandPointer];
};

// 831 obf: bootstrap.re._qwe._bcq
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uo
        objectOperands: { method_3616: () => { serialID: number }; method_1851: () => { field_1998: unknown } }[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._wer
        primaryVarDomains: unknown[];
        // 831 obf: bootstrap._wet
        secondaryVarDomains: unknown[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 831 obf: bootstrap._lpl
        getVarValue: (arg0: { method_3616: () => { serialID: number }; method_1851: () => { field_1998: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[var1.method_3616().serialID] as {
            // 831 obf: bootstrap._lpl
            getVarValue: (arg0: { method_3616: () => { serialID: number }; method_1851: () => { field_1998: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.secondaryVarDomains[var1.method_3616().serialID] as {
            // 831 obf: bootstrap._lpl
            getVarValue: (arg0: { method_3616: () => { serialID: number }; method_1851: () => { field_1998: unknown } }) => unknown;
        };
    }
    const var3 = var1.method_1851().field_1998;
    if (var3 === BaseVarType.field_1992) {
        arg0.field_639[arg0.field_640++] = var2.getVarValue(var1) as number;
    } else if (var3 === BaseVarType.field_1993) {
        const var4 = var2.getVarValue(var1);
        arg0.longStack[arg0.longStackPointer++] = var2.getVarValue(var1) as NonNullable<typeof arg0.longStack>[number];
    } else if (var3 === BaseVarType.field_1994) {
        let var5 = var2.getVarValue(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.field_641[arg0.field_642++] = var5 as string;
    } else {
        throw new Error('559 ');
    }
};

// 831 obf: bootstrap.re._qwf._bcq
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uo
        objectOperands: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._wer
        primaryVarDomains: unknown[];
        // 831 obf: bootstrap._wet
        secondaryVarDomains: unknown[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 831 obf: bootstrap._lpp
        setVarValue: (arg0: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_3616() as { serialID: number }).serialID] as {
            // 831 obf: bootstrap._lpp
            setVarValue: (arg0: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_3616() as { serialID: number }).serialID] as {
            // 831 obf: bootstrap._lpp
            setVarValue: (arg0: { method_3616: () => unknown; method_1851: () => { field_1998: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.method_1851().field_1998;
    if (var3 === BaseVarType.field_1992) {
        if (var1.method_3616() === VarDomainType.field_2127) {
            field_6435.field_287.method_3605(false, var1);
        }
        var2.setVarValue(var1, arg0.field_639[--arg0.field_640]);
    } else if (var3 === BaseVarType.field_1993) {
        var2.setVarValue(var1, arg0.longStack[--arg0.longStackPointer]);
    } else if (var3 === BaseVarType.field_1994) {
        if (var1.method_3616() === VarDomainType.field_2127) {
            field_6435.field_287.method_3607(false, var1);
        }
        var2.setVarValue(var1, arg0.field_641[--arg0.field_642]);
    } else {
        throw new Error('560 ');
    }
};

// 831 obf: bootstrap.re._qwk._bcq
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uo
        objectOperands: string[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_641[arg0.field_642++] = arg0.objectOperands[arg0.commandPointer];
};

// 831 obf: bootstrap.re._qwl._bcq
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 831 obf: bootstrap.re._qwn._bcq
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_640 -= 2;
    if (arg0.field_639[arg0.field_640] !== arg0.field_639[arg0.field_640 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qwo._bcq
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_640 -= 2;
    if (arg0.field_639[arg0.field_640] === arg0.field_639[arg0.field_640 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qwp._bcq
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_640 -= 2;
    if (arg0.field_639[arg0.field_640] < arg0.field_639[arg0.field_640 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qwq._bcq
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_640 -= 2;
    if (arg0.field_639[arg0.field_640] > arg0.field_639[arg0.field_640 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._roi._bcq
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ur
        gosubFrameCursor: number;
        // 831 obf: bootstrap._wen
        gosubFrames: {
            field_2723: { method_2162: () => unknown; method_2163: () => unknown; method_2164: () => unknown };
            commandPointer: unknown;
            field_2724: unknown;
            field_2725: unknown;
            field_2726: unknown;
        }[];
        // 831 obf: bootstrap._uk
        field_2723: { method_2162: () => unknown; method_2163: () => unknown; method_2164: () => unknown };
        // 831 obf: bootstrap._ul
        field_2728: unknown;
        // 831 obf: bootstrap._um
        intOperands: unknown;
        // 831 obf: bootstrap._uo
        objectOperands: unknown;
        // 831 obf: bootstrap._uj
        commandPointer: unknown;
        // 831 obf: bootstrap._ntv
        field_2724: unknown;
        // 831 obf: bootstrap._ntw
        field_2725: unknown;
        // 831 obf: bootstrap._nty
        field_2726: unknown;
    }
) => {
    if (arg0.gosubFrameCursor === 0) {
        return;
    }
    const var1 = arg0.gosubFrames[--arg0.gosubFrameCursor];
    arg0.field_2723 = var1.field_2723;
    arg0.field_2728 = arg0.field_2723.method_2162();
    arg0.intOperands = arg0.field_2723.method_2163();
    arg0.objectOperands = arg0.field_2723.method_2164();
    arg0.commandPointer = var1.commandPointer;
    arg0.field_2724 = var1.field_2724;
    arg0.field_2725 = var1.field_2725;
    arg0.field_2726 = var1.field_2726;
};

// 831 obf: bootstrap.re._qwg._bcq
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uo
        objectOperands: { method_1593: () => { method_3616: () => unknown } }[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._wer
        primaryVarDomains: unknown[];
        // 831 obf: bootstrap._wet
        secondaryVarDomains: unknown[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 831 obf: bootstrap._lpt
        getVarBitValue: (arg0: { method_1593: () => { method_3616: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_1593().method_3616() as { serialID: number }).serialID] as {
            // 831 obf: bootstrap._lpt
            getVarBitValue: (arg0: { method_1593: () => { method_3616: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_1593().method_3616() as { serialID: number }).serialID] as {
            // 831 obf: bootstrap._lpt
            getVarBitValue: (arg0: { method_1593: () => { method_3616: () => unknown } }) => number;
        };
    }
    arg0.field_639[arg0.field_640++] = var2.getVarBitValue(var1);
};

// 831 obf: bootstrap.re._qwi._bcq
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uo
        objectOperands: { method_1593: () => { method_3616: () => unknown } }[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._wer
        primaryVarDomains: unknown[];
        // 831 obf: bootstrap._wet
        secondaryVarDomains: unknown[];
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 831 obf: bootstrap._lpv
        setVarBitValue: (arg0: { method_1593: () => { method_3616: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_1593().method_3616() as { serialID: number }).serialID] as {
            // 831 obf: bootstrap._lpv
            setVarBitValue: (arg0: { method_1593: () => { method_3616: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_1593().method_3616() as { serialID: number }).serialID] as {
            // 831 obf: bootstrap._lpv
            setVarBitValue: (arg0: { method_1593: () => { method_3616: () => unknown } }, arg1: number) => void;
        };
    }
    var2.setVarBitValue(var1, arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._qws._bcq
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_640 -= 2;
    if (arg0.field_639[arg0.field_640] <= arg0.field_639[arg0.field_640 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qwu._bcq
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_640 -= 2;
    if (arg0.field_639[arg0.field_640] >= arg0.field_639[arg0.field_640 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qww._bcq
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ntv
        field_2724: number[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.field_2724[arg0.intOperands[arg0.commandPointer]];
};

// 831 obf: bootstrap.re._qwy._bcq
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ntv
        field_2724: number[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_2724[arg0.intOperands[arg0.commandPointer]] = arg0.field_639[--arg0.field_640];
};

// 831 obf: bootstrap.re._qxa._bcq
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ntw
        field_2725: string[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_641[arg0.field_642++] = arg0.field_2725[arg0.intOperands[arg0.commandPointer]];
};

// 831 obf: bootstrap.re._qxb._bcq
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ntw
        field_2725: string[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_2725[arg0.intOperands[arg0.commandPointer]] = arg0.field_641[--arg0.field_642];
};

// 831 obf: bootstrap.re._qxc._bcq
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_642 -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.field_641[arg0.field_642 + var3];
    }
    arg0.field_641[arg0.field_642++] = var2;
};

// 831 obf: bootstrap.re._qxe._bcq
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_640--;
};

// 831 obf: bootstrap.re._qxf._bcq
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_642--;
};

// 831 obf: bootstrap.re._qxg._iuf
(ClientScriptOpCode._gosub_with_params.method_140 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_2175(arg1[arg0], false);
};

// 831 obf: bootstrap.re._qxg._bcq
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uk
        field_2723: {
            method_2165: () => number;
            method_2166: () => number;
            method_2167: () => number;
            method_2168: () => number;
            method_2169: () => number;
            method_2170: () => number;
            method_2161: () => unknown;
            method_2162: () => unknown;
            method_2163: () => number[];
            method_2164: () => unknown;
        };
        // 831 obf: bootstrap._ntv
        field_2724: unknown[];
        // 831 obf: bootstrap._ntw
        field_2725: unknown[];
        // 831 obf: bootstrap._nty
        field_2726: unknown[];
        // 831 obf: bootstrap._ur
        gosubFrameCursor: number;
        // 831 obf: bootstrap._wen
        gosubFrames: GoSubFrame[];
        // 831 obf: bootstrap._ul
        field_2728: unknown;
        // 831 obf: bootstrap._uo
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('561 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<unknown>((var2 as { method_2165: () => unknown }).method_2165());
    const var4 = new Array<unknown>((var2 as { method_2166: () => unknown }).method_2166());
    const var5 = new Array<unknown>((var2 as { method_2167: () => unknown }).method_2167());
    const var6 = (var2 as { method_2168: () => number }).method_2168();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.field_639[arg0.field_640 - var6 + var7];
    }
    const var8 = (var2 as { method_2169: () => number }).method_2169();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.field_641[arg0.field_642 - var8 + var9];
    }
    const var10 = (var2 as { method_2170: () => number }).method_2170();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.longStack[arg0.longStackPointer - var10 + var11];
    }
    if (arg0.field_640 < 0) {
        throw new Error('562 ' + (var2 as { method_2161: () => string }).method_2161());
    }
    if (arg0.field_642 < 0) {
        throw new Error('563 ');
    }
    if (arg0.longStackPointer < 0) {
        throw new Error('564 ');
    }
    arg0.field_640 -= var6;
    arg0.field_642 -= var8;
    arg0.longStackPointer -= var10;
    const var12 = GoSubFrame();
    (var12.field_2723 as {
        method_2165: () => number;
        method_2166: () => number;
        method_2167: () => number;
        method_2168: () => number;
        method_2169: () => number;
        method_2170: () => number;
        method_2161: () => unknown;
        method_2162: () => unknown;
        method_2163: () => number[];
        method_2164: () => unknown;
    } | null) = arg0.field_2723;
    var12.commandPointer = arg0.commandPointer;
    (var12.field_2724 as unknown[] | null) = arg0.field_2724;
    (var12.field_2725 as unknown[] | null) = arg0.field_2725;
    (var12.field_2726 as unknown[] | null) = arg0.field_2726;
    if (arg0.gosubFrameCursor >= arg0.gosubFrames.length) {
        throw new Error('565 ' + arg0.gosubFrames.length + '565 ');
    }
    arg0.gosubFrames[arg0.gosubFrameCursor++] = var12;
    arg0.field_2723 = var2 as {
        method_2165: () => number;
        method_2166: () => number;
        method_2167: () => number;
        method_2168: () => number;
        method_2169: () => number;
        method_2170: () => number;
        method_2161: () => unknown;
        method_2162: () => unknown;
        method_2163: () => number[];
        method_2164: () => unknown;
    };
    arg0.field_2728 = (var2 as { method_2162: () => unknown }).method_2162();
    arg0.intOperands = (var2 as { method_2163: () => number[] }).method_2163();
    arg0.objectOperands = (var2 as { method_2164: () => unknown }).method_2164();
    arg0.commandPointer = -1;
    arg0.field_2724 = var3;
    arg0.field_2725 = var4;
    arg0.field_2726 = var5;
};

// 831 obf: bootstrap.re._qxh._bcq
ClientScriptOpCode._define_array.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.field_639[--arg0.field_640];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('566 ' + var3 + '566 ' + var1);
    }
    arg0.arraySize[var1] = var3;
    let var4 = -1;
    if (var2 === ScriptVarType.field_1996.serialID) {
        var4 = 0;
    }
    for (let var5 = 0; var5 < var3; var5++) {
        arg0.arrayData[var1][var5] = var4;
    }
};

// 831 obf: bootstrap.re._qxj._bcq
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_639[--arg0.field_640];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('567 ' + var2 + '567 ' + var1);
    }
    arg0.field_639[arg0.field_640++] = arg0.arrayData[var1][var2];
};

// 831 obf: bootstrap.re._qxl._bcq
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_640 -= 2;
    const var2 = arg0.field_639[arg0.field_640];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('568 ' + var2 + '568 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.field_639[arg0.field_640 + 1];
};

// 831 obf: bootstrap.re._qxm._bcq
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uk
        field_2723: { method_2171: () => number[][] };
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    const var1 = arg0.field_2723.method_2171()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.field_639[--arg0.field_640]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 831 obf: bootstrap.re._xf._bcq
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uo
        objectOperands: unknown[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.longStack>[number];
};

// 831 obf: bootstrap.re._qxo._bcq
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.longStackPointer--;
};

// 831 obf: bootstrap.re._qxp._bcq
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._nty
        field_2726: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.field_2726[arg0.intOperands[arg0.commandPointer]] as NonNullable<
        typeof arg0.longStack
    >[number];
};

// 831 obf: bootstrap.re._qxq._bcq
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._nty
        field_2726: unknown[];
        // 831 obf: bootstrap._um
        intOperands: number[];
        // 831 obf: bootstrap._uj
        commandPointer: number;
    }
): void => {
    arg0.field_2726[arg0.intOperands[arg0.commandPointer]] = arg0.longStack[--arg0.longStackPointer];
};

// 831 obf: bootstrap.re._qxs._bcq
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] != arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qxu._bcq
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] == arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qxw._bcq
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] < arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qxy._bcq
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] > arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qxz._bcq
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] <= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qyb._bcq
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] >= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qyd._bcq
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    if (arg0.field_639[--arg0.field_640] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._qye._bcq
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uj
        commandPointer: number;
        // 831 obf: bootstrap._um
        intOperands: number[];
    }
): void => {
    if (arg0.field_639[--arg0.field_640] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 831 obf: bootstrap.re._tez._bcq
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6435.field_2256.method_3617();
};
