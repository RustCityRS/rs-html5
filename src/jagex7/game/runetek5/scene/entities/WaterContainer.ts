// 858 bootstrap.bzn (module 387)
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
    declare squareX: any;
    declare squareZ: any;
    declare member4512: any;
    declare member4513: BuildWaterMain;
    declare member1566: any[];
    constructor(node, parent, e, squareX, squareZ, i) {
        super();
        this.squareX = undefined;
        this.squareZ = undefined;
        this.member4512 = undefined;
        this.member4513 = undefined;
        this.member1566 = null;
        if (
            node !== undefined &&
            parent !== undefined &&
            e !== undefined &&
            squareX !== undefined &&
            squareZ !== undefined &&
            i !== undefined
        ) {
            this.initEntity(node, parent, e, EntityType.WATERCONTAINER, -1);
            this.squareX = squareX;
            this.squareZ = squareZ;
            this.member4512 = i;
            this.setAABB(
                AABB(
                    new Float32Array([0, 0, 0]),
                    new Float32Array([MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE])
                )
            );
        } else {
            throw new Error('1751 ');
        }
    }
    member4514() {
        return this.member4512;
    }
    getWaterPatches() {
        return this.member1566;
    }
    build(g, rt7Core, u, m) {
        const q = this.member4058();
        const lod = this.getLOD();
        if (lod <= LODLevel.HIGH) {
            if (this.member1566 === null) {
                const heightMap = this.getWorld().getHeightMap();
                const r = heightMap.getHeightMap(
                    0,
                    this.squareX * MapConstants.TILES_PER_SQUARE,
                    this.squareZ * MapConstants.TILES_PER_SQUARE
                );
                if (r !== null) {
                    if (this.member4513 === undefined) {
                        let t = AssetPriority.WATER;
                        if (this.getNode().getVisibilityTestCycle() === g) {
                            t += AssetPriority.member4294;
                        }
                        t += AssetPriority.member4295;
                        this.member4513 = new BuildWaterMain(
                            t,
                            this.squareX,
                            this.squareZ,
                            lod,
                            this.member4512,
                            r,
                            MapConstants.TILES_PER_SQUARE
                        );
                        if (!m.member2913(this.member4513)) {
                            this.member4513 = undefined;
                        }
                        return;
                    }
                    const status = this.member4513.getStatus();
                    if (!status.member2834) {
                        return;
                    }
                    if (!status.member2838) {
                        this.member4513 = undefined;
                        return;
                    }
                    const k = this.member4513.member2868();
                    if (k !== null) {
                        if (this.member1566 !== null) {
                            this.destroy();
                        }
                        this.member1566 = new Array(k.length);
                        for (let i = 0; i < this.member1566.length; i++) {
                            const graphNode = new GraphNode();
                            const waterPatchRenderer = new WaterPatchRenderer({
                                rt7Core: rt7Core,
                                member680: k[i].member2286
                            });
                            this.member1566[i] = new Water(graphNode, this, this.getWorld(), waterPatchRenderer);
                            graphNode.setEntity(this.member1566[i]);
                            this.getNode().addChild(graphNode);
                            const s = waterPatchRenderer.member2274();
                            graphNode.setPositionXYZ(s.origin[0], 0, s.origin[2]);
                        }
                        this.member4513.member2860();
                        this.member4513 = undefined;
                        this.getNode().unionAABBWithChildren(true);
                    }
                }
            }
        } else {
            this.destroy();
        }
        this.member4059(lod);
    }
    destroy() {
        if (this.member1566 !== null) {
            for (let d = 0; d < this.member1566.length; d++) {
                this.member1566[d].destroy();
                this.getNode().removeChild(this.member1566[d].getNode());
            }
            this.member1566 = null;
        }
    }
    member4201(g, e) {
        if (this.member1566 !== null) {
            for (let d = 0; d < this.member1566.length; d++) {
                this.member1566[d].member4201(g, e);
            }
        }
    }
    member4516() {
        return this.member1566 !== null && this.member1566.length > 0;
    }
    member4517(k, o, d) {
        let m = Number.MAX_VALUE;
        let j = undefined;
        if (this.member1566 !== null) {
            for (let h = 0; h < this.member1566.length; h++) {
                const e = this.member1566[h];
                if (e.member2286.member2256 && !e.member2286.member2239) {
                    continue;
                }
                const n = this.member4512[h];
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
        for (let d = 0; d < this.member4512.length; d++) {
            const h = this.member4512[d];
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
    member4519(h) {
        let i = Number.MAX_VALUE;
        let g = undefined;
        for (let d = 0; d < this.member4512.length; d++) {
            const j = this.member4512[d];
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
        for (let d = 0; d < this.member4512.length; d++) {
            if (this.member4512[d].member2281 > e) {
                e = this.member4512[d].member2281;
            }
        }
        return e;
    }
    member4521(h, g) {
        const worldTranslation = this.getNode().getWorldTranslation();
        const heightMap = this.getWorld().getHeightMap();
        return heightMap.getFineWaterDepth(0, h + worldTranslation[0], g + worldTranslation[2]);
    }
}
