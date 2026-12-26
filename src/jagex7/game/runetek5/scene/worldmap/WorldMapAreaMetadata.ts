import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { PNG } from '../../../../image/PNG';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _hbd = calculateBounds
// Candidate method: _wdh = containsCoord
// Candidate method: _wdj = getDisplayCoord

// 831 obf: bootstrap.bxl
export class WorldMapAreaMetadata {
    // 831 obf: bootstrap.bxl._bi
    js5ResourceProvider!: {
        method_669: (arg0: unknown) => unknown;
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 831 obf: bootstrap.bxl._he
    myID: number;
    // 831 obf: bootstrap.bxl._wav
    private field_3618: string | null;
    // 831 obf: bootstrap.bxl._wk
    field_2727: string | null;
    // 831 obf: bootstrap.bxl._waw
    private field_3619:
        | {
              level: number;
              field_3620: number;
              field_3621: number;
              field_3622: number;
              field_3623: number;
              field_3624: number;
              field_3625: number;
              field_3626: number;
              field_3627: number;
          }[]
        | null;
    // 831 obf: bootstrap.bxl._way
    private field_3628:
        | {
              field_3629: number;
              field_3630: number;
              field_3631: number;
              field_3632: number;
              field_3633: number;
              field_3634: number;
              field_3635: number;
          }[]
        | null;
    // 831 obf: bootstrap.bxl._wba
    private field_3636:
        | {
              field_3629: number;
              field_3630: number;
              field_3631: number;
              field_3632: number;
              field_3637: number;
              field_3638: number;
              field_3633: number;
              field_3634: number;
              field_3635: number;
              field_3639: number;
              field_3640: number;
          }[]
        | null;
    // 831 obf: bootstrap.bxl._itk
    field_3614: number[][][] | null;
    // 831 obf: bootstrap.bxl._wbb
    private field_3641: { texture: Texture2D } | null;
    // 831 obf: bootstrap.bxl._wbd
    private field_3642: number;
    // 831 obf: bootstrap.bxl._wbe
    private field_3643: number;
    // 831 obf: bootstrap.bxl.origin
    private origin: CoordGrid | null;
    // 831 obf: bootstrap.bxl._wbg
    private field_3644: number;
    // 831 obf: bootstrap.bxl._wbi
    private field_3645: boolean;
    // 831 obf: bootstrap.bxl._wbj
    private field_3646: number;
    // 831 obf: bootstrap.bxl._wbl
    private readonly field_3647: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 831 obf: bootstrap.bxl._bql
    patchOrigin: { x: number; field_1989: number };
    // 831 obf: bootstrap.bxl._wbm
    private readonly field_3648: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 831 obf: bootstrap.bxl._wbo
    private readonly field_3649: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 831 obf: bootstrap.bxl.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._xce
        field_3613?: Packet;
        // 831 obf: bootstrap._itk
        field_3614?: { method_226: () => number; g1: () => number };
        // 831 obf: bootstrap._he
        myID?: number;
        // 831 obf: bootstrap._bi
        js5ResourceProvider?: unknown;
        // 831 obf: bootstrap._itt
        field_3615?: number;
        // 831 obf: bootstrap._itv
        field_3616?: number;
        // 831 obf: bootstrap._itw
        field_3617?: number;
    }) {
        this.myID = -1;
        this.field_3618 = null;
        this.field_2727 = null;
        this.field_3619 = null;
        this.field_3628 = null;
        this.field_3636 = null;
        this.field_3614 = null;
        this.field_3641 = null;
        this.field_3642 = 1;
        this.field_3643 = 1;
        this.origin = null;
        this.field_3644 = 255;
        this.field_3645 = true;
        this.field_3646 = -1;
        this.field_3647 = {
            displayMinX: MapConstants.field_919,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_920,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            field_1989: 0
        };
        this.field_3648 = {
            displayMinX: MapConstants.field_917,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_918,
            displayMaxZ: 0
        };
        this.field_3649 = {
            displayMinX: MapConstants.field_919,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_920,
            displayMaxZ: 0
        };
        this.method_21(arg0);
    }

    // 831 obf: bootstrap.bxl._bg
    method_21(arg0: {
        // 831 obf: bootstrap._xce
        field_3613?: Packet;
        // 831 obf: bootstrap._itk
        field_3614?: { method_226: () => number; g1: () => number };
        // 831 obf: bootstrap._he
        myID?: number;
        // 831 obf: bootstrap._bi
        js5ResourceProvider?: unknown;
        // 831 obf: bootstrap._itt
        field_3615?: number;
        // 831 obf: bootstrap._itv
        field_3616?: number;
        // 831 obf: bootstrap._itw
        field_3617?: number;
    }): void {
        if (arg0.field_3613 !== undefined && arg0.field_3614 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                method_669: (arg0: unknown) => unknown;
                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_3618 = arg0.field_3613.method_241();
            this.field_2727 = arg0.field_3613.method_241();
            this.origin = new CoordGrid(arg0.field_3613.g4());
            const var1 = arg0.field_3613.g4s();
            if (var1 !== -1) {
                this.field_3644 = var1;
            }
            this.field_3645 = arg0.field_3613.g1() === 1;
            this.field_3646 = arg0.field_3613.g1();
            arg0.field_3613.g1();
            const var2 = arg0.field_3613.g1();
            this.field_3619 = new Array<{
                level: number;
                field_3620: number;
                field_3621: number;
                field_3622: number;
                field_3623: number;
                field_3624: number;
                field_3625: number;
                field_3626: number;
                field_3627: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_3619[var3] = {
                    level: arg0.field_3613.g1(),
                    field_3620: arg0.field_3613.method_226(),
                    field_3621: arg0.field_3613.method_226(),
                    field_3622: arg0.field_3613.method_226(),
                    field_3623: arg0.field_3613.method_226(),
                    field_3624: arg0.field_3613.method_226(),
                    field_3625: arg0.field_3613.method_226(),
                    field_3626: arg0.field_3613.method_226(),
                    field_3627: arg0.field_3613.method_226()
                };
            }
            const var4 = arg0.field_3614.method_226();
            this.field_3628 = new Array<{
                field_3629: number;
                field_3630: number;
                field_3631: number;
                field_3632: number;
                field_3633: number;
                field_3634: number;
                field_3635: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3628[var5] = {
                    field_3629: arg0.field_3614.g1(),
                    field_3630: arg0.field_3614.g1(),
                    field_3631: arg0.field_3614.method_226(),
                    field_3632: arg0.field_3614.method_226(),
                    field_3633: arg0.field_3614.g1(),
                    field_3634: arg0.field_3614.method_226(),
                    field_3635: arg0.field_3614.method_226()
                };
            }
            const var6 = arg0.field_3614.method_226();
            this.field_3636 = new Array<{
                field_3629: number;
                field_3630: number;
                field_3631: number;
                field_3632: number;
                field_3637: number;
                field_3638: number;
                field_3633: number;
                field_3634: number;
                field_3635: number;
                field_3639: number;
                field_3640: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_3636[var7] = {
                    field_3629: arg0.field_3614.g1(),
                    field_3630: arg0.field_3614.g1(),
                    field_3631: arg0.field_3614.method_226(),
                    field_3632: arg0.field_3614.method_226(),
                    field_3637: arg0.field_3614.g1(),
                    field_3638: arg0.field_3614.g1(),
                    field_3633: arg0.field_3614.g1(),
                    field_3634: arg0.field_3614.method_226(),
                    field_3635: arg0.field_3614.method_226(),
                    field_3639: arg0.field_3614.g1(),
                    field_3640: arg0.field_3614.g1()
                };
            }
            this.field_3642 = arg0.field_3614.g1();
            this.field_3643 = arg0.field_3614.g1();
            this.method_1885();
        } else if (arg0.field_3615 !== undefined && arg0.field_3616 !== undefined && arg0.field_3617 !== undefined) {
            this.myID = -1;
            this.field_3618 = 'dummyarea';
            this.field_2727 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_3615, arg0.field_3616);
            this.field_3644 = 255;
            this.field_3645 = false;
            this.field_3646 = 0;
            this.field_3619 = new Array<{
                level: number;
                field_3620: number;
                field_3621: number;
                field_3622: number;
                field_3623: number;
                field_3624: number;
                field_3625: number;
                field_3626: number;
                field_3627: number;
            }>(1);
            this.field_3619[0] = {
                level: 0,
                field_3620: arg0.field_3615 - arg0.field_3617 / 2,
                field_3621: arg0.field_3616 - arg0.field_3617 / 2,
                field_3622: arg0.field_3615 + arg0.field_3617 / 2,
                field_3623: arg0.field_3616 + arg0.field_3617 / 2,
                field_3624: arg0.field_3615 - arg0.field_3617 / 2,
                field_3625: arg0.field_3616 - arg0.field_3617 / 2,
                field_3626: arg0.field_3615 + arg0.field_3617 / 2,
                field_3627: arg0.field_3616 + arg0.field_3617 / 2
            };
            this.field_3628 = new Array<{
                field_3629: number;
                field_3630: number;
                field_3631: number;
                field_3632: number;
                field_3633: number;
                field_3634: number;
                field_3635: number;
            }>(0);
            this.field_3636 = new Array<{
                field_3629: number;
                field_3630: number;
                field_3631: number;
                field_3632: number;
                field_3637: number;
                field_3638: number;
                field_3633: number;
                field_3634: number;
                field_3635: number;
                field_3639: number;
                field_3640: number;
            }>(0);
            this.field_3642 = 1;
            this.field_3643 = 1;
            this.method_1885();
        } else {
            throw new Error('865 ');
        }
    }

    // 831 obf: bootstrap.bxl._wcr
    method_3210(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.bxl._wcs
    method_3211(): string | null {
        return this.field_3618;
    }

    // 831 obf: bootstrap.bxl._xj
    method_2161(): string | null {
        return this.field_2727;
    }

    // 831 obf: bootstrap.bxl._wct
    method_3212(): CoordGrid | null {
        return this.origin;
    }

    // 831 obf: bootstrap.bxl._wcu
    method_3213(): number {
        return this.field_3644;
    }

    // 831 obf: bootstrap.bxl._wcv
    method_3214(): boolean {
        return this.field_3645;
    }

    // 831 obf: bootstrap.bxl._wcx
    method_3215(): number {
        return this.field_3646;
    }

    // 831 obf: bootstrap.bxl._oam
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_3628!.length !== 0 || this.field_3636!.length !== 0)) {
            return this.field_3649;
        } else {
            return this.field_3647;
        }
    }

    // 831 obf: bootstrap.bxl._qls
    method_996(): unknown {
        return this.patchOrigin;
    }

    // 831 obf: bootstrap.bxl._wcy
    method_3216(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_3641 === null) {
            const var1 = this.js5ResourceProvider.method_669(Js5Archive.field_1076);
            const var2 = 2;
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.field_1076, var2, this.myID, Js5FetchPriority.field_1050);
            if (var3 === null) {
                return null;
            }
            const var4 = (PNG as ((arg0: { field_1774: unknown; field_1775: false }) => PNG) & typeof PNG)({
                field_1774: var3.getData(),
                field_1775: false
            });
            (this.field_3641 as { texture: Texture2D } | { texture: Texture2D; field_3650: number; field_3651: number } | null) = {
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
                )(arg0, var4.getWidth(), var4.getHeight(), var4.method_1345(), false, true, false),
                field_3650: (1 / this.field_3642) * 32767,
                field_3651: (1 / this.field_3643) * 32767
            };
            this.field_3641!.texture.method_446();
        }
        return this.field_3641;
    }

    // 831 obf: bootstrap.bxl._wde
    method_3217(): void {
        if (this.field_3641 !== null) {
            this.field_3641.texture.method_420();
            this.field_3641 = null;
        }
    }

    // 831 obf: bootstrap.bxl._hbd
    method_1885(): void {
        for (let var1 = 0; var1 < this.field_3619!.length; var1++) {
            if (this.field_3619![var1].field_3620 < this.field_3647.displayMinX) {
                this.field_3647.displayMinX = this.field_3619![var1].field_3620;
            }
            if (this.field_3619![var1].field_3622 > this.field_3647.displayMaxX) {
                this.field_3647.displayMaxX = this.field_3619![var1].field_3622;
            }
            if (this.field_3619![var1].field_3621 < this.field_3647.displayMinZ) {
                this.field_3647.displayMinZ = this.field_3619![var1].field_3621;
            }
            if (this.field_3619![var1].field_3623 > this.field_3647.displayMaxZ) {
                this.field_3647.displayMaxZ = this.field_3619![var1].field_3623;
            }
        }
        this.patchOrigin.x = (this.field_3647.displayMinX + this.field_3647.displayMaxX) / 2;
        this.patchOrigin.field_1989 = (this.field_3647.displayMinZ + this.field_3647.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_3628!.length; var2++) {
            const var3 = this.field_3628![var2].field_3634 * MapConstants.field_910;
            const var4 = this.field_3628![var2].field_3635 * MapConstants.field_910;
            const var5 = var3 + MapConstants.field_910 - 1;
            const var6 = var4 + MapConstants.field_910 - 1;
            if (var3 < this.field_3648.displayMinX) {
                this.field_3648.displayMinX = var3;
            }
            if (var5 > this.field_3648.displayMaxX) {
                this.field_3648.displayMaxX = var5;
            }
            if (var4 < this.field_3648.displayMinZ) {
                this.field_3648.displayMinZ = var4;
            }
            if (var6 > this.field_3648.displayMaxZ) {
                this.field_3648.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_3636!.length; var7++) {
            const var8 = this.field_3636![var7].field_3634 * MapConstants.field_910 + this.field_3636![var7].field_3639;
            const var9 = this.field_3636![var7].field_3635 * MapConstants.field_910 + this.field_3636![var7].field_3640;
            if (var8 < this.field_3648.displayMinX) {
                this.field_3648.displayMinX = var8;
            }
            if (var8 > this.field_3648.displayMaxX) {
                this.field_3648.displayMaxX = var8;
            }
            if (var9 < this.field_3648.displayMinZ) {
                this.field_3648.displayMinZ = var9;
            }
            if (var9 > this.field_3648.displayMaxZ) {
                this.field_3648.displayMaxZ = var9;
            }
        }
        this.field_3649.displayMinX = this.field_3648.displayMinX * MapConstants.field_911;
        this.field_3649.displayMaxX = this.field_3648.displayMaxX * MapConstants.field_911 + MapConstants.field_911 - 1;
        this.field_3649.displayMinZ = this.field_3648.displayMinZ * MapConstants.field_911;
        this.field_3649.displayMaxZ = this.field_3648.displayMaxZ * MapConstants.field_911 + MapConstants.field_911 - 1;
    }

    // 831 obf: bootstrap.bxl._wdg
    method_3218(): number[][][] | null {
        if (this.field_3614 !== null) {
            return this.field_3614;
        }
        this.field_3614 = new Array<number[][]>(MapConstants.field_649);
        const var1 = this.field_3648.displayMaxX - this.field_3648.displayMinX + 1;
        const var2 = this.field_3648.displayMaxZ - this.field_3648.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.field_649; var3++) {
            this.field_3614[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_3614[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_3614[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_3628!.length; var6++) {
            const var7 = this.field_3628![var6];
            const var8 = var7.field_3631 * MapConstants.field_910;
            const var9 = var7.field_3632 * MapConstants.field_910;
            const var10 = var7.field_3634 * MapConstants.field_910 - this.field_3648.displayMinX;
            const var11 = var7.field_3635 * MapConstants.field_910 - this.field_3648.displayMinZ;
            for (let var12 = 0; var12 < var7.field_3630; var12++) {
                for (let var13 = 0; var13 < MapConstants.field_910; var13++) {
                    for (let var14 = 0; var14 < MapConstants.field_910; var14++) {
                        this.field_3614[var7.field_3633 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_3629 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_3636!.length; var15++) {
            const var16 = this.field_3636![var15];
            const var17 = var16.field_3631 * MapConstants.field_910 + var16.field_3637;
            const var18 = var16.field_3632 * MapConstants.field_910 + var16.field_3638;
            const var19 = var16.field_3634 * MapConstants.field_910 + var16.field_3639 - this.field_3648.displayMinX;
            const var20 = var16.field_3635 * MapConstants.field_910 + var16.field_3640 - this.field_3648.displayMinZ;
            for (let var21 = 0; var21 < var16.field_3630; var21++) {
                this.field_3614[var16.field_3633 + var21][var19][var20] = ((var16.field_3629 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_3614;
    }

    // 831 obf: bootstrap.bxl._wdh
    method_3219(arg0: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap._bob
        field_1989: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.field_1989;
        for (let var3 = 0; var3 < this.field_3619!.length; var3++) {
            if (var1 >= this.field_3619![var3].field_3620 && var1 <= this.field_3619![var3].field_3622 && var2 >= this.field_3619![var3].field_3621 && var2 <= this.field_3619![var3].field_3623) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bxl._wdj
    method_2430(arg0: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap._bob
        field_1989: number;
        // 831 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1989;
        for (let var3 = 0; var3 < this.field_3619!.length; var3++) {
            if (arg0.level === this.field_3619![var3].level && var1 >= this.field_3619![var3].field_3620 && var1 <= this.field_3619![var3].field_3622 && var2 >= this.field_3619![var3].field_3621 && var2 <= this.field_3619![var3].field_3623) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_3619![var3].field_3624 - this.field_3619![var3].field_3620),
                    var2 + (this.field_3619![var3].field_3625 - this.field_3619![var3].field_3621)
                );
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.bxl._wdl
    method_2431(arg0: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap._bob
        field_1989: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1989;
        for (let var3 = 0; var3 < this.field_3619!.length; var3++) {
            if (var1 >= this.field_3619![var3].field_3624 && var1 <= this.field_3619![var3].field_3626 && var2 >= this.field_3619![var3].field_3625 && var2 <= this.field_3619![var3].field_3627) {
                return new CoordGrid(
                    this.field_3619![var3].level,
                    var1 + (this.field_3619![var3].field_3620 - this.field_3619![var3].field_3624),
                    var2 + (this.field_3619![var3].field_3621 - this.field_3619![var3].field_3625)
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
