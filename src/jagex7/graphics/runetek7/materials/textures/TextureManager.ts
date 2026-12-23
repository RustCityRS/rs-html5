// 858 f.dcv, g.euu, bootstrap.bqw (module 154)
import type { RT7Core } from '../../RT7Core';
import type { DummyRT7Core } from '../../DummyRT7Core';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { SpriteAtlasManager } from '../sprites/SpriteAtlasManager';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureAtlasesInfo, type TextureAtlasesOptions } from './TextureAtlasesInfo';
import { RGBAImage } from '../../../../image/RGBAImage';
import { SpriteAtlasReference } from '../sprites/SpriteAtlasReference';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { MaterialManager } from '../MaterialManager';
import { TextureCube } from '../../../../hal/render/textures/TextureCube';
import { Priority } from '../../../../constants/Priority';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

type Archive = Js5ArchiveSettings;
export type TextureRenderer = (typeof RT7Core & { member562?: typeof DummyRT7Core.member562 }) | (typeof DummyRT7Core & { gl?: undefined });
interface TextureManagerOptions {
    rt7Core?: TextureRenderer;
    js5ResourceProvider?: typeof Js5ResourceProvider;
    texturesDiffusePngJs5?: Archive;
    texturesHdrPngJs5?: Archive;
    spritesJs5?: Archive;
    textureFloatSupported?: boolean;
}

interface TextureData {
    texels: ArrayBuffer;
    texelsHdr: boolean;
    width: number;
    height: number;
}

export class TextureManager {
    static init(params: TextureManagerOptions) {
        if (params.rt7Core !== undefined) {
            rt7Core = params.rt7Core;
            js5ResourceProvider = params.js5ResourceProvider;
            texturesDiffusePngJs5 = params.texturesDiffusePngJs5;
            texturesHdrPngJs5 = params.texturesHdrPngJs5;

            textureFloatSupported = rt7Core.isTextureFloatSupported();
        } else {
            textureFloatSupported = params.textureFloatSupported;
        }
        TextureAtlasManager.init({
            rt7Core,
            textureManager: TextureManager,
            buildTextureAtlas: (params: TextureAtlasesOptions) => new TextureAtlasesInfo(params)
        });
        RGBAImage.init({
            rt7Core,
            textureManager: TextureManager,
            js5ResourceProvider,
            member1490: (atlas: SpriteAtlasManager | null, slot: number) => new SpriteAtlasReference(atlas, slot)
        });
    }

    static mainLogic() {
        TextureAtlasManager.mainLogic();
        RGBAImage.mainLogic();
    }

    static mainDraw() {
        TextureAtlasManager.mainDraw();
        RGBAImage.mainDraw();
        textureCache.clean(100);
    }

    static applyAnisotropicFilter() {
        TextureAtlasManager.applyAnisotropicFilter();
    }

    static isTextureFloatSupported() {
        return textureFloatSupported;
    }

    static getTexture(id: number, size: number, hdr: boolean): Texture2D | null | undefined {
        const cacheKey = id + Math.pow(2, 36 + TEXTURE_TYPE_DIFFUSE) + (hdr ? 1 : 0) * Math.pow(2, 35);
        const cached = textureCache.find(cacheKey);
        if (cached !== null) {
            return cached;
        } else {
            const diffuseTexture = getTextureData(TEXTURE_TYPE_DIFFUSE, id, size, hdr);
            if (diffuseTexture === null) {
                return null;
            }
            if (diffuseTexture !== undefined) {
                if (hdr && !diffuseTexture.texelsHdr) {
                    throw new Error('1621 ' + id + '1621 ');
                }
                const texture = new Texture2D(rt7Core, size, size, diffuseTexture.texels, true, true, true, diffuseTexture.texelsHdr);
                textureCache.put(texture, diffuseTexture.width * diffuseTexture.height, cacheKey);
                return texture;
            }
            return undefined;
        }
    }

