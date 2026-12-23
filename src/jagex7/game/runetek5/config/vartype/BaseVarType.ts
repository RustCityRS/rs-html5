// 858 bootstrap.us (module 447)
import type { Packet, PacketLong } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

export interface BaseVarType {
    readonly serialID: number;
    decode(packet: Packet): number | string | PacketLong | CoordFine;
}

export const BaseVarType = {
    INTEGER: {
        serialID: 0,
        decode(packet: Packet) {
            return packet.g4s();
        }
    },
    LONG: {
        serialID: 1,
        decode(packet: Packet) {
            return packet.g8();
        }
    },
    STRING: {
        serialID: 2,
        decode(packet: Packet) {
            return packet.gjstr(true);
        }
    },
    COORDFINE: {
        serialID: 3,
        decode(packet: Packet) {
            return new CoordFine({
                packet: packet
            });
        }
    },
    getByID(id: number): BaseVarType | null {
        for (const entry of Object.values(BaseVarType)) {
            if (typeof entry === 'object' && entry.serialID === id) {
                return entry;
            }
        }
        return null;
    }
} as const;
