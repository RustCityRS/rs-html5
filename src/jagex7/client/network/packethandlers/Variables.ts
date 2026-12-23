// 858 bootstrap.btz (module 732)
import { client } from '../PacketContext';
import type { PlayerVarDomain } from '../../../game/runetek5/config/vartype/PlayerVarDomain';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';

let varValueProvider: PlayerVarDomain | null | undefined;

ServerProt.RESET_CLIENT_VARCACHE.handler = (packet, size) => {
    if (varValueProvider === undefined) {
        varValueProvider = client.getVarValueProvider();
    }
    varValueProvider.reset();
    client.transmissionManager.invalidateAllVars();
};
ServerProt.VARP_SMALL.handler = (packet, size) => {
    const e = packet.g2_alt2();
    const i = packet.g1s_alt1();
    const varType = client.configProvider.getVarType(VarDomainType.PLAYER, e);
    if (varType === null) {
        return true;
    } else {
        varValueProvider.setVarValueFromServer(varType, i);
    }
};
ServerProt.VARP_LARGE.handler = (packet, size) => {
    const i = packet.g4s_alt1();
    const e = packet.g2_alt2();
    const varType = client.configProvider.getVarType(VarDomainType.PLAYER, e);
    if (varType === null) {
        return true;
    } else {
        varValueProvider.setVarValueFromServer(varType, i);
    }
};
ServerProt.VARBIT_SMALL.handler = (packet, size) => {
    const i = packet.g1_alt3();
    const e = packet.g2_alt2();
    const varBitType = client.configProvider.getVarBitType(e);
    if (varBitType === null) {
        return true;
    } else {
        varValueProvider.setVarBitValueFromServer(varBitType, i);
    }
};
ServerProt.VARBIT_LARGE.handler = (packet, size) => {
    const i = packet.g4s_alt1();
    const e = packet.g2_alt3();
    const varBitType = client.configProvider.getVarBitType(e);
    if (varBitType === null) {
        return true;
    } else {
        varValueProvider.setVarBitValueFromServer(varBitType, i);
    }
};
ServerProt.CLIENT_SETVARC_SMALL.handler = (packet, size) => {
    const e = packet.g2();
    const i = packet.g1s_alt3();
    const varType = client.configProvider.getVarType(VarDomainType.CLIENT, e);
    if (varType === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setVarcInt(true, varType, i);
};
ServerProt.CLIENT_SETVARC_LARGE.handler = (packet, size) => {
    const i = packet.g4s_alt1();
    const e = packet.g2_alt1();
    const varType = client.configProvider.getVarType(VarDomainType.CLIENT, e);
    if (varType === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setVarcInt(true, varType, i);
};
ServerProt.CLIENT_SETVARCBIT_SMALL.handler = (packet, size) => {
    const e = packet.g2_alt3();
    const i = packet.g1s_alt3();
    const varBitType = client.configProvider.getVarBitType(e);
    if (varBitType === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setVarBit(true, varBitType, i);
};
ServerProt.CLIENT_SETVARCBIT_LARGE.handler = (packet, size) => {
    const i = packet.g4s_alt3();
    const e = packet.g2_alt2();
    const varBitType = client.configProvider.getVarBitType(e);
    if (varBitType === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setVarBit(true, varBitType, i);
};
ServerProt.CLIENT_SETVARCSTR_SMALL.handler = (packet, size) => {
    const h = packet.gjstr(false);
    const e = packet.g2_alt3();
    const varType = client.configProvider.getVarType(VarDomainType.CLIENT, e);
    if (varType === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setVarcString(true, varType, h);
};
ServerProt.CLIENT_SETVARCSTR_LARGE.handler = ServerProt.CLIENT_SETVARCSTR_SMALL.handler;
ServerProt.STORE_SERVERPERM_VARCS_ACK.handler = (packet, size) => {
    client.gameStateManager.member9649().member10088();
};
ServerProt.VARCLAN_DISABLE.handler = (packet, size) => {
    client.gameStateManager.member10089();
};
ServerProt.VARCLAN_ENABLE.handler = (packet, size) => {
    client.gameStateManager.member10090();
};
ServerProt.VARCLAN.handler = (packet, size) => {
    client.gameStateManager.member10090();
    const varClanTypeList = client.configProvider.getVarClanTypeList();
    const h = varClanTypeList.decodeValue(packet);
    if (h === null) {
        return true;
    }
    const e = client.gameStateManager.member9488();
    e.setVariable(h.id, h.value);
    client.transmissionManager.setVarClanTransmitted(h.id);
};
ServerProt.UPDATE_STAT.handler = (packet) => {
    const h = packet.g1();
    const k = packet.g1_alt1();
    const i = packet.g4s_alt2();
    const g = client.gameStateManager.member8672().getStats();
    g[h].member2976(i);
    g[h].setLevel(k);
    client.transmissionManager.setStatTransmitted(h);
};
