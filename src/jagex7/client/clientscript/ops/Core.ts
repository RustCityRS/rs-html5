import type { ScriptRunner } from '../ScriptRunner';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { GoSubFrame } from '../../../game/runetek5/script/GoSubFrame';
import { ClientScriptHelpers } from '../ClientScriptHelpers';

// 822 obf: bootstrap.bwj.a
let field_6670: {
    // 822 obf: bootstrap._cmv
    field_3261: {
        method_3245: (arg0: boolean, arg1: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }) => void;
        method_3247: (arg0: boolean, arg1: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }) => void;
    };
    // 822 obf: bootstrap._og
    field_1654: typeof ScriptRunner;
};
// 822 obf: bootstrap.bwj.b
// 822 obf: bootstrap.bwj
export class Core {
    private constructor() {}

    // 822 obf: bootstrap.bwj._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cmv
        field_3261: {
            method_3245: (arg0: boolean, arg1: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }) => void;
            method_3247: (arg0: boolean, arg1: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }) => void;
        };
        // 822 obf: bootstrap._og
        field_1654: typeof ScriptRunner;
    }): void {
        field_6670 = arg0;
    }
}

// 822 obf: bootstrap.wt._wh._bcg
ClientScriptOpCode._push_constant_int.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.intOperands[arg0.commandPointer];
};

// 822 obf: bootstrap.wt._qoo._bcg
ClientScriptOpCode._push_var.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tv
        objectOperands: { method_3875: () => { serialID: number }; method_1836: () => { field_1528: unknown } }[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._vun
        primaryVarDomains: unknown[];
        // 822 obf: bootstrap._vup
        secondaryVarDomains: unknown[];
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 822 obf: bootstrap._ljj
        method_1698: (arg0: { method_3875: () => { serialID: number }; method_1836: () => { field_1528: unknown } }) => unknown;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[var1.method_3875().serialID] as {
            // 822 obf: bootstrap._ljj
            method_1698: (arg0: { method_3875: () => { serialID: number }; method_1836: () => { field_1528: unknown } }) => unknown;
        };
    } else {
        var2 = arg0.secondaryVarDomains[var1.method_3875().serialID] as {
            // 822 obf: bootstrap._ljj
            method_1698: (arg0: { method_3875: () => { serialID: number }; method_1836: () => { field_1528: unknown } }) => unknown;
        };
    }
    const var3 = var1.method_1836().field_1528;
    if (var3 === BaseVarType.field_1522) {
        arg0.field_2679[arg0.field_2680++] = var2.method_1698(var1) as number;
    } else if (var3 === BaseVarType.field_1523) {
        const var4 = var2.method_1698(var1);
        arg0.longStack[arg0.longStackPointer++] = var2.method_1698(var1) as NonNullable<typeof arg0.longStack>[number];
    } else if (var3 === BaseVarType.field_1524) {
        let var5 = var2.method_1698(var1);
        if (var5 === null) {
            var5 = 'null';
        }
        arg0.field_2681[arg0.field_2682++] = var5 as string;
    } else {
        throw new Error('1296 ');
    }
};

// 822 obf: bootstrap.wt._qop._bcg
ClientScriptOpCode._pop_var.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tv
        objectOperands: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._vun
        primaryVarDomains: unknown[];
        // 822 obf: bootstrap._vup
        secondaryVarDomains: unknown[];
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 822 obf: bootstrap._ljn
        method_1699: (arg0: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }, arg1: unknown) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_3875() as { serialID: number }).serialID] as {
            // 822 obf: bootstrap._ljn
            method_1699: (arg0: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }, arg1: unknown) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_3875() as { serialID: number }).serialID] as {
            // 822 obf: bootstrap._ljn
            method_1699: (arg0: { method_3875: () => unknown; method_1836: () => { field_1528: unknown } }, arg1: unknown) => void;
        };
    }
    const var3 = var1.method_1836().field_1528;
    if (var3 === BaseVarType.field_1522) {
        if (var1.method_3875() === VarDomainType.field_1553) {
            field_6670.field_3261.method_3245(false, var1);
        }
        var2.method_1699(var1, arg0.field_2679[--arg0.field_2680]);
    } else if (var3 === BaseVarType.field_1523) {
        var2.method_1699(var1, arg0.longStack[--arg0.longStackPointer]);
    } else if (var3 === BaseVarType.field_1524) {
        if (var1.method_3875() === VarDomainType.field_1553) {
            field_6670.field_3261.method_3247(false, var1);
        }
        var2.method_1699(var1, arg0.field_2681[--arg0.field_2682]);
    } else {
        throw new Error('1297 ');
    }
};

