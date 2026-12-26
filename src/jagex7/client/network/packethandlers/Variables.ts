import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { InterfaceManager } from '../../interface/InterfaceManager';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { class_38 } from '../../../unidentified/class_38';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { class_110 } from '../../../unidentified/class_110';

// 783 obf: bootstrap.cx.b
let field_5367: {
    // 783 obf: bootstrap._pz
    method_1837: () => PlayerVarDomain | null;
    // 783 obf: bootstrap._ckj
    field_1694: typeof InterfaceManager;
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._cmp
    field_2236: {
        method_1909: () => void;
        method_1910: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_1911: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_1912: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
    };
    // 783 obf: bootstrap._bwm
    field_1693: {
        method_1913: () => { method_1914: () => void };
        method_1915: () => void;
        method_1916: () => void;
        method_1917: () => { method_1918: (arg0: number, arg1: unknown) => void };
        method_1919: () => class_38;
        method_1921: () => { method_1922: () => PlayerStat[] };
    };
};
// 783 obf: bootstrap.cx.a
let field_5368:
    | {
          // 783 obf: bootstrap._bki
          method_388: () => void;

          // 783 obf: bootstrap._lau
          method_1923: (arg0: unknown, arg1: number) => void;

          // 783 obf: bootstrap._lay
          method_1924: (arg0: unknown, arg1: unknown) => void;
      }
    | undefined = undefined;

// 783 obf: bootstrap.cx.c
// 783 obf: bootstrap.cx
export class Variables {
    private constructor() {}

    // 783 obf: bootstrap.cx._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._pz
        method_1837: () => PlayerVarDomain | null;
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._cmp
        field_2236: {
            method_1909: () => void;
            method_1910: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_1911: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_1912: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        };
        // 783 obf: bootstrap._bwm
        field_1693: {
            method_1913: () => { method_1914: () => void };
            method_1915: () => void;
            method_1916: () => void;
            method_1917: () => { method_1918: (arg0: number, arg1: unknown) => void };
            method_1919: () => class_38;
            method_1921: () => { method_1922: () => PlayerStat[] };
        };
    }): void {
        field_5367 = arg0;
    }
}

// 783 obf: bootstrap.gn._ffl._bdr
class_110.field_2101.method_1925 = (arg0, arg1): void => {
    if (field_5368 === undefined) {
        field_5368 = field_5367.method_1837() as
            | {
                  // 783 obf: bootstrap._bki
                  method_388: () => void;

                  // 783 obf: bootstrap._lau
                  method_1923: (arg0: unknown, arg1: unknown) => void;

                  // 783 obf: bootstrap._lay
                  method_1924: (arg0: unknown, arg1: unknown) => void;
              }
            | undefined;
    }
    field_5368!.method_388();
    field_5367.field_1694.method_1904();
};

// 783 obf: bootstrap.gn._fec._bdr
class_110.field_2077.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_507();
    const var2 = arg0.method_502();
    const var3 = field_5367.field_2052.method_1884(VarDomainType.field_1812, var1);
    if (var3 === null) {
        return true;
    } else {
        field_5368!.method_1923(var3, var2);
    }
};

// 783 obf: bootstrap.gn._fed._bdr
class_110.field_2078.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_507();
    const var2 = arg0.method_528();
    const var3 = field_5367.field_2052.method_1884(VarDomainType.field_1812, var1);
    if (var3 === null) {
        return true;
    } else {
        field_5368!.method_1923(var3, var2);
    }
};

// 783 obf: bootstrap.gn._fju._bdr
class_110.field_2182.method_1925 = (arg0, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.method_171();
    const var3 = field_5367.field_2052.method_1839(var2);
    if (var3 === null) {
        return true;
    } else {
        field_5368!.method_1924(var3, var1);
    }
};

// 783 obf: bootstrap.gn._fjw._bdr
class_110.field_2183.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_508();
    const var2 = arg0.method_528();
    const var3 = field_5367.field_2052.method_1839(var1);
    if (var3 === null) {
        return true;
    } else {
        field_5368!.method_1924(var3, var2);
    }
};

// 783 obf: bootstrap.gn._fjx._bdr
class_110.field_2184.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_509();
    const var2 = arg0.method_503();
    const var3 = field_5367.field_2052.method_1884(VarDomainType.field_1817, var1);
    if (var3 === null) {
        return true;
    }
    field_5367.field_2236.method_1909();
    field_5367.field_2236.method_1910(true, var3, var2);
};

// 783 obf: bootstrap.gn._fjz._bdr
class_110.field_2185.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_529();
    const var2 = arg0.method_171();
    const var3 = field_5367.field_2052.method_1884(VarDomainType.field_1817, var2);
    if (var3 === null) {
        return true;
    }
    field_5367.field_2236.method_1909();
    field_5367.field_2236.method_1910(true, var3, var1);
};

// 783 obf: bootstrap.gn._fka._bdr
class_110.field_2186.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_501();
    const var2 = arg0.method_509();
    const var3 = field_5367.field_2052.method_1839(var2);
    if (var3 === null) {
        return true;
    }
    field_5367.field_2236.method_1909();
    field_5367.field_2236.method_1911(true, var3, var1);
};

// 783 obf: bootstrap.gn._fkc._bdr
class_110.field_2187.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_507();
    const var2 = arg0.method_529();
    const var3 = field_5367.field_2052.method_1839(var1);
    if (var3 === null) {
        return true;
    }
    field_5367.field_2236.method_1909();
    field_5367.field_2236.method_1911(true, var3, var2);
};

// 783 obf: bootstrap.gn._fkd._bdr
class_110.field_2188.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_190(false);
    const var2 = arg0.method_509();
    const var3 = field_5367.field_2052.method_1884(VarDomainType.field_1817, var2);
    if (var3 === null) {
        return true;
    }
    field_5367.field_2236.method_1909();
    field_5367.field_2236.method_1912(true, var3, var1);
};
// 783 obf: bootstrap.gn._fke._bdr
class_110.field_2189.method_1925 = class_110.field_2188.method_1925;

// 783 obf: bootstrap.gn._flu._bdr
class_110.field_2216.method_1925 = (arg0, arg1): void => {
    field_5367.field_1693.method_1913().method_1914();
};

// 783 obf: bootstrap.gn._feh._bdr
class_110.field_2081.method_1925 = (arg0, arg1): void => {
    field_5367.field_1693.method_1915();
};

// 783 obf: bootstrap.gn._fef._bdr
class_110.field_2080.method_1925 = (arg0, arg1): void => {
    field_5367.field_1693.method_1916();
};

// 783 obf: bootstrap.gn._fee._bdr
class_110.field_2079.method_1925 = (arg0, arg1) => {
    field_5367.field_1693.method_1916();
    const var1 = field_5367.field_2052.method_1907();
    const var2 = var1.method_1908(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_5367.field_1693.method_1917();
    var3.method_1918(var2.id, var2.value);
    field_5367.field_1694.method_1905(var2.id);
};

// 783 obf: bootstrap.gn._fdv._bdr
class_110.field_2072.method_1925 = (arg0: Packet): void => {
    const var1 = arg0.method_498();
    const var2 = field_5367.field_1693.method_1919();
    const var3 = var2.method_1920(var1);
    const var4 = arg0.method_498();
    const var5 = arg0.method_530();
    const var6 = field_5367.field_1693.method_1921().method_1922();
    var6[var1].method_1926(var5);
    var6[var1].method_1927(var4);
    field_5367.field_1694.method_1906(var1);
};
