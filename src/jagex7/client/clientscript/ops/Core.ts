import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { ScriptVarType } from '../../../game/runetek5/config/vartype/ScriptVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 855 obf: bootstrap.bme.a
let field_6508: {
    // 855 obf: bootstrap._cmp
    field_1581: {
        method_3640: (arg0: boolean, arg1: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }) => void;
        method_3642: (arg0: boolean, arg1: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }) => void;
    };
    // 855 obf: bootstrap._om
    field_1584: typeof ScriptRunner;
};
// 855 obf: bootstrap.bme.b
// 855 obf: bootstrap.bme
export class Core {
    private constructor() {}

    // 855 obf: bootstrap.bme._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmp
        field_1581: {
            method_3640: (arg0: boolean, arg1: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }) => void;
            method_3642: (arg0: boolean, arg1: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }) => void;
        };
        // 855 obf: bootstrap._om
        field_1584: typeof ScriptRunner;
    }): void {
        field_6508 = arg0;
    }
}

// 855 obf: bootstrap.cbk._wk._bbz
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.intOperands[arg0.commandPointer];
};

// 855 obf: bootstrap.cbk._qxi._bbz
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ue
        objectOperands: { method_2773: () => { serialID: number }; method_2774: () => { field_2169: unknown } }[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._whl
        primaryVarDomains: unknown[];
        // 855 obf: bootstrap._whm
        secondaryVarDomains: unknown[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 855 obf: bootstrap._lop
        getVarValue: (arg0: { method_2773: () => { serialID: number }; method_2774: () => { field_2169: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[var1.method_2773().serialID] as {
            // 855 obf: bootstrap._lop
            getVarValue: (arg0: { method_2773: () => { serialID: number }; method_2774: () => { field_2169: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.secondaryVarDomains[var1.method_2773().serialID] as {
            // 855 obf: bootstrap._lop
            getVarValue: (arg0: { method_2773: () => { serialID: number }; method_2774: () => { field_2169: unknown } }) => unknown;
        };
    }
    const var3 = var1.method_2774().field_2169;
    if (var3 === BaseVarType.field_2143) {
        arg0.field_2758[arg0.field_2759++] = var2.getVarValue(var1) as number;
    } else if (var3 === BaseVarType.field_2144) {
        const var4 = var2.getVarValue(var1);
        arg0.longStack[arg0.longStackPointer++] = var2.getVarValue(var1) as NonNullable<typeof arg0.longStack>[number];
    } else if (var3 === BaseVarType.field_2145) {
        let var5 = var2.getVarValue(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.field_2760[arg0.field_2761++] = var5 as string;
    } else {
        throw new Error('1352 ');
    }
};

// 855 obf: bootstrap.cbk._qxk._bbz
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ue
        objectOperands: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._whl
        primaryVarDomains: unknown[];
        // 855 obf: bootstrap._whm
        secondaryVarDomains: unknown[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 855 obf: bootstrap._lot
        setVarValue: (arg0: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_2773() as { serialID: number }).serialID] as {
            // 855 obf: bootstrap._lot
            setVarValue: (arg0: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_2773() as { serialID: number }).serialID] as {
            // 855 obf: bootstrap._lot
            setVarValue: (arg0: { method_2773: () => unknown; method_2774: () => { field_2169: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.method_2774().field_2169;
    if (var3 === BaseVarType.field_2143) {
        if (var1.method_2773() === VarDomainType.field_2256) {
            field_6508.field_1581.method_3640(false, var1);
        }
        var2.setVarValue(var1, arg0.field_2758[--arg0.field_2759]);
    } else if (var3 === BaseVarType.field_2144) {
        var2.setVarValue(var1, arg0.longStack[--arg0.longStackPointer]);
    } else if (var3 === BaseVarType.field_2145) {
        if (var1.method_2773() === VarDomainType.field_2256) {
            field_6508.field_1581.method_3642(false, var1);
        }
        var2.setVarValue(var1, arg0.field_2760[--arg0.field_2761]);
    } else {
        throw new Error('1353 ');
    }
};

// 855 obf: bootstrap.cbk._qxp._bbz
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ue
        objectOperands: string[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2760[arg0.field_2761++] = arg0.objectOperands[arg0.commandPointer];
};

// 855 obf: bootstrap.cbk._qxr._bbz
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 855 obf: bootstrap.cbk._qxt._bbz
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2759 -= 2;
    if (arg0.field_2758[arg0.field_2759] !== arg0.field_2758[arg0.field_2759 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qxu._bbz
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2759 -= 2;
    if (arg0.field_2758[arg0.field_2759] === arg0.field_2758[arg0.field_2759 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qxw._bbz
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2759 -= 2;
    if (arg0.field_2758[arg0.field_2759] < arg0.field_2758[arg0.field_2759 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qxy._bbz
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2759 -= 2;
    if (arg0.field_2758[arg0.field_2759] > arg0.field_2758[arg0.field_2759 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._rph._bbz
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ug
        gosubFrameCursor: number;
        // 855 obf: bootstrap._whj
        gosubFrames: {
            field_3001: { method_2761: () => unknown; method_2762: () => unknown; method_2763: () => unknown };
            commandPointer: unknown;
            field_3002: unknown;
            field_3003: unknown;
            field_3004: unknown;
        }[];
        // 855 obf: bootstrap._ty
        field_3001: { method_2761: () => unknown; method_2762: () => unknown; method_2763: () => unknown };
        // 855 obf: bootstrap._ub
        field_2979: unknown;
        // 855 obf: bootstrap._ud
        intOperands: unknown;
        // 855 obf: bootstrap._ue
        objectOperands: unknown;
        // 855 obf: bootstrap._tw
        commandPointer: unknown;
        // 855 obf: bootstrap._nsv
        field_3002: unknown;
        // 855 obf: bootstrap._nsx
        field_3003: unknown;
        // 855 obf: bootstrap._nsy
        field_3004: unknown;
    }
) => {
    if (arg0.gosubFrameCursor === 0) {
        return;
    }
    const var1 = arg0.gosubFrames[--arg0.gosubFrameCursor];
    arg0.field_3001 = var1.field_3001;
    arg0.field_2979 = arg0.field_3001.method_2761();
    arg0.intOperands = arg0.field_3001.method_2762();
    arg0.objectOperands = arg0.field_3001.method_2763();
    arg0.commandPointer = var1.commandPointer;
    arg0.field_3002 = var1.field_3002;
    arg0.field_3003 = var1.field_3003;
    arg0.field_3004 = var1.field_3004;
};

// 855 obf: bootstrap.cbk._qxm._bbz
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ue
        objectOperands: { method_2915: () => { method_2773: () => unknown } }[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._whl
        primaryVarDomains: unknown[];
        // 855 obf: bootstrap._whm
        secondaryVarDomains: unknown[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 855 obf: bootstrap._lox
        getVarBitValue: (arg0: { method_2915: () => { method_2773: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_2915().method_2773() as { serialID: number }).serialID] as {
            // 855 obf: bootstrap._lox
            getVarBitValue: (arg0: { method_2915: () => { method_2773: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_2915().method_2773() as { serialID: number }).serialID] as {
            // 855 obf: bootstrap._lox
            getVarBitValue: (arg0: { method_2915: () => { method_2773: () => unknown } }) => number;
        };
    }
    arg0.field_2758[arg0.field_2759++] = var2.getVarBitValue(var1);
};

// 855 obf: bootstrap.cbk._qxn._bbz
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ue
        objectOperands: { method_2915: () => { method_2773: () => unknown } }[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._whl
        primaryVarDomains: unknown[];
        // 855 obf: bootstrap._whm
        secondaryVarDomains: unknown[];
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 855 obf: bootstrap._loy
        setVarBitValue: (arg0: { method_2915: () => { method_2773: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_2915().method_2773() as { serialID: number }).serialID] as {
            // 855 obf: bootstrap._loy
            setVarBitValue: (arg0: { method_2915: () => { method_2773: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_2915().method_2773() as { serialID: number }).serialID] as {
            // 855 obf: bootstrap._loy
            setVarBitValue: (arg0: { method_2915: () => { method_2773: () => unknown } }, arg1: number) => void;
        };
    }
    var2.setVarBitValue(var1, arg0.field_2758[--arg0.field_2759]);
};

// 855 obf: bootstrap.cbk._qxz._bbz
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2759 -= 2;
    if (arg0.field_2758[arg0.field_2759] <= arg0.field_2758[arg0.field_2759 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qya._bbz
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2759 -= 2;
    if (arg0.field_2758[arg0.field_2759] >= arg0.field_2758[arg0.field_2759 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qyb._bbz
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._nsv
        field_3002: number[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.field_3002[arg0.intOperands[arg0.commandPointer]];
};

// 855 obf: bootstrap.cbk._qyc._bbz
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._nsv
        field_3002: number[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_3002[arg0.intOperands[arg0.commandPointer]] = arg0.field_2758[--arg0.field_2759];
};

// 855 obf: bootstrap.cbk._qye._bbz
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._nsx
        field_3003: string[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_2760[arg0.field_2761++] = arg0.field_3003[arg0.intOperands[arg0.commandPointer]];
};

// 855 obf: bootstrap.cbk._qyf._bbz
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._nsx
        field_3003: string[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_3003[arg0.intOperands[arg0.commandPointer]] = arg0.field_2760[--arg0.field_2761];
};

// 855 obf: bootstrap.cbk._qyg._bbz
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2761 -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.field_2760[arg0.field_2761 + var3];
    }
    arg0.field_2760[arg0.field_2761++] = var2;
};

// 855 obf: bootstrap.cbk._qyi._bbz
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759--;
};

// 855 obf: bootstrap.cbk._qyk._bbz
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761--;
};

// 855 obf: bootstrap.cbk._qym._isf
(ClientScriptOpCode._gosub_with_params.method_2378 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_2771(arg1[arg0], false);
};

// 855 obf: bootstrap.cbk._qym._bbz
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._ty
        field_3001: {
            method_2764: () => number;
            method_2765: () => number;
            method_2766: () => number;
            method_2767: () => number;
            method_2768: () => number;
            method_2769: () => number;
            method_2760: () => unknown;
            method_2761: () => unknown;
            method_2762: () => number[];
            method_2763: () => unknown;
        };
        // 855 obf: bootstrap._nsv
        field_3002: unknown[];
        // 855 obf: bootstrap._nsx
        field_3003: unknown[];
        // 855 obf: bootstrap._nsy
        field_3004: unknown[];
        // 855 obf: bootstrap._ug
        gosubFrameCursor: number;
        // 855 obf: bootstrap._whj
        gosubFrames: GoSubFrame[];
        // 855 obf: bootstrap._ub
        field_2979: unknown;
        // 855 obf: bootstrap._ue
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('1354 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<unknown>((var2 as { method_2764: () => unknown }).method_2764());
    const var4 = new Array<unknown>((var2 as { method_2765: () => unknown }).method_2765());
    const var5 = new Array<unknown>((var2 as { method_2766: () => unknown }).method_2766());
    const var6 = (var2 as { method_2767: () => number }).method_2767();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.field_2758[arg0.field_2759 - var6 + var7];
    }
    const var8 = (var2 as { method_2768: () => number }).method_2768();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.field_2760[arg0.field_2761 - var8 + var9];
    }
    const var10 = (var2 as { method_2769: () => number }).method_2769();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.longStack[arg0.longStackPointer - var10 + var11];
    }
    if (arg0.field_2759 < 0) {
        throw new Error('1355 ' + (var2 as { method_2760: () => string }).method_2760());
    }
    if (arg0.field_2761 < 0) {
        throw new Error('1356 ');
    }
    if (arg0.longStackPointer < 0) {
        throw new Error('1357 ');
    }
    arg0.field_2759 -= var6;
    arg0.field_2761 -= var8;
    arg0.longStackPointer -= var10;
    const var12 = GoSubFrame();
    (var12.field_3001 as {
        method_2764: () => number;
        method_2765: () => number;
        method_2766: () => number;
        method_2767: () => number;
        method_2768: () => number;
        method_2769: () => number;
        method_2760: () => unknown;
        method_2761: () => unknown;
        method_2762: () => number[];
        method_2763: () => unknown;
    } | null) = arg0.field_3001;
    var12.commandPointer = arg0.commandPointer;
    (var12.field_3002 as unknown[] | null) = arg0.field_3002;
    (var12.field_3003 as unknown[] | null) = arg0.field_3003;
    (var12.field_3004 as unknown[] | null) = arg0.field_3004;
    if (arg0.gosubFrameCursor >= arg0.gosubFrames.length) {
        throw new Error('1358 ' + arg0.gosubFrames.length + '1358 ');
    }
    arg0.gosubFrames[arg0.gosubFrameCursor++] = var12;
    arg0.field_3001 = var2 as {
        method_2764: () => number;
        method_2765: () => number;
        method_2766: () => number;
        method_2767: () => number;
        method_2768: () => number;
        method_2769: () => number;
        method_2760: () => unknown;
        method_2761: () => unknown;
        method_2762: () => number[];
        method_2763: () => unknown;
    };
    arg0.field_2979 = (var2 as { method_2761: () => unknown }).method_2761();
    arg0.intOperands = (var2 as { method_2762: () => number[] }).method_2762();
    arg0.objectOperands = (var2 as { method_2763: () => unknown }).method_2763();
    arg0.commandPointer = -1;
    arg0.field_3002 = var3;
    arg0.field_3003 = var4;
    arg0.field_3004 = var5;
};

// 855 obf: bootstrap.cbk._qyn._bbz
ClientScriptOpCode._define_array.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.field_2758[--arg0.field_2759];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('1359 ' + var3 + '1359 ' + var1);
    }
    arg0.arraySize[var1] = var3;
    let var4 = -1;
    if (var2 === ScriptVarType.field_2167.serialID) {
        var4 = 0;
    }
    for (let var5 = 0; var5 < var3; var5++) {
        arg0.arrayData[var1][var5] = var4;
    }
};

// 855 obf: bootstrap.cbk._qyo._bbz
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2758[--arg0.field_2759];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1360 ' + var2 + '1360 ' + var1);
    }
    arg0.field_2758[arg0.field_2759++] = arg0.arrayData[var1][var2];
};

// 855 obf: bootstrap.cbk._qyq._bbz
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2759 -= 2;
    const var2 = arg0.field_2758[arg0.field_2759];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1361 ' + var2 + '1361 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.field_2758[arg0.field_2759 + 1];
};

// 855 obf: bootstrap.cbk._qyr._bbz
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ty
        field_3001: { method_2770: () => number[][] };
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.field_3001.method_2770()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.field_2758[--arg0.field_2759]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 855 obf: bootstrap.cbk._wn._bbz
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ue
        objectOperands: unknown[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.longStack>[number];
};

// 855 obf: bootstrap.cbk._qys._bbz
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.longStackPointer--;
};

// 855 obf: bootstrap.cbk._qyt._bbz
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._nsy
        field_3004: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.field_3004[arg0.intOperands[arg0.commandPointer]] as NonNullable<
        typeof arg0.longStack
    >[number];
};

// 855 obf: bootstrap.cbk._qyv._bbz
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._nsy
        field_3004: unknown[];
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    arg0.field_3004[arg0.intOperands[arg0.commandPointer]] = arg0.longStack[--arg0.longStackPointer];
};

// 855 obf: bootstrap.cbk._qyw._bbz
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] != arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qyx._bbz
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] == arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qyy._bbz
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] < arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qyz._bbz
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] > arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qza._bbz
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] <= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qzc._bbz
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] >= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qze._bbz
ClientScriptOpCode._push_array_int_leave_index_on_stack.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2758[arg0.field_2759 - 1];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1362 ' + var2 + '1362 ' + var1);
    }
    arg0.field_2758[arg0.field_2759++] = arg0.arrayData[var1][var2];
};

// 855 obf: bootstrap.cbk._qzf._bbz
ClientScriptOpCode._push_array_int_and_index.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2758[--arg0.field_2759];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1363 ' + var2 + '1363 ' + var1);
    }
    arg0.field_2758[arg0.field_2759++] = arg0.arrayData[var1][var2];
    arg0.field_2758[arg0.field_2759++] = var2;
};

// 855 obf: bootstrap.cbk._qzh._bbz
ClientScriptOpCode._pop_array_int_leave_value_on_stack.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._ud
        intOperands: number[];
        // 855 obf: bootstrap._tw
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2759 -= 2;
    const var2 = arg0.field_2758[arg0.field_2759];
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1364 ' + var2 + '1364 ' + var1);
    }
    arg0.arrayData[var1][var2] = var3;
    arg0.field_2758[arg0.field_2759++] = var3;
};

// 855 obf: bootstrap.cbk._qzj._bbz
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    if (arg0.field_2758[--arg0.field_2759] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._qzl._bbz
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._tw
        commandPointer: number;
        // 855 obf: bootstrap._ud
        intOperands: number[];
    }
): void => {
    if (arg0.field_2758[--arg0.field_2759] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 855 obf: bootstrap.cbk._tfp._bbz
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6508.field_1584.method_3746();
};
