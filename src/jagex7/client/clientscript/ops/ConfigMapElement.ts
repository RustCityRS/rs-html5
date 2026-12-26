import type { ParamType } from '../../../game/runetek5/config/paramtype/ParamType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bkc.a
let field_6455: {
    // 854 obf: bootstrap._iv
    field_1662: {
        method_1522: (
            arg0: number,
            arg1: number
        ) =>
            | { method_1339: () => unknown }
            | { method_2441: () => unknown }
            | { method_2445: () => unknown }
            | { method_2236: () => unknown }
            | { method_3179: () => boolean; method_3177: () => string; method_2237: () => number }
            | { getParam: (arg0: unknown, arg1: unknown) => unknown };
    };
};

// 854 obf: bootstrap.bkc.b
// 854 obf: bootstrap.bkc
export class ConfigMapElement {
    private constructor() {}

    // 854 obf: bootstrap.bkc._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: number
            ) =>
                | { method_1339: () => unknown }
                | { method_2441: () => unknown }
                | { method_2445: () => unknown }
                | { method_2236: () => unknown }
                | ParamType
                | { getParam: (arg0: unknown, arg1: unknown) => unknown };
        };
    }): void {
        field_6455 = arg0;
    }
}

// 854 obf: bootstrap.zv._tgh._bcb
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6455.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    if ((var2 as typeof var2 & { method_1339: () => unknown }).method_1339() === undefined) {
        arg0.field_2645[arg0.field_2646++] = '';
    } else {
        arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { method_1339: () => string }).method_1339() as string;
    }
};

// 854 obf: bootstrap.zv._tgi._bcb
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6455.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_2441: () => number }).method_2441() as number;
};

// 854 obf: bootstrap.zv._tgk._bcb
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6455.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_2445: () => number }).method_2445() as number;
};

// 854 obf: bootstrap.zv._tgm._bcb
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6455.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_2236: () => number }).method_2236() as number;
};

// 854 obf: bootstrap.zv._tgo._bcb
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6455.field_1662.method_1522(Js5ConfigGroup_.field_598.field_587, var2);
    const var4 = field_6455.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_3177: () => unknown }).method_3177()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2237: () => unknown }).method_2237()
        );
    }
};
