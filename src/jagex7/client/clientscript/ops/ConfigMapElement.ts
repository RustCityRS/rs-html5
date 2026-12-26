import type { class_128 } from '../../../unidentified/class_128';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.rc.a
let field_6609: {
    // 783 obf: bootstrap._ie
    field_2052: {
        method_2019: (
            arg0: number,
            arg1: number
        ) =>
            | { method_1151: () => unknown }
            | { method_2888: () => unknown }
            | { method_3293: () => unknown }
            | { method_2573: () => unknown }
            | { method_2268: () => boolean; method_2266: () => string; method_2265: () => number }
            | { getParam: (arg0: unknown, arg1: unknown) => unknown };
    };
};

// 783 obf: bootstrap.rc.b
// 783 obf: bootstrap.rc
export class ConfigMapElement {
    private constructor() {}

    // 783 obf: bootstrap.rc._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: number
            ) =>
                | { method_1151: () => unknown }
                | { method_2888: () => unknown }
                | { method_3293: () => unknown }
                | { method_2573: () => unknown }
                | class_128
                | { getParam: (arg0: unknown, arg1: unknown) => unknown };
        };
    }): void {
        field_6609 = arg0;
    }
}

// 783 obf: bootstrap.bfl._scr._bbq
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6609.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    if ((var2 as typeof var2 & { method_1151: () => unknown }).method_1151() === undefined) {
        arg0.field_824[arg0.field_825++] = '';
    } else {
        arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { method_1151: () => string }).method_1151() as string;
    }
};

// 783 obf: bootstrap.bfl._scs._bbq
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6609.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_2888: () => number }).method_2888() as number;
};

// 783 obf: bootstrap.bfl._scu._bbq
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6609.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_3293: () => number }).method_3293() as number;
};

// 783 obf: bootstrap.bfl._scv._bbq
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6609.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_2573: () => number }).method_2573() as number;
};

// 783 obf: bootstrap.bfl._scw._bbq
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6609.field_2052.method_2019(Js5ConfigGroup_.field_1127.field_634, var2);
    const var4 = field_6609.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var3 === null || var4 === null) {
        arg0.field_823 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2266: () => unknown }).method_2266()
        );
    } else {
        arg0.field_822[arg0.field_823++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2265: () => unknown }).method_2265()
        );
    }
};
