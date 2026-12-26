import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bpp.b
let field_6012: typeof ConfigProvider;

// 831 obf: bootstrap.bpp.a
// 831 obf: bootstrap.bpp
export class ConfigMisc {
    private constructor() {}

    // 831 obf: bootstrap.bpp._bg
    static method_21(arg0: typeof ConfigProvider): void {
        field_6012 = arg0;
    }
}

// 831 obf: bootstrap.re._sui._bcq
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6012.method_1483(Js5ConfigGroup_.field_1278.field_1267, var2);
    const var4 = field_6012.method_1483(Js5ConfigGroup_.field_1283.field_1267, var1);
    if (var3 === null || var4 === null) {
        arg0.field_640 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var4 as typeof var4 & { method_2159: (arg0: number, arg1: unknown) => string }).method_2159(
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

// 831 obf: bootstrap.re._suk._bcq
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6012.method_1483(Js5ConfigGroup_.field_1278.field_1267, var2);
    const var4 = field_6012.method_1483(Js5ConfigGroup_.field_1279.field_1267, var1);
    if (var3 === null || var4 === null) {
        arg0.field_640 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var4 as typeof var4 & { method_2159: (arg0: number, arg1: unknown) => string }).method_2159(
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

// 831 obf: bootstrap.re._suo._bcq
ClientScriptOpCode._seqlength.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6012.method_1483(Js5ConfigGroup_.field_1279.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2666: () => number }).method_2666();
};

// 831 obf: bootstrap.re._sue._bcq
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6012.method_1483(Js5ConfigGroup_.field_1278.field_1267, var2);
    const var4 = field_6012.method_1483(Js5ConfigGroup_.field_1276.field_1267, var1);
    if (var3 === null || var4 === null) {
        arg0.field_640 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var4 as typeof var4 & { method_2159: (arg0: number, arg1: unknown) => string }).method_2159(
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

// 831 obf: bootstrap.re._sug._bcq
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_6012.method_1483(Js5ConfigGroup_.field_1278.field_1267, var2);
    const var4 = field_6012.method_1483(Js5ConfigGroup_.field_1272.field_1267, var1);
    if (var3 === null || var4 === null) {
        arg0.field_640 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var4 as typeof var4 & { method_2159: (arg0: number, arg1: unknown) => string }).method_2159(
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

// 831 obf: bootstrap.re._sup._bcq
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6012.method_1483(Js5ConfigGroup_.field_1289.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { method_2708: () => unknown }).method_2708();
    const var4 = (var2 as typeof var2 & { method_2709: () => unknown }).method_2709();
    if (var3 !== null && (var3 as typeof var3 & { length: number }).length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < (var3 as typeof var3 & { length: number }).length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & number[])[var5];
    } else {
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2710: () => number }).method_2710();
    }
};
