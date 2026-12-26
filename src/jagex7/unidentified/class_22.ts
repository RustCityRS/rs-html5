import type { ConfigProvider } from '../client/config/ConfigProvider';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.bj.b
let field_6538: typeof ConfigProvider;

// 855 obf: bootstrap.bj.a
// 855 obf: bootstrap.bj
export class class_22 {
    private constructor() {}

    // 855 obf: bootstrap.bj._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6538 = arg0;
    }
}

// 855 obf: bootstrap.cbk._slr._bbz
ClientScriptOpCode._enum_string.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3781: () => unknown }).method_3781() !== ScriptVarType.field_2145) {
        throw new Error('955 ');
    }
    arg0.field_2760[arg0.field_2761++] = (var3 as typeof var3 & { method_3782: (arg0: number) => string }).method_3782(var2);
};

// 855 obf: bootstrap.cbk._slt._bbz
ClientScriptOpCode._enum.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var3);
    if (var5 === null) {
        arg0.field_2759 += 4;
        return true;
    }
    if ((var5 as typeof var5 & { method_3783: () => { serialID: number } }).method_3783().serialID !== var1 || (var5 as typeof var5 & { method_3781: () => { serialID: number } }).method_3781().serialID !== var2) {
        throw new Error('956 ' + var3 + '956 ' + var4);
    }
    if (var2 === ScriptVarType.field_2145.serialID) {
        arg0.field_2760[arg0.field_2761++] = (var5 as typeof var5 & { method_3782: (arg0: number) => string }).method_3782(var4);
    } else {
        arg0.field_2758[arg0.field_2759++] = (var5 as typeof var5 & { method_3784: (arg0: number) => number }).method_3784(var4);
    }
};

// 855 obf: bootstrap.cbk._slu._bbz
ClientScriptOpCode._enum_hasoutput.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    if (var2 === -1) {
        throw new Error('957 ');
    }
    const var4 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var2);
    if (var4 === null) {
        arg0.field_2759 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3781: () => { serialID: number } }).method_3781().serialID !== var1) {
        throw new Error('958 ');
    }
    arg0.field_2758[arg0.field_2759++] = (var4 as typeof var4 & { method_3785: (arg0: number) => unknown }).method_3785(var3) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._slv._bbz
ClientScriptOpCode._enum_hasoutput_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = arg0.field_2760[--arg0.field_2761];
    if (var1 === -1) {
        throw new Error('959 ');
    }
    const var3 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var1);
    if (var3 === null) {
        arg0.field_2759++;
        arg0.field_2761++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3781: () => unknown }).method_3781() !== ScriptVarType.field_2145) {
        throw new Error('960 ');
    }
    arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_3785: (arg0: string) => unknown }).method_3785(var2) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._slx._bbz
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3786: () => number }).method_3786();
};

// 855 obf: bootstrap.cbk._sly._bbz
ClientScriptOpCode._enum_getreversecount.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    if (var2 == -1) {
        throw new Error('961 ');
    }
    const var4 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var2);
    if (var4 === null) {
        arg0.field_2759 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3781: () => { serialID: number } }).method_3781().serialID !== var1) {
        throw new Error('962 ');
    }
    const var5 = (var4 as typeof var4 & { method_3787: (arg0: number) => unknown }).method_3787(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = (var5 as typeof var5 & { length: number }).length;
    }
    arg0.field_2758[arg0.field_2759++] = var6;
};

// 855 obf: bootstrap.cbk._sma._bbz
ClientScriptOpCode._enum_getreversecount_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = arg0.field_2760[--arg0.field_2761];
    if (var1 == -1) {
        throw new Error('963 ');
    }
    const var3 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var1);
    if (var3 === null) {
        arg0.field_2759++;
        arg0.field_2761++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3781: () => unknown }).method_3781() !== ScriptVarType.field_2145) {
        throw new Error('964 ');
    }
    const var4 = (var3 as typeof var3 & { method_3787: (arg0: string) => unknown }).method_3787(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.field_2758[arg0.field_2759++] = var5;
};

// 855 obf: bootstrap.cbk._smb._bbz
ClientScriptOpCode._enum_getreverseindex.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 5;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    if (var3 == -1) {
        throw new Error('965 ');
    }
    const var6 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var3);
    if (var6 === null) {
        arg0.field_2759 += 5;
        return true;
    }
    if ((var6 as typeof var6 & { method_3783: () => { serialID: number } }).method_3783().serialID !== var2) {
        throw new Error('966 ');
    }
    if ((var6 as typeof var6 & { method_3781: () => { serialID: number } }).method_3781().serialID !== var1) {
        throw new Error('967 ');
    }
    const var7 = (var6 as typeof var6 & { method_3787: (arg0: number) => unknown }).method_3787(var4);
    if (var5 < 0 || var7 === undefined || (var7 as typeof var7 & { length: number }).length <= var5) {
        throw new Error('968 ' + var5);
    }
    arg0.field_2758[arg0.field_2759++] = (var7 as typeof var7 & number[])[var5];
};

// 855 obf: bootstrap.cbk._smd._bbz
ClientScriptOpCode._enum_getreverseindex_string.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2760[--arg0.field_2761];
    if (var2 == -1) {
        throw new Error('969 ');
    }
    const var5 = field_6538.method_1317(Js5ConfigGroup_.field_338.field_330, var2);
    if (var5 === null) {
        arg0.field_2759 += 3;
        arg0.field_2761++;
        return true;
    }
    if ((var5 as typeof var5 & { method_3783: () => { serialID: number } }).method_3783().serialID !== var1) {
        throw new Error('970 ');
    }
    if ((var5 as typeof var5 & { method_3781: () => unknown }).method_3781() !== ScriptVarType.field_2145) {
        throw new Error('971 ');
    }
    const var6 = (var5 as typeof var5 & { method_3787: (arg0: string) => unknown }).method_3787(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('972 ' + var3);
    }
    arg0.field_2758[arg0.field_2759++] = (var6 as typeof var6 & number[])[var3];
};
