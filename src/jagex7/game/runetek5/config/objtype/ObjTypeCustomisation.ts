// 858 bootstrap.bka (module 482)
import type { Packet } from '../../../../bytepacking/Packet';
import type { ObjType } from './ObjType';
import type { ObjWearModels } from './ObjWearModels';

const BODY = 1;
const HEAD = 2;
const RECOLOUR = 4;
const RETEXTURE = 8;

// Each nibble selects a destination slot. Slot 15 consumes no value.
function readOverrides(packet: Packet, dest: number[], slots: number, count: number): void {
    for (let i = 0; i < count; i++, slots >>>= 4) {
        const slot = slots & 15;
        if (slot !== 15) {
            dest[slot] = packet.g2();
        }
    }
}

function sameValues(a: number[] | null, b: number[] | null): boolean {
    if (a === null || b === null) {
        return a === b;
    }
    if (a.length !== b.length) {
        return false;
    }
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
            return false;
        }
    }
    return true;
}

export class ObjTypeCustomisation {
    readonly maleWear: ObjWearModels;
    readonly femaleWear: ObjWearModels;
    readonly recolourDest: number[] | null;
    readonly retextureDest: number[] | null;

    constructor(obj: ObjType, packet: Packet) {
        const male = (this.maleWear = obj.getWear(false).clone());
        const female = (this.femaleWear = obj.getWear(true).clone());
        this.recolourDest = obj.recolourDest?.slice() ?? null;
        this.retextureDest = obj.retextureDest?.slice() ?? null;

        const flags = packet.g1();
        if (flags & BODY) {
            male.wear1 = packet.gSmart2or4null();
            female.wear1 = packet.gSmart2or4null();
            if (male.wear2 !== -1 || female.wear2 !== -1) {
                male.wear2 = packet.gSmart2or4null();
                female.wear2 = packet.gSmart2or4null();
            }
            if (male.wear3 !== -1 || female.wear3 !== -1) {
                male.wear3 = packet.gSmart2or4null();
                female.wear3 = packet.gSmart2or4null();
            }
        }
        if (flags & HEAD) {
            male.head1 = packet.gSmart2or4null();
            female.head1 = packet.gSmart2or4null();
            if (male.head2 !== -1 || female.head2 !== -1) {
                male.head2 = packet.gSmart2or4null();
                female.head2 = packet.gSmart2or4null();
            }
        }
        if (flags & RECOLOUR) {
            readOverrides(packet, this.recolourDest, packet.g2(), 4);
        }
        if (flags & RETEXTURE) {
            readOverrides(packet, this.retextureDest, packet.g1(), 2);
        }
    }

    equals(other: ObjTypeCustomisation | null | undefined): boolean {
        return (
            other != null &&
            this.maleWear.equals(other.maleWear) &&
            this.femaleWear.equals(other.femaleWear) &&
            sameValues(this.recolourDest, other.recolourDest) &&
            sameValues(this.retextureDest, other.retextureDest)
        );
    }
}
