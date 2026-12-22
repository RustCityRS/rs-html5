// 858 bootstrap.hn (module 735)
import { SubInterface } from './SubInterface';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
export function SubInterfaceActiveNPC(b) {
    const e = SubInterface(b);
    let npc;
    let d;
    let c;
    if (b.npc !== undefined && b.npcList !== undefined && b.scriptRunner !== undefined) {
        npc = b.npc;
        d = b.npcList;
        c = b.scriptRunner;
    } else {
        throw new Error('866 ');
    }
    e.member8685 = function () {
        const h = d.getNPC(npc);
        if (h !== undefined) {
            c.runTriggerPathingEntity(ClientTriggerType.IF_PROCESS_ACTIVE_NPC, e.getInterfaceID(), -1, h, npc);
            return true;
        }
        return false;
    };
    b = undefined;
    return e;
}