// 822 obf: bootstrap.wt._qov._bcg
ClientScriptOpCode._push_constant_string.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tv
        objectOperands: string[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2681[arg0.field_2682++] = arg0.objectOperands[arg0.commandPointer];
};

// 822 obf: bootstrap.wt._qow._bcg
ClientScriptOpCode._branch.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
};

// 822 obf: bootstrap.wt._qoy._bcg
ClientScriptOpCode._branch_not.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2680 -= 2;
    if (arg0.field_2679[arg0.field_2680] !== arg0.field_2679[arg0.field_2680 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qoz._bcg
ClientScriptOpCode._branch_equals.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2680 -= 2;
    if (arg0.field_2679[arg0.field_2680] === arg0.field_2679[arg0.field_2680 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qpa._bcg
ClientScriptOpCode._branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2680 -= 2;
    if (arg0.field_2679[arg0.field_2680] < arg0.field_2679[arg0.field_2680 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qpc._bcg
ClientScriptOpCode._branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2680 -= 2;
    if (arg0.field_2679[arg0.field_2680] > arg0.field_2679[arg0.field_2680 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._rfq._bcg
ClientScriptOpCode._return.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ty
        gosubFrameCursor: number;
        // 822 obf: bootstrap._vuj
        gosubFrames: {
            field_3734: { method_3652: () => unknown; method_3653: () => unknown; method_3654: () => unknown };
            commandPointer: unknown;
            field_3735: unknown;
            field_3736: unknown;
            field_3737: unknown;
        }[];
        // 822 obf: bootstrap._tq
        field_3734: { method_3652: () => unknown; method_3653: () => unknown; method_3654: () => unknown };
        // 822 obf: bootstrap._ts
        field_3724: unknown;
        // 822 obf: bootstrap._tu
        intOperands: unknown;
        // 822 obf: bootstrap._tv
        objectOperands: unknown;
        // 822 obf: bootstrap._tn
        commandPointer: unknown;
        // 822 obf: bootstrap._nnu
        field_3735: unknown;
        // 822 obf: bootstrap._nnv
        field_3736: unknown;
        // 822 obf: bootstrap._nnw
        field_3737: unknown;
    }
) => {
    if (arg0.gosubFrameCursor === 0) {
        return;
    }
    const var1 = arg0.gosubFrames[--arg0.gosubFrameCursor];
    arg0.field_3734 = var1.field_3734;
    arg0.field_3724 = arg0.field_3734.method_3652();
    arg0.intOperands = arg0.field_3734.method_3653();
    arg0.objectOperands = arg0.field_3734.method_3654();
    arg0.commandPointer = var1.commandPointer;
    arg0.field_3735 = var1.field_3735;
    arg0.field_3736 = var1.field_3736;
    arg0.field_3737 = var1.field_3737;
};

// 822 obf: bootstrap.wt._qor._bcg
ClientScriptOpCode._push_varbit.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tv
        objectOperands: { method_1696: () => { method_3875: () => unknown } }[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._vun
        primaryVarDomains: unknown[];
        // 822 obf: bootstrap._vup
        secondaryVarDomains: unknown[];
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 822 obf: bootstrap._ljp
        method_1702: (arg0: { method_1696: () => { method_3875: () => unknown } }) => number;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_1696().method_3875() as { serialID: number }).serialID] as {
            // 822 obf: bootstrap._ljp
            method_1702: (arg0: { method_1696: () => { method_3875: () => unknown } }) => number;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_1696().method_3875() as { serialID: number }).serialID] as {
            // 822 obf: bootstrap._ljp
            method_1702: (arg0: { method_1696: () => { method_3875: () => unknown } }) => number;
        };
    }
    arg0.field_2679[arg0.field_2680++] = var2.method_1702(var1);
};

// 822 obf: bootstrap.wt._qot._bcg
ClientScriptOpCode._pop_varbit.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tv
        objectOperands: { method_1696: () => { method_3875: () => unknown } }[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._vun
        primaryVarDomains: unknown[];
        // 822 obf: bootstrap._vup
        secondaryVarDomains: unknown[];
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.objectOperands[arg0.commandPointer];
    let var2: {
        // 822 obf: bootstrap._ljr
        method_1703: (arg0: { method_1696: () => { method_3875: () => unknown } }, arg1: number) => void;
    };
    if (arg0.intOperands[arg0.commandPointer] === 0) {
        var2 = arg0.primaryVarDomains[(var1.method_1696().method_3875() as { serialID: number }).serialID] as {
            // 822 obf: bootstrap._ljr
            method_1703: (arg0: { method_1696: () => { method_3875: () => unknown } }, arg1: number) => void;
        };
    } else {
        var2 = arg0.secondaryVarDomains[(var1.method_1696().method_3875() as { serialID: number }).serialID] as {
            // 822 obf: bootstrap._ljr
            method_1703: (arg0: { method_1696: () => { method_3875: () => unknown } }, arg1: number) => void;
        };
    }
    var2.method_1703(var1, arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._qpe._bcg
ClientScriptOpCode._branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2680 -= 2;
    if (arg0.field_2679[arg0.field_2680] <= arg0.field_2679[arg0.field_2680 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qpf._bcg
ClientScriptOpCode._branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2680 -= 2;
    if (arg0.field_2679[arg0.field_2680] >= arg0.field_2679[arg0.field_2680 + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qph._bcg
ClientScriptOpCode._push_int_local.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._nnu
        field_3735: number[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = arg0.field_3735[arg0.intOperands[arg0.commandPointer]];
};

// 822 obf: bootstrap.wt._qpi._bcg
ClientScriptOpCode._pop_int_local.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._nnu
        field_3735: number[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_3735[arg0.intOperands[arg0.commandPointer]] = arg0.field_2679[--arg0.field_2680];
};

// 822 obf: bootstrap.wt._qpj._bcg
ClientScriptOpCode._push_string_local.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._nnv
        field_3736: string[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_2681[arg0.field_2682++] = arg0.field_3736[arg0.intOperands[arg0.commandPointer]];
};

// 822 obf: bootstrap.wt._qpk._bcg
ClientScriptOpCode._pop_string_local.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._nnv
        field_3736: string[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_3736[arg0.intOperands[arg0.commandPointer]] = arg0.field_2681[--arg0.field_2682];
};

// 822 obf: bootstrap.wt._qpl._bcg
ClientScriptOpCode._join_string.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2682 -= var1;
    let var2 = '';
    for (let var3 = 0; var3 < var1; var3++) {
        var2 = var2 + arg0.field_2681[arg0.field_2682 + var3];
    }
    arg0.field_2681[arg0.field_2682++] = var2;
};

// 822 obf: bootstrap.wt._qpm._bcg
ClientScriptOpCode._pop_int_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680--;
};

// 822 obf: bootstrap.wt._qpn._bcg
ClientScriptOpCode._pop_string_discard.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682--;
};

// 822 obf: bootstrap.wt._qpp._ion
(ClientScriptOpCode._gosub_with_params.method_2182 as
    ((index: number, intOperands: Int32Array) => void) | ((arg0: number, arg1: number[]) => void) | undefined) = (
    arg0: number,
    arg1: number[]
): void => {
    ClientScriptHelpers.method_3369(arg1[arg0], false);
};

// 822 obf: bootstrap.wt._qpp._bcg
ClientScriptOpCode._gosub_with_params.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._tq
        field_3734: {
            method_3655: () => number;
            method_3656: () => number;
            method_3657: () => number;
            method_3658: () => number;
            method_3659: () => number;
            method_3660: () => number;
            method_2297: () => unknown;
            method_3652: () => unknown;
            method_3653: () => number[];
            method_3654: () => unknown;
        };
        // 822 obf: bootstrap._nnu
        field_3735: unknown[];
        // 822 obf: bootstrap._nnv
        field_3736: unknown[];
        // 822 obf: bootstrap._nnw
        field_3737: unknown[];
        // 822 obf: bootstrap._ty
        gosubFrameCursor: number;
        // 822 obf: bootstrap._vuj
        gosubFrames: GoSubFrame[];
        // 822 obf: bootstrap._ts
        field_3724: unknown;
        // 822 obf: bootstrap._tv
        objectOperands: unknown;
    }
) => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = ClientScriptHelpers.getByID(var1);
    if (var2 === undefined) {
        throw new Error('1298 ' + var1);
        return;
    }
    if (var2 === null) {
        return true;
    }
    const var3 = new Array<unknown>((var2 as { method_3655: () => unknown }).method_3655());
    const var4 = new Array<unknown>((var2 as { method_3656: () => unknown }).method_3656());
    const var5 = new Array<unknown>((var2 as { method_3657: () => unknown }).method_3657());
    const var6 = (var2 as { method_3658: () => number }).method_3658();
    for (let var7 = 0; var7 < var6; var7++) {
        var3[var7] = arg0.field_2679[arg0.field_2680 - var6 + var7];
    }
    const var8 = (var2 as { method_3659: () => number }).method_3659();
    for (let var9 = 0; var9 < var8; var9++) {
        var4[var9] = arg0.field_2681[arg0.field_2682 - var8 + var9];
    }
    const var10 = (var2 as { method_3660: () => number }).method_3660();
    for (let var11 = 0; var11 < var10; var11++) {
        var5[var11] = arg0.longStack[arg0.longStackPointer - var10 + var11];
    }
    if (arg0.field_2680 < 0) {
        throw new Error('1299 ' + (var2 as { method_2297: () => string }).method_2297());
    }
    if (arg0.field_2682 < 0) {
        throw new Error('1300 ');
    }
    if (arg0.longStackPointer < 0) {
        throw new Error('1301 ');
    }
    arg0.field_2680 -= var6;
    arg0.field_2682 -= var8;
    arg0.longStackPointer -= var10;
    const var12 = GoSubFrame();
    (var12.field_3734 as {
        method_3655: () => number;
        method_3656: () => number;
        method_3657: () => number;
        method_3658: () => number;
        method_3659: () => number;
        method_3660: () => number;
        method_2297: () => unknown;
        method_3652: () => unknown;
        method_3653: () => number[];
        method_3654: () => unknown;
    } | null) = arg0.field_3734;
    var12.commandPointer = arg0.commandPointer;
    (var12.field_3735 as unknown[] | null) = arg0.field_3735;
    (var12.field_3736 as unknown[] | null) = arg0.field_3736;
    (var12.field_3737 as unknown[] | null) = arg0.field_3737;
    if (arg0.gosubFrameCursor >= arg0.gosubFrames.length) {
        throw new Error('1302 ' + arg0.gosubFrames.length + '1302 ');
    }
    arg0.gosubFrames[arg0.gosubFrameCursor++] = var12;
    arg0.field_3734 = var2 as {
        method_3655: () => number;
        method_3656: () => number;
        method_3657: () => number;
        method_3658: () => number;
        method_3659: () => number;
        method_3660: () => number;
        method_2297: () => unknown;
        method_3652: () => unknown;
        method_3653: () => number[];
        method_3654: () => unknown;
    };
    arg0.field_3724 = (var2 as { method_3652: () => unknown }).method_3652();
    arg0.intOperands = (var2 as { method_3653: () => number[] }).method_3653();
    arg0.objectOperands = (var2 as { method_3654: () => unknown }).method_3654();
    arg0.commandPointer = -1;
    arg0.field_3735 = var3;
    arg0.field_3736 = var4;
    arg0.field_3737 = var5;
};

// 822 obf: bootstrap.wt._qpr._bcg
ClientScriptOpCode.field_2581.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer] >> 16;
    const var2 = arg0.intOperands[arg0.commandPointer] & 65535;
    const var3 = arg0.field_2679[--arg0.field_2680];
    if (var3 < 0 || var3 > 5e3) {
        throw new Error('1303 ' + var3 + '1303 ' + var1);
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

// 822 obf: bootstrap.wt._qps._bcg
ClientScriptOpCode._push_array_int.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    const var2 = arg0.field_2679[--arg0.field_2680];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1304 ' + var2 + '1304 ' + var1);
    }
    arg0.field_2679[arg0.field_2680++] = arg0.arrayData[var1][var2];
};

