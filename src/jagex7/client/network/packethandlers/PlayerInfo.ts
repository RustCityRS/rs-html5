// 858 bootstrap.bpt (module 665)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CRC32 } from '../../../core/utils/CRC32';
import { AttackOption } from '../../minimenu/AttackOption';
export const PlayerInfo = {} as { init: typeof init };
let client;
const init = function (d) {
    client = d;
};
PlayerInfo.init = init;
ServerProt.LAST_LOGIN_INFO.handler = function (packet, size) {
    const h = packet.g4();
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        userDetails.member8093(h);
    }
};
ServerProt.PLAYER_INFO.handler = function (packet, size) {
    client.playerList.getPlayerInfo(packet, size);
};
ServerProt.SET_PLAYER_OP.handler = function (packet, size) {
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
ServerProt.UPDATE_RUNENERGY.handler = function (packet, size) {
    client.gameStateManager.member8672().member9735(packet.g1());
    client.transmissionManager.member9035();
};
ServerProt.UPDATE_RUNWEIGHT.handler = function (packet, size) {
    client.gameStateManager.member8672().member9736(packet.g2s());
    client.transmissionManager.member9035();
};
ServerProt.UPDATE_UID192.handler = function (packet, size) {
    const d = CRC32.crc32(packet, 0, 24);
    const g = packet.g4s();
    if (g === d) {
        packet.pos -= 28;
        client.getUID().setUID(packet);
        packet.pos += 4;
    }
};
ServerProt.SET_TARGET.handler = function (packet, size) {
    const userDetails = client.getUserDetails();
    const e = packet.g2s();
    if (userDetails !== undefined) {
        userDetails.member8104(e);
    }
};
ServerProt.REDUCE_ATTACK_PRIORITY.handler = function (packet, size) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        userDetails.member8105(AttackOption.byId[packet.g1()]);
    }
};
ServerProt.PLAYER_SNAPSHOT.handler = function (packet, size) {
    let e = packet.g1();
    e = -e - 2;
    const d = packet.g1s();
    client.getPlayerPreview(e, true).member7910(packet, d);
};
ServerProt.CLEAR_PLAYER_SNAPSHOT.handler = function (packet, size) {
    let d = packet.g1();
    d = -d - 2;
    client.removePlayerPreview(d);
};
ServerProt.UPDATE_DOB.handler = function (packet, size) {
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        userDetails.setDOB(packet.g3s());
        userDetails.setUnder13$0(packet.g1() === 1);
    }
};
