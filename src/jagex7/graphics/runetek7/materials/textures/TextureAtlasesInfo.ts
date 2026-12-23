// 858 f.eep, g.epn, bootstrap.ck (module 151)
import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlas, type SerializedAtlas } from './TextureAtlas';
import { TextureInfo } from './TextureInfo';

export interface SerializedTextureAtlases {
    primaryTextureAtlasID?: number;
    secondaryTextureAtlasID?: number;
    member1522?: SerializedAtlas;
    member1523?: SerializedAtlas;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureInfos: TextureInfo[];
}

export interface TextureAtlasesOptions {
    primaryTextureAtlas?: TextureAtlas;
    secondaryTextureAtlas?: TextureAtlas;
    primaryTextureInfos?: TextureInfo[];
    secondaryTextureInfos?: TextureInfo[];
    primaryTextureAtlasID?: number;
    secondaryTextureAtlasID?: number;
    member1522?: SerializedAtlas;
    member1523?: SerializedAtlas;
    serialisedPacket?: Packet | AssetTransferBuffer;
    member1525?: boolean;
    empty?: boolean;
}

export class TextureAtlasesInfo {
    primaryTextureAtlasID: number = -1;
    secondaryTextureAtlasID: number = -1;
    primaryTextureAtlas: TextureAtlas | undefined;
    secondaryTextureAtlas: TextureAtlas | undefined;
    primaryTextureInfos: TextureInfo[] | undefined;
    secondaryTextureInfos: TextureInfo[] | undefined;
    primaryTextureInfoSlotIDs: Record<number, number> | undefined;
    secondaryTextureInfoSlotIDs: Record<number, number> | undefined;

    constructor(params: TextureAtlasesOptions) {
        this.init(params);
    }

