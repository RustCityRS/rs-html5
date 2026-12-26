import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.ql.b
let field_6170: typeof ConfigProvider;

// 855 obf: bootstrap.ql.a
// 855 obf: bootstrap.ql
export class ConfigMisc {
    private constructor() {}

    // 855 obf: bootstrap.ql._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6170 = arg0;
    }
}

// 855 obf: bootstrap.cbk._sve._bbz
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6170.method_1317(Js5ConfigGroup_.field_341.field_330, var2);
    const var4 = field_6170.method_1317(Js5ConfigGroup_.field_346.field_330, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var4 as typeof var4 & { method_2003: (arg0: number, arg1: unknown) => string }).method_2003(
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

// 855 obf: bootstrap.cbk._svf._bbz
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6170.method_1317(Js5ConfigGroup_.field_341.field_330, var2);
    const var4 = field_6170.method_1317(Js5ConfigGroup_.field_342.field_330, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var4 as typeof var4 & { method_2003: (arg0: number, arg1: unknown) => string }).method_2003(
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

// 855 obf: bootstrap.cbk._svh._bbz
ClientScriptOpCode._seqlength.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6170.method_1317(Js5ConfigGroup_.field_342.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3487: () => number }).method_3487();
};

// 855 obf: bootstrap.cbk._svb._bbz
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6170.method_1317(Js5ConfigGroup_.field_341.field_330, var2);
    const var4 = field_6170.method_1317(Js5ConfigGroup_.field_339.field_330, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var4 as typeof var4 & { method_2003: (arg0: number, arg1: unknown) => string }).method_2003(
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

// 855 obf: bootstrap.cbk._svd._bbz
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6170.method_1317(Js5ConfigGroup_.field_341.field_330, var2);
    const var4 = field_6170.method_1317(Js5ConfigGroup_.field_335.field_330, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var4 as typeof var4 & { method_2003: (arg0: number, arg1: unknown) => string }).method_2003(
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

// 855 obf: bootstrap.cbk._svj._bbz
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6170.method_1317(Js5ConfigGroup_.field_352.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { method_3488: () => unknown }).method_3488();
    const var4 = (var2 as typeof var2 & { method_3489: () => unknown }).method_3489();
    if (var3 !== null && (var3 as typeof var3 & { length: number }).length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < (var3 as typeof var3 & { length: number }).length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & number[])[var5];
    } else {
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_3490: () => number }).method_3490();
    }
};
