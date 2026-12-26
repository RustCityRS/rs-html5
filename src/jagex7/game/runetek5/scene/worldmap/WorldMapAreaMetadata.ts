import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { class_149 } from '../../../../unidentified/class_149';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Js5Archive } from '../../config/Js5Archive';

// Candidate method: _gsj = calculateBounds
// Candidate method: _usd = containsCoord
// Candidate method: _usf = getDisplayCoord

// 783 obf: bootstrap.bcp
export class WorldMapAreaMetadata {
    // 783 obf: bootstrap.bcp._bi
    js5ResourceProvider!: {
        method_309: (arg0: unknown) => { method_572: (arg0: string) => unknown };
        getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { getData: () => unknown };
    };
    // 783 obf: bootstrap.bcp._ha
    myID: number;
    // 783 obf: bootstrap.bcp._upg
    private field_3522: string | null;
    // 783 obf: bootstrap.bcp._vs
    field_3009: string | null;
    // 783 obf: bootstrap.bcp._uph
    private field_3523:
        | {
              level: number;
              field_3524: number;
              field_3525: number;
              field_3526: number;
              field_3527: number;
              field_3528: number;
              field_3529: number;
              field_3530: number;
              field_3531: number;
          }[]
        | null;
    // 783 obf: bootstrap.bcp._upi
    private field_3532:
        | {
              field_3533: number;
              field_3534: number;
              field_3535: number;
              field_3536: number;
              field_3537: number;
              field_3538: number;
              field_3539: number;
          }[]
        | null;
    // 783 obf: bootstrap.bcp._upk
    private field_3540:
        | {
              field_3533: number;
              field_3534: number;
              field_3535: number;
              field_3536: number;
              field_3541: number;
              field_3542: number;
              field_3537: number;
              field_3538: number;
              field_3539: number;
              field_3543: number;
              field_3544: number;
          }[]
        | null;
    // 783 obf: bootstrap.bcp._igk
    field_3518: number[][][] | null;
    // 783 obf: bootstrap.bcp._upl
    private field_3545: { texture: Texture2D } | null;
    // 783 obf: bootstrap.bcp._upn
    private field_3546: number;
    // 783 obf: bootstrap.bcp._upp
    private field_3547: number;
    // 783 obf: bootstrap.bcp.origin
    private origin: CoordGrid | null;
    // 783 obf: bootstrap.bcp._upr
    private field_3548: number;
    // 783 obf: bootstrap.bcp._upt
    private field_3549: boolean;
    // 783 obf: bootstrap.bcp._upv
    private field_3550: number;
    // 783 obf: bootstrap.bcp._uqb
    private readonly field_3551: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 783 obf: bootstrap.bcp._bpd
    patchOrigin: { x: number; field_1784: number };
    // 783 obf: bootstrap.bcp._uqc
    private readonly field_3552: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };
    // 783 obf: bootstrap.bcp._uqe
    private readonly field_3553: { displayMinX: number; displayMaxX: number; displayMinZ: number; displayMaxZ: number };

    // 783 obf: bootstrap.bcp.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._vni
        field_3517?: Packet;
        // 783 obf: bootstrap._igk
        field_3518?: { method_171: () => number; g1: () => number };
        // 783 obf: bootstrap._ha
        myID?: number;
        // 783 obf: bootstrap._bi
        js5ResourceProvider?: unknown;
        // 783 obf: bootstrap._igs
        field_3519?: number;
        // 783 obf: bootstrap._igt
        field_3520?: number;
        // 783 obf: bootstrap._igv
        field_3521?: number;
    }) {
        this.myID = -1;
        this.field_3522 = null;
        this.field_3009 = null;
        this.field_3523 = null;
        this.field_3532 = null;
        this.field_3540 = null;
        this.field_3518 = null;
        this.field_3545 = null;
        this.field_3546 = 1;
        this.field_3547 = 1;
        this.origin = null;
        this.field_3548 = 255;
        this.field_3549 = true;
        this.field_3550 = -1;
        this.field_3551 = {
            displayMinX: MapConstants.field_1593,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1594,
            displayMaxZ: 0
        };
        this.patchOrigin = {
            x: 0,
            field_1784: 0
        };
        this.field_3552 = {
            displayMinX: MapConstants.field_1591,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1592,
            displayMaxZ: 0
        };
        this.field_3553 = {
            displayMinX: MapConstants.field_1593,
            displayMaxX: 0,
            displayMinZ: MapConstants.field_1594,
            displayMaxZ: 0
        };
        this.method_1(arg0);
    }

    // 783 obf: bootstrap.bcp._bg
    method_1(arg0: {
        // 783 obf: bootstrap._vni
        field_3517?: Packet;
        // 783 obf: bootstrap._igk
        field_3518?: { method_171: () => number; g1: () => number };
        // 783 obf: bootstrap._ha
        myID?: number;
        // 783 obf: bootstrap._bi
        js5ResourceProvider?: unknown;
        // 783 obf: bootstrap._igs
        field_3519?: number;
        // 783 obf: bootstrap._igt
        field_3520?: number;
        // 783 obf: bootstrap._igv
        field_3521?: number;
    }): void {
        if (arg0.field_3517 !== undefined && arg0.field_3518 !== undefined && arg0.myID !== undefined && arg0.js5ResourceProvider !== undefined) {
            this.js5ResourceProvider = arg0.js5ResourceProvider as {
                method_309: (arg0: unknown) => { method_572: (arg0: string) => unknown };
                getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => { getData: () => unknown };
            };
            this.myID = arg0.myID;
            this.field_3522 = arg0.field_3517.method_190();
            this.field_3009 = arg0.field_3517.method_190();
            this.origin = new CoordGrid(arg0.field_3517.g4());
            const var1 = arg0.field_3517.g4s();
            if (var1 !== -1) {
                this.field_3548 = var1;
            }
            this.field_3549 = arg0.field_3517.g1() === 1;
            this.field_3550 = arg0.field_3517.g1();
            arg0.field_3517.g1();
            const var2 = arg0.field_3517.g1();
            this.field_3523 = new Array<{
                level: number;
                field_3524: number;
                field_3525: number;
                field_3526: number;
                field_3527: number;
                field_3528: number;
                field_3529: number;
                field_3530: number;
                field_3531: number;
            }>(var2);
            for (let var3 = 0; var3 < var2; var3++) {
                this.field_3523[var3] = {
                    level: arg0.field_3517.g1(),
                    field_3524: arg0.field_3517.method_171(),
                    field_3525: arg0.field_3517.method_171(),
                    field_3526: arg0.field_3517.method_171(),
                    field_3527: arg0.field_3517.method_171(),
                    field_3528: arg0.field_3517.method_171(),
                    field_3529: arg0.field_3517.method_171(),
                    field_3530: arg0.field_3517.method_171(),
                    field_3531: arg0.field_3517.method_171()
                };
            }
            const var4 = arg0.field_3518.method_171();
            this.field_3532 = new Array<{
                field_3533: number;
                field_3534: number;
                field_3535: number;
                field_3536: number;
                field_3537: number;
                field_3538: number;
                field_3539: number;
            }>(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3532[var5] = {
                    field_3533: arg0.field_3518.g1(),
                    field_3534: arg0.field_3518.g1(),
                    field_3535: arg0.field_3518.method_171(),
                    field_3536: arg0.field_3518.method_171(),
                    field_3537: arg0.field_3518.g1(),
                    field_3538: arg0.field_3518.method_171(),
                    field_3539: arg0.field_3518.method_171()
                };
            }
            const var6 = arg0.field_3518.method_171();
            this.field_3540 = new Array<{
                field_3533: number;
                field_3534: number;
                field_3535: number;
                field_3536: number;
                field_3541: number;
                field_3542: number;
                field_3537: number;
                field_3538: number;
                field_3539: number;
                field_3543: number;
                field_3544: number;
            }>(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.field_3540[var7] = {
                    field_3533: arg0.field_3518.g1(),
                    field_3534: arg0.field_3518.g1(),
                    field_3535: arg0.field_3518.method_171(),
                    field_3536: arg0.field_3518.method_171(),
                    field_3541: arg0.field_3518.g1(),
                    field_3542: arg0.field_3518.g1(),
                    field_3537: arg0.field_3518.g1(),
                    field_3538: arg0.field_3518.method_171(),
                    field_3539: arg0.field_3518.method_171(),
                    field_3543: arg0.field_3518.g1(),
                    field_3544: arg0.field_3518.g1()
                };
            }
            this.field_3546 = arg0.field_3518.g1();
            this.field_3547 = arg0.field_3518.g1();
            this.method_1439();
        } else if (arg0.field_3519 !== undefined && arg0.field_3520 !== undefined && arg0.field_3521 !== undefined) {
            this.myID = -1;
            this.field_3522 = 'dummyarea';
            this.field_3009 = 'Dummy Area';
            this.origin = new CoordGrid(0, arg0.field_3519, arg0.field_3520);
            this.field_3548 = 255;
            this.field_3549 = false;
            this.field_3550 = 0;
            this.field_3523 = new Array<{
                level: number;
                field_3524: number;
                field_3525: number;
                field_3526: number;
                field_3527: number;
                field_3528: number;
                field_3529: number;
                field_3530: number;
                field_3531: number;
            }>(1);
            this.field_3523[0] = {
                level: 0,
                field_3524: arg0.field_3519 - arg0.field_3521 / 2,
                field_3525: arg0.field_3520 - arg0.field_3521 / 2,
                field_3526: arg0.field_3519 + arg0.field_3521 / 2,
                field_3527: arg0.field_3520 + arg0.field_3521 / 2,
                field_3528: arg0.field_3519 - arg0.field_3521 / 2,
                field_3529: arg0.field_3520 - arg0.field_3521 / 2,
                field_3530: arg0.field_3519 + arg0.field_3521 / 2,
                field_3531: arg0.field_3520 + arg0.field_3521 / 2
            };
            this.field_3532 = new Array<{
                field_3533: number;
                field_3534: number;
                field_3535: number;
                field_3536: number;
                field_3537: number;
                field_3538: number;
                field_3539: number;
            }>(0);
            this.field_3540 = new Array<{
                field_3533: number;
                field_3534: number;
                field_3535: number;
                field_3536: number;
                field_3541: number;
                field_3542: number;
                field_3537: number;
                field_3538: number;
                field_3539: number;
                field_3543: number;
                field_3544: number;
            }>(0);
            this.field_3546 = 1;
            this.field_3547 = 1;
            this.method_1439();
        } else {
            throw new Error('1745 ');
        }
    }

    // 783 obf: bootstrap.bcp._urm
    method_3251(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.bcp._urn
    method_3252(): string | null {
        return this.field_3522;
    }

    // 783 obf: bootstrap.bcp._wk
    method_2508(): string | null {
        return this.field_3009;
    }

    // 783 obf: bootstrap.bcp._uro
    method_3253(): CoordGrid | null {
        return this.origin;
    }

    // 783 obf: bootstrap.bcp._urp
    method_3254(): number {
        return this.field_3548;
    }

    // 783 obf: bootstrap.bcp._urr
    method_3255(): boolean {
        return this.field_3549;
    }

    // 783 obf: bootstrap.bcp._urt
    method_3256(): number {
        return this.field_3550;
    }

    // 783 obf: bootstrap.bcp._nfg
    getBounds(arg0?: boolean): unknown {
        if (arg0 !== undefined && arg0 === true && (this.field_3532!.length !== 0 || this.field_3540!.length !== 0)) {
            return this.field_3553;
        } else {
            return this.field_3551;
        }
    }

    // 783 obf: bootstrap.bcp._pne
    method_1249(): unknown {
        return this.patchOrigin;
    }

    // 783 obf: bootstrap.bcp._urv
    method_3141(arg0: unknown): { texture: Texture2D } | null | undefined {
        if (this.myID === -1) {
            return undefined;
        }
        if (this.field_3545 === null) {
            const var1 = this.js5ResourceProvider.method_309(Js5Archive.field_1009);
            const var2 = var1.method_572('compositetexture');
            if (var2 === undefined) {
                return undefined;
            }
            const var3 = this.js5ResourceProvider.getFile(Js5Archive.field_1009, var2, this.myID, Js5FetchPriority.field_393);
            if (var3 === null) {
                return null;
            }
            const var4 = (class_149 as ((arg0: { field_3515: unknown; field_3516: false }) => class_149) & typeof class_149)({
                field_3515: var3.getData(),
                field_3516: false
            });
            (this.field_3545 as { texture: Texture2D } | { texture: Texture2D; field_3458: number; field_3459: number } | null) = {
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
                )(arg0, var4.getWidth(), var4.getHeight(), var4.method_3250(), false, true, false),
                field_3458: (1 / this.field_3546) * 32767,
                field_3459: (1 / this.field_3547) * 32767
            };
            this.field_3545!.texture.method_184();
        }
        return this.field_3545;
    }

    // 783 obf: bootstrap.bcp._usa
    method_3257(): void {
        if (this.field_3545 !== null) {
            this.field_3545.texture.method_68();
            this.field_3545 = null;
        }
    }

    // 783 obf: bootstrap.bcp._gsj
    method_1439(): void {
        for (let var1 = 0; var1 < this.field_3523!.length; var1++) {
            if (this.field_3523![var1].field_3524 < this.field_3551.displayMinX) {
                this.field_3551.displayMinX = this.field_3523![var1].field_3524;
            }
            if (this.field_3523![var1].field_3526 > this.field_3551.displayMaxX) {
                this.field_3551.displayMaxX = this.field_3523![var1].field_3526;
            }
            if (this.field_3523![var1].field_3525 < this.field_3551.displayMinZ) {
                this.field_3551.displayMinZ = this.field_3523![var1].field_3525;
            }
            if (this.field_3523![var1].field_3527 > this.field_3551.displayMaxZ) {
                this.field_3551.displayMaxZ = this.field_3523![var1].field_3527;
            }
        }
        this.patchOrigin.x = (this.field_3551.displayMinX + this.field_3551.displayMaxX) / 2;
        this.patchOrigin.field_1784 = (this.field_3551.displayMinZ + this.field_3551.displayMaxZ) / 2;
        for (let var2 = 0; var2 < this.field_3532!.length; var2++) {
            const var3 = this.field_3532![var2].field_3538 * MapConstants.field_1584;
            const var4 = this.field_3532![var2].field_3539 * MapConstants.field_1584;
            const var5 = var3 + MapConstants.field_1584 - 1;
            const var6 = var4 + MapConstants.field_1584 - 1;
            if (var3 < this.field_3552.displayMinX) {
                this.field_3552.displayMinX = var3;
            }
            if (var5 > this.field_3552.displayMaxX) {
                this.field_3552.displayMaxX = var5;
            }
            if (var4 < this.field_3552.displayMinZ) {
                this.field_3552.displayMinZ = var4;
            }
            if (var6 > this.field_3552.displayMaxZ) {
                this.field_3552.displayMaxZ = var6;
            }
        }
        for (let var7 = 0; var7 < this.field_3540!.length; var7++) {
            const var8 = this.field_3540![var7].field_3538 * MapConstants.field_1584 + this.field_3540![var7].field_3543;
            const var9 = this.field_3540![var7].field_3539 * MapConstants.field_1584 + this.field_3540![var7].field_3544;
            if (var8 < this.field_3552.displayMinX) {
                this.field_3552.displayMinX = var8;
            }
            if (var8 > this.field_3552.displayMaxX) {
                this.field_3552.displayMaxX = var8;
            }
            if (var9 < this.field_3552.displayMinZ) {
                this.field_3552.displayMinZ = var9;
            }
            if (var9 > this.field_3552.displayMaxZ) {
                this.field_3552.displayMaxZ = var9;
            }
        }
        this.field_3553.displayMinX = this.field_3552.displayMinX * MapConstants.field_1585;
        this.field_3553.displayMaxX = this.field_3552.displayMaxX * MapConstants.field_1585 + MapConstants.field_1585 - 1;
        this.field_3553.displayMinZ = this.field_3552.displayMinZ * MapConstants.field_1585;
        this.field_3553.displayMaxZ = this.field_3552.displayMaxZ * MapConstants.field_1585 + MapConstants.field_1585 - 1;
    }

    // 783 obf: bootstrap.bcp._usc
    method_3258(): number[][][] | null {
        if (this.field_3518 !== null) {
            return this.field_3518;
        }
        this.field_3518 = new Array<number[][]>(MapConstants.field_373);
        const var1 = this.field_3552.displayMaxX - this.field_3552.displayMinX + 1;
        const var2 = this.field_3552.displayMaxZ - this.field_3552.displayMinZ + 1;
        for (let var3 = 0; var3 < MapConstants.field_373; var3++) {
            this.field_3518[var3] = new Array<number[]>(var1);
            for (let var4 = 0; var4 < var1; var4++) {
                this.field_3518[var3][var4] = new Array<number>(var2);
                for (let var5 = 0; var5 < var2; var5++) {
                    this.field_3518[var3][var4][var5] = -1;
                }
            }
        }
        for (let var6 = 0; var6 < this.field_3532!.length; var6++) {
            const var7 = this.field_3532![var6];
            const var8 = var7.field_3535 * MapConstants.field_1584;
            const var9 = var7.field_3536 * MapConstants.field_1584;
            const var10 = var7.field_3538 * MapConstants.field_1584 - this.field_3552.displayMinX;
            const var11 = var7.field_3539 * MapConstants.field_1584 - this.field_3552.displayMinZ;
            for (let var12 = 0; var12 < var7.field_3534; var12++) {
                for (let var13 = 0; var13 < MapConstants.field_1584; var13++) {
                    for (let var14 = 0; var14 < MapConstants.field_1584; var14++) {
                        this.field_3518[var7.field_3537 + var12][var10 + var13][var11 + var14] =
                            ((var7.field_3533 + var12) << 24) | ((var8 + var13) << 14) | ((var9 + var14) << 3);
                    }
                }
            }
        }
        for (let var15 = 0; var15 < this.field_3540!.length; var15++) {
            const var16 = this.field_3540![var15];
            const var17 = var16.field_3535 * MapConstants.field_1584 + var16.field_3541;
            const var18 = var16.field_3536 * MapConstants.field_1584 + var16.field_3542;
            const var19 = var16.field_3538 * MapConstants.field_1584 + var16.field_3543 - this.field_3552.displayMinX;
            const var20 = var16.field_3539 * MapConstants.field_1584 + var16.field_3544 - this.field_3552.displayMinZ;
            for (let var21 = 0; var21 < var16.field_3534; var21++) {
                this.field_3518[var16.field_3537 + var21][var19][var20] = ((var16.field_3533 + var21) << 24) | (var17 << 14) | (var18 << 3);
            }
        }
        return this.field_3518;
    }

    // 783 obf: bootstrap.bcp._usd
    method_3259(arg0: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap._bmu
        field_1784: number;
    }): boolean {
        const var1 = arg0.x;
        const var2 = arg0.field_1784;
        for (let var3 = 0; var3 < this.field_3523!.length; var3++) {
            if (var1 >= this.field_3523![var3].field_3524 && var1 <= this.field_3523![var3].field_3526 && var2 >= this.field_3523![var3].field_3525 && var2 <= this.field_3523![var3].field_3527) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bcp._usf
    method_3260(arg0: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap._bmu
        field_1784: number;
        // 783 obf: bootstrap.level
        level: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1784;
        for (let var3 = 0; var3 < this.field_3523!.length; var3++) {
            if (arg0.level === this.field_3523![var3].level && var1 >= this.field_3523![var3].field_3524 && var1 <= this.field_3523![var3].field_3526 && var2 >= this.field_3523![var3].field_3525 && var2 <= this.field_3523![var3].field_3527) {
                return new CoordGrid(
                    0,
                    var1 + (this.field_3523![var3].field_3528 - this.field_3523![var3].field_3524),
                    var2 + (this.field_3523![var3].field_3529 - this.field_3523![var3].field_3525)
                );
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.bcp._usg
    method_3261(arg0: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap._bmu
        field_1784: number;
    }): CoordGrid | undefined {
        const var1 = arg0.x;
        const var2 = arg0.field_1784;
        for (let var3 = 0; var3 < this.field_3523!.length; var3++) {
            if (var1 >= this.field_3523![var3].field_3528 && var1 <= this.field_3523![var3].field_3530 && var2 >= this.field_3523![var3].field_3529 && var2 <= this.field_3523![var3].field_3531) {
                return new CoordGrid(
                    this.field_3523![var3].level,
                    var1 + (this.field_3523![var3].field_3524 - this.field_3523![var3].field_3528),
                    var2 + (this.field_3523![var3].field_3525 - this.field_3523![var3].field_3529)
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
