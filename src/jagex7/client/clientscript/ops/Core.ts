import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { ScriptVarType } from '../../../game/runetek5/config/vartype/ScriptVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 854 obf: bootstrap.bfz.a
let field_6346: {
    // 854 obf: bootstrap._cnm
    field_3216: {
        method_3443: (arg0: boolean, arg1: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }) => void;
        method_3445: (arg0: boolean, arg1: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }) => void;
    };
    // 854 obf: bootstrap._om
    field_3123: typeof ScriptRunner;
};
// 854 obf: bootstrap.bfz.b
// 854 obf: bootstrap.bfz
export class Core {
    private constructor() {}

    // 854 obf: bootstrap.bfz._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cnm
        field_3216: {
            method_3443: (arg0: boolean, arg1: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }) => void;
            method_3445: (arg0: boolean, arg1: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }) => void;
        };
        // 854 obf: bootstrap._om
        field_3123: typeof ScriptRunner;
    }): void {
        field_6346 = arg0;
    }
}

// 854 obf: bootstrap.zv._wo._bcb
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.intOperands[arg0.commandPointer];
};

// 854 obf: bootstrap.zv._qxi._bcb
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ud
        objectOperands: { method_3444: () => { serialID: number }; method_2967: () => { field_1921: unknown } }[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._whz
        primaryVarDomains: unknown[];
        // 854 obf: bootstrap._wia
        secondaryVarDomains: unknown[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 854 obf: bootstrap._loe
        getVarValue: (arg0: { method_3444: () => { serialID: number }; method_2967: () => { field_1921: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[var1.method_3444().serialID] as {
            // 854 obf: bootstrap._loe
            getVarValue: (arg0: { method_3444: () => { serialID: number }; method_2967: () => { field_1921: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.secondaryVarDomains[var1.method_3444().serialID] as {
            // 854 obf: bootstrap._loe
            getVarValue: (arg0: { method_3444: () => { serialID: number }; method_2967: () => { field_1921: unknown } }) => unknown;
        };
    }
    const var3 = var1.method_2967().field_1921;
    if (var3 === BaseVarType.field_1915) {
        arg0.field_2643[arg0.field_2644++] = var2.getVarValue(var1) as number;
    } else if (var3 === BaseVarType.field_1916) {
        const var4 = var2.getVarValue(var1);
        arg0.longStack[arg0.longStackPointer++] = var2.getVarValue(var1) as NonNullable<typeof arg0.longStack>[number];
    } else if (var3 === BaseVarType.field_1917) {
        let var5 = var2.getVarValue(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.field_2645[arg0.field_2646++] = var5 as string;
    } else {
        throw new Error('1561 ');
    }
};

// 854 obf: bootstrap.zv._qxk._bcb
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ud
        objectOperands: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._whz
        primaryVarDomains: unknown[];
        // 854 obf: bootstrap._wia
        secondaryVarDomains: unknown[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 854 obf: bootstrap._loh
        setVarValue: (arg0: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_3444() as { serialID: number }).serialID] as {
            // 854 obf: bootstrap._loh
            setVarValue: (arg0: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_3444() as { serialID: number }).serialID] as {
            // 854 obf: bootstrap._loh
            setVarValue: (arg0: { method_3444: () => unknown; method_2967: () => { field_1921: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.method_2967().field_1921;
    if (var3 === BaseVarType.field_1915) {
        if (var1.method_3444() === VarDomainType.field_2006) {
            field_6346.field_3216.method_3443(false, var1);
        }
        var2.setVarValue(var1, arg0.field_2643[--arg0.field_2644]);
    } else if (var3 === BaseVarType.field_1916) {
        var2.setVarValue(var1, arg0.longStack[--arg0.longStackPointer]);
    } else if (var3 === BaseVarType.field_1917) {
        if (var1.method_3444() === VarDomainType.field_2006) {
            field_6346.field_3216.method_3445(false, var1);
        }
        var2.setVarValue(var1, arg0.field_2645[--arg0.field_2646]);
    } else {
        throw new Error('1562 ');
    }
};

// 854 obf: bootstrap.zv._qxq._bcb
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ud
        objectOperands: string[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2645[arg0.field_2646++] = arg0.objectOperands[arg0.commandPointer];
};

// 854 obf: bootstrap.zv._qxs._bcb
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 854 obf: bootstrap.zv._qxu._bcb
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2644 -= 2;
    if (arg0.field_2643[arg0.field_2644] !== arg0.field_2643[arg0.field_2644 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qxw._bcb
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2644 -= 2;
    if (arg0.field_2643[arg0.field_2644] === arg0.field_2643[arg0.field_2644 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qxx._bcb
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2644 -= 2;
    if (arg0.field_2643[arg0.field_2644] < arg0.field_2643[arg0.field_2644 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qxz._bcb
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2644 -= 2;
    if (arg0.field_2643[arg0.field_2644] > arg0.field_2643[arg0.field_2644 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._rqb._bcb
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uf
        gosubFrameCursor: number;
        // 854 obf: bootstrap._whx
        gosubFrames: {
            field_3303: { method_2720: () => unknown; method_2721: () => unknown; method_2722: () => unknown };
            commandPointer: unknown;
            field_3304: unknown;
            field_3305: unknown;
            field_3306: unknown;
        }[];
        // 854 obf: bootstrap._tw
        field_3303: { method_2720: () => unknown; method_2721: () => unknown; method_2722: () => unknown };
        // 854 obf: bootstrap._ty
        field_3294: unknown;
        // 854 obf: bootstrap._ua
        intOperands: unknown;
        // 854 obf: bootstrap._ud
        objectOperands: unknown;
        // 854 obf: bootstrap._tv
        commandPointer: unknown;
        // 854 obf: bootstrap._nsq
        field_3304: unknown;
        // 854 obf: bootstrap._nss
        field_3305: unknown;
        // 854 obf: bootstrap._nsu
        field_3306: unknown;
    }
) => {
    if (arg0.gosubFrameCursor === 0) {
        return;
    }
    const var1 = arg0.gosubFrames[--arg0.gosubFrameCursor];
    arg0.field_3303 = var1.field_3303;
    arg0.field_3294 = arg0.field_3303.method_2720();
    arg0.intOperands = arg0.field_3303.method_2721();
    arg0.objectOperands = arg0.field_3303.method_2722();
    arg0.commandPointer = var1.commandPointer;
    arg0.field_3304 = var1.field_3304;
    arg0.field_3305 = var1.field_3305;
    arg0.field_3306 = var1.field_3306;
};

// 854 obf: bootstrap.zv._qxm._bcb
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ud
        objectOperands: { method_2791: () => { method_3444: () => unknown } }[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._whz
        primaryVarDomains: unknown[];
        // 854 obf: bootstrap._wia
        secondaryVarDomains: unknown[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 854 obf: bootstrap._lok
        getVarBitValue: (arg0: { method_2791: () => { method_3444: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_2791().method_3444() as { serialID: number }).serialID] as {
            // 854 obf: bootstrap._lok
            getVarBitValue: (arg0: { method_2791: () => { method_3444: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_2791().method_3444() as { serialID: number }).serialID] as {
            // 854 obf: bootstrap._lok
            getVarBitValue: (arg0: { method_2791: () => { method_3444: () => unknown } }) => number;
        };
    }
    arg0.field_2643[arg0.field_2644++] = var2.getVarBitValue(var1);
};

// 854 obf: bootstrap.zv._qxo._bcb
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ud
        objectOperands: { method_2791: () => { method_3444: () => unknown } }[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._whz
        primaryVarDomains: unknown[];
        // 854 obf: bootstrap._wia
        secondaryVarDomains: unknown[];
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 854 obf: bootstrap._lom
        setVarBitValue: (arg0: { method_2791: () => { method_3444: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_2791().method_3444() as { serialID: number }).serialID] as {
            // 854 obf: bootstrap._lom
            setVarBitValue: (arg0: { method_2791: () => { method_3444: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_2791().method_3444() as { serialID: number }).serialID] as {
            // 854 obf: bootstrap._lom
            setVarBitValue: (arg0: { method_2791: () => { method_3444: () => unknown } }, arg1: number) => void;
        };
    }
    var2.setVarBitValue(var1, arg0.field_2643[--arg0.field_2644]);
};

// 854 obf: bootstrap.zv._qyb._bcb
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2644 -= 2;
    if (arg0.field_2643[arg0.field_2644] <= arg0.field_2643[arg0.field_2644 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qyd._bcb
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2644 -= 2;
    if (arg0.field_2643[arg0.field_2644] >= arg0.field_2643[arg0.field_2644 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qyf._bcb
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._nsq
        field_3304: number[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.field_3304[arg0.intOperands[arg0.commandPointer]];
};

// 854 obf: bootstrap.zv._qyg._bcb
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._nsq
        field_3304: number[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_3304[arg0.intOperands[arg0.commandPointer]] = arg0.field_2643[--arg0.field_2644];
};

// 854 obf: bootstrap.zv._qyh._bcb
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._nss
        field_3305: string[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_2645[arg0.field_2646++] = arg0.field_3305[arg0.intOperands[arg0.commandPointer]];
};

// 854 obf: bootstrap.zv._qyj._bcb
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._nss
        field_3305: string[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_3305[arg0.intOperands[arg0.commandPointer]] = arg0.field_2645[--arg0.field_2646];
};

// 854 obf: bootstrap.zv._qyl._bcb
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2646 -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.field_2645[arg0.field_2646 + var3];
    }
    arg0.field_2645[arg0.field_2646++] = var2;
};

// 854 obf: bootstrap.zv._qym._bcb
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644--;
};

// 854 obf: bootstrap.zv._qyo._bcb
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646--;
};

// 854 obf: bootstrap.zv._qyq._ise
(ClientScriptOpCode._gosub_with_params.method_2164 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_2730(arg1[arg0], false);
};

// 854 obf: bootstrap.zv._qyq._bcb
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tw
        field_3303: {
            method_2723: () => number;
            method_2724: () => number;
            method_2725: () => number;
            method_2726: () => number;
            method_2727: () => number;
            method_2728: () => number;
            method_2501: () => unknown;
            method_2720: () => unknown;
            method_2721: () => number[];
            method_2722: () => unknown;
        };
        // 854 obf: bootstrap._nsq
        field_3304: unknown[];
        // 854 obf: bootstrap._nss
        field_3305: unknown[];
        // 854 obf: bootstrap._nsu
        field_3306: unknown[];
        // 854 obf: bootstrap._uf
        gosubFrameCursor: number;
        // 854 obf: bootstrap._whx
        gosubFrames: GoSubFrame[];
        // 854 obf: bootstrap._ty
        field_3294: unknown;
        // 854 obf: bootstrap._ud
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('1563 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<unknown>((var2 as { method_2723: () => unknown }).method_2723());
    const var4 = new Array<unknown>((var2 as { method_2724: () => unknown }).method_2724());
    const var5 = new Array<unknown>((var2 as { method_2725: () => unknown }).method_2725());
    const var6 = (var2 as { method_2726: () => number }).method_2726();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.field_2643[arg0.field_2644 - var6 + var7];
    }
    const var8 = (var2 as { method_2727: () => number }).method_2727();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.field_2645[arg0.field_2646 - var8 + var9];
    }
    const var10 = (var2 as { method_2728: () => number }).method_2728();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.longStack[arg0.longStackPointer - var10 + var11];
    }
    if (arg0.field_2644 < 0) {
        throw new Error('1564 ' + (var2 as { method_2501: () => string }).method_2501());
    }
    if (arg0.field_2646 < 0) {
        throw new Error('1565 ');
    }
    if (arg0.longStackPointer < 0) {
        throw new Error('1566 ');
    }
    arg0.field_2644 -= var6;
    arg0.field_2646 -= var8;
    arg0.longStackPointer -= var10;
    const var12 = GoSubFrame();
    (var12.field_3303 as {
        method_2723: () => number;
        method_2724: () => number;
        method_2725: () => number;
        method_2726: () => number;
        method_2727: () => number;
        method_2728: () => number;
        method_2501: () => unknown;
        method_2720: () => unknown;
        method_2721: () => number[];
        method_2722: () => unknown;
    } | null) = arg0.field_3303;
    var12.commandPointer = arg0.commandPointer;
    (var12.field_3304 as unknown[] | null) = arg0.field_3304;
    (var12.field_3305 as unknown[] | null) = arg0.field_3305;
    (var12.field_3306 as unknown[] | null) = arg0.field_3306;
    if (arg0.gosubFrameCursor >= arg0.gosubFrames.length) {
        throw new Error('1567 ' + arg0.gosubFrames.length + '1567 ');
    }
    arg0.gosubFrames[arg0.gosubFrameCursor++] = var12;
    arg0.field_3303 = var2 as {
        method_2723: () => number;
        method_2724: () => number;
        method_2725: () => number;
        method_2726: () => number;
        method_2727: () => number;
        method_2728: () => number;
        method_2501: () => unknown;
        method_2720: () => unknown;
        method_2721: () => number[];
        method_2722: () => unknown;
    };
    arg0.field_3294 = (var2 as { method_2720: () => unknown }).method_2720();
    arg0.intOperands = (var2 as { method_2721: () => number[] }).method_2721();
    arg0.objectOperands = (var2 as { method_2722: () => unknown }).method_2722();
    arg0.commandPointer = -1;
    arg0.field_3304 = var3;
    arg0.field_3305 = var4;
    arg0.field_3306 = var5;
};

// 854 obf: bootstrap.zv._qyr._bcb
ClientScriptOpCode._define_array.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.field_2643[--arg0.field_2644];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('1568 ' + var3 + '1568 ' + var1);
    }
    arg0.arraySize[var1] = var3;
    let var4 = -1;
    if (var2 === ScriptVarType.field_1919.serialID) {
        var4 = 0;
    }
    for (let var5 = 0; var5 < var3; var5++) {
        arg0.arrayData[var1][var5] = var4;
    }
};

// 854 obf: bootstrap.zv._qyt._bcb
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2643[--arg0.field_2644];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1569 ' + var2 + '1569 ' + var1);
    }
    arg0.field_2643[arg0.field_2644++] = arg0.arrayData[var1][var2];
};

// 854 obf: bootstrap.zv._qyu._bcb
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2644 -= 2;
    const var2 = arg0.field_2643[arg0.field_2644];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1570 ' + var2 + '1570 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.field_2643[arg0.field_2644 + 1];
};

// 854 obf: bootstrap.zv._qyw._bcb
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tw
        field_3303: { method_2729: () => number[][] };
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.field_3303.method_2729()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.field_2643[--arg0.field_2644]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 854 obf: bootstrap.zv._wq._bcb
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ud
        objectOperands: unknown[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.longStack>[number];
};

// 854 obf: bootstrap.zv._qyx._bcb
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.longStackPointer--;
};

// 854 obf: bootstrap.zv._qyz._bcb
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._nsu
        field_3306: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.field_3306[arg0.intOperands[arg0.commandPointer]] as NonNullable<
        typeof arg0.longStack
    >[number];
};

// 854 obf: bootstrap.zv._qzb._bcb
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._nsu
        field_3306: unknown[];
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    arg0.field_3306[arg0.intOperands[arg0.commandPointer]] = arg0.longStack[--arg0.longStackPointer];
};

// 854 obf: bootstrap.zv._qzd._bcb
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] != arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qzf._bcb
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] == arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qzh._bcb
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] < arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qzj._bcb
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] > arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qzl._bcb
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] <= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qzm._bcb
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] >= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qzo._bcb
ClientScriptOpCode._push_array_int_leave_index_on_stack.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2643[arg0.field_2644 - 1];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1571 ' + var2 + '1571 ' + var1);
    }
    arg0.field_2643[arg0.field_2644++] = arg0.arrayData[var1][var2];
};

// 854 obf: bootstrap.zv._qzq._bcb
ClientScriptOpCode._push_array_int_and_index.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2643[--arg0.field_2644];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1572 ' + var2 + '1572 ' + var1);
    }
    arg0.field_2643[arg0.field_2644++] = arg0.arrayData[var1][var2];
    arg0.field_2643[arg0.field_2644++] = var2;
};

// 854 obf: bootstrap.zv._qzs._bcb
ClientScriptOpCode._pop_array_int_leave_value_on_stack.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._ua
        intOperands: number[];
        // 854 obf: bootstrap._tv
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2644 -= 2;
    const var2 = arg0.field_2643[arg0.field_2644];
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1573 ' + var2 + '1573 ' + var1);
    }
    arg0.arrayData[var1][var2] = var3;
    arg0.field_2643[arg0.field_2644++] = var3;
};

// 854 obf: bootstrap.zv._qzt._bcb
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    if (arg0.field_2643[--arg0.field_2644] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._qzv._bcb
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._tv
        commandPointer: number;
        // 854 obf: bootstrap._ua
        intOperands: number[];
    }
): void => {
    if (arg0.field_2643[--arg0.field_2644] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 854 obf: bootstrap.zv._tgf._bcb
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6346.field_3123.method_3446();
};
