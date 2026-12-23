// 858 bootstrap.bww (module 768)
import type { HitmarkTypeList } from './HitmarkTypeList';
import type { TextureRenderer } from '../../../../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../../../../bytepacking/Packet';
import { HitmarkConstants, HitmarkReplaceMode } from './HitmarkConstants';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';

function readOptionalId(packet: Packet): number {
    const id = packet.g2();
    return id === 0xffff ? -1 : id;
}

export class HitmarkType {
    readonly myID: number;
    readonly myList: HitmarkTypeList;

    damageFont = -1;
    hasDamageColour = false;
    damageColour: number = HitmarkConstants.DEFAULT_COLOUR;
    damageFormat = '';
    damageOffsetY = 0;
    damageScaleTo = 1;
    damageScaleFrom = 1;

    duration: number = HitmarkConstants.DEFAULT_DURATION;
    fadeOut = -1;
    replaceMode: HitmarkReplaceMode = HitmarkReplaceMode.NONE;
    scrollToOffsetX = 0;
    scrollToOffsetY = 0;

    classGraphic = -1;
    middleGraphic = -1;
    leftGraphic = -1;
    rightGraphic = -1;
    graphicOffsetX = 0;
    graphicOffsetY = 0;

    multiVarBit = -1;
    multiVarp = -1;
    multiMark: number[] | null = null;

    constructor(id: number, list: HitmarkTypeList) {
        this.myID = id;
        this.myList = list;
    }

    decode(packet: Packet): void {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === undefined) {
                throw new Error('1009 ');
            }
            this.decodeNext(packet, opcode);
        }
    }

    private decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            this.damageFont = packet.gSmart2or4null();
        } else if (opcode === 2) {
            this.damageColour = packet.g3();
            this.hasDamageColour = true;
        } else if (opcode === 3) {
            this.classGraphic = packet.gSmart2or4null();
        } else if (opcode === 4) {
            this.leftGraphic = packet.gSmart2or4null();
        } else if (opcode === 5) {
            this.middleGraphic = packet.gSmart2or4null();
        } else if (opcode === 6) {
            this.rightGraphic = packet.gSmart2or4null();
        } else if (opcode === 7) {
            this.scrollToOffsetX = packet.g2s();
        } else if (opcode === 8) {
            this.damageFormat = packet.gjstr(true);
        } else if (opcode === 9) {
            this.duration = packet.g2();
        } else if (opcode === 10) {
            this.scrollToOffsetY = packet.g2s();
        } else if (opcode === 11) {
            this.fadeOut = 0;
        } else if (opcode === 12) {
            this.replaceMode = packet.g1();
        } else if (opcode === 13) {
            this.damageOffsetY = packet.g2s();
        } else if (opcode === 14) {
            this.fadeOut = packet.g2();
        } else if (opcode === 16) {
            this.graphicOffsetX = packet.g2s();
            this.graphicOffsetY = packet.g2s();
        } else if (opcode === 17 || opcode === 18) {
            this.multiVarBit = readOptionalId(packet);
            this.multiVarp = readOptionalId(packet);
            const fallback = opcode === 18 ? readOptionalId(packet) : -1;
            const count = packet.g1() + 1;
            this.multiMark = new Array<number>(count + 1);
            for (let index = 0; index < count; index++) {
                this.multiMark[index] = readOptionalId(packet);
            }
            this.multiMark[count] = fallback;
        } else if (opcode === 19) {
            this.damageScaleTo = packet.g2s();
        } else if (opcode === 20) {
            this.damageScaleFrom = packet.g2s();
        }
    }

    getText(damage: number): string {
        const scaled = Math.floor((damage * this.damageScaleTo) / this.damageScaleFrom);
        return this.damageFormat.replaceAll('%1', String(scaled));
    }

    isMultiMark(): boolean {
        return this.multiMark !== null;
    }

    getMultiMark(): HitmarkType | null | undefined {
        const { varValueProvider, configProvider } = this.myList;
        if (this.multiMark === null || varValueProvider === null) {
            return this;
        }
        let index = -1;
        if (this.multiVarBit !== -1) {
            const varBit = configProvider.getVarBitType(this.multiVarBit);
            if (varBit !== null && varBit !== undefined) {
                index = varValueProvider.getVarBitValue(varBit);
            }
        } else if (this.multiVarp !== -1) {
            const varp = configProvider.getVarType(VarDomainType.PLAYER, this.multiVarp);
            if (varp !== null && varp !== undefined) {
                index = Number(varValueProvider.getVarValue(varp));
            }
        }
        const fallback = this.multiMark.length - 1;
        const id = this.multiMark[index < 0 || index >= fallback ? fallback : index];
        return id === -1 ? undefined : this.myList.list(id);
    }

    getClassGraphicSprite(renderer: TextureRenderer): Texture2D | null {
        return this.getSprite(renderer, this.classGraphic);
    }

    getMiddleGraphicSprite(renderer: TextureRenderer): Texture2D | null {
        return this.getSprite(renderer, this.middleGraphic);
    }

    getLeftGraphicSprite(renderer: TextureRenderer): Texture2D | null {
        return this.getSprite(renderer, this.leftGraphic);
    }

    getRightGraphicSprite(renderer: TextureRenderer): Texture2D | null {
        return this.getSprite(renderer, this.rightGraphic);
    }

    private getSprite(renderer: TextureRenderer, id: number): Texture2D | null {
        if (id < 0) {
            return null;
        }
        const cached = this.myList.findCachedTexture(id);
        if (cached !== null) {
            return cached;
        }
        this.loadSprite(renderer, this.classGraphic);
        this.loadSprite(renderer, this.middleGraphic);
        this.loadSprite(renderer, this.leftGraphic);
        this.loadSprite(renderer, this.rightGraphic);
        return this.myList.findCachedTexture(id);
    }

    private loadSprite(renderer: TextureRenderer, id: number): void {
        if (id >= 0) {
            this.myList.loadTexture(renderer, id);
        }
    }
}
