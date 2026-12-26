import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { class_120 } from '../../../unidentified/class_120';
import type { class_2 } from '../../../unidentified/class_2';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { class_137 } from '../../../unidentified/class_137';

// 822 obf: bootstrap.qn.a
let field_6120: {
    // 822 obf: bootstrap._qa
    method_2415: () => PlayerVarDomain | null;
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._cmv
    field_3261: {
        method_3242: () => void;
        method_3245: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3246: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3247: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
    };
    // 822 obf: bootstrap._bwx
    field_1612: {
        method_3031: () => { method_2988: () => void };
        method_3032: () => void;
        method_3033: () => void;
        method_2212: () => { method_1701: (arg0: number, arg1: unknown) => void };
        method_2936: () => class_2;
        method_3030: () => { method_2316: () => PlayerStat[] };
    };
};
// 822 obf: bootstrap.qn.d
let field_6121:
    | {
          // 822 obf: bootstrap._bkr
          method_33: () => void;

          // 822 obf: bootstrap._ljo
          method_3248: (arg0: unknown, arg1: number) => void;

          // 822 obf: bootstrap._ljs
          method_3249: (arg0: unknown, arg1: unknown) => void;
      }
    | undefined = undefined;

// 822 obf: bootstrap.qn.b
// 822 obf: bootstrap.qn
export class Variables {
    private constructor() {}

    // 822 obf: bootstrap.qn._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._qa
        method_2415: () => PlayerVarDomain | null;
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._cmv
        field_3261: {
            method_3242: () => void;
            method_3245: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3246: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3247: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        };
        // 822 obf: bootstrap._bwx
        field_1612: {
            method_3031: () => { method_2988: () => void };
            method_3032: () => void;
            method_3033: () => void;
            method_2212: () => { method_1701: (arg0: number, arg1: unknown) => void };
            method_2936: () => class_2;
            method_3030: () => { method_2316: () => PlayerStat[] };
        };
    }): void {
        field_6120 = arg0;
    }
}

// 822 obf: bootstrap.tk._fkt._bdy
class_137.field_2214.method_2159 = (arg0, arg1): void => {
    if (field_6121 === undefined) {
        field_6121 = field_6120.method_2415() as
            | {
                  // 822 obf: bootstrap._bkr
                  method_33: () => void;

                  // 822 obf: bootstrap._ljo
                  method_3248: (arg0: unknown, arg1: unknown) => void;

                  // 822 obf: bootstrap._ljs
                  method_3249: (arg0: unknown, arg1: unknown) => void;
              }
            | undefined;
    }
    field_6121!.method_33();
    field_6120.field_3103.method_3107();
};

// 822 obf: bootstrap.tk._fje._bdy
class_137.field_2191.method_2159 = (arg0, arg1) => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_131();
    const var3 = field_6120.field_1488.method_1858(VarDomainType.field_1548, var1);
    if (var3 === null) {
        return true;
    } else {
        field_6121!.method_3248(var3, var2);
    }
};

// 822 obf: bootstrap.tk._fjg._bdy
class_137.field_2192.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_888();
    const var2 = arg0.method_867();
    const var3 = field_6120.field_1488.method_1858(VarDomainType.field_1548, var2);
    if (var3 === null) {
        return true;
    } else {
        field_6121!.method_3248(var3, var1);
    }
};

// 822 obf: bootstrap.tk._fpk._bdy
class_137.field_2294.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_858();
    const var2 = arg0.method_867();
    const var3 = field_6120.field_1488.method_2417(var2);
    if (var3 === null) {
        return true;
    } else {
        field_6121!.method_3249(var3, var1);
    }
};

// 822 obf: bootstrap.tk._fpl._bdy
class_137.field_2295.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_888();
    const var2 = arg0.method_866();
    const var3 = field_6120.field_1488.method_2417(var2);
    if (var3 === null) {
        return true;
    } else {
        field_6121!.method_3249(var3, var1);
    }
};

// 822 obf: bootstrap.tk._fpn._bdy
class_137.field_2296.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_131();
    const var2 = arg0.method_865();
    const var3 = field_6120.field_1488.method_1858(VarDomainType.field_1553, var2);
    if (var3 === null) {
        return true;
    }
    field_6120.field_3261.method_3242();
    field_6120.field_3261.method_3245(true, var3, var1);
};

// 822 obf: bootstrap.tk._fpp._bdy
class_137.field_2297.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_886();
    const var2 = arg0.method_865();
    const var3 = field_6120.field_1488.method_1858(VarDomainType.field_1553, var2);
    if (var3 === null) {
        return true;
    }
    field_6120.field_3261.method_3242();
    field_6120.field_3261.method_3245(true, var3, var1);
};

// 822 obf: bootstrap.tk._fpq._bdy
class_137.field_2298.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_861();
    const var2 = arg0.method_116();
    const var3 = field_6120.field_1488.method_2417(var2);
    if (var3 === null) {
        return true;
    }
    field_6120.field_3261.method_3242();
    field_6120.field_3261.method_3246(true, var3, var1);
};

// 822 obf: bootstrap.tk._fpr._bdy
class_137.field_2299.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_866();
    const var2 = arg0.method_886();
    const var3 = field_6120.field_1488.method_2417(var1);
    if (var3 === null) {
        return true;
    }
    field_6120.field_3261.method_3242();
    field_6120.field_3261.method_3246(true, var3, var2);
};

// 822 obf: bootstrap.tk._fpu._bdy
class_137.field_2300.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_865();
    const var2 = arg0.method_841(false);
    const var3 = field_6120.field_1488.method_1858(VarDomainType.field_1553, var1);
    if (var3 === null) {
        return true;
    }
    field_6120.field_3261.method_3242();
    field_6120.field_3261.method_3247(true, var3, var2);
};
// 822 obf: bootstrap.tk._fpw._bdy
class_137.field_2301.method_2159 = class_137.field_2300.method_2159;

// 822 obf: bootstrap.tk._fri._bdy
class_137.field_2323.method_2159 = (arg0, arg1): void => {
    field_6120.field_1612.method_3031().method_2988();
};

// 822 obf: bootstrap.tk._fjk._bdy
class_137.field_2195.method_2159 = (arg0, arg1): void => {
    field_6120.field_1612.method_3032();
};

// 822 obf: bootstrap.tk._fjj._bdy
class_137.field_2194.method_2159 = (arg0, arg1): void => {
    field_6120.field_1612.method_3033();
};

// 822 obf: bootstrap.tk._fjh._bdy
class_137.field_2193.method_2159 = (arg0, arg1) => {
    field_6120.field_1612.method_3033();
    const var1 = field_6120.field_1488.method_3243();
    const var2 = var1.method_3244(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_6120.field_1612.method_2212();
    var3.method_1701(var2.id, var2.value);
    field_6120.field_3103.method_3112(var2.id);
};

// 822 obf: bootstrap.tk._fix._bdy
class_137.field_2186.method_2159 = (arg0: Packet): void => {
    const var1 = arg0.method_857();
    const var2 = field_6120.field_1612.method_2936();
    const var3 = var2.method_2938(var1);
    const var4 = arg0.method_857();
    const var5 = arg0.method_888();
    const var6 = field_6120.field_1612.method_3030().method_2316();
    var6[var1].method_2284(var5);
    var6[var1].method_2287(var4);
    field_6120.field_3103.method_3115(var1);
};
