// 858 f.ebn, g.fbl, bootstrap.bss (module 150)
import { TextureInfo } from './TextureInfo';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { AlphaMode } from '../../constants/AlphaMode';
import { MaterialManager } from '../MaterialManager';
import { TextureAtlas } from './TextureAtlas';
import { TextureUnits } from './TextureUnits';
import { ShaderElement } from '../shaders/ShaderElement';
import { EffectType } from '../../effects/EffectType';
export class TextureAtlasManager {
    declare static applyAnisotropicFilter: typeof i;
    static getTextureAtlases() {
        return textureAtlases;
    }
    static member1505() {
        return j;
    }
    static member1506(n) {
        j = n;
    }
    static init(params) {
        rt7Core = params.rt7Core;
        textureManager = params.textureManager;
        buildTextureAtlas = params.buildTextureAtlas;
    }
    static createTextureAtlasesInfoFromMaterials(materials) {
        const primaryTextureInfos = new Array(0),
            secondaryTextureInfos = new Array(0);
        for (let i = 0; i < materials.length; i++) {
            if (materials[i] === undefined) {
                continue;
            }
            populateTextureInfos(materials[i], primaryTextureInfos, secondaryTextureInfos);
        }
        return createTextureAtlasesInfo(primaryTextureInfos, secondaryTextureInfos);
    }
    static createTextureAtlasesInfoFromMaterialIDList(materialIDList) {
        const primaryTextureInfos = new Array(0),
            secondaryTextureInfos = new Array(0);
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
    static createTextureAtlas(textureInfos, hdr) {
        if (textureInfos.length === 0) {
            return undefined;
        }
        for (var atlasID in textureAtlases) {
            var atlas = textureAtlases[atlasID];
            if (hdr !== atlas.isFloatTexture()) {
                continue;
            }
            if (atlas.isTexturesReady(textureInfos)) {
                return atlas;
            }
        }
        for (var atlasID in textureAtlases) {
            var atlas = textureAtlases[atlasID];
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
        const textureAtlas = TextureAtlas({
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
    static getTextureAtlas(atlasId) {
        return textureAtlases[atlasId];
    }
    static bindTextureAtlases(textureAtlasesInfo, program) {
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
        for (let textureAtlas in textureAtlases) {
            textureAtlases[textureAtlas].printEntries(textureAtlas);
        }
    }
    static mainDraw() {
        for (let textureAtlas in textureAtlases) {
            textureAtlases[textureAtlas].service();
            if (!textureAtlases[textureAtlas].isTextureAtlasUsed()) {
                textureAtlases[textureAtlas].destroy();
                delete textureAtlases[textureAtlas];
            }
        }
    }
}
var atlasMeta = new Float32Array(3);
var rt7Core;
var textureManager;
let buildTextureAtlas;
var textureAtlases = {} as Record<string, any>;
var j = false;
var createTextureAtlasesInfo = function (primaryTextureInfos, secondaryTextureInfos) {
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
};
var populateTextureInfos = function (material, primaryTextureInfos, secondaryTextureInfos) {
    const size = material.getSize();
    const n = material.member1337();
    if (material.member1361()) {
        if (material.isHdr() && rt7Core.isTextureFloatSupported()) {
            secondaryTextureInfos.push(new TextureInfo(material.getID(), size, n, material.getAlphaMode()));
        } else {
            primaryTextureInfos.push(new TextureInfo(material.getID(), size, n, material.getAlphaMode()));
        }
    }
};
var c = TextureAtlasManager.createTextureAtlas;
const i = function () {
    for (let n in textureAtlases) {
        textureAtlases[n].applyAnisotropicFilter();
    }
};
TextureAtlasManager.applyAnisotropicFilter = i;
