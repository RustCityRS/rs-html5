import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { class_110 } from '../../../unidentified/class_110';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.gy.a
let field_6322: {
    // 855 obf: bootstrap._qg
    method_1976: () => PlayerVarDomain | null;
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._cmp
    field_1581: {
        method_3349: () => void;
        method_3640: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3641: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3642: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
    };
    // 855 obf: bootstrap._bwq
    field_1322: {
        method_3563: () => { method_3540: () => void };
        method_3565: () => void;
        method_3566: () => void;
        method_3564: () => { method_2919: (arg0: number, arg1: unknown) => void };
        method_3560: () => class_110;
        method_2485: () => { method_3547: () => PlayerStat[] };
    };
};
// 855 obf: bootstrap.gy.b
let field_6323:
    | {
          // 855 obf: bootstrap._bel
          method_380: () => void;

          // 855 obf: bootstrap._lov
          method_3643: (arg0: unknown, arg1: number) => void;

          // 855 obf: bootstrap._loz
          method_3644: (arg0: unknown, arg1: unknown) => void;
      }
    | undefined = undefined;

// 855 obf: bootstrap.gy.c
// 855 obf: bootstrap.gy
export class Variables {
    private constructor() {}

    // 855 obf: bootstrap.gy._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._qg
        method_1976: () => PlayerVarDomain | null;
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._cmp
        field_1581: {
            method_3349: () => void;
            method_3640: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3641: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3642: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        };
        // 855 obf: bootstrap._bwq
        field_1322: {
            method_3563: () => { method_3540: () => void };
            method_3565: () => void;
            method_3566: () => void;
            method_3564: () => { method_2919: (arg0: number, arg1: unknown) => void };
            method_3560: () => class_110;
            method_2485: () => { method_3547: () => PlayerStat[] };
        };
    }): void {
        field_6322 = arg0;
    }
}

// 855 obf: bootstrap.zs._fhk._bdo
ServerProt.field_2533.handler = (arg0, arg1): void => {
    if (field_6323 === undefined) {
        field_6323 = field_6322.method_1976() as
            | {
                  // 855 obf: bootstrap._bel
                  method_380: () => void;

                  // 855 obf: bootstrap._lov
                  method_3643: (arg0: unknown, arg1: unknown) => void;

                  // 855 obf: bootstrap._loz
                  method_3644: (arg0: unknown, arg1: unknown) => void;
              }
            | undefined;
    }
    field_6323!.method_380();
    field_6322.field_2489.method_3272();
};

// 855 obf: bootstrap.zs._ffy._bdo
ServerProt.field_2510.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_687();
    const var2 = arg0.method_682();
    const var3 = field_6322.field_1634.method_1999(VarDomainType.field_1111, var1);
    if (var3 === null) {
        return true;
    } else {
        field_6323!.method_3643(var3, var2);
    }
};

// 855 obf: bootstrap.zs._fga._bdo
ServerProt.field_2511.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_709();
    const var2 = arg0.method_688();
    const var3 = field_6322.field_1634.method_1999(VarDomainType.field_1111, var2);
    if (var3 === null) {
        return true;
    } else {
        field_6323!.method_3643(var3, var1);
    }
};

// 855 obf: bootstrap.zs._fmh._bdo
ServerProt.field_2613.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_686();
    const var2 = arg0.method_679();
    const var3 = field_6322.field_1634.method_1978(var1);
    if (var3 === null) {
        return true;
    } else {
        field_6323!.method_3644(var3, var2);
    }
};

// 855 obf: bootstrap.zs._fmj._bdo
ServerProt.field_2614.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_687();
    const var3 = field_6322.field_1634.method_1978(var2);
    if (var3 === null) {
        return true;
    } else {
        field_6323!.method_3644(var3, var1);
    }
};

// 855 obf: bootstrap.zs._fml._bdo
ServerProt.field_2615.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_686();
    const var2 = arg0.method_681();
    const var3 = field_6322.field_1634.method_1999(VarDomainType.field_2256, var1);
    if (var3 === null) {
        return true;
    }
    field_6322.field_1581.method_3349();
    field_6322.field_1581.method_3640(true, var3, var2);
};

// 855 obf: bootstrap.zs._fmn._bdo
ServerProt.field_2616.handler = (arg0, arg1) => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_142();
    const var3 = field_6322.field_1634.method_1999(VarDomainType.field_2256, var2);
    if (var3 === null) {
        return true;
    }
    field_6322.field_1581.method_3349();
    field_6322.field_1581.method_3640(true, var3, var1);
};

// 855 obf: bootstrap.zs._fmo._bdo
ServerProt.field_2617.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_680();
    const var2 = arg0.method_142();
    const var3 = field_6322.field_1634.method_1978(var2);
    if (var3 === null) {
        return true;
    }
    field_6322.field_1581.method_3349();
    field_6322.field_1581.method_3641(true, var3, var1);
};

// 855 obf: bootstrap.zs._fmp._bdo
ServerProt.field_2618.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_687();
    const var2 = arg0.method_709();
    const var3 = field_6322.field_1634.method_1978(var1);
    if (var3 === null) {
        return true;
    }
    field_6322.field_1581.method_3349();
    field_6322.field_1581.method_3641(true, var3, var2);
};

// 855 obf: bootstrap.zs._fmq._bdo
ServerProt.field_2619.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_661(false);
    const var2 = arg0.method_688();
    const var3 = field_6322.field_1634.method_1999(VarDomainType.field_2256, var2);
    if (var3 === null) {
        return true;
    }
    field_6322.field_1581.method_3349();
    field_6322.field_1581.method_3642(true, var3, var1);
};
// 855 obf: bootstrap.zs._fmr._bdo
ServerProt.field_2620.handler = ServerProt.field_2619.handler;

// 855 obf: bootstrap.zs._fof._bdo
ServerProt.field_2642.handler = (arg0, arg1): void => {
    field_6322.field_1322.method_3563().method_3540();
};

// 855 obf: bootstrap.zs._fgf._bdo
ServerProt.field_2514.handler = (arg0, arg1): void => {
    field_6322.field_1322.method_3565();
};

// 855 obf: bootstrap.zs._fgd._bdo
ServerProt.field_2513.handler = (arg0, arg1): void => {
    field_6322.field_1322.method_3566();
};

// 855 obf: bootstrap.zs._fgb._bdo
ServerProt.field_2512.handler = (arg0, arg1) => {
    field_6322.field_1322.method_3566();
    const var1 = field_6322.field_1634.method_3638();
    const var2 = var1.method_3639(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_6322.field_1322.method_3564();
    var3.method_2919(var2.id, var2.value);
    field_6322.field_2489.setVarClanTransmitted(var2.id);
};

// 855 obf: bootstrap.zs._ffs._bdo
ServerProt.field_2506.handler = (arg0: Packet): void => {
    const var1 = arg0.method_677();
    const var2 = field_6322.field_1322.method_3560();
    const var3 = var2.method_3543(var1);
    const var4 = arg0.method_678();
    const var5 = arg0.method_707();
    const var6 = field_6322.field_1322.method_2485().method_3547();
    var6[var1].method_3522(var5);
    var6[var1].method_3525(var4);
    field_6322.field_2489.method_3279(var1);
};
