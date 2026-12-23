// 858 bootstrap.cbs (module 695)
import type { HeadbarTypeList } from './HeadbarTypeList';
import type { TextureRenderer } from '../../../../graphics/runetek7/materials/textures/TextureManager';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { Packet } from '../../../../bytepacking/Packet';
import { HeadbarConstants } from './HeadbarConstants';

export class HeadbarType {
    readonly myID: number;
    readonly myList: HeadbarTypeList;

    showPriority = 255;
    hidePriority = 255;
    fadeOut = -1;

    readonly stepSize: number = -1;

    stickTime: number = HeadbarConstants.DEFAULT_STICKTIME;

    fullGraphic = -1;
    emptyGraphic = -1;
    fullPlayerGroup = -1;
    emptyPlayerGroup = -1;
    fullPlayerGroupTeam = -1;
    emptyPlayerGroupTeam = -1;

    constructor(id: number, list: HeadbarTypeList) {
        this.myID = id;
        this.myList = list;
    }

    decode(packet: Packet): void {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === undefined) {
                throw new Error('978 ');
            }
            this.decodeNext(packet, opcode);
        }
    }

    private decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1 || opcode === 6) {
            packet.g2();
        } else if (opcode === 2) {
            this.showPriority = packet.g1();
        } else if (opcode === 3) {
            this.hidePriority = packet.g1();
        } else if (opcode === 4) {
            this.fadeOut = 0;
        } else if (opcode === 5) {
            this.stickTime = packet.g2();
        } else if (opcode === 7) {
            this.fullGraphic = packet.gSmart2or4null();
        } else if (opcode === 8) {
            this.emptyGraphic = packet.gSmart2or4null();
        } else if (opcode === 9) {
            this.fullPlayerGroup = packet.gSmart2or4null();
        } else if (opcode === 10) {
            this.emptyPlayerGroup = packet.gSmart2or4null();
        } else if (opcode === 11) {
            this.fadeOut = packet.g2();
        } else if (opcode === 12) {
            this.fullPlayerGroupTeam = packet.gSmart2or4null();
        } else if (opcode === 13) {
            this.emptyPlayerGroupTeam = packet.gSmart2or4null();
        }
    }

    getTexture(renderer: TextureRenderer, id: number): Texture2D | null {
        if (id < 0) {
            return null;
        }
        const cached = this.myList.findCachedTexture(id);
        if (cached !== null) {
            return cached;
        }
        this.loadSprite(renderer, this.fullGraphic);
        this.loadSprite(renderer, this.emptyGraphic);
        this.loadSprite(renderer, this.fullPlayerGroup);
        this.loadSprite(renderer, this.emptyPlayerGroup);
        this.loadSprite(renderer, this.fullPlayerGroupTeam);
        this.loadSprite(renderer, this.emptyPlayerGroupTeam);
        return this.myList.findCachedTexture(id);
    }

    private loadSprite(renderer: TextureRenderer, id: number): void {
        if (id >= 0) {
            this.myList.loadTexture(renderer, id);
        }
    }
}
