// 858 bootstrap.vm (module 697)
import { SubInterface } from './SubInterface';
import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
export function SubInterfaceActiveLoc(k) {
    const h = SubInterface(k);
    let b;
    let i;
    let g;
    let d;
    let c;
    let e;
    let j;
    if (k.member9878 !== undefined && k.sceneManager !== undefined && k.scriptRunner !== undefined) {
        b = k.member9878;
        e = k.sceneManager;
        j = k.scriptRunner;
        i = Math.floor(b.getTileX() / MapConstants.TILES_PER_SQUARE);
        g = Math.floor(b.getTileZ() / MapConstants.TILES_PER_SQUARE);
        d = b.getTileX() % MapConstants.TILES_PER_SQUARE;
        c = b.getTileZ() % MapConstants.TILES_PER_SQUARE;
    } else {
        throw new Error('1556 ');
    }
    h.member8685 = function () {
        const activeWorld = e.getActiveWorld();
        if (activeWorld !== null) {
            const square = activeWorld.getSquare(i, g);
            if (square !== undefined) {
                const locationContainer = square.getLocationContainer(d, c);
                if (locationContainer !== undefined && locationContainer !== null) {
                    const o = locationContainer.findRequestLocation(b);
                    if (o !== null) {
                        j.member9645(ClientTriggerType.IF_PROCESS_ACTIVE_LOC, h.getInterfaceID(), -1, o);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    k = undefined;
    return h;
}
