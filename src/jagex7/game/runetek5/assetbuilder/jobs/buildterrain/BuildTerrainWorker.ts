// 858 f.diq (module 159)
import type { Material } from '../../../../../graphics/runetek7/materials/Material';
import type { WaterPatch } from '../../../../../graphics/runetek7/water/WaterPatch';
import type { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import type { CompositeMap } from '../../../scene/entities/MapSquare';
import type { WorkerResources, TerrainMaterial } from '../../AssetWorkerMessage';
import { vec3 } from '../../../../../glMatrix/vec3';
import { quat4 } from '../../../../../glMatrix/quat4';
import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { LODLevel } from '../../../lod/LODLevel';
import { Js5ConfigGroup } from '../../../config/Js5ConfigGroup';
import {
    TerrainPatch,
    type WorldMapLighting,
    type GridTile,
    type TerrainSource
} from '../../../../../graphics/runetek7/terrain/TerrainPatch';
import { TerrainOverlayShape } from '../../../../../graphics/runetek7/terrain/TerrainOverlayShape';
import { TerrainConstants } from '../../../../../graphics/runetek7/terrain/TerrainConstants';
import { RegionRotate } from '../../../scene/regions/RegionRotate';
import { LinkMapConstants } from '../../../scene/LinkMapConstants';
import { MaterialManager } from '../../../../../graphics/runetek7/materials/MaterialManager';
import { ColourUtils } from '../../../../../math/colour/ColourUtils';

import type { BuiltTerrainLevel as TerrainLevelResult } from './BuildTerrainMain';

export interface TerrainRequest {
    member1640: ArrayBuffer[];
    member1644?: CompositeMap;
    requestedLod: number;
    member1566: WaterPatch[] | null;
    buildWorld?: WorldMapLighting;
}

interface DecodedTerrainTile {
    linkFlags?: number;
    hasUnderwater?: boolean;
    heightCode?: number;
    underwaterHeightCode?: number;
    underlayId?: number;
    underlayColour?: number;
    overlayId?: number;
    overlayShape?: ReturnType<typeof TerrainOverlayShape.getByID>;
    overlayRotation?: number;
    underwaterUnderlayId?: number;
    member766?: typeof TerrainConstants.member749;
}

interface BuiltTerrainLevel {
    tiles?: GridTile[][];
    tileHeights?: Float32Array<ArrayBuffer>[];
    tileLinks?: Float32Array<ArrayBuffer>[];
    tileUnderwaterHeights?: Float32Array<ArrayBuffer>[];
    member1653?: number[];
    textureAtlasesInfo?: TextureAtlasesInfo;
    member1647?: boolean;
}

export class BuildTerrainWorker {
    readonly name: string;

    private readonly REMOVE_ROOF_NO: number = 0;
    private readonly REMOVE_ROOF_YES: number = 1;
    private readonly N: number = 74;

    private readonly l: Packet[];
    private readonly clientCompositeData: CompositeMap | undefined;
    private readonly lod: number;

    private resolution: number;

    private readonly patches: WaterPatch[] | null;

    private chunkSize: number;

    private readonly o: WorldMapLighting | undefined;

    private decodedTerrainTiles: DecodedTerrainTile[][][][] | null = null;
    private builtTerrainLevels: BuiltTerrainLevel[] | null = null;
    private underlaysReceived: boolean = false;
    private fluLoaded: boolean = false;

    private readonly underlayIds: number[] = [];

    private usedUnderlayList: TerrainMaterial[];
    private overlaysReceived: boolean = false;
    private floLoaded: boolean = false;

    private readonly overlayIds: number[] = [];

    private usedOverlayList: TerrainMaterial[];

    private readonly UP: Float32Array<ArrayBuffer>;
    private readonly distance: Float32Array<ArrayBuffer>;
    private readonly I: Float32Array<ArrayBuffer>;
    private readonly southWest: Float32Array<ArrayBuffer>;
    private readonly northWest: Float32Array<ArrayBuffer>;
    private readonly northEast: Float32Array<ArrayBuffer>;
    private readonly southEast: Float32Array<ArrayBuffer>;

    constructor(options: { request: TerrainRequest }) {
        this.usedUnderlayList = new Array(0);
        this.usedOverlayList = new Array(0);
        this.UP = vec3.create();
        this.distance = vec3.create();
        this.I = quat4.create();
        this.southWest = vec3.create();
        this.northWest = vec3.create();
        this.northEast = vec3.create();
        this.southEast = vec3.create();
        if (
            options.request.member1640 !== undefined &&
            options.request.requestedLod !== undefined &&
            options.request.member1566 !== undefined
        ) {
            this.l = new Array(options.request.member1640.length);
            for (let h = 0; h < this.l.length; h++) {
                this.l[h] = new Packet(undefined, options.request.member1640[h]);
            }
            this.clientCompositeData = options.request.member1644;
            this.lod = options.request.requestedLod;
            this.patches = options.request.member1566;
            this.o = options.request.buildWorld;
            this.name = '';
        } else {
            throw new Error('1971 ');
        }
    }

    receiveConfigList(Z: WorkerResources, type: number, configsList: TerrainMaterial[] | null) {
        if (type === 0) {
            if (configsList !== null) {
                this.usedUnderlayList = configsList;
                this.underlaysReceived = true;
            }
            this.fluLoaded = false;
        } else if (type === 1) {
            if (configsList !== null) {
                this.usedOverlayList = configsList;
                this.overlaysReceived = true;
            }
            this.floLoaded = false;
        } else {
            throw new Error('1972 ' + Z.member1645() + '1972 ' + type);
        }
    }

    receiveTextureAtlases(Y: TextureAtlasesInfo, Z: number) {
        this.builtTerrainLevels[Z].textureAtlasesInfo = Y;
        this.builtTerrainLevels[Z].member1647 = false;
    }

    service(resourceProvider: WorkerResources, an: number) {
        if (this.decodedTerrainTiles === null) {
            this.resolution = LODLevel.TERRAIN_RESOLUTION[this.lod];
            this.chunkSize = (MapConstants.TILES_PER_SQUARE + 2) / (this.resolution + 2);
            this.decodeTerrain();
            let usedUnderlayCount = 0;
            const usedUnderlayMap: Record<number, boolean> = {};
            let usedOverlayCount = 0;
            const usedOverlayMap: Record<number, boolean> = {};
            for (let squareIndex = 0; squareIndex < this.decodedTerrainTiles.length; squareIndex++) {
                for (let level = 0; level < MapConstants.LEVELS; level++) {
                    if (this.decodedTerrainTiles[squareIndex][level] === undefined) {
                        continue;
                    }
                    const decodedTerrainLevel = this.decodedTerrainTiles[squareIndex][level];
                    for (let chunkX = 0; chunkX < this.resolution + 2; chunkX++) {
                        const gridX = this.computeTileCoord(chunkX);
                        for (let chunkZ = 0; chunkZ < this.resolution + 2; chunkZ++) {
                            const gridZ = this.computeTileCoord(chunkZ);
                            const decodedTerrainTile: DecodedTerrainTile = decodedTerrainLevel[gridX][gridZ];
                            if (decodedTerrainTile !== undefined) {
                                if (decodedTerrainTile.underlayId !== undefined && decodedTerrainTile.underlayId !== -1) {
                                    if (usedUnderlayMap[decodedTerrainTile.underlayId] === undefined) {
                                        usedUnderlayMap[decodedTerrainTile.underlayId] = true;
                                        this.underlayIds[usedUnderlayCount++] = decodedTerrainTile.underlayId;
                                    }
                                }
                                if (
                                    decodedTerrainTile.underwaterUnderlayId !== undefined &&
                                    decodedTerrainTile.underwaterUnderlayId !== -1
                                ) {
                                    if (usedUnderlayMap[decodedTerrainTile.underwaterUnderlayId] === undefined) {
                                        usedUnderlayMap[decodedTerrainTile.underwaterUnderlayId] = true;
                                        this.underlayIds[usedUnderlayCount++] = decodedTerrainTile.underwaterUnderlayId;
                                    }
                                }
                                if (decodedTerrainTile.overlayId !== undefined && decodedTerrainTile.overlayId !== -1) {
                                    if (usedOverlayMap[decodedTerrainTile.overlayId] === undefined) {
                                        usedOverlayMap[decodedTerrainTile.overlayId] = true;
                                        this.overlayIds[usedOverlayCount++] = decodedTerrainTile.overlayId;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        if (this.builtTerrainLevels === null) {
            let configsReady = true;
            if (!this.underlaysReceived) {
                if (!this.fluLoaded) {
                    resourceProvider.requestConfigList(Js5ConfigGroup.FLUTYPE.groupId, this.underlayIds, an, 0);
                    this.fluLoaded = true;
                }
                configsReady = false;
            }
            if (!this.overlaysReceived) {
                if (!this.floLoaded) {
                    resourceProvider.requestConfigList(Js5ConfigGroup.FLOTYPE.groupId, this.overlayIds, an, 1);
                    this.floLoaded = true;
                }
                configsReady = false;
            }
            if (!configsReady) {
                return null;
            }
            this.buildTerrain();
        }
        if (this.lod <= LODLevel.HIGH) {
            let ad = true;
            for (let i = 0; i < MapConstants.LEVELS; i++) {
                if (this.builtTerrainLevels[i] === undefined) {
                    continue;
                }
                if (this.builtTerrainLevels[i].textureAtlasesInfo === undefined && this.builtTerrainLevels[i].member1653.length > 0) {
                    if (!this.builtTerrainLevels[i].member1647) {
                        resourceProvider.requestMaterials(this.builtTerrainLevels[i].member1653, an, i);
                        this.builtTerrainLevels[i].member1647 = true;
                    }
                    ad = false;
                }
            }
            if (!ad) {
                return null;
            }
        }
        const builtLevelResponse = new Array<TerrainLevelResult>(MapConstants.LEVELS);
        const ag: ArrayBuffer[] = [];
        for (let buildLevel = 0; buildLevel < MapConstants.LEVELS; buildLevel++) {
            if (this.builtTerrainLevels[buildLevel] === undefined) {
                continue;
            }
            if (this.o !== undefined) {
                this.o.level = buildLevel;
                if (buildLevel === 0) {
                    this.o.member1566 = this.patches;
                } else {
                    this.o.member1566 = undefined;
                }
            }
            const terrainPatch = new TerrainPatch({
                tileResolution: this.resolution,
                tileUnit: Math.floor(MapConstants.FINE_PER_TILE * (MapConstants.TILES_PER_SQUARE / this.resolution)),
                tiles: this.builtTerrainLevels[buildLevel].tiles,
                textureAtlasesInfo: this.builtTerrainLevels[buildLevel].textureAtlasesInfo,
                buildWorld: this.o
            });
            const level = this.builtTerrainLevels[buildLevel];
            builtLevelResponse[buildLevel] = {
                tileHeights: level.tileHeights,
                ...(buildLevel === 0 ? { tileUnderwaterHeights: level.tileUnderwaterHeights } : {}),
                tileLinks: level.tileLinks,
                member1607: terrainPatch.serialize()
            };
            ag.push(builtLevelResponse[buildLevel].member1607.arrayBufferData);
            for (let ap = 0; ap < builtLevelResponse[buildLevel].tileHeights.length; ap++) {
                ag.push(builtLevelResponse[buildLevel].tileHeights[ap].buffer);
                if (buildLevel === 0) {
                    ag.push(builtLevelResponse[buildLevel].tileUnderwaterHeights[ap].buffer);
                }
                ag.push(builtLevelResponse[buildLevel].tileLinks[ap].buffer);
            }
            terrainPatch.destroy();
        }
        return {
            result: builtLevelResponse,
            resultTransfers: ag
        };
    }

    private computeTileCoord(groupIndex: number) {
        let tileIndex: number;
        if (groupIndex === 0) {
            tileIndex = 0;
        } else if (groupIndex === 1) {
            tileIndex = 1;
        } else if (groupIndex === this.resolution) {
            tileIndex = MapConstants.TILES_PER_SQUARE;
        } else if (groupIndex === this.resolution + 1) {
            tileIndex = MapConstants.TILES_PER_SQUARE + 1;
        } else {
            tileIndex = Math.ceil((groupIndex - 1) * this.chunkSize + 1);
        }
        return tileIndex;
    }

    private decodeTerrain() {
        this.decodedTerrainTiles = new Array(this.l.length);
        for (let index = 0; index < this.decodedTerrainTiles.length; index++) {
            this.decodedTerrainTiles[index] = new Array(MapConstants.LEVELS);
            const packet = this.l[index];
            while (packet.getPos() < packet.getSize()) {
                const level = packet.g1();
                const decodedTerrainLevel = (this.decodedTerrainTiles[index][level] = new Array<DecodedTerrainTile[]>(
                    MapConstants.TILES_PER_SQUARE + 2
                ));
                for (let gridX = 0; gridX < MapConstants.TILES_PER_SQUARE + 2; gridX++) {
                    decodedTerrainLevel[gridX] = new Array(MapConstants.TILES_PER_SQUARE + 2);
                    for (let gridZ = 0; gridZ < MapConstants.TILES_PER_SQUARE + 2; gridZ++) {
                        const decodedTerrainTile: DecodedTerrainTile = (decodedTerrainLevel[gridX][gridZ] = {});
                        const flags = packet.g1();
                        if (flags !== 0) {
                            decodedTerrainTile.linkFlags = (flags >> 1) & 7;
                            decodedTerrainTile.hasUnderwater = ((flags >> 4) & 1) === 1;
                            decodedTerrainTile.heightCode = packet.g1();
                            if (decodedTerrainTile.hasUnderwater) {
                                decodedTerrainTile.underwaterHeightCode = packet.g1();
                            } else if (level === 0) {
                                decodedTerrainTile.underwaterHeightCode = 0;
                            }
                            decodedTerrainTile.underlayId = packet.gSmart1or2() - 1;
                            if (decodedTerrainTile.underlayId !== -1) {
                                decodedTerrainTile.underlayColour = packet.g2();
                            }
                            decodedTerrainTile.overlayId = packet.gSmart1or2() - 1;
                            // Cache 1240 carries an additional smart on underwater tiles, even with no overlay.
                            if (decodedTerrainTile.hasUnderwater) {
                                packet.gSmart1or2();
                            }
                            if (decodedTerrainTile.overlayId !== -1) {
                                const packedOverlayProperties = packet.g1();
                                decodedTerrainTile.overlayShape = TerrainOverlayShape.getByID(packedOverlayProperties >> 2);
                                decodedTerrainTile.overlayRotation = packedOverlayProperties & 3;
                                if (decodedTerrainTile.hasUnderwater) {
                                    decodedTerrainTile.underwaterUnderlayId = packet.gSmart1or2() - 1;
                                }
                            }
                            if (this.o !== undefined && decodedTerrainTile.hasUnderwater) {
                                if (decodedTerrainTile.underwaterUnderlayId === -1 || decodedTerrainTile.overlayId === -1) {
                                    decodedTerrainTile.member766 = TerrainConstants.member749;
                                }
                            }
                        } else {
                            decodedTerrainTile.heightCode = packet.g1();
                            decodedTerrainTile.hasUnderwater = false;
                            decodedTerrainTile.underwaterHeightCode = 0;
                        }
                    }
                }
            }
        }
    }

    private decodeHeightCode(level: number, gridX: number, gridZ: number, heightCode: number, underwater: boolean) {
        let height = 0;
        if (heightCode === 0) {
            if (underwater) {
                height = 0;
            } else {
                let lowerLevel = level - 1;
                height = 240 * 4;
                while (lowerLevel >= 0) {
                    if (this.builtTerrainLevels[lowerLevel] === undefined) {
                        height += 240 * 4;
                    } else {
                        if (lowerLevel > 0) {
                            height += this.builtTerrainLevels[lowerLevel].tileHeights[gridX][gridZ];
                        } else {
                            height += this.builtTerrainLevels[lowerLevel].tileUnderwaterHeights[gridX][gridZ];
                        }
                        break;
                    }
                    lowerLevel--;
                }
            }
        } else if (underwater) {
            height = heightCode * 32;
        } else {
            if (heightCode === 1) {
                heightCode = 0;
            }
            let bottomLevel = level - 1;
            height = heightCode * 32;
            while (bottomLevel >= 0) {
                if (this.builtTerrainLevels[bottomLevel] === undefined) {
                    height += 240 * 4;
                } else {
                    if (bottomLevel > 0) {
                        height += this.builtTerrainLevels[bottomLevel].tileHeights[gridX][gridZ];
                    } else {
                        height += this.builtTerrainLevels[bottomLevel].tileUnderwaterHeights[gridX][gridZ];
                    }
                    break;
                }
                bottomLevel--;
            }
        }
        return height;
    }

    private buildTile(
        aa: DecodedTerrainTile,
        gridGroup: GridTile,
        Y: TerrainMaterial,
        ad: TerrainMaterial,
        ac: TerrainMaterial,
        af: Record<number, boolean>,
        ae: number[],
        ab: number
    ) {
        gridGroup.overlayShape = aa.overlayShape;
        if (gridGroup.overlayShape === TerrainOverlayShape.PLAIN_SHAPE) {
            this.q(Y, gridGroup, af, ae);
        } else {
            gridGroup.tileUnderlay = null;
            gridGroup.tileOverlay = null;
            if (ad !== null && ac !== null) {
                gridGroup.tileUnderlay = { rgba: 0, textureID: -1, textureScale: -1 };
                this.assignUnderlay(ac, gridGroup.tileUnderlay, af, ae, aa.underlayColour);
                gridGroup.tileOverlay = { rgba: 0, textureID: -1, textureScale: -1 };
                this.assignUnderlay(ad, gridGroup.tileOverlay, af, ae, aa.underlayColour);
                if (this.o !== undefined) {
                    gridGroup.member766 = TerrainConstants.member750;
                }
            } else {
                if (Y !== null) {
                    gridGroup.tileUnderlay = { rgba: 0, textureID: -1, textureScale: -1 };
                    this.q(Y, gridGroup.tileUnderlay, af, ae);
                }
                if (ad !== null) {
                    gridGroup.tileOverlay = { rgba: 0, textureID: -1, textureScale: -1 };
                    this.assignUnderlay(ad, gridGroup.tileOverlay, af, ae, aa.underlayColour);
                }
            }
            gridGroup.rotation = (aa.overlayRotation + ab) & 3;
        }
    }

    private buildTerrain() {
        let gridChunkX: number;
        let gridTilesPerX: GridTile[] | undefined;
        let gridChunkZ: number;

        this.builtTerrainLevels = new Array(MapConstants.LEVELS);
        for (let level = 0; level < MapConstants.LEVELS; level++) {
            const builtTerrainLevel: BuiltTerrainLevel = (this.builtTerrainLevels[level] = {});
            const gridTiles = (builtTerrainLevel.tiles = new Array<GridTile[]>(this.resolution + 2));
            builtTerrainLevel.tileHeights = new Array(MapConstants.TILES_PER_SQUARE + 2);
            builtTerrainLevel.tileLinks = new Array(MapConstants.TILES_PER_SQUARE + 2);
            if (level === 0) {
                builtTerrainLevel.tileUnderwaterHeights = new Array(MapConstants.TILES_PER_SQUARE + 2);
            }
            const usedMaterialMap: Record<number, boolean> = {};
            const usedMaterialList = (builtTerrainLevel.member1653 = new Array<number>(0));
            builtTerrainLevel.textureAtlasesInfo = undefined;
            builtTerrainLevel.member1647 = false;
            let an = false;
            for (let gridX = 0; gridX < MapConstants.TILES_PER_SQUARE + 2; gridX++) {
                if (gridX === MapConstants.TILES_PER_SQUARE + 1) {
                    gridChunkX = this.resolution + 1;
                } else {
                    gridChunkX = Math.floor(gridX / (MapConstants.TILES_PER_SQUARE / this.resolution));
                }
                const aV = this.computeTileCoord(gridChunkX);

                if (gridTiles[gridChunkX] === undefined) {
                    gridTilesPerX = gridTiles[gridChunkX] = new Array(this.resolution + 2);
                }
                builtTerrainLevel.tileHeights[gridX] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                builtTerrainLevel.tileLinks[gridX] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                if (level === 0) {
                    builtTerrainLevel.tileUnderwaterHeights[gridX] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                }
                for (let gridZ = 0; gridZ < MapConstants.TILES_PER_SQUARE + 2; gridZ++) {
                    if (gridZ === MapConstants.TILES_PER_SQUARE + 1) {
                        gridChunkZ = this.resolution + 1;
                    } else {
                        gridChunkZ = Math.floor(gridZ / (MapConstants.TILES_PER_SQUARE / this.resolution));
                    }
                    let decodedTileGridX2 = aV;
                    let decodedTileGridX = gridX;
                    let decodedTileGridZ2 = this.computeTileCoord(gridChunkZ);
                    let decodedTileGridZ = gridZ;
                    let buildLevel = level;
                    let gridGroup: GridTile | undefined;
                    if (gridTilesPerX !== undefined && gridTilesPerX[gridChunkZ] === undefined) {
                        gridGroup = gridTilesPerX[gridChunkZ] = {
                            rgba: 0,
                            textureID: -1,
                            textureScale: -1,
                            height: 0,
                            overlayShape: TerrainOverlayShape.PLAIN_SHAPE,
                            rotation: 0,
                            member766: TerrainConstants.member748
                        };
                    }
                    builtTerrainLevel.tileHeights[gridX][gridZ] = 0;
                    builtTerrainLevel.tileLinks[gridX][gridZ] = 0;
                    if (level === 0) {
                        builtTerrainLevel.tileUnderwaterHeights[gridX][gridZ] = 0;
                    }
                    let buildLevelDecodedTiles = this.decodedTerrainTiles[0];
                    let aa = 0;
                    if (this.clientCompositeData !== undefined) {
                        let mapZoneX = decodedTileGridX2 - 1,
                            ap = decodedTileGridX - 1;
                        if (mapZoneX < 0) {
                            mapZoneX = 0;
                        } else if (mapZoneX >= MapConstants.TILES_PER_SQUARE) {
                            mapZoneX = MapConstants.TILES_PER_SQUARE - 1;
                        }
                        if (ap < 0) {
                            ap = 0;
                        } else if (ap >= MapConstants.TILES_PER_SQUARE) {
                            ap = MapConstants.TILES_PER_SQUARE - 1;
                        }
                        let mapZoneZ = decodedTileGridZ2 - 1,
                            ao = decodedTileGridZ - 1;
                        if (mapZoneZ < 0) {
                            mapZoneZ = 0;
                        } else if (mapZoneZ >= MapConstants.TILES_PER_SQUARE) {
                            mapZoneZ = MapConstants.TILES_PER_SQUARE - 1;
                        }
                        if (ao < 0) {
                            ao = 0;
                        } else if (ao >= MapConstants.TILES_PER_SQUARE) {
                            ao = MapConstants.TILES_PER_SQUARE - 1;
                        }
                        const zoneX = Math.floor(mapZoneX / MapConstants.TILES_PER_ZONE);
                        const zoneY = Math.floor(mapZoneZ / MapConstants.TILES_PER_ZONE);
                        const clientCompositeZone = this.clientCompositeData.clientCompositeZones[buildLevel][zoneX][zoneY];
                        if (clientCompositeZone === undefined) {
                            continue;
                        }
                        buildLevelDecodedTiles = this.decodedTerrainTiles[clientCompositeZone.squareIndex];
                        buildLevel = clientCompositeZone.level;
                        const srcZoneX = mapZoneX % MapConstants.TILES_PER_ZONE,
                            dstZoneX = ap % MapConstants.TILES_PER_ZONE;
                        const srcZoneZ = mapZoneZ % MapConstants.TILES_PER_ZONE,
                            dstZoneZ = ao % MapConstants.TILES_PER_ZONE;
                        let rotation = 0;
                        if (clientCompositeZone.zoneAngle === 1 || clientCompositeZone.zoneAngle === 3) {
                            rotation = 2;
                        }
                        let az = 0,
                            aS = 0;
                        if (decodedTileGridX2 === 0) {
                            az = -1;
                        } else if (decodedTileGridX2 === MapConstants.TILES_PER_SQUARE + 1) {
                            az = 1;
                        }
                        if (decodedTileGridX === 0) {
                            aS = -1;
                        } else if (decodedTileGridX === MapConstants.TILES_PER_SQUARE + 1) {
                            aS = 1;
                        }
                        const rotatedSrcZoneX = RegionRotate.regionRotateX(srcZoneX, srcZoneZ, clientCompositeZone.zoneAngle + rotation);
                        decodedTileGridX2 =
                            ((rotatedSrcZoneX + clientCompositeZone.zoneX * MapConstants.TILES_PER_ZONE) % MapConstants.TILES_PER_SQUARE) +
                            az +
                            1;
                        const rotatedDstZoneX = RegionRotate.regionRotateX(dstZoneX, dstZoneZ, clientCompositeZone.zoneAngle + rotation);
                        decodedTileGridX =
                            ((rotatedDstZoneX + clientCompositeZone.zoneX * MapConstants.TILES_PER_ZONE) % MapConstants.TILES_PER_SQUARE) +
                            aS +
                            1;
                        let aA = 0,
                            aT = 0;
                        if (decodedTileGridZ2 === 0) {
                            aA = -1;
                        } else if (decodedTileGridZ2 === MapConstants.TILES_PER_SQUARE + 1) {
                            aA = 1;
                        }
                        if (decodedTileGridZ === 0) {
                            aT = -1;
                        } else if (decodedTileGridZ === MapConstants.TILES_PER_SQUARE + 1) {
                            aT = 1;
                        }
                        const rotatedSrcZoneZ = RegionRotate.regionRotateZ(srcZoneX, srcZoneZ, clientCompositeZone.zoneAngle + rotation);
                        decodedTileGridZ2 =
                            ((rotatedSrcZoneZ + clientCompositeZone.zoneZ * MapConstants.TILES_PER_ZONE) % MapConstants.TILES_PER_SQUARE) +
                            aA +
                            1;
                        const dstSrcZoneZ = RegionRotate.regionRotateZ(dstZoneX, dstZoneZ, clientCompositeZone.zoneAngle + rotation);
                        decodedTileGridZ =
                            ((dstSrcZoneZ + clientCompositeZone.zoneZ * MapConstants.TILES_PER_ZONE) % MapConstants.TILES_PER_SQUARE) +
                            aT +
                            1;
                        aa = clientCompositeZone.zoneAngle;
                    }
                    const decodedTiles = buildLevelDecodedTiles[buildLevel];
                    if (decodedTiles === undefined) {
                        continue;
                    }
                    const ag = decodedTiles[decodedTileGridX][decodedTileGridZ];
                    builtTerrainLevel.tileHeights[gridX][gridZ] = this.decodeHeightCode(
                        level,
                        gridX,
                        gridZ,
                        ag.heightCode,
                        ag.hasUnderwater
                    );
                    builtTerrainLevel.tileLinks[gridX][gridZ] = ag.linkFlags;
                    if (ag.hasUnderwater) {
                        builtTerrainLevel.tileUnderwaterHeights[gridX][gridZ] = this.decodeHeightCode(
                            level,
                            gridX,
                            gridZ,
                            ag.underwaterHeightCode,
                            false
                        );
                        builtTerrainLevel.tileHeights[gridX][gridZ] =
                            builtTerrainLevel.tileUnderwaterHeights[gridX][gridZ] - builtTerrainLevel.tileHeights[gridX][gridZ];
                    } else if (level === 0) {
                        builtTerrainLevel.tileUnderwaterHeights[gridX][gridZ] = builtTerrainLevel.tileHeights[gridX][gridZ];
                    }
                    const decodedTile = decodedTiles[decodedTileGridX2][decodedTileGridZ2];
                    if (decodedTile === undefined) {
                        continue;
                    }
                    an = true;
                    if (gridGroup === undefined) {
                        continue;
                    }
                    gridGroup.roofRemovable = this.REMOVE_ROOF_NO;
                    if (level > 0) {
                        for (let Y = level - 1; Y >= 0; Y--) {
                            const aN = this.builtTerrainLevels[Y];
                            if (aN !== undefined && (aN.tileLinks[gridX][gridZ] & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                                gridGroup.roofRemovable = this.REMOVE_ROOF_YES;
                            }
                        }
                    }
                    gridGroup.height = this.decodeHeightCode(level, gridX, gridZ, decodedTile.heightCode, decodedTile.hasUnderwater);
                    if (decodedTile.hasUnderwater) {
                        const underwaterHeight = this.decodeHeightCode(level, gridX, gridZ, decodedTile.underwaterHeightCode, false);
                        gridGroup.height = underwaterHeight - gridGroup.height;
                    }
                    let fluType = null,
                        underwaterFluType = null,
                        floType = null;
                    if (
                        decodedTile.underlayId !== undefined &&
                        decodedTile.underlayId !== -1 &&
                        decodedTile.underlayId === decodedTile.underlayId
                    ) {
                        fluType = this.getFluType(decodedTile.underlayId);
                    }
                    if (
                        decodedTile.underwaterUnderlayId !== undefined &&
                        decodedTile.underwaterUnderlayId !== -1 &&
                        decodedTile.underwaterUnderlayId === decodedTile.underwaterUnderlayId
                    ) {
                        underwaterFluType = this.getFluType(decodedTile.underwaterUnderlayId);
                    }
                    if (
                        decodedTile.overlayId !== undefined &&
                        decodedTile.overlayId !== -1 &&
                        decodedTile.overlayId === decodedTile.overlayId
                    ) {
                        floType = this.getFloType(decodedTile.overlayId);
                    }
                    if (fluType === null && floType === null) {
                        continue;
                    }
                    gridGroup.member766 = decodedTile.member766;
                    if (floType === null) {
                        this.assignUnderlay(fluType, gridGroup, usedMaterialMap, usedMaterialList, decodedTile.underlayColour);
                    } else {
                        this.buildTile(decodedTile, gridGroup, floType, fluType, underwaterFluType, usedMaterialMap, usedMaterialList, aa);
                    }
                    this.e(gridGroup, gridX - 1, gridZ - 1);
                }
            }
            if (!an) {
                this.builtTerrainLevels[level] = undefined;
            }
        }
        if (this.clientCompositeData !== undefined) {
            for (let ah = 0; ah < this.clientCompositeData.clientCompositeZones.length; ah++) {
                if (this.builtTerrainLevels[ah] === undefined) {
                    continue;
                }
                for (let aM = 0; aM < MapConstants.TILES_PER_ZONE; aM++) {
                    for (let aH = 0; aH < MapConstants.TILES_PER_ZONE; aH++) {
                        if (this.clientCompositeData.clientCompositeZones[ah][aM][aH] === undefined) {
                            this.n(ah, aM, aH);
                        }
                    }
                }
                this.V(ah);
            }
        }
    }

    private getFluType(underlayId: number) {
        for (let i = 0; i < this.usedUnderlayList.length; i++) {
            if (this.usedUnderlayList[i].myID === underlayId) {
                return this.usedUnderlayList[i];
            }
        }
        return null;
    }

    private getFloType(Z: number) {
        for (let Y = 0; Y < this.usedOverlayList.length; Y++) {
            if (this.usedOverlayList[Y].myID === Z) {
                return this.usedOverlayList[Y];
            }
        }
        return null;
    }

    private assignUnderlay(
        fluType: TerrainMaterial,
        tile: TerrainSource,
        usedMaterialMap: Record<number, boolean>,
        usedMaterialList: number[],
        colour: number
    ) {
        let material: Material | undefined;
        if (fluType.textureID !== -1) {
            material = MaterialManager.getMaterial(fluType.textureID);
            if (material === null) {
                material = undefined;
            }
            if (this.o !== undefined && material !== undefined && material.member1337()) {
                material = undefined;
            }
        }
        let textureID = -1;
        if (material !== undefined) {
            if (material.member1361()) {
                textureID = fluType.textureID;
                if (usedMaterialMap[textureID] === undefined) {
                    usedMaterialMap[textureID] = true;
                    usedMaterialList[usedMaterialList.length] = textureID;
                }
            }
        }
        let ag = colour;
        ag = (((ag & 127) * this.N) / 127) | (ag & ~127);
        let aa = (ColourUtils.member1441(ag) << 8) | 255;
        if (this.o === undefined) {
            if (textureID != -1 && material.isLegacyMaterial()) {
                aa = (ColourUtils.applyOffsetToColour(aa >> 8, 127, material.getSaturation(), material.getLightness()) << 8) | (aa & 255);
            }
        }
        tile.rgba = aa;
        tile.textureID = textureID;
        tile.textureScale = fluType.textureScale;
        tile.priority = 0;
        tile.blended = true;
        return textureID !== -1;
    }

    private q(aa: TerrainMaterial, ae: TerrainSource, ad: Record<number, boolean>, ac: number[]) {
        let material: Material | undefined;
        if (aa.textureID !== -1) {
            material = MaterialManager.getMaterial(aa.textureID);
            if (material === null) {
                material = undefined;
            }
            if (this.o !== undefined && material !== undefined && material.member1337()) {
                material = undefined;
            }
        }
        let Z = -1;
        if (material !== undefined) {
            if (material.member1361()) {
                Z = aa.textureID;
                if (ad[Z] === undefined) {
                    ad[Z] = true;
                    ac[ac.length] = Z;
                }
            }
        }
        let rgba = aa.rgba;
        if (this.o === undefined) {
            if (Z != -1 && material.isLegacyMaterial()) {
                rgba =
                    (ColourUtils.applyOffsetToColour(rgba >> 8, 127, material.getSaturation(), material.getLightness()) << 8) |
                    (rgba & 255);
            }
        } else if (aa.member1671 !== 0) {
            rgba = aa.member1671;
        }
        ae.rgba = rgba;
        ae.textureID = Z;
        ae.textureScale = aa.textureScale;
        ae.priority = aa.priority;
        ae.blended = aa.smoothEdges;
        return Z !== -1;
    }

    private e(tile: GridTile, gridX: number, gridZ: number) {
        const fineX = gridX * MapConstants.FINE_PER_TILE,
            fineZ = gridZ * MapConstants.FINE_PER_TILE;
        for (let patchIndex = 0; patchIndex < this.patches.length; patchIndex++) {
            const patch = this.patches[patchIndex];
            const distX = fineX - patch.origin[0];
            const distZ = fineZ - patch.origin[2];
            this.UP[0] = 0;
            this.UP[1] = 1;
            this.UP[2] = 0;
            quat4.multiplyVec3(patch.rotation, this.UP);
            this.distance[0] = distX;
            this.distance[1] = tile.height - patch.origin[1];
            this.distance[2] = distZ;
            if (vec3.dot(this.UP, this.distance) > 0) {
                continue;
            }
            this.southWest[0] = -patch.width / 2;
            this.southWest[1] = 0;
            this.southWest[2] = -patch.length / 2;
            this.northWest[0] = -patch.width / 2;
            this.northWest[1] = 0;
            this.northWest[2] = patch.length / 2;
            this.northEast[0] = patch.width / 2;
            this.northEast[1] = 0;
            this.northEast[2] = patch.length / 2;
            this.southEast[0] = patch.width / 2;
            this.southEast[1] = 0;
            this.southEast[2] = -patch.length / 2;
            quat4.multiplyVec3(patch.rotation, this.southWest);
            quat4.multiplyVec3(patch.rotation, this.northWest);
            quat4.multiplyVec3(patch.rotation, this.northEast);
            quat4.multiplyVec3(patch.rotation, this.southEast);
            this.southWest[1] = this.northWest[1] = this.northEast[1] = this.southEast[1] = 0;
            this.southWest[0] -= distX;
            this.southWest[2] -= distZ;
            this.northWest[0] -= distX;
            this.northWest[2] -= distZ;
            this.northEast[0] -= distX;
            this.northEast[2] -= distZ;
            this.southEast[0] -= distX;
            this.southEast[2] -= distZ;
            const ah = vec3.length(this.southWest);
            const am = vec3.length(this.northWest);
            const ab = vec3.length(this.northEast);
            const ao = vec3.length(this.southEast);
            let ag = Math.acos(vec3.dot(this.southWest, this.northWest) / (ah * am));
            ag += Math.acos(vec3.dot(this.northWest, this.northEast) / (am * ab));
            ag += Math.acos(vec3.dot(this.northEast, this.southEast) / (ab * ao));
            ag += Math.acos(vec3.dot(this.southEast, this.southWest) / (ao * ah));
            if (ag < 0.99 * Math.PI * 2) {
                continue;
            }
            this.distance[1] = 0;
            quat4.multiplyVec3(quat4.conjugate(patch.rotation, this.I), this.distance);
            const af = -this.distance[1] + patch.origin[1];
            const Z = af - tile.height;
            if (Z < patch.material.colourEndDistance) {
                continue;
            }
            if (Z > patch.depth) {
                continue;
            }
            let ai = (Z - patch.material.colourEndDistance) / (patch.material.colourStartDistance - patch.material.colourEndDistance);
            if (ai > 1) {
                ai = 1;
            }
            const ak = (patch.material.waterColour << 8) | 255;
            this.assignUnderwaterParameters(tile, ak, ai);
            return;
        }
        this.assignUnderwaterParameters(tile, 0, 0);
    }

    private assignUnderwaterParameters(aa: TerrainSource, colour: number, depth: number) {
        if (aa !== undefined) {
            aa.underwaterColour = colour;
            aa.underwaterHeight = depth;
        }
    }

    private n(Z: number, ad: number, ac: number) {
        const Y = ad * MapConstants.TILES_PER_ZONE + 1;
        const ag = ac * MapConstants.TILES_PER_ZONE + 1;
        const aa = this.builtTerrainLevels[Z].tileHeights;
        let ae: Float32Array<ArrayBuffer>[] | undefined;
        if (Z === 0) {
            ae = this.builtTerrainLevels[0].tileUnderwaterHeights;
        }
        if (ad > 0) {
            for (let ab = ag + 1; ab < ag + MapConstants.TILES_PER_ZONE; ab++) {
                aa[Y][ab] = aa[Y - 1][ab];
                if (ae !== undefined) {
                    ae[Y][ab] = ae[Y - 1][ab];
                }
            }
        }
        if (ac > 0) {
            for (let af = Y + 1; af < Y + MapConstants.TILES_PER_ZONE; af++) {
                aa[af][ag] = aa[af][ag - 1];
                if (ae !== undefined) {
                    ae[af][ag] = ae[af][ag - 1];
                }
            }
        }
        if (ad >= 0 && ac >= 0) {
            if (Z === 0) {
                if (ad > 0 && aa[Y - 1][ag] !== 0) {
                    aa[Y][ag] = aa[Y - 1][ag];
                    ae[Y][ag] = ae[Y - 1][ag];
                } else if (ac > 0 && aa[Y][ag - 1] !== 0) {
                    aa[Y][ag] = aa[Y][ag - 1];
                    ae[Y][ag] = ae[Y][ag - 1];
                } else if (ad > 0 && ac > 0 && aa[Y - 1][ag - 1] !== 0) {
                    aa[Y][ag] = aa[Y - 1][ag - 1];
                    ae[Y][ag] = ae[Y - 1][ag - 1];
                }
            } else if (
                ad > 0 &&
                (this.builtTerrainLevels[Z - 1] === undefined || aa[Y - 1][ag] !== this.builtTerrainLevels[Z - 1].tileHeights[Y - 1][ag])
            ) {
                aa[Y][ag] = aa[Y - 1][ag];
            } else if (
                ac > 0 &&
                (this.builtTerrainLevels[Z - 1] === undefined || aa[Y][ag - 1] !== this.builtTerrainLevels[Z - 1].tileHeights[Y][ag - 1])
            ) {
                aa[Y][ag] = aa[Y][ag - 1];
            } else if (
                ad > 0 &&
                ac > 0 &&
                (this.builtTerrainLevels[Z - 1] === undefined ||
                    aa[Y - 1][ag - 1] !== this.builtTerrainLevels[Z - 1].tileHeights[Y - 1][ag - 1])
            ) {
                aa[Y][ag] = aa[Y - 1][ag - 1];
            }
        }
    }

    private V(Y: number) {
        const Z = this.builtTerrainLevels[Y].tileHeights;

        let ad: Float32Array<ArrayBuffer>[] | undefined;
        if (Y === 0) {
            ad = this.builtTerrainLevels[0].tileUnderwaterHeights;
        }

        for (let af = 1; af < MapConstants.TILES_PER_SQUARE + 1; af++) {
            Z[af][MapConstants.TILES_PER_SQUARE + 1] = Z[af][MapConstants.TILES_PER_SQUARE];
            if (ad !== undefined) {
                ad[af][MapConstants.TILES_PER_SQUARE + 1] = ad[af][MapConstants.TILES_PER_SQUARE];
            }
        }
        for (let ab = 1; ab < MapConstants.TILES_PER_SQUARE + 1; ab++) {
            Z[MapConstants.TILES_PER_SQUARE + 1][ab] = Z[MapConstants.TILES_PER_SQUARE][ab];
            if (ad !== undefined) {
                ad[MapConstants.TILES_PER_SQUARE + 1][ab] = ad[MapConstants.TILES_PER_SQUARE][ab];
            }
        }
        if (Y === 0) {
            if (Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1] !== 0) {
                Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1];
                ad[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    ad[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1];
            } else if (Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE] !== 0) {
                Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE];
                ad[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    ad[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE];
            } else if (Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE] !== 0) {
                Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE];
                ad[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    ad[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE];
            }
        } else {
            let aa: Float32Array<ArrayBuffer>[] | undefined;
            let ac = Y - 1;
            while (ac >= 0) {
                if (this.builtTerrainLevels[ac] !== undefined) {
                    aa = this.builtTerrainLevels[ac].tileHeights;
                    break;
                }
                ac--;
            }
            if (aa === undefined) {
                throw new Error('1973 ');
            }
            if (
                Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1] !==
                aa[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1]
            ) {
                Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE + 1];
            } else if (
                Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE] !==
                aa[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE]
            ) {
                Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE];
            } else if (
                Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE] !==
                aa[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE]
            ) {
                Z[MapConstants.TILES_PER_SQUARE + 1][MapConstants.TILES_PER_SQUARE + 1] =
                    Z[MapConstants.TILES_PER_SQUARE][MapConstants.TILES_PER_SQUARE];
            }
        }
    }
}
