// 858 f.dkv, g.fcg, bootstrap.bnm (module 138)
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
const s = new Array(5);
const d = new Array(5);
let integerFramebuffer;
let floatFramebuffer;
let useFramebuffer = undefined;
const isUseFramebuffer = function () {
    if (useFramebuffer === undefined) {
        useFramebuffer = ClientPlatform.isMacOS();
    }
    return useFramebuffer;
};
const j = new Array(5);
const o = new Array(5);
const e = function (v, u) {
    const y = v / TextureAtlasSettings.atlasCellSize;
    if (!u) {
        if (j[y] !== undefined) {
            return j[y];
        } else {
            var x: any = new Uint8Array(v * v * 4);
            j[y] = x;
            return x;
        }
    } else if (o[y] !== undefined) {
        return o[y];
    } else {
        var x: any = new Float32Array(v * v * 4);
        o[y] = x;
        return x;
    }
};
class TextureAtlasReference {
    declare x: any;
    declare y: any;
    declare size: any;
    declare referencers: number;
    declare provisional: boolean;
    constructor(x, y, size, packet?: any) {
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
    serializeToPacket(packet) {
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
export function TextureAtlas(params) {
    const TextureAtlas = {} as {
        getSlotCount: () => any;
        getAtlasTextureSize: () => any;
        getID: () => any;
        isFloatTexture: () => boolean;
        createSubTextureAtlas: (textureReferences?: any) => any;
        serializeTextureReferences: (packet?: any, targetReferences?: any) => void;
        updateTextureInfoSlotIDs: (textureInfos?: any, returnSlotIDs?: any) => any;
        getTextureSlotID: typeof getTextureSlotID;
        getTextureSize: typeof getTextureSize;
        useTextures: (textureInfos?: any) => void;
        unuseTextures: (textureInfos?: any) => void;
        isTexturesReady: typeof isTexturesReady;
        texturesReady: (textureInfos?: any) => boolean;
        isTextureAtlasUsed: () => boolean;
        addReferences: typeof addReferences;
        service: () => void;
        printEntries: typeof printEntries;
        applyAnisotropicFilter: typeof applyAnisotropicFilter;
        getTextureId: typeof getTextureId;
        destroy: typeof destroy;
    };
    let rt7Core;
    let textureManager;
    let slotCount;
    TextureAtlas.getSlotCount = function () {
        return slotCount;
    };
    let totalSlotCount;
    let textureSize;
    TextureAtlas.getAtlasTextureSize = function () {
        return textureSize;
    };
    let id;
    TextureAtlas.getID = function () {
        return id;
    };
    let floatTexels = false;
    TextureAtlas.isFloatTexture = function () {
        return floatTexels;
    };
    let slotMetaDatas;
    let texturesReferences = {} as Record<string, any>;
    const deferredTextureAdditions = {} as Record<string, any>;
    let hasDeferredTextureUpdates = false;
    let texture;
    let primaryTexture;
    const deferredTextureDeletions = [];
    let framebufferBound = false;
    let textureUpdatesCount = 0;
    TextureAtlas.createSubTextureAtlas = function (textureReferences) {
        const textureAtlas: {
            id: number;
            floatTexels: boolean;
            slotMetaDatas?: Int32Array;
            texturesReferences?: typeof texturesReferences;
        } = { id, floatTexels };
        if (textureReferences === undefined) {
            textureAtlas.slotMetaDatas = slotMetaDatas;
            textureAtlas.texturesReferences = texturesReferences;
        } else {
            const subTextureReferences = {} as Record<string, any>;
            for (let i = 0; i < textureReferences.length; i++) {
                const reference = texturesReferences[textureReferences[i].textureId];
                subTextureReferences[textureReferences[i].textureId] = reference.clone();
            }
            if (texturesReferences[-1] !== undefined) {
                subTextureReferences[-1] = texturesReferences[-1].clone();
            }
            textureAtlas.texturesReferences = subTextureReferences;
        }
        return textureAtlas;
    };
    TextureAtlas.serializeTextureReferences = function (packet, targetReferences) {
        packet.p2(id);
        packet.p1(floatTexels ? 1 : 0);
        const headerPos = packet.getPos();
        packet.setPos(headerPos + 8);
        let slotMetaDatasCount = 0,
            textureReferencesCount = 0;
        if (targetReferences === undefined) {
            for (let aA = 0; aA < totalSlotCount; aA++) {
                const au = aA * SLOT_METADATA_COUNT;
                if (slotMetaDatas[au + SLOT_METADATA_OWNER] !== SLOT_OWNER_FREE) {
                    packet.p4(aA);
                    packet.p4(slotMetaDatas[au + SLOT_METADATA_OWNER]);
                    packet.p2(slotMetaDatas[au + SLOT_METADATA_SIZE]);
                    packet.p1(slotMetaDatas[au + SLOT_METADATA_OCCUPIED]);
                    slotMetaDatasCount++;
                }
            }
            for (let aC in texturesReferences) {
                packet.p4(aC);
                texturesReferences[aC].serializeToPacket(packet);
                textureReferencesCount++;
            }
        } else {
            for (let aw = 0; aw < targetReferences.length; aw++) {
                packet.p4(targetReferences[aw].textureId);
                texturesReferences[targetReferences[aw].textureId].serializeToPacket(packet);
                textureReferencesCount++;
            }
            packet.p4(-1);
            texturesReferences[-1].serializeToPacket(packet);
            textureReferencesCount++;
        }
        const endPos = packet.getPos();
        packet.setPos(headerPos);
        packet.p4(slotMetaDatasCount);
        packet.p4(textureReferencesCount);
        packet.setPos(endPos);
    };
    TextureAtlas.updateTextureInfoSlotIDs = function (textureInfos, returnSlotIDs) {
        if (returnSlotIDs) {
            const slotIDs = {} as Record<string, any>;
            for (var i = 0; i < textureInfos.length; i++) {
                const slotID = getTextureSlotID(textureInfos[i].textureId);
                slotIDs[textureInfos[i].atlasSlotID] = slotID;
                textureInfos[i].setAtlasSlotID(slotID);
            }
            return slotIDs;
        } else {
            for (var i = 0; i < textureInfos.length; i++) {
                textureInfos[i].setAtlasSlotID(getTextureSlotID(textureInfos[i].textureId));
            }
        }
    };
    var getTextureSlotID = function (textureId) {
        const reference = texturesReferences[textureId];
        if (reference === undefined) {
            return 0;
        } else {
            return (reference.y + 1) * slotCount + reference.x + 1;
        }
    };
    TextureAtlas.getTextureSlotID = getTextureSlotID;
    const getTextureSize = function (textureId) {
        const reference = texturesReferences[textureId];
        if (reference === undefined) {
            return 64;
        } else {
            return reference.size * TextureAtlasSettings.atlasTextureScale;
        }
    };
    TextureAtlas.getTextureSize = getTextureSize;
    TextureAtlas.useTextures = function (textureInfos) {
        for (let i = 0; i < textureInfos.length; i++) {
            const textureId = textureInfos[i].textureId;
            if (textureId !== -1) {
                if (texturesReferences[textureId] === undefined) {
                }
                texturesReferences[textureId].referencers++;
            }
        }
    };
    TextureAtlas.unuseTextures = function (textureInfos) {
        for (let i = 0; i < textureInfos.length; i++) {
            const textureId = textureInfos[i].textureId;
            if (textureId !== -1) {
                const reference = texturesReferences[textureId];
                reference.referencers--;
                if (reference.referencers < 1) {
                    deferredTextureDeletions.push(textureId);
                }
            }
        }
    };
    const isTexturesReady = function (textureInfos) {
        for (let i = 0; i < textureInfos.length; i++) {
            if (texturesReferences[textureInfos[i].textureId] === undefined) {
                return false;
            }
        }
        return true;
    };
    TextureAtlas.isTexturesReady = isTexturesReady;
    TextureAtlas.texturesReady = function (textureInfos) {
        for (let i = 0; i < textureInfos.length; i++) {
            if (texturesReferences[textureInfos[i].textureId] === undefined) {
                return false;
            }
            if (deferredTextureAdditions[textureInfos[i].textureId] === true) {
                return false;
            }
        }
        return true;
    };
    TextureAtlas.isTextureAtlasUsed = function () {
        for (let slotID = 0; slotID < totalSlotCount; slotID++) {
            const textureId = slotMetaDatas[slotID * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER];
            if (textureId !== SLOT_OWNER_FREE && texturesReferences[textureId].referencers > 0) {
                return true;
            }
        }
        return false;
    };
    const addReferences = function (references) {
        const emptyAreas = new Array(references.length);
        for (var i = 0; i < references.length; i++) {
            var textureId: any = references[i].textureId;
            const size = references[i].size;
            if (texturesReferences[textureId] === undefined) {
                emptyAreas[i] = findEmptyArea(textureId, size);
                if (emptyAreas[i] === null) {
                    for (let aA = 0; aA < slotCount; aA++) {
                        for (let av = 0; av < slotCount; av++) {
                            const at = (aA * slotCount + av) * SLOT_METADATA_COUNT;
                            if (
                                slotMetaDatas[at + SLOT_METADATA_OWNER] !== SLOT_OWNER_FREE &&
                                slotMetaDatas[at + SLOT_METADATA_OCCUPIED] === 1
                            ) {
                                slotMetaDatas[at + SLOT_METADATA_OWNER] = SLOT_OWNER_FREE;
                                slotMetaDatas[at + SLOT_METADATA_OCCUPIED] = 0;
                            }
                        }
                    }
                    for (const textureId in texturesReferences) {
                        if (texturesReferences[textureId].provisional) {
                            delete texturesReferences[textureId];
                        }
                    }
                    return false;
                } else {
                    makeAreaOccupied(textureId, size, emptyAreas[i]);
                }
            }
        }
        for (var i = 0; i < references.length; i++) {
            var textureId: any = references[i].textureId;
            if (texturesReferences[textureId].provisional) {
                addTexture(textureId, references[i].size, references[i].member1337, references[i].alphaMode, emptyAreas[i]);
            }
        }
        return true;
    };
    TextureAtlas.addReferences = addReferences;
    var findEmptyArea = function (textureId, size) {
        const neededArea = (size * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.atlasCellSize + 2;
        for (let baseY = 0; baseY < slotCount; baseY++) {
            slotFind: for (let baseX = 0; baseX < slotCount; baseX++) {
                if (slotMetaDatas[(baseY * slotCount + baseX) * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER] === SLOT_OWNER_FREE) {
                    if (baseX + neededArea > slotCount) {
                        continue slotFind;
                    }
                    if (baseY + neededArea > slotCount) {
                        continue slotFind;
                    }
                    for (let slotY = baseY; slotY < baseY + neededArea; slotY++) {
                        for (let slotX = baseX; slotX < baseX + neededArea; slotX++) {
                            if (
                                slotMetaDatas[(slotY * slotCount + slotX) * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER] !== SLOT_OWNER_FREE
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
    };
    var makeAreaOccupied = function (textureId, size, area) {
        const areaSize = (size * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.atlasCellSize + 2;
        for (let areaY = area.y; areaY < area.y + areaSize; areaY++) {
            for (let areaX = area.x; areaX < area.x + areaSize; areaX++) {
                const slotMetaDataIndex = (areaY * slotCount + areaX) * SLOT_METADATA_COUNT;
                slotMetaDatas[slotMetaDataIndex + SLOT_METADATA_OWNER] = textureId;
                slotMetaDatas[slotMetaDataIndex + SLOT_METADATA_SIZE] = size;
                slotMetaDatas[slotMetaDataIndex + SLOT_METADATA_OCCUPIED] = 1;
            }
        }
        texturesReferences[textureId] = new TextureAtlasReference(area.x, area.y, size);
    };
    const getFramebuffer = function () {
        let framebuffer;
        if (floatTexels) {
            if (floatFramebuffer === undefined) {
                floatFramebuffer = rt7Core.createTexture(textureSize, textureSize, false, false, true, true);
            }
            framebuffer = floatFramebuffer;
        } else {
            if (integerFramebuffer === undefined) {
                integerFramebuffer = rt7Core.createTexture(textureSize, textureSize, false, false, false, true);
            }
            framebuffer = integerFramebuffer;
        }
        return framebuffer;
    };
    const updateFramebuffer = function () {
        if (!isUseFramebuffer() || textureUpdatesCount === 0) {
            return;
        }
        const framebuffer = getFramebuffer();
        if (!framebufferBound) {
            rt7Core.bindOnscreenFramebuffer(framebuffer);
        }
        framebuffer.setColorRenderbufferTexture(texture);
        if (!framebufferBound) {
            rt7Core.bindOnscreenFramebuffer(null);
        }
        rt7Core.blitTextureToFramebuffer(primaryTexture, framebuffer, false, 1, undefined, undefined);
        rt7Core.bindOnscreenFramebuffer(null);
        texture.mipmapsDirty = true;
        textureUpdatesCount = 0;
    };
    const bindFramebuffer = function () {
        if (!framebufferBound) {
            const framebuffer = getFramebuffer();
            rt7Core.bindOnscreenFramebuffer(framebuffer);
            framebuffer.setColorRenderbufferTexture(primaryTexture);
            rt7Core.pushClipping();
            framebufferBound = true;
        }
    };
    const unbindFramebuffer = function () {
        if (framebufferBound) {
            rt7Core.bindOnscreenFramebuffer(null);
            rt7Core.popClipping();
            framebufferBound = false;
        }
    };
    const clearSlotRegion = function (slotX, slotY, size, red, green, blue, alpha) {
        rt7Core.setClipping(
            slotX * TextureAtlasSettings.atlasCellSize,
            textureSize - slotY * TextureAtlasSettings.atlasCellSize - size,
            size,
            size
        );
        rt7Core.enableScissorTest();
        rt7Core.gl.clearColor(red, green, blue, alpha);
        rt7Core.gl.clear(rt7Core.gl.COLOR_BUFFER_BIT);
        rt7Core.disableScissorTest();
        if (isUseFramebuffer()) textureUpdatesCount++;
        else texture.mipmapsDirty = true;
    };
    var addTexture = function (textureId, size, clear, alphaMode, emptyArea) {
        const scaledSize = size * TextureAtlasSettings.atlasTextureScale;
        const emptyAreaSize = scaledSize / TextureAtlasSettings.atlasCellSize + 2;
        const clearSize = scaledSize + TextureAtlasSettings.atlasCellSize * 2;
        for (let emptyAreaY = emptyArea.y; emptyAreaY < emptyArea.y + emptyAreaSize; emptyAreaY++) {
            for (let emptyAreaX = emptyArea.x; emptyAreaX < emptyArea.x + emptyAreaSize; emptyAreaX++) {
                slotMetaDatas[(emptyAreaY * slotCount + emptyAreaX) * SLOT_METADATA_COUNT + SLOT_METADATA_OCCUPIED] = 0;
            }
        }
        texturesReferences[textureId].provisional = false;
        const texture = textureManager.getTexture(textureId, size, floatTexels);
        if (texture === null) {
            if (clear && alphaMode !== AlphaMode.OPAQUE) {
                bindFramebuffer();
                clearSlotRegion(emptyArea.x, emptyArea.y, clearSize, 1, 1, 1, 0);
                unbindFramebuffer();
            }
            deferredTextureAdditions[textureId] = true;
            hasDeferredTextureUpdates = true;
        } else if (texture !== undefined) {
            let texels = scaleTextureData(texture.getData(), size, size, floatTexels);
            texels = repeatTextureData(texels, scaledSize, scaledSize, floatTexels);
            addTextureData(
                emptyArea.x * TextureAtlasSettings.atlasCellSize,
                emptyArea.y * TextureAtlasSettings.atlasCellSize,
                clearSize,
                clearSize,
                false,
                texels
            );
        }
    };
    const deleteTextureReference = function (textureId) {
        const reference = texturesReferences[textureId];
        const areaSize = reference.size * TextureAtlasSettings.atlasTextureScale + TextureAtlasSettings.atlasCellSize * 2;
        clearSlotRegion(reference.x, reference.y, areaSize, 1, 1, 1, 1);
        delete texturesReferences[textureId];
        const ax = (reference.size * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.atlasCellSize + 2;
        for (let slotY = reference.y; slotY < reference.y + ax; slotY++) {
            for (let slotX = reference.x; slotX < reference.x + ax; slotX++) {
                const at = (slotY * slotCount + slotX) * SLOT_METADATA_COUNT;
                slotMetaDatas[at + SLOT_METADATA_OWNER] = SLOT_OWNER_FREE;
                slotMetaDatas[at + SLOT_METADATA_OCCUPIED] = 0;
            }
        }
        delete deferredTextureAdditions[textureId];
    };
    var addTextureData = function (x, y, width, height, av, data) {
        textureUpdatesCount++;
        primaryTexture.updateRegion(x, y, width, height, av, data);
    };
    var scaleTextureData = function (data, width, height, floatTexels) {
        if (TextureAtlasSettings.atlasTextureScale === 1) {
            return data;
        }
        const scaledWidth = width * TextureAtlasSettings.atlasTextureScale;
        const scaledHeight = height * TextureAtlasSettings.atlasTextureScale;
        let scaled, source;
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
    };
    var repeatTextureData = function (data, width, height, floatTexels) {
        const cellSize = TextureAtlasSettings.atlasCellSize;
        const repeatedWidth = width + cellSize * 2;
        const repeatedHeight = height + cellSize * 2;
        let sourceTexels, repaetedTexels;
        if (floatTexels) {
            sourceTexels = new Float32Array(data);
            repaetedTexels = new Float32Array(repeatedWidth * repeatedHeight * 4);
        } else {
            sourceTexels = new Uint8Array(data);
            repaetedTexels = new Uint8Array(repeatedWidth * repeatedHeight * 4);
        }
        for (let x = 0; x < height; x++) {
            for (let y = 0; y < width; y++) {
                const sourceOffset = x * width + y;
                const destOffset = (x + cellSize) * repeatedWidth + (y + cellSize);
                for (var index = 0; index < 4; index++) {
                    repaetedTexels[destOffset * 4 + index] = sourceTexels[sourceOffset * 4 + index];
                }
            }
        }
        const aw = repeatedWidth * cellSize + cellSize;
        const aO = aw + (height - 1) * repeatedWidth;
        const av = aw;
        const aT = aw + width - 1;
        for (let aY = 0; aY < cellSize; aY++) {
            for (var aS = 0; aS < width; aS++) {
                const aB = aw - (aY + 1) * repeatedWidth + aS;
                const ay = aO - aY * repeatedWidth + aS;
                for (var index = 0; index < 4; index++) {
                    repaetedTexels[aB * 4 + index] = repaetedTexels[ay * 4 + index];
                }
                const aM = aO + (aY + 1) * repeatedWidth + aS;
                const az = aw + aY * repeatedWidth + aS;
                for (var index = 0; index < 4; index++) {
                    repaetedTexels[aM * 4 + index] = repaetedTexels[az * 4 + index];
                }
            }
            for (var aS = 0; aS < height; aS++) {
                const ax = av - (aY + 1) + aS * repeatedWidth;
                const aV = aT - aY + aS * repeatedWidth;
                for (var index = 0; index < 4; index++) {
                    repaetedTexels[ax * 4 + index] = repaetedTexels[aV * 4 + index];
                }
                const aF = aT + (aY + 1) + aS * repeatedWidth;
                const aC = av + aY + aS * repeatedWidth;
                for (var index = 0; index < 4; index++) {
                    repaetedTexels[aF * 4 + index] = repaetedTexels[aC * 4 + index];
                }
            }
        }
        const aP = aw;
        const aK = aP + height - (cellSize + 1);
        const aJ = aP + (height - cellSize) * repeatedWidth;
        const aD = aJ + height - (cellSize + 1);
        for (let aE = 0; aE < cellSize; aE++) {
            for (let aG = 0; aG < cellSize; aG++) {
                for (var index = 0; index < 4; index++) {
                    repaetedTexels[(aE * repeatedWidth + aG) * 4 + index] = repaetedTexels[(aD + aE * repeatedWidth + aG) * 4 + index];
                    repaetedTexels[((aE + 1) * repeatedWidth - cellSize + aG) * 4 + index] =
                        repaetedTexels[(aJ + aE * repeatedWidth + aG) * 4 + index];
                    repaetedTexels[(repeatedWidth * (repeatedHeight - cellSize + aE) + aG) * 4 + index] =
                        repaetedTexels[(aK + aE * repeatedWidth + aG) * 4 + index];
                    repaetedTexels[(repeatedWidth * (repeatedHeight - cellSize + aE + 1) - cellSize + aG) * 4 + index] =
                        repaetedTexels[(aP + aE * repeatedWidth + aG) * 4 + index];
                }
            }
        }
        return repaetedTexels;
    };
    TextureAtlas.service = function () {
        if (hasDeferredTextureUpdates) {
            let complete = true;
            for (let textureIdRaw in deferredTextureAdditions) {
                var textureId: any = parseInt(textureIdRaw);
                const textureData = textureManager.getTexture(textureId, texturesReferences[textureId].size, floatTexels);
                if (textureData === null) {
                    complete = false;
                } else if (textureData !== undefined) {
                    const reference = texturesReferences[textureId];
                    const baseSize = reference.size * TextureAtlasSettings.atlasTextureScale;
                    const repeatedSize = baseSize + TextureAtlasSettings.atlasCellSize * 2;
                    let texels = scaleTextureData(textureData.getData(), reference.size, reference.size, floatTexels);
                    texels = repeatTextureData(texels, baseSize, baseSize, floatTexels);
                    addTextureData(
                        reference.x * TextureAtlasSettings.atlasCellSize,
                        reference.y * TextureAtlasSettings.atlasCellSize,
                        repeatedSize,
                        repeatedSize,
                        false,
                        texels
                    );
                    delete deferredTextureAdditions[textureId];
                }
            }
            if (complete) {
                hasDeferredTextureUpdates = false;
            }
        }
        if (deferredTextureDeletions.length > 0) {
            for (let i = 0; i < deferredTextureDeletions.length; i++) {
                var textureId: any = deferredTextureDeletions[i];
                if (texturesReferences[textureId] === undefined || texturesReferences[textureId].referencers > 0) {
                    continue;
                }
                bindFramebuffer();
                deleteTextureReference(textureId);
            }
            unbindFramebuffer();
            deferredTextureDeletions.length = 0;
        }
        updateFramebuffer();
    };
    const J = function () {};
    const printEntries = function (atlasName) {
        console.log('Texture atlas entries for atlas ' + atlasName + ':');
        for (let textureId in texturesReferences) {
            const reference = texturesReferences[textureId];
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
    };
    TextureAtlas.printEntries = printEntries;
    const applyAnisotropicFilter = function () {
        primaryTexture.setFilterAnistropic(true);
    };
    TextureAtlas.applyAnisotropicFilter = applyAnisotropicFilter;
    const getTextureId = function () {
        // Batch atlas writes, but never draw a newly populated cell with stale mip levels.
        if (texture.isMipmapsDirty()) texture.generateMipmaps();
        return texture.getTextureId();
    };
    TextureAtlas.getTextureId = getTextureId;
    const destroy = function () {
        texture.decRefCount();
    };
    TextureAtlas.destroy = destroy;
    const initAtlas = function () {
        if (floatTexels) {
            slotCount = TextureAtlasSettings.atlasHeight;
        } else {
            slotCount = TextureAtlasSettings.atlasWidth;
        }
        totalSlotCount = slotCount * slotCount;
        textureSize = slotCount * TextureAtlasSettings.atlasCellSize;
        const textureSizeBits = Math.ceil(Math.log(textureSize) / Math.log(2));
        textureSize = Math.pow(2, textureSizeBits);
        if (slotMetaDatas === undefined) {
            slotMetaDatas = new Int32Array(totalSlotCount * SLOT_METADATA_COUNT);
            for (let cellId = 0; cellId < totalSlotCount; cellId++) {
                slotMetaDatas[cellId * SLOT_METADATA_COUNT + SLOT_METADATA_OWNER] = SLOT_OWNER_FREE;
            }
        }
        for (let ax = 0; ax < 3; ax++) {
            for (let au = 0; au < 3; au++) {
                const at = (ax * slotCount + au) * SLOT_METADATA_COUNT;
                slotMetaDatas[at + SLOT_METADATA_OWNER] = SLOT_OWNER_WHITE;
                slotMetaDatas[at + SLOT_METADATA_SIZE] = TextureAtlasSettings.atlasCellSize;
                slotMetaDatas[at + SLOT_METADATA_OCCUPIED] = 0;
            }
        }
        texturesReferences[SLOT_OWNER_WHITE] = new TextureAtlasReference(1, 1, TextureAtlasSettings.atlasCellSize);
        texturesReferences[SLOT_OWNER_WHITE].provisional = false;
    };
    if (params.rt7Core !== undefined && params.textureManager !== undefined && params.id !== undefined) {
        rt7Core = params.rt7Core;
        textureManager = params.textureManager;
        id = params.id;
        if (params.floatTexels !== undefined) {
            floatTexels = params.floatTexels;
        }
        if (floatTexels && !rt7Core.isTextureFloatSupported()) {
            throw new Error('1192 ');
        }
        initAtlas();
        var texels;
        if (floatTexels) {
            texels = new Float32Array(textureSize * textureSize * 4);
        } else {
            texels = new Uint32Array(textureSize * textureSize);
        }
        const texelCount = textureSize * textureSize;
        if (floatTexels) {
            for (var i = 0; i < texelCount; i++) {
                texels[i * 4 + 0] = 1;
                texels[i * 4 + 1] = 1;
                texels[i * 4 + 2] = 1;
                texels[i * 4 + 3] = 1;
            }
        } else {
            for (var i = 0; i < texelCount; i++) {
                texels[i] = 4294967295;
            }
        }
        texture = new Texture2D(rt7Core, textureSize, textureSize, texels.buffer, true, true, false, floatTexels);
        texture.incRefCount();
        texture.uploadState();
        if (isUseFramebuffer()) {
            primaryTexture = new Texture2D(rt7Core, textureSize, textureSize, texels.buffer, false, true, false, floatTexels);
            primaryTexture.incRefCount();
            primaryTexture.uploadState();
        } else {
            primaryTexture = texture;
            primaryTexture.incRefCount();
        }
    } else if (params.member1348 !== undefined) {
        id = params.member1348.id;
        floatTexels = params.member1348.floatTexels;
        if (params.member1348.slotMetaDatas !== undefined) {
            slotMetaDatas = params.member1348.slotMetaDatas;
        }
        texturesReferences = params.member1348.texturesReferences;
        initAtlas();
    } else if (params.serialisedAtlas !== undefined) {
        id = params.serialisedAtlas.g2();
        floatTexels = params.serialisedAtlas.g1() === 1;
        initAtlas();
        const slots = params.serialisedAtlas.g4();
        const references = params.serialisedAtlas.g4();
        for (let index = 0; index < slots; index++) {
            const offset = params.serialisedAtlas.g4() * SLOT_METADATA_COUNT;
            slotMetaDatas[offset + SLOT_METADATA_OWNER] = params.serialisedAtlas.g4s();
            slotMetaDatas[offset + SLOT_METADATA_SIZE] = params.serialisedAtlas.g2();
            slotMetaDatas[offset + SLOT_METADATA_OCCUPIED] = params.serialisedAtlas.g1();
        }
        for (let index = 0; index < references; index++) {
            const textureId = params.serialisedAtlas.g4s();
            texturesReferences[textureId] = new TextureAtlasReference(undefined, undefined, undefined, params.serialisedAtlas);
        }
    } else {
        throw new Error('1193 ');
    }
    params = undefined;
    return TextureAtlas;
}
