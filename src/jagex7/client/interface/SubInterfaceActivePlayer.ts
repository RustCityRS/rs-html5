// 858 bootstrap.bts (module 734)
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { PlayerList } from '../scene/PlayerList';
import { SubInterface, type SubInterfaceOptions } from './SubInterface';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

interface ActivePlayerOptions extends SubInterfaceOptions {
    player: number;
    playerList: typeof PlayerList;
    scriptRunner: typeof ScriptRunner;
}

export class SubInterfaceActivePlayer extends SubInterface {
    private readonly player: number;
    private readonly playerList: typeof PlayerList;
    private readonly scriptRunner: typeof ScriptRunner;

    constructor(options: ActivePlayerOptions) {
        super(options);
        this.player = options.player;
        this.playerList = options.playerList;
        this.scriptRunner = options.scriptRunner;
    }

    member8685() {
        const h = this.playerList.getPlayer(this.player);
        if (h !== undefined) {
            this.scriptRunner.runTriggerPathingEntity(
                ClientTriggerType.IF_PROCESS_ACTIVE_PLAYER,
                this.getInterfaceID(),
                -1,
                h,
                this.player
            );
            return true;
        }
        return false;
    }
}