    init(params: TextureAtlasesOptions) {
        if (
            (params.primaryTextureAtlas !== undefined || params.secondaryTextureAtlas !== undefined) &&
            (params.primaryTextureInfos !== undefined || params.secondaryTextureInfos !== undefined)
        ) {
            this.primaryTextureAtlas = params.primaryTextureAtlas;
            this.secondaryTextureAtlas = params.secondaryTextureAtlas;
            if (this.primaryTextureAtlas !== undefined) {
                this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
            }
            if (this.secondaryTextureAtlas !== undefined) {
                this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
            }
            this.primaryTextureInfos = params.primaryTextureInfos;
            this.secondaryTextureInfos = params.secondaryTextureInfos;
            this.useTextures();
        } else if (
            params.primaryTextureAtlasID !== undefined &&
            params.secondaryTextureAtlasID !== undefined &&
            (params.primaryTextureInfos !== undefined || params.secondaryTextureInfos !== undefined)
        ) {
            this.primaryTextureAtlasID = params.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = params.secondaryTextureAtlasID;
            this.primaryTextureAtlas = TextureAtlasManager.getTextureAtlas(this.primaryTextureAtlasID);
            this.secondaryTextureAtlas = TextureAtlasManager.getTextureAtlas(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = params.primaryTextureInfos;
            this.secondaryTextureInfos = params.secondaryTextureInfos;
            this.useTextures();
        } else if (
            (params.member1522 !== undefined || params.member1523 !== undefined) &&
            (params.primaryTextureInfos !== undefined || params.secondaryTextureInfos !== undefined)
        ) {
            if (params.member1522 !== undefined) {
                this.primaryTextureAtlas = new TextureAtlas({
                    member1348: params.member1522
                });
                this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
            }
            if (params.member1523 !== undefined) {
                this.secondaryTextureAtlas = new TextureAtlas({
                    member1348: params.member1523
                });
                this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
            }
            this.primaryTextureInfos = params.primaryTextureInfos;
            this.secondaryTextureInfos = params.secondaryTextureInfos;
            this.useTextures();
        } else if (params.serialisedPacket !== undefined) {
            const c = params.serialisedPacket.g1() === 0;
            if (c) {
                if (params.serialisedPacket.g1() === 1) {
                    this.primaryTextureAtlas = new TextureAtlas({
                        serialisedAtlas: params.serialisedPacket
                    });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
                }
                if (params.serialisedPacket.g1() === 1) {
                    this.secondaryTextureAtlas = new TextureAtlas({
                        serialisedAtlas: params.serialisedPacket
                    });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
                }
            } else {
                this.primaryTextureAtlasID = params.serialisedPacket.g2s();
                if (this.primaryTextureAtlasID !== -1) {
                    this.primaryTextureAtlas = TextureAtlasManager.getTextureAtlas(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = params.serialisedPacket.g2s();
                if (this.secondaryTextureAtlasID !== -1) {
                    this.secondaryTextureAtlas = TextureAtlasManager.getTextureAtlas(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array(params.serialisedPacket.g2());
            for (let i = 0; i < this.primaryTextureInfos.length; i++) {
                this.primaryTextureInfos[i] = new TextureInfo(undefined, undefined, undefined, undefined, params.serialisedPacket);
            }
            this.secondaryTextureInfos = new Array(params.serialisedPacket.g2());
            for (let i = 0; i < this.secondaryTextureInfos.length; i++) {
                this.secondaryTextureInfos[i] = new TextureInfo(undefined, undefined, undefined, undefined, params.serialisedPacket);
            }
            if (params.member1525) {
                this.processAtlasBuild();
            } else {
                this.useTextures();
            }
        } else if (params.empty !== undefined) {
            this.primaryTextureInfos = new Array(0);
            this.secondaryTextureInfos = new Array(0);
        } else {
            throw new Error('1582 ');
        }
    }

    getPrimaryTextureAtlasID() {
        return this.primaryTextureAtlasID;
    }

    getSecondaryTextureAtlasID() {
        return this.secondaryTextureAtlasID;
    }

    getPrimaryTextureAtlas() {
        return this.primaryTextureAtlas;
    }

    getSecondaryTextureAtlas() {
        return this.secondaryTextureAtlas;
    }

    getPrimaryTextureInfos() {
        return this.primaryTextureInfos;
    }

    getSecondaryTextureInfos() {
        return this.secondaryTextureInfos;
    }

    hasSecondaryTextureInfos() {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    useTextures() {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.useTextures(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.useTextures(this.secondaryTextureInfos);
        }
    }

    destroy() {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.unuseTextures(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.unuseTextures(this.secondaryTextureInfos);
        }
    }

    serialize(b?: boolean, c?: boolean): SerializedTextureAtlases {
        if (b) {
            return {
                member1522:
                    this.primaryTextureAtlas === undefined
                        ? undefined
                        : this.primaryTextureAtlas.createSubTextureAtlas(c ? this.primaryTextureInfos : undefined),
                member1523:
                    this.secondaryTextureAtlas === undefined
                        ? undefined
                        : this.secondaryTextureAtlas.createSubTextureAtlas(c ? this.secondaryTextureInfos : undefined),
                primaryTextureInfos: this.primaryTextureInfos,
                secondaryTextureInfos: this.secondaryTextureInfos
            };
        } else {
            return {
                primaryTextureAtlasID: this.primaryTextureAtlasID,
                secondaryTextureAtlasID: this.secondaryTextureAtlasID,
                primaryTextureInfos: this.primaryTextureInfos,
                secondaryTextureInfos: this.secondaryTextureInfos
            };
        }
    }

    serializeToPacket(packet: Packet | AssetTransferBuffer, d: boolean, e: boolean) {
        if (d) {
            packet.p1(0);
            if (this.primaryTextureAtlas === undefined) {
                packet.p1(0);
            } else {
                packet.p1(1);
                this.primaryTextureAtlas.serializeTextureReferences(packet, e ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                packet.p1(0);
            } else {
                packet.p1(1);
                this.secondaryTextureAtlas.serializeTextureReferences(packet, e ? this.secondaryTextureInfos : undefined);
            }
        } else {
            packet.p1(1);
            packet.p2(this.primaryTextureAtlasID);
            packet.p2(this.secondaryTextureAtlasID);
        }
        packet.p2(this.primaryTextureInfos.length);
        for (let b = 0; b < this.primaryTextureInfos.length; b++) {
            this.primaryTextureInfos[b].serializeToPacket(packet);
        }
        packet.p2(this.secondaryTextureInfos.length);
        for (let b = 0; b < this.secondaryTextureInfos.length; b++) {
            this.secondaryTextureInfos[b].serializeToPacket(packet);
        }
    }

    member1532(h: TextureAtlasesInfo) {
        const primaryTextureAtlasID = h.getPrimaryTextureAtlasID();
        const secondaryTextureAtlasID = h.getSecondaryTextureAtlasID();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = h.getPrimaryTextureAtlas();
            this.primaryTextureAtlasID = primaryTextureAtlasID;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = h.getSecondaryTextureAtlas();
            this.secondaryTextureAtlasID = secondaryTextureAtlasID;
        }
        if (primaryTextureAtlasID !== -1 && primaryTextureAtlasID !== this.primaryTextureAtlasID) {
            throw new Error('1583 ' + primaryTextureAtlasID + '1583 ' + primaryTextureAtlasID);
        }
        if (secondaryTextureAtlasID !== -1 && secondaryTextureAtlasID !== this.secondaryTextureAtlasID) {
            throw new Error('1584 ' + secondaryTextureAtlasID + '1584 ' + secondaryTextureAtlasID);
        }
        if (primaryTextureAtlasID !== -1) {
            const primaryTextureInfos = h.getPrimaryTextureInfos();
            member1533: for (let b = 0; b < primaryTextureInfos.length; b++) {
                for (let c = 0; c < this.primaryTextureInfos.length; c++) {
                    if (this.primaryTextureInfos[c].textureId === primaryTextureInfos[b].textureId) {
                        continue member1533;
                    }
                }
                this.primaryTextureInfos.push(primaryTextureInfos[b]);
            }
        }
        if (secondaryTextureAtlasID !== -1) {
            const secondaryTextureInfos = h.getSecondaryTextureInfos();
            member1534: for (let b = 0; b < secondaryTextureInfos.length; b++) {
                for (let c = 0; c < this.secondaryTextureInfos.length; c++) {
                    if (this.secondaryTextureInfos[c].textureId === secondaryTextureInfos[b].textureId) {
                        continue member1534;
                    }
                }
                this.secondaryTextureInfos.push(secondaryTextureInfos[b]);
            }
        }
    }

    texturesReady() {
        let ready = true;
        if (this.primaryTextureAtlas !== undefined) {
            ready = ready && this.primaryTextureAtlas.texturesReady(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            ready = ready && this.secondaryTextureAtlas.texturesReady(this.secondaryTextureInfos);
        }
        return ready;
    }

    processAtlasBuild() {
        if (this.primaryTextureInfos.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.createTextureAtlas(this.primaryTextureInfos, false);
        }
        if (this.secondaryTextureInfos.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.createTextureAtlas(this.secondaryTextureInfos, true);
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.updateTextureInfoSlotIDs(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.updateTextureInfoSlotIDs(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.useTextures();
    }

    resetTextureSlotIDs() {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
}
