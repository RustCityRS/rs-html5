// 858 bootstrap.bci (module 678)
import type { ServerProt } from './ServerProt';

/** Submessages within UPDATE_ZONE_PARTIAL_ENCLOSED use a separate ID space. */
export type ZoneProt = ServerProt;

function message(protID: number, protSize: number): ZoneProt {
    return { protID, protSize };
}

const messages = {
    LOC_ADD_CHANGE: message(8, 6),
    LOC_DEL: message(11, 2),
    LOC_CUSTOMISE: message(1, -1),
    LOC_ANIM: message(12, 7),
    OBJ_ADD: message(4, 5),
    OBJ_DEL: message(10, 3),
    MAP_PROJANIM: message(7, 18),
    MAP_ANIM: message(13, 10),
    OBJ_REVEAL: message(2, 7),
    OBJ_COUNT: message(9, 7),
    SOUND_AREA: message(5, 8),
    SOUND_VORBIS_AREA: message(0, 9),
    MAP_PROJANIM_HALFSQ: message(3, 21),
    LOC_PREFETCH: message(6, 5),
    TEXT_COORD: message(14, -1)
};

const byId = new Array<ZoneProt>(15);
const namesById = new Array<string>(15);
for (const [name, message] of Object.entries(messages)) {
    byId[message.protID] = message;
    namesById[message.protID] = name;
}

export const ZoneProt = Object.assign(messages, { byId, namesById });
