// 858 g.erc, bootstrap.bk (module 202)
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { LODLevel } from '../../../lod/LODLevel';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { LocShape } from '../../../config/loctype/LocShape';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { MapConstants } from '../../../../../constants/MapConstants';
const d = {} as Record<string, any>;
const c = quat4.create();
const b = vec3.create();
const a = new Float32Array([0, 1, 0]);
interface LocationBuildRequest {
    type?: number;
    level?: number;
    member2496?: number;
    member2497?: number;
    member2498?: number;
    member2499?: number;
    member2500?: number;
    member2501?: number;
    member2502?: number;
    tileX$0?: number;
    tileZ$0?: number;
    member2505?: number;
    member2506?: number;
    member2242?: number;
    member2243?: number;
    member2507?: number;
    shape?: number;
    angle?: number;
    member2509?: boolean;
    member2510?: boolean;
    member2511?: number;
    active?: boolean;
    member2513?: boolean;
    hardShadows$0?: boolean;
    member2515?: boolean;
    member2516?: boolean;
    member2517?: number;
    hillchange_mode?: number;
    hillchange_value?: number;
    member2518?: boolean;
    member2371?: { member2372?: Int32Array[]; member2373?: Int32Array[] };
    member2519?: number;
    member2520?: boolean;
    member2521?: number[];
    member2522?: number;
    member2523?: number;
    bgsound?: number;
    member2525?: number;
    member2526?: number;
    member2527?: number;
    member2528?: number;
    member2529?: number;
    member2530?: number;
    member2531?: number;
    member2532?: number;
    bgsound_random?: Int32Array;
    bgsound_mindelay?: number;
    bgsound_maxdelay?: number;
    member2536?: number;
    member2537?: number;
    member2538?: number;
    member2539?: number;
    member2540?: number;
}

