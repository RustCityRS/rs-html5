// 858 bootstrap.qr (module 398)
import type { LightSource } from './LightSource';
import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../../assetbuilder/AssetBuilder';
import type { World, WorldMapLighting } from '../World';
import type { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import type { CompositeMap, MapSquare } from './MapSquare';
import type { WaterPatch } from '../../../../graphics/runetek7/water/WaterPatch';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { LODLevel } from '../../lod/LODLevel';
import { mat3 } from '../../../../glMatrix/mat3';
import { ShaderType } from '../../../../graphics/runetek7/materials/shaders/ShaderType';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { BuildTerrainMain } from '../../assetbuilder/jobs/buildterrain/BuildTerrainMain';
import { MapConstants } from '../../../../constants/MapConstants';
import { TerrainPatch } from '../../../../graphics/runetek7/terrain/TerrainPatch';
import { mat4 } from '../../../../glMatrix/mat4';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';

const coordFine = new CoordFine();
const terrainLights = new Array<LightSource>(PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
const e = new PointLightList(undefined, PointLightConstants.MAX_TERRAIN_POINTLIGHTS);

export class Terrain extends Entity {
    readonly squareX: number | undefined;
    readonly squareZ: number | undefined;
    readonly compositeMap: CompositeMap | undefined;
    readonly waterPatches: WaterPatch[] | null;

    terrainWorker: BuildTerrainMain | null = null;
    member4638: number;
    member4639: TerrainPatch[] | null = null;
    member4640: boolean = false;
    heightMap: Float32Array[][] | null = null;
    member4642: Int32Array[][] | undefined;
    underwaterHeightMap: Float32Array[] | null = null;
    member4644: Float32Array[][] | null = null;

    readonly member1611: Float32Array;

    member4181: number = 0;
    member4645: typeof ShaderType.TERRAIN | typeof ShaderType.member405;
    member1612: Float32Array | undefined;

    constructor(
        node: GraphNode,
        parent: MapSquare,
        world: World,
        squareX: number,
        squareZ: number,
        waterPatches: WaterPatch[],
        compositeMap: CompositeMap | undefined
    ) {
        super();
        this.member4638 = LODLevel.NONE;
        this.member1611 = mat3.create();
        this.member4645 = ShaderType.TERRAIN;
        this.member1612 = new Float32Array(4);
        this.initEntity(node, parent, world, EntityType.TERRAIN, -1);
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.compositeMap = compositeMap;
        this.waterPatches = waterPatches;
        this.member1612[3] = -1;
    }

    build(
        visibilityCycle: number,
        rt7Core: typeof RT7Core,
        z: typeof Js5ResourceProvider,
        y: typeof ConfigProvider,
        assetBuilder: typeof AssetBuilder,
        m: number,
        lighting: WorldMapLighting
    ) {
        const builtLod = this.getBuiltLOD();
        const lod = this.getLOD();
        if (lod <= LODLevel.HIGH && builtLod <= LODLevel.HIGH) {
            this.setBuiltLOD(lod);
            return;
        }
        if (lod !== LODLevel.NONE) {
            if (this.terrainWorker === null) {
                let priority = AssetPriority.TERRAIN;
                if (this.getNode().getVisibilityTestCycle() === visibilityCycle) {
                    priority += AssetPriority.member4294;
                }
                if (m <= 1) {
                    priority += AssetPriority.member4295;
                } else if (m <= 3) {
                    priority += AssetPriority.member4296;
                }
                if (!LODLevel.isWorldMapLOD(lod) && lod > builtLod) {
                    priority += AssetPriority.member4297;
                }
                this.terrainWorker = new BuildTerrainMain(
                    priority,
                    this.squareX,
                    this.squareZ,
                    lod,
                    this.compositeMap,
                    this.waterPatches,
                    lighting
                );
                this.member4638 = lod;
                if (!assetBuilder.member2913(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const status = this.terrainWorker.getStatus();
            if (!status.completed) {
                return;
            } else if (!status.successful) {
                this.terrainWorker = null;
                return;
            }
            const o = this.terrainWorker.getResult();
            if (o !== null) {
                this.destroy();
                this.member4639 = new Array(MapConstants.LEVELS);
                this.heightMap = new Array(MapConstants.LEVELS);
                this.member4644 = new Array(MapConstants.LEVELS);
                for (let level = 0; level < MapConstants.LEVELS; level++) {
                    if (o[level] !== undefined) {
                        this.member4639[level] = new TerrainPatch({
                            rt7Core: rt7Core,
                            member680: o[level].member1607
                        });
                        this.member4639[level].incRefCount();
                        this.heightMap[level] = o[level].tileHeights;
                        if (level === 0) {
                            this.underwaterHeightMap = o[level].tileUnderwaterHeights;
                        }
                        this.member4644[level] = o[level].tileLinks;
                    } else {
                        const g = new Array<Float32Array>(MapConstants.TILES_PER_SQUARE + 2);
                        this.heightMap[level] = g;
                        if (level === 0) {
                            this.underwaterHeightMap = new Array(MapConstants.TILES_PER_SQUARE + 2);
                        }
                        for (let u = 0; u < MapConstants.TILES_PER_SQUARE + 2; u++) {
                            g[u] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                            if (level === 0) {
                                this.underwaterHeightMap[u] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                            }
                        }
                        if (level > 0) {
                            for (let u = 0; u < MapConstants.TILES_PER_SQUARE; u++) {
                                for (let j = 0; j < MapConstants.TILES_PER_SQUARE; j++) {
                                    g[u + 1][j + 1] = this.member4646(level - 1, u, j, true) + 240 * 4;
                                }
                            }
                        }
                    }
                }
            } else {
                this.member4640 = true;
            }
            this.terrainWorker.destroyResources();
            this.terrainWorker = null;
            this.member4181 = Date.now();
            if (this.member4638 !== lod) {
                return;
            }
        } else {
            this.destroy();
        }
        this.setBuiltLOD(lod);
    }

    member4647(g: boolean) {
        this.member4645 = g === true ? ShaderType.member405 : ShaderType.TERRAIN;
    }

    member4648() {
        if (this.member1612 !== undefined) {
            this.member1612[3] = 0;
        }
    }

    destroy() {
        if (this.member4639 !== null) {
            for (let g = 0; g < MapConstants.LEVELS; g++) {
                if (this.member4639[g] !== undefined) {
                    this.member4639[g].decRefCount();
                }
            }
            this.member4639 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.member4644 = null;
    }

    member3408(g: number, i: Float32Array, j: Float32Array, k: Float32Array, h: number) {
        if (this.member4074(g)) {
            if (this.member4639 === null) {
                this.member4076(false);
                return;
            }
            if (this.member1612 !== undefined && this.member1612[3] < 0) {
                this.member1612[3] = (Date.now() - this.member4181) / 1000 - 1;
                if (this.member1612[3] >= 0) {
                    this.member1612 = undefined;
                }
            }
            mat4.member334(i, this.member1611);
            this.member4073();
            this.member4076(true);
        } else if (!this.member4075()) {
            return;
        }
        this.member4078(true);
    }

    gatherDrawCommands(i: DrawableQueueManager, z: ViewTransforms, x: Float32Array, v: number, u: number) {
        const effectState = EffectManager.getEffectState();
        const world = this.getWorld();
        let t: number = world.getLevelCount();
        const q = world.getFocusLevel();
        const j = world.getWorldOrigin();
        const r = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const y = !r && effect.isEnabled();
        if (
            this.getBuiltLOD() >= LODLevel.LOW ||
            this.squareX < j[0] - 1 ||
            this.squareX > j[0] + 1 ||
            this.squareZ < j[1] - 1 ||
            this.squareZ > j[1] + 1
        ) {
            t = 0;
        }
        for (let level = 0; level < MapConstants.LEVELS; level++) {
            if (this.member4639[level] !== undefined) {
                const B = new PointLightList(undefined, PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
                if (y) {
                    coordFine.level = level;
                    const m = world.collectPointLights(coordFine, terrainLights, true);
                    if (m > 0) {
                        for (let k = 0; k < m; k++) {
                            const o = terrainLights[k];
                            o.update(v, false);
                            B.member3618(o);
                        }
                    }
                    effect.member990(B);
                }
                let A = undefined;
                if (!r && level > t) {
                    A = 0;
                }
                this.member4639[level].gatherDrawCommands(i, B, z, x, this.member1611, this.member1612, level > q, A, this.member4645);
            }
        }
        if (y) {
            effect.member991();
        }
    }

    mainDraw(k: ViewTransforms, z: Float32Array, y: number, x: number) {
        const effectState = EffectManager.getEffectState();
        const world = this.getWorld();
        let t: number = world.getLevelCount();
        const u = world.getFocusLevel();
        const n = world.getWorldOrigin();
        const j = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const o = !j && effect.isEnabled();
        if (
            this.getBuiltLOD() >= LODLevel.LOW ||
            this.squareX < n[0] - 1 ||
            this.squareX > n[0] + 1 ||
            this.squareZ < n[1] - 1 ||
            this.squareZ > n[1] + 1
        ) {
            t = 0;
        }
        for (let level = 0; level < MapConstants.LEVELS; level++) {
            if (this.member4639[level] !== undefined) {
                if (o) {
                    coordFine.level = level;
                    e.member3619();
                    const r = world.collectPointLights(coordFine, terrainLights, true);
                    if (r > 0) {
                        for (let m = 0; m < r; m++) {
                            const v = terrainLights[m];
                            v.update(y, false);
                            e.member3618(v);
                        }
                    }
                    effect.member990(e);
                }
                let s = undefined;
                if (!j && level > t) {
                    s = 0;
                }
                this.member4639[level].member1630(k, z, this.member1611, this.member1612, level > u, s, this.member4645);
            }
        }
        if (o) {
            effect.member991();
        }
    }

    member4073() {
        if (this.member1612 !== undefined && this.member1612[3] < 0) {
            this.member4072(DrawableSortFlags.FLAG_ALPHA_FIRST);
        } else {
            this.member4072(DrawableSortFlags.FLAG_OPAQUE);
        }
    }

    member4201(i: ViewTransforms, h: Float32Array, k: number) {
        if (this.member4639 !== null) {
            mat4.member334(h, this.member1611);
            let j = k;
            let g = k;
            if (k === undefined) {
                j = 0;
                g = MapConstants.LEVELS - 1;
            }
            for (k = j; k <= g; k++) {
                if (this.member4639[k] !== undefined) {
                    this.member4639[k].member1630(i, h, this.member1611, undefined, false, undefined, ShaderType.TERRAIN);
                }
            }
        }
    }

    member4133(h: number, g: number, q: number, i: number, k: number, n: number) {
        if (n === 0) {
            return;
        }
        if (this.member4642 === undefined) {
            this.member4642 = new Array(MapConstants.LEVELS);
        }
        let m = this.member4642[h];
        if (m === undefined) {
            m = new Array(MapConstants.TILES_PER_SQUARE);
            this.member4642[h] = m;
            for (let o: number = 0; o < MapConstants.TILES_PER_SQUARE; o++) {
                m[o] = new Int32Array(MapConstants.TILES_PER_SQUARE);
                for (let j: number = 0; j < MapConstants.TILES_PER_SQUARE; j++) {
                    m[o][j] = 0;
                }
            }
        }
        for (let o: number = g; o < g + i && o < MapConstants.TILES_PER_SQUARE; o++) {
            for (let j: number = q; j < q + k && j < MapConstants.TILES_PER_SQUARE; j++) {
                m[o][j] += n;
            }
        }
    }

    member4134(h: number, g: number, q: number, i: number, k: number, n: number) {
        if (n === 0) {
            return;
        }
        if (this.member4642 === undefined) {
            this.member4642 = new Array(MapConstants.LEVELS);
        }
        let m = this.member4642[h];
        if (m === undefined) {
            m = new Array(MapConstants.TILES_PER_SQUARE);
            this.member4642[h] = m;
            for (let o: number = 0; o < MapConstants.TILES_PER_SQUARE; o++) {
                m[o] = new Int32Array(MapConstants.TILES_PER_SQUARE);
                for (let j: number = 0; j < MapConstants.TILES_PER_SQUARE; j++) {
                    m[o][j] = 0;
                }
            }
        }
        for (let o: number = g; o < g + i && o < MapConstants.TILES_PER_SQUARE; o++) {
            for (let j: number = q; j < q + k && j < MapConstants.TILES_PER_SQUARE; j++) {
                m[o][j] -= n;
            }
        }
    }

    member4646(m: number, k: number, j: number, i: boolean, h?: boolean) {
        if (this.member4640) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[m] === undefined) {
            return -1;
        } else {
            let g: number;
            if (i && m === 0) {
                g = this.underwaterHeightMap[k + 1][j + 1];
                if (h) {
                    return g + this.member4651(m, k, j);
                }
            } else {
                g = this.heightMap[m][k + 1][j + 1];
                if (h) {
                    return g + this.member4651(m, k, j);
                }
            }
            return g;
        }
    }

    member4650() {
        return this.member4640;
    }

    member4651(j: number, i: number, g: number) {
        const h = this.member4642 && this.member4642[j];
        if (h !== undefined) {
            return h[Math.max(0, Math.min(MapConstants.TILES_PER_SQUARE - 1, i))][
                Math.max(0, Math.min(MapConstants.TILES_PER_SQUARE - 1, g))
            ];
        }
        return 0;
    }

    member4086(h: number, m: number, k: number, v: boolean, t: boolean) {
        if (this.member4640) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[h] === undefined) {
            return -1;
        } else {
            const q = MapConstants.FINE_PER_TILE;
            const g = Math.floor(m / q) + 1;
            const u = Math.floor(k / q) + 1;
            const j = m & (q - 1);
            const i = k & (q - 1);
            let r: Float32Array[] | null;
            if (v && h === 0) {
                r = this.underwaterHeightMap;
            } else {
                r = this.heightMap[h];
            }
            let o = r[g][u];
            if (j !== 0) {
                o = (o * (q - j) + r[g + 1][u] * j) / q;
            }
            if (i === 0) {
                if (t) {
                    return o + this.member4651(h, g - 1, u - 1);
                }
                return o;
            }
            let n = r[g][u + 1];
            if (j !== 0) {
                n = (n * (q - j) + r[g + 1][u + 1] * j) / q;
            }
            let s = (o * (q - i) + n * i) / q;
            if (t) {
                s += this.member4651(h, g - 1, u - 1);
            }
            return s;
        }
    }

    getFineWaterDepth(level: number, x: number, z: number) {
        if (this.member4640) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[level] === undefined) {
            return -1;
        } else {
            const finePerTile = MapConstants.FINE_PER_TILE;
            const gridX = Math.floor(x / finePerTile) + 1;
            const gridZ = Math.floor(z / finePerTile) + 1;
            const localX = x & (finePerTile - 1);
            const localZ = z & (finePerTile - 1);
            const tileUnderwaterHeights = this.underwaterHeightMap;
            const tileHeights = this.heightMap[level];
            const h =
                ((tileUnderwaterHeights[gridX][gridZ] - tileHeights[gridX][gridZ]) * (finePerTile - localX) +
                    (tileUnderwaterHeights[gridX + 1][gridZ] - tileHeights[gridX + 1][gridZ]) * localX) /
                finePerTile;
            const v =
                ((tileUnderwaterHeights[gridX][gridZ + 1] - tileHeights[gridX][gridZ + 1]) * (finePerTile - localX) +
                    (tileUnderwaterHeights[gridX + 1][gridZ + 1] - tileHeights[gridX + 1][gridZ + 1]) * localX) /
                finePerTile;
            return (h * (finePerTile - localZ) + v * localZ) / finePerTile;
        }
    }

    getTileLink(i: number, h: number, g: number) {
        if (this.member4644 === null || this.member4644[i] === undefined) {
            return -1;
        } else {
            return this.member4644[i][h + 1][g + 1];
        }
    }

    getHeightMap(g: number) {
        if (this.heightMap === null || this.heightMap[g] === undefined) {
            return null;
        } else {
            return this.heightMap[g];
        }
    }
}
