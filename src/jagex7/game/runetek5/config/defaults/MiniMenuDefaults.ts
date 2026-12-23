// 858 bootstrap.tw (module 762)
import type { Packet } from '../../../../bytepacking/Packet';
import { InputEventFactory, type InputEventBinding } from '../../../shared/framework/input/event/InputEventFactory';
import { KeyHeldInputEvent } from '../../../shared/framework/input/event/KeyHeldInputEvent';

export class MiniMenuDefaults {
    readonly selectTopBinding: InputEventBinding | undefined;
    readonly selectSecondBinding: InputEventBinding | undefined;
    readonly openMenuBinding: InputEventBinding | undefined;
    readonly confirmBinding: InputEventBinding | undefined;
    readonly shiftClickBinding: KeyHeldInputEvent | undefined;
    readonly ctrlClickBinding: KeyHeldInputEvent | undefined;
    readonly modTeleportBinding: KeyHeldInputEvent | undefined;
    readonly secondEntryCursor: boolean = false;
    readonly membersObjColour: number | undefined;
    readonly freeObjColour: number | null = null;

    constructor(packet: Packet) {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === 1) {
                this.selectTopBinding = InputEventFactory.member3116(packet);
            } else if (opcode === 2) {
                this.selectSecondBinding = InputEventFactory.member3116(packet);
            } else if (opcode === 3) {
                this.openMenuBinding = InputEventFactory.member3116(packet);
            } else if (opcode === 4) {
                this.confirmBinding = InputEventFactory.member3116(packet);
            } else if (opcode === 5) {
                this.shiftClickBinding = new KeyHeldInputEvent({ packet });
            } else if (opcode === 6) {
                this.ctrlClickBinding = new KeyHeldInputEvent({ packet });
            } else if (opcode === 7) {
                this.modTeleportBinding = new KeyHeldInputEvent({ packet });
            } else if (opcode === 8 || opcode === 9 || opcode === 10) {
                InputEventFactory.member3116(packet);
            } else if (opcode === 11) {
                this.secondEntryCursor = true;
            } else if (opcode === 12) {
                this.membersObjColour = packet.g4();
            } else if (opcode === 13) {
                this.freeObjColour = packet.g4();
            } else {
                throw new Error('1056 ' + opcode);
            }
        }
    }
}
