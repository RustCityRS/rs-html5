import type { ConfigProvider } from '../client/config/ConfigProvider';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.ql.b
let field_6305: typeof ConfigProvider;
// 822 obf: bootstrap.ql.a
const field_6306 = 's'.charCodeAt(0);

// 822 obf: bootstrap.ql.c
// 822 obf: bootstrap.ql
export class class_130 {
    private constructor() {}

    // 822 obf: bootstrap.ql._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6305 = arg0;
    }
}

// 822 obf: bootstrap.wt._sbv._bcg
ClientScriptOpCode.field_2635.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2507: () => number }).method_2507() !== field_6306) {
        throw new Error('901 ');
    }
    arg0.field_2681[arg0.field_2682++] = (var3 as typeof var3 & { method_2510: (arg0: number) => string }).method_2510(var2);
};

// 822 obf: bootstrap.wt._sbx._bcg
ClientScriptOpCode.field_2636.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var3);
    if (var5 === null) {
        arg0.field_2680 += 4;
        return true;
    }
    if ((var5 as typeof var5 & { method_2505: () => number }).method_2505() !== var1 || (var5 as typeof var5 & { method_2507: () => number }).method_2507() !== var2) {
        throw new Error('902 ' + var3 + '902 ' + var4);
    }
    if (var2 === field_6306) {
        arg0.field_2681[arg0.field_2682++] = (var5 as typeof var5 & { method_2510: (arg0: number) => string }).method_2510(var4);
    } else {
        arg0.field_2679[arg0.field_2680++] = (var5 as typeof var5 & { method_2509: (arg0: number) => number }).method_2509(var4);
    }
};

// 822 obf: bootstrap.wt._sby._bcg
ClientScriptOpCode.field_2637.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    if (var2 === -1) {
        throw new Error('903 ');
    }
    const var4 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var2);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_2507: () => number }).method_2507() !== var1) {
        throw new Error('904 ');
    }
    arg0.field_2679[arg0.field_2680++] = (var4 as typeof var4 & { method_2511: (arg0: number) => unknown }).method_2511(var3) ? 1 : 0;
};

// 822 obf: bootstrap.wt._sbz._bcg
ClientScriptOpCode.field_2638.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = arg0.field_2681[--arg0.field_2682];
    if (var1 === -1) {
        throw new Error('905 ');
    }
    const var3 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var1);
    if (var3 === null) {
        arg0.field_2680++;
        arg0.field_2682++;
        return true;
    }
    if ((var3 as typeof var3 & { method_2507: () => number }).method_2507() !== field_6306) {
        throw new Error('906 ');
    }
    arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_2511: (arg0: string) => unknown }).method_2511(var2) ? 1 : 0;
};

// 822 obf: bootstrap.wt._scb._bcg
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_2508: () => number }).method_2508();
};

// 822 obf: bootstrap.wt._scc._bcg
ClientScriptOpCode.field_2639.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    if (var2 == -1) {
        throw new Error('907 ');
    }
    const var4 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var2);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_2507: () => number }).method_2507() !== var1) {
        throw new Error('908 ');
    }
    const var5 = (var4 as typeof var4 & { method_2512: (arg0: number) => unknown }).method_2512(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = (var5 as typeof var5 & { length: number }).length;
    }
    arg0.field_2679[arg0.field_2680++] = var6;
};

// 822 obf: bootstrap.wt._sce._bcg
ClientScriptOpCode.field_2640.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = arg0.field_2681[--arg0.field_2682];
    if (var1 == -1) {
        throw new Error('909 ');
    }
    const var3 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var1);
    if (var3 === null) {
        arg0.field_2680++;
        arg0.field_2682++;
        return true;
    }
    if ((var3 as typeof var3 & { method_2507: () => number }).method_2507() !== field_6306) {
        throw new Error('910 ');
    }
    const var4 = (var3 as typeof var3 & { method_2512: (arg0: string) => unknown }).method_2512(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.field_2679[arg0.field_2680++] = var5;
};

// 822 obf: bootstrap.wt._scf._bcg
ClientScriptOpCode.field_2641.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 5;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    if (var3 == -1) {
        throw new Error('911 ');
    }
    const var6 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var3);
    if (var6 === null) {
        arg0.field_2680 += 5;
        return true;
    }
    if ((var6 as typeof var6 & { method_2505: () => number }).method_2505() !== var2) {
        throw new Error('912 ');
    }
    if ((var6 as typeof var6 & { method_2507: () => number }).method_2507() !== var1) {
        throw new Error('913 ');
    }
    const var7 = (var6 as typeof var6 & { method_2512: (arg0: number) => unknown }).method_2512(var4);
    if (var5 < 0 || var7 === undefined || (var7 as typeof var7 & { length: number }).length <= var5) {
        throw new Error('914 ' + var5);
    }
    arg0.field_2679[arg0.field_2680++] = (var7 as typeof var7 & number[])[var5];
};

// 822 obf: bootstrap.wt._sch._bcg
ClientScriptOpCode.field_2642.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2681[--arg0.field_2682];
    if (var2 == -1) {
        throw new Error('915 ');
    }
    const var5 = field_6305.method_1505(Js5ConfigGroup_.field_622.field_614, var2);
    if (var5 === null) {
        arg0.field_2680 += 3;
        arg0.field_2682++;
        return true;
    }
    if ((var5 as typeof var5 & { method_2505: () => number }).method_2505() !== var1) {
        throw new Error('916 ');
    }
    if ((var5 as typeof var5 & { method_2507: () => number }).method_2507() !== field_6306) {
        throw new Error('917 ');
    }
    const var6 = (var5 as typeof var5 & { method_2512: (arg0: string) => unknown }).method_2512(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('918 ' + var3);
    }
    arg0.field_2679[arg0.field_2680++] = (var6 as typeof var6 & number[])[var3];
};
