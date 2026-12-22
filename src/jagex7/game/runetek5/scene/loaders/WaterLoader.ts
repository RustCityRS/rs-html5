// 858 bootstrap.bko (module 392)
import { MapConstants } from '../../../../constants/MapConstants';
import { RegionRotate } from '../regions/RegionRotate';
import { WaterPatch } from '../../../../graphics/runetek7/water/WaterPatch';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { mat3 } from '../../../../glMatrix/mat3';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
// The loader keeps the type ID until it has resolved the patch material.
type PendingWaterPatch = ReturnType<typeof WaterPatch> & { member4546?: number };
export function WaterLoader(r) {
    const h = {} as { getWaterPatches: () => any; member3224: () => boolean; load: typeof q; destroy: typeof s };
    const n = new Float32Array(3);
    const c = new Float32Array(3);
    const d = new Float32Array(4);
    const b = [0, 0, 1];
    let i, e;
    let o = undefined;
    let waterPatches = null;
    h.getWaterPatches = function () {
        return waterPatches;
    };
    let m;
    if (r.squareX !== undefined && r.squareZ !== undefined) {
        i = r.squareX;
        e = r.squareZ;
        o = r.member1644;
        if (o !== undefined) {
            m = new Array(o.squareList.length);
        }
    } else {
        throw new Error('1047 ');
    }
    h.member3224 = function () {
        return waterPatches !== null;
    };
    const k = h.member3224;
    const q = function (O, y) {
        let patches = null;
        if (o === undefined) {
            patches = j(O, i, e);
        } else {
            let H = true;
            for (let W = 0; W < o.squareList.length; W++) {
                if (m[W] === undefined) {
                    const I = j(O, o.squareList[W].squareX, o.squareList[W].squareZ);
                    if (I === null) {
                        H = false;
                    } else {
                        m[W] = I;
                    }
                }
            }
            if (!H) {
                return false;
            }
            patches = new Array(0);
            for (let u = 0; u < MapConstants.LEVELS; u++) {
                for (let A = 0; A < MapConstants.ZONES_PER_SQUARE; A++) {
                    for (let z = 0; z < MapConstants.ZONES_PER_SQUARE; z++) {
                        const B = o.clientCompositeZones[u][A][z];
                        if (B !== undefined) {
                            const E = (B.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const L = E + (MapConstants.TILES_PER_ZONE - 1);
                            const C = (B.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const J = C + (MapConstants.TILES_PER_ZONE - 1);
                            const F = m[B.squareIndex];
                            for (let D = 0; D < F.length; D++) {
                                const v = F[D];
                                const Q = Math.floor(v.origin[0] / MapConstants.FINE_PER_TILE);
                                const N = Math.floor(v.origin[2] / MapConstants.FINE_PER_TILE);
                                if (Q >= E && Q <= L && N >= C && N <= J) {
                                    const U = Q % MapConstants.TILES_PER_ZONE;
                                    const T = N % MapConstants.TILES_PER_ZONE;
                                    const M = RegionRotate.regionRotateLocationX(U, T, B.zoneAngle, 1, 1, 0);
                                    const K = RegionRotate.regionRotateLocationZ(U, T, B.zoneAngle, 1, 1, 0);
                                    const S = A * MapConstants.TILES_PER_ZONE + M;
                                    const R = z * MapConstants.TILES_PER_ZONE + K;
                                    const patch: PendingWaterPatch = WaterPatch();
                                    patch.origin = new Float32Array([
                                        S * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2,
                                        v.origin[1],
                                        R * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2
                                    ]);
                                    patch.width = v.width;
                                    patch.length = v.length;
                                    patch.rotation = v.rotation;
                                    patch.depth = v.depth;
                                    patch.member2268 = v.member2268;
                                    patch.member2269 = v.member2269;
                                    patch.member1592 = v.member1592;
                                    patch.member2298 = v.member2298;
                                    patch.member4546 = v.member4546;
                                    patches.push(patch);
                                }
                            }
                        }
                    }
                }
            }
        }
        if (patches === null) {
            return false;
        }
        let G = true;
        for (let x = 0; x < patches.length; x++) {
            const type = y.getConfigType(Js5ConfigGroup.WATERTYPE.groupId, patches[x].member4546);
            if (type === null) {
                G = false;
            } else {
                patches[x].member1591 = type.member4547();
                patches[x].member2281 = type.member4548();
                patches[x].member2290 = type.member4549();
                patches[x].member2283 = type.member4550();
                patches[x].member2282 = type.member4551();
                patches[x].member2291 = type.member4552();
                patches[x].member2292 = type.member4553();
                patches[x].member2246 = type.member4554();
                patches[x].member2279 = type.member4555();
                patches[x].member2294 = type.member4556();
                patches[x].member1372 = type.member1413();
                patches[x].member1928 = type.member4557();
                patches[x].member1673 = type.member4558();
                patches[x].member1674 = type.member4559();
                patches[x].waterColour = type.member4560();
                patches[x].member2295 = type.member4561();
                patches[x].member2299 = type.member4562();
                patches[x].member2293 = type.member4563();
                patches[x].member2296 = type.member4564();
                patches[x].member2248 = type.member4565();
                patches[x].member2249 = type.member4566();
                patches[x].member2270 = type.member4567();
                patches[x].member2250 = type.member4568();
                patches[x].member2251 = type.member4569();
                patches[x].member2271 = type.member4570();
                patches[x].member2252 = type.member4571();
                patches[x].member2253 = type.member4572();
                patches[x].member2272 = type.member4573();
                patches[x].member2254 = type.member4574();
                patches[x].member2273 = type.member4575();
                patches[x].member2255 = type.member4576();
                delete patches[x].member4546;
            }
        }
        if (!G) {
            return false;
        }
        waterPatches = patches;
        return true;
    };
    h.load = q;
    const s = function () {
        waterPatches = null;
        if (m !== undefined) {
            m.length = 0;
        }
    };
    h.destroy = s;
    var j = function (resourceProvider, N, K) {
        const A = N | (K << 7);
        const M = resourceProvider.fileReady(Js5Archive.JS5_MAPS, A, MapFileType.WATER_PATCHES);
        if (M === undefined) {
            return new Array(0);
        } else if (M === false) {
            return null;
        } else {
            const packet = resourceProvider.getFile(Js5Archive.JS5_MAPS, A, MapFileType.WATER_PATCHES, Js5FetchPriority.member841);
            const waterPatchCount = packet.g1();
            const water = new Array(waterPatchCount);
            for (let C = 0; C < waterPatchCount; C++) {
                const xxx = packet.g1s();
                const zzz = packet.g1s();
                const width = packet.g1s();
                const length = packet.g1s();
                let yyy = packet.g2s();
                const rotation = new Float32Array(4);
                const P = mat3.create();
                packet.gFloatArray(n);
                quat4.fromAngleAxis(n, packet.gFloat() * 2 * Math.PI, rotation);
                quat4.normalize(rotation);
                const O = packet.g2();
                let u = packet.g1s() / 50;
                let t = packet.g1s() / 50;
                const type = packet.g2();
                const patch: PendingWaterPatch = (water[C] = WaterPatch());
                patch.origin = new Float32Array([
                    xxx * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2,
                    yyy,
                    zzz * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2
                ]);
                patch.width = width * MapConstants.FINE_PER_TILE;
                patch.length = length * MapConstants.FINE_PER_TILE;
                patch.rotation = rotation;
                patch.depth = O;
                patch.member2268 = u;
                patch.member2269 = t;
                patch.member1592 = 150;
                vec3.set(b, n);
                vec3.set([u, 0, t], c);
                vec3.normalize(c);
                const G = -Math.acos(vec3.dot(n, c));
                vec3.cross(n, c);
                vec3.normalize(n);
                quat4.fromAngleAxis(n, G, d);
                quat4.member334(d, P);
                patch.member2298 = P;
                patch.member4546 = type;
            }
            return water;
        }
    };
    r = undefined;
    return h;
}
