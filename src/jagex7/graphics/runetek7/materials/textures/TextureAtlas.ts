// 858 f.dkv, g.fcg, bootstrap.bnm (module 138)
import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { TextureInfo } from './TextureInfo';
import type { TextureManager, TextureRenderer } from './TextureManager';
import { ClientPlatform } from '../../../../constants/ClientPlatform';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { AlphaMode } from '../../constants/AlphaMode';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';

const SLOT_METADATA_COUNT = 3;
const SLOT_METADATA_OWNER = 0;
const SLOT_METADATA_SIZE = 1;
const SLOT_METADATA_OCCUPIED = 2;
const SLOT_OWNER_WHITE = -1;
const SLOT_OWNER_FREE = -2;
let integerFramebuffer: Framebuffer | undefined;
let floatFramebuffer: Framebuffer | undefined;
let useFramebuffer: boolean | undefined;

function isUseFramebuffer() {
    if (useFramebuffer === undefined) {
        useFramebuffer = ClientPlatform.isMacOS();
    }
    return useFramebuffer;
}

class TextureAtlasReference {
    readonly x: number;
    readonly y: number;
    readonly size: number;
    readonly referencers: number;
    readonly provisional: boolean;

    constructor(x: number, y: number, size: number, packet?: Packet | AssetTransferBuffer) {
        if (packet !== undefined) {
            this.x = packet.g2();
            this.y = packet.g2();
            this.size = packet.g2();
            this.referencers = 0;
            this.provisional = packet.g1() === 1;
        } else {
            this.x = x;
            this.y = y;
            this.size = size;
            this.referencers = 0;
            this.provisional = true;
        }
    }

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
        packet.p2(this.x);
        packet.p2(this.y);
        packet.p2(this.size);
        packet.p1(this.provisional ? 1 : 0);
    }

    clone() {
        return {
            x: this.x,
            y: this.y,
            size: this.size,
            referencers: this.referencers,
            provisional: this.provisional
        };
    }
}
interface AtlasEntry {
    x: number;
    y: number;
    size: number;
    referencers: number;
    provisional: boolean;
    clone?(): AtlasEntry;
    serializeToPacket?(packet: Packet | AssetTransferBuffer): void;
}

export interface SerializedAtlas {
    id: number;
    floatTexels: boolean;
    slotMetaDatas?: Int32Array;
    texturesReferences?: Record<number, AtlasEntry>;
}
interface AtlasOptions {
    rt7Core?: TextureRenderer;
    textureManager?: typeof TextureManager;
    id?: number;
    floatTexels?: boolean;
    member1348?: SerializedAtlas;
    serialisedAtlas?: Packet | AssetTransferBuffer;
}
interface AtlasArea {
    x: number;
    y: number;
}
type TexturePixels = Uint8Array | Float32Array;

export class TextureAtlas {
    private readonly rt7Core: TextureRenderer | undefined;
    private readonly textureManager: typeof TextureManager | undefined;

    private slotCount: number;
    private totalSlotCount: number;
    private textureSize: number;

    private readonly id: number;
    private readonly floatTexels: boolean;

    private slotMetaDatas: Int32Array;

    private readonly texturesReferences: Record<number, AtlasEntry> = {};
    private readonly deferredTextureAdditions: Record<number, boolean> = {};

    private hasDeferredTextureUpdates = false;

    private readonly texture: Texture2D | undefined;
    private readonly primaryTexture: Texture2D | undefined;
    private readonly deferredTextureDeletions: number[] = [];

    private framebufferBound = false;
    private textureUpdatesCount = 0;

