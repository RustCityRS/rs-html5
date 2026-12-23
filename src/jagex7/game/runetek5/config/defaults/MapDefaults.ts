// 858 bootstrap.bma (module 416)
import type { Packet } from '../../../../bytepacking/Packet';

export class MapDefaults {
    readonly environmentCubeId: number | undefined;

    constructor(packet: Packet) {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === 1) {
                this.environmentCubeId = packet.g2();
            } else if (opcode === 10) {
                packet.g2();
            } else {
                throw new Error('981 ' + opcode);
            }
        }
    }
}
