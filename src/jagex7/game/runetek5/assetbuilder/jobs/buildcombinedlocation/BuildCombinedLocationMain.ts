// 858 bootstrap.cbv (module 376)
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { AssetJob2 } from '../../AssetJob2';
import { WorkerJobType2 } from '../../WorkerJobType2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { MapConstants } from '../../../../../constants/MapConstants';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';
import { Packet } from '../../../../../bytepacking/Packet';
import { AABB } from '../../../../../math/primitives/AABB';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { LODLevel } from '../../../lod/LODLevel';
const coordFine = new CoordFine();
const c = new Array(PointLightConstants.MAX_MODEL_POINTLIGHTS);
interface LocationSound {
    member2557?: number;
    member2558?: Float32Array;
    member2522?: number;
    member2523?: number;
    member2526?: number;
    member2527?: number;
    member2528?: number;
    member2559?: number;
    member2560?: number;
    member2561?: number;
    member2562?: number;
    member2563?: number;
}

interface RandomLocationSound {
    bgsound_random?: Uint32Array;
    bgsound_mindelay?: number;
    bgsound_maxdelay?: number;
    member2558?: Float32Array;
    member2522?: number;
    member2523?: number;
    member2526?: number;
    member2527?: number;
    member2528?: number;
    member2559?: number;
    member2560?: number;
    member2561?: number;
    member2562?: number;
    member2563?: number;
}

interface BuiltLocation {
    member2079?: number;
    level?: number;
    member2496?: number;
    member2511?: number;
    aabb?: ReturnType<typeof AABB>;
    member2565?: Float32Array;
    active?: boolean;
    type?: number;
    tileX$0?: number;
    tileZ$0?: number;
    shape?: number;
    angle?: number;
    member2510?: boolean;
    member2507?: number;
    member2566?: boolean;
}

