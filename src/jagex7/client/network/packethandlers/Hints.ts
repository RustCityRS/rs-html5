// 858 bootstrap.ni (module 534)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { HintArrowType } from '../../scene/HintArrowType';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from '../../../game/shared/movement/CoordFine';

ServerProt.HINT_ARROW.handler = (packet, size) => {
    const q = packet.g1();
    const s = q >> 5;
    let type = q & 31;
    if (client.hintArrowList.member8617(s)) {
        client.hintArrowList.remove(s);
    }
    if (type === HintArrowType.TARGET_NONE) {
        return false;
    }
    const o = HardCodedSprites.member6013(HardCodedSprites.member5998.member5995);
    if (o === null) {
        return true;
    }
    const t = packet.g1();
    if (t >= 0 && t < HardCodedSprites.member5998.member5995.member1288.length) {
        let entity = undefined;
        let coordFine = undefined;
        let blinkDuration = undefined;
        let d = undefined;
        let j = undefined;
        if (type === HintArrowType.TARGET_NPC || type === HintArrowType.TARGET_PLAYER) {
            entity = packet.g2();
            blinkDuration = packet.g2();
            packet.pos += 4;
        } else if (type >= 2 && type <= 6) {
            const level = packet.g1();
            let xxx = 0,
                zzz = 0;
            if (type === 2) {
                xxx = MapConstants.FINE_PER_TILE / 2;
                zzz = MapConstants.FINE_PER_TILE / 2;
            }
            if (type === 3) {
                xxx = 0;
                zzz = MapConstants.FINE_PER_TILE / 2;
            }
            if (type === 4) {
                xxx = MapConstants.FINE_PER_TILE;
                zzz = MapConstants.FINE_PER_TILE / 2;
            }
            if (type === 5) {
                xxx = MapConstants.FINE_PER_TILE / 2;
                zzz = 0;
            }
            if (type === 6) {
                xxx = MapConstants.FINE_PER_TILE / 2;
                zzz = MapConstants.FINE_PER_TILE;
            }
            type = HintArrowType.TARGET_COORD;
            xxx += packet.g2() * MapConstants.FINE_PER_TILE;
            zzz += packet.g2() * MapConstants.FINE_PER_TILE;
            let yyy = packet.g1() << MapConstants.TILE_BITS_SCALE;
            yyy *= 2;
            coordFine = new CoordFine({
                level,
                x: xxx,
                y: yyy,
                z: zzz
            });
            d = packet.g2();
        }
        j = packet.g4s();
        if (!client.hintArrowList.add(s, type, t, j, entity, blinkDuration, coordFine, d)) {
            return true;
        }
    }
    return false;
};
ServerProt.HINT_TRAIL.handler = (packet, size) => {
    const d = packet.g1();
    const h = packet.gSmart2or4null();
    if (h !== -1) {
        return client.hintTrailList.add(packet, d, h);
    } else if (client.hintTrailList.member8617(d)) {
        client.hintTrailList.remove(d);
    }
};
