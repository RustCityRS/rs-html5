import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { class_108 } from '../../../unidentified/class_108';
import type { class_44 } from '../../../unidentified/class_44';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.bdl.b
let field_6466: {
    // 789 obf: bootstrap._pw
    method_1868: () => PlayerVarDomain | null;
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
    // 789 obf: bootstrap._cmm
    field_3250: {
        method_2089: () => void;
        method_2090: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_2091: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_2092: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
    };
    // 789 obf: bootstrap._bxb
    field_1482: {
        method_2084: () => { method_2753: () => void };
        method_2824: () => void;
        method_2825: () => void;
        method_2823: () => { method_1646: (arg0: number, arg1: unknown) => void };
        method_2819: () => class_44;
        method_2822: () => { method_2756: () => PlayerStat[] };
    };
};
// 789 obf: bootstrap.bdl.a
let field_6467:
    | {
          // 789 obf: bootstrap._bkh
          method_444: () => void;

          // 789 obf: bootstrap._lfk
          method_2648: (arg0: unknown, arg1: number) => void;

          // 789 obf: bootstrap._lfp
          method_2649: (arg0: unknown, arg1: unknown) => void;
      }
    | undefined = undefined;

// 789 obf: bootstrap.bdl.c
// 789 obf: bootstrap.bdl
export class Variables {
    private constructor() {}

    // 789 obf: bootstrap.bdl._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._pw
        method_1868: () => PlayerVarDomain | null;
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._cmm
        field_3250: {
            method_2089: () => void;
            method_2090: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_2091: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_2092: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        };
        // 789 obf: bootstrap._bxb
        field_1482: {
            method_2084: () => { method_2753: () => void };
            method_2824: () => void;
            method_2825: () => void;
            method_2823: () => { method_1646: (arg0: number, arg1: unknown) => void };
            method_2819: () => class_44;
            method_2822: () => { method_2756: () => PlayerStat[] };
        };
    }): void {
        field_6466 = arg0;
    }
}

// 789 obf: bootstrap.ia._fhh._bdk
class_139.field_2570.method_2309 = (arg0, arg1): void => {
    if (field_6467 === undefined) {
        field_6467 = field_6466.method_1868() as
            | {
                  // 789 obf: bootstrap._bkh
                  method_444: () => void;

                  // 789 obf: bootstrap._lfk
                  method_2648: (arg0: unknown, arg1: unknown) => void;

                  // 789 obf: bootstrap._lfp
                  method_2649: (arg0: unknown, arg1: unknown) => void;
              }
            | undefined;
    }
    field_6467!.method_444();
    field_6466.field_2371.method_3484();
};

// 789 obf: bootstrap.ia._ffv._bdk
class_139.field_2547.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_330();
    const var2 = arg0.method_325();
    const var3 = field_6466.field_1523.method_1829(VarDomainType.field_1665, var1);
    if (var3 === null) {
        return true;
    } else {
        field_6467!.method_2648(var3, var2);
    }
};

// 789 obf: bootstrap.ia._ffw._bdk
class_139.field_2548.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_352();
    const var3 = field_6466.field_1523.method_1829(VarDomainType.field_1665, var1);
    if (var3 === null) {
        return true;
    } else {
        field_6467!.method_2648(var3, var2);
    }
};

// 789 obf: bootstrap.ia._fma._bdk
class_139.field_2636.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_331();
    const var2 = arg0.method_322();
    const var3 = field_6466.field_1523.method_1891(var1);
    if (var3 === null) {
        return true;
    } else {
        field_6467!.method_2649(var3, var2);
    }
};

// 789 obf: bootstrap.ia._fmb._bdk
class_139.field_2637.method_2309 = (arg0, arg1) => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_46();
    const var3 = field_6466.field_1523.method_1891(var2);
    if (var3 === null) {
        return true;
    } else {
        field_6467!.method_2649(var3, var1);
    }
};

// 789 obf: bootstrap.ia._fmc._bdk
class_139.field_2638.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_46();
    const var2 = arg0.method_326();
    const var3 = field_6466.field_1523.method_1829(VarDomainType.field_1756, var1);
    if (var3 === null) {
        return true;
    }
    field_6466.field_3250.method_2089();
    field_6466.field_3250.method_2090(true, var3, var2);
};

// 789 obf: bootstrap.ia._fme._bdk
class_139.field_2639.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_330();
    const var2 = arg0.method_351();
    const var3 = field_6466.field_1523.method_1829(VarDomainType.field_1756, var1);
    if (var3 === null) {
        return true;
    }
    field_6466.field_3250.method_2089();
    field_6466.field_3250.method_2090(true, var3, var2);
};

// 789 obf: bootstrap.ia._fmf._bdk
class_139.field_2640.method_2309 = (arg0, arg1) => {
    const var1 = arg0.method_46();
    const var2 = arg0.method_48();
    const var3 = field_6466.field_1523.method_1891(var1);
    if (var3 === null) {
        return true;
    }
    field_6466.field_3250.method_2089();
    field_6466.field_3250.method_2091(true, var3, var2);
};

// 789 obf: bootstrap.ia._fmh._bdk
class_139.field_2641.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_331();
    const var2 = arg0.method_351();
    const var3 = field_6466.field_1523.method_1891(var1);
    if (var3 === null) {
        return true;
    }
    field_6466.field_3250.method_2089();
    field_6466.field_3250.method_2091(true, var3, var2);
};

// 789 obf: bootstrap.ia._fmj._bdk
class_139.field_2642.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_331();
    const var2 = arg0.method_305(false);
    const var3 = field_6466.field_1523.method_1829(VarDomainType.field_1756, var1);
    if (var3 === null) {
        return true;
    }
    field_6466.field_3250.method_2089();
    field_6466.field_3250.method_2092(true, var3, var2);
};
// 789 obf: bootstrap.ia._fml._bdk
class_139.field_2643.method_2309 = class_139.field_2642.method_2309;

// 789 obf: bootstrap.ia._foh._bdk
class_139.field_2669.method_2309 = (arg0, arg1): void => {
    field_6466.field_1482.method_2084().method_2753();
};

// 789 obf: bootstrap.ia._fga._bdk
class_139.field_2551.method_2309 = (arg0, arg1): void => {
    field_6466.field_1482.method_2824();
};

// 789 obf: bootstrap.ia._ffz._bdk
class_139.field_2550.method_2309 = (arg0, arg1): void => {
    field_6466.field_1482.method_2825();
};

// 789 obf: bootstrap.ia._ffy._bdk
class_139.field_2549.method_2309 = (arg0, arg1) => {
    field_6466.field_1482.method_2825();
    const var1 = field_6466.field_1523.method_3764();
    const var2 = var1.method_2239(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_6466.field_1482.method_2823();
    var3.method_1646(var2.id, var2.value);
    field_6466.field_2371.method_3487(var2.id);
};
{
    class_139.field_2542.method_2309 = (arg0: Packet): void => {
        const var1 = arg0.method_353();
        const var2 = arg0.g1();
        const var3 = field_6466.field_1482.method_2819();
        const var4 = var3.method_2792(var2);
        const var5 = arg0.method_323();
        const var6 = field_6466.field_1482.method_2822().method_2756();
        var6[var2].method_2778(var1);
        var6[var2].method_2779(var5);
        field_6466.field_2371.method_3491(var2);
    };
}
