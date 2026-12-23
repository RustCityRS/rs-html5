// 858 bootstrap.yn (module 403)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../../assetbuilder/AssetBuilder';
import type { AssetBuilder2 } from '../../assetbuilder/AssetBuilder2';
import type { WorldMapLighting, World } from '../World';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AABB } from '../../../../math/primitives/AABB';
import { MapConstants } from '../../../../constants/MapConstants';
import { EnvironmentLoader } from '../loaders/EnvironmentLoader';
import { WaterLoader } from '../loaders/WaterLoader';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { Terrain } from './Terrain';
import { LODLevel } from '../../lod/LODLevel';
import { WaterContainer } from './WaterContainer';
import { LODConstants } from '../../lod/LODConstants';
import { StaticPointLightLoader } from '../loaders/StaticPointLightLoader';
import { LightSource } from './LightSource';
import { LocationLoader } from '../loaders/LocationLoader';
import { MapSquareConstants } from '../MapSquareConstants';
import { LocationContainer } from './LocationContainer';
import { TerrainImpostor } from './TerrainImpostor';

export interface SquareLoaderOptions {
    squareX: number;
    squareZ: number;
    member1644?: CompositeMap;
}

export interface CompositeMap {
    squareList: { squareX: number; squareZ: number }[];
    clientCompositeZones: CompositeZone[][][];
}
export interface CompositeZone {
    zoneX: number;
    zoneZ: number;
    zoneAngle: number;
    level: number;
    squareIndex?: number;
}

export class MapSquare extends Entity {
    readonly squareX: number | undefined;
    readonly squareZ: number | undefined;

    member1644: CompositeMap | undefined;
    terrain: Terrain | null = null;
    staticPointLightLoader: StaticPointLightLoader | null = null;
    lightSources: LightSource[] | null = null;
    waterLoader: WaterLoader | null = null;
    waterContainer: WaterContainer | null = null;
    member4516: boolean = false;
    environmentLoader: EnvironmentLoader | null = null;
    member4703: LocationLoader | null = null;
    member4704: boolean = false;
    locationContainers: LocationContainer[][] | null = null;
    terrainImpostor: TerrainImpostor | null = null;
    member4706: EnvironmentLoader | null = null;
    member4707: Terrain | null = null;
    member4708: WaterContainer | null = null;
    member4709: LightSource[] | null = null;

    constructor(
        node: GraphNode,
        parent: GraphNode,
        world: World,
        squareX: number,
        squareZ: number,
        compositeZones: CompositeZone[][][] | undefined
    ) {
        super();
        this.initEntity(node, parent, world, EntityType.MAPSQUARE, -1);
        this.squareX = squareX;
        this.squareZ = squareZ;
        if (compositeZones !== undefined) {
            this.member1644 = this.member4710(compositeZones);
        }
        this.setAABB(
            AABB.acquire(
                new Float32Array([0, 0, 0]),
                new Float32Array([MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE])
            )
        );
    }

    getSquareX() {
        return this.squareX;
    }

    getSquareZ() {
        return this.squareZ;
    }

    getTerrain() {
        return this.terrain;
    }

    getLightSources() {
        return this.lightSources;
    }

    getWaterContainer() {
        return this.waterContainer;
    }

    member4716() {
        return this.member4516;
    }

    getEnvironmentLoader() {
        return this.environmentLoader;
    }

    member4718() {
        return this.member4703;
    }

