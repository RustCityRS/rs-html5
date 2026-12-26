import type { ParamType } from '../../../game/runetek5/config/paramtype/ParamType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.bww.a
let field_6536: {
    // 855 obf: bootstrap._il
    field_1634: {
        method_1317: (
            arg0: number,
            arg1: number
        ) =>
            | { method_1144: () => unknown }
            | { method_2224: () => unknown }
            | { method_3704: () => unknown }
            | { method_1379: () => unknown }
            | { method_3485: () => boolean; method_3486: () => string; method_1386: () => number }
            | { getParam: (arg0: unknown, arg1: unknown) => unknown };
    };
};

// 855 obf: bootstrap.bww.b
// 855 obf: bootstrap.bww
export class ConfigMapElement {
    private constructor() {}

    // 855 obf: bootstrap.bww._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: number
            ) =>
                | { method_1144: () => unknown }
                | { method_2224: () => unknown }
                | { method_3704: () => unknown }
                | { method_1379: () => unknown }
                | ParamType
                | { getParam: (arg0: unknown, arg1: unknown) => unknown };
        };
    }): void {
        field_6536 = arg0;
    }
}

// 855 obf: bootstrap.cbk._tfq._bbz
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6536.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    if ((var2 as typeof var2 & { method_1144: () => unknown }).method_1144() === undefined) {
        arg0.field_2760[arg0.field_2761++] = '';
    } else {
        arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { method_1144: () => string }).method_1144() as string;
    }
};

// 855 obf: bootstrap.cbk._tfs._bbz
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6536.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_2224: () => number }).method_2224() as number;
};

// 855 obf: bootstrap.cbk._tfu._bbz
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6536.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3704: () => number }).method_3704() as number;
};

// 855 obf: bootstrap.cbk._tfw._bbz
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6536.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_1379: () => number }).method_1379() as number;
};

// 855 obf: bootstrap.cbk._tfy._bbz
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6536.field_1634.method_1317(Js5ConfigGroup_.field_341.field_330, var2);
    const var4 = field_6536.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_3486: () => unknown }).method_3486()
        );
    } else {
        arg0.field_2758[arg0.field_2759++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_1386: () => unknown }).method_1386()
        );
    }
};