    constructor(params: AtlasOptions) {
        if (params.rt7Core !== undefined && params.textureManager !== undefined && params.id !== undefined) {
            this.rt7Core = params.rt7Core;
            this.textureManager = params.textureManager;
            this.id = params.id;
            this.floatTexels = params.floatTexels ?? false;
            if (this.floatTexels && !this.rt7Core.isTextureFloatSupported()) {
                throw new Error('1192 ');
            }
            this.initAtlas();
            let texels: Float32Array<ArrayBuffer> | Uint32Array<ArrayBuffer>;
            if (this.floatTexels) {
                texels = new Float32Array(this.textureSize * this.textureSize * 4);
            } else {
                texels = new Uint32Array(this.textureSize * this.textureSize);
            }
            const texelCount = this.textureSize * this.textureSize;
            if (this.floatTexels) {
                for (let i = 0; i < texelCount; i++) {
                    texels[i * 4 + 0] = 1;
                    texels[i * 4 + 1] = 1;
                    texels[i * 4 + 2] = 1;
                    texels[i * 4 + 3] = 1;
                }
            } else {
                for (let i = 0; i < texelCount; i++) {
                    texels[i] = 4294967295;
                }
            }
            this.texture = new Texture2D(
                this.rt7Core,
                this.textureSize,
                this.textureSize,
                texels.buffer,
                true,
                true,
                false,
                this.floatTexels
            );
            this.texture.incRefCount();
            this.texture.uploadState();
            if (isUseFramebuffer()) {
                this.primaryTexture = new Texture2D(
                    this.rt7Core,
                    this.textureSize,
                    this.textureSize,
                    texels.buffer,
                    false,
                    true,
                    false,
                    this.floatTexels
                );
                this.primaryTexture.incRefCount();
                this.primaryTexture.uploadState();
            } else {
                this.primaryTexture = this.texture;
                this.primaryTexture.incRefCount();
            }
        } else if (params.member1348 !== undefined) {
            this.id = params.member1348.id;
            this.floatTexels = params.member1348.floatTexels;
            if (params.member1348.slotMetaDatas !== undefined) {
                this.slotMetaDatas = params.member1348.slotMetaDatas;
            }
            this.texturesReferences = params.member1348.texturesReferences;
            this.initAtlas();
        } else if (params.serialisedAtlas !== undefined) {
            this.id = params.serialisedAtlas.g2();
            this.floatTexels = params.serialisedAtlas.g1() === 1;
            this.initAtlas();
            const slots = params.serialisedAtlas.g4();
            const references = params.serialisedAtlas.g4();
            for (let index = 0; index < slots; index++) {
                const offset = params.serialisedAtlas.g4() * SLOT_METADATA_COUNT;
                this.slotMetaDatas[offset + SLOT_METADATA_OWNER] = params.serialisedAtlas.g4s();
                this.slotMetaDatas[offset + SLOT_METADATA_SIZE] = params.serialisedAtlas.g2();
                this.slotMetaDatas[offset + SLOT_METADATA_OCCUPIED] = params.serialisedAtlas.g1();
            }
            for (let index = 0; index < references; index++) {
                const textureId = params.serialisedAtlas.g4s();
                this.texturesReferences[textureId] = new TextureAtlasReference(undefined, undefined, undefined, params.serialisedAtlas);
            }
        } else {
            throw new Error('1193 ');
        }
    }

    getTextureSlotID(textureId: number) {
        const reference = this.texturesReferences[textureId];
        if (reference === undefined) {
            return 0;
        } else {
            return (reference.y + 1) * this.slotCount + reference.x + 1;
        }
    }

    getSlotCount() {
        return this.slotCount;
    }

    getAtlasTextureSize() {
        return this.textureSize;
    }

    getID() {
        return this.id;
    }

    isFloatTexture() {
        return this.floatTexels;
    }

    createSubTextureAtlas(textureReferences?: TextureInfo[]): SerializedAtlas {
        const textureAtlas: SerializedAtlas = { id: this.id, floatTexels: this.floatTexels };
        if (textureReferences === undefined) {
            textureAtlas.slotMetaDatas = this.slotMetaDatas;
            textureAtlas.texturesReferences = this.texturesReferences;
        } else {
            const subTextureReferences: Record<number, AtlasEntry> = {};
            for (let i = 0; i < textureReferences.length; i++) {
                const reference = this.texturesReferences[textureReferences[i].textureId];
                subTextureReferences[textureReferences[i].textureId] = reference.clone();
            }
            if (this.texturesReferences[-1] !== undefined) {
                subTextureReferences[-1] = this.texturesReferences[-1].clone();
            }
            textureAtlas.texturesReferences = subTextureReferences;
        }
        return textureAtlas;
    }

