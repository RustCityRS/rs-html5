import type { ConfigProvider } from '../client/config/ConfigProvider';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.qn.b
let field_6437: typeof ConfigProvider;

// 831 obf: bootstrap.qn.a
// 831 obf: bootstrap.qn
export class class_116 {
    private constructor() {}

    // 831 obf: bootstrap.qn._bg
    static method_21(arg0: typeof ConfigProvider): void {
        field_6437 = arg0;
    }
}

// 831 obf: bootstrap.re._skt._bcq
ClientScriptOpCode._enum_string.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3618: () => unknown }).method_3618() !== ScriptVarType.field_1994) {
        throw new Error('164 ');
    }
    arg0.field_641[arg0.field_642++] = (var3 as typeof var3 & { method_3619: (arg0: number) => string }).method_3619(var2);
};

// 831 obf: bootstrap.re._sku._bcq
ClientScriptOpCode._enum.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var3);
    if (var5 === null) {
        arg0.field_640 += 4;
        return true;
    }
    if ((var5 as typeof var5 & { method_3620: () => { serialID: number } }).method_3620().serialID !== var1 || (var5 as typeof var5 & { method_3618: () => { serialID: number } }).method_3618().serialID !== var2) {
        throw new Error('165 ' + var3 + '165 ' + var4);
    }
    if (var2 === ScriptVarType.field_1994.serialID) {
        arg0.field_641[arg0.field_642++] = (var5 as typeof var5 & { method_3619: (arg0: number) => string }).method_3619(var4);
    } else {
        arg0.field_639[arg0.field_640++] = (var5 as typeof var5 & { method_3621: (arg0: number) => number }).method_3621(var4);
    }
};

// 831 obf: bootstrap.re._skw._bcq
ClientScriptOpCode._enum_hasoutput.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    if (var2 === -1) {
        throw new Error('166 ');
    }
    const var4 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var2);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3618: () => { serialID: number } }).method_3618().serialID !== var1) {
        throw new Error('167 ');
    }
    arg0.field_639[arg0.field_640++] = (var4 as typeof var4 & { method_3622: (arg0: number) => unknown }).method_3622(var3) ? 1 : 0;
};

// 831 obf: bootstrap.re._sky._bcq
ClientScriptOpCode._enum_hasoutput_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = arg0.field_641[--arg0.field_642];
    if (var1 === -1) {
        throw new Error('168 ');
    }
    const var3 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var1);
    if (var3 === null) {
        arg0.field_640++;
        arg0.field_642++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3618: () => unknown }).method_3618() !== ScriptVarType.field_1994) {
        throw new Error('169 ');
    }
    arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_3622: (arg0: string) => unknown }).method_3622(var2) ? 1 : 0;
};

// 831 obf: bootstrap.re._skz._bcq
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_3623: () => number }).method_3623();
};

// 831 obf: bootstrap.re._slb._bcq
ClientScriptOpCode._enum_getreversecount.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    if (var2 == -1) {
        throw new Error('170 ');
    }
    const var4 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var2);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3618: () => { serialID: number } }).method_3618().serialID !== var1) {
        throw new Error('171 ');
    }
    const var5 = (var4 as typeof var4 & { method_3624: (arg0: number) => unknown }).method_3624(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = (var5 as typeof var5 & { length: number }).length;
    }
    arg0.field_639[arg0.field_640++] = var6;
};

// 831 obf: bootstrap.re._sld._bcq
ClientScriptOpCode._enum_getreversecount_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = arg0.field_641[--arg0.field_642];
    if (var1 == -1) {
        throw new Error('172 ');
    }
    const var3 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var1);
    if (var3 === null) {
        arg0.field_640++;
        arg0.field_642++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3618: () => unknown }).method_3618() !== ScriptVarType.field_1994) {
        throw new Error('173 ');
    }
    const var4 = (var3 as typeof var3 & { method_3624: (arg0: string) => unknown }).method_3624(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.field_639[arg0.field_640++] = var5;
};

// 831 obf: bootstrap.re._slf._bcq
ClientScriptOpCode._enum_getreverseindex.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 5;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    if (var3 == -1) {
        throw new Error('174 ');
    }
    const var6 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var3);
    if (var6 === null) {
        arg0.field_640 += 5;
        return true;
    }
    if ((var6 as typeof var6 & { method_3620: () => { serialID: number } }).method_3620().serialID !== var2) {
        throw new Error('175 ');
    }
    if ((var6 as typeof var6 & { method_3618: () => { serialID: number } }).method_3618().serialID !== var1) {
        throw new Error('176 ');
    }
    const var7 = (var6 as typeof var6 & { method_3624: (arg0: number) => unknown }).method_3624(var4);
    if (var5 < 0 || var7 === undefined || (var7 as typeof var7 & { length: number }).length <= var5) {
        throw new Error('177 ' + var5);
    }
    arg0.field_639[arg0.field_640++] = (var7 as typeof var7 & number[])[var5];
};

// 831 obf: bootstrap.re._slh._bcq
ClientScriptOpCode._enum_getreverseindex_string.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_641[--arg0.field_642];
    if (var2 == -1) {
        throw new Error('178 ');
    }
    const var5 = field_6437.method_1483(Js5ConfigGroup_.field_1275.field_1267, var2);
    if (var5 === null) {
        arg0.field_640 += 3;
        arg0.field_642++;
        return true;
    }
    if ((var5 as typeof var5 & { method_3620: () => { serialID: number } }).method_3620().serialID !== var1) {
        throw new Error('179 ');
    }
    if ((var5 as typeof var5 & { method_3618: () => unknown }).method_3618() !== ScriptVarType.field_1994) {
        throw new Error('180 ');
    }
    const var6 = (var5 as typeof var5 & { method_3624: (arg0: string) => unknown }).method_3624(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('181 ' + var3);
    }
    arg0.field_639[arg0.field_640++] = (var6 as typeof var6 & number[])[var3];
};
