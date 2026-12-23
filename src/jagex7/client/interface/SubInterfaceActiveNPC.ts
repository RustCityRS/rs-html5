// 858 bootstrap.hn (module 735)
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { NPCList } from '../scene/NPCList';
import { SubInterface, type SubInterfaceOptions } from './SubInterface';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

interface ActiveNPCOptions extends SubInterfaceOptions {
    npc: number;
    npcList: typeof NPCList;
    scriptRunner: typeof ScriptRunner;
}

export class SubInterfaceActiveNPC extends SubInterface {
    private readonly npc: number;
    private readonly npcList: typeof NPCList;
    private readonly scriptRunner: typeof ScriptRunner;

    constructor(options: ActiveNPCOptions) {
        super(options);
        this.npc = options.npc;
        this.npcList = options.npcList;
        this.scriptRunner = options.scriptRunner;
    }

    member8685() {
        const h = this.npcList.getNPC(this.npc);
        if (h !== undefined) {
            this.scriptRunner.runTriggerPathingEntity(ClientTriggerType.IF_PROCESS_ACTIVE_NPC, this.getInterfaceID(), -1, h, this.npc);
            return true;
        }
        return false;
    }
}
