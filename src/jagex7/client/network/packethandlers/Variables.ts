import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { InterfaceManager } from '../../interface/InterfaceManager';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { class_14 } from '../../../unidentified/class_14';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.bfu.b
let field_6065: {
    // 780 obf: bootstrap._pz
    method_1919: () => PlayerVarDomain | null;
    // 780 obf: bootstrap._cku
    field_3094: typeof InterfaceManager;
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
    // 780 obf: bootstrap._cnc
    field_3142: {
        method_3234: () => void;
        method_3235: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3236: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3237: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
    };
    // 780 obf: bootstrap._bwp
    field_1459: {
        method_3232: () => { method_3401: () => void };
        method_3402: () => void;
        method_3403: () => void;
        method_3404: () => { method_2934: (arg0: number, arg1: unknown) => void };
        method_3405: () => class_14;
        method_3361: () => { method_3407: () => PlayerStat[] };
    };
};
// 780 obf: bootstrap.bfu.a
let field_6066:
    | {
          // 780 obf: bootstrap._bkr
          method_179: () => void;

          // 780 obf: bootstrap._lbb
          method_3408: (arg0: unknown, arg1: number) => void;

          // 780 obf: bootstrap._lbf
          method_3409: (arg0: unknown, arg1: unknown) => void;
      }
    | undefined = undefined;

// 780 obf: bootstrap.bfu.c
// 780 obf: bootstrap.bfu
export class Variables {
    private constructor() {}

    // 780 obf: bootstrap.bfu._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._pz
        method_1919: () => PlayerVarDomain | null;
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._cnc
        field_3142: {
            method_3234: () => void;
            method_3235: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3236: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3237: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        };
        // 780 obf: bootstrap._bwp
        field_1459: {
            method_3232: () => { method_3401: () => void };
            method_3402: () => void;
            method_3403: () => void;
            method_3404: () => { method_2934: (arg0: number, arg1: unknown) => void };
            method_3405: () => class_14;
            method_3361: () => { method_3407: () => PlayerStat[] };
        };
    }): void {
        field_6065 = arg0;
    }
}

// 780 obf: bootstrap.blh._ffg._beb
class_50.field_1569.method_1526 = (arg0, arg1): void => {
    if (field_6066 === undefined) {
        field_6066 = field_6065.method_1919() as
            | {
                  // 780 obf: bootstrap._bkr
                  method_179: () => void;

                  // 780 obf: bootstrap._lbb
                  method_3408: (arg0: unknown, arg1: unknown) => void;

                  // 780 obf: bootstrap._lbf
                  method_3409: (arg0: unknown, arg1: unknown) => void;
              }
            | undefined;
    }
    field_6066!.method_179();
    field_6065.field_3094.method_2728();
};

// 780 obf: bootstrap.blh._fdy._beb
class_50.field_1545.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_340();
    const var2 = arg0.method_335();
    const var3 = field_6065.field_1427.method_1975(VarDomainType.field_1440, var1);
    if (var3 === null) {
        return true;
    } else {
        field_6066!.method_3408(var3, var2);
    }
};

// 780 obf: bootstrap.blh._fdz._beb
class_50.field_1546.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_342();
    const var3 = field_6065.field_1427.method_1975(VarDomainType.field_1440, var2);
    if (var3 === null) {
        return true;
    } else {
        field_6066!.method_3408(var3, var1);
    }
};

// 780 obf: bootstrap.blh._fjs._beb
class_50.field_1635.method_1526 = (arg0, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.method_69();
    const var3 = field_6065.field_1427.method_1921(var2);
    if (var3 === null) {
        return true;
    } else {
        field_6066!.method_3409(var3, var1);
    }
};

// 780 obf: bootstrap.blh._fjt._beb
class_50.field_1636.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_69();
    const var2 = arg0.method_363();
    const var3 = field_6065.field_1427.method_1921(var1);
    if (var3 === null) {
        return true;
    } else {
        field_6066!.method_3409(var3, var2);
    }
};

// 780 obf: bootstrap.blh._fju._beb
class_50.field_1637.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_69();
    const var2 = arg0.method_336();
    const var3 = field_6065.field_1427.method_1975(VarDomainType.field_2565, var1);
    if (var3 === null) {
        return true;
    }
    field_6065.field_3142.method_3234();
    field_6065.field_3142.method_3235(true, var3, var2);
};

// 780 obf: bootstrap.blh._fjw._beb
class_50.field_1638.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_362();
    const var2 = arg0.method_341();
    const var3 = field_6065.field_1427.method_1975(VarDomainType.field_2565, var2);
    if (var3 === null) {
        return true;
    }
    field_6065.field_3142.method_3234();
    field_6065.field_3142.method_3235(true, var3, var1);
};

// 780 obf: bootstrap.blh._fjy._beb
class_50.field_1639.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_334();
    const var2 = arg0.method_342();
    const var3 = field_6065.field_1427.method_1921(var2);
    if (var3 === null) {
        return true;
    }
    field_6065.field_3142.method_3234();
    field_6065.field_3142.method_3236(true, var3, var1);
};

// 780 obf: bootstrap.blh._fjz._beb
class_50.field_1640.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_340();
    const var2 = arg0.g4s();
    const var3 = field_6065.field_1427.method_1921(var1);
    if (var3 === null) {
        return true;
    }
    field_6065.field_3142.method_3234();
    field_6065.field_3142.method_3236(true, var3, var2);
};

// 780 obf: bootstrap.blh._fka._beb
class_50.field_1641.method_1526 = (arg0, arg1) => {
    const var1 = arg0.method_69();
    const var2 = arg0.method_315(false);
    const var3 = field_6065.field_1427.method_1975(VarDomainType.field_2565, var1);
    if (var3 === null) {
        return true;
    }
    field_6065.field_3142.method_3234();
    field_6065.field_3142.method_3237(true, var3, var2);
};
// 780 obf: bootstrap.blh._fkc._beb
class_50.field_1642.method_1526 = class_50.field_1641.method_1526;

// 780 obf: bootstrap.blh._flv._beb
class_50.field_1670.method_1526 = (arg0, arg1): void => {
    field_6065.field_1459.method_3232().method_3401();
};

// 780 obf: bootstrap.blh._fee._beb
class_50.field_1549.method_1526 = (arg0, arg1): void => {
    field_6065.field_1459.method_3402();
};

// 780 obf: bootstrap.blh._fec._beb
class_50.field_1548.method_1526 = (arg0, arg1): void => {
    field_6065.field_1459.method_3403();
};

// 780 obf: bootstrap.blh._fea._beb
class_50.field_1547.method_1526 = (arg0, arg1) => {
    field_6065.field_1459.method_3403();
    const var1 = field_6065.field_1427.method_2261();
    const var2 = var1.method_2194(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_6065.field_1459.method_3404();
    var3.method_2934(var2.id, var2.value);
    field_6065.field_3094.method_2731(var2.id);
};

// 780 obf: bootstrap.blh._fdo._beb
class_50.field_1540.method_1526 = (arg0: Packet): void => {
    const var1 = arg0.method_333();
    const var2 = arg0.method_331();
    const var3 = field_6065.field_1459.method_3405();
    const var4 = var3.method_3406(var2);
    const var5 = arg0.method_363();
    const var6 = field_6065.field_1459.method_3361().method_3407();
    var6[var2].method_3410(var5);
    var6[var2].method_3411(var1);
    field_6065.field_3094.method_2733(var2);
};
