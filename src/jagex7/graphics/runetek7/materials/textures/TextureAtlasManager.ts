// 858 f.ebn, g.fbl, bootstrap.bss (module 150)
import type { Material } from '../Material';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { TextureInfo } from './TextureInfo';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { AlphaMode } from '../../constants/AlphaMode';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlas } from './TextureAtlas';
import { TextureUnits } from './TextureUnits';
import { ShaderElement } from '../shaders/ShaderElement';
import { EffectType } from '../../effects/EffectType';
import type { TextureAtlasesInfo, TextureAtlasesOptions } from './TextureAtlasesInfo';
import type { TextureManager, TextureRenderer } from './TextureManager';

interface AtlasManagerOptions {
    rt7Core?: TextureRenderer;
    textureManager: typeof TextureManager;
    buildTextureAtlas(options: TextureAtlasesOptions): TextureAtlasesInfo;
}

export class TextureAtlasManager {
    static applyAnisotropicFilter() {
        for (const n in textureAtlases) {
            textureAtlases[n].applyAnisotropicFilter();
        }
    }

    static getTextureAtlases() {
        return textureAtlases;
    }

    static member1505() {
        return j;
    }

    static member1506(n: boolean) {
        j = n;
    }

    static init(params: AtlasManagerOptions) {
        rt7Core = params.rt7Core;
        textureManager = params.textureManager;
        buildTextureAtlas = params.buildTextureAtlas;
    }

    static createTextureAtlasesInfoFromMaterials(materials: ArrayLike<Material | undefined>) {
        const primaryTextureInfos = new Array<TextureInfo>(0),
            secondaryTextureInfos = new Array<TextureInfo>(0);
        for (let i = 0; i < materials.length; i++) {
            const material = materials[i];
            if (material === undefined) {
                continue;
            }
            populateTextureInfos(material, primaryTextureInfos, secondaryTextureInfos);
        }
        return createTextureAtlasesInfo(primaryTextureInfos, secondaryTextureInfos);
    }

    static createTextureAtlasesInfoFromMaterialIDList(materialIDList: ArrayLike<number>) {
        const primaryTextureInfos = new Array<TextureInfo>(0),
            secondaryTextureInfos = new Array<TextureInfo>(0);
        for (let i = 0; i < materialIDList.length; i++) {
            const materialID = materialIDList[i];
            if (materialID === undefined) {
                continue;
            }
            if (materialID === -1) {
                primaryTextureInfos.push(new TextureInfo(-1, TextureAtlasSettings.atlasCellSize, true, AlphaMode.OPAQUE));
                continue;
            }
            const material = MaterialManager.getMaterial(materialID);
            if (material === undefined) {
                continue;
            }
            populateTextureInfos(material, primaryTextureInfos, secondaryTextureInfos);
        }
        return createTextureAtlasesInfo(primaryTextureInfos, secondaryTextureInfos);
    }

    static createTextureAtlas(textureInfos: TextureInfo[], hdr: boolean) {
        let atlas: TextureAtlas;

        if (textureInfos.length === 0) {
            return undefined;
        }
        for (const atlasID in textureAtlases) {
            atlas = textureAtlases[atlasID];
            if (hdr !== atlas.isFloatTexture()) {
                continue;
            }
            if (atlas.isTexturesReady(textureInfos)) {
                return atlas;
            }
        }
        for (const atlasID in textureAtlases) {
            atlas = textureAtlases[atlasID];
            if (hdr !== atlas.isFloatTexture()) {
                continue;
            }
            if (atlas.addReferences(textureInfos)) {
                return atlas;
            }
        }
        let newAtlasID = 0;
        while (textureAtlases[newAtlasID] !== undefined) {
            newAtlasID++;
        }
        const textureAtlas = new TextureAtlas({
            rt7Core,
            textureManager,
            id: newAtlasID,
            floatTexels: hdr
        });
        if (!textureAtlas.addReferences(textureInfos)) {
            throw new Error('1825 ' + (hdr ? '1825 ' : '1825 ') + '1825 ');
        }
        textureAtlases[newAtlasID] = textureAtlas;
        return textureAtlas;
    }

    static getTextureAtlas(atlasId: number) {
        return textureAtlases[atlasId];
    }

