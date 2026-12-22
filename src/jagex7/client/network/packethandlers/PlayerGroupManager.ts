// 858 bootstrap.bqh (module 508)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { PlayerGroup } from '../../../game/runetek5/group/PlayerGroup';
import { PlayerGroupDelta } from '../../../game/runetek5/group/PlayerGroupDelta';
export class PlayerGroupManager {
    static member8327() {
        return d;
    }
    static init(e) {
        a = e;
        c = {
            getVarPlayerTypeList: function () {
                return a.configProvider.getVarPlayerTypeList();
            },
            getVarPlayerGroupTypeList: function () {
                return a.configProvider.getVarPlayerGroupTypeList();
            },
            getSkillDefaults: function () {
                return a.gameStateManager.getSkillDefaults();
            }
        };
    }
    static reset() {
        d = undefined;
    }
    static member8328() {
        if (d === undefined) {
            return undefined;
        }
        return d.member8295();
    }
}
var d;
var a;
let c;
ServerProt.PLAYER_GROUP_FULL.handler = function (packet, size) {
    a.transmissionManager.member8329();
    if (size === 0) {
        d = undefined;
    } else {
        const g = PlayerGroup();
        if (!g.decode(packet, c)) {
            return true;
        }
        d = g;
    }
};
ServerProt.PLAYER_GROUP_DELTA.handler = function (packet, size) {
    a.transmissionManager.member8329();
    const h = PlayerGroupDelta(packet, c);
    h.member8317(d);
};
ServerProt.PLAYER_GROUP_VARPS.handler = function (packet, size) {
    a.transmissionManager.member8330();
    const pos = packet.getPos();
    const e = packet.g2();
    const m = packet.g1() === 1;
    const h = d.member8302(e);
    let i = h.member2994();
    if (i === undefined || m) {
        h.member2997();
        i = h.member2994();
    }
    while (size - (packet.getPos() - pos) > 0) {
        const j = a.configProvider.getVarPlayerTypeList().member3000(packet);
        if (j === null) {
            return true;
        }
        i.member2921(j.id, j.value);
    }
};
