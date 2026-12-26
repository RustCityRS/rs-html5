import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 789 obf: bootstrap.bqk.a
let field_6436: {
    // 789 obf: bootstrap._cmm
    field_3250: {
        method_2090: (arg0: boolean, arg1: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }) => void;
        method_2092: (arg0: boolean, arg1: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }) => void;
    };
    // 789 obf: bootstrap._oe
    field_1707: typeof ScriptRunner;
};
// 789 obf: bootstrap.bqk.b
// 789 obf: bootstrap.bqk
export class Core {
    private constructor() {}

    // 789 obf: bootstrap.bqk._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmm
        field_3250: {
            method_2090: (arg0: boolean, arg1: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }) => void;
            method_2092: (arg0: boolean, arg1: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }) => void;
        };
        // 789 obf: bootstrap._oe
        field_1707: typeof ScriptRunner;
    }): void {
        field_6436 = arg0;
    }
}

// 789 obf: bootstrap.ww._vz._bbn
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.intOperands[arg0.commandPointer];
};

// 789 obf: bootstrap.ww._qey._bbn
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tn
        objectOperands: { method_3740: () => { serialID: number }; method_1807: () => { field_1599: unknown } }[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._vfg
        primaryVarDomains: unknown[];
        // 789 obf: bootstrap._vfh
        secondaryVarDomains: unknown[];
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 789 obf: bootstrap._lff
        method_1643: (arg0: { method_3740: () => { serialID: number }; method_1807: () => { field_1599: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[var1.method_3740().serialID] as {
            // 789 obf: bootstrap._lff
            method_1643: (arg0: { method_3740: () => { serialID: number }; method_1807: () => { field_1599: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.secondaryVarDomains[var1.method_3740().serialID] as {
            // 789 obf: bootstrap._lff
            method_1643: (arg0: { method_3740: () => { serialID: number }; method_1807: () => { field_1599: unknown } }) => unknown;
        };
    }
    const var3 = var1.method_1807().field_1599;
    if (var3 === BaseVarType.field_1593) {
        arg0.field_2153[arg0.field_2154++] = var2.method_1643(var1) as number;
    } else if (var3 === BaseVarType.field_1594) {
        const var4 = var2.method_1643(var1);
        arg0.longStack[arg0.longStackPointer++] = var2.method_1643(var1) as NonNullable<typeof arg0.longStack>[number];
    } else if (var3 === BaseVarType.field_1595) {
        let var5 = var2.method_1643(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.field_2155[arg0.field_2156++] = var5 as string;
    } else {
        throw new Error('987 ');
    }
};

// 789 obf: bootstrap.ww._qfa._bbn
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tn
        objectOperands: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._vfg
        primaryVarDomains: unknown[];
        // 789 obf: bootstrap._vfh
        secondaryVarDomains: unknown[];
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 789 obf: bootstrap._lfi
        method_1644: (arg0: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_3740() as { serialID: number }).serialID] as {
            // 789 obf: bootstrap._lfi
            method_1644: (arg0: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_3740() as { serialID: number }).serialID] as {
            // 789 obf: bootstrap._lfi
            method_1644: (arg0: { method_3740: () => unknown; method_1807: () => { field_1599: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.method_1807().field_1599;
    if (var3 === BaseVarType.field_1593) {
        if (var1.method_3740() === VarDomainType.field_1756) {
            field_6436.field_3250.method_2090(false, var1);
        }
        var2.method_1644(var1, arg0.field_2153[--arg0.field_2154]);
    } else if (var3 === BaseVarType.field_1594) {
        var2.method_1644(var1, arg0.longStack[--arg0.longStackPointer]);
    } else if (var3 === BaseVarType.field_1595) {
        if (var1.method_3740() === VarDomainType.field_1756) {
            field_6436.field_3250.method_2092(false, var1);
        }
        var2.method_1644(var1, arg0.field_2155[--arg0.field_2156]);
    } else {
        throw new Error('988 ');
    }
};

// 789 obf: bootstrap.ww._qfe._bbn
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tn
        objectOperands: string[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2155[arg0.field_2156++] = arg0.objectOperands[arg0.commandPointer];
};

// 789 obf: bootstrap.ww._qfg._bbn
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 789 obf: bootstrap.ww._qfh._bbn
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2154 -= 2;
    if (arg0.field_2153[arg0.field_2154] !== arg0.field_2153[arg0.field_2154 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qfi._bbn
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2154 -= 2;
    if (arg0.field_2153[arg0.field_2154] === arg0.field_2153[arg0.field_2154 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qfk._bbn
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2154 -= 2;
    if (arg0.field_2153[arg0.field_2154] < arg0.field_2153[arg0.field_2154 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qfm._bbn
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2154 -= 2;
    if (arg0.field_2153[arg0.field_2154] > arg0.field_2153[arg0.field_2154 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qvl._bbn
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tq
        gosubFrameCursor: number;
        // 789 obf: bootstrap._vfc
        gosubFrames: {
            field_3865: { method_3614: () => unknown; method_3615: () => unknown; method_3616: () => unknown };
            commandPointer: unknown;
            field_3866: unknown;
            field_3867: unknown;
            field_3868: unknown;
        }[];
        // 789 obf: bootstrap._th
        field_3865: { method_3614: () => unknown; method_3615: () => unknown; method_3616: () => unknown };
        // 789 obf: bootstrap._ti
        field_3869: unknown;
        // 789 obf: bootstrap._tj
        intOperands: unknown;
        // 789 obf: bootstrap._tn
        objectOperands: unknown;
        // 789 obf: bootstrap._tg
        commandPointer: unknown;
        // 789 obf: bootstrap._ngk
        field_3866: unknown;
        // 789 obf: bootstrap._ngl
        field_3867: unknown;
        // 789 obf: bootstrap._ngm
        field_3868: unknown;
    }
) => {
    if (arg0.gosubFrameCursor === 0) {
        return;
    }
    const var1 = arg0.gosubFrames[--arg0.gosubFrameCursor];
    arg0.field_3865 = var1.field_3865;
    arg0.field_3869 = arg0.field_3865.method_3614();
    arg0.intOperands = arg0.field_3865.method_3615();
    arg0.objectOperands = arg0.field_3865.method_3616();
    arg0.commandPointer = var1.commandPointer;
    arg0.field_3866 = var1.field_3866;
    arg0.field_3867 = var1.field_3867;
    arg0.field_3868 = var1.field_3868;
};

// 789 obf: bootstrap.ww._qfb._bbn
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tn
        objectOperands: { method_1640: () => { method_3740: () => unknown } }[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._vfg
        primaryVarDomains: unknown[];
        // 789 obf: bootstrap._vfh
        secondaryVarDomains: unknown[];
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 789 obf: bootstrap._lfm
        method_1647: (arg0: { method_1640: () => { method_3740: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_1640().method_3740() as { serialID: number }).serialID] as {
            // 789 obf: bootstrap._lfm
            method_1647: (arg0: { method_1640: () => { method_3740: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_1640().method_3740() as { serialID: number }).serialID] as {
            // 789 obf: bootstrap._lfm
            method_1647: (arg0: { method_1640: () => { method_3740: () => unknown } }) => number;
        };
    }
    arg0.field_2153[arg0.field_2154++] = var2.method_1647(var1);
};

// 789 obf: bootstrap.ww._qfd._bbn
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tn
        objectOperands: { method_1640: () => { method_3740: () => unknown } }[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._vfg
        primaryVarDomains: unknown[];
        // 789 obf: bootstrap._vfh
        secondaryVarDomains: unknown[];
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 789 obf: bootstrap._lfo
        method_1648: (arg0: { method_1640: () => { method_3740: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_1640().method_3740() as { serialID: number }).serialID] as {
            // 789 obf: bootstrap._lfo
            method_1648: (arg0: { method_1640: () => { method_3740: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_1640().method_3740() as { serialID: number }).serialID] as {
            // 789 obf: bootstrap._lfo
            method_1648: (arg0: { method_1640: () => { method_3740: () => unknown } }, arg1: number) => void;
        };
    }
    var2.method_1648(var1, arg0.field_2153[--arg0.field_2154]);
};

// 789 obf: bootstrap.ww._qfn._bbn
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2154 -= 2;
    if (arg0.field_2153[arg0.field_2154] <= arg0.field_2153[arg0.field_2154 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qfp._bbn
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2154 -= 2;
    if (arg0.field_2153[arg0.field_2154] >= arg0.field_2153[arg0.field_2154 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qfr._bbn
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ngk
        field_3866: number[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = arg0.field_3866[arg0.intOperands[arg0.commandPointer]];
};

// 789 obf: bootstrap.ww._qfs._bbn
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._ngk
        field_3866: number[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_3866[arg0.intOperands[arg0.commandPointer]] = arg0.field_2153[--arg0.field_2154];
};

// 789 obf: bootstrap.ww._qfu._bbn
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ngl
        field_3867: string[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_2155[arg0.field_2156++] = arg0.field_3867[arg0.intOperands[arg0.commandPointer]];
};

// 789 obf: bootstrap.ww._qfv._bbn
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ngl
        field_3867: string[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_3867[arg0.intOperands[arg0.commandPointer]] = arg0.field_2155[--arg0.field_2156];
};

// 789 obf: bootstrap.ww._qfw._bbn
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2156 -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.field_2155[arg0.field_2156 + var3];
    }
    arg0.field_2155[arg0.field_2156++] = var2;
};

// 789 obf: bootstrap.ww._qfx._bbn
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154--;
};

// 789 obf: bootstrap.ww._qfy._bbn
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156--;
};

// 789 obf: bootstrap.ww._qga._ijg
(ClientScriptOpCode._gosub_with_params.method_1944 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_3541(arg1[arg0], false);
};

// 789 obf: bootstrap.ww._qga._bbn
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._th
        field_3865: {
            method_3617: () => number;
            method_3618: () => number;
            method_3619: () => number;
            method_3620: () => number;
            method_3621: () => number;
            method_3622: () => number;
            method_1853: () => unknown;
            method_3614: () => unknown;
            method_3615: () => number[];
            method_3616: () => unknown;
        };
        // 789 obf: bootstrap._ngk
        field_3866: unknown[];
        // 789 obf: bootstrap._ngl
        field_3867: unknown[];
        // 789 obf: bootstrap._ngm
        field_3868: unknown[];
        // 789 obf: bootstrap._tq
        gosubFrameCursor: number;
        // 789 obf: bootstrap._vfc
        gosubFrames: GoSubFrame[];
        // 789 obf: bootstrap._ti
        field_3869: unknown;
        // 789 obf: bootstrap._tn
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('989 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<unknown>((var2 as { method_3617: () => unknown }).method_3617());
    const var4 = new Array<unknown>((var2 as { method_3618: () => unknown }).method_3618());
    const var5 = new Array<unknown>((var2 as { method_3619: () => unknown }).method_3619());
    const var6 = (var2 as { method_3620: () => number }).method_3620();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.field_2153[arg0.field_2154 - var6 + var7];
    }
    const var8 = (var2 as { method_3621: () => number }).method_3621();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.field_2155[arg0.field_2156 - var8 + var9];
    }
    const var10 = (var2 as { method_3622: () => number }).method_3622();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.longStack[arg0.longStackPointer - var10 + var11];
    }
    if (arg0.field_2154 < 0) {
        throw new Error('990 ' + (var2 as { method_1853: () => string }).method_1853());
    }
    if (arg0.field_2156 < 0) {
        throw new Error('991 ');
    }
    if (arg0.longStackPointer < 0) {
        throw new Error('992 ');
    }
    arg0.field_2154 -= var6;
    arg0.field_2156 -= var8;
    arg0.longStackPointer -= var10;
    const var12 = GoSubFrame();
    (var12.field_3865 as {
        method_3617: () => number;
        method_3618: () => number;
        method_3619: () => number;
        method_3620: () => number;
        method_3621: () => number;
        method_3622: () => number;
        method_1853: () => unknown;
        method_3614: () => unknown;
        method_3615: () => number[];
        method_3616: () => unknown;
    } | null) = arg0.field_3865;
    var12.commandPointer = arg0.commandPointer;
    (var12.field_3866 as unknown[] | null) = arg0.field_3866;
    (var12.field_3867 as unknown[] | null) = arg0.field_3867;
    (var12.field_3868 as unknown[] | null) = arg0.field_3868;
    if (arg0.gosubFrameCursor >= arg0.gosubFrames.length) {
        throw new Error('993 ' + arg0.gosubFrames.length + '993 ');
    }
    arg0.gosubFrames[arg0.gosubFrameCursor++] = var12;
    arg0.field_3865 = var2 as {
        method_3617: () => number;
        method_3618: () => number;
        method_3619: () => number;
        method_3620: () => number;
        method_3621: () => number;
        method_3622: () => number;
        method_1853: () => unknown;
        method_3614: () => unknown;
        method_3615: () => number[];
        method_3616: () => unknown;
    };
    arg0.field_3869 = (var2 as { method_3614: () => unknown }).method_3614();
    arg0.intOperands = (var2 as { method_3615: () => number[] }).method_3615();
    arg0.objectOperands = (var2 as { method_3616: () => unknown }).method_3616();
    arg0.commandPointer = -1;
    arg0.field_3866 = var3;
    arg0.field_3867 = var4;
    arg0.field_3868 = var5;
};

// 789 obf: bootstrap.ww._qgb._bbn
ClientScriptOpCode.field_2016.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.field_2153[--arg0.field_2154];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('994 ' + var3 + '994 ' + var1);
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

// 789 obf: bootstrap.ww._qgc._bbn
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2153[--arg0.field_2154];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('995 ' + var2 + '995 ' + var1);
    }
    arg0.field_2153[arg0.field_2154++] = arg0.arrayData[var1][var2];
};

// 789 obf: bootstrap.ww._qge._bbn
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2154 -= 2;
    const var2 = arg0.field_2153[arg0.field_2154];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('996 ' + var2 + '996 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.field_2153[arg0.field_2154 + 1];
};

// 789 obf: bootstrap.ww._qgg._bbn
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._th
        field_3865: { method_3623: () => number[][] };
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    const var1 = arg0.field_3865.method_3623()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.field_2153[--arg0.field_2154]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 789 obf: bootstrap.ww._wb._bbn
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tn
        objectOperands: unknown[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.longStack>[number];
};

// 789 obf: bootstrap.ww._qgi._bbn
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.longStackPointer--;
};

// 789 obf: bootstrap.ww._qgk._bbn
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ngm
        field_3868: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.field_3868[arg0.intOperands[arg0.commandPointer]] as NonNullable<
        typeof arg0.longStack
    >[number];
};

// 789 obf: bootstrap.ww._qgm._bbn
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._ngm
        field_3868: unknown[];
        // 789 obf: bootstrap._tj
        intOperands: number[];
        // 789 obf: bootstrap._tg
        commandPointer: number;
    }
): void => {
    arg0.field_3868[arg0.intOperands[arg0.commandPointer]] = arg0.longStack[--arg0.longStackPointer];
};

// 789 obf: bootstrap.ww._qgo._bbn
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] != arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qgq._bbn
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] == arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qgs._bbn
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] < arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qgu._bbn
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] > arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qgw._bbn
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] <= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qgy._bbn
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] >= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qha._bbn
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    if (arg0.field_2153[--arg0.field_2154] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._qhb._bbn
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tg
        commandPointer: number;
        // 789 obf: bootstrap._tj
        intOperands: number[];
    }
): void => {
    if (arg0.field_2153[--arg0.field_2154] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 789 obf: bootstrap.ww._slx._bbn
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6436.field_1707.method_3806();
};
