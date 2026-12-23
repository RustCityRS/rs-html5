// 858 bootstrap.bzn (module 387)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';

import type { AssetBuilder } from '../../assetbuilder/AssetBuilder';
import type { MapSquare } from './MapSquare';
import type { World } from '../World';
import type { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import type { Frustum } from '../../../../math/primitives/Frustum';
import type { WaterPatch } from '../../../../graphics/runetek7/water/WaterPatch';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AABB } from '../../../../math/primitives/AABB';
import { MapConstants } from '../../../../constants/MapConstants';
import { LODLevel } from '../../lod/LODLevel';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { BuildWaterMain } from '../../assetbuilder/jobs/buildwater/BuildWaterMain';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { Water } from './Water';
import { quat4 } from '../../../../glMatrix/quat4';

const c = new Float32Array(3);
const a = [0, 1, 0];

export class WaterContainer extends Entity {
    readonly squareX: number | undefined;
    readonly squareZ: number | undefined;
    readonly patches: WaterPatch[] | undefined;

    buildJob: BuildWaterMain | undefined;
    waterEntities: Water[] | null = null;

    constructor(node: GraphNode, parent: MapSquare, world: World, squareX: number, squareZ: number, waterPatches: WaterPatch[]) {
        super();
        this.initEntity(node, parent, world, EntityType.WATERCONTAINER, -1);
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.patches = waterPatches;
        this.setAABB(
            AABB.acquire(
                new Float32Array([0, 0, 0]),
                new Float32Array([MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE])
            )
        );
    }

    getPatches() {
        return this.patches;
    }

    getWaterPatches() {
        return this.waterEntities;
    }

    build(visibilityCycle: number, rt7Core: typeof RT7Core, u: typeof Js5ResourceProvider, assetBuilder: typeof AssetBuilder) {
        const lod = this.getLOD();
        if (lod <= LODLevel.HIGH) {
            if (this.waterEntities === null) {
                const heightMap = this.getWorld().getHeightMap();
                const tileHeights = heightMap.getHeightMap(
                    0,
                    this.squareX * MapConstants.TILES_PER_SQUARE,
                    this.squareZ * MapConstants.TILES_PER_SQUARE
                );
                if (tileHeights !== null) {
                    if (this.buildJob === undefined) {
                        let priority = AssetPriority.WATER;
                        if (this.getNode().getVisibilityTestCycle() === visibilityCycle) {
                            priority += AssetPriority.member4294;
                        }
                        priority += AssetPriority.member4295;
                        this.buildJob = new BuildWaterMain(
                            priority,
                            this.squareX,
                            this.squareZ,
                            lod,
                            this.patches,
                            tileHeights,
                            MapConstants.TILES_PER_SQUARE
                        );
                        if (!assetBuilder.member2913(this.buildJob)) {
                            this.buildJob = undefined;
                        }
                        return;
                    }
                    const status = this.buildJob.getStatus();
                    if (!status.completed) {
                        return;
                    }
                    if (!status.successful) {
                        this.buildJob = undefined;
                        return;
                    }
                    const builtWater = this.buildJob.getResult();
                    if (builtWater !== null) {
                        if (this.waterEntities !== null) {
                            this.destroy();
                        }
                        this.waterEntities = new Array(builtWater.length);
                        for (let i = 0; i < this.waterEntities.length; i++) {
                            const graphNode = new GraphNode();
                            const waterPatchRenderer = new WaterPatchRenderer({
                                rt7Core: rt7Core,
                                member680: builtWater[i].patchData
                            });
                            this.waterEntities[i] = new Water(graphNode, this, this.getWorld(), waterPatchRenderer);
                            graphNode.setEntity(this.waterEntities[i]);
                            this.getNode().addChild(graphNode);
                            const patch = waterPatchRenderer.getPatch();
                            graphNode.setPositionXYZ(patch.origin[0], 0, patch.origin[2]);
                        }
                        this.buildJob.destroyResources();
                        this.buildJob = undefined;
                        this.getNode().unionAABBWithChildren(true);
                    }
                }
            }
        } else {
            this.destroy();
        }
        this.setBuiltLOD(lod);
    }

    destroy() {
        if (this.waterEntities !== null) {
            for (let d = 0; d < this.waterEntities.length; d++) {
                this.waterEntities[d].destroy();
                this.getNode().removeChild(this.waterEntities[d].getNode());
            }
            this.waterEntities = null;
        }
    }

    member4201(g: ViewTransforms, e: Float32Array) {
        if (this.waterEntities !== null) {
            for (let d = 0; d < this.waterEntities.length; d++) {
                this.waterEntities[d].member4201(g, e);
            }
        }
    }

    member4516() {
        return this.waterEntities !== null && this.waterEntities.length > 0;
    }

    member4517(k: Frustum, o: Float32Array, d: Float32Array) {
        let m = Number.MAX_VALUE;
        let j = undefined;
        if (this.waterEntities !== null) {
            for (let h = 0; h < this.waterEntities.length; h++) {
                const e = this.waterEntities[h];
                if (e.member2286.geometryReady && !e.member2286.hasVisibleSurface) {
                    continue;
                }
                const n = this.patches[h];
                const worldBoundingBox = e.getNode().getWorldBoundingBox();
                if (!k.intersectsBox(worldBoundingBox)) {
                    continue;
                }
                quat4.multiplyVec3(n.rotation, a, c);
                if (Math.abs(c[1]) > 0.95) {
                    const g = worldBoundingBox.member1809(d);
                    if (g < m) {
                        m = g;
                        j = n.origin[1];
                    }
                }
            }
        }
        return [j, m];
    }

    member4518() {
        let g = 0,
            e = 0;
        for (let d = 0; d < this.patches.length; d++) {
            const h = this.patches[d];
            quat4.multiplyVec3(h.rotation, a, c);
            if (Math.abs(c[1]) > 0.95) {
                g += h.origin[1];
                e++;
            }
        }
        if (e > 0) {
            return g / e;
        } else {
            return undefined;
        }
    }

    member4519(h: Float32Array) {
        let i = Number.MAX_VALUE;
        let g = undefined;
        for (let d = 0; d < this.patches.length; d++) {
            const j = this.patches[d];
            quat4.multiplyVec3(j.rotation, a, c);
            if (Math.abs(c[1]) > 0.95) {
                const e = h[1] - j.origin[1];
                if (e > 0 && e < i) {
                    i = e;
                    g = j.origin[1];
                }
            }
        }
        return g;
    }

    member4520() {
        let e = 0;
        for (let d = 0; d < this.patches.length; d++) {
            if (this.patches[d].material.waveAmplitude > e) {
                e = this.patches[d].material.waveAmplitude;
            }
        }
        return e;
    }

    member4521(h: number, g: number) {
        const worldTranslation = this.getNode().getWorldTranslation();
        const heightMap = this.getWorld().getHeightMap();
        return heightMap.getFineWaterDepth(0, h + worldTranslation[0], g + worldTranslation[2]);
    }
}
