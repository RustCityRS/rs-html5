// 858 bootstrap.bmt (module 765)
import type { Packet } from '../../../../bytepacking/Packet';

function readSlots(packet: Packet): number[] {
    const slots = new Array<number>(packet.g1());
    for (let slot = 0; slot < slots.length; slot++) {
        slots[slot] = packet.g1();
    }
    return slots;
}

export class WearposDefaults {
    readonly customisable = 0;
    readonly hidden = 1;
    readonly fixed = 2;

    readonly wearposTypes: number[] | null = null;
    readonly slotMapping: number[] | null = null;
    readonly replaceHeldLeftWearPos: number = -1;
    readonly replaceHeldRightWearPos: number = -1;
    readonly replaceHeldLeftResetWearPos: number[] | null = null;
    readonly replaceHeldRightResetWearPos: number[] | null = null;

    constructor(packet: Packet) {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === 1) {
                this.wearposTypes = readSlots(packet);
            } else if (opcode === 3) {
                this.replaceHeldLeftWearPos = packet.g1();
            } else if (opcode === 4) {
                this.replaceHeldRightWearPos = packet.g1();
            } else if (opcode === 5) {
                this.replaceHeldLeftResetWearPos = readSlots(packet);
            } else if (opcode === 6) {
                this.replaceHeldRightResetWearPos = readSlots(packet);
            } else if (opcode === 7) {
                this.slotMapping = new Array<number>(this.wearposTypes.length);
                for (let slot = 0; slot < this.slotMapping.length; slot++) {
                    this.slotMapping[slot] = packet.g1() - 1;
                }
            } else {
                throw new Error('1025 ' + opcode);
            }
        }
    }
}
