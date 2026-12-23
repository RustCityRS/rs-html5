// 858 f.dbw, bootstrap.bmf (module 157)
import type { RT7Core } from '../RT7Core';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { PointLightList } from '../lighting/PointLightList';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import { EffectList } from '../effects/EffectList';
import { RenderResource } from '../RenderResource';
import { RenderResourceTracker } from '../RenderResourceTracker';
import { TextureAtlasesInfo, type SerializedTextureAtlases } from '../materials/textures/TextureAtlasesInfo';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { TerrainConstants } from './TerrainConstants';
import { MaterialManager } from '../materials/MaterialManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { IntersectionTests } from '../../../math/IntersectionTests';
import { DrawCommand } from '../renderer/DrawCommand';
import { ShaderType } from '../materials/shaders/ShaderType';
import { EffectType } from '../effects/EffectType';
import { EffectManager } from '../effects/EffectManager';
import { EffectId } from '../effects/EffectId';
import { ShadowQuality } from '../effects/shadows/ShadowQuality';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { RenderPassType } from '../constants/RenderPassType';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { DrawCommandPriority } from '../renderer/DrawCommandPriority';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';

export interface SerializedTerrainPatch {
    faceCount: number;
    arrayBufferData: ArrayBuffer;
    textureAtlasesInfo: SerializedTextureAtlases | undefined;
    member1563: TerrainRange[];
    tileUnit: number;
    tileResolution: number;
    buildWorld: WorldMapLighting | undefined;
}

type TerrainShader = typeof ShaderType.TERRAIN | typeof ShaderType.member405;
export interface TerrainSource {
    member754?: number;
    priority?: number;
    member760?: boolean;
    rgba: number;
    textureID: number;
    textureScale: number;
    textureSlot?: number;
    size?: number;
    textured?: number;
    blended?: boolean;
    underwaterHeight?: number;
    underwaterColour?: number;
}
export interface TerrainVertex extends Partial<TerrainSource> {
    x?: number;
    y?: number;
    z?: number;
    tileNormal: Float32Array;
}
export type TerrainTriangle = TerrainVertex[] & { member760?: boolean };
export interface GridTile extends TerrainSource {
    rotation?: number;
    tileUnderlay?: TerrainSource | null;
    tileOverlay?: TerrainSource | null;
    height: number;
    roofRemovable?: number;
    member766: number;
    overlayShape: {
        getTriangles(tile: GridTile, gridX: number, gridZ: number, patch: TerrainPatch): (TerrainTriangle | undefined)[] | undefined;
        getDominantSource(tile: GridTile, corner: number, patch: TerrainPatch): TerrainSource;
    };
}
interface TerrainRange {
    member1579: number;
    member1580: number;
    member1581: number;
}
interface WaterSource {
    width: number;
    length: number;
    rotation: Float32Array;
    origin: Float32Array;
    material: { baseRgba: number };
    gridSize: number;
}
export interface WorldMapLighting {
    worldMap3DViewLightingX: number;
    worldMap3DViewLightingY: number;
    worldMap3DViewLightingZ: number;
    level?: number;
    member1566?: WaterSource[];
    member1605: number;
    member1606: number;
}
interface MapPoint {
    x: number;
    y: number;
}
interface WaterFootprint {
    vertexA: MapPoint;
    vertexB: MapPoint;
    vertexC: MapPoint;
    vertexD: MapPoint;
    origin: MapPoint;
    rgba: number;
}
interface TerrainPatchOptions {
    tileResolution?: number;
    tileUnit?: number;
    tiles?: GridTile[][];
    buildWorld?: WorldMapLighting;
    textureAtlasesInfo?: TextureAtlasesInfo;
    rt7Core?: typeof RT7Core;
    member680?: SerializedTerrainPatch;
}

const n = new Float32Array(4);
let dataBufferSize = 0;
let A = 0;
let shaderType: TerrainShader | undefined;
const v = new EffectList();
const d = new Float32Array(3);
let lightDir = new Float32Array(3);
const i = {
    x: 0,
    y: 0,
    z: 0
};
const textureWeights = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
let m = 0;
m += 3 * 4;
m += 3 * 2;
m += 2;
m += 4 * 4 * 3;
m += 4 * 1;
m += 3 * 1;
m += 1;
m += 4 * 1;
let u = 0;
u += 3 * 4;
u += 4 * 1;

export class TerrainPatch extends RenderResource {
    readonly member1559: number = 0;

    tileResolution: number | undefined;
    tileUnit: number | undefined;
    tiles: GridTile[][] | undefined;
    member1563: TerrainRange[] | undefined;
    member1564: null | undefined;
    buildWorld: WorldMapLighting | undefined;
    member1566: WaterFootprint[] | undefined;
    member1567: boolean = false;
    faceCount: number = 0;
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    arrayBufferData: ArrayBuffer | undefined;
    member1571: number = 0;
    arrayBufferId: WebGLBuffer | undefined;
    member1573: Record<string, WebGLVertexArrayObjectOES> = {};
    rt7Core: typeof RT7Core | undefined;
    arrayBufferDataFloat: Float32Array | undefined;
    member1576: Uint16Array | undefined;
    arrayBufferDataShort: Int16Array | undefined;
    arrayBufferDataByte: Uint8Array | undefined;

    constructor(options: TerrainPatchOptions) {
        super();
        this.init(options);
        this.initRenderResource(RenderResourceTracker.member61);
    }

