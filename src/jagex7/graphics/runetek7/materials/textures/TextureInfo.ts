// 858 f.dvb, g.fbu, bootstrap.bsj (module 149)
export class TextureInfo {
    atlasSlotID: any = undefined;
    declare textureId: any;
    declare size: any;
    declare member1337: any;
    declare alphaMode: any;
    constructor(textureId, size, c, alphaMode, packet?: any) {
        if (packet !== undefined) {
            this.textureId = packet.g2();
            this.size = packet.g2();
            this.member1337 = packet.g1() === 1;
            this.alphaMode = packet.g1();
            this.atlasSlotID = packet.g4s();
        } else {
            this.textureId = textureId;
            this.size = size;
            this.member1337 = c;
            this.alphaMode = alphaMode;
        }
    }
    setAtlasSlotID(slotID) {
        this.atlasSlotID = slotID;
    }
    serializeToPacket(packet) {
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
