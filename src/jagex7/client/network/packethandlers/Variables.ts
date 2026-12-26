import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { class_45 } from '../../../unidentified/class_45';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.cbk.b
let field_6416: {
    // 831 obf: bootstrap._qm
    method_1997: () => PlayerVarDomain | null;
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._cnq
    field_287: {
        method_42: () => void;
        method_3605: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3606: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        method_3607: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
    };
    // 831 obf: bootstrap._bxs
    field_2119: {
        method_3608: () => { method_3609: () => void };
        method_3610: () => void;
        method_3611: () => void;
        method_3601: () => { method_1597: (arg0: number, arg1: unknown) => void };
        method_3292: () => class_45;
        method_3569: () => { method_2713: () => PlayerStat[] };
    };
};
// 831 obf: bootstrap.cbk.a
let field_6417:
    | {
          // 831 obf: bootstrap._bfn
          method_154: () => void;

          // 831 obf: bootstrap._lpr
          method_3612: (arg0: unknown, arg1: number) => void;

          // 831 obf: bootstrap._lqa
          method_3613: (arg0: unknown, arg1: unknown) => void;
      }
    | undefined = undefined;

// 831 obf: bootstrap.cbk.c
// 831 obf: bootstrap.cbk
export class Variables {
    private constructor() {}

    // 831 obf: bootstrap.cbk._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._qm
        method_1997: () => PlayerVarDomain | null;
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._cnq
        field_287: {
            method_42: () => void;
            method_3605: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3606: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
            method_3607: (arg0: boolean, arg1: unknown, arg2: unknown) => void;
        };
        // 831 obf: bootstrap._bxs
        field_2119: {
            method_3608: () => { method_3609: () => void };
            method_3610: () => void;
            method_3611: () => void;
            method_3601: () => { method_1597: (arg0: number, arg1: unknown) => void };
            method_3292: () => class_45;
            method_3569: () => { method_2713: () => PlayerStat[] };
        };
    }): void {
        field_6416 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fle._bel
ServerProt.field_141.handler = (arg0, arg1): void => {
    if (field_6417 === undefined) {
        field_6417 = field_6416.method_1997() as
            | {
                  // 831 obf: bootstrap._bfn
                  method_154: () => void;

                  // 831 obf: bootstrap._lpr
                  method_3612: (arg0: unknown, arg1: unknown) => void;

                  // 831 obf: bootstrap._lqa
                  method_3613: (arg0: unknown, arg1: unknown) => void;
              }
            | undefined;
    }
    field_6417!.method_154();
    field_6416.field_2485.method_3602();
};

// 831 obf: bootstrap.cbl._fjs._bel
ServerProt.field_116.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_260();
    const var2 = arg0.method_268();
    const var3 = field_6416.field_1946.method_1875(VarDomainType.field_295, var2);
    if (var3 === null) {
        return true;
    } else {
        field_6417!.method_3612(var3, var1);
    }
};

// 831 obf: bootstrap.cbl._fjt._bel
ServerProt.field_117.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_266();
    const var3 = field_6416.field_1946.method_1875(VarDomainType.field_295, var2);
    if (var3 === null) {
        return true;
    } else {
        field_6417!.method_3612(var3, var1);
    }
};

// 831 obf: bootstrap.cbl._fqd._bel
ServerProt.field_222.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_268();
    const var2 = arg0.method_258();
    const var3 = field_6416.field_1946.method_1999(var1);
    if (var3 === null) {
        return true;
    } else {
        field_6417!.method_3613(var3, var2);
    }
};

// 831 obf: bootstrap.cbl._fqf._bel
ServerProt.field_223.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_268();
    const var2 = arg0.g4s();
    const var3 = field_6416.field_1946.method_1999(var1);
    if (var3 === null) {
        return true;
    } else {
        field_6417!.method_3613(var3, var2);
    }
};

// 831 obf: bootstrap.cbl._fqg._bel
ServerProt.field_224.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_260();
    const var2 = arg0.method_268();
    const var3 = field_6416.field_1946.method_1875(VarDomainType.field_2127, var2);
    if (var3 === null) {
        return true;
    }
    field_6416.field_287.method_42();
    field_6416.field_287.method_3605(true, var3, var1);
};

// 831 obf: bootstrap.cbl._fqi._bel
ServerProt.field_225.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_267();
    const var2 = arg0.method_288();
    const var3 = field_6416.field_1946.method_1875(VarDomainType.field_2127, var1);
    if (var3 === null) {
        return true;
    }
    field_6416.field_287.method_42();
    field_6416.field_287.method_3605(true, var3, var2);
};

// 831 obf: bootstrap.cbl._fqj._bel
ServerProt.field_226.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_261();
    const var2 = arg0.method_267();
    const var3 = field_6416.field_1946.method_1999(var2);
    if (var3 === null) {
        return true;
    }
    field_6416.field_287.method_42();
    field_6416.field_287.method_3606(true, var3, var1);
};

// 831 obf: bootstrap.cbl._fqk._bel
ServerProt.field_227.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_289();
    const var2 = arg0.method_266();
    const var3 = field_6416.field_1946.method_1999(var2);
    if (var3 === null) {
        return true;
    }
    field_6416.field_287.method_42();
    field_6416.field_287.method_3606(true, var3, var1);
};

// 831 obf: bootstrap.cbl._fqm._bel
ServerProt.field_228.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_241(false);
    const var2 = arg0.method_266();
    const var3 = field_6416.field_1946.method_1875(VarDomainType.field_2127, var2);
    if (var3 === null) {
        return true;
    }
    field_6416.field_287.method_42();
    field_6416.field_287.method_3607(true, var3, var1);
};
// 831 obf: bootstrap.cbl._fqn._bel
ServerProt.field_229.handler = ServerProt.field_228.handler;

// 831 obf: bootstrap.cbl._fru._bel
ServerProt.field_253.handler = (arg0, arg1): void => {
    field_6416.field_2119.method_3608().method_3609();
};

// 831 obf: bootstrap.cbl._fjy._bel
ServerProt.field_120.handler = (arg0, arg1): void => {
    field_6416.field_2119.method_3610();
};

// 831 obf: bootstrap.cbl._fjw._bel
ServerProt.field_119.handler = (arg0, arg1): void => {
    field_6416.field_2119.method_3611();
};

// 831 obf: bootstrap.cbl._fjv._bel
ServerProt.field_118.handler = (arg0, arg1) => {
    field_6416.field_2119.method_3611();
    const var1 = field_6416.field_1946.method_3604();
    const var2 = var1.method_3296(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_6416.field_2119.method_3601();
    var3.method_1597(var2.id, var2.value);
    field_6416.field_2485.setVarClanTransmitted(var2.id);
};

// 831 obf: bootstrap.cbl._fjm._bel
ServerProt.field_111.handler = (arg0: Packet): void => {
    const var1 = arg0.method_289();
    const var2 = arg0.method_259();
    const var3 = arg0.method_258();
    const var4 = field_6416.field_2119.method_3292();
    const var5 = var4.method_3294(var3);
    const var6 = field_6416.field_2119.method_3569().method_2713();
    var6[var3].method_3284(var1);
    var6[var3].method_3285(var2);
    field_6416.field_2485.method_3603(var3);
};
