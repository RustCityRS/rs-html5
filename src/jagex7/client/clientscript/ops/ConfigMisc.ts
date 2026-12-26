import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.nv.a
let field_6455: typeof ConfigProvider;

// 783 obf: bootstrap.nv.b
// 783 obf: bootstrap.nv
export class ConfigMisc {
    private constructor() {}

    // 783 obf: bootstrap.nv._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6455 = arg0;
    }
}

// 783 obf: bootstrap.bfl._rse._bbq
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6455.method_2019(Js5ConfigGroup_.field_1127.field_634, var2);
    const var4 = field_6455.method_2019(Js5ConfigGroup_.field_1132.field_634, var1);
    if (var3 === null || var4 === null) {
        arg0.field_823 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var4 as typeof var4 & { method_1764: (arg0: number, arg1: unknown) => string }).method_1764(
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

// 783 obf: bootstrap.bfl._rsf._bbq
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6455.method_2019(Js5ConfigGroup_.field_1127.field_634, var2);
    const var4 = field_6455.method_2019(Js5ConfigGroup_.field_1128.field_634, var1);
    if (var3 === null || var4 === null) {
        arg0.field_823 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var4 as typeof var4 & { method_1764: (arg0: number, arg1: unknown) => string }).method_1764(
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

// 783 obf: bootstrap.bfl._rsc._bbq
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6455.method_2019(Js5ConfigGroup_.field_1127.field_634, var2);
    const var4 = field_6455.method_2019(Js5ConfigGroup_.field_1125.field_634, var1);
    if (var3 === null || var4 === null) {
        arg0.field_823 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var4 as typeof var4 & { method_1764: (arg0: number, arg1: unknown) => string }).method_1764(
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

// 783 obf: bootstrap.bfl._rsd._bbq
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6455.method_2019(Js5ConfigGroup_.field_1127.field_634, var2);
    const var4 = field_6455.method_2019(Js5ConfigGroup_.field_1121.field_634, var1);
    if (var3 === null || var4 === null) {
        arg0.field_823 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var4 as typeof var4 & { method_1764: (arg0: number, arg1: unknown) => string }).method_1764(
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

// 783 obf: bootstrap.bfl._rsg._bbq
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6455.method_2019(Js5ConfigGroup_.field_1138.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { method_3742: () => unknown }).method_3742();
    const var4 = (var2 as typeof var2 & { method_3743: () => unknown }).method_3743();
    if (var3 !== null && (var3 as typeof var3 & { length: number }).length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < (var3 as typeof var3 & { length: number }).length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & number[])[var5];
    } else {
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_3741: () => number }).method_3741();
    }
};
