import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { ScriptVarType } from '../../../game/runetek5/config/vartype/ScriptVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 858 obf: bootstrap.ccm.a
let field_4566: {
    // 858 obf: bootstrap._cny
    delayedStateChange: {
        method_2576: (arg0: boolean, arg1: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }) => void;
        method_2577: (arg0: boolean, arg1: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }) => void;
    };
    // 858 obf: bootstrap._of
    scriptRunner: typeof ScriptRunner;
};
// 858 obf: bootstrap.ccm.b
// 858 obf: bootstrap.ccm
export class Core {
    private constructor() {}

    // 858 obf: bootstrap.ccm._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cny
        delayedStateChange: {
            method_2576: (arg0: boolean, arg1: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }) => void;
            method_2577: (arg0: boolean, arg1: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }) => void;
        };
        // 858 obf: bootstrap._of
        scriptRunner: typeof ScriptRunner;
    }): void {
        field_4566 = arg0;
    }
}

// 858 obf: bootstrap.bli._wr._bcc
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.intOperands[arg0.commandPointer];
};

// 858 obf: bootstrap.bli._qwh._bcc
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._uh
        objectOperands: { getDomain: () => { serialID: number }; getScriptVarType: () => { baseVarType: unknown } }[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._whd
        primaryVarDomains: unknown[];
        // 858 obf: bootstrap._whf
        secondaryVarDomains: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 858 obf: bootstrap._loi
        getVarValue: (arg0: { getDomain: () => { serialID: number }; getScriptVarType: () => { baseVarType: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[var1.getDomain().serialID] as {
            // 858 obf: bootstrap._loi
            getVarValue: (arg0: { getDomain: () => { serialID: number }; getScriptVarType: () => { baseVarType: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.secondaryVarDomains[var1.getDomain().serialID] as {
            // 858 obf: bootstrap._loi
            getVarValue: (arg0: { getDomain: () => { serialID: number }; getScriptVarType: () => { baseVarType: unknown } }) => unknown;
        };
    }
    const var3 = var1.getScriptVarType().baseVarType;
    if (var3 === BaseVarType.INTEGER) {
        arg0.intStack[arg0.intStackPointer++] = var2.getVarValue(var1) as number;
    } else if (var3 === BaseVarType.LONG) {
        const var4 = var2.getVarValue(var1);
        arg0.longStack[arg0.longStackPointer++] = var2.getVarValue(var1) as NonNullable<typeof arg0.longStack>[number];
    } else if (var3 === BaseVarType.STRING) {
        let var5 = var2.getVarValue(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.objectStack[arg0.objectStackPointer++] = var5 as string;
    } else {
        throw new Error('1425 ');
    }
};

// 858 obf: bootstrap.bli._qwj._bcc
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._uh
        objectOperands: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._whd
        primaryVarDomains: unknown[];
        // 858 obf: bootstrap._whf
        secondaryVarDomains: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 858 obf: bootstrap._lol
        setVarValue: (arg0: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.getDomain() as { serialID: number }).serialID] as {
            // 858 obf: bootstrap._lol
            setVarValue: (arg0: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.getDomain() as { serialID: number }).serialID] as {
            // 858 obf: bootstrap._lol
            setVarValue: (arg0: { getDomain: () => unknown; getScriptVarType: () => { baseVarType: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.getScriptVarType().baseVarType;
    if (var3 === BaseVarType.INTEGER) {
        if (var1.getDomain() === VarDomainType.CLIENT) {
            field_4566.delayedStateChange.method_2576(false, var1);
        }
        var2.setVarValue(var1, arg0.intStack[--arg0.intStackPointer]);
    } else if (var3 === BaseVarType.LONG) {
        var2.setVarValue(var1, arg0.longStack[--arg0.longStackPointer]);
    } else if (var3 === BaseVarType.STRING) {
        if (var1.getDomain() === VarDomainType.CLIENT) {
            field_4566.delayedStateChange.method_2577(false, var1);
        }
        var2.setVarValue(var1, arg0.objectStack[--arg0.objectStackPointer]);
    } else {
        throw new Error('1426 ');
    }
};

// 858 obf: bootstrap.bli._qwm._bcc
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._uh
        objectOperands: string[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.objectStack[arg0.objectStackPointer++] = arg0.objectOperands[arg0.commandPointer];
};

// 858 obf: bootstrap.bli._qwn._bcc
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 858 obf: bootstrap.bli._qwo._bcc
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStackPointer -= 2;
    if (arg0.intStack[arg0.intStackPointer] !== arg0.intStack[arg0.intStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qwp._bcc
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStackPointer -= 2;
    if (arg0.intStack[arg0.intStackPointer] === arg0.intStack[arg0.intStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qwr._bcc
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStackPointer -= 2;
    if (arg0.intStack[arg0.intStackPointer] < arg0.intStack[arg0.intStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qwt._bcc
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStackPointer -= 2;
    if (arg0.intStack[arg0.intStackPointer] > arg0.intStack[arg0.intStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._rob._bcc
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._uk
        gosubFrameCursor: number;
        // 858 obf: bootstrap._wgz
        gosubFrames: {
            script: { getInstructions: () => unknown; getIntOperands: () => unknown; getObjectOperands: () => unknown };
            commandPointer: unknown;
            intLocals: number[];
            stringLocals: unknown;
            longLocals: unknown;
        }[];
        // 858 obf: bootstrap._ud
        script: { getInstructions: () => unknown; getIntOperands: () => unknown; getObjectOperands: () => unknown };
        // 858 obf: bootstrap._uf
        instructions: unknown;
        // 858 obf: bootstrap._ug
        intOperands: unknown;
        // 858 obf: bootstrap._uh
        objectOperands: unknown;
        // 858 obf: bootstrap._ub
        commandPointer: unknown;
        // 858 obf: bootstrap._nss
        intLocals: number[];
        // 858 obf: bootstrap._nst
        stringLocals: unknown;
        // 858 obf: bootstrap._nsv
        longLocals: unknown;
    }
) => {
    if (arg0.gosubFrameCursor === 0) {
        return;
    }
    const var1 = arg0.gosubFrames[--arg0.gosubFrameCursor];
    arg0.script = var1.script;
    arg0.instructions = arg0.script.getInstructions();
    arg0.intOperands = arg0.script.getIntOperands();
    arg0.objectOperands = arg0.script.getObjectOperands();
    arg0.commandPointer = var1.commandPointer;
    arg0.intLocals = var1.intLocals;
    arg0.stringLocals = var1.stringLocals;
    arg0.longLocals = var1.longLocals;
};

// 858 obf: bootstrap.bli._qwk._bcc
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._uh
        objectOperands: { getBaseVar: () => { getDomain: () => unknown } }[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._whd
        primaryVarDomains: unknown[];
        // 858 obf: bootstrap._whf
        secondaryVarDomains: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 858 obf: bootstrap._lop
        getVarBitValue: (arg0: { getBaseVar: () => { getDomain: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.getBaseVar().getDomain() as { serialID: number }).serialID] as {
            // 858 obf: bootstrap._lop
            getVarBitValue: (arg0: { getBaseVar: () => { getDomain: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.getBaseVar().getDomain() as { serialID: number }).serialID] as {
            // 858 obf: bootstrap._lop
            getVarBitValue: (arg0: { getBaseVar: () => { getDomain: () => unknown } }) => number;
        };
    }
    arg0.intStack[arg0.intStackPointer++] = var2.getVarBitValue(var1);
};

// 858 obf: bootstrap.bli._qwl._bcc
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._uh
        objectOperands: { getBaseVar: () => { getDomain: () => unknown } }[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._whd
        primaryVarDomains: unknown[];
        // 858 obf: bootstrap._whf
        secondaryVarDomains: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 858 obf: bootstrap._loq
        setVarBitValue: (arg0: { getBaseVar: () => { getDomain: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.getBaseVar().getDomain() as { serialID: number }).serialID] as {
            // 858 obf: bootstrap._loq
            setVarBitValue: (arg0: { getBaseVar: () => { getDomain: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.getBaseVar().getDomain() as { serialID: number }).serialID] as {
            // 858 obf: bootstrap._loq
            setVarBitValue: (arg0: { getBaseVar: () => { getDomain: () => unknown } }, arg1: number) => void;
        };
    }
    var2.setVarBitValue(var1, arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._qwu._bcc
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStackPointer -= 2;
    if (arg0.intStack[arg0.intStackPointer] <= arg0.intStack[arg0.intStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qwv._bcc
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStackPointer -= 2;
    if (arg0.intStack[arg0.intStackPointer] >= arg0.intStack[arg0.intStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qww._bcc
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._nss
        intLocals: number[];
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.intLocals[arg0.intOperands[arg0.commandPointer]];
};

// 858 obf: bootstrap.bli._qwx._bcc
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._nss
        intLocals: number[];
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.intLocals[arg0.intOperands[arg0.commandPointer]] = arg0.intStack[--arg0.intStackPointer];
};

// 858 obf: bootstrap.bli._qwz._bcc
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._nst
        stringLocals: string[];
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.objectStack[arg0.objectStackPointer++] = arg0.stringLocals[arg0.intOperands[arg0.commandPointer]];
};

// 858 obf: bootstrap.bli._qxb._bcc
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._nst
        stringLocals: string[];
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.stringLocals[arg0.intOperands[arg0.commandPointer]] = arg0.objectStack[--arg0.objectStackPointer];
};

// 858 obf: bootstrap.bli._qxc._bcc
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.objectStackPointer -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.objectStack[arg0.objectStackPointer + var3];
    }
    arg0.objectStack[arg0.objectStackPointer++] = var2;
};

// 858 obf: bootstrap.bli._qxd._bcc
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer--;
};

// 858 obf: bootstrap.bli._qxe._bcc
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer--;
};

// 858 obf: bootstrap.bli._qxf._isb
(ClientScriptOpCode._gosub_with_params.method_1432 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_1680(arg1[arg0], false);
};

// 858 obf: bootstrap.bli._qxf._bcc
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ud
        script: {
            getIntLocalCount: () => number;
            getStringLocalCount: () => number;
            getLongLocalCount: () => number;
            getIntParameterCount: () => number;
            getStringParameterCount: () => number;
            getLongParameterCount: () => number;
            method_1437: () => unknown;
            getInstructions: () => unknown;
            getIntOperands: () => number[];
            getObjectOperands: () => unknown;
        };
        // 858 obf: bootstrap._nss
        intLocals: number[];
        // 858 obf: bootstrap._nst
        stringLocals: unknown[];
        // 858 obf: bootstrap._nsv
        longLocals: unknown[];
        // 858 obf: bootstrap._uk
        gosubFrameCursor: number;
        // 858 obf: bootstrap._wgz
        gosubFrames: GoSubFrame[];
        // 858 obf: bootstrap._uf
        instructions: unknown;
        // 858 obf: bootstrap._uh
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('1427 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<number>((var2 as { getIntLocalCount: () => number }).getIntLocalCount());
    const var4 = new Array<unknown>((var2 as { getStringLocalCount: () => unknown }).getStringLocalCount());
    const var5 = new Array<unknown>((var2 as { getLongLocalCount: () => unknown }).getLongLocalCount());
    const var6 = (var2 as { getIntParameterCount: () => number }).getIntParameterCount();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.intStack[arg0.intStackPointer - var6 + var7];
    }
    const var8 = (var2 as { getStringParameterCount: () => number }).getStringParameterCount();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.objectStack[arg0.objectStackPointer - var8 + var9];
    }
    const var10 = (var2 as { getLongParameterCount: () => number }).getLongParameterCount();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.longStack[arg0.longStackPointer - var10 + var11];
    }
    if (arg0.intStackPointer < 0) {
        throw new Error('1428 ' + (var2 as { method_1437: () => string }).method_1437());
    }
    if (arg0.objectStackPointer < 0) {
        throw new Error('1429 ');
    }
    if (arg0.longStackPointer < 0) {
        throw new Error('1430 ');
    }
    arg0.intStackPointer -= var6;
    arg0.objectStackPointer -= var8;
    arg0.longStackPointer -= var10;
    const var12 = GoSubFrame();
    (var12.script as {
        getIntLocalCount: () => number;
        getStringLocalCount: () => number;
        getLongLocalCount: () => number;
        getIntParameterCount: () => number;
        getStringParameterCount: () => number;
        getLongParameterCount: () => number;
        method_1437: () => unknown;
        getInstructions: () => unknown;
        getIntOperands: () => number[];
        getObjectOperands: () => unknown;
    } | null) = arg0.script;
    var12.commandPointer = arg0.commandPointer;
    var12.intLocals = arg0.intLocals;
    (var12.stringLocals as unknown[] | null) = arg0.stringLocals;
    (var12.longLocals as unknown[] | null) = arg0.longLocals;
    if (arg0.gosubFrameCursor >= arg0.gosubFrames.length) {
        throw new Error('1431 ' + arg0.gosubFrames.length + '1431 ');
    }
    arg0.gosubFrames[arg0.gosubFrameCursor++] = var12;
    arg0.script = var2 as {
        getIntLocalCount: () => number;
        getStringLocalCount: () => number;
        getLongLocalCount: () => number;
        getIntParameterCount: () => number;
        getStringParameterCount: () => number;
        getLongParameterCount: () => number;
        method_1437: () => unknown;
        getInstructions: () => unknown;
        getIntOperands: () => number[];
        getObjectOperands: () => unknown;
    };
    arg0.instructions = (var2 as { getInstructions: () => unknown }).getInstructions();
    arg0.intOperands = (var2 as { getIntOperands: () => number[] }).getIntOperands();
    arg0.objectOperands = (var2 as { getObjectOperands: () => unknown }).getObjectOperands();
    arg0.commandPointer = -1;
    arg0.intLocals = var3;
    arg0.stringLocals = var4;
    arg0.longLocals = var5;
};

// 858 obf: bootstrap.bli._qxh._bcc
ClientScriptOpCode._define_array.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.intStack[--arg0.intStackPointer];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('1432 ' + var3 + '1432 ' + var1);
    }
    arg0.arraySize[var1] = var3;
    let var4 = -1;
    if (var2 === ScriptVarType.INT.serialID) {
        var4 = 0;
    }
    for (let var5 = 0; var5 < var3; var5++) {
        arg0.arrayData[var1][var5] = var4;
    }
};

// 858 obf: bootstrap.bli._qxi._bcc
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1433 ' + var2 + '1433 ' + var1);
    }
    arg0.intStack[arg0.intStackPointer++] = arg0.arrayData[var1][var2];
};

// 858 obf: bootstrap.bli._qxk._bcc
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.intStackPointer -= 2;
    const var2 = arg0.intStack[arg0.intStackPointer];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1434 ' + var2 + '1434 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.intStack[arg0.intStackPointer + 1];
};

// 858 obf: bootstrap.bli._qxl._bcc
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ud
        script: { getSwitchTables: () => number[][] };
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.script.getSwitchTables()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.intStack[--arg0.intStackPointer]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 858 obf: bootstrap.bli._ws._bcc
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._uh
        objectOperands: unknown[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.longStack>[number];
};

// 858 obf: bootstrap.bli._qxm._bcc
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.longStackPointer--;
};

// 858 obf: bootstrap.bli._qxn._bcc
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._nsv
        longLocals: unknown[];
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.longLocals[arg0.intOperands[arg0.commandPointer]] as NonNullable<
        typeof arg0.longStack
    >[number];
};

// 858 obf: bootstrap.bli._qxo._bcc
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._nsv
        longLocals: unknown[];
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    arg0.longLocals[arg0.intOperands[arg0.commandPointer]] = arg0.longStack[--arg0.longStackPointer];
};

// 858 obf: bootstrap.bli._qxp._bcc
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] != arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qxq._bcc
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] == arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qxr._bcc
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] < arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qxs._bcc
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] > arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qxt._bcc
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] <= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qxv._bcc
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ub
        commandPointer: number;
        // 858 obf: bootstrap._ug
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] >= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qxx._bcc
ClientScriptOpCode._push_array_int_leave_index_on_stack.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.intStack[arg0.intStackPointer - 1];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1435 ' + var2 + '1435 ' + var1);
    }
    arg0.intStack[arg0.intStackPointer++] = arg0.arrayData[var1][var2];
};

// 858 obf: bootstrap.bli._qxy._bcc
ClientScriptOpCode._push_array_int_and_index.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1436 ' + var2 + '1436 ' + var1);
    }
    arg0.intStack[arg0.intStackPointer++] = arg0.arrayData[var1][var2];
    arg0.intStack[arg0.intStackPointer++] = var2;
};

// 858 obf: bootstrap.bli._qya._bcc
ClientScriptOpCode._pop_array_int_leave_value_on_stack.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.intStackPointer -= 2;
    const var2 = arg0.intStack[arg0.intStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1437 ' + var2 + '1437 ' + var1);
    }
    arg0.arrayData[var1][var2] = var3;
    arg0.intStack[arg0.intStackPointer++] = var3;
};

// 858 obf: bootstrap.bli._qyc._bcc
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    if (arg0.intStack[--arg0.intStackPointer] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._qyd._bcc
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ug
        intOperands: number[];
        // 858 obf: bootstrap._ub
        commandPointer: number;
    }
): void => {
    if (arg0.intStack[--arg0.intStackPointer] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 858 obf: bootstrap.bli._tew._bcc
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4566.scriptRunner.method_2578();
};
