import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { PNG } from '../../../../image/PNG';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _gzb = calculateBounds
// Candidate method: _vtf = containsCoord
// Candidate method: _vth = getDisplayCoord

// 822 obf: bootstrap.nh
export class WorldMapAreaMetadata {
    // 822 obf: bootstrap.nh._bj
    js5ResourceProvider!: {
        method_146: (arg0: unknown) => unknown;
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 822 obf: bootstrap.nh._he
    myID: number;
    // 822 obf: bootstrap.nh._vqu
    private field_2803: string | null;
    // 822 obf: bootstrap.nh._vr
    field_2804: string | null;
    // 822 obf: bootstrap.nh._vqv
    private field_2805:
        | {
              level: number;
              field_2806: number;
              field_2807: number;
              field_2808: number;
              field_2809: number;
              field_2810: number;
              field_2811: number;
              field_2812: number;
              field_2813: number;
          }[]
        | null;
    // 822 obf: bootstrap.nh._vqx
    private field_2814:
        | {
              field_2815: number;
              field_2816: number;
              field_2817: number;
              field_2818: number;
              field_2819: number;
              field_2820: number;
              field_2821: number;
          }[]
        | null;
    // 822 obf: bootstrap.nh._vqy
    private field_2822:
        | {
              field_2815: number;
              field_2816: number;
              field_2817: number;
              field_2818: number;
              field_2823: number;
              field_2824: number;
              field_2819: number;
              field_2820: number;
              field_2821: number;
              field_2825: number;
              field_2826: number;
          }[]
        | null;
    // 822 obf: bootstrap.nh._inn
    field_2799: number[][][] | null;
    // 822 obf: bootstrap.nh._vra
    private field_2827: { texture: Texture2D } | null;
    // 822 obf: bootstrap.nh._vrb
    private field_2828: number;
    // 822 obf: bootstrap.nh._vrc
    private field_2829: number;
    // 822 obf: bootstrap.nh.origin
    private origin: CoordGrid | null;
    // 822 obf: bootstrap.nh._vre
    private field_2830: number;
    // 822 obf: bootstrap.nh._vrg
    private field_2831: boolean;
    // 822 obf: bootstrap.nh._vri
    private field_2832: number;
    // 822 obf: bootstrap.nh._vrj
    private readonly field_2833: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 822 obf: bootstrap.nh._bpj
    patchOrigin: { x: number; field_1519: number };
    // 822 obf: bootstrap.nh._vrl
    private readonly field_2834: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 822 obf: bootstrap.nh._vrm
    private readonly field_2835: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 822 obf: bootstrap.nh.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._wrc
        field_2798?: Packet;
        // 822 obf: bootstrap._inn
        field_2799?: { method_116: () => number; g1: () => number };
        // 822 obf: bootstrap._he
        myID?: number;
        // 822 obf: bootstrap._bj
        js5ResourceProvider?: unknown;
        // 822 obf: bootstrap._inz
        field_2800?: number;
        // 822 obf: bootstrap._iob
        field_2801?: number;
        // 822 obf: bootstrap._ioc
        field_2802?: number;
    }) {
        this.myID = -1;
        this.field_2803 = null;
        this.field_2804 = null;
        this.field_2805 = null;
        this.field_2814 = null;
        this.field_2822 = null;
        this.field_2799 = null;
        this.field_2827 = null;
        this.field_2828 = 1;
        this.field_2829 = 1;
        this.origin = null;
        this.field_2830 = 255;
        this.field_2831 = true;
        this.field_2832 = -1;
        this.field_2833 = {
            displayMinX: MapConstants.field_1140,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1141,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            field_1519: 0
        };
        this.field_2834 = {
            displayMinX: MapConstants.field_1138,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1139,
            displayMaxZ: 0
        };
        this.field_2835 = {
            displayMinX: MapConstants.field_1140,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1141,
            displayMaxZ: 0
        };
        this.method_1(arg0);
    }

    // 822 obf: bootstrap.nh._bg
    method_1(arg0: {
        // 822 obf: bootstrap._wrc
        field_2798?: Packet;
        // 822 obf: bootstrap._inn
        field_2799?: { method_116: () => number; g1: () => number };
        // 822 obf: bootstrap._he
        myID?: number;
        // 822 obf: bootstrap._bj
        js5ResourceProvider?: unknown;
        // 822 obf: bootstrap._inz
        field_2800?: number;
        // 822 obf: bootstrap._iob
        field_2801?: number;
        // 822 obf: bootstrap._ioc
        field_2802?: number;
    }): void {
        if (arg0.field_2798 !== undefined && arg0.field_2799 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                method_146: (arg0: unknown) => unknown;
                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_2803 = arg0.field_2798.method_841();
            this.field_2804 = arg0.field_2798.method_841();
            this.origin = new CoordGrid(arg0.field_2798.g4());
            const var1 = arg0.field_2798.g4s();
            if (var1 !== -1) {
                this.field_2830 = var1;
            }
            this.field_2831 = arg0.field_2798.g1() === 1;
            this.field_2832 = arg0.field_2798.g1();
            arg0.field_2798.g1();
            const var2 = arg0.field_2798.g1();
            this.field_2805 = new Array<{
                level: number;
                field_2806: number;
                field_2807: number;
                field_2808: number;
                field_2809: number;
                field_2810: number;
                field_2811: number;
                field_2812: number;
                field_2813: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_2805[var3] = {
                    level: arg0.field_2798.g1(),
                    field_2806: arg0.field_2798.method_116(),
                    field_2807: arg0.field_2798.method_116(),
                    field_2808: arg0.field_2798.method_116(),
                    field_2809: arg0.field_2798.method_116(),
                    field_2810: arg0.field_2798.method_116(),
                    field_2811: arg0.field_2798.method_116(),
                    field_2812: arg0.field_2798.method_116(),
                    field_2813: arg0.field_2798.method_116()
                };
            }
            const var4 = arg0.field_2799.method_116();
            this.field_2814 = new Array<{
                field_2815: number;
                field_2816: number;
                field_2817: number;
                field_2818: number;
                field_2819: number;
                field_2820: number;
                field_2821: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_2814[var5] = {
                    field_2815: arg0.field_2799.g1(),
                    field_2816: arg0.field_2799.g1(),
                    field_2817: arg0.field_2799.method_116(),
                    field_2818: arg0.field_2799.method_116(),
                    field_2819: arg0.field_2799.g1(),
                    field_2820: arg0.field_2799.method_116(),
                    field_2821: arg0.field_2799.method_116()
                };
            }
            const var6 = arg0.field_2799.method_116();
            this.field_2822 = new Array<{
                field_2815: number;
                field_2816: number;
                field_2817: number;
                field_2818: number;
                field_2823: number;
                field_2824: number;
                field_2819: number;
                field_2820: number;
                field_2821: number;
                field_2825: number;
                field_2826: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_2822[var7] = {
                    field_2815: arg0.field_2799.g1(),
                    field_2816: arg0.field_2799.g1(),
                    field_2817: arg0.field_2799.method_116(),
                    field_2818: arg0.field_2799.method_116(),
                    field_2823: arg0.field_2799.g1(),
                    field_2824: arg0.field_2799.g1(),
                    field_2819: arg0.field_2799.g1(),
                    field_2820: arg0.field_2799.method_116(),
                    field_2821: arg0.field_2799.method_116(),
                    field_2825: arg0.field_2799.g1(),
                    field_2826: arg0.field_2799.g1()
                };
            }
            this.field_2828 = arg0.field_2799.g1();
            this.field_2829 = arg0.field_2799.g1();
            this.method_1871();
        } else if (arg0.field_2800 !== undefined && arg0.field_2801 !== undefined && arg0.field_2802 !== undefined) {
            this.myID = -1;
            this.field_2803 = 'dummyarea';
            this.field_2804 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_2800, arg0.field_2801);
            this.field_2830 = 255;
            this.field_2831 = false;
            this.field_2832 = 0;
            this.field_2805 = new Array<{
                level: number;
                field_2806: number;
                field_2807: number;
                field_2808: number;
                field_2809: number;
                field_2810: number;
                field_2811: number;
                field_2812: number;
                field_2813: number;
            }>(1);
            this.field_2805[0] = {
                level: 0,
                field_2806: arg0.field_2800 - arg0.field_2802 / 2,
                field_2807: arg0.field_2801 - arg0.field_2802 / 2,
                field_2808: arg0.field_2800 + arg0.field_2802 / 2,
                field_2809: arg0.field_2801 + arg0.field_2802 / 2,
                field_2810: arg0.field_2800 - arg0.field_2802 / 2,
                field_2811: arg0.field_2801 - arg0.field_2802 / 2,
                field_2812: arg0.field_2800 + arg0.field_2802 / 2,
                field_2813: arg0.field_2801 + arg0.field_2802 / 2
            };
            this.field_2814 = new Array<{
                field_2815: number;
                field_2816: number;
                field_2817: number;
                field_2818: number;
                field_2819: number;
                field_2820: number;
                field_2821: number;
            }>(0);
            this.field_2822 = new Array<{
                field_2815: number;
                field_2816: number;
                field_2817: number;
                field_2818: number;
                field_2823: number;
                field_2824: number;
                field_2819: number;
                field_2820: number;
                field_2821: number;
                field_2825: number;
                field_2826: number;
            }>(0);
            this.field_2828 = 1;
            this.field_2829 = 1;
            this.method_1871();
        } else {
            throw new Error('1603 ');
        }
    }

    // 822 obf: bootstrap.nh._vso
    method_2295(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.nh._vsq
    method_2296(): string | null {
        return this.field_2803;
    }

    // 822 obf: bootstrap.nh._wn
    method_2297(): string | null {
        return this.field_2804;
    }

    // 822 obf: bootstrap.nh._vsr
    method_2298(): CoordGrid | null {
        return this.origin;
    }

    // 822 obf: bootstrap.nh._vst
    method_2299(): number {
        return this.field_2830;
    }

    // 822 obf: bootstrap.nh._vsv
    method_2300(): boolean {
        return this.field_2831;
    }

    // 822 obf: bootstrap.nh._vsw
    method_2301(): number {
        return this.field_2832;
    }

    // 822 obf: bootstrap.nh._nuy
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_2814!.length !== 0 || this.field_2822!.length !== 0)) {
            return this.field_2835;
        } else {
            return this.field_2833;
        }
    }

    // 822 obf: bootstrap.nh._qek
    method_627(): unknown {
        return this.patchOrigin;
    }

    // 822 obf: bootstrap.nh._vsy
    method_2302(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_2827 === null) {
            const var1 = this.js5ResourceProvider.method_146(Js5Archive.field_581);
            const var2 = 2;
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.field_581, var2, this.myID, Js5FetchPriority.field_191);
            if (var3 === null) {
                return null;
            }
            const var4 = (PNG as ((arg0: { field_1367: unknown; field_1368: false }) => PNG) & typeof PNG)({
                field_1367: var3.getData(),
                field_1368: false
            });
            (this.field_2827 as { texture: Texture2D } | { texture: Texture2D; field_2836: number; field_2837: number } | null) = {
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
                )(arg0, var4.getWidth(), var4.getHeight(), var4.method_1426(), false, true, false),
                field_2836: (1 / this.field_2828) * 32767,
                field_2837: (1 / this.field_2829) * 32767
            };
            this.field_2827!.texture.method_169();
        }
        return this.field_2827;
    }

    // 822 obf: bootstrap.nh._vtc
    method_2303(): void {
        if (this.field_2827 !== null) {
            this.field_2827.texture.method_150();
            this.field_2827 = null;
        }
    }

    // 822 obf: bootstrap.nh._gzb
    method_1871(): void {
        for (let var1 = 0; var1 < this.field_2805!.length; var1++) {
            if (this.field_2805![var1].field_2806 < this.field_2833.displayMinX) {
                this.field_2833.displayMinX = this.field_2805![var1].field_2806;
            }
            if (this.field_2805![var1].field_2808 > this.field_2833.displayMaxX) {
                this.field_2833.displayMaxX = this.field_2805![var1].field_2808;
            }
            if (this.field_2805![var1].field_2807 < this.field_2833.displayMinZ) {
                this.field_2833.displayMinZ = this.field_2805![var1].field_2807;
            }
            if (this.field_2805![var1].field_2809 > this.field_2833.displayMaxZ) {
                this.field_2833.displayMaxZ = this.field_2805![var1].field_2809;
            }
        }
        this.patchOrigin.x = (this.field_2833.displayMinX + this.field_2833.displayMaxX) / 2;
        this.patchOrigin.field_1519 = (this.field_2833.displayMinZ + this.field_2833.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_2814!.length; var2++) {
            const var3 = this.field_2814![var2].field_2820 * MapConstants.field_1131;
            const var4 = this.field_2814![var2].field_2821 * MapConstants.field_1131;
            const var5 = var3 + MapConstants.field_1131 - 1;
            const var6 = var4 + MapConstants.field_1131 - 1;
            if (var3 < this.field_2834.displayMinX) {
                this.field_2834.displayMinX = var3;
            }
            if (var5 > this.field_2834.displayMaxX) {
                this.field_2834.displayMaxX = var5;
            }
            if (var4 < this.field_2834.displayMinZ) {
                this.field_2834.displayMinZ = var4;
            }
            if (var6 > this.field_2834.displayMaxZ) {
                this.field_2834.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_2822!.length; var7++) {
            const var8 = this.field_2822![var7].field_2820 * MapConstants.field_1131 + this.field_2822![var7].field_2825;
            const var9 = this.field_2822![var7].field_2821 * MapConstants.field_1131 + this.field_2822![var7].field_2826;
            if (var8 < this.field_2834.displayMinX) {
                this.field_2834.displayMinX = var8;
            }
            if (var8 > this.field_2834.displayMaxX) {
                this.field_2834.displayMaxX = var8;
            }
            if (var9 < this.field_2834.displayMinZ) {
                this.field_2834.displayMinZ = var9;
            }
            if (var9 > this.field_2834.displayMaxZ) {
                this.field_2834.displayMaxZ = var9;
            }
        }
        this.field_2835.displayMinX = this.field_2834.displayMinX * MapConstants.field_1132;
        this.field_2835.displayMaxX = this.field_2834.displayMaxX * MapConstants.field_1132 + MapConstants.field_1132 - 1;
        this.field_2835.displayMinZ = this.field_2834.displayMinZ * MapConstants.field_1132;
        this.field_2835.displayMaxZ = this.field_2834.displayMaxZ * MapConstants.field_1132 + MapConstants.field_1132 - 1;
    }

    // 822 obf: bootstrap.nh._vtd
    method_2304(): number[][][] | null {
        if (this.field_2799 !== null) {
            return this.field_2799;
        }
        this.field_2799 = new Array<number[][]>(MapConstants.field_387);
        const var1 = this.field_2834.displayMaxX - this.field_2834.displayMinX + 1;
        const var2 = this.field_2834.displayMaxZ - this.field_2834.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.field_387; var3++) {
            this.field_2799[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_2799[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_2799[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_2814!.length; var6++) {
            const var7 = this.field_2814![var6];
            const var8 = var7.field_2817 * MapConstants.field_1131;
            const var9 = var7.field_2818 * MapConstants.field_1131;
            const var10 = var7.field_2820 * MapConstants.field_1131 - this.field_2834.displayMinX;
            const var11 = var7.field_2821 * MapConstants.field_1131 - this.field_2834.displayMinZ;
            for (let var12 = 0; var12 < var7.field_2816; var12++) {
                for (let var13 = 0; var13 < MapConstants.field_1131; var13++) {
                    for (let var14 = 0; var14 < MapConstants.field_1131; var14++) {
                        this.field_2799[var7.field_2819 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_2815 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_2822!.length; var15++) {
            const var16 = this.field_2822![var15];
            const var17 = var16.field_2817 * MapConstants.field_1131 + var16.field_2823;
            const var18 = var16.field_2818 * MapConstants.field_1131 + var16.field_2824;
            const var19 = var16.field_2820 * MapConstants.field_1131 + var16.field_2825 - this.field_2834.displayMinX;
            const var20 = var16.field_2821 * MapConstants.field_1131 + var16.field_2826 - this.field_2834.displayMinZ;
            for (let var21 = 0; var21 < var16.field_2816; var21++) {
                this.field_2799[var16.field_2819 + var21][var19][var20] = ((var16.field_2815 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_2799;
    }

    // 822 obf: bootstrap.nh._vtf
    method_2305(arg0: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap._bnc
        field_1519: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.field_1519;
        for (let var3 = 0; var3 < this.field_2805!.length; var3++) {
            if (var1 >= this.field_2805![var3].field_2806 && var1 <= this.field_2805![var3].field_2808 && var2 >= this.field_2805![var3].field_2807 && var2 <= this.field_2805![var3].field_2809) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.nh._vth
    method_2306(arg0: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap._bnc
        field_1519: number;
        // 822 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1519;
        for (let var3 = 0; var3 < this.field_2805!.length; var3++) {
            if (arg0.level === this.field_2805![var3].level && var1 >= this.field_2805![var3].field_2806 && var1 <= this.field_2805![var3].field_2808 && var2 >= this.field_2805![var3].field_2807 && var2 <= this.field_2805![var3].field_2809) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_2805![var3].field_2810 - this.field_2805![var3].field_2806),
                    var2 + (this.field_2805![var3].field_2811 - this.field_2805![var3].field_2807)
                );
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.nh._vti
    method_2307(arg0: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap._bnc
        field_1519: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1519;
        for (let var3 = 0; var3 < this.field_2805!.length; var3++) {
            if (var1 >= this.field_2805![var3].field_2810 && var1 <= this.field_2805![var3].field_2812 && var2 >= this.field_2805![var3].field_2811 && var2 <= this.field_2805![var3].field_2813) {
                return new CoordGrid(
                    this.field_2805![var3].level,
                    var1 + (this.field_2805![var3].field_2806 - this.field_2805![var3].field_2810),
                    var2 + (this.field_2805![var3].field_2807 - this.field_2805![var3].field_2811)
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
