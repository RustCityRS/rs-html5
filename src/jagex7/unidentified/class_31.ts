import type { ConfigProvider } from '../client/config/ConfigProvider';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bfw.b
let field_6438: typeof ConfigProvider;
// 789 obf: bootstrap.bfw.a
const field_6439 = 's'.charCodeAt(0);

// 789 obf: bootstrap.bfw.c
// 789 obf: bootstrap.bfw
export class class_31 {
    private constructor() {}

    // 789 obf: bootstrap.bfw._bi
    static method_27(arg0: typeof ConfigProvider): void {
        field_6438 = arg0;
    }
}

// 789 obf: bootstrap.ww._rrm._bbn
ClientScriptOpCode.field_2105.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3215: () => number }).method_3215() !== field_6439) {
        throw new Error('597 ');
    }
    arg0.field_2155[arg0.field_2156++] = (var3 as typeof var3 & { method_3218: (arg0: number) => string }).method_3218(var2);
};

// 789 obf: bootstrap.ww._rrn._bbn
ClientScriptOpCode.field_2106.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var3);
    if (var5 === null) {
        arg0.field_2154 += 4;
        return true;
    }
    if ((var5 as typeof var5 & { method_3214: () => number }).method_3214() !== var1 || (var5 as typeof var5 & { method_3215: () => number }).method_3215() !== var2) {
        throw new Error('598 ' + var3 + '598 ' + var4);
    }
    if (var2 === field_6439) {
        arg0.field_2155[arg0.field_2156++] = (var5 as typeof var5 & { method_3218: (arg0: number) => string }).method_3218(var4);
    } else {
        arg0.field_2153[arg0.field_2154++] = (var5 as typeof var5 & { method_3217: (arg0: number) => number }).method_3217(var4);
    }
};

// 789 obf: bootstrap.ww._rrp._bbn
ClientScriptOpCode.field_2107.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    if (var2 === -1) {
        throw new Error('599 ');
    }
    const var4 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var2);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3215: () => number }).method_3215() !== var1) {
        throw new Error('600 ');
    }
    arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { method_3219: (arg0: number) => unknown }).method_3219(var3) ? 1 : 0;
};

// 789 obf: bootstrap.ww._rrr._bbn
ClientScriptOpCode.field_2108.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = arg0.field_2155[--arg0.field_2156];
    if (var1 === -1) {
        throw new Error('601 ');
    }
    const var3 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var1);
    if (var3 === null) {
        arg0.field_2154++;
        arg0.field_2156++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3215: () => number }).method_3215() !== field_6439) {
        throw new Error('602 ');
    }
    arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3219: (arg0: string) => unknown }).method_3219(var2) ? 1 : 0;
};

// 789 obf: bootstrap.ww._rrt._bbn
ClientScriptOpCode._enum_getoutputcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3216: () => number }).method_3216();
};

// 789 obf: bootstrap.ww._rrv._bbn
ClientScriptOpCode.field_2109.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    if (var2 == -1) {
        throw new Error('603 ');
    }
    const var4 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var2);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    if ((var4 as typeof var4 & { method_3215: () => number }).method_3215() !== var1) {
        throw new Error('604 ');
    }
    const var5 = (var4 as typeof var4 & { method_3220: (arg0: number) => unknown }).method_3220(var3);
    let var6 = 0;
    if (var5 !== undefined) {
        var6 = (var5 as typeof var5 & { length: number }).length;
    }
    arg0.field_2153[arg0.field_2154++] = var6;
};

// 789 obf: bootstrap.ww._rrw._bbn
ClientScriptOpCode.field_2110.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = arg0.field_2155[--arg0.field_2156];
    if (var1 == -1) {
        throw new Error('605 ');
    }
    const var3 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var1);
    if (var3 === null) {
        arg0.field_2154++;
        arg0.field_2156++;
        return true;
    }
    if ((var3 as typeof var3 & { method_3215: () => number }).method_3215() !== field_6439) {
        throw new Error('606 ');
    }
    const var4 = (var3 as typeof var3 & { method_3220: (arg0: string) => unknown }).method_3220(var2);
    let var5 = 0;
    if (var4 !== undefined) {
        var5 = (var4 as typeof var4 & { length: number }).length;
    }
    arg0.field_2153[arg0.field_2154++] = var5;
};

// 789 obf: bootstrap.ww._rrx._bbn
ClientScriptOpCode.field_2111.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 5;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    if (var3 == -1) {
        throw new Error('607 ');
    }
    const var6 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var3);
    if (var6 === null) {
        arg0.field_2154 += 5;
        return true;
    }
    if ((var6 as typeof var6 & { method_3214: () => number }).method_3214() !== var2) {
        throw new Error('608 ');
    }
    if ((var6 as typeof var6 & { method_3215: () => number }).method_3215() !== var1) {
        throw new Error('609 ');
    }
    const var7 = (var6 as typeof var6 & { method_3220: (arg0: number) => unknown }).method_3220(var4);
    if (var5 < 0 || var7 === undefined || (var7 as typeof var7 & { length: number }).length <= var5) {
        throw new Error('610 ' + var5);
    }
    arg0.field_2153[arg0.field_2154++] = (var7 as typeof var7 & number[])[var5];
};

// 789 obf: bootstrap.ww._rrz._bbn
ClientScriptOpCode.field_2112.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2155[--arg0.field_2156];
    if (var2 == -1) {
        throw new Error('611 ');
    }
    const var5 = field_6438.method_1493(Js5ConfigGroup_.field_488.field_480, var2);
    if (var5 === null) {
        arg0.field_2154 += 3;
        arg0.field_2156++;
        return true;
    }
    if ((var5 as typeof var5 & { method_3214: () => number }).method_3214() !== var1) {
        throw new Error('612 ');
    }
    if ((var5 as typeof var5 & { method_3215: () => number }).method_3215() !== field_6439) {
        throw new Error('613 ');
    }
    const var6 = (var5 as typeof var5 & { method_3220: (arg0: string) => unknown }).method_3220(var4);
    if (var3 < 0 || var6 === undefined || (var6 as typeof var6 & { length: number }).length <= var3) {
        throw new Error('614 ' + var3);
    }
    arg0.field_2153[arg0.field_2154++] = (var6 as typeof var6 & number[])[var3];
};
