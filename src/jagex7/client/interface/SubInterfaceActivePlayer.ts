// 858 bootstrap.bts (module 734)
import { SubInterface } from './SubInterface';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
export function SubInterfaceActivePlayer(d) {
    const g = SubInterface(d);
    let player;
    let b;
    let e;
    if (d.player !== undefined && d.playerList !== undefined && d.scriptRunner !== undefined) {
        player = d.player;
        b = d.playerList;
        e = d.scriptRunner;
    } else {
        throw new Error('914 ');
    }
    g.member8685 = function () {
        const h = b.getPlayer(player);
        if (h !== undefined) {
            e.runTriggerPathingEntity(ClientTriggerType.IF_PROCESS_ACTIVE_PLAYER, g.getInterfaceID(), -1, h, player);
            return true;
        }
        return false;
    };
    d = undefined;
    return g;
}
