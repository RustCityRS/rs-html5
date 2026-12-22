// 858 bootstrap.bhn (module 733)
import { SubInterface } from './SubInterface';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
export function SubInterfaceActiveObj(c) {
    const g = SubInterface(c);
    let e;
    let coordFine;
    let h;
    let d;
    if (c.member7790 !== undefined && c.position !== undefined && c.objStackManager !== undefined && c.scriptRunner !== undefined) {
        e = c.member7790;
        coordFine = new CoordFine({
            level: c.position.level,
            x: c.position.x * MapConstants.FINE_PER_TILE,
            z: c.position.z * MapConstants.FINE_PER_TILE
        });
        h = c.objStackManager;
        d = c.scriptRunner;
    } else {
        throw new Error('1422 ');
    }
    g.member8685 = function () {
        const i = h.member8378(coordFine);
        if (i !== null && i.getLength() > 0) {
            d.member9646(ClientTriggerType.IF_PROCESS_ACTIVE_OBJ, g.getInterfaceID(), -1, i);
            return true;
        }
        return false;
    };
    c = undefined;
    return g;
}