    init(options: TerrainPatchOptions) {
        if (options.tileResolution !== undefined && options.tileUnit !== undefined && options.tiles !== undefined) {
            this.tileResolution = options.tileResolution;
            this.tileUnit = options.tileUnit;
            this.tiles = options.tiles;
            this.buildWorld = options.buildWorld;
            this.textureAtlasesInfo = options.textureAtlasesInfo;
            this.member1574();
        } else if (options.rt7Core !== undefined && options.member680 !== undefined) {
            this.rt7Core = options.rt7Core;
            this.faceCount = options.member680.faceCount;
            this.arrayBufferData = options.member680.arrayBufferData;
            if (options.member680.textureAtlasesInfo !== undefined) {
                this.textureAtlasesInfo = new TextureAtlasesInfo(options.member680.textureAtlasesInfo);
            }
            this.member1563 = options.member680.member1563;
            this.tileUnit = options.member680.tileUnit;
            this.tileResolution = options.member680.tileResolution;
            this.buildWorld = options.member680.buildWorld;
            this.uploadState();
        } else {
            throw new Error('892 ');
        }
    }

    getVboMemoryUsage() {
        if (this.member1567) {
            return this.member1571;
        } else {
            return 0;
        }
    }

    destroy() {
        if (this.rt7Core !== undefined) {
            const oesVaoExt = this.rt7Core.getOESVaoExt();
            if (oesVaoExt !== undefined) {
                for (const B in this.member1573) {
                    oesVaoExt.deleteVertexArrayOES(this.member1573[B]);
                }
                this.member1573 = {};
            }
        }
        if (this.textureAtlasesInfo !== undefined) {
            this.textureAtlasesInfo.destroy();
        }
        if (this.member1567) {
            this.rt7Core.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = undefined;
        } else {
            this.arrayBufferData = undefined;
        }
    }

    member1574() {
        dataBufferSize = 0;
        A = 0;
        const E = this.buildWorld !== undefined ? u : m;
        this.arrayBufferData = new ArrayBuffer(this.tileResolution * this.tileResolution * 12 * E);
        this.arrayBufferDataFloat = new Float32Array(this.arrayBufferData);
        this.member1576 = new Uint16Array(this.arrayBufferData);
        this.arrayBufferDataShort = new Int16Array(this.arrayBufferData);
        this.arrayBufferDataByte = new Uint8Array(this.arrayBufferData);

        this.faceCount = 0;
        this.member1563 = new Array(1);
        this.member1563[this.member1559] = {
            member1579: 0,
            member1580: 0,
            member1581: 0
        };
        for (let F = 1; F < this.tileResolution + 1; F++) {
            for (let B = 1; B < this.tileResolution + 1; B++) {
                const D = this.tiles[B][F];
                if (D !== undefined) {
                    if (D.roofRemovable === undefined) {
                        D.roofRemovable = this.member1559;
                    }
                    if (this.member1563[D.roofRemovable] === undefined) {
                        this.member1563[D.roofRemovable] = {
                            member1579: 0,
                            member1580: 0,
                            member1581: 0
                        };
                    }
                    this.member1563[D.roofRemovable].member1580++;
                }
            }
        }
        if (this.buildWorld !== undefined) {
            lightDir[0] = this.buildWorld.worldMap3DViewLightingX;
            lightDir[1] = this.buildWorld.worldMap3DViewLightingY;
            lightDir[2] = this.buildWorld.worldMap3DViewLightingZ;
            lightDir = vec3.normalize(lightDir);
            this.member1586(this.buildWorld.member1566);
        }
        for (let G = 0; G < this.member1563.length; G++) {
            for (let gridZ = 1; gridZ < this.tileResolution + 1; gridZ++) {
                for (let gridX = 1; gridX < this.tileResolution + 1; gridX++) {
                    const tile = this.tiles[gridX][gridZ];
                    if (tile !== undefined && tile.roofRemovable === G) {
                        this.addTile(gridX, gridZ);
                    }
                }
            }
        }
        this.arrayBufferData = this.arrayBufferData.slice(0, A * E);
        if (this.faceCount > 0 && this.rt7Core !== undefined) {
            this.uploadState();
        }
        this.arrayBufferDataFloat = undefined;
        this.arrayBufferDataByte = undefined;
        this.member1576 = undefined;
        this.arrayBufferDataShort = undefined;
        this.member1566 = undefined;
    }

    expandSource(source: Partial<TerrainSource>) {
        if (source !== undefined && source !== null && source.textureID !== undefined) {
            source.textureSlot = this.getMaterialTextureSlotID(source.textureID);
            source.size = this.getTextureSize(source.textureID);
            source.textured = this.member1590(source.textureID);
        }
    }

