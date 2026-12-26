import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { PNG } from '../../../../image/PNG';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _gzd = calculateBounds
// Candidate method: _wgu = containsCoord
// Candidate method: _wgw = getDisplayCoord

// 854 obf: bootstrap.bxd
export class WorldMapAreaMetadata {
    // 854 obf: bootstrap.bxd._bj
    js5ResourceProvider!: {
        method_403: (arg0: unknown) => unknown;
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 854 obf: bootstrap.bxd._hh
    myID: number;
    // 854 obf: bootstrap.bxd._wej
    private field_3177: string | null;
    // 854 obf: bootstrap.bxd._vz
    field_3178: string | null;
    // 854 obf: bootstrap.bxd._wek
    private field_3179:
        | {
              level: number;
              field_3180: number;
              field_3181: number;
              field_3182: number;
              field_3183: number;
              field_3184: number;
              field_3185: number;
              field_3186: number;
              field_3187: number;
          }[]
        | null;
    // 854 obf: bootstrap.bxd._wel
    private field_3188:
        | {
              field_3189: number;
              field_3190: number;
              field_3191: number;
              field_3192: number;
              field_3193: number;
              field_3194: number;
              field_3195: number;
          }[]
        | null;
    // 854 obf: bootstrap.bxd._wen
    private field_3196:
        | {
              field_3189: number;
              field_3190: number;
              field_3191: number;
              field_3192: number;
              field_3197: number;
              field_3198: number;
              field_3193: number;
              field_3194: number;
              field_3195: number;
              field_3199: number;
              field_3200: number;
          }[]
        | null;
    // 854 obf: bootstrap.bxd._iri
    field_2680: number[][][] | null;
    // 854 obf: bootstrap.bxd._weo
    private field_3201: { texture: Texture2D } | null;
    // 854 obf: bootstrap.bxd._wep
    private field_3202: number;
    // 854 obf: bootstrap.bxd._weq
    private field_3203: number;
    // 854 obf: bootstrap.bxd.origin
    private origin: CoordGrid | null;
    // 854 obf: bootstrap.bxd._wer
    private field_3204: number;
    // 854 obf: bootstrap.bxd._wet
    private field_3205: boolean;
    // 854 obf: bootstrap.bxd._weu
    private field_3206: number;
    // 854 obf: bootstrap.bxd._wev
    private readonly field_3207: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 854 obf: bootstrap.bxd._bpr
    patchOrigin: { x: number; field_948: number };
    // 854 obf: bootstrap.bxd._wex
    private readonly field_3208: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 854 obf: bootstrap.bxd._wey
    private readonly field_3209: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 854 obf: bootstrap.bxd.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._xge
        field_3173?: Packet;
        // 854 obf: bootstrap._iri
        field_2680?: { method_112: () => number; g1: () => number };
        // 854 obf: bootstrap._hh
        myID?: number;
        // 854 obf: bootstrap._bj
        js5ResourceProvider?: unknown;
        // 854 obf: bootstrap._irq
        field_3174?: number;
        // 854 obf: bootstrap._irs
        field_3175?: number;
        // 854 obf: bootstrap._irt
        field_3176?: number;
    }) {
        this.myID = -1;
        this.field_3177 = null;
        this.field_3178 = null;
        this.field_3179 = null;
        this.field_3188 = null;
        this.field_3196 = null;
        this.field_2680 = null;
        this.field_3201 = null;
        this.field_3202 = 1;
        this.field_3203 = 1;
        this.origin = null;
        this.field_3204 = 255;
        this.field_3205 = true;
        this.field_3206 = -1;
        this.field_3207 = {
            displayMinX: MapConstants.field_989,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_990,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            field_948: 0
        };
        this.field_3208 = {
            displayMinX: MapConstants.field_987,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_988,
            displayMaxZ: 0
        };
        this.field_3209 = {
            displayMinX: MapConstants.field_989,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_990,
            displayMaxZ: 0
        };
        this.method_1(arg0);
    }

    // 854 obf: bootstrap.bxd._bg
    method_1(arg0: {
        // 854 obf: bootstrap._xge
        field_3173?: Packet;
        // 854 obf: bootstrap._iri
        field_2680?: { method_112: () => number; g1: () => number };
        // 854 obf: bootstrap._hh
        myID?: number;
        // 854 obf: bootstrap._bj
        js5ResourceProvider?: unknown;
        // 854 obf: bootstrap._irq
        field_3174?: number;
        // 854 obf: bootstrap._irs
        field_3175?: number;
        // 854 obf: bootstrap._irt
        field_3176?: number;
    }): void {
        if (arg0.field_3173 !== undefined && arg0.field_2680 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                method_403: (arg0: unknown) => unknown;
                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_3177 = arg0.field_3173.method_111();
            this.field_3178 = arg0.field_3173.method_111();
            this.origin = new CoordGrid(arg0.field_3173.g4());
            const var1 = arg0.field_3173.g4s();
            if (var1 !== -1) {
                this.field_3204 = var1;
            }
            this.field_3205 = arg0.field_3173.g1() === 1;
            this.field_3206 = arg0.field_3173.g1();
            arg0.field_3173.g1();
            const var2 = arg0.field_3173.g1();
            this.field_3179 = new Array<{
                level: number;
                field_3180: number;
                field_3181: number;
                field_3182: number;
                field_3183: number;
                field_3184: number;
                field_3185: number;
                field_3186: number;
                field_3187: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_3179[var3] = {
                    level: arg0.field_3173.g1(),
                    field_3180: arg0.field_3173.method_112(),
                    field_3181: arg0.field_3173.method_112(),
                    field_3182: arg0.field_3173.method_112(),
                    field_3183: arg0.field_3173.method_112(),
                    field_3184: arg0.field_3173.method_112(),
                    field_3185: arg0.field_3173.method_112(),
                    field_3186: arg0.field_3173.method_112(),
                    field_3187: arg0.field_3173.method_112()
                };
            }
            const var4 = arg0.field_2680.method_112();
            this.field_3188 = new Array<{
                field_3189: number;
                field_3190: number;
                field_3191: number;
                field_3192: number;
                field_3193: number;
                field_3194: number;
                field_3195: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3188[var5] = {
                    field_3189: arg0.field_2680.g1(),
                    field_3190: arg0.field_2680.g1(),
                    field_3191: arg0.field_2680.method_112(),
                    field_3192: arg0.field_2680.method_112(),
                    field_3193: arg0.field_2680.g1(),
                    field_3194: arg0.field_2680.method_112(),
                    field_3195: arg0.field_2680.method_112()
                };
            }
            const var6 = arg0.field_2680.method_112();
            this.field_3196 = new Array<{
                field_3189: number;
                field_3190: number;
                field_3191: number;
                field_3192: number;
                field_3197: number;
                field_3198: number;
                field_3193: number;
                field_3194: number;
                field_3195: number;
                field_3199: number;
                field_3200: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_3196[var7] = {
                    field_3189: arg0.field_2680.g1(),
                    field_3190: arg0.field_2680.g1(),
                    field_3191: arg0.field_2680.method_112(),
                    field_3192: arg0.field_2680.method_112(),
                    field_3197: arg0.field_2680.g1(),
                    field_3198: arg0.field_2680.g1(),
                    field_3193: arg0.field_2680.g1(),
                    field_3194: arg0.field_2680.method_112(),
                    field_3195: arg0.field_2680.method_112(),
                    field_3199: arg0.field_2680.g1(),
                    field_3200: arg0.field_2680.g1()
                };
            }
            this.field_3202 = arg0.field_2680.g1();
            this.field_3203 = arg0.field_2680.g1();
            this.method_1760();
        } else if (arg0.field_3174 !== undefined && arg0.field_3175 !== undefined && arg0.field_3176 !== undefined) {
            this.myID = -1;
            this.field_3177 = 'dummyarea';
            this.field_3178 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_3174, arg0.field_3175);
            this.field_3204 = 255;
            this.field_3205 = false;
            this.field_3206 = 0;
            this.field_3179 = new Array<{
                level: number;
                field_3180: number;
                field_3181: number;
                field_3182: number;
                field_3183: number;
                field_3184: number;
                field_3185: number;
                field_3186: number;
                field_3187: number;
            }>(1);
            this.field_3179[0] = {
                level: 0,
                field_3180: arg0.field_3174 - arg0.field_3176 / 2,
                field_3181: arg0.field_3175 - arg0.field_3176 / 2,
                field_3182: arg0.field_3174 + arg0.field_3176 / 2,
                field_3183: arg0.field_3175 + arg0.field_3176 / 2,
                field_3184: arg0.field_3174 - arg0.field_3176 / 2,
                field_3185: arg0.field_3175 - arg0.field_3176 / 2,
                field_3186: arg0.field_3174 + arg0.field_3176 / 2,
                field_3187: arg0.field_3175 + arg0.field_3176 / 2
            };
            this.field_3188 = new Array<{
                field_3189: number;
                field_3190: number;
                field_3191: number;
                field_3192: number;
                field_3193: number;
                field_3194: number;
                field_3195: number;
            }>(0);
            this.field_3196 = new Array<{
                field_3189: number;
                field_3190: number;
                field_3191: number;
                field_3192: number;
                field_3197: number;
                field_3198: number;
                field_3193: number;
                field_3194: number;
                field_3195: number;
                field_3199: number;
                field_3200: number;
            }>(0);
            this.field_3202 = 1;
            this.field_3203 = 1;
            this.method_1760();
        } else {
            throw new Error('1882 ');
        }
    }

    // 854 obf: bootstrap.bxd._wge
    method_2500(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.bxd._wgg
    method_2191(): string | null {
        return this.field_3177;
    }

    // 854 obf: bootstrap.bxd._wt
    method_2501(): string | null {
        return this.field_3178;
    }

    // 854 obf: bootstrap.bxd._wgh
    method_2502(): CoordGrid | null {
        return this.origin;
    }

    // 854 obf: bootstrap.bxd._wgi
    method_2503(): number {
        return this.field_3204;
    }

    // 854 obf: bootstrap.bxd._wgj
    method_2504(): boolean {
        return this.field_3205;
    }

    // 854 obf: bootstrap.bxd._wgl
    method_2505(): number {
        return this.field_3206;
    }

    // 854 obf: bootstrap.bxd._nzo
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_3188!.length !== 0 || this.field_3196!.length !== 0)) {
            return this.field_3209;
        } else {
            return this.field_3207;
        }
    }

    // 854 obf: bootstrap.bxd._qnd
    method_70(): unknown {
        return this.patchOrigin;
    }

    // 854 obf: bootstrap.bxd._wgn
    method_1499(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_3201 === null) {
            const var1 = this.js5ResourceProvider.method_403(Js5Archive.field_667);
            const var2 = 2;
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.field_667, var2, this.myID, Js5FetchPriority.field_463);
            if (var3 === null) {
                return null;
            }
            const var4 = new PNG({
                field_1164: var3.getData(),
                field_1165: false
            });
            (this.field_3201 as { texture: Texture2D } | { texture: Texture2D; field_1520: number; field_1521: number } | null) = {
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
                )(arg0, var4.getWidth(), var4.getHeight(), var4.method_1145(), false, true, false),
                field_1520: (1 / this.field_3202) * 32767,
                field_1521: (1 / this.field_3203) * 32767
            };
            this.field_3201!.texture.method_315();
        }
        return this.field_3201;
    }

    // 854 obf: bootstrap.bxd._wgr
    method_2506(): void {
        if (this.field_3201 !== null) {
            this.field_3201.texture.method_302();
            this.field_3201 = null;
        }
    }

    // 854 obf: bootstrap.bxd._gzd
    method_1760(): void {
        for (let var1 = 0; var1 < this.field_3179!.length; var1++) {
            if (this.field_3179![var1].field_3180 < this.field_3207.displayMinX) {
                this.field_3207.displayMinX = this.field_3179![var1].field_3180;
            }
            if (this.field_3179![var1].field_3182 > this.field_3207.displayMaxX) {
                this.field_3207.displayMaxX = this.field_3179![var1].field_3182;
            }
            if (this.field_3179![var1].field_3181 < this.field_3207.displayMinZ) {
                this.field_3207.displayMinZ = this.field_3179![var1].field_3181;
            }
            if (this.field_3179![var1].field_3183 > this.field_3207.displayMaxZ) {
                this.field_3207.displayMaxZ = this.field_3179![var1].field_3183;
            }
        }
        this.patchOrigin.x = (this.field_3207.displayMinX + this.field_3207.displayMaxX) / 2;
        this.patchOrigin.field_948 = (this.field_3207.displayMinZ + this.field_3207.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_3188!.length; var2++) {
            const var3 = this.field_3188![var2].field_3194 * MapConstants.field_980;
            const var4 = this.field_3188![var2].field_3195 * MapConstants.field_980;
            const var5 = var3 + MapConstants.field_980 - 1;
            const var6 = var4 + MapConstants.field_980 - 1;
            if (var3 < this.field_3208.displayMinX) {
                this.field_3208.displayMinX = var3;
            }
            if (var5 > this.field_3208.displayMaxX) {
                this.field_3208.displayMaxX = var5;
            }
            if (var4 < this.field_3208.displayMinZ) {
                this.field_3208.displayMinZ = var4;
            }
            if (var6 > this.field_3208.displayMaxZ) {
                this.field_3208.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_3196!.length; var7++) {
            const var8 = this.field_3196![var7].field_3194 * MapConstants.field_980 + this.field_3196![var7].field_3199;
            const var9 = this.field_3196![var7].field_3195 * MapConstants.field_980 + this.field_3196![var7].field_3200;
            if (var8 < this.field_3208.displayMinX) {
                this.field_3208.displayMinX = var8;
            }
            if (var8 > this.field_3208.displayMaxX) {
                this.field_3208.displayMaxX = var8;
            }
            if (var9 < this.field_3208.displayMinZ) {
                this.field_3208.displayMinZ = var9;
            }
            if (var9 > this.field_3208.displayMaxZ) {
                this.field_3208.displayMaxZ = var9;
            }
        }
        this.field_3209.displayMinX = this.field_3208.displayMinX * MapConstants.field_981;
        this.field_3209.displayMaxX = this.field_3208.displayMaxX * MapConstants.field_981 + MapConstants.field_981 - 1;
        this.field_3209.displayMinZ = this.field_3208.displayMinZ * MapConstants.field_981;
        this.field_3209.displayMaxZ = this.field_3208.displayMaxZ * MapConstants.field_981 + MapConstants.field_981 - 1;
    }

    // 854 obf: bootstrap.bxd._wgt
    method_2507(): number[][][] | null {
        if (this.field_2680 !== null) {
            return this.field_2680;
        }
        this.field_2680 = new Array<number[][]>(MapConstants.field_91);
        const var1 = this.field_3208.displayMaxX - this.field_3208.displayMinX + 1;
        const var2 = this.field_3208.displayMaxZ - this.field_3208.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.field_91; var3++) {
            this.field_2680[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_2680[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_2680[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_3188!.length; var6++) {
            const var7 = this.field_3188![var6];
            const var8 = var7.field_3191 * MapConstants.field_980;
            const var9 = var7.field_3192 * MapConstants.field_980;
            const var10 = var7.field_3194 * MapConstants.field_980 - this.field_3208.displayMinX;
            const var11 = var7.field_3195 * MapConstants.field_980 - this.field_3208.displayMinZ;
            for (let var12 = 0; var12 < var7.field_3190; var12++) {
                for (let var13 = 0; var13 < MapConstants.field_980; var13++) {
                    for (let var14 = 0; var14 < MapConstants.field_980; var14++) {
                        this.field_2680[var7.field_3193 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_3189 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_3196!.length; var15++) {
            const var16 = this.field_3196![var15];
            const var17 = var16.field_3191 * MapConstants.field_980 + var16.field_3197;
            const var18 = var16.field_3192 * MapConstants.field_980 + var16.field_3198;
            const var19 = var16.field_3194 * MapConstants.field_980 + var16.field_3199 - this.field_3208.displayMinX;
            const var20 = var16.field_3195 * MapConstants.field_980 + var16.field_3200 - this.field_3208.displayMinZ;
            for (let var21 = 0; var21 < var16.field_3190; var21++) {
                this.field_2680[var16.field_3193 + var21][var19][var20] = ((var16.field_3189 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_2680;
    }

    // 854 obf: bootstrap.bxd._wgu
    method_2508(arg0: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.field_948;
        for (let var3 = 0; var3 < this.field_3179!.length; var3++) {
            if (var1 >= this.field_3179![var3].field_3180 && var1 <= this.field_3179![var3].field_3182 && var2 >= this.field_3179![var3].field_3181 && var2 <= this.field_3179![var3].field_3183) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.bxd._wgw
    method_2465(arg0: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
        // 854 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_948;
        for (let var3 = 0; var3 < this.field_3179!.length; var3++) {
            if (arg0.level === this.field_3179![var3].level && var1 >= this.field_3179![var3].field_3180 && var1 <= this.field_3179![var3].field_3182 && var2 >= this.field_3179![var3].field_3181 && var2 <= this.field_3179![var3].field_3183) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_3179![var3].field_3184 - this.field_3179![var3].field_3180),
                    var2 + (this.field_3179![var3].field_3185 - this.field_3179![var3].field_3181)
                );
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.bxd._wgx
    method_2466(arg0: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_948;
        for (let var3 = 0; var3 < this.field_3179!.length; var3++) {
            if (var1 >= this.field_3179![var3].field_3184 && var1 <= this.field_3179![var3].field_3186 && var2 >= this.field_3179![var3].field_3185 && var2 <= this.field_3179![var3].field_3187) {
                return new CoordGrid(
                    this.field_3179![var3].level,
                    var1 + (this.field_3179![var3].field_3180 - this.field_3179![var3].field_3184),
                    var2 + (this.field_3179![var3].field_3181 - this.field_3179![var3].field_3185)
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