    serializeTextureReferences(packet: Packet | AssetTransferBuffer, targetReferences?: TextureInfo[]) {
        packet.p2(this.id);
        packet.p1(this.floatTexels ? 1 : 0);
        const headerPos = packet.getPos();
        packet.setPos(headerPos + 8);
        let slotMetaDatasCount = 0,
            textureReferencesCount = 0;
        if (targetReferences === undefined) {
            for (let aA = 0; aA < this.totalSlotCount; aA++) {
                const au = aA * SLOT_METADATA_COUNT;
                if (this.slotMetaDatas[au + SLOT_METADATA_OWNER] !== SLOT_OWNER_FREE) {
                    packet.p4(aA);
                    packet.p4(this.slotMetaDatas[au + SLOT_METADATA_OWNER]);
                    packet.p2(this.slotMetaDatas[au + SLOT_METADATA_SIZE]);
                    packet.p1(this.slotMetaDatas[au + SLOT_METADATA_OCCUPIED]);
                    slotMetaDatasCount++;
                }
            }
            for (const aC in this.texturesReferences) {
                packet.p4(Number(aC));
                this.texturesReferences[aC].serializeToPacket(packet);
                textureReferencesCount++;
            }
        } else {
            for (let aw = 0; aw < targetReferences.length; aw++) {
                packet.p4(targetReferences[aw].textureId);
                this.texturesReferences[targetReferences[aw].textureId].serializeToPacket(packet);
                textureReferencesCount++;
            }
            packet.p4(-1);
            this.texturesReferences[-1].serializeToPacket(packet);
            textureReferencesCount++;
        }
        const endPos = packet.getPos();
        packet.setPos(headerPos);
        packet.p4(slotMetaDatasCount);
        packet.p4(textureReferencesCount);
        packet.setPos(endPos);
    }

    updateTextureInfoSlotIDs(textureInfos: TextureInfo[], returnSlotIDs?: boolean) {
        if (returnSlotIDs) {
            const slotIDs: Record<number, number> = {};
            for (let i = 0; i < textureInfos.length; i++) {
                const slotID = this.getTextureSlotID(textureInfos[i].textureId);
                slotIDs[textureInfos[i].atlasSlotID] = slotID;
                textureInfos[i].setAtlasSlotID(slotID);
            }
            return slotIDs;
        } else {
            for (let i = 0; i < textureInfos.length; i++) {
                textureInfos[i].setAtlasSlotID(this.getTextureSlotID(textureInfos[i].textureId));
            }
        }
    }

    getTextureSize(textureId: number) {
        const reference = this.texturesReferences[textureId];
        if (reference === undefined) {
            return 64;
        } else {
            return reference.size * TextureAtlasSettings.atlasTextureScale;
        }
    }

    useTextures(textureInfos: TextureInfo[]) {
        for (let i = 0; i < textureInfos.length; i++) {
            const textureId = textureInfos[i].textureId;
            if (textureId !== -1) {
                if (this.texturesReferences[textureId] === undefined) {
                }
                this.texturesReferences[textureId].referencers++;
            }
        }
    }

    unuseTextures(textureInfos: TextureInfo[]) {
        for (let i = 0; i < textureInfos.length; i++) {
            const textureId = textureInfos[i].textureId;
            if (textureId !== -1) {
                const reference = this.texturesReferences[textureId];
                reference.referencers--;
                if (reference.referencers < 1) {
                    this.deferredTextureDeletions.push(textureId);
                }
            }
        }
    }

