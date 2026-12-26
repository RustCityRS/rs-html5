import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { class_125 } from '../../../unidentified/class_125';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.blf.a
let field_6779: {
    // 854 obf: bootstrap._qm
    method_2019: () => PlayerVarDomain | null;
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._cnm
    field_3216: {
        method_3188: () => void;
        method_3443: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3927: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3445: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
    };
    // 854 obf: bootstrap._bwz
    field_2329: {
        method_2993: () => { method_2971: () => void };
        method_2995: () => void;
        method_2996: () => void;
        method_2994: () => { method_2795: (arg0: number, arg1: unknown) => void };
        method_2809: () => class_125;
        method_2992: () => { method_2954: () => PlayerStat[] };
    };
};
// 854 obf: bootstrap.blf.b
let field_6780:
    | {
          // 854 obf: bootstrap._beq
          method_64: () => void;

          // 854 obf: bootstrap._loj
          method_3742: (arg0: unknown, arg1: number) => void;

          // 854 obf: bootstrap._lon
          method_3743: (arg0: unknown, arg1: unknown) => void;
      }
    | undefined = undefined;

// 854 obf: bootstrap.blf.c
// 854 obf: bootstrap.blf
export class Variables {
    private constructor() {}

    // 854 obf: bootstrap.blf._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._qm
        method_2019: () => PlayerVarDomain | null;
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._cnm
        field_3216: {
            method_3188: () => void;
            method_3443: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3927: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3445: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        };
        // 854 obf: bootstrap._bwz
        field_2329: {
            method_2993: () => { method_2971: () => void };
            method_2995: () => void;
            method_2996: () => void;
            method_2994: () => { method_2795: (arg0: number, arg1: unknown) => void };
            method_2809: () => class_125;
            method_2992: () => { method_2954: () => PlayerStat[] };
        };
    }): void {
        field_6779 = arg0;
    }
}

// 854 obf: bootstrap.vu._fid._bds
ServerProt.field_2424.handler = (arg0, arg1): void => {
    if (field_6780 === undefined) {
        field_6780 = field_6779.method_2019() as
            | {
                  // 854 obf: bootstrap._beq
                  method_64: () => void;

                  // 854 obf: bootstrap._loj
                  method_3742: (arg0: unknown, arg1: unknown) => void;

                  // 854 obf: bootstrap._lon
                  method_3743: (arg0: unknown, arg1: unknown) => void;
              }
            | undefined;
    }
    field_6780!.method_64();
    field_6779.field_3351.method_3340();
};

// 854 obf: bootstrap.vu._fgs._bds
ServerProt.field_2400.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_195();
    const var2 = arg0.method_201();
    const var3 = field_6779.field_1662.method_2061(VarDomainType.field_1043, var2);
    if (var3 === null) {
        return true;
    } else {
        field_6780!.method_3742(var3, var1);
    }
};

// 854 obf: bootstrap.vu._fgt._bds
ServerProt.field_2401.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_201();
    const var2 = arg0.method_221();
    const var3 = field_6779.field_1662.method_2061(VarDomainType.field_1043, var1);
    if (var3 === null) {
        return true;
    } else {
        field_6780!.method_3742(var3, var2);
    }
};

// 854 obf: bootstrap.vu._fmm._bds
ServerProt.field_2505.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.method_201();
    const var3 = field_6779.field_1662.method_2021(var2);
    if (var3 === null) {
        return true;
    } else {
        field_6780!.method_3743(var3, var1);
    }
};

// 854 obf: bootstrap.vu._fmo._bds
ServerProt.field_2506.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_199();
    const var2 = arg0.method_220();
    const var3 = field_6779.field_1662.method_2021(var1);
    if (var3 === null) {
        return true;
    } else {
        field_6780!.method_3743(var3, var2);
    }
};

// 854 obf: bootstrap.vu._fmq._bds
ServerProt.field_2507.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_201();
    const var2 = arg0.method_194();
    const var3 = field_6779.field_1662.method_2061(VarDomainType.field_2006, var1);
    if (var3 === null) {
        return true;
    }
    field_6779.field_3216.method_3188();
    field_6779.field_3216.method_3443(true, var3, var2);
};

// 854 obf: bootstrap.vu._fms._bds
ServerProt.field_2508.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_222();
    const var2 = arg0.method_200();
    const var3 = field_6779.field_1662.method_2061(VarDomainType.field_2006, var2);
    if (var3 === null) {
        return true;
    }
    field_6779.field_3216.method_3188();
    field_6779.field_3216.method_3443(true, var3, var1);
};

// 854 obf: bootstrap.vu._fmu._bds
ServerProt.field_2509.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_199();
    const var2 = arg0.method_194();
    const var3 = field_6779.field_1662.method_2021(var1);
    if (var3 === null) {
        return true;
    }
    field_6779.field_3216.method_3188();
    field_6779.field_3216.method_3927(true, var3, var2);
};

// 854 obf: bootstrap.vu._fmw._bds
ServerProt.field_2510.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_222();
    const var2 = arg0.method_201();
    const var3 = field_6779.field_1662.method_2021(var2);
    if (var3 === null) {
        return true;
    }
    field_6779.field_3216.method_3188();
    field_6779.field_3216.method_3927(true, var3, var1);
};

// 854 obf: bootstrap.vu._fmx._bds
ServerProt.field_2511.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_111(false);
    const var2 = arg0.method_201();
    const var3 = field_6779.field_1662.method_2061(VarDomainType.field_2006, var2);
    if (var3 === null) {
        return true;
    }
    field_6779.field_3216.method_3188();
    field_6779.field_3216.method_3445(true, var3, var1);
};
// 854 obf: bootstrap.vu._fmz._bds
ServerProt.field_2512.handler = ServerProt.field_2511.handler;

// 854 obf: bootstrap.vu._fon._bds
ServerProt.field_2535.handler = (arg0, arg1): void => {
    field_6779.field_2329.method_2993().method_2971();
};

// 854 obf: bootstrap.vu._fgx._bds
ServerProt.field_2404.handler = (arg0, arg1): void => {
    field_6779.field_2329.method_2995();
};

// 854 obf: bootstrap.vu._fgv._bds
ServerProt.field_2403.handler = (arg0, arg1): void => {
    field_6779.field_2329.method_2996();
};

// 854 obf: bootstrap.vu._fgu._bds
ServerProt.field_2402.handler = (arg0, arg1) => {
    field_6779.field_2329.method_2996();
    const var1 = field_6779.field_1662.method_3787();
    const var2 = var1.method_2813(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_6779.field_2329.method_2994();
    var3.method_2795(var2.id, var2.value);
    field_6779.field_3351.setVarClanTransmitted(var2.id);
};

// 854 obf: bootstrap.vu._fgl._bds
ServerProt.field_2396.handler = (arg0: Packet): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_221();
    const var3 = arg0.g1();
    const var4 = field_6779.field_2329.method_2809();
    const var5 = var4.method_2811(var3);
    const var6 = field_6779.field_2329.method_2992().method_2954();
    var6[var3].method_2798(var2);
    var6[var3].method_2801(var1);
    field_6779.field_3351.method_3347(var3);
};
