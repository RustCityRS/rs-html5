import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { TransmissionManager } from '../TransmissionManager';
import type { SkillDefaults } from '../../../game/runetek5/config/defaults/SkillDefaults';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import type { Packet } from '../../../bytepacking/Packet';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.btz.a
let field_4974: {
    // 858 obf: bootstrap._qe
    getVarValueProvider: () => PlayerVarDomain | null;
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._cny
    delayedStateChange: {
        incrementVerifyID: () => void;
        method_2576: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_2784: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_2577: (arg0: boolean, arg1: unknown, arg2: string) => void;
    };
    // 858 obf: bootstrap._bxu
    field_1434: {
        method_2603: () => { method_2785: () => void };
        method_2786: () => void;
        method_2787: () => void;
        method_2574: () => { method_641: (arg0: number, arg1: unknown) => void };
        getSkillDefaults: () => SkillDefaults;
        getPlayerStats: () => { getPlayerStatList: () => PlayerStat[] };
    };
};
// 858 obf: bootstrap.btz.c
let field_4975:
    | {
          // 858 obf: bootstrap._bff
          reset: () => void;

          // 858 obf: bootstrap._lon
          setVarValueFromServer: (arg0: unknown, arg1: number) => void;

          // 858 obf: bootstrap._los
          setVarBitValueFromServer: (arg0: unknown, arg1: number) => void;
      }
    | undefined = undefined;

// 858 obf: bootstrap.btz.b
// 858 obf: bootstrap.btz
export class Variables {
    private constructor() {}

    // 858 obf: bootstrap.btz._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._qe
        getVarValueProvider: () => PlayerVarDomain | null;
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._cny
        delayedStateChange: {
            incrementVerifyID: () => void;
            method_2576: (arg0: boolean, arg1: unknown, arg2: number) => void;
            method_2784: (arg0: boolean, arg1: unknown, arg2: number) => void;
            method_2577: (arg0: boolean, arg1: unknown, arg2: string) => void;
        };
        // 858 obf: bootstrap._bxu
        field_1434: {
            method_2603: () => { method_2785: () => void };
            method_2786: () => void;
            method_2787: () => void;
            method_2574: () => { method_641: (arg0: number, arg1: unknown) => void };
            getSkillDefaults: () => SkillDefaults;
            getPlayerStats: () => { getPlayerStatList: () => PlayerStat[] };
        };
    }): void {
        field_4974 = arg0;
    }
}

// 858 obf: bootstrap.bih._fhg._bec
ServerProt.RESET_CLIENT_VARCACHE.handler = (arg0, arg1): void => {
    if (field_4975 === undefined) {
        field_4975 = field_4974.getVarValueProvider() as
            | {
                  // 858 obf: bootstrap._bff
                  reset: () => void;

                  // 858 obf: bootstrap._lon
                  setVarValueFromServer: (arg0: unknown, arg1: number) => void;

                  // 858 obf: bootstrap._los
                  setVarBitValueFromServer: (arg0: unknown, arg1: number) => void;
              }
            | undefined;
    }
    field_4975!.reset();
    field_4974.transmissionManager.method_2379();
};

// 858 obf: bootstrap.bih._ffv._bec
ServerProt.VARP_SMALL.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g2_alt1();
    const var2 = arg0.g1s_alt3();
    const var3 = field_4974.configProvider.getVarType(VarDomainType.PLAYER, var1);
    if (var3 === null) {
        return true;
    } else {
        field_4975!.setVarValueFromServer(var3, var2);
    }
};

// 858 obf: bootstrap.bih._ffw._bec
ServerProt.VARP_LARGE.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g2_alt3();
    const var2 = arg0.g4s_alt3();
    const var3 = field_4974.configProvider.getVarType(VarDomainType.PLAYER, var1);
    if (var3 === null) {
        return true;
    } else {
        field_4975!.setVarValueFromServer(var3, var2);
    }
};

// 858 obf: bootstrap.bih._fma._bec
ServerProt.VARBIT_SMALL.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1_alt2();
    const var2 = arg0.g2_alt2();
    const var3 = field_4974.configProvider.getVarBitType(var2);
    if (var3 === null) {
        return true;
    } else {
        field_4975!.setVarBitValueFromServer(var3, var1);
    }
};

