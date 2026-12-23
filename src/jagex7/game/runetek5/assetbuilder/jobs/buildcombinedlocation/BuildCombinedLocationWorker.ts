// 858 g.erc, bootstrap.bk (module 202)
import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import type { Packet } from '../../../../../bytepacking/Packet';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { LODLevel } from '../../../lod/LODLevel';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { LocShape } from '../../../config/loctype/LocShape';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { MapConstants } from '../../../../../constants/MapConstants';
import type { BuiltLocation } from './BuildCombinedLocationMain';

const d = { rotation: 0, offsetX: 0, offsetZ: 0 };
const c = quat4.create();
const b = vec3.create();
const a = new Float32Array([0, 1, 0]);

interface LocationBatch {
    level: number;
    heightLevel: number;
    roofRemovalLevel: number;
    primaryTextureAtlasID: number;
    secondaryTextureAtlasID: number;
    hasOpaque: boolean;
    hasBlended: boolean;
    castsShadow: boolean;
    underwater: boolean;
    member2521: number[];
    faceCount: number;
    member2547: LocationBuildRequest[];
    member2553: number;
    member2554: number;
}

interface LocationBuildRequest {
    inRemoveRoofArea?: boolean;
    type?: number;
    level?: number;
    heightLevel?: number;
    member2497?: number;
    member2498?: number;
    member2499?: number;
    centreHeight?: number;
    member2501?: number;
    member2502?: number;
    tileX$0?: number;
    tileZ$0?: number;
    member2242?: number;
    member2243?: number;
    raiseHeight?: number;
    shape?: number;
    angle?: number;
    surface?: boolean;
    underwater?: boolean;
    roofRemovalLevel?: number;
    active?: boolean;
    animated?: boolean;
    castsShadow?: boolean;
    mirror?: boolean;
    member2516?: boolean;
    locationLod?: number;
    hillchange_mode?: number;
    hillchange_value?: number;
    flatFootprint?: boolean;
    contourHeights?: { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] };
    wallWidth?: number;
    offsetDiagonal?: boolean;
    member2521?: number[];
    member2545?: boolean;
}

export class BuildCombinedLocationWorker {
    lod: number;
    member2491: LocationBuildRequest[];
    member2492: ModelRT7[];
    name: string;

    constructor(packet: Packet | AssetTransferBuffer) {
        this.lod = LODLevel.NONE;
        this.member2494(packet);
    }