    isTexturesReady(textureInfos: TextureInfo[]) {
        for (let i = 0; i < textureInfos.length; i++) {
            if (this.texturesReferences[textureInfos[i].textureId] === undefined) {
                return false;
            }
        }
        return true;
    }

    texturesReady(textureInfos: TextureInfo[]) {
        for (let i = 0; i < textureInfos.length; i++) {
            if (this.texturesReferences[textureInfos[i].textureId] === undefined) {
                return false;
            }
            if (this.deferredTextureAdditions[textureInfos[i].textureId] === true) {
                return false;
            }
        }
        return true;
    }

    isTextureAtlasUsed() {
        for (let slotID = 0; slotID < this.totalSlotCount; slotID++) {
            const textureId = this.slotMetaDatas[slotID * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER];
            if (textureId !== SLOT_OWNER_FREE && this.texturesReferences[textureId].referencers > 0) {
                return true;
            }
        }
        return false;
    }

    addReferences(references: TextureInfo[]) {
        const emptyAreas = new Array<AtlasArea | null>(references.length);
        for (let i = 0; i < references.length; i++) {
            const textureId = references[i].textureId;
            const size = references[i].size;
            if (this.texturesReferences[textureId] === undefined) {
                emptyAreas[i] = this.findEmptyArea(textureId, size);
                if (emptyAreas[i] === null) {
                    for (let aA = 0; aA < this.slotCount; aA++) {
                        for (let av = 0; av < this.slotCount; av++) {
                            const at = (aA * this.slotCount + av) * SLOT_METADATA_COUNT;
                            if (
                                this.slotMetaDatas[at + SLOT_METADATA_OWNER] !== SLOT_OWNER_FREE &&
                                this.slotMetaDatas[at + SLOT_METADATA_OCCUPIED] === 1
                            ) {
                                this.slotMetaDatas[at + SLOT_METADATA_OWNER] = SLOT_OWNER_FREE;
                                this.slotMetaDatas[at + SLOT_METADATA_OCCUPIED] = 0;
                            }
                        }
                    }
                    for (const textureId in this.texturesReferences) {
                        if (this.texturesReferences[textureId].provisional) {
                            delete this.texturesReferences[textureId];
                        }
                    }
                    return false;
                } else {
                    this.makeAreaOccupied(textureId, size, emptyAreas[i]);
                }
            }
        }
        for (let i = 0; i < references.length; i++) {
            const textureId = references[i].textureId;
            if (this.texturesReferences[textureId].provisional) {
                this.addTexture(textureId, references[i].size, references[i].member1337, references[i].alphaMode, emptyAreas[i]);
            }
        }
        return true;
    }

    service() {
        if (this.hasDeferredTextureUpdates) {
            let complete = true;
            for (const textureIdRaw in this.deferredTextureAdditions) {
                const textureId = parseInt(textureIdRaw);
                const textureData = this.textureManager.getTexture(textureId, this.texturesReferences[textureId].size, this.floatTexels);
                if (textureData === null) {
                    complete = false;
                } else if (textureData !== undefined) {
                    const reference = this.texturesReferences[textureId];
                    const baseSize = reference.size * TextureAtlasSettings.atlasTextureScale;
                    const repeatedSize = baseSize + TextureAtlasSettings.atlasCellSize * 2;
                    let texels = this.scaleTextureData(textureData.getData(), reference.size, reference.size, this.floatTexels);
                    texels = this.repeatTextureData(texels, baseSize, baseSize, this.floatTexels);
                    this.addTextureData(
                        reference.x * TextureAtlasSettings.atlasCellSize,
                        reference.y * TextureAtlasSettings.atlasCellSize,
                        repeatedSize,
                        repeatedSize,
                        false,
                        texels
                    );
                    delete this.deferredTextureAdditions[textureId];
                }
            }
            if (complete) {
                this.hasDeferredTextureUpdates = false;
            }
        }
        if (this.deferredTextureDeletions.length > 0) {
            for (let i = 0; i < this.deferredTextureDeletions.length; i++) {
                const textureId = this.deferredTextureDeletions[i];
                if (this.texturesReferences[textureId] === undefined || this.texturesReferences[textureId].referencers > 0) {
                    continue;
                }
                this.bindFramebuffer();
                this.deleteTextureReference(textureId);
            }
            this.unbindFramebuffer();
            this.deferredTextureDeletions.length = 0;
        }
        this.updateFramebuffer();
    }

