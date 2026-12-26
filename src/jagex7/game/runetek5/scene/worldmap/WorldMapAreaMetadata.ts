import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { class_43 } from '../../../../unidentified/class_43';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _gsv = calculateBounds
// Candidate method: _uqz = containsCoord
// Candidate method: _urb = getDisplayCoord

// 780 obf: bootstrap.nj
export class WorldMapAreaMetadata {
    // 780 obf: bootstrap.nj._bo
    js5ResourceProvider!: {
        method_537: (arg0: unknown) => { method_497: (arg0: string) => unknown };
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 780 obf: bootstrap.nj._gv
    myID: number;
    // 780 obf: bootstrap.nj._uog
    private field_3172: string | null;
    // 780 obf: bootstrap.nj._vu
    field_3173: string | null;
    // 780 obf: bootstrap.nj._uoh
    private field_3174:
        | {
              level: number;
              field_3175: number;
              field_3176: number;
              field_3177: number;
              field_3178: number;
              field_3179: number;
              field_3180: number;
              field_3181: number;
              field_3182: number;
          }[]
        | null;
    // 780 obf: bootstrap.nj._uoi
    private field_3183:
        | {
              field_3184: number;
              field_3185: number;
              field_3186: number;
              field_3187: number;
              field_3188: number;
              field_3189: number;
              field_3190: number;
          }[]
        | null;
    // 780 obf: bootstrap.nj._uok
    private field_3191:
        | {
              field_3184: number;
              field_3185: number;
              field_3186: number;
              field_3187: number;
              field_3192: number;
              field_3193: number;
              field_3188: number;
              field_3189: number;
              field_3190: number;
              field_3194: number;
              field_3195: number;
          }[]
        | null;
    // 780 obf: bootstrap.nj._ihb
    field_3168: number[][][] | null;
    // 780 obf: bootstrap.nj._uom
    private field_3196: { texture: Texture2D } | null;
    // 780 obf: bootstrap.nj._uoo
    private field_3197: number;
    // 780 obf: bootstrap.nj._uop
    private field_3198: number;
    // 780 obf: bootstrap.nj.origin
    private origin: CoordGrid | null;
    // 780 obf: bootstrap.nj._uor
    private field_3199: number;
    // 780 obf: bootstrap.nj._uos
    private field_3200: boolean;
    // 780 obf: bootstrap.nj._uot
    private field_3201: number;
    // 780 obf: bootstrap.nj._uou
    private readonly field_3202: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 780 obf: bootstrap.nj._bpi
    patchOrigin: { x: number; field_954: number };
    // 780 obf: bootstrap.nj._uow
    private readonly field_3203: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 780 obf: bootstrap.nj._uox
    private readonly field_3204: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 780 obf: bootstrap.nj.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._vlx
        field_3167?: Packet;
        // 780 obf: bootstrap._ihb
        field_3168?: { method_69: () => number; g1: () => number };
        // 780 obf: bootstrap._gv
        myID?: number;
        // 780 obf: bootstrap._bo
        js5ResourceProvider?: unknown;
        // 780 obf: bootstrap._ihl
        field_3169?: number;
        // 780 obf: bootstrap._ihm
        field_3170?: number;
        // 780 obf: bootstrap._ihn
        field_3171?: number;
    }) {
        this.myID = -1;
        this.field_3172 = null;
        this.field_3173 = null;
        this.field_3174 = null;
        this.field_3183 = null;
        this.field_3191 = null;
        this.field_3168 = null;
        this.field_3196 = null;
        this.field_3197 = 1;
        this.field_3198 = 1;
        this.origin = null;
        this.field_3199 = 255;
        this.field_3200 = true;
        this.field_3201 = -1;
        this.field_3202 = {
            displayMinX: MapConstants.field_944,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_945,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            field_954: 0
        };
        this.field_3203 = {
            displayMinX: MapConstants.field_942,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_943,
            displayMaxZ: 0
        };
        this.field_3204 = {
            displayMinX: MapConstants.field_944,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_945,
            displayMaxZ: 0
        };
        this.method_7(arg0);
    }

    // 780 obf: bootstrap.nj._bi
    method_7(arg0: {
        // 780 obf: bootstrap._vlx
        field_3167?: Packet;
        // 780 obf: bootstrap._ihb
        field_3168?: { method_69: () => number; g1: () => number };
        // 780 obf: bootstrap._gv
        myID?: number;
        // 780 obf: bootstrap._bo
        js5ResourceProvider?: unknown;
        // 780 obf: bootstrap._ihl
        field_3169?: number;
        // 780 obf: bootstrap._ihm
        field_3170?: number;
        // 780 obf: bootstrap._ihn
        field_3171?: number;
    }): void {
        if (arg0.field_3167 !== undefined && arg0.field_3168 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                method_537: (arg0: unknown) => { method_497: (arg0: string) => unknown };
                getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_3172 = arg0.field_3167.method_315();
            this.field_3173 = arg0.field_3167.method_315();
            this.origin = new CoordGrid(arg0.field_3167.g4());
            const var1 = arg0.field_3167.g4s();
            if (var1 !== -1) {
                this.field_3199 = var1;
            }
            this.field_3200 = arg0.field_3167.g1() === 1;
            this.field_3201 = arg0.field_3167.g1();
            arg0.field_3167.g1();
            const var2 = arg0.field_3167.g1();
            this.field_3174 = new Array<{
                level: number;
                field_3175: number;
                field_3176: number;
                field_3177: number;
                field_3178: number;
                field_3179: number;
                field_3180: number;
                field_3181: number;
                field_3182: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_3174[var3] = {
                    level: arg0.field_3167.g1(),
                    field_3175: arg0.field_3167.method_69(),
                    field_3176: arg0.field_3167.method_69(),
                    field_3177: arg0.field_3167.method_69(),
                    field_3178: arg0.field_3167.method_69(),
                    field_3179: arg0.field_3167.method_69(),
                    field_3180: arg0.field_3167.method_69(),
                    field_3181: arg0.field_3167.method_69(),
                    field_3182: arg0.field_3167.method_69()
                };
            }
            const var4 = arg0.field_3168.method_69();
            this.field_3183 = new Array<{
                field_3184: number;
                field_3185: number;
                field_3186: number;
                field_3187: number;
                field_3188: number;
                field_3189: number;
                field_3190: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3183[var5] = {
                    field_3184: arg0.field_3168.g1(),
                    field_3185: arg0.field_3168.g1(),
                    field_3186: arg0.field_3168.method_69(),
                    field_3187: arg0.field_3168.method_69(),
                    field_3188: arg0.field_3168.g1(),
                    field_3189: arg0.field_3168.method_69(),
                    field_3190: arg0.field_3168.method_69()
                };
            }
            const var6 = arg0.field_3168.method_69();
            this.field_3191 = new Array<{
                field_3184: number;
                field_3185: number;
                field_3186: number;
                field_3187: number;
                field_3192: number;
                field_3193: number;
                field_3188: number;
                field_3189: number;
                field_3190: number;
                field_3194: number;
                field_3195: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_3191[var7] = {
                    field_3184: arg0.field_3168.g1(),
                    field_3185: arg0.field_3168.g1(),
                    field_3186: arg0.field_3168.method_69(),
                    field_3187: arg0.field_3168.method_69(),
                    field_3192: arg0.field_3168.g1(),
                    field_3193: arg0.field_3168.g1(),
                    field_3188: arg0.field_3168.g1(),
                    field_3189: arg0.field_3168.method_69(),
                    field_3190: arg0.field_3168.method_69(),
                    field_3194: arg0.field_3168.g1(),
                    field_3195: arg0.field_3168.g1()
                };
            }
            this.field_3197 = arg0.field_3168.g1();
            this.field_3198 = arg0.field_3168.g1();
            this.method_1536();
        } else if (arg0.field_3169 !== undefined && arg0.field_3170 !== undefined && arg0.field_3171 !== undefined) {
            this.myID = -1;
            this.field_3172 = 'dummyarea';
            this.field_3173 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_3169, arg0.field_3170);
            this.field_3199 = 255;
            this.field_3200 = false;
            this.field_3201 = 0;
            this.field_3174 = new Array<{
                level: number;
                field_3175: number;
                field_3176: number;
                field_3177: number;
                field_3178: number;
                field_3179: number;
                field_3180: number;
                field_3181: number;
                field_3182: number;
            }>(1);
            this.field_3174[0] = {
                level: 0,
                field_3175: arg0.field_3169 - arg0.field_3171 / 2,
                field_3176: arg0.field_3170 - arg0.field_3171 / 2,
                field_3177: arg0.field_3169 + arg0.field_3171 / 2,
                field_3178: arg0.field_3170 + arg0.field_3171 / 2,
                field_3179: arg0.field_3169 - arg0.field_3171 / 2,
                field_3180: arg0.field_3170 - arg0.field_3171 / 2,
                field_3181: arg0.field_3169 + arg0.field_3171 / 2,
                field_3182: arg0.field_3170 + arg0.field_3171 / 2
            };
            this.field_3183 = new Array<{
                field_3184: number;
                field_3185: number;
                field_3186: number;
                field_3187: number;
                field_3188: number;
                field_3189: number;
                field_3190: number;
            }>(0);
            this.field_3191 = new Array<{
                field_3184: number;
                field_3185: number;
                field_3186: number;
                field_3187: number;
                field_3192: number;
                field_3193: number;
                field_3188: number;
                field_3189: number;
                field_3190: number;
                field_3194: number;
                field_3195: number;
            }>(0);
            this.field_3197 = 1;
            this.field_3198 = 1;
            this.method_1536();
        } else {
            throw new Error('1460 ');
        }
    }

    // 780 obf: bootstrap.nj._uqg
    method_2832(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.nj._uqh
    method_2833(): string | null {
        return this.field_3172;
    }

    // 780 obf: bootstrap.nj._wr
    method_2834(): string | null {
        return this.field_3173;
    }

    // 780 obf: bootstrap.nj._uqj
    method_2835(): CoordGrid | null {
        return this.origin;
    }

    // 780 obf: bootstrap.nj._uql
    method_2836(): number {
        return this.field_3199;
    }

    // 780 obf: bootstrap.nj._uqn
    method_2837(): boolean {
        return this.field_3200;
    }

    // 780 obf: bootstrap.nj._uqo
    method_2838(): number {
        return this.field_3201;
    }

    // 780 obf: bootstrap.nj._ngb
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_3183!.length !== 0 || this.field_3191!.length !== 0)) {
            return this.field_3204;
        } else {
            return this.field_3202;
        }
    }

    // 780 obf: bootstrap.nj._pnd
    method_1026(): unknown {
        return this.patchOrigin;
    }

    // 780 obf: bootstrap.nj._uqq
    method_2425(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_3196 === null) {
            const var1 = this.js5ResourceProvider.method_537(Js5Archive.field_889);
            const var2 = var1.method_497('compositetexture');
            if (var2 === undefined) {
                return undefined;
            }
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.field_889, var2, this.myID, Js5FetchPriority.field_574);
            if (var3 === null) {
                return null;
            }
            const var4 = (class_43 as ((arg0: { field_3165: unknown; field_3166: false }) => class_43) & typeof class_43)({
                field_3165: var3.getData(),
                field_3166: false
            });
            (this.field_3196 as { texture: Texture2D } | { texture: Texture2D; field_3205: number; field_3206: number } | null) = {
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
                )(arg0, var4.getWidth(), var4.getHeight(), var4.method_2831(), false, true, false),
                field_3205: (1 / this.field_3197) * 32767,
                field_3206: (1 / this.field_3198) * 32767
            };
            this.field_3196!.texture.method_617();
        }
        return this.field_3196;
    }

    // 780 obf: bootstrap.nj._uqw
    method_2839(): void {
        if (this.field_3196 !== null) {
            this.field_3196.texture.method_607();
            this.field_3196 = null;
        }
    }

    // 780 obf: bootstrap.nj._gsv
    method_1536(): void {
        for (let var1 = 0; var1 < this.field_3174!.length; var1++) {
            if (this.field_3174![var1].field_3175 < this.field_3202.displayMinX) {
                this.field_3202.displayMinX = this.field_3174![var1].field_3175;
            }
            if (this.field_3174![var1].field_3177 > this.field_3202.displayMaxX) {
                this.field_3202.displayMaxX = this.field_3174![var1].field_3177;
            }
            if (this.field_3174![var1].field_3176 < this.field_3202.displayMinZ) {
                this.field_3202.displayMinZ = this.field_3174![var1].field_3176;
            }
            if (this.field_3174![var1].field_3178 > this.field_3202.displayMaxZ) {
                this.field_3202.displayMaxZ = this.field_3174![var1].field_3178;
            }
        }
        this.patchOrigin.x = (this.field_3202.displayMinX + this.field_3202.displayMaxX) / 2;
        this.patchOrigin.field_954 = (this.field_3202.displayMinZ + this.field_3202.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_3183!.length; var2++) {
            const var3 = this.field_3183![var2].field_3189 * MapConstants.field_935;
            const var4 = this.field_3183![var2].field_3190 * MapConstants.field_935;
            const var5 = var3 + MapConstants.field_935 - 1;
            const var6 = var4 + MapConstants.field_935 - 1;
            if (var3 < this.field_3203.displayMinX) {
                this.field_3203.displayMinX = var3;
            }
            if (var5 > this.field_3203.displayMaxX) {
                this.field_3203.displayMaxX = var5;
            }
            if (var4 < this.field_3203.displayMinZ) {
                this.field_3203.displayMinZ = var4;
            }
            if (var6 > this.field_3203.displayMaxZ) {
                this.field_3203.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_3191!.length; var7++) {
            const var8 = this.field_3191![var7].field_3189 * MapConstants.field_935 + this.field_3191![var7].field_3194;
            const var9 = this.field_3191![var7].field_3190 * MapConstants.field_935 + this.field_3191![var7].field_3195;
            if (var8 < this.field_3203.displayMinX) {
                this.field_3203.displayMinX = var8;
            }
            if (var8 > this.field_3203.displayMaxX) {
                this.field_3203.displayMaxX = var8;
            }
            if (var9 < this.field_3203.displayMinZ) {
                this.field_3203.displayMinZ = var9;
            }
            if (var9 > this.field_3203.displayMaxZ) {
                this.field_3203.displayMaxZ = var9;
            }
        }
        this.field_3204.displayMinX = this.field_3203.displayMinX * MapConstants.field_936;
        this.field_3204.displayMaxX = this.field_3203.displayMaxX * MapConstants.field_936 + MapConstants.field_936 - 1;
        this.field_3204.displayMinZ = this.field_3203.displayMinZ * MapConstants.field_936;
        this.field_3204.displayMaxZ = this.field_3203.displayMaxZ * MapConstants.field_936 + MapConstants.field_936 - 1;
    }

    // 780 obf: bootstrap.nj._uqx
    method_2840(): number[][][] | null {
        if (this.field_3168 !== null) {
            return this.field_3168;
        }
        this.field_3168 = new Array<number[][]>(MapConstants.field_389);
        const var1 = this.field_3203.displayMaxX - this.field_3203.displayMinX + 1;
        const var2 = this.field_3203.displayMaxZ - this.field_3203.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.field_389; var3++) {
            this.field_3168[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_3168[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_3168[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_3183!.length; var6++) {
            const var7 = this.field_3183![var6];
            const var8 = var7.field_3186 * MapConstants.field_935;
            const var9 = var7.field_3187 * MapConstants.field_935;
            const var10 = var7.field_3189 * MapConstants.field_935 - this.field_3203.displayMinX;
            const var11 = var7.field_3190 * MapConstants.field_935 - this.field_3203.displayMinZ;
            for (let var12 = 0; var12 < var7.field_3185; var12++) {
                for (let var13 = 0; var13 < MapConstants.field_935; var13++) {
                    for (let var14 = 0; var14 < MapConstants.field_935; var14++) {
                        this.field_3168[var7.field_3188 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_3184 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_3191!.length; var15++) {
            const var16 = this.field_3191![var15];
            const var17 = var16.field_3186 * MapConstants.field_935 + var16.field_3192;
            const var18 = var16.field_3187 * MapConstants.field_935 + var16.field_3193;
            const var19 = var16.field_3189 * MapConstants.field_935 + var16.field_3194 - this.field_3203.displayMinX;
            const var20 = var16.field_3190 * MapConstants.field_935 + var16.field_3195 - this.field_3203.displayMinZ;
            for (let var21 = 0; var21 < var16.field_3185; var21++) {
                this.field_3168[var16.field_3188 + var21][var19][var20] = ((var16.field_3184 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_3168;
    }

    // 780 obf: bootstrap.nj._uqz
    method_2841(arg0: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap._bnf
        field_954: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.field_954;
        for (let var3 = 0; var3 < this.field_3174!.length; var3++) {
            if (var1 >= this.field_3174![var3].field_3175 && var1 <= this.field_3174![var3].field_3177 && var2 >= this.field_3174![var3].field_3176 && var2 <= this.field_3174![var3].field_3178) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.nj._urb
    method_2842(arg0: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap._bnf
        field_954: number;
        // 780 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_954;
        for (let var3 = 0; var3 < this.field_3174!.length; var3++) {
            if (arg0.level === this.field_3174![var3].level && var1 >= this.field_3174![var3].field_3175 && var1 <= this.field_3174![var3].field_3177 && var2 >= this.field_3174![var3].field_3176 && var2 <= this.field_3174![var3].field_3178) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_3174![var3].field_3179 - this.field_3174![var3].field_3175),
                    var2 + (this.field_3174![var3].field_3180 - this.field_3174![var3].field_3176)
                );
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.nj._urc
    method_2843(arg0: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap._bnf
        field_954: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_954;
        for (let var3 = 0; var3 < this.field_3174!.length; var3++) {
            if (var1 >= this.field_3174![var3].field_3179 && var1 <= this.field_3174![var3].field_3181 && var2 >= this.field_3174![var3].field_3180 && var2 <= this.field_3174![var3].field_3182) {
                return new CoordGrid(
                    this.field_3174![var3].level,
                    var1 + (this.field_3174![var3].field_3175 - this.field_3174![var3].field_3179),
                    var2 + (this.field_3174![var3].field_3176 - this.field_3174![var3].field_3180)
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
