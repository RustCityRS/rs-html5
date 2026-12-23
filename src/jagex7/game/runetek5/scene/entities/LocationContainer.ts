// 858 bootstrap.bft (module 383)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../../assetbuilder/AssetBuilder';
import type { MapSquare } from './MapSquare';
import type { World } from '../World';
import type { LinkMap } from '../LinkMap';
import type { AssetBuilder2 } from '../../assetbuilder/AssetBuilder2';
import type { ChangeLocationRequest } from '../ChangeLocationRequest';
import type { Packet } from '../../../../bytepacking/Packet';
import type { LoadedLocation } from '../loaders/LocationLoader';
import type { LocModel, ContourHeights } from '../../config/loctype/LocType';
import type { CombinedLocation } from './CombinedLocation';
import type { WaterPatch } from '../../../../graphics/runetek7/water/WaterPatch';
import { LODLevel } from '../../lod/LODLevel';
import { LocationAssetPriority } from '../../assetbuilder/LocationAssetPriority';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { quat4 } from '../../../../glMatrix/quat4';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AABB } from '../../../../math/primitives/AABB';
import { MapConstants } from '../../../../constants/MapConstants';
import { LinkMapConstants } from '../LinkMapConstants';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { Location } from './Location';
import { LocationSound } from '../../audio/LocationSound';
import { LocIndoorsOverride } from '../../config/loctype/LocIndoorsOverride';
import { LocShape } from '../../config/loctype/LocShape';
import { BuildMode } from '../BuildMode';
import { type BuiltLocations, BuildCombinedLocationMain } from '../../assetbuilder/jobs/buildcombinedlocation/BuildCombinedLocationMain';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';

const LOD_LEVELS: number[] = [];
for (const lod of Object.values(LODLevel)) {
    if (typeof lod === 'number' && lod !== LODLevel.NONE) {
        LOD_LEVELS.push(lod);
    }
}
LOD_LEVELS.sort((a: number, b: number) => {
    return b - a;
});
function getPriorityForLOD(lod: number) {
    if (lod === LODLevel.WORLDMAP_MIN || lod === LODLevel.MIN) {
        return LocationAssetPriority.LOCATION_MIN;
    } else if (lod === LODLevel.LOW) {
        return LocationAssetPriority.LOCATION_LOW;
    } else if (lod === LODLevel.WORLDMAP_MEDIUM || lod === LODLevel.MEDIUM) {
        return LocationAssetPriority.LOCATION_MEDIUM;
    } else if (lod === LODLevel.WORLDMAP_HIGH || lod === LODLevel.HIGH || lod === LODLevel.MAX) {
        return LocationAssetPriority.LOCATION_HIGH;
    } else {
        throw new Error('1155 ' + lod);
    }
}
const CACHE_UNCHECKED = 0;
const CACHE_LOADING = 1;
const CACHE_MISS = 2;
const CACHE_HIT = 3;
let pendingCacheReads = 0;

const MAX_CACHE_READS = 3;

const patchPosition = new Float32Array(3);
const inverseRotation = quat4.create();
interface LocationLevel {
    instances: LocationContainerInstance[];
    buildJob: BuildCombinedLocationMain | undefined;
    cacheState: number;
    cachePacket: Packet | null | undefined;
    combinedLocations: CombinedLocation[] | null;
}

export class LocationContainer extends Entity {
    readonly squareX: number | undefined;
    readonly squareZ: number | undefined;
    readonly minTileX: number | undefined;
    readonly minTileZ: number | undefined;
    readonly maxTileX: number | undefined;
    readonly maxTileZ: number | undefined;

    locations: LoadedLocation[] | undefined;

    readonly multiLocs: LoadedLocation[];
    readonly waterPatches: WaterPatch[] | null;
    readonly member4443: Location[];
    readonly multiLocEntities: Location[];
    readonly changedLocations: Location[];
    readonly member4446: Location[];
    readonly singleLocations: Location[];
    readonly levels: Record<number, LocationLevel> = {};

    private readonly locationSounds: LocationSound[] = [];

    loadedLod: number;

