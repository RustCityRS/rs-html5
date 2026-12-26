import type { ParamType } from '../../../game/runetek5/config/paramtype/ParamType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bwd.a
let field_4592: {
    // 858 obf: bootstrap._ib
    configProvider: {
        getConfigType: (
            arg0: number,
            arg1: number
        ) =>
            | { method_909: () => unknown }
            | { getGraphic$0: () => number }
            | { method_2504: () => number }
            | { getCategory: () => number }
            | { isString: () => boolean; getDefaultStr: () => string; method_1436: () => number }
            | { getParam: (arg0: number, arg1: unknown) => unknown };
    };
};

// 858 obf: bootstrap.bwd.b
// 858 obf: bootstrap.bwd
export class ConfigMapElement {
    private constructor() {}

    // 858 obf: bootstrap.bwd._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: number
            ) =>
                | { method_909: () => unknown }
                | { getGraphic$0: () => number }
                | { method_2504: () => number }
                | { getCategory: () => number }
                | ParamType
                | { getParam: (arg0: number, arg1: unknown) => unknown };
        };
    }): void {
        field_4592 = arg0;
    }
}

// 858 obf: bootstrap.bli._tey._bcc
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4592.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if ((var2 as typeof var2 & { method_909: () => unknown }).method_909() === undefined) {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { method_909: () => string }).method_909() as string;
    }
};

// 858 obf: bootstrap.bli._tez._bcc
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4592.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getGraphic$0: () => number }).getGraphic$0();
};

// 858 obf: bootstrap.bli._tfb._bcc
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4592.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { method_2504: () => number }).method_2504();
};

// 858 obf: bootstrap.bli._tfd._bcc
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4592.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getCategory: () => number }).getCategory();
};

// 858 obf: bootstrap.bli._tff._bcc
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4592.configProvider.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var2);
    const var4 = field_4592.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var3 === null || var4 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    if ((var3 as typeof var3 & { isString: () => unknown }).isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (
            var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }
        ).getParam(var2, (var3 as typeof var3 & { getDefaultStr: () => unknown }).getDefaultStr()) as string;
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_1436: () => unknown }).method_1436()
        ) as number;
    }
};
