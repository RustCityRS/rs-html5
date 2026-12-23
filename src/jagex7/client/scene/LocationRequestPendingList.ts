// 858 bootstrap.bwj (module 749)
import type { Client } from '../../../Client';
import { SceneRequestList } from './SceneRequestList';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { MapConstants } from '../../constants/MapConstants';
import type { ChangeLocationRequest } from '../../game/runetek5/scene/ChangeLocationRequest';

export class LocationRequestPendingList extends SceneRequestList {
    private readonly coordFine = new CoordFine();
    private readonly pending: ChangeLocationRequest[] = [];

    constructor(private readonly gameClient: typeof Client) {
        super({ client: gameClient });
    }

    mainLogic() {
        const world = this.gameClient.sceneManager.getActiveWorld();
        if (world === null) {
            return;
        }
        for (let i = 0; i < this.pending.length; i++) {
            const request = this.pending[i];
            const tileX = request.getTileX();
            const tileZ = request.getTileZ();
            const square = world.getSquare(
                Math.floor(tileX / MapConstants.TILES_PER_SQUARE),
                Math.floor(tileZ / MapConstants.TILES_PER_SQUARE)
            );
            let container = null;
            if (square !== undefined) {
                container = square.getLocationContainer(tileX % MapConstants.TILES_PER_SQUARE, tileZ % MapConstants.TILES_PER_SQUARE);
            }
            if (container !== null && container.member4455()) {
                request.applyToLocationContainer(container);
                this.pending.splice(i, 1);
                i--;
            } else {
                this.coordFine.position[0] = tileX * MapConstants.FINE_PER_TILE;
                this.coordFine.position[2] = tileZ * MapConstants.FINE_PER_TILE;
                if (!this.member4472().member4421 && !this.member8375(this.coordFine)) {
                    this.pending.splice(i, 1);
                    i--;
                }
            }
        }
    }

    addRequest(request: ChangeLocationRequest) {
        this.pending.push(request);
    }
}