    member2494(packet: Packet | AssetTransferBuffer) {
        let q: number;

        this.lod = packet.g1();
        const r = packet.g2();
        this.member2491 = new Array(r);
        for (let k = 0; k < r; k++) {
            const t: LocationBuildRequest = (this.member2491[k] = {});
            t.type = packet.g4();
            t.level = packet.g1();
            t.heightLevel = packet.g1();
            t.member2497 = packet.g1();
            t.member2498 = packet.g1();
            t.member2499 = packet.g2s();
            t.centreHeight = packet.g2s();
            t.member2501 = packet.g2s();
            t.member2502 = packet.g2s();
            t.tileX$0 = packet.g2();
            t.tileZ$0 = packet.g2();
            t.member2242 = packet.g2();
            t.member2243 = packet.g2();
            t.raiseHeight = packet.g2();
            t.shape = packet.g1();
            t.angle = packet.g1();
            t.surface = packet.g1() === 1;
            t.underwater = !t.surface;
            t.roofRemovalLevel = packet.g1s();
            if (t.roofRemovalLevel === -1) {
                t.roofRemovalLevel = undefined;
            }
            t.active = packet.g1() === 1;
            t.animated = packet.g1() === 1;
            t.castsShadow = packet.g1() === 1;
            t.mirror = packet.g1() === 1;
            t.member2516 = packet.g1() === 1;
            t.locationLod = packet.g1();
            t.hillchange_mode = packet.g1();
            t.hillchange_value = packet.g2s();
            t.flatFootprint = packet.g1() === 1;
            if (packet.g1() === 1) {
                t.contourHeights = {};
                t.contourHeights.floorHeights = new Array(packet.g1());
                q = packet.g1();
                for (let s = 0; s < t.contourHeights.floorHeights.length; s++) {
                    t.contourHeights.floorHeights[s] = new Int32Array(q);
                    for (let g = 0; g < q; g++) {
                        t.contourHeights.floorHeights[s][g] = packet.g2s();
                    }
                }
            }
            if (packet.g1() === 1) {
                if (t.contourHeights === undefined) {
                    t.contourHeights = {};
                }
                t.contourHeights.ceilingHeights = new Array(packet.g1());
                q = packet.g1();
                for (let s = 0; s < t.contourHeights.ceilingHeights.length; s++) {
                    t.contourHeights.ceilingHeights[s] = new Int32Array(q);
                    for (let g = 0; g < q; g++) {
                        t.contourHeights.ceilingHeights[s][g] = packet.g2s();
                    }
                }
            }
            t.wallWidth = packet.g2();
            t.offsetDiagonal = packet.g1() === 1;
            const n = packet.g1();
            if (n > 0) {
                t.member2521 = new Array(n);
                for (let i = 0; i < n; i++) {
                    t.member2521[i] = packet.g2();
                }
            }
        }
        const o = packet.g2();
        this.member2492 = new Array(o);
        for (let k = 0; k < o; k++) {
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

    member2541() {}

    member2542() {}

    service(_provider?: object, _id?: number) {
        return true;
    }

    member2543(g: LocationBuildRequest) {
        return g.shape | ((g.mirror ? 1 : 0) << 8) | (g.type << 9);
    }

    serializeForTransfer(F: Packet | AssetTransferBuffer) {
        const h: LocationBatch[] = [];
        const D: LocationBuildRequest[] = [];
        for (let E = 0; E < this.member2491.length; E++) {
            const g = this.member2491[E];
            const x = this.member2543(g);
            const y = this.member2492[x];
            if (y === undefined) {
                throw new Error('1784 ');
            }
            const primaryTextureAtlasID = y.getTextureAtlasesInfo().getPrimaryTextureAtlasID();
            const secondaryTextureAtlasID = y.getTextureAtlasesInfo().getSecondaryTextureAtlasID();
            let C = 0;

            const q = y.member2099();
            for (let v = 0; v < q.length; v++) {
                if (q[v].member1937) {
                }
                C += q[v].faceCount;
            }
            g.member2545 = true;
            if (g.animated) {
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
                if (g.castsShadow !== s.castsShadow) {
                    continue;
                }
                if (g.underwater !== s.underwater) {
                    continue;
                }
                if (g.member2521 !== undefined) {
                    const B = new Array<number>(0);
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
                r = true;
                break;
            }
            if (!r) {
                const j = {
                    level: g.level,
                    heightLevel: g.heightLevel,
                    roofRemovalLevel: g.roofRemovalLevel,
                    primaryTextureAtlasID: primaryTextureAtlasID,
                    secondaryTextureAtlasID: secondaryTextureAtlasID,
                    hasOpaque: y.member2122(),
                    hasBlended: y.member2121(),
                    castsShadow: g.castsShadow,
                    underwater: g.underwater,
                    member2521: g.member2521,
                    faceCount: C,
                    member2547: [g],
                    member2553: g.active ? 1 : 0,
                    member2554: g.member2545 ? 0 : 1
                };
                h.push(j);
            }
        }
        this.member2555(h, F);
        this.member2556(D, F);
    }

    member2555(j: LocationBatch[], packet: Packet | AssetTransferBuffer) {
        const pos = packet.getPos();
        packet.setPos(pos + 2);
        let k = 0;
        for (let m = 0; m < j.length; m++) {
            const v = j[m];
            const B = new Array<ModelRT7>(v.member2547.length);
            const i = new Array<BuiltLocation & { width: number; length: number }>(v.member2547.length);
            let s = 0;
            for (let D = 0; D < v.member2547.length; D++) {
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
                LocShape.getPlacement(g.shape, g.angle, g.wallWidth, g.offsetDiagonal, d);
                if (d.rotation !== (g.angle * Math.PI) / 2) {
                    modelRT7.rotate(quat4.fromAngleAxis(a, d.rotation, c), true);
                } else if (g.angle !== 0) {
                    modelRT7.zoneAngle(g.angle, true);
                }
                if (g.flatFootprint === false && g.hillchange_mode !== HillChange.member1852 && g.contourHeights !== undefined) {
                    this.member2564(g, modelRT7, 0);
                }
                b[0] = g.member2499 + d.offsetX;
                b[1] = g.centreHeight + g.member2501;
                b[2] = g.member2502 + d.offsetZ;
                modelRT7.translate(b);
                B[D - s] = modelRT7;
                i[D - s] = {
                    member2079: q,
                    level: g.level,
                    heightLevel: g.heightLevel,
                    roofRemovalLevel: g.roofRemovalLevel,
                    raiseHeight: g.raiseHeight,
                    tileX$0: g.tileX$0,
                    tileZ$0: g.tileZ$0,
                    aabb: modelRT7.getAABB().serialize(),
                    translation: vec3.create(b),
                    width: g.member2242 / MapConstants.FINE_PER_TILE,
                    length: g.member2243 / MapConstants.FINE_PER_TILE
                };
                if (g.active) {
                    i[D - s].active = true;
                    i[D - s].type = g.type;
                    i[D - s].shape = g.shape;
                    i[D - s].angle = g.angle;
                    i[D - s].underwater = g.underwater;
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
            packet.p1(v.castsShadow ? 1 : 0);
            packet.p1(v.underwater ? 1 : 0);
            if (v.member2521 !== undefined) {
                packet.p2(v.member2521.length);
                for (let n = 0; n < v.member2521.length; n++) {
                    packet.p2(v.member2521[n]);
                }
            } else {
                packet.p2(0);
            }
            // Preserve the two legacy audio counts in the geometry cache.
            packet.p2(0);
            packet.p2(0);
            packet.p2(i.length);
            for (let y = 0; y < i.length; y++) {
                const t = i[y];
                packet.p4(t.member2079);
                packet.p1(t.level);
                packet.p1(t.heightLevel);
                packet.p1(t.roofRemovalLevel === undefined ? -1 : t.roofRemovalLevel);
                packet.p2(t.raiseHeight);
                packet.p2(t.tileX$0);
                packet.p2(t.tileZ$0);
                t.aabb.serializeToPacket(packet);
                packet.p2(t.translation[0]);
                packet.p2(t.translation[1]);
                packet.p2(t.translation[2]);
                packet.p1(t.width);
                packet.p1(t.length);
                if (t.active) {
                    packet.p1(1);
                    packet.p4(t.type);
                    packet.p1(t.shape);
                    packet.p1(t.angle);
                    packet.p1(t.underwater ? 1 : 0);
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
            for (let D = 0; D < B.length; D++) {
                B[D].destroy();
            }
            r.destroy();
        }
        const z = packet.getPos();
        packet.setPos(pos);
        packet.p2(k);
        packet.setPos(z);
    }

    member2556(j: LocationBuildRequest[], packet: Packet | AssetTransferBuffer) {
        packet.p2(j.length);
        for (let g = 0; g < j.length; g++) {
            const i = j[g];
            let modelRT7 = this.member2492[this.member2543(i)];
            modelRT7 = new ModelRT7(undefined, undefined, undefined, undefined, modelRT7);
            if (i.flatFootprint === false && i.hillchange_mode !== HillChange.member1852 && i.contourHeights !== undefined) {
                this.member2564(i, modelRT7, i.angle);
            }
            packet.p1(i.level);
            packet.p1(i.roofRemovalLevel === undefined ? -1 : i.roofRemovalLevel);
            packet.p4(i.type);
            packet.p1(i.underwater ? 1 : 0);
            packet.p1(i.shape);
            packet.p1(i.angle);
            packet.p1(i.mirror ? 1 : 0);
            packet.p2(i.wallWidth);
            packet.p1(i.offsetDiagonal ? 1 : 0);
            packet.p2(i.tileX$0);
            packet.p2(i.tileZ$0);
            packet.p1(i.locationLod);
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

    member2564(q: LocationBuildRequest, n: ModelRT7, m: number) {
        function j(z: number, y: number) {
            let F: number;

            const D = q.member2242;
            const v = q.member2243;
            if (m === 1) {
                F = z;
                z = y;
                y = -F;
            } else if (m === 2) {
                z = -z;
                y = -y;
            } else if (m === 3) {
                F = z;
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
                return q.contourHeights.floorHeights[s][E] - q.centreHeight;
            }
            let B: number, A: number;
            if (x === 0) {
                B = q.contourHeights.floorHeights[s][E];
                A = q.contourHeights.floorHeights[s][E + 1];
                return (B * (C - u) + A * u) / C - q.centreHeight;
            } else if (u === 0) {
                return (q.contourHeights.floorHeights[s][E] * (C - x) + q.contourHeights.floorHeights[s + 1][E] * x) / C - q.centreHeight;
            } else {
                B = (q.contourHeights.floorHeights[s][E] * (C - x) + q.contourHeights.floorHeights[s + 1][E] * x) / C;
                A = (q.contourHeights.floorHeights[s][E + 1] * (C - x) + q.contourHeights.floorHeights[s + 1][E + 1] * x) / C;
                return (B * (C - u) + A * u) / C - q.centreHeight;
            }
        }
        function g(z: number, y: number) {
            let F: number;

            if (q.contourHeights.ceilingHeights === undefined) {
                return undefined;
            }
            const D = q.member2242;
            const v = q.member2243;
            if (m === 1) {
                F = z;
                z = y;
                y = -F;
            } else if (m === 2) {
                z = -z;
                y = -y;
            } else if (m === 3) {
                F = z;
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
                return q.contourHeights.ceilingHeights[s][E] - q.centreHeight;
            }
            let B: number, A: number;
            if (x === 0) {
                B = q.contourHeights.ceilingHeights[s][E];
                A = q.contourHeights.ceilingHeights[s][E + 1];
                return (B * (C - u) + A * u) / C - q.centreHeight;
            } else if (u === 0) {
                return (
                    (q.contourHeights.ceilingHeights[s][E] * (C - x) + q.contourHeights.ceilingHeights[s + 1][E] * x) / C - q.centreHeight
                );
            } else {
                B = (q.contourHeights.ceilingHeights[s][E] * (C - x) + q.contourHeights.ceilingHeights[s + 1][E] * x) / C;
                A = (q.contourHeights.ceilingHeights[s][E + 1] * (C - x) + q.contourHeights.ceilingHeights[s + 1][E + 1] * x) / C;
                return (B * (C - u) + A * u) / C - q.centreHeight;
            }
        }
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
        for (const g in this.member2492) {
            const h = this.member2492[g];
            if (h !== undefined) {
                h.destroy();
            }
        }
    }
}