// 822 obf: bootstrap.wt._qpu._bcg
ClientScriptOpCode._pop_array_int.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    const var1 = arg0.intOperands[arg0.commandPointer];
    arg0.field_2680 -= 2;
    const var2 = arg0.field_2679[arg0.field_2680];
    if (var2 < 0 || var2 >= arg0.arraySize[var1]) {
        throw new Error('1305 ' + var2 + '1305 ' + var1);
    }
    arg0.arrayData[var1][var2] = arg0.field_2679[arg0.field_2680 + 1];
};

// 822 obf: bootstrap.wt._qpv._bcg
ClientScriptOpCode._switch.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tq
        field_3734: { method_3661: () => number[][] };
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    const var1 = arg0.field_3734.method_3661()[arg0.intOperands[arg0.commandPointer]];
    const var2 = var1[arg0.field_2679[--arg0.field_2680]];
    if (var2 !== undefined) {
        arg0.commandPointer += var2;
    }
};

// 822 obf: bootstrap.wt._wk._bcg
ClientScriptOpCode._push_long_constant.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tv
        objectOperands: unknown[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.objectOperands[arg0.commandPointer] as NonNullable<typeof arg0.longStack>[number];
};

// 822 obf: bootstrap.wt._qpw._bcg
ClientScriptOpCode._pop_long_discard.execute = (arg0: ClientScriptState): void => {
    arg0.longStackPointer--;
};

