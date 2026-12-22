// 858 bootstrap.us (module 447)
import { CoordFine } from '../../../shared/movement/CoordFine';
const BaseVarTypeEntries = {
    INTEGER: {
        serialID: 0,
        decode: function (packet) {
            return packet.g4s();
        }
    },
    LONG: {
        serialID: 1,
        decode: function (packet) {
            return packet.g8();
        }
    },
    STRING: {
        serialID: 2,
        decode: function (packet) {
            return packet.gjstr(true);
        }
    },
    COORDFINE: {
        serialID: 3,
        decode: function (packet) {
            return new CoordFine({
                packet: packet
            });
        }
    }
};
export const BaseVarType = BaseVarTypeEntries as typeof BaseVarTypeEntries & { getByID: (e?: any) => any };
BaseVarType.getByID = function (e) {
    for (let c in BaseVarType) {
        const d = BaseVarType[c];
        if (d.serialID === e) {
            return d;
        }
    }
    return null;
};
const b = BaseVarType.getByID;
