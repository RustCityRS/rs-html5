// 858 f.dvb, g.fbu, bootstrap.bsj (module 149)
import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../../../bytepacking/Packet';

export class TextureInfo {
    atlasSlotID: number | undefined;

    readonly textureId: number;
    readonly size: number;
    readonly member1337: boolean;
    readonly alphaMode: number;

    constructor(textureId: number, size: number, isHdr: boolean, alphaMode: number, packet?: Packet | AssetTransferBuffer) {
        if (packet !== undefined) {
            this.textureId = packet.g2();
            this.size = packet.g2();
            this.member1337 = packet.g1() === 1;
            this.alphaMode = packet.g1();
            this.atlasSlotID = packet.g4s();
        } else {
            this.textureId = textureId;
            this.size = size;
            this.member1337 = isHdr;
            this.alphaMode = alphaMode;
        }
    }

    setAtlasSlotID(slotID: number) {
        this.atlasSlotID = slotID;
    }

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
        packet.p2(this.textureId);
        packet.p2(this.size);
        packet.p1(this.member1337 ? 1 : 0);
        packet.p1(this.alphaMode);
        if (this.atlasSlotID === undefined) {
            packet.p4(-1);
        } else {
            packet.p4(this.atlasSlotID);
        }
    }
}
