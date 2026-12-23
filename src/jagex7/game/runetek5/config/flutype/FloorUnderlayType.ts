// 858 bootstrap.bsh (module 713)
import type { Packet } from '../../../../bytepacking/Packet';

export class FloorUnderlayType {
    private readonly myID: number;

    private rgba: number = 0;
    private materialId: number = -1;
    private materialScale: number = 1;
    private hardShadows: boolean = true;

    constructor(id: number) {
        this.myID = id;
    }

    getRGBA() {
        return this.rgba;
    }

    getMaterialID() {
        return this.materialId;
    }

    getMaterialScale() {
        return this.materialScale;
    }

    serialize() {
        return {
            myID: this.myID,
            rgba: this.rgba,
            textureID: this.materialId,
            textureScale: this.materialScale,
            hardShadows$0: this.hardShadows
        };
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1351 ');
            }
            if (opcode === 0) {
                return;
            }
            if (opcode === 1) {
                const rgb = packet.g3();
                this.rgba = rgb === 0xff00ff ? 0 : (rgb << 8) | 0xff;
            } else if (opcode === 2) {
                this.materialId = packet.g2();
                if (this.materialId === 0xffff) {
                    this.materialId = -1;
                }
            } else if (opcode === 3) {
                this.materialScale = packet.g2() / 128;
            } else if (opcode === 4) {
                this.hardShadows = false;
            }
        }
    }
}