// 858 obf: bootstrap.bih._fmb._bec
ServerProt.VARBIT_LARGE.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g2_alt1();
    const var2 = arg0.g4s_alt1();
    const var3 = field_4974.configProvider.getVarBitType(var1);
    if (var3 === null) {
        return true;
    } else {
        field_4975!.setVarBitValueFromServer(var3, var2);
    }
};

// 858 obf: bootstrap.bih._fmd._bec
ServerProt.CLIENT_SETVARC_SMALL.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1s();
    const var2 = arg0.g2_alt2();
    const var3 = field_4974.configProvider.getVarType(VarDomainType.CLIENT, var2);
    if (var3 === null) {
        return true;
    }
    field_4974.delayedStateChange.incrementVerifyID();
    field_4974.delayedStateChange.method_2576(true, var3, var1);
};

// 858 obf: bootstrap.bih._fmf._bec
ServerProt.CLIENT_SETVARC_LARGE.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g2();
    const var2 = arg0.g4s_alt2();
    const var3 = field_4974.configProvider.getVarType(VarDomainType.CLIENT, var1);
    if (var3 === null) {
        return true;
    }
    field_4974.delayedStateChange.incrementVerifyID();
    field_4974.delayedStateChange.method_2576(true, var3, var2);
};

// 858 obf: bootstrap.bih._fmg._bec
ServerProt.CLIENT_SETVARCBIT_SMALL.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g2();
    const var2 = arg0.g1s_alt3();
    const var3 = field_4974.configProvider.getVarBitType(var1);
    if (var3 === null) {
        return true;
    }
    field_4974.delayedStateChange.incrementVerifyID();
    field_4974.delayedStateChange.method_2784(true, var3, var2);
};

// 858 obf: bootstrap.bih._fmh._bec
ServerProt.CLIENT_SETVARCBIT_LARGE.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4s_alt3();
    const var2 = arg0.g2();
    const var3 = field_4974.configProvider.getVarBitType(var2);
    if (var3 === null) {
        return true;
    }
    field_4974.delayedStateChange.incrementVerifyID();
    field_4974.delayedStateChange.method_2784(true, var3, var1);
};

// 858 obf: bootstrap.bih._fmi._bec
ServerProt.CLIENT_SETVARCSTR_SMALL.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.gjstr(false);
    const var2 = arg0.g2_alt3();
    const var3 = field_4974.configProvider.getVarType(VarDomainType.CLIENT, var2);
    if (var3 === null) {
        return true;
    }
    field_4974.delayedStateChange.incrementVerifyID();
    field_4974.delayedStateChange.method_2577(true, var3, var1);
};
// 858 obf: bootstrap.bih._fmk._bec
ServerProt.CLIENT_SETVARCSTR_LARGE.handler = ServerProt.CLIENT_SETVARCSTR_SMALL.handler;

// 858 obf: bootstrap.bih._fnw._bec
ServerProt.STORE_SERVERPERM_VARCS_ACK.handler = (arg0, arg1): void => {
    field_4974.field_1434.method_2603().method_2785();
};

// 858 obf: bootstrap.bih._fgb._bec
ServerProt.VARCLAN_DISABLE.handler = (arg0, arg1): void => {
    field_4974.field_1434.method_2786();
};

// 858 obf: bootstrap.bih._fga._bec
ServerProt.VARCLAN_ENABLE.handler = (arg0, arg1): void => {
    field_4974.field_1434.method_2787();
};

// 858 obf: bootstrap.bih._ffy._bec
ServerProt.VARCLAN.handler = (arg0, arg1) => {
    field_4974.field_1434.method_2787();
    const var1 = field_4974.configProvider.getVarClanTypeList();
    const var2 = var1.method_645(arg0);
    if (var2 === null) {
        return true;
    }
    const var3 = field_4974.field_1434.method_2574();
    var3.method_641(var2.id, var2.value);
    field_4974.transmissionManager.setVarClanTransmitted(var2.id);
};

// 858 obf: bootstrap.bih._ffp._bec
ServerProt.UPDATE_STAT.handler = (arg0: Packet): void => {
    const var1 = arg0.g4s_alt1();
    const var2 = arg0.g1_alt3();
    const var3 = field_4974.field_1434.getSkillDefaults();
    const var4 = var3.getSkill(var2);
    const var5 = arg0.g1_alt2();
    const var6 = field_4974.field_1434.getPlayerStats().getPlayerStatList();
    var6[var2].setXP(var1);
    var6[var2].setCurrentLevel(var5);
    field_4974.transmissionManager.method_2386(var2);
};