    constructor(
        node: GraphNode,
        parent: MapSquare,
        world: World,
        squareX: number,
        squareZ: number,
        minTileX: number,
        minTileZ: number,
        maxTileX: number,
        maxTileZ: number,
        locations: LoadedLocation[],
        waterPatches: WaterPatch[]
    ) {
        super();
        this.multiLocs = new Array(0);
        this.member4443 = new Array(0);
        this.multiLocEntities = new Array(0);
        this.changedLocations = new Array(0);
        this.member4446 = new Array(0);
        this.singleLocations = new Array(0);
        for (let index = 0; index < LOD_LEVELS.length; index++) {
            this.levels[LOD_LEVELS[index]] = {
                instances: new Array(0),
                buildJob: undefined,
                cacheState: CACHE_UNCHECKED,
                cachePacket: null,
                combinedLocations: null
            };
        }
        this.loadedLod = LODLevel.NONE;
        this.initEntity(node, parent, world, EntityType.LOCATIONCONTAINER, -1);
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.minTileX = minTileX;
        this.minTileZ = minTileZ;
        this.maxTileX = maxTileX;
        this.maxTileZ = maxTileZ;
        this.locations = locations;
        this.waterPatches = waterPatches;
        this.setAABB(
            AABB.acquire(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.maxTileX - this.minTileX + 1) * MapConstants.FINE_PER_TILE,
                    MapConstants.FINE_PER_SQUARE,
                    (this.maxTileZ - this.minTileZ + 1) * MapConstants.FINE_PER_TILE
                ])
            )
        );
        this.member4453();
    }

    getMinTileX() {
        return this.minTileX;
    }

    getMinTileZ() {
        return this.minTileZ;
    }

    member4454() {
        return (this.maxTileX - this.minTileX) * MapConstants.FINE_PER_TILE;
    }

    member4455() {
        return this.loadedLod === LODLevel.MAX;
    }

    member4453() {
        const linkMap = this.getWorld().getLinkMap();
        for (let v = 0; v < this.locations.length; v++) {
            const location = this.locations[v];
            if (!this.containsLocation(location)) {
                continue;
            }
            if (location.config.hasMultiLoc()) {
                this.multiLocs.push(location);
                continue;
            }
            // Hidden ambience markers and low-detail locations can have no mesh.
            // Own their sounds here so model batching and cache hits cannot drop them.
            if (LocationSound.hasSound(location.config)) {
                const tileX = this.squareX * MapConstants.TILES_PER_SQUARE + location.x;
                const tileZ = this.squareZ * MapConstants.TILES_PER_SQUARE + location.z;
                const x = (tileX + location.config.getLocWidth(location.angle) / 2) * MapConstants.FINE_PER_TILE;
                const z = (tileZ + location.config.getLocLength(location.angle) / 2) * MapConstants.FINE_PER_TILE;
                const position = new Float32Array([x, 0, z]);
                this.locationSounds.push(new LocationSound(location.config, position, location.level));
            }
            const lod = this.getLocationLOD(location, linkMap);
            location.locationLod = lod;
            const locationContainerInstance = new LocationContainerInstance(
                location,
                location.config.getRoofRemovalLevel(
                    linkMap,
                    location.level,
                    this.squareX * MapConstants.TILES_PER_SQUARE + location.x,
                    this.squareZ * MapConstants.TILES_PER_SQUARE + location.z,
                    location.angle
                )
            );
            this.levels[lod].instances.push(locationContainerInstance);
        }
        this.locations = undefined;
    }

    containsLocation(location: LoadedLocation) {
        if (location === undefined) {
            return false;
        }
        if (location.x < this.minTileX || location.x > this.maxTileX) {
            return false;
        }
        if (location.z < this.minTileZ || location.z > this.maxTileZ) {
            return false;
        }
        if (location.config === null) {
            throw new Error('1157 ' + location.type + '1157 ' + this.squareX + '1157 ' + this.squareZ);
        }
        return true;
    }

    getLocationLOD(location: LoadedLocation, linkMap: LinkMap) {
        const locWidth = location.config.getLocWidth(location.angle);
        const locLength = location.config.getLocLength(location.angle);
        let z = true;
        let H = location.x - 1;
        if (H < 0) {
            H = 0;
        }
        let E = location.x + locWidth + 1;
        if (E >= MapConstants.TILES_PER_SQUARE) {
            E = MapConstants.TILES_PER_SQUARE - 1;
        }
        let F = location.z - 1;
        if (F < 0) {
            F = 0;
        }
        let C = location.z + locLength + 1;
        if (C >= MapConstants.TILES_PER_SQUARE) {
            C = MapConstants.TILES_PER_SQUARE - 1;
        }
        member4458: for (let A = H; A < E; A++) {
            for (let u = F; u < C; u++) {
                const tileLink = linkMap.getTileLink(
                    location.level,
                    this.squareX * MapConstants.TILES_PER_SQUARE + A,
                    this.squareZ * MapConstants.TILES_PER_SQUARE + u
                );
                if (tileLink !== -1 && (tileLink & LinkMapConstants.REMOVE_ROOFS) === 0) {
                    z = false;
                    break member4458;
                }
            }
        }
        return this.getLODForDistance(location, z);
    }

    build(
        v: number,
        u: typeof RT7Core,
        K: typeof Js5ResourceProvider,
        H: typeof ConfigProvider,
        C: typeof AssetBuilder,
        y: AssetBuilder2,
        I: number,
        A: boolean
    ) {
        let J: GraphNode | null;

        const lod = this.getLOD();
        for (let i = 0; i < LOD_LEVELS.length; i++) {
            const levelLod = LOD_LEVELS[i];
            if (lod <= levelLod) {
                if (!this.buildLevel(u, C, y, this.levels[levelLod], getPriorityForLOD(levelLod), levelLod)) {
                    return;
                }
            } else if (!A) {
                this.member4464(this.levels[levelLod], levelLod);
                if (this.loadedLod < levelLod) {
                    this.loadedLod = levelLod;
                }
            }
        }
        let x = true;
        if (lod === LODLevel.MAX) {
            if (!this.member4465(u, K, H, C, y, I)) {
                x = false;
            }
            if (!this.member4466(this.changedLocations, u, K, H, C, y, I)) {
                x = false;
            }
            if (!this.member4466(this.member4446, u, K, H, C, y, I)) {
                x = false;
            }
        }
        if (!this.member4467(u, K, H, C, y, I)) {
            x = false;
        }
        if (x) {
            this.setBuiltLOD(lod);
            this.loadedLod = lod;
            for (let z = 0; z < LOD_LEVELS.length; z++) {
                const B = LOD_LEVELS[z];
                this.member4468(v, this.levels[B], B, lod);
            }
            const node = this.getNode();
            const scene = this.getWorld();
            if (lod === LODLevel.MAX) {
                for (let z = 0; z < this.singleLocations.length; z++) {
                    J = this.singleLocations[z].getNode();
                    if (!J.hasParent()) {
                        node.addChild(J);
                        J.visibilityTest2(v, scene.getFrustum(), 0);
                    }
                }
            } else {
                for (let z = 0; z < this.singleLocations.length; z++) {
                    J = this.singleLocations[z].getNode();
                    if (J.hasParent()) {
                        J.removeFromParent();
                    }
                }
            }
            this.getNode().unionAABBWithChildren(true);
        }
    }

    member4465(
        v: typeof RT7Core,
        D: typeof Js5ResourceProvider,
        B: typeof ConfigProvider,
        A: typeof AssetBuilder,
        y: AssetBuilder2,
        C: number
    ) {
        let x = true;
        for (let z = 0; z < this.singleLocations.length; z++) {
            const u = this.singleLocations[z];
            u.build(v, D, B, A, y, C);
            if (u.getBuiltLOD() !== LODLevel.MAX) {
                x = false;
            }
        }
        return x;
    }

    member4467(
        u: typeof RT7Core,
        E: typeof Js5ResourceProvider,
        C: typeof ConfigProvider,
        A: typeof AssetBuilder,
        y: AssetBuilder2,
        D: number
    ) {
        if (this.multiLocEntities.length === 0 && this.multiLocs.length > 0) {
            for (let z = 0; z < this.multiLocs.length; z++) {
                const B = this.multiLocs[z];
                const graphNode = new GraphNode();
                const v = new Location(
                    graphNode,
                    this,
                    this.getWorld(),
                    B.level,
                    B.type,
                    B.shape,
                    B.angle,
                    B.mirror,
                    !B.surface,
                    this.squareX * MapConstants.TILES_PER_SQUARE + B.x,
                    this.squareZ * MapConstants.TILES_PER_SQUARE + B.z,
                    B.x - this.minTileX,
                    B.z - this.minTileZ,
                    B.roofRemovalLevel,
                    undefined,
                    B.wallWidth,
                    B.offsetDiagonal
                );
                graphNode.setEntity(v);
                this.multiLocEntities.push(v);
                this.getNode().addChild(graphNode);
                v.setLOD(LODLevel.MAX);
            }
        }
        return this.member4466(this.multiLocEntities, u, E, C, A, y, D);
    }

    member4466(
        E: Location[],
        u: typeof RT7Core,
        D: typeof Js5ResourceProvider,
        B: typeof ConfigProvider,
        z: typeof AssetBuilder,
        x: AssetBuilder2,
        C: number
    ) {
        let v = true;
        for (let y = 0; y < E.length; y++) {
            const A = E[y];
            A.build(u, D, B, z, x, C);
            if (A.getBuiltLOD() !== LODLevel.MAX) {
                v = false;
            }
        }
        return v;
    }

    getLODForDistance(location: LoadedLocation, z: boolean) {
        let lod: number;
        const minimumLODLevelOverride = location.config.getMinimumLODLevelOverride();
        const indoorsOverride = location.config.getIndoorsOverride();
        const shape = location.shape;
        if (minimumLODLevelOverride !== -1) {
            lod = minimumLODLevelOverride;
        } else if (indoorsOverride === LocIndoorsOverride.INDOORS) {
            lod = LODLevel.MAX;
        } else if (LocShape.isWall(shape)) {
            lod = LODLevel.LOW;
        } else if (z && indoorsOverride !== LocIndoorsOverride.OUTDOORS) {
            lod = LODLevel.MAX;
        } else if (LocShape.isWallDecor(shape)) {
            lod = LODLevel.MAX;
        } else if (LocShape.isRoofEdge(shape) || LocShape.isRoof(shape)) {
            lod = LODLevel.LOW;
        } else if (shape === LocShape.GROUNDDECOR) {
            lod = LODLevel.MAX;
        } else {
            const area = location.config.getLocWidth(0) * location.config.getLocLength(0);
            if (area === 1) {
                lod = LODLevel.HIGH;
            } else if (area >= 2 && area <= 4) {
                lod = LODLevel.MEDIUM;
            } else {
                lod = LODLevel.LOW;
            }
        }
        if (lod === LODLevel.LOW) {
            lod = LODLevel.MEDIUM;
        }
        if (lod === LODLevel.HIGH) {
            lod = LODLevel.MAX;
        }
        return lod;
    }

    member4468(x: number, y: LocationLevel, v: number, z: number) {
        if (y.combinedLocations !== null) {
            for (let u = 0; u < y.combinedLocations.length; u++) {
                y.combinedLocations[u].setBuiltLOD(z);
            }
            if (z === LODLevel.MAX) {
                for (let u = 0; u < y.combinedLocations.length; u++) {
                    y.combinedLocations[u].member4191();
                }
            } else {
                for (let u = 0; u < y.combinedLocations.length; u++) {
                    y.combinedLocations[u].member4192();
                }
            }
        }
    }

    buildLevel(
        rt7Core: typeof RT7Core,
        assetBuilder: typeof AssetBuilder,
        modelBuilder: AssetBuilder2,
        levelData: LocationLevel,
        priority: number,
        lod: number
    ) {
        let sceneManager;
        let builtLocations: BuiltLocations | undefined;
        let instance: LocationContainerInstance;

        if (levelData.instances.length === 0) {
            return true;
        }
        const world = this.getWorld();
        if (levelData.combinedLocations === null) {
            if (this.getWorld().getRebuildType() === BuildMode.NORMAL) {
                sceneManager = world.getSceneManager();
                const cacheKey = 'lc_' + lod + '_' + this.squareX + '_' + this.squareZ + '_' + this.minTileX + '_' + this.minTileZ;
                if (levelData.cacheState === CACHE_UNCHECKED && pendingCacheReads < MAX_CACHE_READS) {
                    pendingCacheReads++;
                    sceneManager.member4474(
                        cacheKey,
                        (V, W) => {
                            levelData.cachePacket = W;
                            levelData.cacheState = CACHE_HIT;
                            pendingCacheReads--;
                        },
                        (V) => {
                            levelData.cachePacket = undefined;
                            levelData.cacheState = CACHE_MISS;
                            pendingCacheReads--;
                        }
                    );
                    levelData.cacheState = CACHE_LOADING;
                }
                if (levelData.cachePacket === null) {
                    return false;
                }
                if (levelData.cacheState === CACHE_HIT) {
                    try {
                        levelData.buildJob = new BuildCombinedLocationMain(
                            priority,
                            lod,
                            rt7Core,
                            this,
                            levelData.instances,
                            this.squareX,
                            this.squareZ,
                            false
                        );
                        builtLocations = levelData.buildJob.member4215(levelData.cachePacket);
                        levelData.buildJob.member4219(AssetJobResult.member4202, builtLocations);
                    } catch (area) {
                        levelData.buildJob = undefined;
                        levelData.cachePacket = undefined;
                        levelData.cacheState = CACHE_MISS;
                        sceneManager.member4475(cacheKey);
                    }
                }
            }
            if (levelData.buildJob === undefined) {
                const modelPriority = priority;
                const heightMap = world.getHeightMap();
                const linkMap = world.getLinkMap();
                let modelsReady = true;
                let heightsReady = true;
                member4476: for (let index = 0; index < levelData.instances.length; index++) {
                    instance = levelData.instances[index];
                    const location = instance.location;
                    if (instance.locModel === null) {
                        const model = location.config.getModel(
                            modelBuilder,
                            modelPriority,
                            location.shape,
                            location.angle,
                            location.mirror,
                            undefined,
                            false
                        );
                        if (model !== null) {
                            instance.locModel = model;
                            if (model !== undefined) {
                                model.renderModel.incRefCount();
                                instance.modelHeight = model.renderModel.getAABB().getMaxPoint()[1];
                            }
                        } else {
                            modelsReady = false;
                        }
                    }
                    if (!modelBuilder.canAddJob(modelPriority)) {
                        continue;
                    }
                    const tileX = this.squareX * MapConstants.TILES_PER_SQUARE + location.x;
                    const tileZ = this.squareZ * MapConstants.TILES_PER_SQUARE + location.z;
                    let level = location.level;
                    if (linkMap.isLinkBelow(tileX, tileZ)) {
                        level++;
                    }
                    if (instance.height === undefined) {
                        const height = location.config.getCentreHeight(
                            location.config,
                            heightMap,
                            level,
                            tileX,
                            tileZ,
                            location.angle,
                            location.surface
                        );
                        if (height !== -1) {
                            instance.height = height;
                        } else {
                            heightsReady = false;
                        }
                    }
                    const hillChangeMode = location.config.getHillChangeMode();
                    if (instance.flatFootprint === undefined) {
                        if (
                            hillChangeMode === HillChange.FLOOR_SKEW ||
                            hillChangeMode === HillChange.TREE_SKEW ||
                            hillChangeMode === HillChange.ROTATE$1
                        ) {
                            instance.flatFootprint = location.config.hasFlatFootprint(
                                location.config,
                                instance.height,
                                heightMap,
                                level,
                                tileX,
                                tileZ,
                                location.angle,
                                location.surface
                            );
                        } else {
                            instance.flatFootprint = false;
                        }
                    }
                    if (
                        instance.contourHeights === undefined &&
                        instance.flatFootprint === false &&
                        hillChangeMode !== HillChange.member1852
                    ) {
                        instance.contourHeights = location.config.getContourHeights(
                            location.config,
                            heightMap,
                            level,
                            tileX,
                            tileZ,
                            location.angle,
                            location.surface
                        );
                        if (instance.contourHeights === undefined) {
                            heightsReady = false;
                        }
                    }
                }
                if (!modelsReady || !heightsReady) {
                    return false;
                }
                if (!modelBuilder.canAddJob(priority)) {
                    return false;
                }
                levelData.buildJob = new BuildCombinedLocationMain(
                    priority,
                    lod,
                    rt7Core,
                    this,
                    levelData.instances,
                    this.squareX,
                    this.squareZ,
                    this.getWorld().getRebuildType() === BuildMode.NORMAL
                );
                modelBuilder.addJob(levelData.buildJob);
                if (levelData.buildJob.member1999()) {
                    levelData.buildJob = undefined;
                    return false;
                }
            }
            if (!levelData.buildJob.member1999()) {
                return false;
            }
            if (!levelData.buildJob.member4213()) {
                levelData.buildJob = undefined;
                return false;
            }
            const cachePacket = levelData.buildJob.getCachePacket();
            if (cachePacket !== undefined) {
                sceneManager = world.getSceneManager();
                sceneManager.member4479(
                    'lc_' + lod + '_' + this.squareX + '_' + this.squareZ + '_' + this.minTileX + '_' + this.minTileZ,
                    cachePacket.getData()
                );
            }
            builtLocations = levelData.buildJob.member4212();
            levelData.combinedLocations = builtLocations.combinedLocations;
            for (let index = 0; index < builtLocations.singleLocations.length; index++) {
                this.singleLocations.push(builtLocations.singleLocations[index]);
            }
            levelData.buildJob = undefined;
            for (let index = 0; index < levelData.instances.length; index++) {
                instance = levelData.instances[index];
                instance.releaseModel();
            }
            levelData.cachePacket = undefined;
        }
        return true;
    }

    member4093(): void {
        if (!this.locationSounds.length) {
            return;
        }
        this.member4096();
        const now = performance.now();
        const heights = this.getWorld().getHeightMap();
        for (let index = 0; index < this.locationSounds.length; index++) {
            const sound = this.locationSounds[index];
            const position = sound.position;
            position[1] = heights.member4086(sound.level, position[0], position[2], true);
            sound.update(this, index, now);
        }
    }

    destroy() {
        this.member4094();
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            this.member4464(this.levels[LOD_LEVELS[u]], u);
        }
        this.member4480(this.multiLocEntities);
        this.member4480(this.changedLocations);
        this.member4480(this.member4446);
        this.setBuiltLOD(LODLevel.NONE);
        this.loadedLod = LODLevel.NONE;
    }

    member4464(v: LocationLevel, x: number) {
        if (v.combinedLocations !== null) {
            for (let u = 0; u < v.combinedLocations.length; u++) {
                const y = v.combinedLocations[u];
                y.destroy();
                this.getNode().removeChild(y.getNode());
            }
            v.combinedLocations = null;
        }
        for (let u = 0; u < this.singleLocations.length; u++) {
            if (this.singleLocations[u].getLocationLOD() === x) {
                this.singleLocations[u].destroy();
                this.singleLocations.splice(u, 1);
                u--;
            }
        }
        if (v.buildJob !== undefined) {
            v.buildJob.cancel();
            v.buildJob = undefined;
        }
        v.cachePacket = null;
        v.cacheState = CACHE_UNCHECKED;
    }

    member4480(v: Location[]) {
        for (let u = 0; u < v.length; u++) {
            v[u].destroy();
        }
        v.length = 0;
    }

    applyAddLocation(request: ChangeLocationRequest) {
        if (request.getCustomisation() === undefined) {
            const A = this.member4483(request);
            if (A !== undefined) {
                this.member4484(request, null, false);
                return A;
            }
        }
        this.member4484(request, null, true);
        const node = new GraphNode();
        const type = request.getType();
        const tileX = request.getTileX();
        const tileZ = request.getTileZ();
        request.setType(-1);
        const location = new Location(
            node,
            this,
            this.getWorld(),
            request.getLevel(),
            type,
            request.getShape(),
            request.getAngle(),
            request.getShape() === LocShape.WALL_L,
            false,
            tileX,
            tileZ,
            (tileX % MapConstants.TILES_PER_SQUARE) - this.minTileX,
            (tileZ % MapConstants.TILES_PER_SQUARE) - this.minTileZ,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            request,
            request.getCustomisation()
        );
        node.setEntity(location);
        this.changedLocations.push(location);
        this.getNode().addChild(node);
        location.setLOD(LODLevel.MAX);
        this.invalidateLOD(1);
        return location;
    }

    applyRemoveLocation(request: ChangeLocationRequest, u?: Location) {
        this.member4484(request, u, true);
        if (this.member4484(request, u, false)) {
            return;
        } else {
            this.member4489(request);
        }
    }

    member4484(z: ChangeLocationRequest, x: Location | null | undefined, v: boolean) {
        for (let u = 0; u < this.changedLocations.length; u++) {
            const y = this.changedLocations[u];
            if (y !== x && this.doesRequestMatchLocation(z, y)) {
                if (v && !y.member4364()) {
                    continue;
                }
                y.destroy();
                this.getNode().removeChild(y.getNode());
                this.changedLocations.splice(u, 1);
                return true;
            }
        }
        return false;
    }

    member4489(y: ChangeLocationRequest) {
        const v = y.getType();
        let location: Location;
        for (let u = 0; u < this.multiLocEntities.length; u++) {
            location = this.multiLocEntities[u];
            if (!location.isHidden() && (v === -1 || v === location.getID()) && this.doesRequestMatchLocation(y, location)) {
                location.hide();
                return true;
            }
        }
        for (let u = 0; u < this.member4446.length; u++) {
            location = this.member4446[u];
            if (!location.isHidden() && (v === -1 || v === location.getID()) && this.doesRequestMatchLocation(y, location)) {
                location.hide();
                return true;
            }
        }
        for (let u = 0; u < this.singleLocations.length; u++) {
            location = this.singleLocations[u];
            if (!location.isHidden() && (v === -1 || v === location.getID()) && this.doesRequestMatchLocation(y, location)) {
                location.hide();
                return true;
            }
        }
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            if (this.member4491(y, this.levels[LOD_LEVELS[u]])) {
                return true;
            }
        }
        return false;
    }

    member4491(y: ChangeLocationRequest, x: LocationLevel) {
        if (x.combinedLocations !== null) {
            for (let u = 0; u < x.combinedLocations.length; u++) {
                const v = x.combinedLocations[u].member4187(y.getType(), y.getLevel(), y.getTileX(), y.getTileZ(), y.getShape());
                if (v) {
                    return true;
                }
            }
        }
        return false;
    }

    member4483(z: ChangeLocationRequest) {
        const v = z.getType();
        let y: Location;
        for (let u = 0; u < this.multiLocEntities.length; u++) {
            y = this.multiLocEntities[u];
            if (y.isHidden() && v === y.getID() && this.doesRequestMatchLocation(z, y)) {
                y.unhide();
                return y;
            }
        }
        for (let u = 0; u < this.member4446.length; u++) {
            y = this.member4446[u];
            if (y.isHidden() && v === y.getID() && this.doesRequestMatchLocation(z, y)) {
                y.unhide();
                return y;
            }
        }
        for (let u = 0; u < this.singleLocations.length; u++) {
            y = this.singleLocations[u];
            if (y.isHidden() && v === y.getID() && this.doesRequestMatchLocation(z, y)) {
                y.unhide();
                return y;
            }
        }
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            const x = this.member4492(z, this.levels[LOD_LEVELS[u]]);
            if (x !== undefined) {
                return x;
            }
        }
        return undefined;
    }

    member4492(y: ChangeLocationRequest, v: LocationLevel) {
        if (v.combinedLocations !== null) {
            for (let u = 0; u < v.combinedLocations.length; u++) {
                const x = v.combinedLocations[u].member4188(y.getType(), y.getLevel(), y.getTileX(), y.getTileZ(), y.getShape());
                if (x) {
                    return x;
                }
            }
        }
        return undefined;
    }

    doesRequestMatchLocation(request: ChangeLocationRequest, location: Location) {
        const coord = location.getCoord();
        return (
            request.getLevel() === location.getLevel() &&
            request.getTileX() === coord.x &&
            request.getTileZ() === coord.z &&
            request.getShape() === location.getShape()
        );
    }

    member4493(v: CoordFine, x: CoordFine) {
        this.member4494(v, x);
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            this.member4495(v, x, this.levels[LOD_LEVELS[u]]);
        }
    }

    member4494(v: CoordFine, y: CoordFine) {
        for (let u = 0; u < this.changedLocations.length; u++) {
            const x = this.changedLocations[u];
            x.getNode().getTranslation(patchPosition);
            if (
                patchPosition[0] >= v.position[0] &&
                patchPosition[0] <= y.position[0] &&
                patchPosition[2] >= v.position[2] &&
                patchPosition[2] <= y.position[2]
            ) {
                x.destroy();
                this.getNode().removeChild(x.getNode());
                this.changedLocations.splice(u, 1);
                u--;
            }
        }
        for (let u = 0; u < this.singleLocations.length; u++) {
            const z = this.singleLocations[u];
            if (!z.isHidden()) {
                continue;
            }
            z.getNode().getTranslation(patchPosition);
            if (
                patchPosition[0] >= v.position[0] &&
                patchPosition[0] <= y.position[0] &&
                patchPosition[2] >= v.position[2] &&
                patchPosition[2] <= y.position[2]
            ) {
                z.unhide();
            }
        }
    }

    member4495(v: CoordFine, x: CoordFine, y: LocationLevel) {
        if (y.combinedLocations !== null) {
            for (let u = 0; u < y.combinedLocations.length; u++) {
                y.combinedLocations[u].member4189(v, x);
            }
        }
    }

    applyAnimateLocation(request: ChangeLocationRequest) {
        const location = this.findRequestLocation(request);
        if (location === null) {
            return true;
        }
        if (location.isDynamic()) {
            location.setAnimation(request.getSeq(), request.getDelay());
        } else {
            request.setType(location.getID());
            const dynamicLocation = this.applyAddLocation(request);
            if (!dynamicLocation.isDynamic()) {
                throw new Error('1158 ');
            }
            dynamicLocation.setAnimation(request.getSeq(), request.getDelay());
        }
        return true;
    }

    findRequestLocation(request: ChangeLocationRequest) {
        let location = null;
        location = this.findRequestLocationInList(this.multiLocEntities, request);
        if (location !== null) {
            return location;
        }
        location = this.findRequestLocationInList(this.changedLocations, request);
        if (location !== null) {
            return location;
        }
        location = this.findRequestLocationInList(this.member4446, request);
        if (location !== null) {
            return location;
        }
        location = this.findRequestLocationInList(this.singleLocations, request);
        if (location !== null) {
            return location;
        }
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            location = this.member4501(this.levels[LOD_LEVELS[u]], request);
            if (location !== null) {
                return location;
            }
        }
        return null;
    }

    findRequestLocationInList(locations: Location[], request: ChangeLocationRequest) {
        if (locations === null) {
            return null;
        }
        for (let i = 0; i < locations.length; i++) {
            if (this.doesRequestMatchLocation(request, locations[i])) {
                return locations[i];
            }
        }
        return null;
    }

    member4501(x: LocationLevel, y: ChangeLocationRequest) {
        if (x.combinedLocations !== null) {
            for (let u = 0; u < x.combinedLocations.length; u++) {
                const v = x.combinedLocations[u].member4190(y.getLevel(), y.getTileX(), y.getTileZ(), y.getShape());
                if (v !== undefined) {
                    return v;
                }
            }
        }
        return null;
    }

    getWaterPatchAt(position: Float32Array) {
        const x = position[0] - this.squareX * MapConstants.FINE_PER_SQUARE;
        const v = position[2] - this.squareZ * MapConstants.FINE_PER_SQUARE;
        for (let u = 0; u < this.waterPatches.length; u++) {
            patchPosition[0] = x - this.waterPatches[u].origin[0];
            patchPosition[1] = 0;
            patchPosition[2] = v - this.waterPatches[u].origin[2];
            quat4.multiplyVec3(quat4.conjugate(this.waterPatches[u].rotation, inverseRotation), patchPosition);
            if (Math.abs(patchPosition[0]) > this.waterPatches[u].width / 2) {
                continue;
            }
            if (Math.abs(patchPosition[2]) > this.waterPatches[u].length / 2) {
                continue;
            }
            return this.waterPatches[u];
        }
        return undefined;
    }

    member4502() {
        const heightMap = this.getWorld().getHeightMap();
        for (let x = 0; x < LOD_LEVELS.length; x++) {
            const B = this.levels[LOD_LEVELS[x]];
            if (B.combinedLocations === null) {
                continue;
            }
            for (let u = 0; u < B.instances.length; u++) {
                const v = B.instances[u];
                const C = v.location;
                const A = this.squareX * MapConstants.TILES_PER_SQUARE + C.x;
                const z = this.squareZ * MapConstants.TILES_PER_SQUARE + C.z;
                if (C.config.raisesObjects(C.shape, !C.surface)) {
                    heightMap.member4133(
                        C.level,
                        A,
                        z,
                        C.config.getLocWidth(C.angle),
                        C.config.getLocLength(C.angle),
                        C.config.getGroundDecorHeight(C.shape) === 0 ? v.modelHeight : C.config.getGroundDecorHeight(C.shape)
                    );
                }
            }
        }
    }
}

export class LocationContainerInstance {
    readonly location: LoadedLocation;
    readonly roofRemovalLevel: number | undefined;

    locModel: LocModel | null | undefined = null;
    modelHeight: number = 0;
    height: number | undefined;
    flatFootprint: boolean | undefined;
    contourHeights: ContourHeights | undefined;

    readonly locationLod: number = -1;

    constructor(location: LoadedLocation, roofRemovalLevel: number | undefined) {
        this.location = location;
        this.roofRemovalLevel = roofRemovalLevel;
    }

    releaseModel() {
        if (this.locModel !== undefined && this.locModel !== null) {
            this.locModel.renderModel.decRefCount();
        }
        this.locModel = null;
        this.height = undefined;
        this.flatFootprint = undefined;
        this.contourHeights = undefined;
    }
}
