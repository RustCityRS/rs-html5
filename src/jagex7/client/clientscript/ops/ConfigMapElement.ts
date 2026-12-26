import type { class_172 } from '../../../unidentified/class_172';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bxz.a
let field_5871: {
    // 789 obf: bootstrap._ih
    field_1523: {
        method_1493: (
            arg0: number,
            arg1: number
        ) =>
            | { method_931: () => unknown }
            | { method_1871: () => unknown }
            | { method_1875: () => unknown }
            | { method_1882: () => unknown }
            | { method_2391: () => boolean; method_2392: () => string; method_2393: () => number }
            | { getParam: (arg0: unknown, arg1: unknown) => unknown };
    };
};

// 789 obf: bootstrap.bxz.b
// 789 obf: bootstrap.bxz
export class ConfigMapElement {
    private constructor() {}

    // 789 obf: bootstrap.bxz._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: number
            ) =>
                | { method_931: () => unknown }
                | { method_1871: () => unknown }
                | { method_1875: () => unknown }
                | { method_1882: () => unknown }
                | class_172
                | { getParam: (arg0: unknown, arg1: unknown) => unknown };
        };
    }): void {
        field_5871 = arg0;
    }
}

// 789 obf: bootstrap.ww._sly._bbn
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5871.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    if ((var2 as typeof var2 & { method_931: () => unknown }).method_931() === undefined) {
        arg0.field_2155[arg0.field_2156++] = '';
    } else {
        arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { method_931: () => string }).method_931() as string;
    }
};

// 789 obf: bootstrap.ww._slz._bbn
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5871.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_1871: () => number }).method_1871() as number;
};

// 789 obf: bootstrap.ww._smb._bbn
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5871.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_1875: () => number }).method_1875() as number;
};

// 789 obf: bootstrap.ww._smd._bbn
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5871.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_1882: () => number }).method_1882() as number;
};

// 789 obf: bootstrap.ww._sme._bbn
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_5871.field_1523.method_1493(Js5ConfigGroup_.field_491.field_480, var2);
    const var4 = field_5871.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2392: () => unknown }).method_2392()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2393: () => unknown }).method_2393()
        );
    }
};
