import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.baf.a
let field_6437: typeof ConfigProvider;

// 780 obf: bootstrap.baf.b
// 780 obf: bootstrap.baf
export class ConfigMisc {
    private constructor() {}

    // 780 obf: bootstrap.baf._bi
    static method_7(arg0: typeof ConfigProvider): void {
        field_6437 = arg0;
    }
}

// 780 obf: bootstrap.bfm._rrr._bce
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6437.method_1446(Js5ConfigGroup_.field_338.field_327, var2);
    const var4 = field_6437.method_1446(Js5ConfigGroup_.field_343.field_327, var1);
    if (var3 === null || var4 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var4 as typeof var4 & { method_1805: (arg0: number, arg1: unknown) => string }).method_1805(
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

// 780 obf: bootstrap.bfm._rrs._bce
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6437.method_1446(Js5ConfigGroup_.field_338.field_327, var2);
    const var4 = field_6437.method_1446(Js5ConfigGroup_.field_339.field_327, var1);
    if (var3 === null || var4 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var4 as typeof var4 & { method_1805: (arg0: number, arg1: unknown) => string }).method_1805(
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

// 780 obf: bootstrap.bfm._rrn._bce
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6437.method_1446(Js5ConfigGroup_.field_338.field_327, var2);
    const var4 = field_6437.method_1446(Js5ConfigGroup_.field_336.field_327, var1);
    if (var3 === null || var4 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var4 as typeof var4 & { method_1805: (arg0: number, arg1: unknown) => string }).method_1805(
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

// 780 obf: bootstrap.bfm._rrp._bce
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6437.method_1446(Js5ConfigGroup_.field_338.field_327, var2);
    const var4 = field_6437.method_1446(Js5ConfigGroup_.field_332.field_327, var1);
    if (var3 === null || var4 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var4 as typeof var4 & { method_1805: (arg0: number, arg1: unknown) => string }).method_1805(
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

// 780 obf: bootstrap.bfm._rrt._bce
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6437.method_1446(Js5ConfigGroup_.field_349.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { method_2197: () => unknown }).method_2197();
    const var4 = (var2 as typeof var2 & { method_2198: () => unknown }).method_2198();
    if (var3 !== null && (var3 as typeof var3 & { length: number }).length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < (var3 as typeof var3 & { length: number }).length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & number[])[var5];
    } else {
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_2196: () => number }).method_2196();
    }
};
