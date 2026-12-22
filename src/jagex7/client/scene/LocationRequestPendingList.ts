// 858 bootstrap.bwj (module 749)
import { SceneRequestList } from './SceneRequestList';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { MapConstants } from '../../constants/MapConstants';
import type { ChangeLocationRequest } from '../../game/runetek5/scene/ChangeLocationRequest';
export function LocationRequestPendingList(_client) {
    const ChangeLocationRequestManager = SceneRequestList({
        client: _client
    });
    const client = _client;
    const coordFine = new CoordFine();
    const requests: ReturnType<typeof ChangeLocationRequest>[] = [];
    ChangeLocationRequestManager.mainLogic = function () {
        const world = client.sceneManager.getActiveWorld();
        if (world === null) {
            return;
        }
        for (let i = 0; i < requests.length; i++) {
            const request = requests[i];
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
                requests.splice(i, 1);
                i--;
            } else {
                coordFine.position[0] = tileX * MapConstants.FINE_PER_TILE;
                coordFine.position[2] = tileZ * MapConstants.FINE_PER_TILE;
                if (!ChangeLocationRequestManager.member4472().member4421 && !ChangeLocationRequestManager.member8375(coordFine)) {
                    requests.splice(i, 1);
                    i--;
                }
            }
        }
    };
    const addRequest = function (request: ReturnType<typeof ChangeLocationRequest>) {
        if (request.applyToLocationContainer === undefined) {
            throw new Error('1319 ');
        }
        requests.push(request);
    };
    return Object.assign(ChangeLocationRequestManager, { addRequest });
}
