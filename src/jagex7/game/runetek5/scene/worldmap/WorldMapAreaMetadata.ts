import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { PNG } from '../../../../image/PNG';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _bf = init

// 858 obf: bootstrap.bxz
export class WorldMapAreaMetadata {
    // 858 obf: bootstrap.bxz._bi
    js5ResourceProvider!: {
        getIndex: (arg0: unknown) => unknown;
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 858 obf: bootstrap.bxz._gz
    myID: number;
    // 858 obf: bootstrap.bxz._wdd
    private field_1454: string | null;
    // 858 obf: bootstrap.bxz._vw
    field_1455: string | null;
    // 858 obf: bootstrap.bxz._wdf
    private field_1456:
        | {
              level: number;
              field_1457: number;
              field_1458: number;
              field_1459: number;
              field_1460: number;
              field_1461: number;
              field_1462: number;
              field_1463: number;
              field_1464: number;
          }[]
        | null;
    // 858 obf: bootstrap.bxz._wdh
    private field_1465:
        | {
              field_1466: number;
              field_1467: number;
              field_1468: number;
              field_1469: number;
              field_1470: number;
              field_1471: number;
              field_1472: number;
          }[]
        | null;
    // 858 obf: bootstrap.bxz._wdj
    private field_1473:
        | {
              field_1466: number;
              field_1467: number;
              field_1468: number;
              field_1469: number;
              field_1474: number;
              field_1475: number;
              field_1470: number;
              field_1471: number;
              field_1472: number;
              field_1476: number;
              field_1477: number;
          }[]
        | null;
    // 858 obf: bootstrap.bxz._irg
    field_1450: number[][][] | null;
    // 858 obf: bootstrap.bxz._wdl
    private field_1478: { texture: Texture2D } | null;
    // 858 obf: bootstrap.bxz._wdm
    private field_1479: number;
    // 858 obf: bootstrap.bxz._wdn
    private field_1480: number;
    // 858 obf: bootstrap.bxz.origin
    private origin: CoordGrid | null;
    // 858 obf: bootstrap.bxz._wdo
    private backgroundColour: number;
    // 858 obf: bootstrap.bxz._wdp
    private field_1481: boolean;
    // 858 obf: bootstrap.bxz._wdq
    private zoom: number;
    // 858 obf: bootstrap.bxz._wds
    private readonly field_1482: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 858 obf: bootstrap.bxz._bqe
    patchOrigin: { x: number; z: number };
    // 858 obf: bootstrap.bxz._wdu
    private readonly field_1483: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 858 obf: bootstrap.bxz._wdv
    private readonly field_1484: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 858 obf: bootstrap.bxz.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._xfk
        field_1449?: Packet;
        // 858 obf: bootstrap._irg
        field_1450?: { g2: () => number; g1: () => number };
        // 858 obf: bootstrap._gz
        myID?: number;
        // 858 obf: bootstrap._bi
        js5ResourceProvider?: unknown;
        // 858 obf: bootstrap._iro
        field_1451?: number;
        // 858 obf: bootstrap._irq
        field_1452?: number;
        // 858 obf: bootstrap._irs
        field_1453?: number;
    }) {
        this.myID = -1;
        this.field_1454 = null;
        this.field_1455 = null;
        this.field_1456 = null;
        this.field_1465 = null;
        this.field_1473 = null;
        this.field_1450 = null;
        this.field_1478 = null;
        this.field_1479 = 1;
        this.field_1480 = 1;
        this.origin = null;
        this.backgroundColour = 255;
        this.field_1481 = true;
        this.zoom = -1;
        this.field_1482 = {
            displayMinX: MapConstants.field_788,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_789,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            z: 0
        };
        this.field_1483 = {
            displayMinX: MapConstants.field_786,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_787,
            displayMaxZ: 0
        };
        this.field_1484 = {
            displayMinX: MapConstants.field_788,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_789,
            displayMaxZ: 0
        };
        this.method_7(arg0);
    }

    // 858 obf: bootstrap.bxz._bf
    method_7(arg0: {
        // 858 obf: bootstrap._xfk
        field_1449?: Packet;
        // 858 obf: bootstrap._irg
        field_1450?: { g2: () => number; g1: () => number };
        // 858 obf: bootstrap._gz
        myID?: number;
        // 858 obf: bootstrap._bi
        js5ResourceProvider?: unknown;
        // 858 obf: bootstrap._iro
        field_1451?: number;
        // 858 obf: bootstrap._irq
        field_1452?: number;
        // 858 obf: bootstrap._irs
        field_1453?: number;
    }): void {
        if (arg0.field_1449 !== undefined && arg0.field_1450 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                getIndex: (arg0: unknown) => unknown;
                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_1454 = arg0.field_1449.gjstr();
            this.field_1455 = arg0.field_1449.gjstr();
            this.origin = new CoordGrid(arg0.field_1449.g4());
            const var1 = arg0.field_1449.g4s();
            if (var1 !== -1) {
                this.backgroundColour = var1;
            }
            this.field_1481 = arg0.field_1449.g1() === 1;
            this.zoom = arg0.field_1449.g1();
            arg0.field_1449.g1();
            const var2 = arg0.field_1449.g1();
            this.field_1456 = new Array<{
                level: number;
                field_1457: number;
                field_1458: number;
                field_1459: number;
                field_1460: number;
                field_1461: number;
                field_1462: number;
                field_1463: number;
                field_1464: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_1456[var3] = {
                    level: arg0.field_1449.g1(),
                    field_1457: arg0.field_1449.g2(),
                    field_1458: arg0.field_1449.g2(),
                    field_1459: arg0.field_1449.g2(),
                    field_1460: arg0.field_1449.g2(),
                    field_1461: arg0.field_1449.g2(),
                    field_1462: arg0.field_1449.g2(),
                    field_1463: arg0.field_1449.g2(),
                    field_1464: arg0.field_1449.g2()
                };
            }
            const var4 = arg0.field_1450.g2();
            this.field_1465 = new Array<{
                field_1466: number;
                field_1467: number;
                field_1468: number;
                field_1469: number;
                field_1470: number;
                field_1471: number;
                field_1472: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_1465[var5] = {
                    field_1466: arg0.field_1450.g1(),
                    field_1467: arg0.field_1450.g1(),
                    field_1468: arg0.field_1450.g2(),
                    field_1469: arg0.field_1450.g2(),
                    field_1470: arg0.field_1450.g1(),
                    field_1471: arg0.field_1450.g2(),
                    field_1472: arg0.field_1450.g2()
                };
            }
            const var6 = arg0.field_1450.g2();
            this.field_1473 = new Array<{
                field_1466: number;
                field_1467: number;
                field_1468: number;
                field_1469: number;
                field_1474: number;
                field_1475: number;
                field_1470: number;
                field_1471: number;
                field_1472: number;
                field_1476: number;
                field_1477: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_1473[var7] = {
                    field_1466: arg0.field_1450.g1(),
                    field_1467: arg0.field_1450.g1(),
                    field_1468: arg0.field_1450.g2(),
                    field_1469: arg0.field_1450.g2(),
                    field_1474: arg0.field_1450.g1(),
                    field_1475: arg0.field_1450.g1(),
                    field_1470: arg0.field_1450.g1(),
                    field_1471: arg0.field_1450.g2(),
                    field_1472: arg0.field_1450.g2(),
                    field_1476: arg0.field_1450.g1(),
                    field_1477: arg0.field_1450.g1()
                };
            }
            this.field_1479 = arg0.field_1450.g1();
            this.field_1480 = arg0.field_1450.g1();
            this.calculateBounds();
        } else if (arg0.field_1451 !== undefined && arg0.field_1452 !== undefined && arg0.field_1453 !== undefined) {
            this.myID = -1;
            this.field_1454 = 'dummyarea';
            this.field_1455 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_1451, arg0.field_1452);
            this.backgroundColour = 255;
            this.field_1481 = false;
            this.zoom = 0;
            this.field_1456 = new Array<{
                level: number;
                field_1457: number;
                field_1458: number;
                field_1459: number;
                field_1460: number;
                field_1461: number;
                field_1462: number;
                field_1463: number;
                field_1464: number;
            }>(1);
            this.field_1456[0] = {
                level: 0,
                field_1457: arg0.field_1451 - arg0.field_1453 / 2,
                field_1458: arg0.field_1452 - arg0.field_1453 / 2,
                field_1459: arg0.field_1451 + arg0.field_1453 / 2,
                field_1460: arg0.field_1452 + arg0.field_1453 / 2,
                field_1461: arg0.field_1451 - arg0.field_1453 / 2,
                field_1462: arg0.field_1452 - arg0.field_1453 / 2,
                field_1463: arg0.field_1451 + arg0.field_1453 / 2,
                field_1464: arg0.field_1452 + arg0.field_1453 / 2
            };
            this.field_1465 = new Array<{
                field_1466: number;
                field_1467: number;
                field_1468: number;
                field_1469: number;
                field_1470: number;
                field_1471: number;
                field_1472: number;
            }>(0);
            this.field_1473 = new Array<{
                field_1466: number;
                field_1467: number;
                field_1468: number;
                field_1469: number;
                field_1474: number;
                field_1475: number;
                field_1470: number;
                field_1471: number;
                field_1472: number;
                field_1476: number;
                field_1477: number;
            }>(0);
            this.field_1479 = 1;
            this.field_1480 = 1;
            this.calculateBounds();
        } else {
            throw new Error('1748 ');
        }
    }

    // 858 obf: bootstrap.bxz._wfc
    getConfigID(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.bxz._wfe
    getDebugName(): string | null {
        return this.field_1454;
    }

    // 858 obf: bootstrap.bxz._ww
    method_1437(): string | null {
        return this.field_1455;
    }

    // 858 obf: bootstrap.bxz._wff
    getOrigin(): CoordGrid | null {
        return this.origin;
    }

    // 858 obf: bootstrap.bxz._wfh
    getBackgroundColour(): number {
        return this.backgroundColour;
    }

    // 858 obf: bootstrap.bxz._wfj
    method_1438(): boolean {
        return this.field_1481;
    }

    // 858 obf: bootstrap.bxz._wfl
    getZoom(): number {
        return this.zoom;
    }

    // 858 obf: bootstrap.bxz._nzp
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_1465!.length !== 0 || this.field_1473!.length !== 0)) {
            return this.field_1484;
        } else {
            return this.field_1482;
        }
    }

    // 858 obf: bootstrap.bxz._qmh
    getCenter(): unknown {
        return this.patchOrigin;
    }

    // 858 obf: bootstrap.bxz._wfn
    method_1365(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_1478 === null) {
            const var1 = this.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPDATA);
            const var2 = 2;
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.JS5_WORLDMAPDATA, var2, this.myID, Js5FetchPriority.SHARED);
            if (var3 === null) {
                return null;
            }
            const var4 = (PNG as ((arg0: { field_1041: unknown; field_1042: false }) => PNG) & typeof PNG)({
                field_1041: var3.getData(),
                field_1042: false
            });
            (this.field_1478 as { texture: Texture2D } | { texture: Texture2D; field_1359: number; field_1360: number } | null) = {
                texture: new (
                    Texture2D as (new (
                        arg0_2: typeof arg0,
                        arg1: number,
                        arg2: number,
                        arg3: Uint8Array<ArrayBufferLike>,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean
                    ) => Texture2D) &
                        typeof Texture2D as (new (
                        arg0_2: typeof arg0,
                        arg1: number,
                        arg2: number,
                        arg3: Uint8Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean
                    ) => Texture2D) &
                        (((
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: Uint8Array<ArrayBufferLike>,
                            arg4: boolean,
                            arg5: boolean,
                            arg6: boolean
                        ) => Texture2D) &
                            typeof Texture2D) as (new (
                        arg0_2: typeof arg0,
                        arg1: number | undefined,
                        arg2: number | undefined,
                        arg3: Uint8Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean
                    ) => Texture2D) &
                        (((
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: Uint8Array<ArrayBufferLike> | undefined,
                            arg4: boolean,
                            arg5: boolean,
                            arg6: boolean
                        ) => Texture2D) &
                            (((
                                arg0_2: typeof arg0,
                                arg1: number,
                                arg2: number,
                                arg3: Uint8Array<ArrayBufferLike>,
                                arg4: boolean,
                                arg5: boolean,
                                arg6: boolean
                            ) => Texture2D) &
                                typeof Texture2D))
                )(arg0, var4.getWidth(), var4.getHeight(), var4.getPixels(), false, true, false),
                field_1359: (1 / this.field_1479) * 32767,
                field_1360: (1 / this.field_1480) * 32767
            };
            this.field_1478!.texture.uploadState();
        }
        return this.field_1478;
    }

    // 858 obf: bootstrap.bxz._wft
    method_1439(): void {
        if (this.field_1478 !== null) {
            this.field_1478.texture.destroy();
            this.field_1478 = null;
        }
    }

    // 858 obf: bootstrap.bxz._gyg
    calculateBounds(): void {
        for (let var1 = 0; var1 < this.field_1456!.length; var1++) {
            if (this.field_1456![var1].field_1457 < this.field_1482.displayMinX) {
                this.field_1482.displayMinX = this.field_1456![var1].field_1457;
            }
            if (this.field_1456![var1].field_1459 > this.field_1482.displayMaxX) {
                this.field_1482.displayMaxX = this.field_1456![var1].field_1459;
            }
            if (this.field_1456![var1].field_1458 < this.field_1482.displayMinZ) {
                this.field_1482.displayMinZ = this.field_1456![var1].field_1458;
            }
            if (this.field_1456![var1].field_1460 > this.field_1482.displayMaxZ) {
                this.field_1482.displayMaxZ = this.field_1456![var1].field_1460;
            }
        }
        this.patchOrigin.x = (this.field_1482.displayMinX + this.field_1482.displayMaxX) / 2;
        this.patchOrigin.z = (this.field_1482.displayMinZ + this.field_1482.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_1465!.length; var2++) {
            const var3 = this.field_1465![var2].field_1471 * MapConstants.ZONES_PER_SQUARE;
            const var4 = this.field_1465![var2].field_1472 * MapConstants.ZONES_PER_SQUARE;
            const var5 = var3 + MapConstants.ZONES_PER_SQUARE - 1;
            const var6 = var4 + MapConstants.ZONES_PER_SQUARE - 1;
            if (var3 < this.field_1483.displayMinX) {
                this.field_1483.displayMinX = var3;
            }
            if (var5 > this.field_1483.displayMaxX) {
                this.field_1483.displayMaxX = var5;
            }
            if (var4 < this.field_1483.displayMinZ) {
                this.field_1483.displayMinZ = var4;
            }
            if (var6 > this.field_1483.displayMaxZ) {
                this.field_1483.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_1473!.length; var7++) {
            const var8 = this.field_1473![var7].field_1471 * MapConstants.ZONES_PER_SQUARE + this.field_1473![var7].field_1476;
            const var9 = this.field_1473![var7].field_1472 * MapConstants.ZONES_PER_SQUARE + this.field_1473![var7].field_1477;
            if (var8 < this.field_1483.displayMinX) {
                this.field_1483.displayMinX = var8;
            }
            if (var8 > this.field_1483.displayMaxX) {
                this.field_1483.displayMaxX = var8;
            }
            if (var9 < this.field_1483.displayMinZ) {
                this.field_1483.displayMinZ = var9;
            }
            if (var9 > this.field_1483.displayMaxZ) {
                this.field_1483.displayMaxZ = var9;
            }
        }
        this.field_1484.displayMinX = this.field_1483.displayMinX * MapConstants.TILES_PER_ZONE;
        this.field_1484.displayMaxX = this.field_1483.displayMaxX * MapConstants.TILES_PER_ZONE + MapConstants.TILES_PER_ZONE - 1;
        this.field_1484.displayMinZ = this.field_1483.displayMinZ * MapConstants.TILES_PER_ZONE;
        this.field_1484.displayMaxZ = this.field_1483.displayMaxZ * MapConstants.TILES_PER_ZONE + MapConstants.TILES_PER_ZONE - 1;
    }

    // 858 obf: bootstrap.bxz._wfv
    method_1440(): number[][][] | null {
        if (this.field_1450 !== null) {
            return this.field_1450;
        }
        this.field_1450 = new Array<number[][]>(MapConstants.LEVELS);
        const var1 = this.field_1483.displayMaxX - this.field_1483.displayMinX + 1;
        const var2 = this.field_1483.displayMaxZ - this.field_1483.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.LEVELS; var3++) {
            this.field_1450[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_1450[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_1450[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_1465!.length; var6++) {
            const var7 = this.field_1465![var6];
            const var8 = var7.field_1468 * MapConstants.ZONES_PER_SQUARE;
            const var9 = var7.field_1469 * MapConstants.ZONES_PER_SQUARE;
            const var10 = var7.field_1471 * MapConstants.ZONES_PER_SQUARE - this.field_1483.displayMinX;
            const var11 = var7.field_1472 * MapConstants.ZONES_PER_SQUARE - this.field_1483.displayMinZ;
            for (let var12 = 0; var12 < var7.field_1467; var12++) {
                for (let var13 = 0; var13 < MapConstants.ZONES_PER_SQUARE; var13++) {
                    for (let var14 = 0; var14 < MapConstants.ZONES_PER_SQUARE; var14++) {
                        this.field_1450[var7.field_1470 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_1466 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_1473!.length; var15++) {
            const var16 = this.field_1473![var15];
            const var17 = var16.field_1468 * MapConstants.ZONES_PER_SQUARE + var16.field_1474;
            const var18 = var16.field_1469 * MapConstants.ZONES_PER_SQUARE + var16.field_1475;
            const var19 = var16.field_1471 * MapConstants.ZONES_PER_SQUARE + var16.field_1476 - this.field_1483.displayMinX;
            const var20 = var16.field_1472 * MapConstants.ZONES_PER_SQUARE + var16.field_1477 - this.field_1483.displayMinZ;
            for (let var21 = 0; var21 < var16.field_1467; var21++) {
                this.field_1450[var16.field_1470 + var21][var19][var20] = ((var16.field_1466 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_1450;
    }

    // 858 obf: bootstrap.bxz._wfx
    containsCoord(arg0: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.z;
        for (let var3 = 0; var3 < this.field_1456!.length; var3++) {
            if (var1 >= this.field_1456![var3].field_1457 && var1 <= this.field_1456![var3].field_1459 && var2 >= this.field_1456![var3].field_1458 && var2 <= this.field_1456![var3].field_1460) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.bxz._wfz
    getDisplayCoord(arg0: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
        // 858 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.z;
        for (let var3 = 0; var3 < this.field_1456!.length; var3++) {
            if (arg0.level === this.field_1456![var3].level && var1 >= this.field_1456![var3].field_1457 && var1 <= this.field_1456![var3].field_1459 && var2 >= this.field_1456![var3].field_1458 && var2 <= this.field_1456![var3].field_1460) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_1456![var3].field_1461 - this.field_1456![var3].field_1457),
                    var2 + (this.field_1456![var3].field_1462 - this.field_1456![var3].field_1458)
                );
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.bxz._wga
    method_1441(arg0: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.z;
        for (let var3 = 0; var3 < this.field_1456!.length; var3++) {
            if (var1 >= this.field_1456![var3].field_1461 && var1 <= this.field_1456![var3].field_1463 && var2 >= this.field_1456![var3].field_1462 && var2 <= this.field_1456![var3].field_1464) {
                return new CoordGrid(
                    this.field_1456![var3].level,
                    var1 + (this.field_1456![var3].field_1457 - this.field_1456![var3].field_1461),
                    var2 + (this.field_1456![var3].field_1458 - this.field_1456![var3].field_1462)
                );
            }
        }
        return undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