    member1586(patches: WaterSource[]) {
        if (patches !== undefined) {
            this.member1566 = [];
            for (let G = 0; G < patches.length; G++) {
                const B = patches[G];
                if (B === undefined) {
                    continue;
                }
                const I = B.material.baseRgba | 255;
                const D = Math.floor(B.width / B.gridSize) + 2;
                const C = Math.floor(B.length / B.gridSize) + 2;
                let F = B.width / 2;
                F = Math.floor(F / B.gridSize) * B.gridSize;
                let K = B.length / 2;
                K = Math.floor(K / B.gridSize) * B.gridSize;
                d[1] = 0;
                d[0] = -F;
                d[2] = -K;
                quat4.multiplyVec3(B.rotation, d);
                const vertexD = {
                    x: d[0] + B.origin[0],
                    y: d[2] + B.origin[2]
                };
                d[0] = -F;
                d[2] = C * B.gridSize - K;
                quat4.multiplyVec3(B.rotation, d);
                const vertexA = {
                    x: d[0] + B.origin[0],
                    y: d[2] + B.origin[2]
                };
                d[0] = D * B.gridSize - F;
                d[2] = C * B.gridSize - K;
                quat4.multiplyVec3(B.rotation, d);
                const vertexB = {
                    x: d[0] + B.origin[0],
                    y: d[2] + B.origin[2]
                };
                d[0] = D * B.gridSize - F;
                d[2] = -K;
                quat4.multiplyVec3(B.rotation, d);
                const vertexC = {
                    x: d[0] + B.origin[0],
                    y: d[2] + B.origin[2]
                };
                this.member1566.push({
                    vertexA,
                    vertexB,
                    vertexC,
                    vertexD,
                    origin: {
                        x: B.origin[0],
                        y: B.origin[2]
                    },
                    rgba: I
                });
            }
        }
    }

    addTile(gridX: number, gridZ: number) {
        const tile = this.tiles[gridX][gridZ];
        if (tile === undefined) {
            return;
        }
        const triangles = tile.overlayShape.getTriangles(tile, gridX, gridZ, this);
        if (triangles !== undefined) {
            const I = tile.member766 === TerrainConstants.member749;
            for (let triangleIndex = 0; triangleIndex < triangles.length; triangleIndex++) {
                if (triangles[triangleIndex] === undefined) {
                    continue;
                }
                for (let C = 0; C < 3; C++) {
                    this.expandSource(triangles[triangleIndex][C]);
                }
                const H = I || triangles[triangleIndex].member760;
                this.addTriangle(triangles[triangleIndex], tile.roofRemovable, H);
            }
        }
    }

