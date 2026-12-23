// 858 bootstrap.hj (module 536)
import type { MSITypeList } from './MSITypeList';
import type { TextureRenderer } from '../../../../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { Packet } from '../../../../bytepacking/Packet';

export class MSIType {
    readonly myID: number;
    readonly myList: MSITypeList;

    graphic: number | undefined;
    tint: number | undefined;
    resize = false;

    constructor(id: number, list: MSITypeList) {
        this.myID = id;
        this.myList = list;
    }

    decode(packet: Packet): void {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === undefined) {
                throw new Error('1209 ');
            } else if (opcode === 1) {
                this.graphic = packet.gSmart2or4null();
            } else if (opcode === 2) {
                this.tint = packet.g3();
            } else if (opcode === 3) {
                this.resize = true;
            } else if (opcode === 4) {
                this.graphic = -1;
            }
        }
    }

    getTexture(renderer: TextureRenderer, rotation: number, mirror: boolean): Texture2D | null | undefined {
        if (this.graphic === -1) {
            return undefined;
        }
        return this.myList.loadTexture(renderer, this.graphic, true, rotation, mirror);
    }
}