export class BuildCombinedLocationWorker {
    declare member2493: any;
    declare member2491: any[];
    declare member2492: any[];
    declare name: string;
    constructor(g) {
        this.member2493 = LODLevel.NONE;
        this.member2494(g);
    }
    member2494(packet) {
        this.member2493 = packet.g1();
        const r = packet.g2();
        this.member2491 = new Array(r);
        for (var k = 0; k < r; k++) {
            const t: LocationBuildRequest = (this.member2491[k] = {});
            t.type = packet.g4();
            t.level = packet.g1();
            t.member2496 = packet.g1();
            t.member2497 = packet.g1();
            t.member2498 = packet.g1();
            t.member2499 = packet.g2s();
            t.member2500 = packet.g2s();
            t.member2501 = packet.g2s();
            t.member2502 = packet.g2s();
            t.tileX$0 = packet.g2();
            t.tileZ$0 = packet.g2();
            t.member2505 = packet.g3();
            t.member2506 = packet.g3();
            t.member2242 = packet.g2();
            t.member2243 = packet.g2();
            t.member2507 = packet.g2();
            t.shape = packet.g1();
            t.angle = packet.g1();
            t.member2509 = packet.g1() === 1;
            t.member2510 = !t.member2509;
            t.member2511 = packet.g1s();
            if (t.member2511 === -1) {
                t.member2511 = undefined;
            }
            t.active = packet.g1() === 1;
            t.member2513 = packet.g1() === 1;
            t.hardShadows$0 = packet.g1() === 1;
            t.member2515 = packet.g1() === 1;
            t.member2516 = packet.g1() === 1;
            t.member2517 = packet.g1();
            t.hillchange_mode = packet.g1();
            t.hillchange_value = packet.g2s();
            t.member2518 = packet.g1() === 1;
            if (packet.g1() === 1) {
                t.member2371 = {};
                t.member2371.member2372 = new Array(packet.g1());
                var q = packet.g1();
                for (var s = 0; s < t.member2371.member2372.length; s++) {
                    t.member2371.member2372[s] = new Int32Array(q);
                    for (var g = 0; g < q; g++) {
                        t.member2371.member2372[s][g] = packet.g2s();
                    }
                }
            }
            if (packet.g1() === 1) {
                if (t.member2371 === undefined) {
                    t.member2371 = {};
                }
                t.member2371.member2373 = new Array(packet.g1());
                var q = packet.g1();
                for (var s = 0; s < t.member2371.member2373.length; s++) {
                    t.member2371.member2373[s] = new Int32Array(q);
                    for (var g = 0; g < q; g++) {
                        t.member2371.member2373[s][g] = packet.g2s();
                    }
                }
            }
            t.member2519 = packet.g2();
            t.member2520 = packet.g1() === 1;
            const n = packet.g1();
            if (n > 0) {
                t.member2521 = new Array(n);
                for (let i = 0; i < n; i++) {
                    t.member2521[i] = packet.g2();
                }
            }
            t.member2522 = packet.g2();
            t.member2523 = packet.g2();
            t.bgsound = packet.g2();
            t.member2525 = packet.g1();
            t.member2526 = packet.g2();
            t.member2527 = packet.g2();
            t.member2528 = packet.g2();
            t.member2529 = packet.g1();
            t.member2530 = packet.g2();
            t.member2531 = packet.g2();
            t.member2532 = packet.gFloat();
            const m = packet.g1();
            if (m > 0) {
                t.bgsound_random = new Int32Array(m);
                for (let h = 0; h < m; h++) {
                    t.bgsound_random[h] = packet.g2();
                }
                t.bgsound_mindelay = packet.g3();
                t.bgsound_maxdelay = packet.g3();
                t.member2536 = packet.g1();
                t.member2537 = packet.g1();
                t.member2538 = packet.g2();
                t.member2539 = packet.g2();
                t.member2540 = packet.gFloat();
            }
        }
        const o = packet.g2();
        this.member2492 = new Array(o);
        for (var k = 0; k < o; k++) {
            const u = packet.g4();
            this.member2492[u] = new ModelRT7(
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                packet
            );
        }
        this.name = '';
    }
    member2541(i, g, h) {}
    member2542(h, g) {}
    service(h, g) {
        return true;
    }
    member2543(g) {
        return g.shape | ((g.member2515 ? 1 : 0) << 8) | (g.type << 9);
    }
    serializeForTransfer(F) {
        const h = new Array(0);
        const D = new Array(0);
        for (let E = 0; E < this.member2491.length; E++) {
            let g = this.member2491[E];
            const x = this.member2543(g);
            const y = this.member2492[x];
            if (y === undefined) {
                throw new Error('1784 ');
            }
            const primaryTextureAtlasID = y.member2097().getPrimaryTextureAtlasID();
            const secondaryTextureAtlasID = y.member2097().getSecondaryTextureAtlasID();
            let C = 0;
            let o = false;
            const q = y.member2099();
            for (let v = 0; v < q.length; v++) {
                if (q[v].member1937) {
                    o = true;
                }
                C += q[v].faceCount;
            }
            g.member2545 = true;
            if (g.member2513) {
                D.push(g);
                g.member2545 = false;
            }
            let r = false;
            for (let m = 0; m < h.length; m++) {
                const s = h[m];
                if (primaryTextureAtlasID !== -1 && s.primaryTextureAtlasID !== -1 && primaryTextureAtlasID !== s.primaryTextureAtlasID) {
                    continue;
                }
                if (
                    secondaryTextureAtlasID !== -1 &&
                    s.secondaryTextureAtlasID !== -1 &&
                    secondaryTextureAtlasID !== s.secondaryTextureAtlasID
                ) {
                    continue;
                }
                if (g.hardShadows$0 !== s.hardShadows$0) {
                    continue;
                }
                if (g.member2510 !== s.member2510) {
                    continue;
                }
                if (g.member2521 !== undefined) {
                    const B = new Array(0);
                    member2546: for (let t = 0; t < g.member2521.length; t++) {
                        if (s.member2521 !== undefined) {
                            for (let k = 0; k < s.member2521.length; k++) {
                                if (s.member2521[k] === g.member2521[t]) {
                                    continue member2546;
                                }
                            }
                        }
                        B.push(g.member2521[t]);
                    }
                    if (B.length > 0) {
                        if (s.member2521 !== undefined && B.length > PointLightConstants.MAX_MODEL_POINTLIGHTS - s.member2521.length) {
                            continue;
                        }
                        for (let u = 0; u < B.length; u++) {
                            if (s.member2521 === undefined) {
                                s.member2521 = new Array(1);
                                s.member2521[0] = B[u];
                            } else {
                                s.member2521.push(B[u]);
                            }
                        }
                    }
                }
                if ((C + s.faceCount) * 3 > 65535) {
                    continue;
                }
                s.faceCount += C;
                if (s.primaryTextureAtlasID === -1) {
                    s.primaryTextureAtlasID = primaryTextureAtlasID;
                }
                if (s.secondaryTextureAtlasID === -1) {
                    s.secondaryTextureAtlasID = secondaryTextureAtlasID;
                }
                s.member2547.push(g);
                this.member2548(g, s.member2549, s.member2550);
                r = true;
                break;
            }
            if (!r) {
                const A = new Array(0);
                const z = new Array(0);
                this.member2548(g, A, z);
                const j = {
                    level: g.level,
                    member2496: g.member2496,
                    member2511: g.member2511,
                    primaryTextureAtlasID: primaryTextureAtlasID,
                    secondaryTextureAtlasID: secondaryTextureAtlasID,
                    member2551: y.member2122(),
                    member2552: y.member2121(),
                    hardShadows$0: g.hardShadows$0,
                    member2510: g.member2510,
                    member2521: g.member2521,
                    faceCount: C,
                    member2547: [g],
                    member2549: A,
                    member2550: z,
                    member2553: g.active ? 1 : 0,
                    member2554: g.member2545 ? 0 : 1
                };
                h.push(j);
            }
        }
        this.member2555(h, F);
        this.member2556(D, F);
    }
    member2548(h, i, k) {
        if (h.bgsound >= 0) {
            var j = vec3.create();
            j[0] = h.member2505;
            j[1] = h.member2500;
            j[2] = h.member2506;
            const m = {
                member2557: h.bgsound,
                member2558: j,
                member2522: h.member2522,
                member2523: h.member2523,
                member2526: h.member2526,
                member2527: h.member2527,
                member2528: h.member2528,
                member2559: h.member2525,
                member2560: h.member2529,
                member2561: h.member2530,
                member2562: h.member2531,
                member2563: h.member2532
            };
            i.push(m);
        }
        if (h.bgsound_random !== undefined && h.bgsound_random.length > 0) {
            var j = vec3.create();
            j[0] = h.member2505;
            j[1] = h.member2500;
            j[2] = h.member2506;
            const g = {
                bgsound_random: h.bgsound_random,
                bgsound_mindelay: h.bgsound_mindelay,
                bgsound_maxdelay: h.bgsound_maxdelay,
                member2558: j,
                member2522: h.member2522,
                member2523: h.member2523,
                member2526: h.member2526,
                member2527: h.member2527,
                member2528: h.member2528,
                member2559: h.member2525,
                member2560: h.member2537,
                member2561: h.member2538,
                member2562: h.member2539,
                member2563: h.member2540
            };
            k.push(g);
        }
    }
    member2555(j, packet) {
        const pos = packet.getPos();
        packet.setPos(pos + 2);
        let k = 0;
        for (let m = 0; m < j.length; m++) {
            const v = j[m];
            const B = new Array(v.member2547.length);
            const i = new Array(v.member2547.length);
            let s = 0;
            for (var D = 0; D < v.member2547.length; D++) {
                const g = v.member2547[D];
                if (g.member2516) {
                    B.length--;
                    i.length--;
                    s++;
                    continue;
                }
                const A = this.member2492[this.member2543(g)];
                const h = g.level + 1;
                const q =
                    h |
                    (g.member2497 << 3) |
                    (g.member2498 << 9) |
                    (g.angle << 15) |
                    (g.shape << 17) |
                    ((g.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((g.member2545 ? 1 : 0) << 23);
                const modelRT7 = new ModelRT7(undefined, undefined, undefined, undefined, A, undefined, undefined, q);
                LocShape.member2362(g.shape, g.angle, g.member2519, g.member2520, d);
                if (d.member2363 !== (g.angle * Math.PI) / 2) {
                    modelRT7.rotate(quat4.fromAngleAxis(a, d.member2363, c), true);
                } else if (g.angle !== 0) {
                    modelRT7.zoneAngle(g.angle, true);
                }
                if (g.member2518 === false && g.hillchange_mode !== HillChange.member1852 && g.member2371 !== undefined) {
                    this.member2564(g, modelRT7, 0);
                }
                b[0] = g.member2499 + d.member2364;
                b[1] = g.member2500 + g.member2501;
                b[2] = g.member2502 + d.member2365;
                modelRT7.translate(b);
                B[D - s] = modelRT7;
                i[D - s] = {
                    member2079: q,
                    level: g.level,
                    member2496: g.member2496,
                    member2511: g.member2511,
                    member2507: g.member2507,
                    tileX$0: g.tileX$0,
                    tileZ$0: g.tileZ$0,
                    aabb: modelRT7.getAABB().serialize(),
                    member2565: vec3.create(b),
                    width: g.member2242 / MapConstants.FINE_PER_TILE,
                    length: g.member2243 / MapConstants.FINE_PER_TILE
                };
                if (g.active) {
                    i[D - s].active = true;
                    i[D - s].type = g.type;
                    i[D - s].shape = g.shape;
                    i[D - s].angle = g.angle;
                    i[D - s].member2510 = g.member2510;
                }
                if (!g.member2545) {
                    i[D - s].member2566 = true;
                }
            }
            if (B.length === 0) {
                continue;
            }
            const r = new ModelRT7(undefined, undefined, undefined, undefined, undefined, B);
            packet.p1(r.member2122() ? 1 : 0);
            packet.p1(r.member2121() ? 1 : 0);
            packet.p1(v.hardShadows$0 ? 1 : 0);
            packet.p1(v.member2510 ? 1 : 0);
            if (v.member2521 !== undefined) {
                packet.p2(v.member2521.length);
                for (let n = 0; n < v.member2521.length; n++) {
                    packet.p2(v.member2521[n]);
                }
            } else {
                packet.p2(0);
            }
            packet.p2(v.member2549.length);
            for (var x = 0; x < v.member2549.length; x++) {
                var o = v.member2549[x];
                packet.p2(o.member2557);
                packet.p3(o.member2558[0]);
                packet.p3(o.member2558[1]);
                packet.p3(o.member2558[2]);
                packet.p2(o.member2522);
                packet.p2(o.member2523);
                packet.p2(o.member2526);
                packet.p2(o.member2527);
                packet.p2(o.member2528);
                packet.p1(o.member2559);
                packet.p1(o.member2560);
                packet.p2(o.member2561);
                packet.p2(o.member2562);
                packet.pFloat(o.member2563);
            }
            packet.p2(v.member2550.length);
            for (var x = 0; x < v.member2550.length; x++) {
                var o = v.member2550[x];
                packet.p1(o.bgsound_random.length);
                for (let u = 0; u < o.bgsound_random.length; u++) {
                    packet.p2(o.bgsound_random[u]);
                }
                packet.p3(o.bgsound_mindelay);
                packet.p3(o.bgsound_maxdelay);
                packet.p3(o.member2558[0]);
                packet.p3(o.member2558[1]);
                packet.p3(o.member2558[2]);
                packet.p2(o.member2522);
                packet.p2(o.member2523);
                packet.p2(o.member2526);
                packet.p2(o.member2527);
                packet.p2(o.member2528);
                packet.p1(o.member2559);
                packet.p1(o.member2560);
                packet.p2(o.member2561);
                packet.p2(o.member2562);
                packet.pFloat(o.member2563);
            }
            packet.p2(i.length);
            for (let y = 0; y < i.length; y++) {
                const t = i[y];
                packet.p4(t.member2079);
                packet.p1(t.level);
                packet.p1(t.member2496);
                packet.p1(t.member2511 === undefined ? -1 : t.member2511);
                packet.p2(t.member2507);
                packet.p2(t.tileX$0);
                packet.p2(t.tileZ$0);
                t.aabb.serializeToPacket(packet);
                packet.p2(t.member2565[0]);
                packet.p2(t.member2565[1]);
                packet.p2(t.member2565[2]);
                packet.p1(t.width);
                packet.p1(t.length);
                if (t.active) {
                    packet.p1(1);
                    packet.p4(t.type);
                    packet.p1(t.shape);
                    packet.p1(t.angle);
                    packet.p1(t.member2510 ? 1 : 0);
                } else {
                    packet.p1(0);
                }
                if (t.member2566) {
                    packet.p1(1);
                } else {
                    packet.p1(0);
                }
            }
            r.serializeToPacket(packet);
            k++;
            for (var D = 0; D < B.length; D++) {
                B[D].destroy();
            }
            r.destroy();
        }
        const z = packet.getPos();
        packet.setPos(pos);
        packet.p2(k);
        packet.setPos(z);
    }
    member2556(j, packet) {
        packet.p2(j.length);
        for (let g = 0; g < j.length; g++) {
            const i = j[g];
            let modelRT7 = this.member2492[this.member2543(i)];
            modelRT7 = new ModelRT7(undefined, undefined, undefined, undefined, modelRT7);
            if (i.member2518 === false && i.hillchange_mode !== HillChange.member1852 && i.member2371 !== undefined) {
                this.member2564(i, modelRT7, i.angle);
            }
            packet.p1(i.level);
            packet.p1(i.member2511 === undefined ? -1 : i.member2511);
            packet.p4(i.type);
            packet.p1(i.member2510 ? 1 : 0);
            packet.p1(i.shape);
            packet.p1(i.angle);
            packet.p1(i.member2515 ? 1 : 0);
            packet.p2(i.member2519);
            packet.p1(i.member2520 ? 1 : 0);
            packet.p2(i.tileX$0);
            packet.p2(i.tileZ$0);
            packet.p1(i.member2517);
            if (i.member2521 !== undefined) {
                packet.p1(i.member2521.length);
                for (let h = 0; h < i.member2521.length; h++) {
                    packet.p2(i.member2521[h]);
                }
            } else {
                packet.p1(0);
            }
            modelRT7.serializeToPacket(packet);
            modelRT7.destroy();
        }
    }
    member2564(q, n, m) {
        const j = function (z, y) {
            const D = q.member2242;
            const v = q.member2243;
            if (m === 1) {
                var F = z;
                z = y;
                y = -F;
            } else if (m === 2) {
                z = -z;
                y = -y;
            } else if (m === 3) {
                var F = z;
                z = -y;
                y = F;
            }
            z += D / 2;
            if (z < 0) {
                z = 0;
            } else if (z > D) {
                z = D;
            }
            y += v / 2;
            if (y < 0) {
                y = 0;
            } else if (y > v) {
                y = v;
            }
            const C = 512;
            const s = Math.floor(z / C);
            const E = Math.floor(y / C);
            const x = z & (C - 1);
            const u = y & (C - 1);
            if (x === 0 && u === 0) {
                return q.member2371.member2372[s][E] - q.member2500;
            }
            let B, A;
            if (x === 0) {
                B = q.member2371.member2372[s][E];
                A = q.member2371.member2372[s][E + 1];
                return (B * (C - u) + A * u) / C - q.member2500;
            } else if (u === 0) {
                return (q.member2371.member2372[s][E] * (C - x) + q.member2371.member2372[s + 1][E] * x) / C - q.member2500;
            } else {
                B = (q.member2371.member2372[s][E] * (C - x) + q.member2371.member2372[s + 1][E] * x) / C;
                A = (q.member2371.member2372[s][E + 1] * (C - x) + q.member2371.member2372[s + 1][E + 1] * x) / C;
                return (B * (C - u) + A * u) / C - q.member2500;
            }
        };
        const g = function (z, y) {
            if (q.member2371.member2373 === undefined) {
                return undefined;
            }
            const D = q.member2242;
            const v = q.member2243;
            if (m === 1) {
                var F = z;
                z = y;
                y = -F;
            } else if (m === 2) {
                z = -z;
                y = -y;
            } else if (m === 3) {
                var F = z;
                z = -y;
                y = F;
            }
            z += D / 2;
            if (z < 0) {
                z = 0;
            } else if (z > D) {
                z = D;
            }
            y += v / 2;
            if (y < 0) {
                y = 0;
            } else if (y > v) {
                y = v;
            }
            const C = 512;
            const s = Math.floor(z / C);
            const E = Math.floor(y / C);
            const x = z & (C - 1);
            const u = y & (C - 1);
            if (x === 0 && u === 0) {
                return q.member2371.member2373[s][E] - q.member2500;
            }
            let B, A;
            if (x === 0) {
                B = q.member2371.member2373[s][E];
                A = q.member2371.member2373[s][E + 1];
                return (B * (C - u) + A * u) / C - q.member2500;
            } else if (u === 0) {
                return (q.member2371.member2373[s][E] * (C - x) + q.member2371.member2373[s + 1][E] * x) / C - q.member2500;
            } else {
                B = (q.member2371.member2373[s][E] * (C - x) + q.member2371.member2373[s + 1][E] * x) / C;
                A = (q.member2371.member2373[s][E + 1] * (C - x) + q.member2371.member2373[s + 1][E + 1] * x) / C;
                return (B * (C - u) + A * u) / C - q.member2500;
            }
        };
        if (q.hillchange_mode === HillChange.ROTATE$1) {
            const i = (q.hillchange_value & 255) * 4;
            const h = ((q.hillchange_value >> 8) & 255) * 4;
            const r = ((q.hillchange_value >> 16) & 255) << 2;
            const o = ((q.hillchange_value >> 24) & 255) << 2;
            const k = n.member2120(i, h, r, o, j);
            if (k !== undefined) {
                n.transform(k);
            }
        } else {
            n.member1725(q.hillchange_mode, q.hillchange_value, j, g);
        }
    }
    tidyup() {
        for (let g in this.member2492) {
            const h = this.member2492[g];
            if (h !== undefined) {
                h.destroy();
            }
        }
    }
}
