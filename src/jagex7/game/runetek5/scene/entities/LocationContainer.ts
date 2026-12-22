// 858 bootstrap.bft (module 383)
import { LODLevel } from '../../lod/LODLevel';
import { LocationAssetPriority } from '../../assetbuilder/LocationAssetPriority';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AABB } from '../../../../math/primitives/AABB';
import { MapConstants } from '../../../../constants/MapConstants';
import { LinkMapConstants } from '../LinkMapConstants';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { Location } from './Location';
import { LocIndoorsOverride } from '../../config/loctype/LocIndoorsOverride';
import { LocShape } from '../../config/loctype/LocShape';
import { BuildMode } from '../BuildMode';
import { BuildCombinedLocationMain } from '../../assetbuilder/jobs/buildcombinedlocation/BuildCombinedLocationMain';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
const LOD_LEVELS = [];
for (let e in LODLevel) {
    const lod = LODLevel[e];
    if (typeof lod === 'number' && lod !== LODLevel.NONE) {
        LOD_LEVELS.push(lod);
    }
}
LOD_LEVELS.sort(function (a, b) {
    return b - a;
});
const getPriorityForLOD = function (lod) {
    switch (lod) {
        case LODLevel.WORLDMAP_MIN:
        case LODLevel.MIN:
            return LocationAssetPriority.LOCATION_MIN;
        case LODLevel.LOW:
            return LocationAssetPriority.LOCATION_LOW;
        case LODLevel.WORLDMAP_MEDIUM:
        case LODLevel.MEDIUM:
            return LocationAssetPriority.LOCATION_MEDIUM;
        case LODLevel.WORLDMAP_HIGH:
        case LODLevel.HIGH:
        case LODLevel.MAX:
            return LocationAssetPriority.LOCATION_HIGH;
        default:
            throw new Error('1155 ' + lod);
    }
};
const n = 0;
const t = 1;
const b = 2;
const h = 3;
let i = 0;
const s = 1;
const m = 3;
const d = new CoordFine();
const g = new Array(PointLightConstants.MAX_MODEL_POINTLIGHTS);
const k = new Float32Array(3);
const c = quat4.create();
export class LocationContainer extends Entity {
    declare squareX: any;
    declare squareZ: any;
    declare tileX$1: any;
    declare tileZ$1: any;
    declare member4440: any;
    declare member4441: any;
    declare member2547: any;
    declare member4442: any[];
    declare member1566: any;
    declare member4443: any[];
    declare member4444: any[];
    declare member4445: any[];
    declare member4446: any[];
    declare member4447: any[];
    declare member4448: any;
    declare member4452: any;
    constructor(node, parent, world, squareX, squareZ, tileX, tileZ, x, u, C, B) {
        super();
        this.squareX = undefined;
        this.squareZ = undefined;
        this.tileX$1 = undefined;
        this.tileZ$1 = undefined;
        this.member4440 = undefined;
        this.member4441 = undefined;
        this.member2547 = undefined;
        this.member4442 = new Array(0);
        this.member1566 = null;
        this.member4443 = new Array(0);
        this.member4444 = new Array(0);
        this.member4445 = new Array(0);
        this.member4446 = new Array(0);
        this.member4447 = new Array(0);
        this.member4448 = {};
        for (let y = 0; y < LOD_LEVELS.length; y++) {
            this.member4448[LOD_LEVELS[y]] = {
                member2547: new Array(0),
                member4449: undefined,
                member4450: n,
                member4451: null,
                member4415: null
            };
        }
        this.member4452 = LODLevel.NONE;
        if (
            node !== undefined &&
            parent !== undefined &&
            world !== undefined &&
            squareX !== undefined &&
            squareZ !== undefined &&
            tileX !== undefined &&
            tileZ !== undefined &&
            x !== undefined &&
            u !== undefined &&
            C !== undefined &&
            B !== undefined
        ) {
            this.initEntity(node, parent, world, EntityType.LOCATIONCONTAINER, -1);
            this.squareX = squareX;
            this.squareZ = squareZ;
            this.tileX$1 = tileX;
            this.tileZ$1 = tileZ;
            this.member4440 = x;
            this.member4441 = u;
            this.member2547 = C;
            this.member1566 = B;
            this.setAABB(
                AABB(
                    new Float32Array([0, 0, 0]),
                    new Float32Array([
                        (this.member4440 - this.tileX$1 + 1) * MapConstants.FINE_PER_TILE,
                        MapConstants.FINE_PER_SQUARE,
                        (this.member4441 - this.tileZ$1 + 1) * MapConstants.FINE_PER_TILE
                    ])
                )
            );
            this.member4453();
        } else {
            throw new Error('1156 ');
        }
    }
    member4410() {
        return this.tileX$1;
    }
    member4411() {
        return this.tileZ$1;
    }
    member4454() {
        return (this.member4440 - this.tileX$1) * MapConstants.FINE_PER_TILE;
    }
    member4455() {
        return this.member4452 === LODLevel.MAX;
    }
    member4453() {
        const y = this.getWorld().member4082();
        for (let v = 0; v < this.member2547.length; v++) {
            const location = this.member2547[v];
            if (!this.member4456(location)) {
                continue;
            }
            if (location.config.member4370()) {
                this.member4442.push(location);
                continue;
            }
            const z = this.member4457(location, y);
            location.member2517 = z;
            const locationContainerInstance = new LocationContainerInstance(
                location,
                location.config.member4373(
                    y,
                    location.level,
                    this.squareX * MapConstants.TILES_PER_SQUARE + location.x,
                    this.squareZ * MapConstants.TILES_PER_SQUARE + location.z,
                    location.angle
                )
            );
            this.member4448[z].member2547.push(locationContainerInstance);
        }
        this.member2547 = undefined;
    }
    member4456(u) {
        if (u === undefined) {
            return false;
        }
        if (u.x < this.tileX$1 || u.x > this.member4440) {
            return false;
        }
        if (u.z < this.tileZ$1 || u.z > this.member4441) {
            return false;
        }
        if (u.config === null) {
            throw new Error('1157 ' + u.type + '1157 ' + this.squareX + '1157 ' + this.squareZ);
        }
        return true;
    }
    member4457(location, G) {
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
                const tileLink = G.getTileLink(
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
    build(v, u, K, H, C, y, I, A) {
        const E = this.member4058();
        const lod = this.getLOD();
        for (let i = 0; i < LOD_LEVELS.length; i++) {
            const priority = LOD_LEVELS[i];
            if (lod <= priority) {
                if (!this.member4463(u, C, y, this.member4448[priority], getPriorityForLOD(priority), priority)) {
                    return;
                }
            } else if (!A) {
                this.member4464(this.member4448[priority], priority);
                if (this.member4452 < priority) {
                    this.member4452 = priority;
                }
            }
        }
        let x = true;
        if (lod === LODLevel.MAX) {
            if (!this.member4465(u, K, H, C, y, I)) {
                x = false;
            }
            if (!this.member4466(this.member4445, u, K, H, C, y, I)) {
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
            this.member4059(lod);
            this.member4452 = lod;
            for (var z = 0; z < LOD_LEVELS.length; z++) {
                const B = LOD_LEVELS[z];
                this.member4468(v, this.member4448[B], B, lod);
            }
            const node = this.getNode();
            const scene = this.getWorld();
            if (lod === LODLevel.MAX) {
                for (var z = 0; z < this.member4447.length; z++) {
                    var J = this.member4447[z].getNode();
                    if (!J.hasParent()) {
                        node.addChild(J);
                        J.visibilityTest2(v, scene.getFrustum(), 0);
                    }
                }
            } else {
                for (var z = 0; z < this.member4447.length; z++) {
                    var J = this.member4447[z].getNode();
                    if (J.hasParent()) {
                        J.removeFromParent();
                    }
                }
            }
            this.getNode().unionAABBWithChildren(true);
        }
    }
    member4465(v, D, B, A, y, C) {
        let x = true;
        for (let z = 0; z < this.member4447.length; z++) {
            const u = this.member4447[z];
            u.build(v, D, B, A, y, C);
            if (u.member4058() !== LODLevel.MAX) {
                x = false;
            }
        }
        return x;
    }
    member4467(u, E, C, A, y, D) {
        if (this.member4444.length === 0 && this.member4442.length > 0) {
            for (let z = 0; z < this.member4442.length; z++) {
                const B = this.member4442[z];
                const graphNode = new GraphNode();
                const v = new Location(
                    graphNode,
                    this,
                    this.getWorld(),
                    B.level,
                    B.type,
                    B.shape,
                    B.angle,
                    B.member2515,
                    !B.member2509,
                    this.squareX * MapConstants.TILES_PER_SQUARE + B.x,
                    this.squareZ * MapConstants.TILES_PER_SQUARE + B.z,
                    B.x - this.tileX$1,
                    B.z - this.tileZ$1,
                    B.member2511,
                    undefined,
                    B.member2519,
                    B.member2520
                );
                graphNode.setEntity(v);
                this.member4444.push(v);
                this.getNode().addChild(graphNode);
                v.member4061(LODLevel.MAX);
            }
        }
        return this.member4466(this.member4444, u, E, C, A, y, D);
    }
    member4466(E, u, D, B, z, x, C) {
        let v = true;
        for (let y = 0; y < E.length; y++) {
            const A = E[y];
            A.build(u, D, B, z, x, C);
            if (A.member4058() !== LODLevel.MAX) {
                v = false;
            }
        }
        return v;
    }
    getLODForDistance(location, z) {
        let lod;
        const minimumLODLevelOverride = location.config.getMinimumLODLevelOverride();
        const indoorsOverride = location.config.getIndoorsOverride();
        const shape = location.shape;
        if (minimumLODLevelOverride !== -1) {
            lod = minimumLODLevelOverride;
        } else if (indoorsOverride === LocIndoorsOverride.member4436) {
            lod = LODLevel.MAX;
        } else if (LocShape.isWall(shape)) {
            lod = LODLevel.LOW;
        } else if (z && indoorsOverride !== LocIndoorsOverride.member4437) {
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
    member4468(x, y, v, z) {
        if (y.member4415 !== null) {
            for (var u = 0; u < y.member4415.length; u++) {
                y.member4415[u].member4059(z);
            }
            if (z === LODLevel.MAX) {
                for (var u = 0; u < y.member4415.length; u++) {
                    y.member4415[u].member4191();
                }
            } else {
                for (var u = 0; u < y.member4415.length; u++) {
                    y.member4415[u].member4192();
                }
            }
        }
    }
    member4463(N, T, Q, P, J, priority) {
        if (P.member2547.length === 0) {
            return true;
        }
        const world = this.getWorld();
        if (P.member4415 === null) {
            if (this.getWorld().member4472() === BuildMode.NORMAL) {
                var O = world.member4473();
                const x = 'lc_' + priority + '_' + this.squareX + '_' + this.squareZ + '_' + this.tileX$1 + '_' + this.tileZ$1;
                if (P.member4450 === n && i < m) {
                    i++;
                    O.member4474(
                        x,
                        function (V, W) {
                            P.member4451 = W;
                            P.member4450 = h;
                            i--;
                        },
                        function (V) {
                            P.member4451 = undefined;
                            P.member4450 = b;
                            i--;
                        }
                    );
                    P.member4450 = t;
                }
                if (P.member4451 === null) {
                    return false;
                }
                if (P.member4450 === h) {
                    try {
                        P.member4449 = new BuildCombinedLocationMain(J, priority, N, this, P.member2547, this.squareX, this.squareZ, false);
                        var M = P.member4449.member4215(P.member4451);
                        P.member4449.member4219(AssetJobResult.member4202, M);
                    } catch (area) {
                        P.member4449 = undefined;
                        P.member4451 = undefined;
                        P.member4450 = b;
                        O.member4475(x);
                    }
                }
            }
            if (P.member4449 === undefined) {
                const G = J;
                const heightMap = world.getHeightMap();
                const y = world.member4082();
                let D = true;
                let K = true;
                member4476: for (var U = 0; U < P.member2547.length; U++) {
                    var u = P.member2547[U];
                    const L = u.member4408;
                    if (u.member4409 === null) {
                        const H = L.config.member4376(Q, G, L.shape, L.angle, L.member2515, undefined, false);
                        if (H !== null) {
                            u.member4409 = H;
                            if (H !== undefined) {
                                H.member2375.incRefCount();
                                u.member4461 = H.member2375.getAABB().getMaxPoint()[1];
                            }
                        } else {
                            D = false;
                        }
                    }
                    if (!Q.member4477(G)) {
                        continue;
                    }
                    const F = this.squareX * MapConstants.TILES_PER_SQUARE + L.x;
                    const C = this.squareZ * MapConstants.TILES_PER_SQUARE + L.z;
                    let level = L.level;
                    if (y.isLinkBelow(F, C)) {
                        level++;
                    }
                    if (u.height === undefined) {
                        const height = L.config.member4372(L.config, heightMap, level, F, C, L.angle, L.member2509);
                        if (height !== -1) {
                            u.height = height;
                        } else {
                            K = false;
                        }
                    }
                    const hillChangeMode = L.config.getHillChangeMode();
                    if (u.member2518 === undefined) {
                        if (
                            hillChangeMode === HillChange.FLOOR_SKEW ||
                            hillChangeMode === HillChange.TREE_SKEW ||
                            hillChangeMode === HillChange.ROTATE$1
                        ) {
                            u.member2518 = L.config.member4377(L.config, u.height, heightMap, level, F, C, L.angle, L.member2509);
                        } else {
                            u.member2518 = false;
                        }
                    }
                    if (u.member2371 === undefined && u.member2518 === false && hillChangeMode !== HillChange.member1852) {
                        u.member2371 = L.config.member4378(L.config, heightMap, level, F, C, L.angle, L.member2509);
                        if (u.member2371 === undefined) {
                            K = false;
                        }
                    }
                }
                if (!D || !K) {
                    return false;
                }
                if (!Q.member4477(J)) {
                    return false;
                }
                P.member4449 = new BuildCombinedLocationMain(
                    J,
                    priority,
                    N,
                    this,
                    P.member2547,
                    this.squareX,
                    this.squareZ,
                    this.getWorld().member4472() === BuildMode.NORMAL
                );
                Q.member4478(P.member4449);
                if (P.member4449.member1999()) {
                    P.member4449 = undefined;
                    return false;
                }
            }
            if (!P.member4449.member1999()) {
                return false;
            }
            if (!P.member4449.member4213()) {
                P.member4449 = undefined;
                return false;
            }
            const R = P.member4449.member4407();
            if (R !== undefined) {
                var O = world.member4473();
                O.member4479(
                    'lc_' + priority + '_' + this.squareX + '_' + this.squareZ + '_' + this.tileX$1 + '_' + this.tileZ$1,
                    R.getData()
                );
            }
            var M = P.member4449.member4212();
            P.member4415 = M.member4415;
            for (var U = 0; U < M.member4418.length; U++) {
                this.member4447.push(M.member4418[U]);
            }
            P.member4449 = undefined;
            for (var U = 0; U < P.member2547.length; U++) {
                var u = P.member2547[U];
                u.member4462();
            }
            P.member4451 = undefined;
        }
        return true;
    }
    destroy() {
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            this.member4464(this.member4448[LOD_LEVELS[u]], u);
        }
        this.member4480(this.member4444);
        this.member4480(this.member4445);
        this.member4480(this.member4446);
        this.member4059(LODLevel.NONE);
        this.member4452 = LODLevel.NONE;
    }
    member4464(v, x) {
        if (v.member4415 !== null) {
            for (var u = 0; u < v.member4415.length; u++) {
                const y = v.member4415[u];
                y.destroy();
                this.getNode().removeChild(y.getNode());
            }
            v.member4415 = null;
        }
        for (var u = 0; u < this.member4447.length; u++) {
            if (this.member4447[u].member4363() === x) {
                this.member4447[u].destroy();
                this.member4447.splice(u, 1);
                u--;
            }
        }
        if (v.member4449 !== undefined) {
            v.member4449.cancel();
            v.member4449 = undefined;
        }
        v.member4451 = null;
        v.member4450 = n;
    }
    member4480(v) {
        for (let u = 0; u < v.length; u++) {
            v[u].destroy();
        }
        v.length = 0;
    }
    applyAddLocation(request) {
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
            (tileX % MapConstants.TILES_PER_SQUARE) - this.tileX$1,
            (tileZ % MapConstants.TILES_PER_SQUARE) - this.tileZ$1,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            request,
            request.getCustomisation()
        );
        node.setEntity(location);
        this.member4445.push(location);
        this.getNode().addChild(node);
        location.member4061(LODLevel.MAX);
        this.member4063(1);
        return location;
    }
    applyRemoveLocation(request, u) {
        this.member4484(request, u, true);
        if (this.member4484(request, u, false)) {
            return;
        } else {
            this.member4489(request);
        }
    }
    member4484(z, x, v) {
        for (let u = 0; u < this.member4445.length; u++) {
            const y = this.member4445[u];
            if (y !== x && this.doesRequestMatchLocation(z, y)) {
                if (v && !y.member4364()) {
                    continue;
                }
                y.destroy();
                this.getNode().removeChild(y.getNode());
                this.member4445.splice(u, 1);
                return true;
            }
        }
        return false;
    }
    member4489(y) {
        const v = y.getType();
        let location;
        for (var u = 0; u < this.member4444.length; u++) {
            location = this.member4444[u];
            if (!location.isHidden() && (v === -1 || v === location.getID()) && this.doesRequestMatchLocation(y, location)) {
                location.hide();
                return true;
            }
        }
        for (var u = 0; u < this.member4446.length; u++) {
            location = this.member4446[u];
            if (!location.isHidden() && (v === -1 || v === location.getID()) && this.doesRequestMatchLocation(y, location)) {
                location.hide();
                return true;
            }
        }
        for (var u = 0; u < this.member4447.length; u++) {
            location = this.member4447[u];
            if (!location.isHidden() && (v === -1 || v === location.getID()) && this.doesRequestMatchLocation(y, location)) {
                location.hide();
                return true;
            }
        }
        for (var u = LOD_LEVELS.length - 1; u >= 0; u--) {
            if (this.member4491(y, this.member4448[LOD_LEVELS[u]])) {
                return true;
            }
        }
        return false;
    }
    member4491(y, x) {
        if (x.member4415 !== null) {
            for (let u = 0; u < x.member4415.length; u++) {
                const v = x.member4415[u].member4187(y.getType(), y.getLevel(), y.getTileX(), y.getTileZ(), y.getShape());
                if (v) {
                    return true;
                }
            }
        }
        return false;
    }
    member4483(z) {
        const v = z.getType();
        let y;
        for (var u = 0; u < this.member4444.length; u++) {
            y = this.member4444[u];
            if (y.isHidden() && v === y.getID() && this.doesRequestMatchLocation(z, y)) {
                y.unhide();
                return y;
            }
        }
        for (var u = 0; u < this.member4446.length; u++) {
            y = this.member4446[u];
            if (y.isHidden() && v === y.getID() && this.doesRequestMatchLocation(z, y)) {
                y.unhide();
                return y;
            }
        }
        for (var u = 0; u < this.member4447.length; u++) {
            y = this.member4447[u];
            if (y.isHidden() && v === y.getID() && this.doesRequestMatchLocation(z, y)) {
                y.unhide();
                return y;
            }
        }
        for (var u = LOD_LEVELS.length - 1; u >= 0; u--) {
            const x = this.member4492(z, this.member4448[LOD_LEVELS[u]]);
            if (x !== undefined) {
                return x;
            }
        }
        return undefined;
    }
    member4492(y, v) {
        if (v.member4415 !== null) {
            for (let u = 0; u < v.member4415.length; u++) {
                const x = v.member4415[u].member4188(y.getType(), y.getLevel(), y.getTileX(), y.getTileZ(), y.getShape());
                if (x) {
                    return x;
                }
            }
        }
        return undefined;
    }
    doesRequestMatchLocation(request, location) {
        const coord = location.getCoord();
        return (
            request.getLevel() === location.getLevel() &&
            request.getTileX() === coord.x &&
            request.getTileZ() === coord.z &&
            request.getShape() === location.getShape()
        );
    }
    member4493(v, x) {
        this.member4494(v, x);
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            this.member4495(v, x, this.member4448[LOD_LEVELS[u]]);
        }
    }
    member4494(v, y) {
        for (var u = 0; u < this.member4445.length; u++) {
            const x = this.member4445[u];
            x.getNode().getTranslation(k);
            if (k[0] >= v.position[0] && k[0] <= y.position[0] && k[2] >= v.position[2] && k[2] <= y.position[2]) {
                x.destroy();
                this.getNode().removeChild(x.getNode());
                this.member4445.splice(u, 1);
                u--;
            }
        }
        for (var u = 0; u < this.member4447.length; u++) {
            const z = this.member4447[u];
            if (!z.isHidden()) {
                continue;
            }
            z.getNode().getTranslation(k);
            if (k[0] >= v.position[0] && k[0] <= y.position[0] && k[2] >= v.position[2] && k[2] <= y.position[2]) {
                z.unhide();
            }
        }
    }
    member4495(v, x, y) {
        if (y.member4415 !== null) {
            for (let u = 0; u < y.member4415.length; u++) {
                y.member4415[u].member4189(v, x);
            }
        }
    }
    applyAnimateLocation(request) {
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
    findRequestLocation(request) {
        let location = null;
        location = this.findRequestLocationInList(this.member4444, request);
        if (location !== null) {
            return location;
        }
        location = this.findRequestLocationInList(this.member4445, request);
        if (location !== null) {
            return location;
        }
        location = this.findRequestLocationInList(this.member4446, request);
        if (location !== null) {
            return location;
        }
        location = this.findRequestLocationInList(this.member4447, request);
        if (location !== null) {
            return location;
        }
        for (let u = LOD_LEVELS.length - 1; u >= 0; u--) {
            location = this.member4501(this.member4448[LOD_LEVELS[u]], request);
            if (location !== null) {
                return location;
            }
        }
        return null;
    }
    findRequestLocationInList(locations, request) {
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
    member4501(x, y) {
        if (x.member4415 !== null) {
            for (let u = 0; u < x.member4415.length; u++) {
                const v = x.member4415[u].member4190(y.getLevel(), y.getTileX(), y.getTileZ(), y.getShape());
                if (v !== undefined) {
                    return v;
                }
            }
        }
        return null;
    }
    member4380(y) {
        const x = y[0] - this.squareX * MapConstants.FINE_PER_SQUARE;
        const v = y[2] - this.squareZ * MapConstants.FINE_PER_SQUARE;
        for (let u = 0; u < this.member1566.length; u++) {
            k[0] = x - this.member1566[u].origin[0];
            k[1] = 0;
            k[2] = v - this.member1566[u].origin[2];
            quat4.multiplyVec3(quat4.conjugate(this.member1566[u].rotation, c), k);
            if (Math.abs(k[0]) > this.member1566[u].width / 2) {
                continue;
            }
            if (Math.abs(k[2]) > this.member1566[u].length / 2) {
                continue;
            }
            return this.member1566[u];
        }
        return undefined;
    }
    member4502() {
        const heightMap = this.getWorld().getHeightMap();
        for (let x = 0; x < LOD_LEVELS.length; x++) {
            const B = this.member4448[LOD_LEVELS[x]];
            if (B.member4415 === null) {
                continue;
            }
            for (let u = 0; u < B.member2547.length; u++) {
                const v = B.member2547[u];
                const C = v.member4408;
                const A = this.squareX * MapConstants.TILES_PER_SQUARE + C.x;
                const z = this.squareZ * MapConstants.TILES_PER_SQUARE + C.z;
                if (C.config.member4132(C.shape, !C.member2509)) {
                    heightMap.member4133(
                        C.level,
                        A,
                        z,
                        C.config.getLocWidth(C.angle),
                        C.config.getLocLength(C.angle),
                        C.config.member4385(C.shape) === 0 ? v.member4461 : C.config.member4385(C.shape)
                    );
                }
            }
        }
    }
}
class LocationContainerInstance {
    declare member4408: any;
    declare member2511: any;
    declare member4409: any;
    declare member4461: number;
    declare height: any;
    declare member2518: any;
    declare member2371: any;
    declare member2517: number;
    constructor(u, v) {
        this.member4408 = u;
        this.member2511 = v;
        this.member4409 = null;
        this.member4461 = 0;
        this.height = undefined;
        this.member2518 = undefined;
        this.member2371 = undefined;
        this.member2517 = -1;
    }
    member4462() {
        if (this.member4409 !== undefined && this.member4409 !== null) {
            this.member4409.member2375.decRefCount();
        }
        this.member4409 = null;
        this.height = undefined;
        this.member2518 = undefined;
        this.member2371 = undefined;
    }
}