export class BuildCombinedLocationMain extends AssetJob2 {
    declare member2493: any;
    declare rt7Core: any;
    declare member4403: any;
    declare member4404: any;
    declare squareX: any;
    declare squareZ: any;
    declare member4405: any;
    declare member4406: Packet;
    constructor(i, h, rt7Core, m, k, squareX, squareZ, j) {
        if (i === undefined || h === undefined || m === undefined || k === undefined) {
            throw new Error('1424 ');
        }
        super(WorkerJobType2.BUILD_COMBINED_LOCATION, AssetWorkerMessage2.BUILD_COMBINED_LOCATION, i);
        this.member2493 = h;
        this.rt7Core = rt7Core;
        this.member4403 = m;
        this.member4404 = k;
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.member4405 = j;
        this.member4406 = undefined;
    }
    member4407() {
        return this.member4406;
    }
    runFirst(e, d) {
        return true;
    }
    serializeForTransfer(packet) {
        packet.p1(this.member2493);
        let G = 0;
        const D = {} as Record<string, any>;
        let F = 0;
        const pos = packet.getPos();
        packet.setPos(pos + 2);
        const world = this.member4403.getWorld();
        const t = world.getHeightMap();
        const g = world.member4082();
        for (let L = 0; L < this.member4404.length; L++) {
            const d = this.member4404[L];
            const I = d.member4408;
            if (d.member4409 === undefined || d.member4409.member2375 === undefined) {
                continue;
            }
            if (d.member4409.member2375.member2107()) {
                continue;
            }
            const n = I.config.getLocWidth(I.angle) * MapConstants.FINE_PER_TILE;
            const e = I.config.getLocLength(I.angle) * MapConstants.FINE_PER_TILE;
            const k = this.squareX * MapConstants.FINE_PER_SQUARE + I.x * MapConstants.FINE_PER_TILE + n / 2;
            const i = this.squareZ * MapConstants.FINE_PER_SQUARE + I.z * MapConstants.FINE_PER_TILE + e / 2;
            const v = this.squareX * MapConstants.TILES_PER_SQUARE + I.x;
            const q = this.squareZ * MapConstants.TILES_PER_SQUARE + I.z;
            let level = I.level;
            if (g.isLinkBelow(v, q)) {
                level++;
            }
            let A = 0;
            if (I.config.member4132(I.shape, !I.member2509)) {
                const E = I.config.member4385(I.shape);
                A = E === 0 ? d.member4409.member2375.getAABB().getMaxPoint()[1] : E;
            }
            packet.p4(I.type);
            packet.p1(I.level);
            packet.p1(level);
            packet.p1(I.x - this.member4403.member4410());
            packet.p1(I.z - this.member4403.member4411());
            const z = I.config.getOffset();
            packet.p2((I.x - this.member4403.member4410()) * MapConstants.FINE_PER_TILE + n / 2 + (z === null ? 0 : z[0]));
            packet.p2(d.height);
            packet.p2(z === null ? 0 : z[1]);
            packet.p2((I.z - this.member4403.member4411()) * MapConstants.FINE_PER_TILE + e / 2 + (z === null ? 0 : z[2]));
            packet.p2(v);
            packet.p2(q);
            packet.p3(k);
            packet.p3(i);
            packet.p2(n);
            packet.p2(e);
            packet.p2(A);
            packet.p1(I.shape);
            packet.p1(I.angle);
            packet.p1(I.member2509 ? 1 : 0);
            const H = I.config.member4373(g, I.level, v, q, I.angle);
            packet.p1(H === undefined ? -1 : H);
            packet.p1(I.config.getActive() || I.config.isFindable() ? 1 : 0);
            packet.p1(I.config.getAnim() ? 1 : 0);
            packet.p1(I.config.member4383(I.shape) ? 1 : 0);
            packet.p1(I.member2515 ? 1 : 0);
            packet.p1(I.config.member4384() ? 1 : 0);
            packet.p1(I.member2517);
            packet.p1(I.config.getHillChangeMode());
            packet.p2(I.config.getHillChangeValue());
            packet.p1(d.member2518 ? 1 : 0);
            if (d.member2371 !== undefined) {
                const u = d.member2371;
                if (u.member2372 !== undefined) {
                    packet.p1(1);
                    packet.p1(u.member2372.length);
                    packet.p1(u.member2372[0].length);
                    for (var B = 0; B < u.member2372.length; B++) {
                        for (var s = 0; s < u.member2372[0].length; s++) {
                            packet.p2(u.member2372[B][s]);
                        }
                    }
                } else {
                    packet.p1(0);
                }
                if (u.member2373 !== undefined) {
                    packet.p1(1);
                    packet.p1(u.member2373.length);
                    packet.p1(u.member2373[0].length);
                    for (var B = 0; B < u.member2373.length; B++) {
                        for (var s = 0; s < u.member2373[0].length; s++) {
                            packet.p2(u.member2373[B][s]);
                        }
                    }
                } else {
                    packet.p1(0);
                }
            } else {
                packet.p2(0);
            }
            packet.p2(I.member2519);
            packet.p1(I.member2520 ? 1 : 0);
            coordFine.level = I.level;
            coordFine.position[0] = k;
            coordFine.position[1] = d.height;
            coordFine.position[2] = i;
            let m = world.member4374(coordFine, c, false);
            if (m === -1) {
                m = 0;
            }
            packet.p1(m);
            for (let h = 0; h < m; h++) {
                packet.p2(c[h].member4414());
            }
            packet.p2(I.config.getLocWidth());
            packet.p2(I.config.getLocLength());
            packet.p2(I.config.getBackgroundSound());
            packet.p1(I.config.member4387());
            packet.p2(I.config.getBackgroundSoundVolume());
            packet.p2(I.config.getBackgroundSoundRange());
            packet.p2(I.config.getBackgroundSoundSize());
            packet.p1(I.config.member4391());
            packet.p2(I.config.member4392());
            packet.p2(I.config.member4393());
            packet.pFloat(I.config.member4394());
            const backgroundSoundRandom = I.config.getBackgroundSoundRandom();
            if (backgroundSoundRandom !== undefined) {
                packet.p1(backgroundSoundRandom.length);
                for (let y = 0; y < backgroundSoundRandom.length; y++) {
                    packet.p2(backgroundSoundRandom[y]);
                }
                packet.p3(I.config.getBackgroundSoundMinDelay());
                packet.p3(I.config.getBackgroundSoundMaxDelay());
                packet.p1(I.config.member4396());
                packet.p1(I.config.member4397());
                packet.p2(I.config.member4398());
                packet.p2(I.config.member4399());
                packet.pFloat(I.config.member4400());
            } else {
                packet.p1(0);
            }
            const C = I.shape | ((I.member2515 ? 1 : 0) << 8) | (I.type << 9);
            if (D[C] === undefined) {
                D[C] = d.member4409.member2375;
                F++;
            }
            G++;
        }
        const J = packet.getPos();
        packet.setPos(pos);
        packet.p2(G);
        packet.setPos(J);
        packet.p2(F);
        for (let K in D) {
            packet.p4(K);
            D[K].serializeToPacket(packet);
        }
    }
    member4214(d) {
        this.serializeForTransfer(d);
        d.setPos(0);
        return new BuildCombinedLocationWorker(d);
    }
    member4215(packet, W) {
        if (this.member4405) {
            this.member4406 = new Packet(W);
            packet.gArrayBuffer(this.member4406.getData(), 0, W);
            packet = this.member4406;
            packet.setPos(0);
        }
        const ac = {} as { member4415: any[]; member4418: any[] };
        const world = this.member4403.getWorld();
        const heightMap = world.getHeightMap();
        const combinedLocations = (ac.member4415 = new Array(packet.g2()));
        for (var af = 0; af < combinedLocations.length; af++) {
            const M = packet.g1() === 1;
            const K = packet.g1() === 1;
            const y = packet.g1() === 1;
            var s = packet.g1() === 1;
            var Z = packet.g2();
            var o = new Uint32Array(Z);
            for (var z = 0; z < Z; z++) {
                o[z] = packet.g2();
            }
            const ab = packet.g2();
            const J = new Array(ab);
            for (var E = 0; E < ab; E++) {
                const S: LocationSound = (J[E] = {});
                S.member2557 = packet.g2();
                var d = new Float32Array(3);
                d[0] = packet.g3();
                d[1] = packet.g3();
                d[2] = packet.g3();
                S.member2558 = d;
                S.member2522 = packet.g2();
                S.member2523 = packet.g2();
                S.member2526 = packet.g2();
                S.member2527 = packet.g2();
                S.member2528 = packet.g2();
                S.member2559 = packet.g1();
                S.member2560 = packet.g1();
                S.member2561 = packet.g2();
                S.member2562 = packet.g2();
                S.member2563 = packet.gFloat();
            }
            const Q = packet.g2();
            const I = new Array(Q);
            for (var E = 0; E < Q; E++) {
                const A: RandomLocationSound = (I[E] = {});
                const r = packet.g1();
                A.bgsound_random = new Uint32Array(r);
                for (let C = 0; C < r; C++) {
                    A.bgsound_random[C] = packet.g2();
                }
                A.bgsound_mindelay = packet.g3();
                A.bgsound_maxdelay = packet.g3();
                var d = new Float32Array(3);
                d[0] = packet.g3();
                d[1] = packet.g3();
                d[2] = packet.g3();
                A.member2558 = d;
                A.member2522 = packet.g2();
                A.member2523 = packet.g2();
                A.member2526 = packet.g2();
                A.member2527 = packet.g2();
                A.member2528 = packet.g2();
                A.member2559 = packet.g1();
                A.member2560 = packet.g1();
                A.member2561 = packet.g2();
                A.member2562 = packet.g2();
                A.member2563 = packet.gFloat();
            }
            const Y = packet.g2();
            const U = new Array(Y);
            for (let n = 0; n < Y; n++) {
                const x: BuiltLocation = (U[n] = {});
                x.member2079 = packet.g4();
                x.level = packet.g1s();
                x.member2496 = packet.g1();
                x.member2511 = packet.g1s();
                if (x.member2511 === -1) {
                    x.member2511 = undefined;
                }
                const q = packet.g2();
                var P = packet.g2();
                var N = packet.g2();
                x.aabb = AABB({
                    serialisedPacket: packet
                });
                const L = new Float32Array(3);
                L[0] = packet.g2();
                L[1] = packet.g2();
                L[2] = packet.g2();
                x.member2565 = L;
                const T = packet.g1();
                const R = packet.g1();
                x.active = packet.g1() === 1;
                if (x.active) {
                    x.type = packet.g4();
                    x.tileX$0 = P;
                    x.tileZ$0 = N;
                    x.shape = packet.g1();
                    x.angle = packet.g1();
                    x.member2510 = packet.g1() === 1;
                    x.member2507 = q;
                }
                x.member2566 = packet.g1() === 1;
                if (q !== 0) {
                    heightMap.member4133(x.member2496, P, N, T, R, q);
                }
            }
            member4416: for (let X = 0; X < U.length; X++) {
                const O = U[X];
                if (O.active) {
                    var ad = O.type;
                    for (let v = 0; v < this.member4404.length; v++) {
                        if (this.member4404[v].member4408.config.member682() === ad) {
                            O.config = this.member4404[v].member4408.config;
                            continue member4416;
                        }
                    }
                }
            }
            const graphNode = new GraphNode();
            this.member4403.getNode().addChild(graphNode);
            var ae = new ModelRT7(
                undefined,
                undefined,
                this.rt7Core,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                packet,
                !this.member4405
            );
            combinedLocations[af] = new CombinedLocation(
                this.rt7Core,
                graphNode,
                this.member4403,
                world,
                M,
                K,
                y,
                s,
                ae,
                J,
                I,
                world.member4417(o),
                this.member4403.member4380(graphNode.getWorldTranslation()),
                U
            );
            graphNode.setEntity(combinedLocations[af]);
        }
        const locations = (ac.member4418 = new Array(packet.g2()));
        for (var af = 0; af < locations.length; af++) {
            const m = packet.g1s();
            let F = packet.g1s();
            if (F === -1) {
                F = undefined;
            }
            var ad = packet.g4();
            var s = packet.g1() === 1;
            const u = packet.g1();
            const t = packet.g1();
            const D = packet.g1() === 1;
            const j = packet.g2();
            const h = packet.g1() === 1;
            var P = packet.g2();
            var N = packet.g2();
            const V = packet.g1();
            var Z = packet.g1();
            var o = new Uint32Array(Z);
            for (var z = 0; z < Z; z++) {
                o[z] = packet.g2();
            }
            const node = new GraphNode();
            var ae = new ModelRT7(
                undefined,
                undefined,
                this.rt7Core,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                packet,
                !this.member4405
            );
            const location = (locations[af] = new Location(
                node,
                this.member4403,
                world,
                m,
                ad,
                u,
                t,
                D,
                s,
                P,
                N,
                P - this.squareX * MapConstants.TILES_PER_SQUARE - this.member4403.member4410(),
                N - this.squareZ * MapConstants.TILES_PER_SQUARE - this.member4403.member4411(),
                F,
                world.member4417(o),
                j,
                h,
                ae
            ));
            location.member4061(LODLevel.MAX);
            location.member4362(V);
            node.setEntity(location);
        }
        return ac;
    }
}
