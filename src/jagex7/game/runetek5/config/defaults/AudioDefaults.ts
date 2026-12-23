// 858 bootstrap.zh (module 764)
import type { Packet } from '../../../../bytepacking/Packet';

export class AudioDefaults {
    readonly titleScreenSong: number = -1;

    constructor(packet: Packet) {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === 1) {
                this.titleScreenSong = packet.g2();
            } else {
                throw new Error('1715 ' + opcode);
            }
        }
    }
}
