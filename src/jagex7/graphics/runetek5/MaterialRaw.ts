// 858 f.egg, g.fnl, bootstrap.byc (module 141)
import type { Packet } from '../../bytepacking/Packet';

const SIZE_CODE_64 = 0;
const SIZE_CODE_128 = 1;
const SIZE_CODE_256 = 2;
const SIZE_CODE_512 = 3;
const SIZE_CODE_1024 = 4;
const ALPHA_OPAQUE = 0;
const ALPHA_TESTED = 1;

const DEFAULT_FACET_MODE = 0;

const DEFAULT_BLEND_MODE = 1;

const TYPE_FLAG_DIFFUSE = 1;
const TYPE_FLAG_SPECULAR = 2;
const TYPE_FLAG_4 = 4;
const TYPE_FLAG_BLOOM = 8;
const TYPE_FLAG_CUBEMAP = 16;
const FLAG_UNLIT = 1;
const FLAG_ENVIRONMENT_MAPPED = 2;
const FLAG_4 = 4;
const FLAG_8 = 8;
const FLAG_SPECULAR_PARAMS = 16;
const FLAG_COLOUR_SLOT_0 = 32;
const FLAG_COLOUR_SLOT_1 = 64;
const FLAG_COLOUR_SLOT_2 = 128;
const FLAG_COLOUR_SLOT_3 = 256;
const FLAG_COLOUR_SLOT_4 = 512;
const WRAP_NONE = 0;

const FLAG_SPEED_U = 1;
const FLAG_SPEED_V = 2;

export class MaterialRaw {
    readonly materialID: number;

    diffuseMap: boolean = false;
    specularMap: boolean = false;
    textureFlag4: boolean = false;
    bloomMap: boolean = false;
    isCubemap: boolean = false;
    size: number = 64;
    unlit: boolean = false;
    environmentMapped: boolean = false;
    speedU: number = 0;
    speedV: number = 0;
    specularParam1: number = 0;
    specularParam2: number = 0;
    colourSlot0: number = 0;
    colourSlot1: number = 0;
    colourSlot2: number = 0;
    colourSlot3: number = 0;
    colourSlot4: number = 0;

    readonly unusedId: number = -1;

    hdr: boolean = false;
    facetMode: number;
    blendMode: number;
    alphaMode: number;
    alphaThreshold: number = 255;
    repeatS: number;
    repeatT: number;
    materialFlag4: boolean = false;
    materialFlag8: boolean = false;
    isLegacyMaterial: boolean = false;
    effect: number = 0;
    effectArg1: number = 0;
    effectArg2: number = 0;
    legacyFlag: boolean = false;
    mipmapping: number = 0;
    lowDetail: boolean = false;
    highDetail: boolean = false;
    legacyBrightness: number = 0;
    legacyWhiteness: number = 0;
    combineMode: number = 0;
    averageColour: number = 0;

    constructor(materialID: number, packet: Packet | null) {
        this.materialID = materialID;
        this.facetMode = DEFAULT_FACET_MODE;
        this.blendMode = DEFAULT_BLEND_MODE;
        this.alphaMode = ALPHA_OPAQUE;
        this.repeatS = WRAP_NONE;
        this.repeatT = WRAP_NONE;

        if (packet !== null) {
            this.decode(packet);
        }
    }

    getID(): number {
        return this.materialID;
    }

    getSize(): number {
        return this.size;
    }

    hasDiffuseMap(): boolean {
        return this.diffuseMap;
    }

    hasSpecularMap(): boolean {
        return this.specularMap;
    }

    hasTextureFlag4(): boolean {
        return this.textureFlag4;
    }

    hasBloomMap(): boolean {
        return this.bloomMap;
    }

    hasCubemap(): boolean {
        return this.isCubemap;
    }

    getUnusedId(): number {
        return this.unusedId;
    }

    getSpeedU(): number {
        return this.speedU;
    }

    getSpeedV(): number {
        return this.speedV;
    }

    isUnlit(): boolean {
        return this.unlit;
    }

    isEnvironmentMapped(): boolean {
        return this.environmentMapped;
    }

    hasMaterialFlag4(): boolean {
        return this.materialFlag4;
    }

    hasMaterialFlag8(): boolean {
        return this.materialFlag8;
    }

    isHDR(): boolean {
        return this.hdr;
    }

    getSpecularParam1(): number {
        return this.specularParam1;
    }

    getSpecularParam2(): number {
        return this.specularParam2;
    }

    getColourSlot0(): number {
        return this.colourSlot0;
    }

    getColourSlot1(): number {
        return this.colourSlot1;
    }

    getColourSlot2(): number {
        return this.colourSlot2;
    }

    getColourSlot3(): number {
        return this.colourSlot3;
    }

    getColourSlot4(): number {
        return this.colourSlot4;
    }

    getFacetMode(): number {
        return this.facetMode;
    }

