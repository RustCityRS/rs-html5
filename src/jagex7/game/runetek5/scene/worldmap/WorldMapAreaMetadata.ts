// 858 bootstrap.bxz (module 412)
import type { Packet } from '../../../../bytepacking/Packet';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { MapConstants } from '../../../../constants/MapConstants';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { PNG } from '../../../../image/PNG';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';

interface MapAreaOptions {
    member6051?: Packet;
    member6037?: Packet;
    myID?: number;
    js5ResourceProvider?: typeof Js5ResourceProvider;
    member6071?: number;
    member6072?: number;
    member6073?: number;
}

interface DisplayBounds {
    displayMinX: number;
    displayMaxX: number;
    displayMinZ: number;
    displayMaxZ: number;
}

interface MapArea {
    level: number;
    member6052: number;
    member6053: number;
    member6054: number;
    member6055: number;
    member6056: number;
    member6057: number;
    member6058: number;
    member6059: number;
}

interface MapSquareMapping {
    member6060: number;
    member6061: number;
    member6062: number;
    member6063: number;
    member6064: number;
    member6065: number;
    member6066: number;
}

interface MapZoneMapping extends MapSquareMapping {
    member6067: number;
    member6068: number;
    member6069: number;
    member6070: number;
}

export class WorldMapAreaMetadata {
    myID: number = -1;
    member6032: string | null = null;
    member6033: string | null = null;
    member6034: MapArea[] | null = null;
    member6035: MapSquareMapping[] | null = null;
    member6036: MapZoneMapping[] | null = null;
    member6037: number[][][] | null = null;
    member6038: { texture: Texture2D; member4582: number; member4583: number } | null = null;
    member6039: number = 1;
    member6040: number = 1;
    origin: CoordGrid | null;
    backgroundColour: number = 255;
    member6042: boolean = true;
    zoom: number = -1;

    readonly member6044: DisplayBounds;
    readonly member6049: DisplayBounds;
    readonly member6050: DisplayBounds;

    js5ResourceProvider: typeof Js5ResourceProvider;

    constructor(options: MapAreaOptions) {
        this.member6044 = {
            displayMinX: MapConstants.TILES_X,
            displayMaxX: 0,
            displayMinZ: MapConstants.TILES_Z,
            displayMaxZ: 0
        };
        this.origin = new CoordGrid();
        this.member6049 = {
            displayMinX: MapConstants.ZONES_X,
            displayMaxX: 0,
            displayMinZ: MapConstants.ZONES_Z,
            displayMaxZ: 0
        };
        this.member6050 = {
            displayMinX: MapConstants.TILES_X,
            displayMaxX: 0,
            displayMinZ: MapConstants.TILES_Z,
            displayMaxZ: 0
        };
        this.init(options);
    }

    init(client: MapAreaOptions) {
        if (
            client.member6051 !== undefined &&
            client.member6037 !== undefined &&
            client.myID !== undefined &&
            client.js5ResourceProvider !== undefined
        ) {
            this.js5ResourceProvider = client.js5ResourceProvider;
            this.myID = client.myID;
            this.member6032 = client.member6051.gjstr();
            this.member6033 = client.member6051.gjstr();
            this.origin = new CoordGrid(client.member6051.g4());
            const backgroundColour = client.member6051.g4s();
            if (backgroundColour !== -1) {
                this.backgroundColour = backgroundColour;
            }
            this.member6042 = client.member6051.g1() === 1;
            this.zoom = client.member6051.g1();
            client.member6051.g1();
            const c = client.member6051.g1();
            this.member6034 = new Array(c);
            for (let j = 0; j < c; j++) {
                this.member6034[j] = {
                    level: client.member6051.g1(),
                    member6052: client.member6051.g2(),
                    member6053: client.member6051.g2(),
                    member6054: client.member6051.g2(),
                    member6055: client.member6051.g2(),
                    member6056: client.member6051.g2(),
                    member6057: client.member6051.g2(),
                    member6058: client.member6051.g2(),
                    member6059: client.member6051.g2()
                };
            }
            const h = client.member6037.g2();
            this.member6035 = new Array(h);
            for (let g = 0; g < h; g++) {
                this.member6035[g] = {
                    member6060: client.member6037.g1(),
                    member6061: client.member6037.g1(),
                    member6062: client.member6037.g2(),
                    member6063: client.member6037.g2(),
                    member6064: client.member6037.g1(),
                    member6065: client.member6037.g2(),
                    member6066: client.member6037.g2()
                };
            }
            const e = client.member6037.g2();
            this.member6036 = new Array(e);
            for (let b = 0; b < e; b++) {
                this.member6036[b] = {
                    member6060: client.member6037.g1(),
                    member6061: client.member6037.g1(),
                    member6062: client.member6037.g2(),
                    member6063: client.member6037.g2(),
                    member6067: client.member6037.g1(),
                    member6068: client.member6037.g1(),
                    member6064: client.member6037.g1(),
                    member6065: client.member6037.g2(),
                    member6066: client.member6037.g2(),
                    member6069: client.member6037.g1(),
                    member6070: client.member6037.g1()
                };
            }
            this.member6039 = client.member6037.g1();
            this.member6040 = client.member6037.g1();
            this.calculateBounds();
        } else if (client.member6071 !== undefined && client.member6072 !== undefined && client.member6073 !== undefined) {
            this.myID = -1;
            this.member6032 = 'dummyarea';
            this.member6033 = 'Dummy Area';
            this.origin = new CoordGrid(0, client.member6071, client.member6072);
            this.backgroundColour = 255;
            this.member6042 = false;
            this.zoom = 0;
            this.member6034 = new Array(1);
            this.member6034[0] = {
                level: 0,
                member6052: client.member6071 - client.member6073 / 2,
                member6053: client.member6072 - client.member6073 / 2,
                member6054: client.member6071 + client.member6073 / 2,
                member6055: client.member6072 + client.member6073 / 2,
                member6056: client.member6071 - client.member6073 / 2,
                member6057: client.member6072 - client.member6073 / 2,
                member6058: client.member6071 + client.member6073 / 2,
                member6059: client.member6072 + client.member6073 / 2
            };
            this.member6035 = new Array(0);
            this.member6036 = new Array(0);
            this.member6039 = 1;
            this.member6040 = 1;
            this.calculateBounds();
        } else {
            throw new Error('1748 ');
        }
    }

