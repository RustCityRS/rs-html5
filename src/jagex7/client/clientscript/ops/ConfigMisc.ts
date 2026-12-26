import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.si.a
let field_3811: typeof ConfigProvider;

// 858 obf: bootstrap.si.b
// 858 obf: bootstrap.si
export class ConfigMisc {
    private constructor() {}

    // 858 obf: bootstrap.si._bf
    static method_7(arg0: typeof ConfigProvider): void {
        field_3811 = arg0;
    }
}

// 858 obf: bootstrap.bli._suj._bcc
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_3811.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var2);
    const var4 = field_3811.getConfigType(Js5ConfigGroup_.STRUCTTYPE.groupId, var1);
    if (var3 === null || var4 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    if (var3.isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (var4 as { getConfigParam: (arg0: number, arg1: unknown) => string }).getConfigParam(
            var2,
            var3.getDefaultStr()
        );
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var4 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            var3.method_1436()
        );
    }
};

// 858 obf: bootstrap.bli._suk._bcc
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_3811.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var2);
    const var4 = field_3811.getConfigType(Js5ConfigGroup_.SEQTYPE.groupId, var1);
    if (var3 === null || var4 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    if (var3.isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (var4 as { getConfigParam: (arg0: number, arg1: unknown) => string }).getConfigParam(
            var2,
            var3.getDefaultStr()
        );
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var4 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            var3.method_1436()
        );
    }
};

// 858 obf: bootstrap.bli._sul._bcc
ClientScriptOpCode._seqlength.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_3811.getConfigType(Js5ConfigGroup_.SEQTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = var2.method_622();
};

// 858 obf: bootstrap.bli._sug._bcc
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_3811.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var2);
    const var4 = field_3811.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, var1);
    if (var3 === null || var4 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    if (var3.isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (var4 as { getConfigParam: (arg0: number, arg1: unknown) => string }).getConfigParam(
            var2,
            var3.getDefaultStr()
        );
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var4 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            var3.method_1436()
        );
    }
};

// 858 obf: bootstrap.bli._suh._bcc
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_3811.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var2);
    const var4 = field_3811.getConfigType(Js5ConfigGroup_.LOCTYPE.groupId, var1);
    if (var3 === null || var4 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    if (var3.isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (var4 as { getConfigParam: (arg0: number, arg1: unknown) => string }).getConfigParam(
            var2,
            var3.getDefaultStr()
        );
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var4 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            var3.method_1436()
        );
    }
};

// 858 obf: bootstrap.bli._suo._bcc
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_3811.getConfigType(Js5ConfigGroup_.BASTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    const var3 = var2.getRandomReadyAnims();
    const var4 = var2.getRandomReadyAnimWeights();
    if (var3 !== null && var3.length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < var3.length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.intStack[arg0.intStackPointer++] = var3[var5];
    } else {
        arg0.intStack[arg0.intStackPointer++] = var2.getReadyAnim();
    }
};
