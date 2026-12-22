// 858 f.dbw, bootstrap.bmf (module 157)
import { EffectList } from '../effects/EffectList';
import { RenderResource } from '../RenderResource';
import { RenderResourceTracker } from '../RenderResourceTracker';
import { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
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
const n = new Float32Array(4);
let dataBufferSize = 0;
let A = 0;
const s = undefined;
const g = undefined;
const q = undefined;
const o = undefined;
let shaderType;
const v = new EffectList();
const k = {
    tileNormal: new Float32Array(3)
};
const j = {
    tileNormal: new Float32Array(3)
};
const h = {
    tileNormal: new Float32Array(3)
};
const b = new Array(3);
b[0] = k;
b[1] = j;
b[2] = h;
const d = new Float32Array(3);
let lightDir = new Float32Array(3);
const i = {
    x: 0,
    y: 0,
    z: 0
};
const e = {} as Record<string, any>;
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
    declare member1559: number;
    declare tileResolution: any;
    declare tileUnit: any;
    declare tiles: any;
    declare member1563: any[];
    declare member1564: any;
    declare buildWorld: any;
    declare member1566: any[];
    declare member1567: boolean;
    declare faceCount: number;
    declare textureAtlasesInfo: TextureAtlasesInfo;
    declare arrayBufferData: ArrayBuffer;
    declare member1571: number;
    declare arrayBufferId: any;
    declare member1573: any;
    declare rt7Core: any;
    declare arrayBufferDataFloat: Float32Array;
    declare member1576: Uint16Array;
    declare arrayBufferDataShort: Int16Array;
    declare arrayBufferDataByte: Uint8Array;
    constructor(B) {
        super();
        this.member1559 = 0;
        this.tileResolution = undefined;
        this.tileUnit = undefined;
        this.tiles = undefined;
        this.member1563 = undefined;
        this.member1564 = undefined;
        this.buildWorld = undefined;
        this.member1566 = undefined;
        this.member1567 = false;
        this.faceCount = 0;
        this.textureAtlasesInfo = undefined;
        this.arrayBufferData = undefined;
        this.member1571 = 0;
        this.arrayBufferId = undefined;
        this.member1573 = {};
        this.init(B);
        this.initRenderResource(RenderResourceTracker.member61);
    }
    init(B) {
        if (B.tileResolution !== undefined && B.tileUnit !== undefined && B.tiles !== undefined) {
            this.tileResolution = B.tileResolution;
            this.tileUnit = B.tileUnit;
            this.tiles = B.tiles;
            this.buildWorld = B.buildWorld;
            this.textureAtlasesInfo = B.textureAtlasesInfo;
            this.member1574();
        } else if (B.rt7Core !== undefined && B.member680 !== undefined) {
            this.rt7Core = B.rt7Core;
            this.faceCount = B.member680.faceCount;
            this.arrayBufferData = B.member680.arrayBufferData;
            if (B.member680.textureAtlasesInfo !== undefined) {
                this.textureAtlasesInfo = new TextureAtlasesInfo(B.member680.textureAtlasesInfo);
            }
            this.member1563 = B.member680.member1563;
            this.tileUnit = B.member680.tileUnit;
            this.tileResolution = B.member680.tileResolution;
            this.buildWorld = B.member680.buildWorld;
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
                for (let B in this.member1573) {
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
        const C = 0;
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
    expandSource(source) {
        if (source !== undefined && source !== null && source.textureID !== undefined) {
            source.textureSlot = this.getMaterialTextureSlotID(source.textureID);
            source.size = this.getTextureSize(source.textureID);
            source.textured = this.member1590(source.textureID);
        }
    }
    member1586(M) {
        if (M !== undefined) {
            this.member1566 = new Array(0);
            for (let G = 0; G < M.length; G++) {
                const B = M[G];
                if (B === undefined) {
                    continue;
                }
                const I = B.member1591 | 255;
                const D = Math.floor(B.width / B.member1592) + 2;
                const C = Math.floor(B.length / B.member1592) + 2;
                let F = B.width / 2;
                F = Math.floor(F / B.member1592) * B.member1592;
                let K = B.length / 2;
                K = Math.floor(K / B.member1592) * B.member1592;
                d[1] = 0;
                d[0] = -F;
                d[2] = -K;
                quat4.multiplyVec3(B.rotation, d);
                var vertexD = {
                    x: d[0] + B.origin[0],
                    y: d[2] + B.origin[2]
                };
                d[0] = -F;
                d[2] = C * B.member1592 - K;
                quat4.multiplyVec3(B.rotation, d);
                var vertexA = {
                    x: d[0] + B.origin[0],
                    y: d[2] + B.origin[2]
                };
                d[0] = D * B.member1592 - F;
                d[2] = C * B.member1592 - K;
                quat4.multiplyVec3(B.rotation, d);
                var vertexB = {
                    x: d[0] + B.origin[0],
                    y: d[2] + B.origin[2]
                };
                d[0] = D * B.member1592 - F;
                d[2] = -K;
                quat4.multiplyVec3(B.rotation, d);
                var vertexC = {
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
    addTile(gridX, gridZ) {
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
    getMaterialTextureSlotID(materialID) {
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
    getTextureSize(B) {
        let D = undefined;
        if (this.textureAtlasesInfo !== undefined) {
            const material = MaterialManager.getMaterial(B);
            if (material !== undefined && material.isHdr() && TextureManager.isTextureFloatSupported()) {
                D = this.textureAtlasesInfo.getSecondaryTextureAtlas();
            } else {
                D = this.textureAtlasesInfo.getPrimaryTextureAtlas();
            }
        }
        if (D === undefined) {
            return -1;
        } else {
            return D.getTextureSize(B);
        }
    }
    member1590(B) {
        if (this.textureAtlasesInfo !== undefined) {
            const material = MaterialManager.getMaterial(B);
            if (material !== undefined && material.isHdr() && TextureManager.isTextureFloatSupported()) {
                return 1;
            } else {
                return 0;
            }
        }
        return -1;
    }
    getSharedVertex(terrainVertex, gridX, gridZ, C, M, G) {
        if (!G.blended) {
            terrainVertex.x = gridX * this.tileUnit;
            terrainVertex.y = this.tiles[gridX][gridZ].height;
            terrainVertex.z = gridZ * this.tileUnit;
            terrainVertex.tileNormal = this.getVertexNormal(terrainVertex.tileNormal, gridX, gridZ);
            TerrainConstants.copyVertexSource(G, terrainVertex);
            return terrainVertex;
        }
        let allowSamePriority = true;
        let dominantSource = G;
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
    interpolateCentreVertex(gridTile, gridX, gridZ, xFactor, zFactor, result, dominantSource) {
        const x = gridX * this.tileUnit + (this.tileUnit * (1 + xFactor)) / 2;
        const z = gridZ * this.tileUnit + (this.tileUnit * (1 + zFactor)) / 2;
        let heightFactor = (1 - xFactor) * (1 - zFactor);
        let height = gridTile.height * heightFactor;
        let underwaterHeight = gridTile.underwaterHeight * heightFactor;
        let tile = this.tiles[gridX + 1][gridZ];
        let K;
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
    member1602(C) {
        i.x = (C[0].x + C[1].x + C[2].x) / 3;
        i.y = (C[0].z + C[1].z + C[2].z) / 3;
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
    addTriangle(vertices, K, lightLevel) {
        const B = this.member1563[K];
        if (this.buildWorld !== undefined) {
            const C = lightLevel ? this.member1602(vertices) : undefined;
            for (var vertexIndex = 0; vertexIndex < 3; vertexIndex++, A++) {
                this.member1603(vertices[vertexIndex], !lightLevel, this.buildWorld.level, C);
            }
        } else {
            const textureSlots = [vertices[0].textureSlot, vertices[1].textureSlot, vertices[2].textureSlot];
            const textureSizes = [vertices[0].size, vertices[1].size, vertices[2].size];
            const textureds = [vertices[0].textured, vertices[1].textured, vertices[2].textured];
            for (var vertexIndex = 0; vertexIndex < 3; vertexIndex++, A++) {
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
    member1603(tile, prebakeLighting, overrideHeight, overrideColour) {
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
    addVertex(tile, textureSlots, textureSizes, textureWeights, textureds, uvs) {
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
    getVertexNormal(out, gridX, gridZ) {
        let h, v;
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
    getCentreVertexNormal(E, gridX, gridZ, D, F) {
        const vertexNormal = this.getVertexNormal(E, gridX, gridZ);
        vec3.scale(vertexNormal, (1 - D) * (1 - F));
        var C = this.getVertexNormal(d, gridX + 1, gridZ);
        vec3.scale(C, (1 + D) * (1 - F));
        vec3.add(vertexNormal, C);
        var C = this.getVertexNormal(d, gridX + 1, gridZ + 1);
        vec3.scale(C, (1 + D) * (1 + F));
        vec3.add(vertexNormal, C);
        var C = this.getVertexNormal(d, gridX, gridZ + 1);
        vec3.scale(C, (1 - D) * (1 + F));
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
    serialize() {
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
    member1620(E, D, C, B) {
        this.member1621(E, D, C, B);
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
    member1621(G, F, E, B) {
        shaderType = G;
        const effects = EffectManager.getEffectState();
        if (F) {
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
            if (E) {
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
            if (B && effects.isEffectEnabled(EffectId.member102)) {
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
    gatherDrawCommands(D, V, U, T, S, Q, P, N, G) {
        if (this.faceCount === 0) {
            return;
        }
        const L = this.buildWorld !== undefined;
        const effectState = EffectManager.getEffectState();
        const M = effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const B = effectState.isEffectEnabled(EffectId.member96);
        const F = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const H = effectState.member522(EffectId.member96);
        const R = effectState.member522(EffectId.member416);
        const C = effectState.member522(EffectId.member117);
        let E = false;
        if (effectState.isEffectEnabled(EffectId.member500)) {
            const effect = effectState.getEffect(EffectId.member500);
            if (effect.member880(T, this.tileUnit * this.tileResolution, U.viewMatrix)) {
                E = true;
            }
        }
        const J = !F && (E || Q !== undefined || ReflectionManager.member1194());
        let shader;
        shaderType = undefined;
        v.reset();
        if (F) {
            this.member1619();
        } else if (H) {
            this.member1620(G, L, E, P);
        } else if (R) {
            this.member1622();
        } else if (C) {
            this.member1623();
        } else {
            this.member1621(G, L, E, P);
            if (this.rt7Core.member1625()) {
                v.enable(EffectType.member96);
            }
        }
        shader = ShaderManager.getShader(shaderType.id, v);
        if (D.isDrawGathering(D.drawRenderPassType)) {
            this.member1628(D, D.drawRenderPassType, V, U, T, S, Q, P, N, L, shader, J);
        }
        if (D.drawRenderPassType !== RenderPassType.member117 && D.isDrawGathering(RenderPassType.member117)) {
            v.reset();
            this.member1623();
            shader = ShaderManager.getShader(shaderType.id, v);
            this.member1628(D, RenderPassType.member117, V, U, T, S, Q, P, N, L, shader, J);
        }
        if (D.drawRenderPassType !== RenderPassType.member416 && D.isDrawGathering(RenderPassType.member416)) {
            v.reset();
            this.member1622();
            shader = ShaderManager.getShader(shaderType.id, v);
            this.member1628(D, RenderPassType.member416, V, U, T, S, Q, P, N, L, shader, J);
        }
        if (D.drawRenderPassType !== RenderPassType.member96 && D.isDrawGathering(RenderPassType.member96)) {
            v.reset();
            this.member1620(G, L, E, P);
            shader = ShaderManager.getShader(shaderType.id, v);
            this.member1628(D, RenderPassType.member96, V, U, T, S, Q, P, N, L, shader, J);
        }
    }
    member1628(drawableQueue, renderPassType, J, I, H, E, D, C, P, O, N, L) {
        const drawCommand = DrawCommandPool.allocate(DrawCommandType.TERRAIN, createDrawCommand);
        const effectState = EffectManager.getEffectState();
        const pointLightEffect = effectState.getEffect(EffectId.POINTLIGHT);
        drawCommand.drawEyeDepth = drawableQueue.drawEyeDepth;
        drawCommand.member1607 = this;
        drawCommand.priority = DrawCommandPriority.member926;
        drawCommand.pointLightEffect = pointLightEffect;
        drawCommand.member1609 = J;
        drawCommand.member441 = I;
        drawCommand.member1610 = H;
        drawCommand.member1611 = E;
        drawCommand.member1612 = D;
        drawCommand.member1613 = C;
        drawCommand.member1614 = P;
        drawCommand.member1615 = O;
        drawCommand.member1616 = N;
        drawCommand.member1617 = L;
        drawableQueue.append2(renderPassType, drawCommand);
    }
    member1630(T, S, R, P, O, M, F) {
        if (this.faceCount === 0) {
            return;
        }
        const K = this.buildWorld !== undefined;
        const effectState = EffectManager.getEffectState();
        const L = effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS);
        const B = effectState.isEffectEnabled(EffectId.member96);
        const E = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        const G = effectState.member522(EffectId.member96);
        const Q = effectState.member522(EffectId.member416);
        const C = effectState.member522(EffectId.member117);
        let D = false;
        if (effectState.isEffectEnabled(EffectId.member500)) {
            const effect = effectState.getEffect(EffectId.member500);
            if (effect.member880(S, this.tileUnit * this.tileResolution, T.viewMatrix)) {
                D = true;
            }
        }
        const I = !E && (D || P !== undefined || ReflectionManager.member1194());
        shaderType = undefined;
        v.reset();
        if (E) {
            this.member1619();
        } else if (G) {
            this.member1620(F, K, D, O);
        } else if (Q) {
            this.member1622();
        } else if (C) {
            this.member1623();
        } else {
            this.member1621(F, K, D, O);
            if (this.rt7Core.member1625()) {
                v.enable(EffectType.member96);
            }
        }
        const shader = ShaderManager.getShader(shaderType.id, v);
        this.member1618(T, S, R, P, O, M, K, shader, I);
    }
    member1618(S, modelMatrix, rt7Core, O, M, K, I, program, G) {
        const gl = this.rt7Core.gl;
        const effectState = EffectManager.getEffectState();
        this.rt7Core.setBlendState(G);
        const effectList = program.getEffectList();
        let oesVaoExt = this.rt7Core.getOESVaoExt();
        let E = this.member1573[effectList];
        if (I) {
            oesVaoExt = undefined;
            E = undefined;
        }
        ShaderManager.bindShader(program, oesVaoExt === undefined || E === undefined);
        if (E !== undefined) {
            oesVaoExt.bindVertexArrayOES(E);
        } else {
            if (oesVaoExt !== undefined) {
                E = this.member1573[effectList] = oesVaoExt.createVertexArrayOES();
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
            if (I) {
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
        S.member1631(program);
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
            program.setUniform(ShaderElement.member145, rt7Core);
            if (!effectList.isEnabled(EffectType.member96)) {
                effectState.member943(program);
            }
        }
        if (!effectList.isEnabled(EffectType.member96)) {
            if (effectList.isEnabled(EffectType.member109)) {
                if (O !== undefined) {
                    program.setUniform(ShaderElement.member230, O);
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
        if (K !== undefined) {
            const C = this.member1563[K];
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
    declare shaderTypeID: any;
    declare member1607: any;
    declare pointLightEffect: any;
    declare member1609: any;
    declare member441: any;
    declare member1610: any;
    declare member1611: any;
    declare member1612: any;
    declare member1613: any;
    declare member1614: any;
    declare member1615: any;
    declare member1616: any;
    declare member1617: any;
    constructor() {
        super();
        this.shaderTypeID = ShaderType.TERRAIN.id;
        this.member1607 = undefined;
        this.pointLightEffect = undefined;
        this.member1609 = undefined;
        this.member441 = undefined;
        this.member1610 = undefined;
        this.member1611 = undefined;
        this.member1612 = undefined;
        this.member1613 = undefined;
        this.member1614 = undefined;
        this.member1615 = undefined;
        this.member1616 = undefined;
        this.member1617 = undefined;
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
var createDrawCommand = function () {
    return new TerrainDrawCommand();
};