    static getCubemapTexture(id: number): TextureCube | null | undefined {
        if (!MaterialManager.hasMaterials()) {
            return null;
        }
        const material = MaterialManager.getMaterial(id);
        if (material === undefined) {
            throw new Error('1622 ' + id);
        }
        if (!material.isCubemap()) {
            throw new Error('1623 ' + id + '1623 ');
        }
        const hdr = material.isHdr();
        const size = material.getSize();
        const textureData = getTextureData(TEXTURE_TYPE_CUBEMAP, id, size, hdr);
        if (textureData === null) {
            return null;
        }
        if (textureData === undefined) {
            return undefined;
        }
        if (textureData.texels.byteLength !== size * size * 6 * 4) {
            throw new Error('1624 ' + id + '1624 ');
        }
        return new TextureCube(rt7Core, size, size, textureData.texels, false);
    }

    static getTextureData(type: number, id: number, size: number, hdr: boolean): TextureData | null | undefined {
        let js5: Archive | undefined;
        if (type === TEXTURE_TYPE_DIFFUSE || type === TEXTURE_TYPE_CUBEMAP) {
            js5 = texturesDiffusePngJs5;
        } else if (type === TEXTURE_TYPE_HDR) {
            js5 = texturesHdrPngJs5;
        }
        if (!js5ResourceProvider.indexReady(js5)) {
            return null;
        }
        const diffuseReady = js5ResourceProvider.fileReady(js5, id, 0, Priority.LOW);
        if (type !== TEXTURE_TYPE_DIFFUSE && hdr) {
            throw new Error('1625 ');
        }
        let hdrReady: boolean | undefined;
        if (hdr && rt7Core.isTextureFloatSupported()) {
            hdrReady = js5ResourceProvider.fileReady(texturesHdrPngJs5, id, 0, Priority.LOW);
        }
        if (diffuseReady === undefined) {
            return undefined;
        }
        if (!diffuseReady || hdrReady === false) {
            return null;
        }
        const diffuseFile = js5ResourceProvider.getFile(js5, id, 0, Js5FetchPriority.COPY);
        let texels = diffuseFile.getData();
        let texelsHdr = false;
        if (hdrReady) {
            const hdrFile = js5ResourceProvider.getFile(texturesHdrPngJs5, id, 0, Js5FetchPriority.COPY);
            const hdrPixels = new Uint8Array(hdrFile.getData());
            const diffusePixels = new Uint8Array(texels);
            const combined = new Float32Array(size * size * 4);
            for (let offset = 0; offset < combined.length; offset += 4) {
                // Revision 858 uses the low byte of ARGB for the HDR mask. The PNG
                // worker expands it to RGBA, so the same eight bits are at offset 2.
                const hdrFactor = 1 + (31 * hdrPixels[offset + 2]) / 255;
                combined[offset] = (diffusePixels[offset] * hdrFactor) / 255;
                combined[offset + 1] = (diffusePixels[offset + 1] * hdrFactor) / 255;
                combined[offset + 2] = (diffusePixels[offset + 2] * hdrFactor) / 255;
                combined[offset + 3] = diffusePixels[offset + 3] / 255;
            }
            texels = combined.buffer;
            texelsHdr = true;
        }
        return {
            texels,
            texelsHdr,
            width: size,
            height: size
        };
    }
}
let rt7Core: TextureRenderer | undefined;
let js5ResourceProvider: typeof Js5ResourceProvider | undefined;
const TEXTURE_TYPE_DIFFUSE = 0;
const TEXTURE_TYPE_HDR = 3;
const TEXTURE_TYPE_CUBEMAP = 4;
let texturesDiffusePngJs5: Archive | undefined;
let texturesHdrPngJs5: Archive | undefined;

let textureFloatSupported = false;
const textureCache = new LRUCache<Texture2D>({
    cacheSize: 16384 * 512,
    cacheAddListener(node) {
        node.incRefCount();
    },
    cacheRemoveListener(node) {
        node.decRefCount();
    }
});

const getTextureData = TextureManager.getTextureData;
