import type { ParamType } from '../../../game/runetek5/config/paramtype/ParamType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bcd.a
let field_5856: {
    // 822 obf: bootstrap._ir
    field_1488: {
        method_1505: (
            arg0: number,
            arg1: number
        ) =>
            | { method_790: () => unknown }
            | { method_2458: () => unknown }
            | { method_2459: () => unknown }
            | { method_2460: () => unknown }
            | { method_2461: () => boolean; method_2462: () => string; method_2463: () => number }
            | { getParam: (arg0: unknown, arg1: unknown) => unknown };
    };
};

// 822 obf: bootstrap.bcd.b
// 822 obf: bootstrap.bcd
export class ConfigMapElement {
    private constructor() {}

    // 822 obf: bootstrap.bcd._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1505: (
                arg0: number,
                arg1: number
            ) =>
                | { method_790: () => unknown }
                | { method_2458: () => unknown }
                | { method_2459: () => unknown }
                | { method_2460: () => unknown }
                | ParamType
                | { getParam: (arg0: unknown, arg1: unknown) => unknown };
        };
    }): void {
        field_5856 = arg0;
    }
}

// 822 obf: bootstrap.wt._svo._bcg
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_5856.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    if ((var2 as typeof var2 & { method_790: () => unknown }).method_790() === undefined) {
        arg0.field_2681[arg0.field_2682++] = '';
    } else {
        arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { method_790: () => string }).method_790() as string;
    }
};

// 822 obf: bootstrap.wt._svp._bcg
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_5856.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_2458: () => number }).method_2458() as number;
};

// 822 obf: bootstrap.wt._svq._bcg
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_5856.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_2459: () => number }).method_2459() as number;
};

// 822 obf: bootstrap.wt._svr._bcg
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_5856.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_2460: () => number }).method_2460() as number;
};

// 822 obf: bootstrap.wt._svs._bcg
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_5856.field_1488.method_1505(Js5ConfigGroup_.field_625.field_614, var2);
    const var4 = field_5856.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2462: () => unknown }).method_2462()
        );
    } else {
        arg0.field_2679[arg0.field_2680++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2463: () => unknown }).method_2463()
        );
    }
};
