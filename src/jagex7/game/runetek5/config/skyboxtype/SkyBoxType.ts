// 858 bootstrap.blx (module 776)
import type { Packet } from '../../../../bytepacking/Packet';

export class SkyBoxType {
    decorationIds: number[] | null = null;
    textureId: number | undefined;

    decode(packet: Packet): void {
        while (true) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1148 ');
            }
            if (opcode === 0) {
                break;
            }
            this.decodeNext(packet, opcode);
        }
    }

    private decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            packet.g2();
        } else if (opcode === 2) {
            this.decorationIds = new Array(packet.g1());
            for (let i = 0; i < this.decorationIds.length; i++) {
                this.decorationIds[i] = packet.g2();
            }
        } else if (opcode === 3) {
            packet.g1();
        } else if (opcode === 4) {
            packet.g1();
        } else if (opcode === 5) {
            packet.gSmart2or4null();
        } else if (opcode === 6) {
            this.textureId = packet.gSmart2or4null();
        }
    }
}