    build(
        m: number,
        S: typeof RT7Core,
        P: typeof Js5ResourceProvider,
        G: typeof ConfigProvider,
        R: typeof AssetBuilder,
        O: AssetBuilder2,
        L: Float32Array,
        E: number,
        q: number,
        C: number,
        B: number,
        z: number,
        F: boolean,
        o: WorldMapLighting
    ) {
        let D: LocationContainer;
        let node: GraphNode;
        let e: number;
        let d: number;

        const lod = this.getLOD();
        const world = this.getWorld();
        let r = true;
        if (world.isWorldMap3DView() && this.terrainImpostor === null) {
            this.setTerrainImpostor(S, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            this.environmentLoader = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                member1644: this.member1644
            });
        }
        if (!this.environmentLoader.hasEnvironments()) {
            if (!this.environmentLoader.load(P, G)) {
                r = false;
            }
        }
        if (this.environmentLoader.hasEnvironments() && this.member4706 !== null) {
            this.member4721();
        }
        if (this.waterLoader === null) {
            this.waterLoader = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                member1644: this.member1644
            });
        }
        if (!this.waterLoader.isLoaded()) {
            if (!this.waterLoader.load(P, G)) {
                return false;
            }
        }
        const waterPatches = this.waterLoader.getWaterPatches();
        if (this.terrain === null) {
            const graphNode = new GraphNode();
            this.terrain = new Terrain(graphNode, this, world, this.squareX, this.squareZ, waterPatches, this.member1644);
            graphNode.setEntity(this.terrain);
            this.getNode().addChild(graphNode);
            if (this.member4707 !== null || LODLevel.isWorldMapLOD(lod)) {
                this.terrain.member4648();
            }
        }
        this.terrain.setLOD(lod);
        if (!this.terrain.isLODCurrent()) {
            this.terrain.build(m, S, P, G, R, E, o);
            if (!this.terrain.isLODCurrent()) {
                return false;
            }
            if (this.member4707 !== null) {
                if (this.locationContainers !== null) {
                    for (let H = 0; H < this.locationContainers.length; H++) {
                        for (let y = 0; y < this.locationContainers[H].length; y++) {
                            D = this.locationContainers[H][y];
                            if (D !== undefined && D !== null) {
                                D.member4502();
                            }
                        }
                    }
                }
                this.member4722();
            }
        }
        if (waterPatches.length > 0) {
            this.member4516 = true;
            if (this.waterContainer === null) {
                node = new GraphNode();
                this.waterContainer = new WaterContainer(node, this, world, this.squareX, this.squareZ, waterPatches);
                node.setEntity(this.waterContainer);
                this.getNode().addChild(node);
            }
            this.waterContainer.setLOD(lod);
            if (!this.waterContainer.isLODCurrent()) {
                this.waterContainer.build(m, S, P, R);
                if (!this.waterContainer.isLODCurrent()) {
                    r = false;
                } else {
                    this.member4723();
                }
            }
        } else {
            this.member4516 = false;
        }
        if (lod <= LODLevel.LOW && lod <= LODConstants.member4687()) {
            if (this.staticPointLightLoader === null) {
                this.staticPointLightLoader = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    member1644: this.member1644
                });
            }
            if (!this.staticPointLightLoader.hasLights()) {
                if (this.staticPointLightLoader.load(P, G, world.getHeightMap())) {
                    const i = this.getNode();
                    const b = this.staticPointLightLoader.getLights();
                    this.lightSources = new Array(b.length);
                    for (let u = 0; u < b.length; u++) {
                        node = new GraphNode();
                        this.getNode().addChild(node);
                        const h = (this.lightSources[u] = new LightSource(node, i, world, G, b[u]));
                        node.setEntity(h);
                        node.translate(h.member4538());
                        h.member4539();
                        world.registerLight(h.getLightId(), h);
                    }
                    this.member4725();
                } else {
                    r = false;
                }
            }
        } else {
            this.member4726();
        }
        if (lod < LODLevel.NONE && lod <= LODConstants.member4687()) {
            if (!this.member4704 || this.locationContainers === null) {
                if (this.member4703 === null) {
                    this.member4703 = new LocationLoader({
                        squareX: this.squareX,
                        squareZ: this.squareZ,
                        member1644: this.member1644
                    });
                }
                if (!this.member4703.hasLocations()) {
                    if (!this.member4703.load(P, G, world.getLinkMap())) {
                        r = false;
                    }
                }
                if (this.member4703.hasLocations()) {
                    e = this.member1644 !== undefined ? MapSquareConstants.member4435 : MapSquareConstants.member4434;
                    d = MapConstants.TILES_PER_SQUARE / e;
                    if (LODLevel.isWorldMapLOD(lod)) {
                        this.locationContainers = null;
                        d = 0;
                    } else if (this.locationContainers === null) {
                        this.locationContainers = new Array(d);
                        for (let H = 0; H < d; H++) {
                            this.locationContainers[H] = new Array(d);
                        }
                    }
                    for (let tileX = 0; tileX < d; tileX++) {
                        for (let tileZ = 0; tileZ < d; tileZ++) {
                            if (this.locationContainers[tileX][tileZ] === undefined || this.locationContainers[tileX][tileZ] === null) {
                                node = new GraphNode();
                                this.locationContainers[tileX][tileZ] = new LocationContainer(
                                    node,
                                    this,
                                    world,
                                    this.squareX,
                                    this.squareZ,
                                    tileX * e,
                                    tileZ * e,
                                    (tileX + 1) * e - 1,
                                    (tileZ + 1) * e - 1,
                                    this.member4703.getLocations(),
                                    waterPatches
                                );
                                node.setEntity(this.locationContainers[tileX][tileZ]);
                                node.translate(
                                    new Float32Array([tileX * e * MapConstants.FINE_PER_TILE, 0, tileZ * e * MapConstants.FINE_PER_TILE])
                                );
                                this.getNode().addChild(node);
                            }
                        }
                    }
                    this.member4704 = true;
                } else {
                    r = false;
                }
            }
            if (this.member4704 && this.locationContainers !== null) {
                e = this.member1644 !== undefined ? MapSquareConstants.member4435 : MapSquareConstants.member4434;
                d = MapConstants.TILES_PER_SQUARE / e;
                let J = 0,
                    I = 0;
                let M = d,
                    K = d;
                if (E === q) {
                    if (this.squareZ - B === q) {
                        K--;
                    } else if (this.squareZ - B === -q) {
                        I++;
                    }
                    if (this.squareX - C === q) {
                        M--;
                    } else if (this.squareX - C === -q) {
                        J++;
                    }
                }
                for (let H = J; H < M; H++) {
                    for (let y = I; y < K; y++) {
                        D = this.locationContainers[H][y];
                        const A = D.getNode();
                        const worldBoundingBox = A.getWorldBoundingBox();
                        const t = worldBoundingBox.member1809(L);
                        const lodForDistance = LODConstants.getLODForDistance(t, L[1]);
                        if (lodForDistance < LODLevel.NONE && lodForDistance <= LODConstants.member4687()) {
                            D.setLOD(lodForDistance);
                            if (!D.isLODCurrent()) {
                                D.build(m, S, P, G, R, O, z, F);
                                if (!D.isLODCurrent()) {
                                    r = false;
                                }
                            }
                        } else if (!F) {
                            D.destroy();
                        }
                    }
                }
            }
        } else if (!F) {
            this.member4727();
        }
        if (r) {
            this.setBuiltLOD(lod);
            this.getNode().unionAABBWithChildren(false);
            return true;
        } else if (this.isLODCurrent()) {
            this.setBuiltLOD(lod + 1);
            return false;
        }
    }

    destroy() {
        this.member4728();
        this.member4726();
        this.member4729();
        this.member4730();
        this.member4727();
        if (this.member4703 !== null) {
            this.member4703.destroy();
            this.member4703 = null;
        }
        this.setBuiltLOD(LODLevel.NONE);
    }

    member4728() {
        if (this.environmentLoader !== null) {
            this.environmentLoader.destroy();
            this.environmentLoader = null;
        }
        this.member4721();
    }

    member4731() {
        if (this.environmentLoader !== null) {
            this.member4706 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    member4721() {
        if (this.member4706 !== null) {
            this.member4706.destroy();
            this.member4706 = null;
        }
    }

    member4729() {
        if (this.terrain !== null) {
            this.terrain.destroy();
            this.getNode().removeChild(this.terrain.getNode());
            this.terrain = null;
        }
        this.member4722();
    }

    member4732() {
        if (this.terrain !== null) {
            this.member4707 = this.terrain;
            this.terrain = null;
        }
    }

    member4722() {
        if (this.member4707 !== null) {
            this.member4707.destroy();
            this.getNode().removeChild(this.member4707.getNode());
            this.member4707 = null;
        }
    }

    member4730() {
        if (this.waterLoader !== null) {
            this.waterLoader.destroy();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.destroy();
            this.getNode().removeChild(this.waterContainer.getNode());
            this.waterContainer = null;
        }
        this.member4723();
    }

    member4733() {
        if (this.waterLoader !== null) {
            this.waterLoader.destroy();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.member4708 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    member4723() {
        if (this.member4708 !== null) {
            this.member4708.destroy();
            this.getNode().removeChild(this.member4708.getNode());
            this.member4708 = null;
        }
    }

    member4726() {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.destroy();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const world = this.getWorld();
            for (let b = 0; b < this.lightSources.length; b++) {
                const e = this.lightSources[b];
                world.unregisterLight(e.getLightId());
                const node = e.getNode();
                this.getNode().removeChild(node);
                e.destroy();
            }
            this.lightSources = null;
        }
        this.member4725();
    }

    member4735() {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.destroy();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.member4709 = this.lightSources;
            this.lightSources = null;
        }
    }

    member4725() {
        if (this.member4709 !== null) {
            const world = this.getWorld();
            for (let b = 0; b < this.member4709.length; b++) {
                const e = this.member4709[b];
                world.unregisterLight(e.getLightId());
                const node = e.getNode();
                this.getNode().removeChild(node);
                e.destroy();
            }
            this.member4709 = null;
        }
    }

    member4727() {
        if (this.locationContainers !== null) {
            for (let b = 0; b < this.locationContainers.length; b++) {
                for (let d = 0; d < this.locationContainers[b].length; d++) {
                    let c = this.locationContainers[b][d];
                    if (c !== null) {
                        c.destroy();
                        this.getNode().removeChild(c.getNode());
                        c = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    member4646(h: number, e: number, d: number, c: boolean, b?: boolean) {
        if (this.terrain !== null && this.terrain.isLODCurrent()) {
            return this.terrain.member4646(h, e, d, c, b);
        }
        if (this.member4707 !== null && this.member4707.isLODCurrent()) {
            let g = this.member4707.member4646(h, e, d, c, b);
            if (g === 0) {
                g = -1;
            }
            return g;
        }
        return -1;
    }

    member4086(h: number, e: number, d: number, c: boolean, b: boolean) {
        if (this.terrain !== null && this.terrain.isLODCurrent()) {
            return this.terrain.member4086(h, e, d, c, b);
        }
        if (this.member4707 !== null && this.member4707.isLODCurrent()) {
            let g = this.member4707.member4086(h, e, d, c, b);
            if (g === 0) {
                g = -1;
            }
            return g;
        }
        return -1;
    }

    getFineWaterDepth(d: number, c: number, b: number) {
        if (this.terrain !== null && this.terrain.isLODCurrent()) {
            return this.terrain.getFineWaterDepth(d, c, b);
        }
        if (this.member4707 !== null && this.member4707.isLODCurrent()) {
            this.member4707.getFineWaterDepth(d, c, b);
        }
        return -1;
    }

    getTileLink(d: number, c: number, b: number) {
        if (this.terrain !== null && this.terrain.isLODCurrent()) {
            return this.terrain.getTileLink(d, c, b);
        }
        if (this.member4707 !== null && this.member4707.isLODCurrent()) {
            this.member4707.getTileLink(d, c, b);
        }
        return -1;
    }

    getHeightMap(b: number) {
        if (this.terrain !== null && this.terrain.isLODCurrent()) {
            return this.terrain.getHeightMap(b);
        }
        if (this.member4707 !== null && this.member4707.isLODCurrent()) {
            return this.member4707.getHeightMap(b);
        }
        return null;
    }

    member4133(h: number, e: number, c: number, b: number, d: number, g: number) {
        if (this.terrain !== null) {
            this.terrain.member4133(h, e, c, b, d, g);
        }
    }

    member4134(h: number, e: number, c: number, b: number, d: number, g: number) {
        if (this.terrain !== null) {
            this.terrain.member4134(h, e, c, b, d, g);
        }
    }

    getLocationContainer(tileX: number, tileZ: number) {
        if (this.locationContainers === null) {
            return null;
        }
        const tilesPerZone = this.member1644 !== undefined ? MapSquareConstants.member4435 : MapSquareConstants.member4434;
        const b = Math.floor(tileX / tilesPerZone);
        const d = Math.floor(tileZ / tilesPerZone);
        return this.locationContainers[b][d];
    }

    member4737(e: CompositeZone[][][]) {
        if (this.member1644 === undefined) {
            throw new Error('1101 ');
        }
        for (let d = 0; d < MapConstants.LEVELS; d++) {
            for (let c = 0; c < MapConstants.ZONES_PER_SQUARE; c++) {
                for (let b = 0; b < MapConstants.ZONES_PER_SQUARE; b++) {
                    if (!this.member4738(this.member1644.clientCompositeZones[d][c][b], e[d][c][b])) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    member4738(c: CompositeZone | undefined, b: CompositeZone | undefined) {
        if (c === undefined && b === undefined) {
            return true;
        }
        if (c === undefined || b === undefined) {
            return false;
        }
        if (c.level !== b.level || c.zoneX !== b.zoneX || c.zoneZ !== b.zoneZ || c.zoneAngle !== b.zoneAngle) {
            return false;
        }
        return true;
    }

    member4739(e: CompositeZone[][][]) {
        this.member4731();
        this.member4732();
        this.member4733();
        this.member4735();
        this.member4704 = false;
        if (this.member4703 !== null) {
            this.member4703.destroy();
            this.member4703 = null;
        }
        if (this.locationContainers !== null) {
            for (let c = 0; c < MapConstants.ZONES_PER_SQUARE; c++) {
                for (let b = 0; b < MapConstants.ZONES_PER_SQUARE; b++) {
                    for (let d = 0; d < MapConstants.LEVELS; d++) {
                        if (!this.member4738(this.member1644.clientCompositeZones[d][c][b], e[d][c][b])) {
                            if (this.locationContainers[c][b] !== null) {
                                this.locationContainers[c][b].destroy();
                                this.getNode().removeChild(this.locationContainers[c][b].getNode());
                                this.locationContainers[c][b] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.member1644 = this.member4710(e);
        this.setBuiltLOD(LODLevel.NONE);
    }

    member4740(b: CompositeZone | undefined) {
        if (b === undefined) {
            return '';
        } else {
            return b.level + ',' + b.zoneX + ',' + b.zoneZ + ' (' + b.zoneAngle + ')';
        }
    }

    member4710(j: CompositeZone[][][]) {
        const composite: CompositeMap = {
            clientCompositeZones: j,
            squareList: []
        };
        const squareList = composite.squareList;
        const squareIndexLookup: Record<number, number | undefined> = {};
        for (let level = 0; level < MapConstants.LEVELS; level++) {
            for (let zoneX = 0; zoneX < MapConstants.ZONES_PER_SQUARE; zoneX++) {
                for (let zoneZ = 0; zoneZ < MapConstants.ZONES_PER_SQUARE; zoneZ++) {
                    const zone = composite.clientCompositeZones[level][zoneX][zoneZ];
                    if (zone !== undefined) {
                        const squareX = Math.floor(zone.zoneX / MapConstants.ZONES_PER_SQUARE);
                        const squareZ = Math.floor(zone.zoneZ / MapConstants.ZONES_PER_SQUARE);
                        const squareUID = squareX | (squareZ << 16);
                        let squareIndex = squareIndexLookup[squareUID];
                        if (squareIndex === undefined) {
                            squareIndex = squareIndexLookup[squareUID] = squareList.length;
                            squareList.push({
                                squareX,
                                squareZ
                            });
                        }
                        zone.squareIndex = squareIndex;
                    }
                }
            }
        }
        return composite;
    }

    setTerrainImpostor(e: typeof RT7Core, d: number, c: number) {
        const node = new GraphNode();
        this.terrainImpostor = new TerrainImpostor(e, node, this, this.getWorld(), d, c);
        node.setEntity(this.terrainImpostor);
        this.getNode().addChild(node);
    }

    clearTerrainImpostor() {
        if (this.terrainImpostor !== undefined && this.terrainImpostor !== null) {
            this.terrainImpostor.destroy();
            this.terrainImpostor.getNode().removeFromParent();
            this.terrainImpostor = null;
        }
    }
}
