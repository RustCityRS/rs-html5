import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { PNG } from '../../../../image/PNG';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _gzo = calculateBounds
// Candidate method: _wgf = containsCoord
// Candidate method: _wgh = getDisplayCoord

// 855 obf: bootstrap.vg
export class WorldMapAreaMetadata {
    // 855 obf: bootstrap.vg._bj
    js5ResourceProvider!: {
        method_155: (arg0: unknown) => unknown;
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 855 obf: bootstrap.vg._he
    myID: number;
    // 855 obf: bootstrap.vg._wdr
    private field_3015: string | null;
    // 855 obf: bootstrap.vg._vu
    field_2978: string | null;
    // 855 obf: bootstrap.vg._wdt
    private field_3016:
        | {
              level: number;
              field_3017: number;
              field_3018: number;
              field_3019: number;
              field_3020: number;
              field_3021: number;
              field_3022: number;
              field_3023: number;
              field_3024: number;
          }[]
        | null;
    // 855 obf: bootstrap.vg._wdv
    private field_3025:
        | {
              field_3026: number;
              field_3027: number;
              field_3028: number;
              field_3029: number;
              field_3030: number;
              field_3031: number;
              field_3032: number;
          }[]
        | null;
    // 855 obf: bootstrap.vg._wdx
    private field_3033:
        | {
              field_3026: number;
              field_3027: number;
              field_3028: number;
              field_3029: number;
              field_3034: number;
              field_3035: number;
              field_3030: number;
              field_3031: number;
              field_3032: number;
              field_3036: number;
              field_3037: number;
          }[]
        | null;
    // 855 obf: bootstrap.vg._iri
    field_3011: number[][][] | null;
    // 855 obf: bootstrap.vg._wdy
    private field_3038: { texture: Texture2D } | null;
    // 855 obf: bootstrap.vg._wea
    private field_3039: number;
    // 855 obf: bootstrap.vg._wec
    private field_3040: number;
    // 855 obf: bootstrap.vg.origin
    private origin: CoordGrid | null;
    // 855 obf: bootstrap.vg._wed
    private field_3041: number;
    // 855 obf: bootstrap.vg._wef
    private field_3042: boolean;
    // 855 obf: bootstrap.vg._weg
    private field_3043: number;
    // 855 obf: bootstrap.vg._weh
    private readonly field_3044: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 855 obf: bootstrap.vg._bpl
    patchOrigin: { x: number; field_1636: number };
    // 855 obf: bootstrap.vg._wej
    private readonly field_3045: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 855 obf: bootstrap.vg._wel
    private readonly field_3046: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 855 obf: bootstrap.vg.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._xgd
        field_3010?: Packet;
        // 855 obf: bootstrap._iri
        field_3011?: { method_142: () => number; g1: () => number };
        // 855 obf: bootstrap._he
        myID?: number;
        // 855 obf: bootstrap._bj
        js5ResourceProvider?: unknown;
        // 855 obf: bootstrap._irs
        field_3012?: number;
        // 855 obf: bootstrap._irt
        field_3013?: number;
        // 855 obf: bootstrap._iru
        field_3014?: number;
    }) {
        this.myID = -1;
        this.field_3015 = null;
        this.field_2978 = null;
        this.field_3016 = null;
        this.field_3025 = null;
        this.field_3033 = null;
        this.field_3011 = null;
        this.field_3038 = null;
        this.field_3039 = 1;
        this.field_3040 = 1;
        this.origin = null;
        this.field_3041 = 255;
        this.field_3042 = true;
        this.field_3043 = -1;
        this.field_3044 = {
            displayMinX: MapConstants.field_1425,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1426,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            field_1636: 0
        };
        this.field_3045 = {
            displayMinX: MapConstants.field_1423,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1424,
            displayMaxZ: 0
        };
        this.field_3046 = {
            displayMinX: MapConstants.field_1425,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1426,
            displayMaxZ: 0
        };
        this.method_1(arg0);
    }

    // 855 obf: bootstrap.vg._bg
    method_1(arg0: {
        // 855 obf: bootstrap._xgd
        field_3010?: Packet;
        // 855 obf: bootstrap._iri
        field_3011?: { method_142: () => number; g1: () => number };
        // 855 obf: bootstrap._he
        myID?: number;
        // 855 obf: bootstrap._bj
        js5ResourceProvider?: unknown;
        // 855 obf: bootstrap._irs
        field_3012?: number;
        // 855 obf: bootstrap._irt
        field_3013?: number;
        // 855 obf: bootstrap._iru
        field_3014?: number;
    }): void {
        if (arg0.field_3010 !== undefined && arg0.field_3011 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                method_155: (arg0: unknown) => unknown;
                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_3015 = arg0.field_3010.method_661();
            this.field_2978 = arg0.field_3010.method_661();
            this.origin = new CoordGrid(arg0.field_3010.g4());
            const var1 = arg0.field_3010.g4s();
            if (var1 !== -1) {
                this.field_3041 = var1;
            }
            this.field_3042 = arg0.field_3010.g1() === 1;
            this.field_3043 = arg0.field_3010.g1();
            arg0.field_3010.g1();
            const var2 = arg0.field_3010.g1();
            this.field_3016 = new Array<{
                level: number;
                field_3017: number;
                field_3018: number;
                field_3019: number;
                field_3020: number;
                field_3021: number;
                field_3022: number;
                field_3023: number;
                field_3024: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_3016[var3] = {
                    level: arg0.field_3010.g1(),
                    field_3017: arg0.field_3010.method_142(),
                    field_3018: arg0.field_3010.method_142(),
                    field_3019: arg0.field_3010.method_142(),
                    field_3020: arg0.field_3010.method_142(),
                    field_3021: arg0.field_3010.method_142(),
                    field_3022: arg0.field_3010.method_142(),
                    field_3023: arg0.field_3010.method_142(),
                    field_3024: arg0.field_3010.method_142()
                };
            }
            const var4 = arg0.field_3011.method_142();
            this.field_3025 = new Array<{
                field_3026: number;
                field_3027: number;
                field_3028: number;
                field_3029: number;
                field_3030: number;
                field_3031: number;
                field_3032: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3025[var5] = {
                    field_3026: arg0.field_3011.g1(),
                    field_3027: arg0.field_3011.g1(),
                    field_3028: arg0.field_3011.method_142(),
                    field_3029: arg0.field_3011.method_142(),
                    field_3030: arg0.field_3011.g1(),
                    field_3031: arg0.field_3011.method_142(),
                    field_3032: arg0.field_3011.method_142()
                };
            }
            const var6 = arg0.field_3011.method_142();
            this.field_3033 = new Array<{
                field_3026: number;
                field_3027: number;
                field_3028: number;
                field_3029: number;
                field_3034: number;
                field_3035: number;
                field_3030: number;
                field_3031: number;
                field_3032: number;
                field_3036: number;
                field_3037: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_3033[var7] = {
                    field_3026: arg0.field_3011.g1(),
                    field_3027: arg0.field_3011.g1(),
                    field_3028: arg0.field_3011.method_142(),
                    field_3029: arg0.field_3011.method_142(),
                    field_3034: arg0.field_3011.g1(),
                    field_3035: arg0.field_3011.g1(),
                    field_3030: arg0.field_3011.g1(),
                    field_3031: arg0.field_3011.method_142(),
                    field_3032: arg0.field_3011.method_142(),
                    field_3036: arg0.field_3011.g1(),
                    field_3037: arg0.field_3011.g1()
                };
            }
            this.field_3039 = arg0.field_3011.g1();
            this.field_3040 = arg0.field_3011.g1();
            this.method_2189();
        } else if (arg0.field_3012 !== undefined && arg0.field_3013 !== undefined && arg0.field_3014 !== undefined) {
            this.myID = -1;
            this.field_3015 = 'dummyarea';
            this.field_2978 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_3012, arg0.field_3013);
            this.field_3041 = 255;
            this.field_3042 = false;
            this.field_3043 = 0;
            this.field_3016 = new Array<{
                level: number;
                field_3017: number;
                field_3018: number;
                field_3019: number;
                field_3020: number;
                field_3021: number;
                field_3022: number;
                field_3023: number;
                field_3024: number;
            }>(1);
            this.field_3016[0] = {
                level: 0,
                field_3017: arg0.field_3012 - arg0.field_3014 / 2,
                field_3018: arg0.field_3013 - arg0.field_3014 / 2,
                field_3019: arg0.field_3012 + arg0.field_3014 / 2,
                field_3020: arg0.field_3013 + arg0.field_3014 / 2,
                field_3021: arg0.field_3012 - arg0.field_3014 / 2,
                field_3022: arg0.field_3013 - arg0.field_3014 / 2,
                field_3023: arg0.field_3012 + arg0.field_3014 / 2,
                field_3024: arg0.field_3013 + arg0.field_3014 / 2
            };
            this.field_3025 = new Array<{
                field_3026: number;
                field_3027: number;
                field_3028: number;
                field_3029: number;
                field_3030: number;
                field_3031: number;
                field_3032: number;
            }>(0);
            this.field_3033 = new Array<{
                field_3026: number;
                field_3027: number;
                field_3028: number;
                field_3029: number;
                field_3034: number;
                field_3035: number;
                field_3030: number;
                field_3031: number;
                field_3032: number;
                field_3036: number;
                field_3037: number;
            }>(0);
            this.field_3039 = 1;
            this.field_3040 = 1;
            this.method_2189();
        } else {
            throw new Error('1673 ');
        }
    }

    // 855 obf: bootstrap.vg._wfq
    method_2784(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.vg._wfr
    method_2785(): string | null {
        return this.field_3015;
    }

    // 855 obf: bootstrap.vg._wq
    method_2760(): string | null {
        return this.field_2978;
    }

    // 855 obf: bootstrap.vg._wfs
    method_2786(): CoordGrid | null {
        return this.origin;
    }

    // 855 obf: bootstrap.vg._wfu
    method_2787(): number {
        return this.field_3041;
    }

    // 855 obf: bootstrap.vg._wfw
    method_2788(): boolean {
        return this.field_3042;
    }

    // 855 obf: bootstrap.vg._wfx
    method_2789(): number {
        return this.field_3043;
    }

    // 855 obf: bootstrap.vg._nzx
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_3025!.length !== 0 || this.field_3033!.length !== 0)) {
            return this.field_3046;
        } else {
            return this.field_3044;
        }
    }

    // 855 obf: bootstrap.vg._qnh
    method_930(): unknown {
        return this.patchOrigin;
    }

    // 855 obf: bootstrap.vg._wfy
    method_2578(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_3038 === null) {
            const var1 = this.js5ResourceProvider.method_155(Js5Archive.field_406);
            const var2 = 2;
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.field_406, var2, this.myID, Js5FetchPriority.field_324);
            if (var3 === null) {
                return null;
            }
            const var4 = new PNG({
                field_1731: var3.getData(),
                field_1732: false
            });
            (this.field_3038 as { texture: Texture2D } | { texture: Texture2D; field_2874: number; field_2875: number } | null) = {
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
                )(arg0, var4.getWidth(), var4.getHeight(), var4.method_1546(), false, true, false),
                field_2874: (1 / this.field_3039) * 32767,
                field_2875: (1 / this.field_3040) * 32767
            };
            this.field_3038!.texture.method_105();
        }
        return this.field_3038;
    }

    // 855 obf: bootstrap.vg._wgc
    method_2790(): void {
        if (this.field_3038 !== null) {
            this.field_3038.texture.method_93();
            this.field_3038 = null;
        }
    }

    // 855 obf: bootstrap.vg._gzo
    method_2189(): void {
        for (let var1 = 0; var1 < this.field_3016!.length; var1++) {
            if (this.field_3016![var1].field_3017 < this.field_3044.displayMinX) {
                this.field_3044.displayMinX = this.field_3016![var1].field_3017;
            }
            if (this.field_3016![var1].field_3019 > this.field_3044.displayMaxX) {
                this.field_3044.displayMaxX = this.field_3016![var1].field_3019;
            }
            if (this.field_3016![var1].field_3018 < this.field_3044.displayMinZ) {
                this.field_3044.displayMinZ = this.field_3016![var1].field_3018;
            }
            if (this.field_3016![var1].field_3020 > this.field_3044.displayMaxZ) {
                this.field_3044.displayMaxZ = this.field_3016![var1].field_3020;
            }
        }
        this.patchOrigin.x = (this.field_3044.displayMinX + this.field_3044.displayMaxX) / 2;
        this.patchOrigin.field_1636 = (this.field_3044.displayMinZ + this.field_3044.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_3025!.length; var2++) {
            const var3 = this.field_3025![var2].field_3031 * MapConstants.field_1416;
            const var4 = this.field_3025![var2].field_3032 * MapConstants.field_1416;
            const var5 = var3 + MapConstants.field_1416 - 1;
            const var6 = var4 + MapConstants.field_1416 - 1;
            if (var3 < this.field_3045.displayMinX) {
                this.field_3045.displayMinX = var3;
            }
            if (var5 > this.field_3045.displayMaxX) {
                this.field_3045.displayMaxX = var5;
            }
            if (var4 < this.field_3045.displayMinZ) {
                this.field_3045.displayMinZ = var4;
            }
            if (var6 > this.field_3045.displayMaxZ) {
                this.field_3045.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_3033!.length; var7++) {
            const var8 = this.field_3033![var7].field_3031 * MapConstants.field_1416 + this.field_3033![var7].field_3036;
            const var9 = this.field_3033![var7].field_3032 * MapConstants.field_1416 + this.field_3033![var7].field_3037;
            if (var8 < this.field_3045.displayMinX) {
                this.field_3045.displayMinX = var8;
            }
            if (var8 > this.field_3045.displayMaxX) {
                this.field_3045.displayMaxX = var8;
            }
            if (var9 < this.field_3045.displayMinZ) {
                this.field_3045.displayMinZ = var9;
            }
            if (var9 > this.field_3045.displayMaxZ) {
                this.field_3045.displayMaxZ = var9;
            }
        }
        this.field_3046.displayMinX = this.field_3045.displayMinX * MapConstants.field_1417;
        this.field_3046.displayMaxX = this.field_3045.displayMaxX * MapConstants.field_1417 + MapConstants.field_1417 - 1;
        this.field_3046.displayMinZ = this.field_3045.displayMinZ * MapConstants.field_1417;
        this.field_3046.displayMaxZ = this.field_3045.displayMaxZ * MapConstants.field_1417 + MapConstants.field_1417 - 1;
    }

    // 855 obf: bootstrap.vg._wgd
    method_2791(): number[][][] | null {
        if (this.field_3011 !== null) {
            return this.field_3011;
        }
        this.field_3011 = new Array<number[][]>(MapConstants.field_722);
        const var1 = this.field_3045.displayMaxX - this.field_3045.displayMinX + 1;
        const var2 = this.field_3045.displayMaxZ - this.field_3045.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.field_722; var3++) {
            this.field_3011[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_3011[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_3011[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_3025!.length; var6++) {
            const var7 = this.field_3025![var6];
            const var8 = var7.field_3028 * MapConstants.field_1416;
            const var9 = var7.field_3029 * MapConstants.field_1416;
            const var10 = var7.field_3031 * MapConstants.field_1416 - this.field_3045.displayMinX;
            const var11 = var7.field_3032 * MapConstants.field_1416 - this.field_3045.displayMinZ;
            for (let var12 = 0; var12 < var7.field_3027; var12++) {
                for (let var13 = 0; var13 < MapConstants.field_1416; var13++) {
                    for (let var14 = 0; var14 < MapConstants.field_1416; var14++) {
                        this.field_3011[var7.field_3030 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_3026 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_3033!.length; var15++) {
            const var16 = this.field_3033![var15];
            const var17 = var16.field_3028 * MapConstants.field_1416 + var16.field_3034;
            const var18 = var16.field_3029 * MapConstants.field_1416 + var16.field_3035;
            const var19 = var16.field_3031 * MapConstants.field_1416 + var16.field_3036 - this.field_3045.displayMinX;
            const var20 = var16.field_3032 * MapConstants.field_1416 + var16.field_3037 - this.field_3045.displayMinZ;
            for (let var21 = 0; var21 < var16.field_3027; var21++) {
                this.field_3011[var16.field_3030 + var21][var19][var20] = ((var16.field_3026 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_3011;
    }

    // 855 obf: bootstrap.vg._wgf
    method_2792(arg0: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.field_1636;
        for (let var3 = 0; var3 < this.field_3016!.length; var3++) {
            if (var1 >= this.field_3016![var3].field_3017 && var1 <= this.field_3016![var3].field_3019 && var2 >= this.field_3016![var3].field_3018 && var2 <= this.field_3016![var3].field_3020) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.vg._wgh
    method_2793(arg0: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
        // 855 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1636;
        for (let var3 = 0; var3 < this.field_3016!.length; var3++) {
            if (arg0.level === this.field_3016![var3].level && var1 >= this.field_3016![var3].field_3017 && var1 <= this.field_3016![var3].field_3019 && var2 >= this.field_3016![var3].field_3018 && var2 <= this.field_3016![var3].field_3020) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_3016![var3].field_3021 - this.field_3016![var3].field_3017),
                    var2 + (this.field_3016![var3].field_3022 - this.field_3016![var3].field_3018)
                );
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.vg._wgj
    method_2794(arg0: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1636;
        for (let var3 = 0; var3 < this.field_3016!.length; var3++) {
            if (var1 >= this.field_3016![var3].field_3021 && var1 <= this.field_3016![var3].field_3023 && var2 >= this.field_3016![var3].field_3022 && var2 <= this.field_3016![var3].field_3024) {
                return new CoordGrid(
                    this.field_3016![var3].level,
                    var1 + (this.field_3016![var3].field_3017 - this.field_3016![var3].field_3021),
                    var2 + (this.field_3016![var3].field_3018 - this.field_3016![var3].field_3022)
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
