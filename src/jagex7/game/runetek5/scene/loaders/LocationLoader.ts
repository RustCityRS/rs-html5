// 858 bootstrap.qn (module 384)
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { LinkMap } from '../LinkMap';
import type { LocType } from '../../config/loctype/LocType';
import type { CompositeMap } from '../entities/MapSquare';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { MapConstants } from '../../../../constants/MapConstants';
import { RegionRotate } from '../regions/RegionRotate';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocShape } from '../../config/loctype/LocShape';

export class LocationLoader {
    readonly member1644: CompositeMap | undefined;

    locations: LoadedLocation[] | null = null;
    loadedSquares: (LoadedLocation[] | null | undefined)[] | null = null;
    wallsByTile: Record<number, LoadedLocation | undefined> | null = null;

    readonly wallDecorations: LoadedLocation[] = [];
    readonly squareX: number;
    readonly squareZ: number;

    constructor(options: { squareX: number; squareZ: number; member1644?: CompositeMap }) {
        this.squareX = options.squareX;
        this.squareZ = options.squareZ;
        this.member1644 = options.member1644;
    }

    getLocations() {
        return this.locations;
    }

    hasLocations() {
        return this.locations !== null;
    }

    load(B: typeof Js5ResourceProvider, h: typeof ConfigProvider, g: LinkMap) {
        let C;
        let c;

        let z = 1;
        if (this.member1644 !== undefined) {
            z = this.member1644.squareList.length;
        }
        if (this.loadedSquares === null) {
            this.loadedSquares = new Array(z);
        }
        if (this.wallsByTile === null) {
            this.wallsByTile = {};
        }
        let s = true;
        if (this.member1644 === undefined) {
            this.loadedSquares[0] = this.loadSquare(B, g, this.squareX, this.squareZ);
            if (this.loadedSquares[0] === null) {
                s = false;
            }
        } else {
            for (let J = 0; J < this.member1644.squareList.length; J++) {
                if (this.loadedSquares[J] !== null && this.loadedSquares[J] !== undefined) {
                    continue;
                }
                this.loadedSquares[J] = this.loadSquare(B, g, this.member1644.squareList[J].squareX, this.member1644.squareList[J].squareZ);
                if (this.loadedSquares[J] === null) {
                    s = false;
                }
            }
        }
        if (!s) {
            return false;
        }
        let e = true;
        for (let o = 0; o < this.loadedSquares.length; o++) {
            C = this.loadedSquares[o];
            for (let J = 0; J < C.length; J++) {
                c = C[J];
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
        for (let J = 0; J < this.wallDecorations.length; J++) {
            const I = this.wallDecorations[J];
            const G = this.wallsByTile[I.x * MapConstants.TILES_Z + I.z];
            if (G === null || G === undefined) {
                continue;
            }
            I.wallWidth = G.config.getWallWidth();
        }
        this.wallsByTile = null;
        this.wallDecorations.length = 0;
        for (let o = 0; o < this.loadedSquares.length; o++) {
            C = this.loadedSquares[o];
            for (let J = 0; J < C.length; J++) {
                c = C[J];
                const q = this.squareX * MapConstants.TILES_PER_SQUARE + c.x;
                const m = this.squareZ * MapConstants.TILES_PER_SQUARE + c.z;
                c.roofRemovalLevel = c.config.getRoofRemovalLevel(g, c.level, q, m, c.angle);
            }
        }
        if (this.member1644 === undefined) {
            this.locations = this.loadedSquares[0];
            for (let J = 0; J < this.locations.length; J++) {
                c = this.locations[J];
                if (g.isLinkBelow(this.squareX * MapConstants.TILES_PER_SQUARE + c.x, this.squareZ * MapConstants.TILES_PER_SQUARE + c.z)) {
                    c.level--;
                }
            }
        } else {
            this.locations = new Array(0);
            for (let d = 0; d < MapConstants.LEVELS; d++) {
                for (let j = 0; j < MapConstants.ZONES_PER_SQUARE; j++) {
                    for (let i = 0; i < MapConstants.ZONES_PER_SQUARE; i++) {
                        const k = this.member1644.clientCompositeZones[d][j][i];
                        if (k !== undefined) {
                            const r = (k.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const y = r + (MapConstants.TILES_PER_ZONE - 1);
                            const n = (k.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.TILES_PER_ZONE;
                            const v = n + (MapConstants.TILES_PER_ZONE - 1);
                            C = this.loadedSquares[k.squareIndex];
                            for (let u = 0; u < C.length; u++) {
                                c = C[u];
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
                                    this.locations.push({
                                        level: t,
                                        x: E,
                                        z: D,
                                        type: c.type,
                                        shape: c.shape,
                                        angle: (c.angle + k.zoneAngle) & 3,
                                        mirror: c.mirror,
                                        surface: c.surface,
                                        roofRemovalLevel: c.roofRemovalLevel,
                                        config: c.config,
                                        wallWidth: c.wallWidth,
                                        offsetDiagonal: c.offsetDiagonal
                                    });
                                }
                            }
                        }
                    }
                }
            }
        }
        this.loadedSquares = null;
        return true;
    }

    destroy() {
        this.locations = null;
        this.loadedSquares = null;
    }

    private loadSquare(
        resourceProvider: typeof Js5ResourceProvider,
        c: LinkMap,
        squareX: number,
        squareZ: number
    ): LoadedLocation[] | null {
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
            const result: LoadedLocation[] = [];
            this.decodeLocations(resourceProvider, c, squareID, MapFileType.LOCATIONS, result, false);
            this.decodeLocations(resourceProvider, c, squareID, MapFileType.LOCATIONS_UNDERWATER, result, true);
            return result;
        }
    }

    decodeLocations(
        resourceProvider: typeof Js5ResourceProvider,
        _linkMap: LinkMap,
        squareId: number,
        fileType: number,
        result: LoadedLocation[],
        underwater: boolean
    ) {
        const packet = resourceProvider.getFile(Js5Archive.JS5_MAPS, squareId, fileType, Js5FetchPriority.COPY);
        if (packet === undefined) {
            return;
        }
        let type = -1;
        while (true) {
            let typeDelta = 0;
            let delta = packet.gSmart1or2();
            while (delta === 32767) {
                typeDelta += delta;
                delta = packet.gSmart1or2();
            }
            typeDelta += delta;
            if (typeDelta === 0) {
                break;
            }
            type += typeDelta;
            let position = 0;
            while (true) {
                const positionDelta = packet.gSmart1or2();
                if (positionDelta === 0) {
                    break;
                }
                position += positionDelta - 1;
                const tileZ = position & 63,
                    tileX = (position >> 6) & 63,
                    level = position >> 12;
                const attributes = packet.g1();
                const shape = attributes >> 2;
                const location = new LoadedLocation(
                    level,
                    tileX,
                    tileZ,
                    type,
                    shape,
                    attributes & 3,
                    shape === LocShape.WALL_L,
                    !underwater,
                    shape === LocShape.WALLDECOR_DIAGONAL_BOTH
                );
                result.push(location);
                if (LocShape.isWall(shape)) {
                    this.wallsByTile[tileX * MapConstants.TILES_Z + tileZ] = location;
                }
                if (LocShape.isWallDecorOffset(shape) || location.offsetDiagonal) {
                    this.wallDecorations.push(location);
                }
                if (shape === LocShape.WALL_L) {
                    result.push(new LoadedLocation(level, tileX, tileZ, type, shape, (attributes + 1) & 3, false, !underwater, false));
                } else if (shape === LocShape.WALLDECOR_DIAGONAL_BOTH) {
                    result.push(new LoadedLocation(level, tileX, tileZ, type, shape, (attributes + 2) & 3, false, !underwater, false));
                }
            }
        }
    }
}

export class LoadedLocation {
    config: LocType | null | undefined = null;
    wallWidth: number | undefined;
    roofRemovalLevel?: number;
    locationLod?: number;

    constructor(
        public level: number,
        public x: number,
        public z: number,
        public type: number,
        public shape: number,
        public angle: number,
        public mirror: boolean,
        public surface: boolean,
        public offsetDiagonal: boolean
    ) {}
}
