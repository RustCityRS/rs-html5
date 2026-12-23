// 858 bootstrap.ka (module 780)
import type { Packet } from '../../../../bytepacking/Packet';

export class CursorType {
    private spriteId: number = 0;
    private hotspotX: number = 0;
    private hotspotY: number = 0;

    getSpriteId() {
        return this.spriteId;
    }

    getHotspotX() {
        return this.hotspotX;
    }

    getHotspotY() {
        return this.hotspotY;
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('912 ');
            }
            if (opcode === 0) {
                return;
            }
            if (opcode === 1) {
                this.spriteId = packet.gSmart2or4null();
            } else if (opcode === 2) {
                this.hotspotX = packet.g1();
                this.hotspotY = packet.g1();
            }
        }
    }
}
