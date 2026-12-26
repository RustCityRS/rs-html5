import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bs.a
let field_6720: typeof ConfigProvider;

// 822 obf: bootstrap.bs.b
// 822 obf: bootstrap.bs
export class ConfigMisc {
    private constructor() {}

    // 822 obf: bootstrap.bs._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6720 = arg0;
    }
}

// 822 obf: bootstrap.wt._slb._bcg
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6720.method_1505(Js5ConfigGroup_.field_625.field_614, var2);
    const var4 = field_6720.method_1505(Js5ConfigGroup_.field_630.field_614, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var4 as typeof var4 & { method_2453: (arg0: number, arg1: unknown) => string }).method_2453(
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

// 822 obf: bootstrap.wt._sld._bcg
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6720.method_1505(Js5ConfigGroup_.field_625.field_614, var2);
    const var4 = field_6720.method_1505(Js5ConfigGroup_.field_626.field_614, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var4 as typeof var4 & { method_2453: (arg0: number, arg1: unknown) => string }).method_2453(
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

// 822 obf: bootstrap.wt._sle._bcg
ClientScriptOpCode._seqlength.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6720.method_1505(Js5ConfigGroup_.field_626.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_3718: () => number }).method_3718();
};

// 822 obf: bootstrap.wt._skx._bcg
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6720.method_1505(Js5ConfigGroup_.field_625.field_614, var2);
    const var4 = field_6720.method_1505(Js5ConfigGroup_.field_623.field_614, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var4 as typeof var4 & { method_2453: (arg0: number, arg1: unknown) => string }).method_2453(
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

// 822 obf: bootstrap.wt._skz._bcg
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6720.method_1505(Js5ConfigGroup_.field_625.field_614, var2);
    const var4 = field_6720.method_1505(Js5ConfigGroup_.field_619.field_614, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var4 as typeof var4 & { method_2453: (arg0: number, arg1: unknown) => string }).method_2453(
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

// 822 obf: bootstrap.wt._slg._bcg
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6720.method_1505(Js5ConfigGroup_.field_636.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { method_3946: () => unknown }).method_3946();
    const var4 = (var2 as typeof var2 & { method_3947: () => unknown }).method_3947();
    if (var3 !== null && (var3 as typeof var3 & { length: number }).length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < (var3 as typeof var3 & { length: number }).length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & number[])[var5];
    } else {
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_3948: () => number }).method_3948();
    }
};
