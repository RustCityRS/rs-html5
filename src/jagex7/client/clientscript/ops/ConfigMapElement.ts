import type { class_162 } from '../../../unidentified/class_162';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.uf.a
let field_6425: {
    // 780 obf: bootstrap._ib
    field_1427: {
        method_1446: (
            arg0: number,
            arg1: number
        ) =>
            | { method_773: () => unknown }
            | { method_2149: () => unknown }
            | { method_2153: () => unknown }
            | { method_2015: () => unknown }
            | { method_1989: () => boolean; method_1987: () => string; method_1986: () => number }
            | { getParam: (arg0: unknown, arg1: unknown) => unknown };
    };
};

// 780 obf: bootstrap.uf.b
// 780 obf: bootstrap.uf
export class ConfigMapElement {
    private constructor() {}

    // 780 obf: bootstrap.uf._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: number
            ) =>
                | { method_773: () => unknown }
                | { method_2149: () => unknown }
                | { method_2153: () => unknown }
                | { method_2015: () => unknown }
                | class_162
                | { getParam: (arg0: unknown, arg1: unknown) => unknown };
        };
    }): void {
        field_6425 = arg0;
    }
}

// 780 obf: bootstrap.bfm._sby._bce
ClientScriptOpCode._mec_text.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6425.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    if ((var2 as typeof var2 & { method_773: () => unknown }).method_773() === undefined) {
        arg0.field_2000[arg0.field_2001++] = '';
    } else {
        arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { method_773: () => string }).method_773() as string;
    }
};

// 780 obf: bootstrap.bfm._sbz._bce
ClientScriptOpCode._mec_sprite.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6425.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_2149: () => number }).method_2149() as number;
};

// 780 obf: bootstrap.bfm._sca._bce
ClientScriptOpCode._mec_textsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6425.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_2153: () => number }).method_2153() as number;
};

// 780 obf: bootstrap.bfm._scb._bce
ClientScriptOpCode._mec_category.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6425.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_2015: () => number }).method_2015() as number;
};

// 780 obf: bootstrap.bfm._scd._bce
ClientScriptOpCode._mec_param.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6425.field_1427.method_1446(Js5ConfigGroup_.field_338.field_327, var2);
    const var4 = field_6425.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var3 === null || var4 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var2,
            (var3 as typeof var3 & { method_1987: () => unknown }).method_1987()
        );
    } else {
        arg0.field_1998[arg0.field_1999++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_1986: () => unknown }).method_1986()
        );
    }
};
