// 858 bootstrap.bhn (module 733)
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { CoordGrid } from '../../game/shared/movement/CoordGrid';
import type { ObjStackList } from '../scene/ObjStackList';
import { SubInterface, type SubInterfaceOptions } from './SubInterface';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

interface ActiveObjOptions extends SubInterfaceOptions {
    member7790: number;
    position: CoordGrid;
    objStackManager: ObjStackList;
    scriptRunner: typeof ScriptRunner;
}

export class SubInterfaceActiveObj extends SubInterface {
    private readonly objId: number;
    private readonly coordFine: CoordFine;
    private readonly objStackManager: ObjStackList;
    private readonly scriptRunner: typeof ScriptRunner;

    constructor(options: ActiveObjOptions) {
        super(options);
        this.objId = options.member7790;
        this.coordFine = new CoordFine({
            level: options.position.level,
            x: options.position.x * MapConstants.FINE_PER_TILE,
            z: options.position.z * MapConstants.FINE_PER_TILE
        });
        this.objStackManager = options.objStackManager;
        this.scriptRunner = options.scriptRunner;
    }

    member8685() {
        const i = this.objStackManager.member8378(this.coordFine);
        if (i !== null && i.getLength() > 0) {
            this.scriptRunner.member9646(ClientTriggerType.IF_PROCESS_ACTIVE_OBJ, this.getInterfaceID(), -1, i);
            return true;
        }
        return false;
    }
}
