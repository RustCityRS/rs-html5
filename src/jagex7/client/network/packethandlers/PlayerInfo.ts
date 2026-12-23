// 858 bootstrap.bpt (module 665)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CRC32 } from '../../../core/utils/CRC32';
import { AttackOption } from '../../minimenu/AttackOption';

ServerProt.LAST_LOGIN_INFO.handler = (packet, size) => {
    const h = packet.g4();
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        userDetails.member8093(h);
    }
};
ServerProt.PLAYER_INFO.handler = (packet, size) => {
    client.playerList.getPlayerInfo(packet, size);
};
ServerProt.SET_PLAYER_OP.handler = (packet, size) => {
    let e = packet.gjstr();
    const d = packet.g1_alt3();
    let i = packet.g2_alt1();
    if (i == 65535) {
        i = -1;
    }
    const g = packet.g1_alt1();
    if (d >= 1 && d <= client.miniMenu.member9720) {
        if (e === 'null') {
            e = null;
        }
        client.miniMenu.member9721(d, e, i, g === 0);
    }
};
ServerProt.UPDATE_RUNENERGY.handler = (packet, size) => {
    client.gameStateManager.member8672().member9735(packet.g1());
    client.transmissionManager.setMiscTransmitted();
};
ServerProt.UPDATE_RUNWEIGHT.handler = (packet, size) => {
    client.gameStateManager.member8672().member9736(packet.g2s());
    client.transmissionManager.setMiscTransmitted();
};
ServerProt.UPDATE_UID192.handler = (packet, size) => {
    const d = CRC32.crc32(packet, 0, 24);
    const g = packet.g4s();
    if (g === d) {
        packet.pos -= 28;
        client.getUID().setUID(packet);
        packet.pos += 4;
    }
};
ServerProt.SET_TARGET.handler = (packet, size) => {
    const userDetails = client.getUserDetails();
    const e = packet.g2s();
    if (userDetails !== undefined) {
        userDetails.member8104(e);
    }
};
ServerProt.REDUCE_ATTACK_PRIORITY.handler = (packet, size) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        userDetails.setAttackOption(AttackOption.byId[packet.g1()]);
    }
};
ServerProt.PLAYER_SNAPSHOT.handler = (packet, size) => {
    let e = packet.g1();
    e = -e - 2;
    const d = packet.g1s();
    client.getPlayerPreview(e, true).member7910(packet, d);
};
ServerProt.CLEAR_PLAYER_SNAPSHOT.handler = (packet, size) => {
    let d = packet.g1();
    d = -d - 2;
    client.removePlayerPreview(d);
};
ServerProt.UPDATE_DOB.handler = (packet, size) => {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        userDetails.setDOB(packet.g3s());
        userDetails.setUnder13$0(packet.g1() === 1);
    }
};