    printEntries(atlasName: string) {
        console.log('Texture atlas entries for atlas ' + atlasName + ':');
        for (const textureId in this.texturesReferences) {
            const reference = this.texturesReferences[textureId];
            console.log(
                textureId +
                    ' === x ' +
                    reference.x +
                    ', y ' +
                    reference.y +
                    ', size ' +
                    reference.size * TextureAtlasSettings.atlasTextureScale +
                    ' (source ' +
                    reference.size +
                    '), referencers ' +
                    reference.referencers +
                    ', provisional ' +
                    reference.provisional
            );
        }
    }

    applyAnisotropicFilter() {
        this.primaryTexture.setFilterAnistropic(true);
    }

    getTextureId() {
        // Batch atlas writes, but never draw a newly populated cell with stale mip levels.
        if (this.texture.isMipmapsDirty()) {
            this.texture.generateMipmaps();
        }
        return this.texture.getTextureId();
    }

    destroy() {
        this.texture.decRefCount();
    }

    private findEmptyArea(textureId: number, size: number): AtlasArea | null {
        const neededArea = (size * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.atlasCellSize + 2;
        for (let baseY = 0; baseY < this.slotCount; baseY++) {
            slotFind: for (let baseX = 0; baseX < this.slotCount; baseX++) {
                if (this.slotMetaDatas[(baseY * this.slotCount + baseX) * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER] === SLOT_OWNER_FREE) {
                    if (baseX + neededArea > this.slotCount) {
                        continue slotFind;
                    }
                    if (baseY + neededArea > this.slotCount) {
                        continue slotFind;
                    }
                    for (let slotY = baseY; slotY < baseY + neededArea; slotY++) {
                        for (let slotX = baseX; slotX < baseX + neededArea; slotX++) {
                            if (
                                this.slotMetaDatas[(slotY * this.slotCount + slotX) * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER] !==
                                SLOT_OWNER_FREE
                            ) {
                                continue slotFind;
                            }
                        }
                    }
                    return {
                        x: baseX,
                        y: baseY
                    };
                }
            }
        }
        return null;
    }

    private makeAreaOccupied(textureId: number, size: number, area: AtlasArea) {
        const areaSize = (size * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.atlasCellSize + 2;
        for (let areaY = area.y; areaY < area.y + areaSize; areaY++) {
            for (let areaX = area.x; areaX < area.x + areaSize; areaX++) {
                const slotMetaDataIndex = (areaY * this.slotCount + areaX) * SLOT_METADATA_COUNT;
                this.slotMetaDatas[slotMetaDataIndex + SLOT_METADATA_OWNER] = textureId;
                this.slotMetaDatas[slotMetaDataIndex + SLOT_METADATA_SIZE] = size;
                this.slotMetaDatas[slotMetaDataIndex + SLOT_METADATA_OCCUPIED] = 1;
            }
        }
        this.texturesReferences[textureId] = new TextureAtlasReference(area.x, area.y, size);
    }

    private getFramebuffer() {
        let framebuffer: Framebuffer;
        if (this.floatTexels) {
            if (floatFramebuffer === undefined) {
                floatFramebuffer = this.rt7Core.createTexture(this.textureSize, this.textureSize, false, false, true, true);
            }
            framebuffer = floatFramebuffer;
        } else {
            if (integerFramebuffer === undefined) {
                integerFramebuffer = this.rt7Core.createTexture(this.textureSize, this.textureSize, false, false, false, true);
            }
            framebuffer = integerFramebuffer;
        }
        return framebuffer;
    }

    private updateFramebuffer() {
        if (!isUseFramebuffer() || this.textureUpdatesCount === 0) {
            return;
        }
        const framebuffer = this.getFramebuffer();
        if (!this.framebufferBound) {
            this.rt7Core.bindOnscreenFramebuffer(framebuffer);
        }
        framebuffer.setColorRenderbufferTexture(this.texture);
        if (!this.framebufferBound) {
            this.rt7Core.bindOnscreenFramebuffer(null);
        }
        this.rt7Core.blitTextureToFramebuffer(this.primaryTexture, framebuffer, false, 1, undefined, undefined);
        this.rt7Core.bindOnscreenFramebuffer(null);
        this.texture.mipmapsDirty = true;
        this.textureUpdatesCount = 0;
    }

    private bindFramebuffer() {
        if (!this.framebufferBound) {
            const framebuffer = this.getFramebuffer();
            this.rt7Core.bindOnscreenFramebuffer(framebuffer);
            framebuffer.setColorRenderbufferTexture(this.primaryTexture);
            this.rt7Core.pushClipping();
            this.framebufferBound = true;
        }
    }

    private unbindFramebuffer() {
        if (this.framebufferBound) {
            this.rt7Core.bindOnscreenFramebuffer(null);
            this.rt7Core.popClipping();
            this.framebufferBound = false;
        }
    }

    private clearSlotRegion(slotX: number, slotY: number, size: number, red: number, green: number, blue: number, alpha: number) {
        this.rt7Core.setClipping(
            slotX * TextureAtlasSettings.atlasCellSize,
            this.textureSize - slotY * TextureAtlasSettings.atlasCellSize - size,
            size,
            size
        );
        this.rt7Core.enableScissorTest();
        this.rt7Core.gl.clearColor(red, green, blue, alpha);
        this.rt7Core.gl.clear(this.rt7Core.gl.COLOR_BUFFER_BIT);
        this.rt7Core.disableScissorTest();
        if (isUseFramebuffer()) {
            this.textureUpdatesCount++;
        } else {
            this.texture.mipmapsDirty = true;
        }
    }

    private addTexture(textureId: number, size: number, clear: boolean, alphaMode: number, emptyArea: AtlasArea) {
        const scaledSize = size * TextureAtlasSettings.atlasTextureScale;
        const emptyAreaSize = scaledSize / TextureAtlasSettings.atlasCellSize + 2;
        const clearSize = scaledSize + TextureAtlasSettings.atlasCellSize * 2;
        for (let emptyAreaY = emptyArea.y; emptyAreaY < emptyArea.y + emptyAreaSize; emptyAreaY++) {
            for (let emptyAreaX = emptyArea.x; emptyAreaX < emptyArea.x + emptyAreaSize; emptyAreaX++) {
                this.slotMetaDatas[(emptyAreaY * this.slotCount + emptyAreaX) * SLOT_METADATA_COUNT + SLOT_METADATA_OCCUPIED] = 0;
            }
        }
        this.texturesReferences[textureId].provisional = false;
        const texture = this.textureManager.getTexture(textureId, size, this.floatTexels);
        if (texture === null) {
            if (clear && alphaMode !== AlphaMode.OPAQUE) {
                this.bindFramebuffer();
                this.clearSlotRegion(emptyArea.x, emptyArea.y, clearSize, 1, 1, 1, 0);
                this.unbindFramebuffer();
            }
            this.deferredTextureAdditions[textureId] = true;
            this.hasDeferredTextureUpdates = true;
        } else if (texture !== undefined) {
            let texels = this.scaleTextureData(texture.getData(), size, size, this.floatTexels);
            texels = this.repeatTextureData(texels, scaledSize, scaledSize, this.floatTexels);
            this.addTextureData(
                emptyArea.x * TextureAtlasSettings.atlasCellSize,
                emptyArea.y * TextureAtlasSettings.atlasCellSize,
                clearSize,
                clearSize,
                false,
                texels
            );
        }
    }

    private deleteTextureReference(textureId: number) {
        const reference = this.texturesReferences[textureId];
        const areaSize = reference.size * TextureAtlasSettings.atlasTextureScale + TextureAtlasSettings.atlasCellSize * 2;
        this.clearSlotRegion(reference.x, reference.y, areaSize, 1, 1, 1, 1);
        delete this.texturesReferences[textureId];
        const ax = (reference.size * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.atlasCellSize + 2;
        for (let slotY = reference.y; slotY < reference.y + ax; slotY++) {
            for (let slotX = reference.x; slotX < reference.x + ax; slotX++) {
                const at = (slotY * this.slotCount + slotX) * SLOT_METADATA_COUNT;
                this.slotMetaDatas[at + SLOT_METADATA_OWNER] = SLOT_OWNER_FREE;
                this.slotMetaDatas[at + SLOT_METADATA_OCCUPIED] = 0;
            }
        }
        delete this.deferredTextureAdditions[textureId];
    }

    private addTextureData(x: number, y: number, width: number, height: number, av: boolean, data: TexturePixels) {
        this.textureUpdatesCount++;
        this.primaryTexture.updateRegion(x, y, width, height, av, data);
    }

    private scaleTextureData(data: ArrayBuffer | TexturePixels, width: number, height: number, floatTexels: boolean) {
        if (TextureAtlasSettings.atlasTextureScale === 1) {
            return data;
        }
        const scaledWidth = width * TextureAtlasSettings.atlasTextureScale;
        const scaledHeight = height * TextureAtlasSettings.atlasTextureScale;
        let scaled: TexturePixels, source: TexturePixels;
        if (floatTexels) {
            source = new Float32Array(data);
            scaled = new Float32Array(scaledWidth * scaledHeight * 4);
        } else {
            source = new Uint8Array(data);
            scaled = new Uint8Array(scaledWidth * scaledHeight * 4);
        }
        for (let x = 0; x < scaledHeight; x++) {
            for (let y = 0; y < scaledWidth; y++) {
                const sourceX = (x / (scaledHeight - 1)) * (height - 1);
                const sourceY = (y / (scaledWidth - 1)) * (width - 1);
                const sourceOffset = (Math.floor(sourceX) * width + Math.floor(sourceY)) * 4;
                const destOffset = (x * scaledWidth + y) * 4;
                for (let index = 0; index < 4; index++) {
                    scaled[destOffset + index] = source[sourceOffset + index];
                }
            }
        }
        return scaled;
    }

    private repeatTextureData(data: ArrayBuffer | TexturePixels, width: number, height: number, floatTexels: boolean) {
        const cellSize = TextureAtlasSettings.atlasCellSize;
        const repeatedWidth = width + cellSize * 2;
        const repeatedHeight = height + cellSize * 2;
        let sourceTexels: TexturePixels, repeatedTexels: TexturePixels;
        if (floatTexels) {
            sourceTexels = new Float32Array(data);
            repeatedTexels = new Float32Array(repeatedWidth * repeatedHeight * 4);
        } else {
            sourceTexels = new Uint8Array(data);
            repeatedTexels = new Uint8Array(repeatedWidth * repeatedHeight * 4);
        }
        for (let x = 0; x < height; x++) {
            for (let y = 0; y < width; y++) {
                const sourceOffset = x * width + y;
                const destOffset = (x + cellSize) * repeatedWidth + (y + cellSize);
                for (let index = 0; index < 4; index++) {
                    repeatedTexels[destOffset * 4 + index] = sourceTexels[sourceOffset * 4 + index];
                }
            }
        }
        const aw = repeatedWidth * cellSize + cellSize;
        const aO = aw + (height - 1) * repeatedWidth;
        const av = aw;
        const aT = aw + width - 1;
        for (let aY = 0; aY < cellSize; aY++) {
            for (let aS = 0; aS < width; aS++) {
                const aB = aw - (aY + 1) * repeatedWidth + aS;
                const ay = aO - aY * repeatedWidth + aS;
                for (let index = 0; index < 4; index++) {
                    repeatedTexels[aB * 4 + index] = repeatedTexels[ay * 4 + index];
                }
                const aM = aO + (aY + 1) * repeatedWidth + aS;
                const az = aw + aY * repeatedWidth + aS;
                for (let index = 0; index < 4; index++) {
                    repeatedTexels[aM * 4 + index] = repeatedTexels[az * 4 + index];
                }
            }
            for (let aS = 0; aS < height; aS++) {
                const ax = av - (aY + 1) + aS * repeatedWidth;
                const aV = aT - aY + aS * repeatedWidth;
                for (let index = 0; index < 4; index++) {
                    repeatedTexels[ax * 4 + index] = repeatedTexels[aV * 4 + index];
                }
                const aF = aT + (aY + 1) + aS * repeatedWidth;
                const aC = av + aY + aS * repeatedWidth;
                for (let index = 0; index < 4; index++) {
                    repeatedTexels[aF * 4 + index] = repeatedTexels[aC * 4 + index];
                }
            }
        }
        const aP = aw;
        const aK = aP + height - (cellSize + 1);
        const aJ = aP + (height - cellSize) * repeatedWidth;
        const aD = aJ + height - (cellSize + 1);
        for (let aE = 0; aE < cellSize; aE++) {
            for (let aG = 0; aG < cellSize; aG++) {
                for (let index = 0; index < 4; index++) {
                    repeatedTexels[(aE * repeatedWidth + aG) * 4 + index] = repeatedTexels[(aD + aE * repeatedWidth + aG) * 4 + index];
                    repeatedTexels[((aE + 1) * repeatedWidth - cellSize + aG) * 4 + index] =
                        repeatedTexels[(aJ + aE * repeatedWidth + aG) * 4 + index];
                    repeatedTexels[(repeatedWidth * (repeatedHeight - cellSize + aE) + aG) * 4 + index] =
                        repeatedTexels[(aK + aE * repeatedWidth + aG) * 4 + index];
                    repeatedTexels[(repeatedWidth * (repeatedHeight - cellSize + aE + 1) - cellSize + aG) * 4 + index] =
                        repeatedTexels[(aP + aE * repeatedWidth + aG) * 4 + index];
                }
            }
        }
        return repeatedTexels;
    }

    private initAtlas() {
        if (this.floatTexels) {
            this.slotCount = TextureAtlasSettings.atlasHeight;
        } else {
            this.slotCount = TextureAtlasSettings.atlasWidth;
        }
        this.totalSlotCount = this.slotCount * this.slotCount;
        this.textureSize = this.slotCount * TextureAtlasSettings.atlasCellSize;
        const textureSizeBits = Math.ceil(Math.log(this.textureSize) / Math.log(2));
        this.textureSize = Math.pow(2, textureSizeBits);
        if (this.slotMetaDatas === undefined) {
            this.slotMetaDatas = new Int32Array(this.totalSlotCount * SLOT_METADATA_COUNT);
            for (let cellId = 0; cellId < this.totalSlotCount; cellId++) {
                this.slotMetaDatas[cellId * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER] = SLOT_OWNER_FREE;
            }
        }
        for (let ax = 0; ax < 3; ax++) {
            for (let au = 0; au < 3; au++) {
                const at = (ax * this.slotCount + au) * SLOT_METADATA_COUNT;
                this.slotMetaDatas[at + SLOT_METADATA_OWNER] = SLOT_OWNER_WHITE;
                this.slotMetaDatas[at + SLOT_METADATA_SIZE] = TextureAtlasSettings.atlasCellSize;
                this.slotMetaDatas[at + SLOT_METADATA_OCCUPIED] = 0;
            }
        }
        this.texturesReferences[SLOT_OWNER_WHITE] = new TextureAtlasReference(1, 1, TextureAtlasSettings.atlasCellSize);
        this.texturesReferences[SLOT_OWNER_WHITE].provisional = false;
    }
}
