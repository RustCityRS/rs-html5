import type { ConfigProvider } from '../client/config/ConfigProvider';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bgj.b
let field_6238: typeof ConfigProvider;
// 783 obf: bootstrap.bgj.a
const field_6239 = 's'.charCodeAt(0);

// 783 obf: bootstrap.bgj.c
// 783 obf: bootstrap.bgj
export class class_22 {
    private constructor() {}

    // 783 obf: bootstrap.bgj._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6238 = arg0;
    }
}

// 783 obf: bootstrap.bfl._rjs._bbq
ClientScriptOpCode.field_766.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2554: () => number }).method_2554() !== field_6239) {
        throw new Error('1059 ');
    }
    arg0.field_824[arg0.field_825++] = (var3 as typeof var3 & { method_2557: (arg0: number) => string }).method_2557(var2);
};

// 783 obf: bootstrap.bfl._rjt._bbq
ClientScriptOpCode.field_767.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var3);
    if (var5 === null) {
        arg0.field_823 += 4;
        return true;
    }
    if ((var5 as typeof var5 & { method_2553: () => number }).method_2553() !== var1 || (var5 as typeof var5 & { method_2554: () => number }).method_2554() !== var2) {
        throw new Error('1060 ' + var3 + '1060 ' + var4);
    }
    if (var2 === field_6239) {
        arg0.field_824[arg0.field_825++] = (var5 as typeof var5 & { method_2557: (arg0: number) => string }).method_2557(var4);
    } else {
        arg0.field_822[arg0.field_823++] = (var5 as typeof var5 & { method_2556: (arg0: number) => number }).method_2556(var4);
    }
};

// 783 obf: bootstrap.bfl._rju._bbq
ClientScriptOpCode.field_768.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    if (var2 === -1) {
        throw new Error('1061 ');
    }
    const var4 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var2);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_2554: () => number }).method_2554() !== var1) {
        throw new Error('1062 ');
    }
    arg0.field_822[arg0.field_823++] = (var4 as typeof var4 & { method_2558: (arg0: number) => unknown }).method_2558(var3) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rjv._bbq
ClientScriptOpCode.field_769.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = arg0.field_824[--arg0.field_825];
    if (var1 === -1) {
        throw new Error('1063 ');
    }
    const var3 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var1);
    if (var3 === null) {
        arg0.field_823++;
        arg0.field_825++;
        return true;
    }
    if ((var3 as typeof var3 & { method_2554: () => number }).method_2554() !== field_6239) {
        throw new Error('1064 ');
    }
    arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_2558: (arg0: string) => unknown }).method_2558(var2) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rjx._bbq
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_2555: () => number }).method_2555();
};

// 783 obf: bootstrap.bfl._rjy._bbq
ClientScriptOpCode.field_770.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    if (var2 == -1) {
        throw new Error('1065 ');
    }
    const var4 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var2);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_2554: () => number }).method_2554() !== var1) {
        throw new Error('1066 ');
    }
    const var5 = (var4 as typeof var4 & { method_2559: (arg0: number) => unknown }).method_2559(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = (var5 as typeof var5 & { length: number }).length;
    }
    arg0.field_822[arg0.field_823++] = var6;
};

// 783 obf: bootstrap.bfl._rjz._bbq
ClientScriptOpCode.field_771.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = arg0.field_824[--arg0.field_825];
    if (var1 == -1) {
        throw new Error('1067 ');
    }
    const var3 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var1);
    if (var3 === null) {
        arg0.field_823++;
        arg0.field_825++;
        return true;
    }
    if ((var3 as typeof var3 & { method_2554: () => number }).method_2554() !== field_6239) {
        throw new Error('1068 ');
    }
    const var4 = (var3 as typeof var3 & { method_2559: (arg0: string) => unknown }).method_2559(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.field_822[arg0.field_823++] = var5;
};

// 783 obf: bootstrap.bfl._rka._bbq
ClientScriptOpCode.field_772.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 5;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    if (var3 == -1) {
        throw new Error('1069 ');
    }
    const var6 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var3);
    if (var6 === null) {
        arg0.field_823 += 5;
        return true;
    }
    if ((var6 as typeof var6 & { method_2553: () => number }).method_2553() !== var2) {
        throw new Error('1070 ');
    }
    if ((var6 as typeof var6 & { method_2554: () => number }).method_2554() !== var1) {
        throw new Error('1071 ');
    }
    const var7 = (var6 as typeof var6 & { method_2559: (arg0: number) => unknown }).method_2559(var4);
    if (var5 < 0 || var7 === undefined || (var7 as typeof var7 & { length: number }).length <= var5) {
        throw new Error('1072 ' + var5);
    }
    arg0.field_822[arg0.field_823++] = (var7 as typeof var7 & number[])[var5];
};

// 783 obf: bootstrap.bfl._rkc._bbq
ClientScriptOpCode.field_773.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_824[--arg0.field_825];
    if (var2 == -1) {
        throw new Error('1073 ');
    }
    const var5 = field_6238.method_2019(Js5ConfigGroup_.field_1124.field_634, var2);
    if (var5 === null) {
        arg0.field_823 += 3;
        arg0.field_825++;
        return true;
    }
    if ((var5 as typeof var5 & { method_2553: () => number }).method_2553() !== var1) {
        throw new Error('1074 ');
    }
    if ((var5 as typeof var5 & { method_2554: () => number }).method_2554() !== field_6239) {
        throw new Error('1075 ');
    }
    const var6 = (var5 as typeof var5 & { method_2559: (arg0: string) => unknown }).method_2559(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('1076 ' + var3);
    }
    arg0.field_822[arg0.field_823++] = (var6 as typeof var6 & number[])[var3];
};
