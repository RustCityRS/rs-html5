// 858 bootstrap.bqh (module 508)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { PlayerGroup } from '../../../game/runetek5/group/PlayerGroup';
import { PlayerGroupDelta } from '../../../game/runetek5/group/PlayerGroupDelta';

export class PlayerGroupManager {
    static member8327() {
        return group;
    }

    static reset() {
        group = undefined;
    }

    static member8328() {
        if (group === undefined) {
            return undefined;
        }
        return group.member8295();
    }
}
let group: PlayerGroup | undefined;
const groupTypes = {
    getVarBitTypeList() {
        return client.configProvider.getVarBitTypeList();
    },
    getVarPlayerTypeList() {
        return client.configProvider.getVarPlayerTypeList();
    },
    getVarPlayerGroupTypeList() {
        return client.configProvider.getVarPlayerGroupTypeList();
    },
    getSkillDefaults() {
        return client.gameStateManager.getSkillDefaults();
    }
};
ServerProt.PLAYER_GROUP_FULL.handler = (packet, size) => {
    client.transmissionManager.member8329();
    if (size === 0) {
        group = undefined;
    } else {
        const g = new PlayerGroup();
        if (!g.decode(packet, groupTypes)) {
            return true;
        }
        group = g;
    }
};
ServerProt.PLAYER_GROUP_DELTA.handler = (packet, size) => {
    client.transmissionManager.member8329();
    const h = new PlayerGroupDelta(packet, groupTypes);
    h.member8317(group);
};
ServerProt.PLAYER_GROUP_VARPS.handler = (packet, size) => {
    client.transmissionManager.member8330();
    const pos = packet.getPos();
    const e = packet.g2();
    const m = packet.g1() === 1;
    const h = group.member8302(e);
    let i = h.member2994();
    if (i === undefined || m) {
        h.member2997();
        i = h.member2994();
    }
    while (size - (packet.getPos() - pos) > 0) {
        const j = client.configProvider.getVarPlayerTypeList().decodeValue(packet);
        if (j === null) {
            return true;
        }
        i.member2921(j.id, j.value);
    }
};
