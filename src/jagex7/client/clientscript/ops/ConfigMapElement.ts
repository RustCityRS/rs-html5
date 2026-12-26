import type { ParamType } from '../../../game/runetek5/config/paramtype/ParamType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bdo.a
let field_6396: {
    // 831 obf: bootstrap._il
    field_1946: {
        method_1483: (
            arg0: number,
            arg1: number
        ) =>
            | { method_1409: () => unknown }
            | { method_2394: () => unknown }
            | { method_2398: () => unknown }
            | { method_2405: () => unknown }
            | { method_2705: () => boolean; method_2706: () => string; method_2707: () => number }
            | { getParam: (arg0: unknown, arg1: unknown) => unknown };
    };
};

// 831 obf: bootstrap.bdo.b
// 831 obf: bootstrap.bdo
export class ConfigMapElement {
    private constructor() {}

    // 831 obf: bootstrap.bdo._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._il
        field_1946: {
            method_1483: (
                arg0: number,
                arg1: number
            ) =>
                | { method_1409: () => unknown }
                | { method_2394: () => unknown }
                | { method_2398: () => unknown }
                | { method_2405: () => unknown }
                | ParamType
                | { getParam: (arg0: unknown, arg1: unknown) => unknown };
        };
    }): void {
        field_6396 = arg0;
    }
}

// 831 obf: bootstrap.re._tfa._bcq
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6396.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    if ((var2 as typeof var2 & { method_1409: () => unknown }).method_1409() === undefined) {
        arg0.field_641[arg0.field_642++] = '';
    } else {
        arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { method_1409: () => string }).method_1409() as string;
    }
};

// 831 obf: bootstrap.re._tfc._bcq
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6396.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2394: () => number }).method_2394() as number;
};

// 831 obf: bootstrap.re._tfd._bcq
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6396.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2398: () => number }).method_2398() as number;
};

// 831 obf: bootstrap.re._tfe._bcq
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6396.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2405: () => number }).method_2405() as number;
};

// 831 obf: bootstrap.re._tff._bcq
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6396.field_1946.method_1483(Js5ConfigGroup_.field_1278.field_1267, var2);
    const var4 = field_6396.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var3 === null || var4 === null) {
        arg0.field_640 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_2706: () => unknown }).method_2706()
        );
    } else {
        arg0.field_639[arg0.field_640++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2707: () => unknown }).method_2707()
        );
    }
};
