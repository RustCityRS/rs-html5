// 858 bootstrap.vm (module 697)
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { ChangeLocationRequest } from '../../game/runetek5/scene/ChangeLocationRequest';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { SubInterface, type SubInterfaceOptions } from './SubInterface';
import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

interface ActiveLocOptions extends SubInterfaceOptions {
    member9878: ChangeLocationRequest;
    sceneManager: typeof SceneManager;
    scriptRunner: typeof ScriptRunner;
}

export class SubInterfaceActiveLoc extends SubInterface {
    private readonly location: ChangeLocationRequest;
    private readonly squareX: number;
    private readonly squareZ: number;
    private readonly tileX: number;
    private readonly tileZ: number;
    private readonly sceneManager: typeof SceneManager;
    private readonly scriptRunner: typeof ScriptRunner;

    constructor(options: ActiveLocOptions) {
        super(options);
        this.location = options.member9878;
        this.sceneManager = options.sceneManager;
        this.scriptRunner = options.scriptRunner;
        this.squareX = Math.floor(this.location.getTileX() / MapConstants.TILES_PER_SQUARE);
        this.squareZ = Math.floor(this.location.getTileZ() / MapConstants.TILES_PER_SQUARE);
        this.tileX = this.location.getTileX() % MapConstants.TILES_PER_SQUARE;
        this.tileZ = this.location.getTileZ() % MapConstants.TILES_PER_SQUARE;
    }

    member8685() {
        const activeWorld = this.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            const square = activeWorld.getSquare(this.squareX, this.squareZ);
            if (square !== undefined) {
                const locationContainer = square.getLocationContainer(this.tileX, this.tileZ);
                if (locationContainer !== undefined && locationContainer !== null) {
                    const o = locationContainer.findRequestLocation(this.location);
                    if (o !== null) {
                        this.scriptRunner.member9645(ClientTriggerType.IF_PROCESS_ACTIVE_LOC, this.getInterfaceID(), -1, o);
                        return true;
                    }
                }
            }
        }
        return false;
    }
}
