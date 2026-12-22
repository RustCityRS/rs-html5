// 858 bootstrap.qn (module 384)
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { MapConstants } from '../../../../constants/MapConstants';
import { RegionRotate } from '../regions/RegionRotate';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocShape } from '../../config/loctype/LocShape';
export class LocationLoader {
    member1644: any = undefined;
    member2547: any[] = null;
    member4503: any[] = null;
    member4504: any = null;
    declare member4505: any;
    declare squareX: any;
    declare squareZ: any;
    constructor(options) {
        this.member4505 = [];
        if (options.squareX !== undefined && options.squareZ !== undefined) {
            this.squareX = options.squareX;
            this.squareZ = options.squareZ;
            this.member1644 = options.member1644;
        } else {
            throw new Error('1408 ');
        }
    }
    member4506() {
        return this.member2547;
    }
    member3224() {
        return this.member2547 !== null;
    }
    load(B, h, g) {
        let z = 1;
        if (this.member1644 !== undefined) {
            z = this.member1644.squareList.length;
        }
        if (this.member4503 === null) {
            this.member4503 = new Array(z);
        }
        if (this.member4504 === null) {
            this.member4504 = {};
        }
        let s = true;
        if (this.member1644 === undefined) {
            this.member4503[0] = this.member4507(B, g, this.squareX, this.squareZ);
            if (this.member4503[0] === null) {
                s = false;
            }
        } else {
            for (var J = 0; J < this.member1644.squareList.length; J++) {
                if (this.member4503[J] !== null && this.member4503[J] !== undefined) {
                    continue;
                }
                this.member4503[J] = this.member4507(B, g, this.member1644.squareList[J].squareX, this.member1644.squareList[J].squareZ);
                if (this.member4503[J] === null) {
                    s = false;
                }
            }
        }
        if (!s) {
            return false;
        }
        let e = true;
        for (var o = 0; o < this.member4503.length; o++) {
            var C = this.member4503[o];
            for (var J = 0; J < C.length; J++) {
                var c = C[J];
                if (c.config === undefined || c.config === null) {
                    c.config = h.getConfigType(Js5ConfigGroup.LOCTYPE.groupId, c.type);
                    if (c.config === undefined || c.config === null) {
                        e = false;
                    }
                }
            }
        }
        if (!e) {
            return false;
        }
        for (var J = 0; J < this.member4505.length; J++) {
            const I = this.member4505[J];
            const G = this.member4504[I.x * MapConstants.TILES_Z + I.z];
            if (G === null || G === undefined) {
                continue;
            }
            I.member2519 = G.config.getWallWidth();
        }
        this.member4504 = null;
        this.member4505.length = 0;
        for (var o = 0; o < this.member4503.length; o++) {
            var C = this.member4503[o];
            for (var J = 0; J < C.length; J++) {
                var c = C[J];
                const q = this.squareX * MapConstants.TILES_PER_SQUARE + c.x;
                const m = this.squareZ * MapConstants.TILES_PER_SQUARE + c.z;
                c.member2511 = c.config.member4373(g, c.level, q, m, c.angle);
            }
        }
        if (this.member1644 === undefined) {
            this.member2547 = this.member4503[0];
            for (var J = 0; J < this.member2547.length; J++) {
                var c = this.member2547[J];
                if (g.isLinkBelow(this.squareX * MapConstants.TILES_PER_SQUARE + c.x, this.squareZ * MapConstants.TILES_PER_SQUARE + c.z)) {
                    c.level--;
                }
            }
        } else {
            this.member2547 = new Array(0);
            for (let d = 0; d < MapConstants.LEVELS; d++) {
                for (let j = 0; j < MapConstants.ZONES_PER_SQUARE; j++) {
                    for (let i = 0; i < MapConstants.ZONES_PER_SQUARE; i++) {
                        const k = this.member1644.clientCompositeZones[d][j][i];
                        if (k !== undefined) {
                            const r = (k.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const y = r + (MapConstants.TILES_PER_ZONE - 1);
                            const n = (k.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const v = n + (MapConstants.TILES_PER_ZONE - 1);
                            var C = this.member4503[k.squareIndex];
                            for (let u = 0; u < C.length; u++) {
                                var c = C[u];
                                if (c.level === k.level && c.x >= r && c.x <= y && c.z >= n && c.z <= v) {
                                    const H = c.x % MapConstants.TILES_PER_ZONE;
                                    const F = c.z % MapConstants.TILES_PER_ZONE;
                                    const A = RegionRotate.regionRotateLocationX(
                                        H,
                                        F,
                                        k.zoneAngle,
                                        c.config.getLocWidth(0),
                                        c.config.getLocLength(0),
                                        c.angle
                                    );
                                    const x = RegionRotate.regionRotateLocationZ(
                                        H,
                                        F,
                                        k.zoneAngle,
                                        c.config.getLocWidth(0),
                                        c.config.getLocLength(0),
                                        c.angle
                                    );
                                    const E = j * MapConstants.TILES_PER_ZONE + A;
                                    const D = i * MapConstants.TILES_PER_ZONE + x;
                                    let t = d;
                                    if (
                                        g.isLinkBelow(
                                            this.squareX * MapConstants.TILES_PER_SQUARE + E,
                                            this.squareZ * MapConstants.TILES_PER_SQUARE + D
                                        )
                                    ) {
                                        t--;
                                    }
                                    this.member2547.push({
                                        level: t,
                                        x: E,
                                        z: D,
                                        type: c.type,
                                        shape: c.shape,
                                        angle: (c.angle + k.zoneAngle) & 3,
                                        member2515: c.member2515,
                                        member2509: c.member2509,
                                        member2511: c.member2511,
                                        config: c.config,
                                        member2519: c.member2519,
                                        member2520: c.member2520
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.member4503 = null;
        return true;
    }
    destroy() {
        this.member2547 = null;
        this.member4503 = null;
    }
    member4507(resourceProvider, c, squareX, squareZ) {
        const squareID = squareX | (squareZ << 7);
        let i = true;
        if (resourceProvider.fileReady(Js5Archive.JS5_MAPS, squareID, MapFileType.LOCATIONS) === false) {
            i = false;
        }
        if (resourceProvider.fileReady(Js5Archive.JS5_MAPS, squareID, MapFileType.LOCATIONS_UNDERWATER) === false) {
            i = false;
        }
        if (!i) {
            return null;
        } else {
            const result = new Array(0);
            this.member4509(resourceProvider, c, squareID, MapFileType.LOCATIONS, result, false);
            this.member4509(resourceProvider, c, squareID, MapFileType.LOCATIONS_UNDERWATER, result, true);
            return result;
        }
    }
    member4509(s, e, g, r, result, d) {
        const packet = s.getFile(Js5Archive.JS5_MAPS, g, r, Js5FetchPriority.member841);
        if (packet === undefined) {
            return;
        }
        let q = -1;
        while (true) {
            let k = 0;
            let v = packet.gSmart1or2();
            while (v === 32767) {
                k += v;
                v = packet.gSmart1or2();
            }
            k += v;
            if (k === 0) {
                break;
            }
            q += k;
            let z = 0;
            while (true) {
                const c = packet.gSmart1or2();
                if (c === 0) {
                    break;
                }
                z += c - 1;
                const j = z & 63,
                    n = (z >> 6) & 63,
                    m = z >> 12;
                const u = packet.g1();
                const o = u >> 2;
                const i = new Location(m, n, j, q, o, u & 3, o === LocShape.WALL_L, !d, o === LocShape.WALLDECOR_DIAGONAL_BOTH);
                result.push(i);
                if (LocShape.isWall(o)) {
                    this.member4504[n * MapConstants.TILES_Z + j] = i;
                }
                if (LocShape.isWallDecorOffset(o) || i.member2520) {
                    this.member4505.push(i);
                }
                if (o === LocShape.WALL_L) {
                    result.push(new Location(m, n, j, q, o, (u + 1) & 3, false, !d, false));
                } else if (o === LocShape.WALLDECOR_DIAGONAL_BOTH) {
                    result.push(new Location(m, n, j, q, o, (u + 2) & 3, false, !d, false));
                }
            }
        }
    }
}
var Location = function (level, x, z, type, shape, angle, g, h, i) {
    this.level = level;
    this.x = x;
    this.z = z;
    this.type = type;
    this.shape = shape;
    this.angle = angle;
    this.member2515 = g;
    this.member2509 = h;
    this.member2520 = i;
    this.config = null;
    this.member2519 = undefined;
};
