// 858 f.diq (module 159)
import { vec3 } from '../../../../../glMatrix/vec3';
import { quat4 } from '../../../../../glMatrix/quat4';
import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { LODLevel } from '../../../lod/LODLevel';
import { Js5ConfigGroup } from '../../../config/Js5ConfigGroup';
import { TerrainPatch } from '../../../../../graphics/runetek7/terrain/TerrainPatch';
import { TerrainOverlayShape } from '../../../../../graphics/runetek7/terrain/TerrainOverlayShape';
import { TerrainConstants } from '../../../../../graphics/runetek7/terrain/TerrainConstants';
import { RegionRotate } from '../../../scene/regions/RegionRotate';
import { LinkMapConstants } from '../../../scene/LinkMapConstants';
import { MaterialManager } from '../../../../../graphics/runetek7/materials/MaterialManager';
import { ColourUtils } from '../../../../../math/colour/ColourUtils';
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
    tiles?: unknown[][];
    tileHeights?: Float32Array[];
    tileLinks?: Float32Array[];
    tileUnderwaterHeights?: Float32Array[];
    member1653?: unknown[];
    textureAtlasesInfo?: unknown;
    member1647?: boolean;
}

export function BuildTerrainWorker(m) {
    const U = {} as { name: string; receiveConfigList: typeof receiveConfigList; member1648: typeof C; service: typeof service };
    const REMOVE_ROOF_NO = 0;
    const REMOVE_ROOF_YES = 1;
    const N = 74;
    const B = false;
    let y, x;
    let l;
    let clientCompositeData;
    let lod;
    let resolution;
    let patches;
    let chunkSize;
    let o;
    let decodedTerrainTiles = null;
    let builtTerrainLevels = null;
    const S = false;
    let underlaysReceived = false;
    let fluLoaded = false;
    let usedUnderlayList = new Array(0);
    let overlaysReceived = false;
    let floLoaded = false;
    let usedOverlayList = new Array(0);
    const UP = vec3.create();
    const distance = vec3.create();
    const I = quat4.create();
    const southWest = vec3.create();
    const northWest = vec3.create();
    const northEast = vec3.create();
    const southEast = vec3.create();
    if (m.request.member1640 !== undefined && m.request.requestedLod !== undefined && m.request.member1566 !== undefined) {
        y = m.request.squareZ;
        x = m.request.squareX;
        l = new Array(m.request.member1640.length);
        for (let h = 0; h < l.length; h++) {
            l[h] = new Packet(undefined, m.request.member1640[h]);
        }
        clientCompositeData = m.request.member1644;
        lod = m.request.requestedLod;
        patches = m.request.member1566;
        o = m.request.buildWorld;
        U.name = '';
    } else {
        throw new Error('1971 ');
    }
    const receiveConfigList = function (Z, type, configsList) {
        if (type === 0) {
            if (configsList !== null) {
                usedUnderlayList = configsList;
                underlaysReceived = true;
            }
            fluLoaded = false;
        } else if (type === 1) {
            if (configsList !== null) {
                usedOverlayList = configsList;
                overlaysReceived = true;
            }
            floLoaded = false;
        } else {
            throw new Error('1972 ' + Z.member1645() + '1972 ' + type);
        }
    };
    U.receiveConfigList = receiveConfigList;
    const C = function (Y, Z) {
        builtTerrainLevels[Z].textureAtlasesInfo = Y;
        builtTerrainLevels[Z].member1647 = false;
    };
    U.member1648 = C;
    const computeTileCoord = function (groupIndex) {
        let tileIndex;
        if (groupIndex === 0) {
            tileIndex = 0;
        } else if (groupIndex === 1) {
            tileIndex = 1;
        } else if (groupIndex === resolution) {
            tileIndex = MapConstants.TILES_PER_SQUARE;
        } else if (groupIndex === resolution + 1) {
            tileIndex = MapConstants.TILES_PER_SQUARE + 1;
        } else {
            tileIndex = Math.ceil((groupIndex - 1) * chunkSize + 1);
        }
        return tileIndex;
    };
    const service = function (resourceProvider, an) {
        if (decodedTerrainTiles === null) {
            resolution = LODLevel.TERRAIN_RESOLUTION[lod];
            chunkSize = (MapConstants.TILES_PER_SQUARE + 2) / (resolution + 2);
            decodeTerrain();
            let usedUnderlayCount = 0;
            const usedUnderlayMap = {} as Record<string, any>;
            let usedOverlayCount = 0;
            const usedOverlayMap = {} as Record<string, any>;
            for (let squareIndex = 0; squareIndex < decodedTerrainTiles.length; squareIndex++) {
                for (let level = 0; level < MapConstants.LEVELS; level++) {
                    if (decodedTerrainTiles[squareIndex][level] === undefined) {
                        continue;
                    }
                    const decodedTerrainLevel = decodedTerrainTiles[squareIndex][level];
                    for (let chunkX = 0; chunkX < resolution + 2; chunkX++) {
                        const gridX = computeTileCoord(chunkX);
                        for (let chunkZ = 0; chunkZ < resolution + 2; chunkZ++) {
                            const gridZ = computeTileCoord(chunkZ);
                            const decodedTerrainTile: DecodedTerrainTile = decodedTerrainLevel[gridX][gridZ];
                            if (decodedTerrainTile !== undefined) {
                                if (decodedTerrainTile.underlayId !== undefined && decodedTerrainTile.underlayId !== -1) {
                                    if (usedUnderlayMap[decodedTerrainTile.underlayId] === undefined) {
                                        usedUnderlayMap[decodedTerrainTile.underlayId] = true;
                                        usedUnderlayList[usedUnderlayCount++] = decodedTerrainTile.underlayId;
                                    }
                                }
                                if (
                                    decodedTerrainTile.underwaterUnderlayId !== undefined &&
                                    decodedTerrainTile.underwaterUnderlayId !== -1
                                ) {
                                    if (usedUnderlayMap[decodedTerrainTile.underwaterUnderlayId] === undefined) {
                                        usedUnderlayMap[decodedTerrainTile.underwaterUnderlayId] = true;
                                        usedUnderlayList[usedUnderlayCount++] = decodedTerrainTile.underwaterUnderlayId;
                                    }
                                }
                                if (decodedTerrainTile.overlayId !== undefined && decodedTerrainTile.overlayId !== -1) {
                                    if (usedOverlayMap[decodedTerrainTile.overlayId] === undefined) {
                                        usedOverlayMap[decodedTerrainTile.overlayId] = true;
                                        usedOverlayList[usedOverlayCount++] = decodedTerrainTile.overlayId;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        if (builtTerrainLevels === null) {
            let configsReady = true;
            if (!underlaysReceived) {
                if (!fluLoaded) {
                    resourceProvider.requestConfigList(Js5ConfigGroup.FLUTYPE.groupId, usedUnderlayList, an, 0);
                    fluLoaded = true;
                }
                configsReady = false;
            }
            if (!overlaysReceived) {
                if (!floLoaded) {
                    resourceProvider.requestConfigList(Js5ConfigGroup.FLOTYPE.groupId, usedOverlayList, an, 1);
                    floLoaded = true;
                }
                configsReady = false;
            }
            if (!configsReady) {
                return null;
            }
            buildTerrain();
        }
        if (lod <= LODLevel.HIGH) {
            let ad = true;
            for (let i = 0; i < MapConstants.LEVELS; i++) {
                if (builtTerrainLevels[i] === undefined) {
                    continue;
                }
                if (builtTerrainLevels[i].textureAtlasesInfo === undefined && builtTerrainLevels[i].member1653.length > 0) {
                    if (!builtTerrainLevels[i].member1647) {
                        resourceProvider.member1654(builtTerrainLevels[i].member1653, an, i);
                        builtTerrainLevels[i].member1647 = true;
                    }
                    ad = false;
                }
            }
            if (!ad) {
                return null;
            }
        }
        const builtLevelResponse = new Array(MapConstants.LEVELS);
        const ag = [];
        for (let buildLevel = 0; buildLevel < MapConstants.LEVELS; buildLevel++) {
            if (builtTerrainLevels[buildLevel] === undefined) {
                continue;
            }
            builtLevelResponse[buildLevel] = {};
            if (o !== undefined) {
                o.level = buildLevel;
                if (buildLevel === 0) {
                    o.member1566 = patches;
                } else {
                    o.member1566 = undefined;
                }
            }
            const terrainPatch = new TerrainPatch({
                tileResolution: resolution,
                tileUnit: Math.floor(MapConstants.FINE_PER_TILE * (MapConstants.TILES_PER_SQUARE / resolution)),
                tiles: builtTerrainLevels[buildLevel].tiles,
                textureAtlasesInfo: builtTerrainLevels[buildLevel].textureAtlasesInfo,
                buildWorld: o
            });
            builtLevelResponse[buildLevel].tileHeights = builtTerrainLevels[buildLevel].tileHeights;
            if (buildLevel === 0) {
                builtLevelResponse[buildLevel].tileUnderwaterHeights = builtTerrainLevels[buildLevel].tileUnderwaterHeights;
            }
            builtLevelResponse[buildLevel].tileLinks = builtTerrainLevels[buildLevel].tileLinks;
            builtLevelResponse[buildLevel].member1607 = terrainPatch.serialize();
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
            member1658: builtLevelResponse,
            member1659: ag
        };
    };
    U.service = service;
    var decodeTerrain = function () {
        decodedTerrainTiles = new Array(l.length);
        for (let index = 0; index < decodedTerrainTiles.length; index++) {
            decodedTerrainTiles[index] = new Array(MapConstants.LEVELS);
            const packet = l[index];
            while (packet.getPos() < packet.getSize()) {
                const level = packet.g1();
                const decodedTerrainLevel = (decodedTerrainTiles[index][level] = new Array(MapConstants.TILES_PER_SQUARE + 2));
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
                            if (decodedTerrainTile.hasUnderwater) packet.gSmart1or2();
                            if (decodedTerrainTile.overlayId !== -1) {
                                const packedOverlayProperties = packet.g1();
                                decodedTerrainTile.overlayShape = TerrainOverlayShape.getByID(packedOverlayProperties >> 2);
                                decodedTerrainTile.overlayRotation = packedOverlayProperties & 3;
                                if (decodedTerrainTile.hasUnderwater) {
                                    decodedTerrainTile.underwaterUnderlayId = packet.gSmart1or2() - 1;
                                }
                            }
                            if (o !== undefined && decodedTerrainTile.hasUnderwater) {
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
    };
    const decodeHeightCode = function (level, gridX, gridZ, heightCode, underwater) {
        let height = 0;
        if (heightCode === 0) {
            if (underwater) {
                height = 0;
            } else {
                let lowerLevel = level - 1;
                height = 240 * 4;
                while (lowerLevel >= 0) {
                    if (builtTerrainLevels[lowerLevel] === undefined) {
                        height += 240 * 4;
                    } else {
                        if (lowerLevel > 0) {
                            height += builtTerrainLevels[lowerLevel].tileHeights[gridX][gridZ];
                        } else {
                            height += builtTerrainLevels[lowerLevel].tileUnderwaterHeights[gridX][gridZ];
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
                if (builtTerrainLevels[bottomLevel] === undefined) {
                    height += 240 * 4;
                } else {
                    if (bottomLevel > 0) {
                        height += builtTerrainLevels[bottomLevel].tileHeights[gridX][gridZ];
                    } else {
                        height += builtTerrainLevels[bottomLevel].tileUnderwaterHeights[gridX][gridZ];
                    }
                    break;
                }
                bottomLevel--;
            }
        }
        return height;
    };
    const buildTile = function (aa, gridGroup, Y, ad, ac, af, ae, ab) {
        gridGroup.overlayShape = aa.overlayShape;
        if (gridGroup.overlayShape === TerrainOverlayShape.PLAIN_SHAPE) {
            q(Y, gridGroup, af, ae);
        } else {
            gridGroup.tileUnderlay = null;
            gridGroup.tileOverlay = null;
            if (ad !== null && ac !== null) {
                gridGroup.tileUnderlay = {};
                assignUnderlay(ac, gridGroup.tileUnderlay, af, ae, aa.underlayColour);
                gridGroup.tileOverlay = {};
                assignUnderlay(ad, gridGroup.tileOverlay, af, ae, aa.underlayColour);
                if (o !== undefined) {
                    gridGroup.member766 = TerrainConstants.member750;
                }
            } else {
                if (Y !== null) {
                    gridGroup.tileUnderlay = {};
                    q(Y, gridGroup.tileUnderlay, af, ae);
                }
                if (ad !== null) {
                    gridGroup.tileOverlay = {};
                    assignUnderlay(ad, gridGroup.tileOverlay, af, ae, aa.underlayColour);
                }
            }
            gridGroup.rotation = (aa.overlayRotation + ab) & 3;
        }
    };
    var buildTerrain = function () {
        builtTerrainLevels = new Array(MapConstants.LEVELS);
        for (let level = 0; level < MapConstants.LEVELS; level++) {
            const builtTerrainLevel: BuiltTerrainLevel = (builtTerrainLevels[level] = {});
            const gridTiles = (builtTerrainLevel.tiles = new Array(resolution + 2));
            builtTerrainLevel.tileHeights = new Array(MapConstants.TILES_PER_SQUARE + 2);
            builtTerrainLevel.tileLinks = new Array(MapConstants.TILES_PER_SQUARE + 2);
            if (level === 0) {
                builtTerrainLevel.tileUnderwaterHeights = new Array(MapConstants.TILES_PER_SQUARE + 2);
            }
            const usedMaterialMap = {} as Record<string, any>;
            const usedMaterialList = (builtTerrainLevel.member1653 = new Array(0));
            builtTerrainLevel.textureAtlasesInfo = undefined;
            builtTerrainLevel.member1647 = false;
            let an = false;
            for (let gridX = 0; gridX < MapConstants.TILES_PER_SQUARE + 2; gridX++) {
                var gridChunkX;
                if (gridX === MapConstants.TILES_PER_SQUARE + 1) {
                    gridChunkX = resolution + 1;
                } else {
                    gridChunkX = Math.floor(gridX / (MapConstants.TILES_PER_SQUARE / resolution));
                }
                const aV = computeTileCoord(gridChunkX);
                var gridTilesPerX;
                if (gridTiles[gridChunkX] === undefined) {
                    gridTilesPerX = gridTiles[gridChunkX] = new Array(resolution + 2);
                }
                builtTerrainLevel.tileHeights[gridX] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                builtTerrainLevel.tileLinks[gridX] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                if (level === 0) {
                    builtTerrainLevel.tileUnderwaterHeights[gridX] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                }
                for (let gridZ = 0; gridZ < MapConstants.TILES_PER_SQUARE + 2; gridZ++) {
                    var gridChunkZ;
                    if (gridZ === MapConstants.TILES_PER_SQUARE + 1) {
                        gridChunkZ = resolution + 1;
                    } else {
                        gridChunkZ = Math.floor(gridZ / (MapConstants.TILES_PER_SQUARE / resolution));
                    }
                    let decodedTileGridX2 = aV;
                    let decodedTileGridX = gridX;
                    let decodedTileGridZ2 = computeTileCoord(gridChunkZ);
                    let decodedTileGridZ = gridZ;
                    let buildLevel = level;
                    let gridGroup = undefined;
                    if (gridTilesPerX !== undefined && gridTilesPerX[gridChunkZ] === undefined) {
                        gridGroup = gridTilesPerX[gridChunkZ] = {};
                        gridGroup.rgba = 0;
                        gridGroup.textureID = -1;
                        gridGroup.textureScale = -1;
                        gridGroup.height = 0;
                        gridGroup.overlayShape = TerrainOverlayShape.PLAIN_SHAPE;
                        gridGroup.rotation = 0;
                        gridGroup.member766 = TerrainConstants.member748;
                    }
                    builtTerrainLevel.tileHeights[gridX][gridZ] = 0;
                    builtTerrainLevel.tileLinks[gridX][gridZ] = 0;
                    if (level === 0) {
                        builtTerrainLevel.tileUnderwaterHeights[gridX][gridZ] = 0;
                    }
                    let buildLevelDecodedTiles = decodedTerrainTiles[0];
                    let aa = 0;
                    if (clientCompositeData !== undefined) {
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
                        const clientCompositeZone = clientCompositeData.clientCompositeZones[buildLevel][zoneX][zoneY];
                        if (clientCompositeZone === undefined) {
                            continue;
                        }
                        buildLevelDecodedTiles = decodedTerrainTiles[clientCompositeZone.squareIndex];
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
                    builtTerrainLevel.tileHeights[gridX][gridZ] = decodeHeightCode(level, gridX, gridZ, ag.heightCode, ag.hasUnderwater);
                    builtTerrainLevel.tileLinks[gridX][gridZ] = ag.linkFlags;
                    if (ag.hasUnderwater) {
                        builtTerrainLevel.tileUnderwaterHeights[gridX][gridZ] = decodeHeightCode(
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
                    gridGroup.roofRemovable = REMOVE_ROOF_NO;
                    if (level > 0) {
                        for (let Y = level - 1; Y >= 0; Y--) {
                            const aN = builtTerrainLevels[Y];
                            if (aN !== undefined && (aN.tileLinks[gridX][gridZ] & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                                gridGroup.roofRemovable = REMOVE_ROOF_YES;
                            }
                        }
                    }
                    gridGroup.height = decodeHeightCode(level, gridX, gridZ, decodedTile.heightCode, decodedTile.hasUnderwater);
                    if (decodedTile.hasUnderwater) {
                        const underwaterHeight = decodeHeightCode(level, gridX, gridZ, decodedTile.underwaterHeightCode, false);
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
                        fluType = getFluType(decodedTile.underlayId);
                    }
                    if (
                        decodedTile.underwaterUnderlayId !== undefined &&
                        decodedTile.underwaterUnderlayId !== -1 &&
                        decodedTile.underwaterUnderlayId === decodedTile.underwaterUnderlayId
                    ) {
                        underwaterFluType = getFluType(decodedTile.underwaterUnderlayId);
                    }
                    if (
                        decodedTile.overlayId !== undefined &&
                        decodedTile.overlayId !== -1 &&
                        decodedTile.overlayId === decodedTile.overlayId
                    ) {
                        floType = getFloType(decodedTile.overlayId);
                    }
                    if (fluType === null && floType === null) {
                        continue;
                    }
                    gridGroup.member766 = decodedTile.member766;
                    if (floType === null) {
                        assignUnderlay(fluType, gridGroup, usedMaterialMap, usedMaterialList, decodedTile.underlayColour);
                    } else {
                        buildTile(decodedTile, gridGroup, floType, fluType, underwaterFluType, usedMaterialMap, usedMaterialList, aa);
                    }
                    e(gridGroup, gridX - 1, gridZ - 1);
                }
            }
            if (!an) {
                builtTerrainLevels[level] = undefined;
            }
        }
        if (clientCompositeData !== undefined) {
            for (let ah = 0; ah < clientCompositeData.clientCompositeZones.length; ah++) {
                if (builtTerrainLevels[ah] === undefined) {
                    continue;
                }
                for (let aM = 0; aM < MapConstants.TILES_PER_ZONE; aM++) {
                    for (let aH = 0; aH < MapConstants.TILES_PER_ZONE; aH++) {
                        if (clientCompositeData.clientCompositeZones[ah][aM][aH] === undefined) {
                            n(ah, aM, aH);
                        }
                    }
                }
                V(ah);
            }
        }
    };
    var getFluType = function (underlayId) {
        for (let i = 0; i < usedUnderlayList.length; i++) {
            if (usedUnderlayList[i].myID === underlayId) {
                return usedUnderlayList[i];
            }
        }
        return null;
    };
    var getFloType = function (Z) {
        for (let Y = 0; Y < usedOverlayList.length; Y++) {
            if (usedOverlayList[Y].myID === Z) {
                return usedOverlayList[Y];
            }
        }
        return null;
    };
    var assignUnderlay = function (fluType, tile, usedMaterialMap, usedMaterialList, colour) {
        let material;
        if (fluType.textureID !== -1) {
            material = MaterialManager.getMaterial(fluType.textureID);
            if (material === null) {
                material = undefined;
            }
            if (o !== undefined && material !== undefined && material.member1337()) {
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
        ag = (((ag & 127) * N) / 127) | (ag & ~127);
        let aa = (ColourUtils.member1441(ag) << 8) | 255;
        if (o === undefined) {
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
    };
    var q = function (aa, ae, ad, ac) {
        let material;
        if (aa.textureID !== -1) {
            material = MaterialManager.getMaterial(aa.textureID);
            if (material === null) {
                material = undefined;
            }
            if (o !== undefined && material !== undefined && material.member1337()) {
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
        if (o === undefined) {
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
    };
    var e = function (tile, gridX, gridZ) {
        const fineX = gridX * MapConstants.FINE_PER_TILE,
            fineZ = gridZ * MapConstants.FINE_PER_TILE;
        for (let patchIndex = 0; patchIndex < patches.length; patchIndex++) {
            const patch = patches[patchIndex];
            const distX = fineX - patch.origin[0];
            const distZ = fineZ - patch.origin[2];
            UP[0] = 0;
            UP[1] = 1;
            UP[2] = 0;
            quat4.multiplyVec3(patch.rotation, UP);
            distance[0] = distX;
            distance[1] = tile.height - patch.origin[1];
            distance[2] = distZ;
            if (vec3.dot(UP, distance) > 0) {
                continue;
            }
            southWest[0] = -patch.width / 2;
            southWest[1] = 0;
            southWest[2] = -patch.length / 2;
            northWest[0] = -patch.width / 2;
            northWest[1] = 0;
            northWest[2] = patch.length / 2;
            northEast[0] = patch.width / 2;
            northEast[1] = 0;
            northEast[2] = patch.length / 2;
            southEast[0] = patch.width / 2;
            southEast[1] = 0;
            southEast[2] = -patch.length / 2;
            quat4.multiplyVec3(patch.rotation, southWest);
            quat4.multiplyVec3(patch.rotation, northWest);
            quat4.multiplyVec3(patch.rotation, northEast);
            quat4.multiplyVec3(patch.rotation, southEast);
            southWest[1] = northWest[1] = northEast[1] = southEast[1] = 0;
            southWest[0] -= distX;
            southWest[2] -= distZ;
            northWest[0] -= distX;
            northWest[2] -= distZ;
            northEast[0] -= distX;
            northEast[2] -= distZ;
            southEast[0] -= distX;
            southEast[2] -= distZ;
            const ah = vec3.length(southWest);
            const am = vec3.length(northWest);
            const ab = vec3.length(northEast);
            const ao = vec3.length(southEast);
            let ag = Math.acos(vec3.dot(southWest, northWest) / (ah * am));
            ag += Math.acos(vec3.dot(northWest, northEast) / (am * ab));
            ag += Math.acos(vec3.dot(northEast, southEast) / (ab * ao));
            ag += Math.acos(vec3.dot(southEast, southWest) / (ao * ah));
            if (ag < 0.99 * Math.PI * 2) {
                continue;
            }
            distance[1] = 0;
            quat4.multiplyVec3(quat4.conjugate(patch.rotation, I), distance);
            const af = -distance[1] + patch.origin[1];
            const Z = af - tile.height;
            if (Z < patch.member1673) {
                continue;
            }
            if (Z > patch.depth) {
                continue;
            }
            let ai = (Z - patch.member1673) / (patch.member1674 - patch.member1673);
            if (ai > 1) {
                ai = 1;
            }
            const ak = (patch.waterColour << 8) | 255;
            assignUnderwaterParameters(tile, ak, ai);
            return;
        }
        assignUnderwaterParameters(tile, 0, 0);
    };
    var assignUnderwaterParameters = function (aa, colour, depth) {
        if (aa !== undefined) {
            aa.underwaterColour = colour;
            aa.underwaterHeight = depth;
        }
    };
    var n = function (Z, ad, ac) {
        const Y = ad * MapConstants.TILES_PER_ZONE + 1;
        const ag = ac * MapConstants.TILES_PER_ZONE + 1;
        const aa = builtTerrainLevels[Z].tileHeights;
        let ae;
        if (Z === 0) {
            ae = builtTerrainLevels[0].tileUnderwaterHeights;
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
                (builtTerrainLevels[Z - 1] === undefined || aa[Y - 1][ag] !== builtTerrainLevels[Z - 1].tileHeights[Y - 1][ag])
            ) {
                aa[Y][ag] = aa[Y - 1][ag];
            } else if (
                ac > 0 &&
                (builtTerrainLevels[Z - 1] === undefined || aa[Y][ag - 1] !== builtTerrainLevels[Z - 1].tileHeights[Y][ag - 1])
            ) {
                aa[Y][ag] = aa[Y][ag - 1];
            } else if (
                ad > 0 &&
                ac > 0 &&
                (builtTerrainLevels[Z - 1] === undefined || aa[Y - 1][ag - 1] !== builtTerrainLevels[Z - 1].tileHeights[Y - 1][ag - 1])
            ) {
                aa[Y][ag] = aa[Y - 1][ag - 1];
            }
        }
    };
    var V = function (Y) {
        const Z = builtTerrainLevels[Y].tileHeights;
        const ae = builtTerrainLevels[Y].tiles;
        let ad;
        if (Y === 0) {
            ad = builtTerrainLevels[0].tileUnderwaterHeights;
        }
        const ag = false;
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
            var aa;
            let ac = Y - 1;
            while (ac >= 0) {
                if (builtTerrainLevels[ac] !== undefined) {
                    aa = builtTerrainLevels[ac].tileHeights;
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
    };
    m = undefined;
    return U;
}