    getBlendMode(): number {
        return this.blendMode;
    }

    getAlphaMode(): number {
        return this.alphaMode;
    }

    getAlphaThreshold(): number {
        return this.alphaThreshold;
    }

    getRepeatS(): number {
        return this.repeatS;
    }

    getRepeatT(): number {
        return this.repeatT;
    }

    hasLegacyMaterial(): boolean {
        return this.isLegacyMaterial;
    }

    getEffect(): number {
        return this.effect;
    }

    getEffectArg1(): number {
        return this.effectArg1;
    }

    getEffectArg2(): number {
        return this.effectArg2;
    }

    hasLegacyFlag(): boolean {
        return this.legacyFlag;
    }

    getMipmapping(): number {
        return this.mipmapping;
    }

    isLowDetail(): boolean {
        return this.lowDetail;
    }

    isHighDetail(): boolean {
        return this.highDetail;
    }

    getLightness(): number {
        return this.legacyBrightness;
    }

    getSaturation(): number {
        return this.legacyWhiteness;
    }

    getCombineMode(): number {
        return this.combineMode;
    }

    getAverageColour(): number {
        return this.averageColour;
    }

    private decode(packet: Packet): void {
        const sizeCode = packet.g1();
        if (sizeCode === SIZE_CODE_64) {
            this.size = 64;
        } else if (sizeCode === SIZE_CODE_128) {
            this.size = 128;
        } else if (sizeCode === SIZE_CODE_256) {
            this.size = 256;
        } else if (sizeCode === SIZE_CODE_512) {
            this.size = 512;
        } else if (sizeCode === SIZE_CODE_1024) {
            this.size = 1024;
        } else {
            throw new Error('934 ' + sizeCode);
        }
        const typeFlags = packet.g4();
        if ((typeFlags & TYPE_FLAG_DIFFUSE) !== 0) {
            this.diffuseMap = true;
        }
        if ((typeFlags & TYPE_FLAG_SPECULAR) !== 0) {
            this.specularMap = true;
        }
        if ((typeFlags & TYPE_FLAG_4) !== 0) {
            this.textureFlag4 = true;
        }
        if ((typeFlags & TYPE_FLAG_BLOOM) !== 0) {
            this.bloomMap = true;
        }
        if ((typeFlags & TYPE_FLAG_CUBEMAP) !== 0) {
            this.isCubemap = true;
        }
        const textureWrapMode = packet.g1();
        this.repeatS = textureWrapMode & 7;
        this.repeatT = (textureWrapMode >> 3) & 7;
        const materialFlags = packet.g4();
        this.unlit = (materialFlags & FLAG_UNLIT) !== 0;
        this.environmentMapped = (materialFlags & FLAG_ENVIRONMENT_MAPPED) !== 0;
        this.materialFlag4 = (materialFlags & FLAG_4) !== 0;
        this.materialFlag8 = (materialFlags & FLAG_8) !== 0;
        if ((materialFlags & FLAG_SPECULAR_PARAMS) !== 0) {
            this.specularParam1 = packet.gFloat();
            this.specularParam2 = packet.gFloat();
        }
        if ((materialFlags & FLAG_COLOUR_SLOT_0) !== 0) {
            this.colourSlot0 = packet.g4();
        }
        if ((materialFlags & FLAG_COLOUR_SLOT_1) !== 0) {
            this.colourSlot1 = packet.g4();
        }
        if ((materialFlags & FLAG_COLOUR_SLOT_2) !== 0) {
            this.colourSlot2 = packet.g4();
        }
        if ((materialFlags & FLAG_COLOUR_SLOT_3) !== 0) {
            this.colourSlot3 = packet.g4();
        }
        if ((materialFlags & FLAG_COLOUR_SLOT_4) !== 0) {
            this.colourSlot4 = packet.g4();
        }
        this.hdr = packet.g1() === 1;
        this.facetMode = packet.g1();
        this.blendMode = packet.g1();
        this.alphaMode = packet.g1();
        if (this.alphaMode === ALPHA_TESTED) {
            this.alphaThreshold = packet.g1();
        }
        const animationFlags = packet.g1();
        if ((animationFlags & FLAG_SPEED_U) !== 0) {
            this.speedU = packet.g1s();
        }
        if ((animationFlags & FLAG_SPEED_V) !== 0) {
            this.speedV = packet.g1s();
        }
        if (packet.g1() === 1) {
            this.isLegacyMaterial = true;
            this.effect = packet.g1s();
            this.effectArg1 = packet.g1s();
            this.effectArg2 = packet.g4s();
            this.combineMode = packet.g1();
            this.legacyFlag = packet.g1() === 1;
            this.mipmapping = packet.g1();
            this.lowDetail = packet.g1() === 1;
            this.highDetail = packet.g1() === 1;
            this.legacyBrightness = packet.g1();
            this.legacyWhiteness = packet.g1();
            this.averageColour = packet.g2();
        }
    }
}