// 822 obf: bootstrap.wt._qpy._bcg
ClientScriptOpCode._push_long_local.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._nnw
        field_3737: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.longStack[arg0.longStackPointer++] = arg0.field_3737[arg0.intOperands[arg0.commandPointer]] as NonNullable<
        typeof arg0.longStack
    >[number];
};

// 822 obf: bootstrap.wt._qqa._bcg
ClientScriptOpCode._pop_long_local.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._nnw
        field_3737: unknown[];
        // 822 obf: bootstrap._tu
        intOperands: number[];
        // 822 obf: bootstrap._tn
        commandPointer: number;
    }
): void => {
    arg0.field_3737[arg0.intOperands[arg0.commandPointer]] = arg0.longStack[--arg0.longStackPointer];
};

// 822 obf: bootstrap.wt._qqc._bcg
ClientScriptOpCode._long_branch_not.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] != arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qqd._bcg
ClientScriptOpCode._long_branch_equals.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] == arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qqf._bcg
ClientScriptOpCode._long_branch_less_than.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] < arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qqg._bcg
ClientScriptOpCode._long_branch_greater_than.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] > arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qqi._bcg
ClientScriptOpCode._long_branch_less_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] <= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qqj._bcg
ClientScriptOpCode._long_branch_greater_than_or_equals.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    arg0.longStackPointer -= 2;
    if (arg0.longStack[arg0.longStackPointer] >= arg0.longStack[arg0.longStackPointer + 1]) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qqk._bcg
ClientScriptOpCode._branch_if_true.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    if (arg0.field_2679[--arg0.field_2680] == 1) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._qql._bcg
ClientScriptOpCode._branch_if_false.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._tn
        commandPointer: number;
        // 822 obf: bootstrap._tu
        intOperands: number[];
    }
): void => {
    if (arg0.field_2679[--arg0.field_2680] == 0) {
        arg0.commandPointer += arg0.intOperands[arg0.commandPointer];
    }
};

// 822 obf: bootstrap.wt._svn._bcg
ClientScriptOpCode._opcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6670.field_1654.method_3896();
};
