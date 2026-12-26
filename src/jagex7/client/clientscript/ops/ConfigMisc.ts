import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.blv.b
let field_6363: typeof ConfigProvider;

// 854 obf: bootstrap.blv.a
// 854 obf: bootstrap.blv
export class ConfigMisc {
    private constructor() {}

    // 854 obf: bootstrap.blv._bg
    static method_1(arg0: typeof ConfigProvider): void {
        field_6363 = arg0;
    }
}

// 854 obf: bootstrap.zv._svm._bcb
ClientScriptOpCode._struct_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6363.method_1522(Js5ConfigGroup_.field_598.field_587, var2);
    const var4 = field_6363.method_1522(Js5ConfigGroup_.field_603.field_587, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var4 as typeof var4 & { method_2068: (arg0: number, arg1: unknown) => string }).method_2068(
            var2,
            (var3 as typeof var3 & { method_3177: () => unknown }).method_3177()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2237: () => unknown }).method_2237()
        );
    }
};

// 854 obf: bootstrap.zv._svo._bcb
ClientScriptOpCode._seq_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6363.method_1522(Js5ConfigGroup_.field_598.field_587, var2);
    const var4 = field_6363.method_1522(Js5ConfigGroup_.field_599.field_587, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var4 as typeof var4 & { method_2068: (arg0: number, arg1: unknown) => string }).method_2068(
            var2,
            (var3 as typeof var3 & { method_3177: () => unknown }).method_3177()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2237: () => unknown }).method_2237()
        );
    }
};

// 854 obf: bootstrap.zv._svp._bcb
ClientScriptOpCode._seqlength.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6363.method_1522(Js5ConfigGroup_.field_599.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_3254: () => number }).method_3254();
};

// 854 obf: bootstrap.zv._svi._bcb
ClientScriptOpCode._nc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6363.method_1522(Js5ConfigGroup_.field_598.field_587, var2);
    const var4 = field_6363.method_1522(Js5ConfigGroup_.field_596.field_587, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var4 as typeof var4 & { method_2068: (arg0: number, arg1: unknown) => string }).method_2068(
            var2,
            (var3 as typeof var3 & { method_3177: () => unknown }).method_3177()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2237: () => unknown }).method_2237()
        );
    }
};

// 854 obf: bootstrap.zv._svk._bcb
ClientScriptOpCode._lc_param.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6363.method_1522(Js5ConfigGroup_.field_598.field_587, var2);
    const var4 = field_6363.method_1522(Js5ConfigGroup_.field_592.field_587, var1);
    if (var3 === null || var4 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    if ((var3 as typeof var3 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var4 as typeof var4 & { method_2068: (arg0: number, arg1: unknown) => string }).method_2068(
            var2,
            (var3 as typeof var3 & { method_3177: () => unknown }).method_3177()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = (var4 as typeof var4 & { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var2,
            (var3 as typeof var3 & { method_2237: () => unknown }).method_2237()
        );
    }
};

// 854 obf: bootstrap.zv._svr._bcb
ClientScriptOpCode._bas_getanim_ready.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6363.method_1522(Js5ConfigGroup_.field_609.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { method_2239: () => unknown }).method_2239();
    const var4 = (var2 as typeof var2 & { method_2240: () => unknown }).method_2240();
    if (var3 !== null && (var3 as typeof var3 & { length: number }).length > 0) {
        let var5 = 0;
        let var6 = (var4 as unknown[])[0];
        for (let var7 = 0; var7 < (var3 as typeof var3 & { length: number }).length; var7++) {
            if (((var4 as unknown[])[var7] as number) > (var6 as number)) {
                var5 = var7;
                var6 = (var4 as unknown[])[var7];
            }
        }
        arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & number[])[var5];
    } else {
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_2238: () => number }).method_2238();
    }
};
