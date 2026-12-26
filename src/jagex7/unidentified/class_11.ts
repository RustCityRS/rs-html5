import type { ConfigProvider } from '../client/config/ConfigProvider';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.beg.b
let field_6466: typeof ConfigProvider;

// 854 obf: bootstrap.beg.a
// 854 obf: bootstrap.beg
export class class_11 {
    private constructor() {}

    // 854 obf: bootstrap.beg._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6466 = arg0;
    }
}

// 854 obf: bootstrap.zv._slz._bcb
ClientScriptOpCode._enum_string.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3583: () => unknown }).method_3583() !== ScriptVarType.field_1917) {
        throw new Error('1164 ');
    }
    arg0.field_2645[arg0.field_2646++] = (var3 as typeof var3 & { method_3584: (arg0: number) => string }).method_3584(var2);
};

// 854 obf: bootstrap.zv._sma._bcb
ClientScriptOpCode._enum.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var3);
    if (var5 === null) {
        arg0.field_2644 += 4;
        return true;
    }
    if ((var5 as typeof var5 & { method_3585: () => { serialID: number } }).method_3585().serialID !== var1 || (var5 as typeof var5 & { method_3583: () => { serialID: number } }).method_3583().serialID !== var2) {
        throw new Error('1165 ' + var3 + '1165 ' + var4);
    }
    if (var2 === ScriptVarType.field_1917.serialID) {
        arg0.field_2645[arg0.field_2646++] = (var5 as typeof var5 & { method_3584: (arg0: number) => string }).method_3584(var4);
    } else {
        arg0.field_2643[arg0.field_2644++] = (var5 as typeof var5 & { method_3586: (arg0: number) => number }).method_3586(var4);
    }
};

// 854 obf: bootstrap.zv._smc._bcb
ClientScriptOpCode._enum_hasoutput.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    if (var2 === -1) {
        throw new Error('1166 ');
    }
    const var4 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var2);
    if (var4 === null) {
        arg0.field_2644 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3583: () => { serialID: number } }).method_3583().serialID !== var1) {
        throw new Error('1167 ');
    }
    arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { method_3587: (arg0: number) => unknown }).method_3587(var3) ? 1 : 0;
};

// 854 obf: bootstrap.zv._sme._bcb
ClientScriptOpCode._enum_hasoutput_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = arg0.field_2645[--arg0.field_2646];
    if (var1 === -1) {
        throw new Error('1168 ');
    }
    const var3 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var1);
    if (var3 === null) {
        arg0.field_2644++;
        arg0.field_2646++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3583: () => unknown }).method_3583() !== ScriptVarType.field_1917) {
        throw new Error('1169 ');
    }
    arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_3587: (arg0: string) => unknown }).method_3587(var2) ? 1 : 0;
};

// 854 obf: bootstrap.zv._smg._bcb
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_3588: () => number }).method_3588();
};

// 854 obf: bootstrap.zv._smi._bcb
ClientScriptOpCode._enum_getreversecount.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    if (var2 == -1) {
        throw new Error('1170 ');
    }
    const var4 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var2);
    if (var4 === null) {
        arg0.field_2644 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3583: () => { serialID: number } }).method_3583().serialID !== var1) {
        throw new Error('1171 ');
    }
    const var5 = (var4 as typeof var4 & { method_3589: (arg0: number) => unknown }).method_3589(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = (var5 as typeof var5 & { length: number }).length;
    }
    arg0.field_2643[arg0.field_2644++] = var6;
};

// 854 obf: bootstrap.zv._smk._bcb
ClientScriptOpCode._enum_getreversecount_string.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = arg0.field_2645[--arg0.field_2646];
    if (var1 == -1) {
        throw new Error('1172 ');
    }
    const var3 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var1);
    if (var3 === null) {
        arg0.field_2644++;
        arg0.field_2646++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3583: () => unknown }).method_3583() !== ScriptVarType.field_1917) {
        throw new Error('1173 ');
    }
    const var4 = (var3 as typeof var3 & { method_3589: (arg0: string) => unknown }).method_3589(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.field_2643[arg0.field_2644++] = var5;
};

// 854 obf: bootstrap.zv._sml._bcb
ClientScriptOpCode._enum_getreverseindex.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 5;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    if (var3 == -1) {
        throw new Error('1174 ');
    }
    const var6 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var3);
    if (var6 === null) {
        arg0.field_2644 += 5;
        return true;
    }
    if ((var6 as typeof var6 & { method_3585: () => { serialID: number } }).method_3585().serialID !== var2) {
        throw new Error('1175 ');
    }
    if ((var6 as typeof var6 & { method_3583: () => { serialID: number } }).method_3583().serialID !== var1) {
        throw new Error('1176 ');
    }
    const var7 = (var6 as typeof var6 & { method_3589: (arg0: number) => unknown }).method_3589(var4);
    if (var5 < 0 || var7 === undefined || (var7 as typeof var7 & { length: number }).length <= var5) {
        throw new Error('1177 ' + var5);
    }
    arg0.field_2643[arg0.field_2644++] = (var7 as typeof var7 & number[])[var5];
};

// 854 obf: bootstrap.zv._smn._bcb
ClientScriptOpCode._enum_getreverseindex_string.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2645[--arg0.field_2646];
    if (var2 == -1) {
        throw new Error('1178 ');
    }
    const var5 = field_6466.method_1522(Js5ConfigGroup_.field_595.field_587, var2);
    if (var5 === null) {
        arg0.field_2644 += 3;
        arg0.field_2646++;
        return true;
    }
    if ((var5 as typeof var5 & { method_3585: () => { serialID: number } }).method_3585().serialID !== var1) {
        throw new Error('1179 ');
    }
    if ((var5 as typeof var5 & { method_3583: () => unknown }).method_3583() !== ScriptVarType.field_1917) {
        throw new Error('1180 ');
    }
    const var6 = (var5 as typeof var5 & { method_3589: (arg0: string) => unknown }).method_3589(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('1181 ' + var3);
    }
    arg0.field_2643[arg0.field_2644++] = (var6 as typeof var6 & number[])[var3];
};
