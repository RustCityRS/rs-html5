import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ScriptVarType } from '../../../game/runetek5/config/vartype/ScriptVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bcc.a
let field_4523: typeof ConfigProvider;

// 858 obf: bootstrap.bcc.b
// 858 obf: bootstrap.bcc
export class ConfigEnums {
    private constructor() {}

    // 858 obf: bootstrap.bcc._bf
    static method_7(arg0: typeof ConfigProvider): void {
        field_4523 = arg0;
    }
}

// 858 obf: bootstrap.bli._skm._bcc
ClientScriptOpCode._enum_string.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    if (var3.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1028 ');
    }
    arg0.objectStack[arg0.objectStackPointer++] = (var3 as { method_2525: (arg0: number) => string }).method_2525(var2);
};

// 858 obf: bootstrap.bli._sko._bcc
ClientScriptOpCode._enum.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var3);
    if (var5 === null) {
        arg0.intStackPointer += 4;
        return true;
    }
    if ((var5 as { getInputType: () => { serialID: number } } & typeof var5).getInputType().serialID !== var1 || (var5 as { getOutputType: () => { serialID: number } } & typeof var5).getOutputType().serialID !== var2) {
        throw new Error('1029 ' + var3 + '1029 ' + var4);
    }
    if (var2 === ScriptVarType.STRING.serialID) {
        arg0.objectStack[arg0.objectStackPointer++] = (var5 as { method_2525: (arg0: number) => string }).method_2525(var4);
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var5 as { method_2526: (arg0: number) => number }).method_2526(var4);
    }
};

// 858 obf: bootstrap.bli._skq._bcc
ClientScriptOpCode._enum_hasoutput.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    if (var2 === -1) {
        throw new Error('1030 ');
    }
    const var4 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var2);
    if (var4 === null) {
        arg0.intStackPointer += 3;
        return true;
    }
    if ((var4 as { getOutputType: () => { serialID: number } } & typeof var4).getOutputType().serialID !== var1) {
        throw new Error('1031 ');
    }
    arg0.intStack[arg0.intStackPointer++] = var4.method_2527(var3) ? 1 : 0;
};

// 858 obf: bootstrap.bli._skr._bcc
ClientScriptOpCode._enum_hasoutput_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1 === -1) {
        throw new Error('1032 ');
    }
    const var3 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer++;
        arg0.objectStackPointer++;
        return true;
    }
    if (var3.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1033 ');
    }
    arg0.intStack[arg0.intStackPointer++] = (var3 as typeof var3 & { method_2527: (arg0: string) => unknown }).method_2527(var2) ? 1 : 0;
};

// 858 obf: bootstrap.bli._skt._bcc
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = var2.getOutputCount();
};

// 858 obf: bootstrap.bli._sku._bcc
ClientScriptOpCode._enum_getreversecount.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    if (var2 == -1) {
        throw new Error('1034 ');
    }
    const var4 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var2);
    if (var4 === null) {
        arg0.intStackPointer += 3;
        return true;
    }
    if ((var4 as { getOutputType: () => { serialID: number } } & typeof var4).getOutputType().serialID !== var1) {
        throw new Error('1035 ');
    }
    const var5 = var4.method_2528(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = var5.length;
    }
    arg0.intStack[arg0.intStackPointer++] = var6;
};

// 858 obf: bootstrap.bli._skw._bcc
ClientScriptOpCode._enum_getreversecount_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1 == -1) {
        throw new Error('1036 ');
    }
    const var3 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer++;
        arg0.objectStackPointer++;
        return true;
    }
    if (var3.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1037 ');
    }
    const var4 = (var3 as typeof var3 & { method_2528: (arg0: string) => unknown }).method_2528(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.intStack[arg0.intStackPointer++] = var5;
};

// 858 obf: bootstrap.bli._sky._bcc
ClientScriptOpCode._enum_getreverseindex.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 5;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
    if (var3 == -1) {
        throw new Error('1038 ');
    }
    const var6 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var3);
    if (var6 === null) {
        arg0.intStackPointer += 5;
        return true;
    }
    if ((var6 as { getInputType: () => { serialID: number } } & typeof var6).getInputType().serialID !== var2) {
        throw new Error('1039 ');
    }
    if ((var6 as { getOutputType: () => { serialID: number } } & typeof var6).getOutputType().serialID !== var1) {
        throw new Error('1040 ');
    }
    const var7 = var6.method_2528(var4);
    if (var5 < 0 || var7 === undefined || var7.length <= var5) {
        throw new Error('1041 ' + var5);
    }
    arg0.intStack[arg0.intStackPointer++] = var7[var5];
};

// 858 obf: bootstrap.bli._skz._bcc
ClientScriptOpCode._enum_getreverseindex_string.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.objectStack[--arg0.objectStackPointer];
    if (var2 == -1) {
        throw new Error('1042 ');
    }
    const var5 = field_4523.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, var2);
    if (var5 === null) {
        arg0.intStackPointer += 3;
        arg0.objectStackPointer++;
        return true;
    }
    if ((var5 as { getInputType: () => { serialID: number } } & typeof var5).getInputType().serialID !== var1) {
        throw new Error('1043 ');
    }
    if (var5.getOutputType() !== ScriptVarType.STRING) {
        throw new Error('1044 ');
    }
    const var6 = (var5 as typeof var5 & { method_2528: (arg0: string) => unknown }).method_2528(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('1045 ' + var3);
    }
    arg0.intStack[arg0.intStackPointer++] = (var6 as typeof var6 & number[])[var3];
};
