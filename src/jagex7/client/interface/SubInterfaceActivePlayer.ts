import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { SubInterface } from './SubInterface';

// 858 obf: bootstrap.bts.a
// 858 obf: bootstrap.bts
export const SubInterfaceActivePlayer = (arg0: {
    // 858 obf: bootstrap._cup
    player: number;
    // 858 obf: bootstrap._cod
    playerList: { getPlayer: (arg0: unknown) => unknown };
    // 858 obf: bootstrap._of
    scriptRunner: { runTriggerPathingEntity: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (SubInterface as ((arg0_2: typeof arg0) => SubInterface) & typeof SubInterface)(arg0);
    let var2: number;
    let var3: {
        // 858 obf: bootstrap._ips
        getPlayer: (arg0: unknown) => unknown;
    };
    let var4: {
        // 858 obf: bootstrap._su
        runTriggerPathingEntity: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: number) => void;
    };
    if (arg0.player !== undefined && arg0.playerList !== undefined && arg0.scriptRunner !== undefined) {
        var2 = arg0.player;
        var3 = arg0.playerList;
        var4 = arg0.scriptRunner;
    } else {
        throw new Error('914 ');
    }
    var1.method_2195 = (): boolean => {
        const var1_2 = var3.getPlayer(var2);
        if (var1_2 !== undefined) {
            var4.runTriggerPathingEntity(ClientTriggerType.IF_PROCESS_ACTIVE_PLAYER, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
