import type { ConfigProvider } from '../client/config/ConfigProvider';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bvk.b
let field_6431: typeof ConfigProvider;
// 780 obf: bootstrap.bvk.a
const field_6432 = 's'.charCodeAt(0);

// 780 obf: bootstrap.bvk.c
// 780 obf: bootstrap.bvk
export class class_93 {
    private constructor() {}

    // 780 obf: bootstrap.bvk._bi
    static method_7(arg0: typeof ConfigProvider): void {
        field_6431 = arg0;
    }
}

// 780 obf: bootstrap.bfm._riu._bce
ClientScriptOpCode.field_1944.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2088: () => number }).method_2088() !== field_6432) {
        throw new Error('783 ');
    }
    arg0.field_2000[arg0.field_2001++] = (var3 as typeof var3 & { method_2091: (arg0: number) => string }).method_2091(var2);
};

// 780 obf: bootstrap.bfm._riw._bce
ClientScriptOpCode.field_1945.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var3);
    if (var5 === null) {
        arg0.field_1999 += 4;
        return true;
    }
    if ((var5 as typeof var5 & { method_2087: () => number }).method_2087() !== var1 || (var5 as typeof var5 & { method_2088: () => number }).method_2088() !== var2) {
        throw new Error('784 ' + var3 + '784 ' + var4);
    }
    if (var2 === field_6432) {
        arg0.field_2000[arg0.field_2001++] = (var5 as typeof var5 & { method_2091: (arg0: number) => string }).method_2091(var4);
    } else {
        arg0.field_1998[arg0.field_1999++] = (var5 as typeof var5 & { method_2090: (arg0: number) => number }).method_2090(var4);
    }
};

// 780 obf: bootstrap.bfm._riy._bce
ClientScriptOpCode.field_1946.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    if (var2 === -1) {
        throw new Error('785 ');
    }
    const var4 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var2);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_2088: () => number }).method_2088() !== var1) {
        throw new Error('786 ');
    }
    arg0.field_1998[arg0.field_1999++] = (var4 as typeof var4 & { method_2092: (arg0: number) => unknown }).method_2092(var3) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rja._bce
ClientScriptOpCode.field_1947.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = arg0.field_2000[--arg0.field_2001];
    if (var1 === -1) {
        throw new Error('787 ');
    }
    const var3 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var1);
    if (var3 === null) {
        arg0.field_1999++;
        arg0.field_2001++;
        return true;
    }
    if ((var3 as typeof var3 & { method_2088: () => number }).method_2088() !== field_6432) {
        throw new Error('788 ');
    }
    arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_2092: (arg0: string) => unknown }).method_2092(var2) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rjc._bce
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_2089: () => number }).method_2089();
};

// 780 obf: bootstrap.bfm._rje._bce
ClientScriptOpCode.field_1948.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    if (var2 == -1) {
        throw new Error('789 ');
    }
    const var4 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var2);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_2088: () => number }).method_2088() !== var1) {
        throw new Error('790 ');
    }
    const var5 = (var4 as typeof var4 & { method_2093: (arg0: number) => unknown }).method_2093(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = (var5 as typeof var5 & { length: number }).length;
    }
    arg0.field_1998[arg0.field_1999++] = var6;
};

// 780 obf: bootstrap.bfm._rjf._bce
ClientScriptOpCode.field_1949.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = arg0.field_2000[--arg0.field_2001];
    if (var1 == -1) {
        throw new Error('791 ');
    }
    const var3 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var1);
    if (var3 === null) {
        arg0.field_1999++;
        arg0.field_2001++;
        return true;
    }
    if ((var3 as typeof var3 & { method_2088: () => number }).method_2088() !== field_6432) {
        throw new Error('792 ');
    }
    const var4 = (var3 as typeof var3 & { method_2093: (arg0: string) => unknown }).method_2093(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.field_1998[arg0.field_1999++] = var5;
};

// 780 obf: bootstrap.bfm._rjh._bce
ClientScriptOpCode.field_1950.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 5;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = arg0.field_1998[arg0.field_1999 + 4];
    if (var3 == -1) {
        throw new Error('793 ');
    }
    const var6 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var3);
    if (var6 === null) {
        arg0.field_1999 += 5;
        return true;
    }
    if ((var6 as typeof var6 & { method_2087: () => number }).method_2087() !== var2) {
        throw new Error('794 ');
    }
    if ((var6 as typeof var6 & { method_2088: () => number }).method_2088() !== var1) {
        throw new Error('795 ');
    }
    const var7 = (var6 as typeof var6 & { method_2093: (arg0: number) => unknown }).method_2093(var4);
    if (var5 < 0 || var7 === undefined || (var7 as typeof var7 & { length: number }).length <= var5) {
        throw new Error('796 ' + var5);
    }
    arg0.field_1998[arg0.field_1999++] = (var7 as typeof var7 & number[])[var5];
};

// 780 obf: bootstrap.bfm._rji._bce
ClientScriptOpCode.field_1951.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_2000[--arg0.field_2001];
    if (var2 == -1) {
        throw new Error('797 ');
    }
    const var5 = field_6431.method_1446(Js5ConfigGroup_.field_335.field_327, var2);
    if (var5 === null) {
        arg0.field_1999 += 3;
        arg0.field_2001++;
        return true;
    }
    if ((var5 as typeof var5 & { method_2087: () => number }).method_2087() !== var1) {
        throw new Error('798 ');
    }
    if ((var5 as typeof var5 & { method_2088: () => number }).method_2088() !== field_6432) {
        throw new Error('799 ');
    }
    const var6 = (var5 as typeof var5 & { method_2093: (arg0: string) => unknown }).method_2093(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('800 ' + var3);
    }
    arg0.field_1998[arg0.field_1999++] = (var6 as typeof var6 & number[])[var3];
};