    static bindTextureAtlases(textureAtlasesInfo: TextureAtlasesInfo | null | undefined, program: GLProgram) {
        let primaryAtlas = undefined,
            secondaryAtlas = undefined;
        if (textureAtlasesInfo !== undefined && textureAtlasesInfo !== null) {
            primaryAtlas = textureAtlasesInfo.getPrimaryTextureAtlas();
            secondaryAtlas = textureAtlasesInfo.getSecondaryTextureAtlas();
        }
        if (primaryAtlas !== undefined) {
            const primaryAtlasTextureId = rt7Core.bindTexture(
                TextureUnits.PRIMARY_TEXTURE_ATLAS,
                primaryAtlas.getTextureId(),
                rt7Core.gl.TEXTURE_2D
            );
            program.setUniform(ShaderElement.uTextureAtlasPrimary, primaryAtlasTextureId);
            atlasMeta[0] = primaryAtlas.getSlotCount();
            atlasMeta[1] = TextureAtlasSettings.atlasCellSize;
            atlasMeta[2] = primaryAtlas.getAtlasTextureSize();
            program.setUniform(ShaderElement.uAtlasMetaPrimary, atlasMeta);
        }
        if (secondaryAtlas !== undefined && program.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const secondaryAtlastTextureId = rt7Core.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                secondaryAtlas.getTextureId(),
                rt7Core.gl.TEXTURE_2D
            );
            program.setUniform(ShaderElement.uTextureAtlasSecondary, secondaryAtlastTextureId);
            atlasMeta[0] = secondaryAtlas.getSlotCount();
            atlasMeta[1] = TextureAtlasSettings.atlasCellSize;
            atlasMeta[2] = secondaryAtlas.getAtlasTextureSize();
            program.setUniform(ShaderElement.uAtlasMetaSecondary, atlasMeta);
        }
    }

    static mainLogic() {}

    static printEntries() {
        for (const textureAtlas in textureAtlases) {
            textureAtlases[textureAtlas].printEntries(textureAtlas);
        }
    }

    static mainDraw() {
        for (const textureAtlas in textureAtlases) {
            textureAtlases[textureAtlas].service();
            if (!textureAtlases[textureAtlas].isTextureAtlasUsed()) {
                textureAtlases[textureAtlas].destroy();
                delete textureAtlases[textureAtlas];
            }
        }
    }
}
const atlasMeta = new Float32Array(3);
let rt7Core: TextureRenderer | undefined;
let textureManager: typeof TextureManager;
let buildTextureAtlas: (options: TextureAtlasesOptions) => TextureAtlasesInfo;
const textureAtlases: Record<string, TextureAtlas> = {};
let j = false;

function createTextureAtlasesInfo(primaryTextureInfos: TextureInfo[], secondaryTextureInfos: TextureInfo[]) {
    if (primaryTextureInfos.length === 0 && secondaryTextureInfos.length === 0) {
        return undefined;
    } else {
        const primaryTextureAtlas = c(primaryTextureInfos, false);
        if (primaryTextureAtlas !== undefined) {
            primaryTextureAtlas.updateTextureInfoSlotIDs(primaryTextureInfos);
        }
        const secondaryTextureAtlas = c(secondaryTextureInfos, true);
        if (secondaryTextureAtlas !== undefined) {
            secondaryTextureAtlas.updateTextureInfoSlotIDs(secondaryTextureInfos);
        }
        return buildTextureAtlas({
            primaryTextureAtlas,
            primaryTextureInfos,
            secondaryTextureAtlas,
            secondaryTextureInfos
        });
    }
}
function populateTextureInfos(material: Material, primaryTextureInfos: TextureInfo[], secondaryTextureInfos: TextureInfo[]) {
    const size = material.getSize();
    const n = material.member1337();
    if (material.member1361()) {
        if (material.isHdr() && rt7Core.isTextureFloatSupported()) {
            secondaryTextureInfos.push(new TextureInfo(material.getID(), size, n, material.getAlphaMode()));
        } else {
            primaryTextureInfos.push(new TextureInfo(material.getID(), size, n, material.getAlphaMode()));
        }
    }
}
const c = TextureAtlasManager.createTextureAtlas;
