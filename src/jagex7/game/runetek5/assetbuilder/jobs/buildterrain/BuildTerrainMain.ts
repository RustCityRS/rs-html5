// 858 bootstrap.sl (module 391)
import type { WaterPatch } from '../../../../../graphics/runetek7/water/WaterPatch';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { SerializedTerrainPatch } from '../../../../../graphics/runetek7/terrain/TerrainPatch';
import type { CompositeMap } from '../../../scene/entities/MapSquare';
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
import { Js5Archive } from '../../../config/Js5Archive';
import { MapFileType } from '../../../map/MapFileType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';

export interface TerrainLighting {
    worldMap3DViewLightingX: number;
    worldMap3DViewLightingY: number;
    worldMap3DViewLightingZ: number;
    level?: number;
    member1605: number;
    member1606: number;
}
export interface BuiltTerrainLevel {
    tileHeights: Float32Array<ArrayBuffer>[];
    tileLinks: Float32Array<ArrayBuffer>[];
    tileUnderwaterHeights?: Float32Array<ArrayBuffer>[];
    member1607: SerializedTerrainPatch;
}

export class BuildTerrainMain extends AssetJob {
    readonly squareX: number;
    readonly squareZ: number;
    readonly requestedLod: number;
    readonly compositeMap?: CompositeMap;
    readonly waterPatches: WaterPatch[] | null;
    readonly lighting?: TerrainLighting;

    terrainData: ArrayBuffer[] | null = null;
    builtTerrain: BuiltTerrainLevel[] | null = null;

    constructor(
        priority: number,
        squareX: number,
        squareZ: number,
        requestedLod: number,
        compositeMap: CompositeMap | undefined,
        waterPatches: WaterPatch[] | null,
        lighting?: TerrainLighting
    ) {
        super(AssetJobType.BUILD_TERRAIN, AssetWorkerMessage.BUILD_TERRAIN, priority);
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.requestedLod = requestedLod;
        this.compositeMap = compositeMap;
        this.waterPatches = waterPatches;
        this.lighting = lighting;
    }

    runFirst(resourceProvider: typeof Js5ResourceProvider, _configs?: object) {
        if (this.compositeMap === undefined) {
            if (this.terrainData === null) {
                const h = this.fetchTerrainData(resourceProvider, this.squareX, this.squareZ);
                if (h === null) {
                    return null;
                } else if (h === undefined) {
                    return undefined;
                } else {
                    this.terrainData = [h.getData()];
                }
            }
        } else {
            if (this.compositeMap.squareList.length < 1) {
                return undefined;
            }
            if (this.terrainData === null) {
                const d = new Array<ArrayBuffer>(this.compositeMap.squareList.length);
                let i = true;
                for (let g = 0; g < this.compositeMap.squareList.length; g++) {
                    const e = this.fetchTerrainData(
                        resourceProvider,
                        this.compositeMap.squareList[g].squareX,
                        this.compositeMap.squareList[g].squareZ
                    );
                    if (e === null) {
                        i = false;
                    } else if (e !== undefined) {
                        d[g] = e.getData();
                    } else {
                        d[g] = new ArrayBuffer(0);
                    }
                }
                if (i) {
                    this.terrainData = d;
                } else {
                    return null;
                }
            }
        }
        const request = {
            squareX: this.squareX,
            squareZ: this.squareZ,
            member1644: this.compositeMap,
            member1640: this.terrainData,
            requestedLod: this.requestedLod,
            member1566: this.waterPatches,
            buildWorld: this.lighting
        };
        const buffers = this.terrainData;
        return {
            request: request,
            requestTransfers: buffers
        };
    }

    fetchTerrainData(resourceProvider: typeof Js5ResourceProvider, squareX: number, squareZ: number) {
        const groupID = squareX | (squareZ << 7);
        const fileReady = resourceProvider.fileReady(Js5Archive.JS5_MAPS, groupID, MapFileType.FLOOR_NXT);
        if (fileReady === undefined) {
            return undefined;
        } else if (fileReady === false) {
            return null;
        } else {
            return resourceProvider.getFile(Js5Archive.JS5_MAPS, groupID, MapFileType.FLOOR_NXT, Js5FetchPriority.COPY);
        }
    }

    acceptResult(builtTerrain: BuiltTerrainLevel[]) {
        this.builtTerrain = builtTerrain;
    }

    getResult() {
        return this.builtTerrain;
    }
}
