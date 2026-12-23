// 858 bootstrap.ev (module 747)
import type { Packet } from '../../../../bytepacking/Packet';
import { ColourUtils } from '../../../../math/colour/ColourUtils';

const OVERLAY_LIGHTNESS = 74;

function overlayRgba(rgb: number): number {
    if (rgb === 0xff00ff) {
        return 0;
    }
    const hsl = ColourUtils.member1443(rgb);
    // Scale the seven lightness bits before looking up the palette colour.
    const adjusted = (((hsl & 127) * OVERLAY_LIGHTNESS) / 127) | (hsl & ~127);
    return (ColourUtils.member1441(adjusted) << 8) | 0xff;
}

export class FloorOverlayType {
    private readonly myID: number;

    private rgba: number = 0;
    private materialId: number = -1;
    private materialScale: number = 1;
    private secondaryColour: number = 0;
    private priority: number = 8;
    private smoothEdges: boolean = false;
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

    getColour() {
        return this.secondaryColour;
    }

    getPriority() {
        return this.priority;
    }

    getSmoothEdges() {
        return this.smoothEdges;
    }

    serialize() {
        return {
            myID: this.myID,
            rgba: this.rgba,
            member1671: this.secondaryColour,
            textureID: this.materialId,
            textureScale: this.materialScale,
            priority: this.priority,
            smoothEdges: this.smoothEdges,
            hardShadows$0: this.hardShadows
        };
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1103 ');
            }
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
        }
    }

    private decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            this.rgba = overlayRgba(packet.g3());
        } else if (opcode === 2) {
            this.materialId = packet.g1();
        } else if (opcode === 3) {
            this.materialId = packet.g2();
            if (this.materialId === 0xffff) {
                this.materialId = -1;
            }
        } else if (opcode === 7) {
            this.secondaryColour = overlayRgba(packet.g3());
        } else if (opcode === 9) {
            this.materialScale = packet.g2() / 128;
        } else if (opcode === 10) {
            this.hardShadows = false;
        } else if (opcode === 11) {
            this.priority = packet.g1();
        } else if (opcode === 12) {
            this.smoothEdges = true;
        } else if (opcode === 13) {
            // The 858 terrain worker does not use the water fog fields.
            packet.g3();
        } else if (opcode === 14 || opcode === 16 || opcode === 21) {
            packet.g1();
        } else if (opcode === 20 || opcode === 22) {
            packet.g2();
        }
    }
}