    getConfigID() {
        return this.myID;
    }

    getDebugName() {
        return this.member6032;
    }

    getName() {
        return this.member6033;
    }

    getOrigin() {
        return this.origin;
    }

    getBackgroundColour() {
        return this.backgroundColour;
    }

    member6079() {
        return this.member6042;
    }

    getZoom() {
        return this.zoom;
    }

    getBounds(b: boolean) {
        if (b !== undefined && b === true && (this.member6035.length !== 0 || this.member6036.length !== 0)) {
            return this.member6050;
        } else {
            return this.member6044;
        }
    }

    getCenter() {
        return this.origin;
    }

    member4581(g: typeof RT7Core) {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.member6038 === null) {
            this.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPDATA);
            const e = 2;
            const file = this.js5ResourceProvider.getFile(Js5Archive.JS5_WORLDMAPDATA, e, this.myID, Js5FetchPriority.SHARED);
            if (file === null) {
                return null;
            }
            const d = new PNG({
                data: file.getData(),
                member2728: false
            });
            this.member6038 = {
                texture: new Texture2D(g, d.getWidth(), d.getHeight(), d.getPixels().buffer, false, true, false),
                member4582: (1 / this.member6039) * 32767,
                member4583: (1 / this.member6040) * 32767
            };
            this.member6038.texture.uploadState();
        }
        return this.member6038;
    }

    member6082() {
        if (this.member6038 !== null) {
            this.member6038.texture.destroy();
            this.member6038 = null;
        }
    }

    calculateBounds() {
        for (let b = 0; b < this.member6034.length; b++) {
            if (this.member6034[b].member6052 < this.member6044.displayMinX) {
                this.member6044.displayMinX = this.member6034[b].member6052;
            }
            if (this.member6034[b].member6054 > this.member6044.displayMaxX) {
                this.member6044.displayMaxX = this.member6034[b].member6054;
            }
            if (this.member6034[b].member6053 < this.member6044.displayMinZ) {
                this.member6044.displayMinZ = this.member6034[b].member6053;
            }
            if (this.member6034[b].member6055 > this.member6044.displayMaxZ) {
                this.member6044.displayMaxZ = this.member6034[b].member6055;
            }
        }
        this.origin.x = (this.member6044.displayMinX + this.member6044.displayMaxX) / 2;
        this.origin.z = (this.member6044.displayMinZ + this.member6044.displayMaxZ) / 2;
        for (let j = 0; j < this.member6035.length; j++) {
            const k = this.member6035[j].member6065 * MapConstants.ZONES_PER_SQUARE;
            const i = this.member6035[j].member6066 * MapConstants.ZONES_PER_SQUARE;
            const h = k + MapConstants.ZONES_PER_SQUARE - 1;
            const e = i + MapConstants.ZONES_PER_SQUARE - 1;
            if (k < this.member6049.displayMinX) {
                this.member6049.displayMinX = k;
            }
            if (h > this.member6049.displayMaxX) {
                this.member6049.displayMaxX = h;
            }
            if (i < this.member6049.displayMinZ) {
                this.member6049.displayMinZ = i;
            }
            if (e > this.member6049.displayMaxZ) {
                this.member6049.displayMaxZ = e;
            }
        }
        for (let g = 0; g < this.member6036.length; g++) {
            const d = this.member6036[g].member6065 * MapConstants.ZONES_PER_SQUARE + this.member6036[g].member6069;
            const c = this.member6036[g].member6066 * MapConstants.ZONES_PER_SQUARE + this.member6036[g].member6070;
            if (d < this.member6049.displayMinX) {
                this.member6049.displayMinX = d;
            }
            if (d > this.member6049.displayMaxX) {
                this.member6049.displayMaxX = d;
            }
            if (c < this.member6049.displayMinZ) {
                this.member6049.displayMinZ = c;
            }
            if (c > this.member6049.displayMaxZ) {
                this.member6049.displayMaxZ = c;
            }
        }
        this.member6050.displayMinX = this.member6049.displayMinX * MapConstants.TILES_PER_ZONE;
        this.member6050.displayMaxX = this.member6049.displayMaxX * MapConstants.TILES_PER_ZONE + MapConstants.TILES_PER_ZONE - 1;
        this.member6050.displayMinZ = this.member6049.displayMinZ * MapConstants.TILES_PER_ZONE;
        this.member6050.displayMaxZ = this.member6049.displayMaxZ * MapConstants.TILES_PER_ZONE + MapConstants.TILES_PER_ZONE - 1;
    }

    member6083() {
        let j: number;
        let e: number;
        let k: number;
        let i: number;

        if (this.member6037 !== null) {
            return this.member6037;
        }
        this.member6037 = new Array(MapConstants.LEVELS);
        const g = this.member6049.displayMaxX - this.member6049.displayMinX + 1;
        const m = this.member6049.displayMaxZ - this.member6049.displayMinZ + 1;
        for (let b = 0; b < MapConstants.LEVELS; b++) {
            this.member6037[b] = new Array(g);
            for (let q = 0; q < g; q++) {
                this.member6037[b][q] = new Array(m);
                for (let d = 0; d < m; d++) {
                    this.member6037[b][q][d] = -1;
                }
            }
        }
        for (let r = 0; r < this.member6035.length; r++) {
            const c = this.member6035[r];
            j = c.member6062 * MapConstants.ZONES_PER_SQUARE;
            e = c.member6063 * MapConstants.ZONES_PER_SQUARE;
            k = c.member6065 * MapConstants.ZONES_PER_SQUARE - this.member6049.displayMinX;
            i = c.member6066 * MapConstants.ZONES_PER_SQUARE - this.member6049.displayMinZ;
            for (let h = 0; h < c.member6061; h++) {
                for (let q = 0; q < MapConstants.ZONES_PER_SQUARE; q++) {
                    for (let d = 0; d < MapConstants.ZONES_PER_SQUARE; d++) {
                        this.member6037[c.member6064 + h][k + q][i + d] = ((c.member6060 + h) << 24) | ((j + q) << 14) | ((e + d) << 3);
                    }
                }
            }
        }
        for (let n = 0; n < this.member6036.length; n++) {
            const o = this.member6036[n];
            j = o.member6062 * MapConstants.ZONES_PER_SQUARE + o.member6067;
            e = o.member6063 * MapConstants.ZONES_PER_SQUARE + o.member6068;
            k = o.member6065 * MapConstants.ZONES_PER_SQUARE + o.member6069 - this.member6049.displayMinX;
            i = o.member6066 * MapConstants.ZONES_PER_SQUARE + o.member6070 - this.member6049.displayMinZ;
            for (let h = 0; h < o.member6061; h++) {
                this.member6037[o.member6064 + h][k][i] = ((o.member6060 + h) << 24) | (j << 14) | (e << 3);
            }
        }
        return this.member6037;
    }

    containsCoord(e: CoordGrid) {
        const b = e.x,
            c = e.z;
        for (let d = 0; d < this.member6034.length; d++) {
            if (
                b >= this.member6034[d].member6052 &&
                b <= this.member6034[d].member6054 &&
                c >= this.member6034[d].member6053 &&
                c <= this.member6034[d].member6055
            ) {
                return true;
            }
        }
        return false;
    }

    getDisplayCoord(c: CoordGrid) {
        const b = c.x,
            d = c.z;
        for (let e = 0; e < this.member6034.length; e++) {
            if (
                c.level === this.member6034[e].level &&
                b >= this.member6034[e].member6052 &&
                b <= this.member6034[e].member6054 &&
                d >= this.member6034[e].member6053 &&
                d <= this.member6034[e].member6055
            ) {
                return new CoordGrid(
                    0,
                    b + (this.member6034[e].member6056 - this.member6034[e].member6052),
                    d + (this.member6034[e].member6057 - this.member6034[e].member6053)
                );
            }
        }
        return undefined;
    }

    member6086(c: { x: number; z: number }) {
        const b = c.x,
            d = c.z;
        for (let e = 0; e < this.member6034.length; e++) {
            if (
                b >= this.member6034[e].member6056 &&
                b <= this.member6034[e].member6058 &&
                d >= this.member6034[e].member6057 &&
                d <= this.member6034[e].member6059
            ) {
                return new CoordGrid(
                    this.member6034[e].level,
                    b + (this.member6034[e].member6052 - this.member6034[e].member6056),
                    d + (this.member6034[e].member6053 - this.member6034[e].member6057)
                );
            }
        }
        return undefined;
    }
}
