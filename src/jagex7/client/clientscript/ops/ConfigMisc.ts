import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bst.a
let field_6525: typeof ConfigProvider;

// 789 obf: bootstrap.bst.b
// 789 obf: bootstrap.bst
export class ConfigMisc {
    private constructor() {}

    // 789 obf: bootstrap.bst._bi
    static method_27(arg0: typeof ConfigProvider): void {
        field_6525 = arg0;
    }
}

// 789 obf: bootstrap.ww._sbb._bbn
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6525.method_1493(Js5ConfigGroup_.field_491.field_480, var2);
    const var4 = field_6525.method_1493(Js5ConfigGroup_.field_496.field_480, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var4 as typeof var4 & { method_2390: (arg0: number, arg1: unknown) => string }).method_2390(
            var2,
            (var3 as typeof var3 & { method_2392: () => unknown }).method_2392()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2393: () => unknown }).method_2393()
        );
    }
};

// 789 obf: bootstrap.ww._sbd._bbn
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6525.method_1493(Js5ConfigGroup_.field_491.field_480, var2);
    const var4 = field_6525.method_1493(Js5ConfigGroup_.field_492.field_480, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var4 as typeof var4 & { method_2390: (arg0: number, arg1: unknown) => string }).method_2390(
            var2,
            (var3 as typeof var3 & { method_2392: () => unknown }).method_2392()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2393: () => unknown }).method_2393()
        );
    }
};

// 789 obf: bootstrap.ww._sbf._bbn
ClientScriptOpCode._seqlength.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6525.method_1493(Js5ConfigGroup_.field_492.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3722: () => number }).method_3722();
};

// 789 obf: bootstrap.ww._saz._bbn
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6525.method_1493(Js5ConfigGroup_.field_491.field_480, var2);
    const var4 = field_6525.method_1493(Js5ConfigGroup_.field_489.field_480, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var4 as typeof var4 & { method_2390: (arg0: number, arg1: unknown) => string }).method_2390(
            var2,
            (var3 as typeof var3 & { method_2392: () => unknown }).method_2392()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2393: () => unknown }).method_2393()
        );
    }
};

// 789 obf: bootstrap.ww._sba._bbn
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6525.method_1493(Js5ConfigGroup_.field_491.field_480, var2);
    const var4 = field_6525.method_1493(Js5ConfigGroup_.field_485.field_480, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var4 as typeof var4 & { method_2390: (arg0: number, arg1: unknown) => string }).method_2390(
            var2,
            (var3 as typeof var3 & { method_2392: () => unknown }).method_2392()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2393: () => unknown }).method_2393()
        );
    }
};

// 789 obf: bootstrap.ww._sbh._bbn
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6525.method_1493(Js5ConfigGroup_.field_502.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { method_3668: () => unknown }).method_3668();
    const var4 = (var2 as typeof var2 & { method_3669: () => unknown }).method_3669();
    if (var3 !== null && (var3 as typeof var3 & { length: number }).length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < (var3 as typeof var3 & { length: number }).length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & number[])[var5];
    } else {
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3667: () => number }).method_3667();
    }
};