    getMaterialTextureSlotID(materialID: number) {
        let textureAtlas = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const material = MaterialManager.getMaterial(materialID);
            if (material !== undefined && material.isHdr() && TextureManager.isTextureFloatSupported()) {
                textureAtlas = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            } else {
                textureAtlas = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            }
        }
        if (textureAtlas === undefined) {
            return -1;
        } else {
            return textureAtlas.getTextureSlotID(materialID);
        }
    }

    getTextureSize(materialId: number) {
        let D = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const material = MaterialManager.getMaterial(materialId);
            if (material !== undefined && material.isHdr() && TextureManager.isTextureFloatSupported()) {
                D = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            } else {
                D = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            }
        }
        if (D === undefined) {
            return -1;
        } else {
            return D.getTextureSize(materialId);
        }
    }

    member1590(materialId: number) {
        if (this.textureAtlasesInfo !== undefined) {
            const material = MaterialManager.getMaterial(materialId);
            if (material !== undefined && material.isHdr() && TextureManager.isTextureFloatSupported()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }

    getSharedVertex(terrainVertex: TerrainVertex, gridX: number, gridZ: number, tileX: number, tileZ: number, source: TerrainSource) {
        if (!source.blended) {
            terrainVertex.x = gridX * this.tileUnit;
            terrainVertex.y = this.tiles[gridX][gridZ].height;
            terrainVertex.z = gridZ * this.tileUnit;
            terrainVertex.tileNormal = this.getVertexNormal(terrainVertex.tileNormal, gridX, gridZ);
            TerrainConstants.copyVertexSource(source, terrainVertex);
            return terrainVertex;
        }
        let allowSamePriority = true;
        let dominantSource = source;
        const tile = this.tiles[gridX][gridZ];
        if (tile !== undefined) {
            dominantSource = TerrainConstants.getDominantSource(
                allowSamePriority,
                dominantSource,
                tile.overlayShape.getDominantSource(tile, TerrainConstants.CORNER_4, this)
            );
            allowSamePriority = false;
        }
        const southWestTile = this.tiles[gridX - 1][gridZ - 1];
        if (southWestTile !== undefined) {
            dominantSource = TerrainConstants.getDominantSource(
                allowSamePriority,
                dominantSource,
                southWestTile.overlayShape.getDominantSource(southWestTile, TerrainConstants.CORNER_6, this)
            );
            allowSamePriority = false;
        }
        const southTile = this.tiles[gridX][gridZ - 1];
        if (southTile !== undefined) {
            dominantSource = TerrainConstants.getDominantSource(
                allowSamePriority,
                dominantSource,
                southTile.overlayShape.getDominantSource(southTile, TerrainConstants.CORNER_5, this)
            );
            allowSamePriority = false;
        }
        const westTile = this.tiles[gridX - 1][gridZ];
        if (westTile !== undefined) {
            dominantSource = TerrainConstants.getDominantSource(
                allowSamePriority,
                dominantSource,
                westTile.overlayShape.getDominantSource(westTile, TerrainConstants.CORNER_7, this)
            );
            allowSamePriority = false;
        }
        terrainVertex.x = gridX * this.tileUnit;
        terrainVertex.y = this.tiles[gridX][gridZ].height;
        terrainVertex.z = gridZ * this.tileUnit;
        terrainVertex.tileNormal = this.getVertexNormal(terrainVertex.tileNormal, gridX, gridZ);
        TerrainConstants.copyVertexSource(dominantSource, terrainVertex);
        return terrainVertex;
    }

    interpolateCentreVertex(
        gridTile: GridTile,
        gridX: number,
        gridZ: number,
        xFactor: number,
        zFactor: number,
        result: Partial<TerrainVertex> & { tileNormal: Float32Array },
        dominantSource: TerrainSource
    ) {
        const x = gridX * this.tileUnit + (this.tileUnit * (1 + xFactor)) / 2;
        const z = gridZ * this.tileUnit + (this.tileUnit * (1 + zFactor)) / 2;
        let heightFactor = (1 - xFactor) * (1 - zFactor);
        let height = gridTile.height * heightFactor;
        let underwaterHeight = gridTile.underwaterHeight * heightFactor;
        let tile = this.tiles[gridX + 1][gridZ];
        let K: number;
        if (tile !== undefined) {
            K = (1 + xFactor) * (1 - zFactor);
            height += tile.height * K;
            underwaterHeight += tile.underwaterHeight * K;
            heightFactor += K;
        }
        tile = this.tiles[gridX + 1][gridZ + 1];
        if (tile !== undefined) {
            K = (1 + xFactor) * (1 + zFactor);
            height += tile.height * K;
            underwaterHeight += tile.underwaterHeight * K;
            heightFactor += K;
        }
        tile = this.tiles[gridX][gridZ + 1];
        if (tile !== undefined) {
            K = (1 - xFactor) * (1 + zFactor);
            height += tile.height * K;
            underwaterHeight += tile.underwaterHeight * K;
            heightFactor += K;
        }
        height /= heightFactor;
        underwaterHeight /= heightFactor;
        result.x = x;
        result.y = height;
        result.z = z;
        result.tileNormal = this.getCentreVertexNormal(result.tileNormal, gridX, gridZ, xFactor, zFactor);
        TerrainConstants.copyVertexSource(dominantSource, result);
        result.underwaterHeight = underwaterHeight;
    }

    member1602(vertices: TerrainVertex[]) {
        i.x = (vertices[0].x + vertices[1].x + vertices[2].x) / 3;
        i.y = (vertices[0].z + vertices[1].z + vertices[2].z) / 3;
        let D = -1;
        let F = Number.MAX_VALUE;
        for (let B = 0; B < this.member1566.length; B++) {
            const G = this.member1566[B];
            if (
                IntersectionTests.isPointInTriangle(i, G.vertexA, G.vertexB, G.vertexC) ||
                IntersectionTests.isPointInTriangle(i, G.vertexA, G.vertexC, G.vertexD)
            ) {
                return G.rgba;
            }
            const E = (G.origin.x - i.x) * (G.origin.x - i.x) + (G.origin.y - i.y) * (G.origin.y - i.y);
            if (E < F) {
                F = E;
                D = B;
            }
        }
        if (D > -1) {
            return this.member1566[D].rgba;
        }
        return 4278255615;
    }

    addTriangle(vertices: TerrainVertex[], roofId: number, lightLevel: boolean) {
        const B = this.member1563[roofId];
        if (this.buildWorld !== undefined) {
            const C = lightLevel ? this.member1602(vertices) : undefined;
            for (let vertexIndex = 0; vertexIndex < 3; vertexIndex++, A++) {
                this.member1603(vertices[vertexIndex], !lightLevel, this.buildWorld.level, C);
            }
        } else {
            const textureSlots = [vertices[0].textureSlot, vertices[1].textureSlot, vertices[2].textureSlot];
            const textureSizes = [vertices[0].size, vertices[1].size, vertices[2].size];
            const textureds = [vertices[0].textured, vertices[1].textured, vertices[2].textured];
            for (let vertexIndex = 0; vertexIndex < 3; vertexIndex++, A++) {
                const uvs = [
                    [
                        vertices[vertexIndex].x / this.tileUnit / vertices[0].textureScale,
                        vertices[vertexIndex].z / this.tileUnit / vertices[0].textureScale
                    ],
                    [
                        vertices[vertexIndex].x / this.tileUnit / vertices[1].textureScale,
                        vertices[vertexIndex].z / this.tileUnit / vertices[1].textureScale
                    ],
                    [
                        vertices[vertexIndex].x / this.tileUnit / vertices[2].textureScale,
                        vertices[vertexIndex].z / this.tileUnit / vertices[2].textureScale
                    ]
                ];
                this.addVertex(vertices[vertexIndex], textureSlots, textureSizes, textureWeights[vertexIndex], textureds, uvs);
            }
        }
        this.faceCount++;
        B.member1581++;
    }

    member1603(tile: TerrainVertex, prebakeLighting: boolean, overrideHeight: number, overrideColour: number) {
        this.arrayBufferDataFloat[dataBufferSize / 4] = Math.floor(tile.x - this.tileUnit);
        dataBufferSize += 4;
        this.arrayBufferDataFloat[dataBufferSize / 4] = Math.floor(overrideHeight !== undefined ? overrideHeight : tile.y);
        dataBufferSize += 4;
        this.arrayBufferDataFloat[dataBufferSize / 4] = Math.floor(tile.z - this.tileUnit);
        dataBufferSize += 4;
        let lightFactor = 1;
        if (prebakeLighting) {
            let angle = vec3.dot(lightDir, tile.tileNormal);
            angle = Math.max(0, Math.min(angle, 1));
            lightFactor = this.buildWorld.member1605 + (this.buildWorld.member1606 - this.buildWorld.member1605) * angle;
        }
        const colour = overrideColour !== undefined ? overrideColour : tile.rgba;
        this.arrayBufferDataByte[dataBufferSize++] = Math.min(255, ((colour >> 24) & 255) * lightFactor) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = Math.min(255, ((colour >> 16) & 255) * lightFactor) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = Math.min(255, ((colour >> 8) & 255) * lightFactor) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = colour & 255;
    }

    addVertex(
        tile: TerrainVertex,
        textureSlots: number[],
        textureSizes: number[],
        textureWeights: number[],
        textureds: number[],
        uvs: number[][]
    ) {
        this.arrayBufferDataFloat[dataBufferSize / 4] = Math.floor(tile.x - this.tileUnit);
        dataBufferSize += 4;
        this.arrayBufferDataFloat[dataBufferSize / 4] = Math.floor(tile.y);
        dataBufferSize += 4;
        this.arrayBufferDataFloat[dataBufferSize / 4] = Math.floor(tile.z - this.tileUnit);
        dataBufferSize += 4;
        this.arrayBufferDataShort[dataBufferSize / 2] = Math.floor(tile.tileNormal[0] * 32767);
        dataBufferSize += 2;
        this.arrayBufferDataShort[dataBufferSize / 2] = Math.floor(tile.tileNormal[1] * 32767);
        dataBufferSize += 2;
        this.arrayBufferDataShort[dataBufferSize / 2] = Math.floor(tile.tileNormal[2] * 32767);
        dataBufferSize += 2;
        dataBufferSize += 2;
        for (let vertexIndex = 0; vertexIndex < 3; vertexIndex++) {
            const u = uvs[vertexIndex][0],
                v = uvs[vertexIndex][1];
            const slot = textureSlots[vertexIndex];
            const size = textureSizes[vertexIndex];
            const textured = textureds[vertexIndex];
            this.arrayBufferDataFloat[dataBufferSize / 4] = u;
            dataBufferSize += 4;
            this.arrayBufferDataFloat[dataBufferSize / 4] = v;
            dataBufferSize += 4;
            this.arrayBufferDataFloat[dataBufferSize / 4] = slot;
            dataBufferSize += 4;
            const packedTextureInfo = size | (textured << 16);
            this.arrayBufferDataFloat[dataBufferSize / 4] = packedTextureInfo;
            dataBufferSize += 4;
        }
        this.arrayBufferDataByte[dataBufferSize++] = (tile.rgba >> 24) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = (tile.rgba >> 16) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = (tile.rgba >> 8) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = tile.rgba & 255;
        for (let weightIndex = 0; weightIndex < 3; weightIndex++) {
            this.arrayBufferDataByte[dataBufferSize++] = textureWeights[weightIndex];
        }
        dataBufferSize += 1;
        this.arrayBufferDataByte[dataBufferSize++] = (tile.underwaterColour >> 24) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = (tile.underwaterColour >> 16) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = (tile.underwaterColour >> 8) & 255;
        this.arrayBufferDataByte[dataBufferSize++] = tile.underwaterHeight * 255;
    }

    getVertexNormal(out: Float32Array, gridX: number, gridZ: number) {
        let h: number, v: number;
        if (gridX < this.tileResolution + 1) {
            h = this.tiles[gridX - 1][gridZ].height - this.tiles[gridX + 1][gridZ].height;
        }
        if (gridZ < this.tileResolution + 1) {
            v = this.tiles[gridX][gridZ - 1].height - this.tiles[gridX][gridZ + 1].height;
        }
        if (gridX === 1 || gridX === this.tileResolution + 1) {
            h = 0;
        }
        if (gridZ === 1 || gridZ === this.tileResolution + 1) {
            v = 0;
        }
        out[0] = h;
        out[1] = this.tileUnit * 2;
        out[2] = v;
        vec3.normalize(out);
        return out;
    }

    getCentreVertexNormal(out: Float32Array, gridX: number, gridZ: number, xFactor: number, zFactor: number) {
        const vertexNormal = this.getVertexNormal(out, gridX, gridZ);
        vec3.scale(vertexNormal, (1 - xFactor) * (1 - zFactor));
        let C = this.getVertexNormal(d, gridX + 1, gridZ);
        vec3.scale(C, (1 + xFactor) * (1 - zFactor));
        vec3.add(vertexNormal, C);
        C = this.getVertexNormal(d, gridX + 1, gridZ + 1);
        vec3.scale(C, (1 + xFactor) * (1 + zFactor));
        vec3.add(vertexNormal, C);
        C = this.getVertexNormal(d, gridX, gridZ + 1);
        vec3.scale(C, (1 - xFactor) * (1 + zFactor));
        vec3.add(vertexNormal, C);
        vec3.scale(vertexNormal, 1 / 4);
        return vertexNormal;
    }

    uploadState() {
        this.member1571 = this.arrayBufferData.byteLength;
        this.arrayBufferId = this.rt7Core.gl.createBuffer();
        this.rt7Core.gl.bindBuffer(this.rt7Core.gl.ARRAY_BUFFER, this.arrayBufferId);
        this.rt7Core.gl.bufferData(this.rt7Core.gl.ARRAY_BUFFER, this.arrayBufferData, this.rt7Core.gl.STATIC_DRAW);
        this.arrayBufferData = undefined;
        this.arrayBufferDataFloat = undefined;
        this.member1576 = undefined;
        this.arrayBufferDataShort = undefined;
        this.arrayBufferDataByte = undefined;
        this.member1567 = true;
    }

    serialize(): SerializedTerrainPatch {
        return {
            faceCount: this.faceCount,
            arrayBufferData: this.arrayBufferData,
            textureAtlasesInfo: this.textureAtlasesInfo === undefined ? undefined : this.textureAtlasesInfo.serialize(),
            member1563: this.member1563,
            tileUnit: this.tileUnit,
            tileResolution: this.tileResolution,
            buildWorld: this.buildWorld
        };
    }

    member1619() {
        shaderType = ShaderType.TERRAIN;
        v.enable(EffectType.member110);
        if (this.rt7Core.isDepthTextureSupported()) {
            v.enable(EffectType.member111);
        }
    }

    member1620(terrainShader: TerrainShader, worldMap: boolean, fog: boolean, upperLevel: boolean) {
        this.member1621(terrainShader, worldMap, fog, upperLevel);
        v.enable(EffectType.member96);
    }

    member1622() {
        shaderType = ShaderType.TERRAIN;
        v.enable(EffectType.member110);
        if (this.rt7Core.isDepthTextureSupported()) {
            v.enable(EffectType.member111);
        }
    }

    member1623() {
        shaderType = ShaderType.TERRAIN;
        v.enable(EffectType.member110);
        v.enable(EffectType.member117);
        if (this.rt7Core.isDepthTextureSupported()) {
            v.enable(EffectType.member111);
        }
    }

    member1621(terrainShader: TerrainShader, worldMap: boolean, fog: boolean, upperLevel: boolean) {
        shaderType = terrainShader;
        const effects = EffectManager.getEffectState();
        if (worldMap) {
            v.enable(EffectType.member109);
        } else {
            v.enable(EffectType.member109);
            v.enable(EffectType.member89);
            if (this.textureAtlasesInfo !== undefined) {
                v.enable(EffectType.TEXTURE_ATLAS);
                if (this.textureAtlasesInfo.hasSecondaryTextureInfos()) {
                    v.enable(EffectType.TEXTURE_ATLAS_SECONDARY);
                }
            }
            if (fog) {
                v.enable(EffectType.DISTANCE_FOG);
            }
            if (effects.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                v.enable(EffectType.SHADOW_MAP);
                if (this.rt7Core.isDepthTextureSupported()) {
                    v.enable(EffectType.member111);
                }
                const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
                ShadowQuality.member894(v, effect.member967());
            }
            if (ReflectionManager.member1194()) {
                v.enable(EffectType.member107);
            }
            if (ReflectionManager.member1195()) {
                v.enable(EffectType.member108);
            }
            if (upperLevel && effects.isEffectEnabled(EffectId.member102)) {
                v.enable(EffectType.member102);
            }
            const H = effects.getEffect(EffectId.POINTLIGHT);
            if (H.member988() > 0) {
                v.enable(EffectType.POINT_LIGHTING);
            }
            if (effects.isEffectEnabled(EffectId.LIGHT_SCATTERING)) {
                v.enable(EffectType.LIGHT_SCATTERING);
            }
        }
    }

    gatherDrawCommands(
        queue: DrawableQueueManager,
        lights: PointLightList,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        tint: Float32Array,
        upperLevel: boolean,
        roofId: number,
        terrainShader: TerrainShader
    ) {
        if (this.faceCount === 0) {
            return;
        }
        const L = this.buildWorld !== undefined;
        const effectState = EffectManager.getEffectState();
        effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        effectState.isEffectEnabled(EffectId.member96);
        const F = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const H = effectState.member522(EffectId.member96);
        const R = effectState.member522(EffectId.member416);
        const C = effectState.member522(EffectId.member117);
        let E = false;
        if (effectState.isEffectEnabled(EffectId.member500)) {
            const effect = effectState.getEffect(EffectId.member500);
            if (effect.member880(modelMatrix, this.tileUnit * this.tileResolution, viewTransforms.viewMatrix)) {
                E = true;
            }
        }
        const J = !F && (E || tint !== undefined || ReflectionManager.member1194());
        let shader: GLProgram;
        shaderType = undefined;
        v.reset();
        if (F) {
            this.member1619();
        } else if (H) {
            this.member1620(terrainShader, L, E, upperLevel);
        } else if (R) {
            this.member1622();
        } else if (C) {
            this.member1623();
        } else {
            this.member1621(terrainShader, L, E, upperLevel);
            if (this.rt7Core.member1625()) {
                v.enable(EffectType.member96);
            }
        }
        shader = ShaderManager.getShader(shaderType.id, v);
        if (queue.isDrawGathering(queue.drawRenderPassType)) {
            this.member1628(
                queue,
                queue.drawRenderPassType,
                lights,
                viewTransforms,
                modelMatrix,
                normalMatrix,
                tint,
                upperLevel,
                roofId,
                L,
                shader,
                J
            );
        }
        if (queue.drawRenderPassType !== RenderPassType.member117 && queue.isDrawGathering(RenderPassType.member117)) {
            v.reset();
            this.member1623();
            shader = ShaderManager.getShader(shaderType.id, v);
            this.member1628(
                queue,
                RenderPassType.member117,
                lights,
                viewTransforms,
                modelMatrix,
                normalMatrix,
                tint,
                upperLevel,
                roofId,
                L,
                shader,
                J
            );
        }
        if (queue.drawRenderPassType !== RenderPassType.member416 && queue.isDrawGathering(RenderPassType.member416)) {
            v.reset();
            this.member1622();
            shader = ShaderManager.getShader(shaderType.id, v);
            this.member1628(
                queue,
                RenderPassType.member416,
                lights,
                viewTransforms,
                modelMatrix,
                normalMatrix,
                tint,
                upperLevel,
                roofId,
                L,
                shader,
                J
            );
        }
        if (queue.drawRenderPassType !== RenderPassType.member96 && queue.isDrawGathering(RenderPassType.member96)) {
            v.reset();
            this.member1620(terrainShader, L, E, upperLevel);
            shader = ShaderManager.getShader(shaderType.id, v);
            this.member1628(
                queue,
                RenderPassType.member96,
                lights,
                viewTransforms,
                modelMatrix,
                normalMatrix,
                tint,
                upperLevel,
                roofId,
                L,
                shader,
                J
            );
        }
    }

    member1628(
        queue: DrawableQueueManager,
        renderPassType: number,
        lights: PointLightList,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        tint: Float32Array,
        upperLevel: boolean,
        roofId: number,
        worldMap: boolean,
        program: GLProgram,
        blend: boolean
    ) {
        const drawCommand = DrawCommandPool.allocate(DrawCommandType.TERRAIN, createDrawCommand);
        const effectState = EffectManager.getEffectState();
        const pointLightEffect = effectState.getEffect(EffectId.POINTLIGHT);
        drawCommand.drawEyeDepth = queue.drawEyeDepth;
        drawCommand.member1607 = this;
        drawCommand.priority = DrawCommandPriority.member926;
        drawCommand.pointLightEffect = pointLightEffect;
        drawCommand.member1609 = lights;
        drawCommand.member441 = viewTransforms;
        drawCommand.member1610 = modelMatrix;
        drawCommand.member1611 = normalMatrix;
        drawCommand.member1612 = tint;
        drawCommand.member1613 = upperLevel;
        drawCommand.member1614 = roofId;
        drawCommand.member1615 = worldMap;
        drawCommand.member1616 = program;
        drawCommand.member1617 = blend;
        queue.append2(renderPassType, drawCommand);
    }

    member1630(
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        tint: Float32Array,
        upperLevel: boolean,
        roofId: number,
        terrainShader: TerrainShader
    ) {
        if (this.faceCount === 0) {
            return;
        }
        const K = this.buildWorld !== undefined;
        const effectState = EffectManager.getEffectState();
        effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        effectState.isEffectEnabled(EffectId.member96);
        const E = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const G = effectState.member522(EffectId.member96);
        const Q = effectState.member522(EffectId.member416);
        const C = effectState.member522(EffectId.member117);
        let D = false;
        if (effectState.isEffectEnabled(EffectId.member500)) {
            const effect = effectState.getEffect(EffectId.member500);
            if (effect.member880(modelMatrix, this.tileUnit * this.tileResolution, viewTransforms.viewMatrix)) {
                D = true;
            }
        }
        const I = !E && (D || tint !== undefined || ReflectionManager.member1194());
        shaderType = undefined;
        v.reset();
        if (E) {
            this.member1619();
        } else if (G) {
            this.member1620(terrainShader, K, D, upperLevel);
        } else if (Q) {
            this.member1622();
        } else if (C) {
            this.member1623();
        } else {
            this.member1621(terrainShader, K, D, upperLevel);
            if (this.rt7Core.member1625()) {
                v.enable(EffectType.member96);
            }
        }
        const shader = ShaderManager.getShader(shaderType.id, v);
        this.member1618(viewTransforms, modelMatrix, normalMatrix, tint, upperLevel, roofId, K, shader, I);
    }

    member1618(
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        tint: Float32Array,
        upperLevel: boolean,
        roofId: number,
        worldMap: boolean,
        program: GLProgram,
        blend: boolean
    ) {
        const gl = this.rt7Core.gl;
        const effectState = EffectManager.getEffectState();
        this.rt7Core.setBlendState(blend);
        const effectList = program.getEffectList();
        let oesVaoExt = this.rt7Core.getOESVaoExt();
        let E = this.member1573[String(effectList)];
        if (worldMap) {
            oesVaoExt = undefined;
            E = undefined;
        }
        ShaderManager.bindShader(program, oesVaoExt === undefined || E === undefined);
        if (E !== undefined) {
            oesVaoExt.bindVertexArrayOES(E);
        } else {
            if (oesVaoExt !== undefined) {
                E = this.member1573[String(effectList)] = oesVaoExt.createVertexArrayOES();
                oesVaoExt.bindVertexArrayOES(E);
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (!effectList.isEnabled(EffectType.member96) && effectList.isEnabled(EffectType.member109)) {
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member265.id));
                }
                if (
                    effectList.isEnabled(EffectType.member96) ||
                    effectList.isEnabled(EffectType.member88) ||
                    effectList.isEnabled(EffectType.member89)
                ) {
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member264.id));
                }
                if (!effectList.isEnabled(EffectType.member96) && effectList.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member272.id));
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member274.id));
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member268.id));
                }
                if (!effectList.isEnabled(EffectType.member96) && effectList.isEnabled(EffectType.member101)) {
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member278.id));
                }
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, this.arrayBufferId);
            if (worldMap) {
                this.rt7Core.gl.vertexAttribPointer(
                    program.getAttributeLocation(ShaderElement.aVertexPosition.id),
                    3,
                    gl.FLOAT,
                    false,
                    u,
                    0
                );
                if (!effectList.isEnabled(EffectType.member96)) {
                    this.rt7Core.gl.vertexAttribPointer(
                        program.getAttributeLocation(ShaderElement.member265.id),
                        4,
                        gl.UNSIGNED_BYTE,
                        true,
                        u,
                        12
                    );
                }
            } else {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, gl.FLOAT, false, m, 0);
                if (
                    effectList.isEnabled(EffectType.member96) ||
                    effectList.isEnabled(EffectType.member88) ||
                    effectList.isEnabled(EffectType.member89)
                ) {
                    gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member264.id), 3, gl.SHORT, true, m, 12);
                }
                if (!effectList.isEnabled(EffectType.member96)) {
                    if (effectList.isEnabled(EffectType.member109)) {
                        gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member265.id), 4, gl.UNSIGNED_BYTE, true, m, 68);
                    }
                    if (effectList.isEnabled(EffectType.TEXTURE_ATLAS)) {
                        gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, gl.FLOAT, false, m, 20);
                        gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member272.id), 4, gl.FLOAT, false, m, 36);
                        gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member274.id), 4, gl.FLOAT, false, m, 52);
                        gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member268.id), 3, gl.UNSIGNED_BYTE, false, m, 72);
                    }
                    if (effectList.isEnabled(EffectType.member101)) {
                        gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member278.id), 4, gl.UNSIGNED_BYTE, false, m, 76);
                    }
                }
            }
        }
        viewTransforms.member1631(program);
        program.setUniform(ShaderElement.uModelMatrix, modelMatrix);
        if (!effectList.isEnabled(EffectType.member96) && effectList.isEnabled(EffectType.TEXTURE_ATLAS)) {
            TextureAtlasManager.bindTextureAtlases(this.textureAtlasesInfo, program);
        }
        if (
            !effectList.isEnabled(EffectType.member117) &&
            !effectList.isEnabled(EffectType.member110) &&
            (!effectList.isEnabled(EffectType.member96) ||
                effectList.isEnabled(EffectType.member88) ||
                effectList.isEnabled(EffectType.member89))
        ) {
            program.setUniform(ShaderElement.member145, normalMatrix);
            if (!effectList.isEnabled(EffectType.member96)) {
                effectState.member943(program);
            }
        }
        if (!effectList.isEnabled(EffectType.member96)) {
            if (effectList.isEnabled(EffectType.member109)) {
                if (tint !== undefined) {
                    program.setUniform(ShaderElement.member230, tint);
                } else {
                    program.setUniform(ShaderElement.member230, n);
                }
            }
            if (effectList.isEnabled(EffectType.SHADOW_MAP)) {
                const sunlightShadowEffect = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
                program.setUniform(ShaderElement.uSunlightViewMatrix, sunlightShadowEffect.geSuntLightViewMatrix());
                sunlightShadowEffect.member982(program);
            }
            if (effectList.isEnabled(EffectType.LIGHT_SCATTERING)) {
                effectState.member1026(EffectId.LIGHT_SCATTERING, program);
            }
            if (effectList.isEnabled(EffectType.DISTANCE_FOG)) {
                effectState.member1026(EffectId.member500, program);
            }
            if (effectList.isEnabled(EffectType.POINT_LIGHTING)) {
                effectState.member1026(EffectId.POINTLIGHT, program);
            }
        }
        if (effectList.isEnabled(EffectType.member102)) {
            effectState.member1026(EffectId.member102, program);
        }
        if (effectList.isEnabled(EffectType.member107)) {
            program.setUniform(ShaderElement.member213, ReflectionManager.member1182());
        }
        if (effectList.isEnabled(EffectType.member108)) {
            program.setUniform(ShaderElement.member214, ReflectionManager.member1182());
        }
        let first = 0,
            count = this.faceCount * 3;
        if (roofId !== undefined) {
            const C = this.member1563[roofId];
            if (C === undefined) {
                return;
            }
            first = C.member1579;
            count = C.member1581 * 3;
        }
        gl.drawArrays(this.rt7Core.polygonMode, first, count);
        if (oesVaoExt !== undefined) {
            oesVaoExt.bindVertexArrayOES(null);
        }
        this.rt7Core.incrementActiveBatchesCount();
        this.rt7Core.incrementTrianglesCount(this.faceCount);
        this.rt7Core.member587();
    }
}

class TerrainDrawCommand extends DrawCommand {
    member1607: TerrainPatch | undefined;
    pointLightEffect: { member990(lights: PointLightList): void } | undefined;
    member1609: PointLightList | undefined;
    member441: ViewTransforms | undefined;
    member1610: Float32Array | undefined;
    member1611: Float32Array | undefined;
    member1612: Float32Array | undefined;
    member1613: boolean | undefined;
    member1614: number | undefined;
    member1615: boolean | undefined;
    member1616: GLProgram | undefined;
    member1617: boolean | undefined;

    constructor() {
        super();
        this.shaderTypeID = ShaderType.TERRAIN.id;
    }

    execute() {
        this.pointLightEffect.member990(this.member1609);
        this.member1607.member1618(
            this.member441,
            this.member1610,
            this.member1611,
            this.member1612,
            this.member1613,
            this.member1614,
            this.member1615,
            this.member1616,
            this.member1617
        );
    }
}
function createDrawCommand() {
    return new TerrainDrawCommand();
}
