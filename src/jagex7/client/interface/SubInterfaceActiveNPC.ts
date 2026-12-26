import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { SubInterface } from './SubInterface';

// 858 obf: bootstrap.hn.a
// 858 obf: bootstrap.hn
export const SubInterfaceActiveNPC = (arg0: {
    // 858 obf: bootstrap._ob
    npc: number;
    // 858 obf: bootstrap._od
    npcList: { getNPC: (arg0: unknown) => unknown };
    // 858 obf: bootstrap._of
    scriptRunner: { runTriggerPathingEntity: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (SubInterface as ((arg0_2: typeof arg0) => SubInterface) & typeof SubInterface)(arg0);
    let var2: number;
    let var3: {
        // 858 obf: bootstrap._cuu
        getNPC: (arg0: unknown) => unknown;
    };
    let var4: {
        // 858 obf: bootstrap._su
        runTriggerPathingEntity: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number) => void;
    };
    if (arg0.npc !== undefined && arg0.npcList !== undefined && arg0.scriptRunner !== undefined) {
        var2 = arg0.npc;
        var3 = arg0.npcList;
        var4 = arg0.scriptRunner;
    } else {
        throw new Error('866 ');
    }
    var1.method_2195 = (): boolean => {
        const var1_2 = var3.getNPC(var2);
        if (var1_2 !== undefined) {
            var4.runTriggerPathingEntity(ClientTriggerType.IF_PROCESS_ACTIVE_NPC, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
