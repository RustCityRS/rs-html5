import type { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 780 obf: bootstrap.bnz.d
const field_6037 = {};
// 780 obf: bootstrap.bnz.c
const field_6038 = quat4.create();
// 780 obf: bootstrap.bnz.b
const field_6039 = vec3.create();
// 780 obf: bootstrap.bnz.a
const field_6040 = new Float32Array([0, 1, 0]);

// 780 obf: bootstrap.bnz
export class BuildCombinedLocationWorker {
    // 780 obf: bootstrap.bnz._vju
    field_3719!: {
        field_3699: boolean;
        field_3700: unknown;
        field_2742: unknown;
        field_3428: unknown;
        field_3701: unknown[];
        level: number;
        field_3702: unknown;
        field_1397: number;
        field_2207: unknown;
        bgsound: number;
        field_3684: number;
        field_3685: number;
        field_3686: number;
        field_3687: unknown;
        field_3688: unknown;
        field_3689: unknown;
        field_3690: unknown;
        field_3691: unknown;
        field_2641: unknown;
        field_2642: unknown;
        field_2643: unknown;
        field_2644: unknown;
        field_2645: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_2647: unknown;
        field_2648: unknown;
        field_2649: unknown;
        field_2650: unknown;
    }[];
    // 780 obf: bootstrap.bnz._vle
    field_3720!: ModelRT7[];
    // 780 obf: bootstrap.bnz._fpv
    field_1399: number;
    // 780 obf: bootstrap.bnz.name
    name!: string;

    // 780 obf: bootstrap.bnz.<init>
    constructor(arg0: Packet) {
        this.field_1399 = LODLevel.field_543;
        this.method_1910(arg0);
    }

    // 780 obf: bootstrap.bnz._muw
    method_1910(arg0: Packet): void {
        this.field_1399 = arg0.g1();
        const var1 = arg0.method_69();
        this.field_3719 = new Array<{
            // 780 obf: bootstrap._vlh
            field_3699: boolean;
            // 780 obf: bootstrap._vki
            field_3700: unknown;
            // 780 obf: bootstrap._haf
            field_2742: unknown;
            // 780 obf: bootstrap._dtx
            field_3428: unknown;
            // 780 obf: bootstrap._vko
            field_3701: unknown[];
            // 780 obf: bootstrap.level
            level: number;
            // 780 obf: bootstrap._myp
            field_3702: unknown;
            // 780 obf: bootstrap._fon
            field_1397: number;
            // 780 obf: bootstrap._gvd
            field_2207: unknown;
            // 780 obf: bootstrap._vkp
            bgsound: number;
            // 780 obf: bootstrap._vke
            field_3684: number;
            // 780 obf: bootstrap._vjz
            field_3685: number;
            // 780 obf: bootstrap._vkg
            field_3686: number;
            // 780 obf: bootstrap._mxs
            field_3687: unknown;
            // 780 obf: bootstrap._mxt
            field_3688: unknown;
            // 780 obf: bootstrap._mxu
            field_3689: unknown;
            // 780 obf: bootstrap._mxw
            field_3690: unknown;
            // 780 obf: bootstrap._mxy
            field_3691: unknown;
            // 780 obf: bootstrap._vkq
            field_2641: unknown;
            // 780 obf: bootstrap._vks
            field_2642: unknown;
            // 780 obf: bootstrap._vkt
            field_2643: unknown;
            // 780 obf: bootstrap._vkv
            field_2644: unknown;
            // 780 obf: bootstrap._vkx
            field_2645: unknown;
            // 780 obf: bootstrap._myi
            bgsound_random: { length: number };
            // 780 obf: bootstrap._myj
            bgsound_mindelay: unknown;
            // 780 obf: bootstrap._myl
            bgsound_maxdelay: unknown;
            // 780 obf: bootstrap._vkz
            field_2647: unknown;
            // 780 obf: bootstrap._vla
            field_2648: unknown;
            // 780 obf: bootstrap._vlb
            field_2649: unknown;
            // 780 obf: bootstrap._vld
            field_2650: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_3719[var2] = {} as {
                field_3699: boolean;
                field_3700: boolean;
                field_2742: boolean;
                field_3428: boolean;
                field_3701: unknown[];
                level: number;
                field_3702: number;
                field_1397: number;
                field_2207: boolean;
                bgsound: number;
                field_3684: number;
                field_3685: number;
                field_3686: number;
                field_3687: unknown;
                field_3688: unknown;
                field_3689: unknown;
                field_3690: unknown;
                field_3691: unknown;
                field_2641: number;
                field_2642: number;
                field_2643: unknown;
                field_2644: unknown;
                field_2645: unknown;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_2647: number;
                field_2648: unknown;
                field_2649: unknown;
                field_2650: unknown;
            });
            (var3 as typeof var3 & { field_1495: number }).field_1495 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_3702 = arg0.g1();
            (var3 as typeof var3 & { field_3707: number }).field_3707 = arg0.g1();
            (var3 as typeof var3 & { field_3708: number }).field_3708 = arg0.g1();
            (var3 as typeof var3 & { field_3709: number }).field_3709 = arg0.method_302();
            var3.field_3685 = arg0.method_302();
            (var3 as typeof var3 & { field_3710: number }).field_3710 = arg0.method_302();
            (var3 as typeof var3 & { field_3711: number }).field_3711 = arg0.method_302();
            (var3 as typeof var3 & { field_1496: number }).field_1496 = arg0.method_69();
            (var3 as typeof var3 & { field_1497: number }).field_1497 = arg0.method_69();
            var3.field_3684 = arg0.g3();
            var3.field_3686 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.method_69();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.method_69();
            (var3 as typeof var3 & { field_3712: number }).field_3712 = arg0.method_69();
            (var3 as typeof var3 & { field_1498: number }).field_1498 = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_3721: boolean }).field_3721 = arg0.g1() === 1;
            var3.field_3428 = !(var3 as typeof var3 & { field_3721: unknown }).field_3721;
            var3.field_1397 = arg0.method_70();
            if (var3.field_1397 === -1) {
                (var3.field_1397 as number | undefined) = undefined;
            }
            var3.field_2207 = arg0.g1() === 1;
            var3.field_3700 = arg0.g1() === 1;
            var3.field_2742 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2586: boolean }).field_2586 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3706: boolean }).field_3706 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3444: number }).field_3444 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.method_302();
            (var3 as typeof var3 & { field_3429: boolean }).field_3429 = arg0.g1() === 1;
            if (arg0.g1() === 1) {
                (var3 as typeof var3 & { contourHeights: unknown }).contourHeights = {};
                (var3 as typeof var3 & { contourHeights: { floorHeights: Int32Array<ArrayBufferLike>[] } }).contourHeights.floorHeights =
                    new Array<Int32Array>(arg0.g1());
                const var4 = arg0.g1();
                for (
                    let var5 = 0;
                    var5 <
                    (var3 as typeof var3 & { contourHeights: { floorHeights: { length: number } } }).contourHeights.floorHeights.length;
                    var5++
                ) {
                    (var3 as typeof var3 & { contourHeights: { floorHeights: Int32Array<ArrayBuffer>[] } }).contourHeights.floorHeights[
                        var5
                    ] = new Int32Array(var4);
                    for (let var6 = 0; var6 < var4; var6++) {
                        (var3 as typeof var3 & { contourHeights: { floorHeights: unknown[][] } }).contourHeights.floorHeights[var5][var6] =
                            arg0.method_302();
                    }
                }
            }
            if (arg0.g1() === 1) {
                if ((var3 as typeof var3 & { contourHeights: unknown }).contourHeights === undefined) {
                    (var3 as typeof var3 & { contourHeights: unknown }).contourHeights = {};
                }
                (
                    var3 as typeof var3 & { contourHeights: { ceilingHeights: Int32Array<ArrayBufferLike>[] } }
                ).contourHeights.ceilingHeights = new Array<Int32Array>(arg0.g1());
                const var7 = arg0.g1();
                for (
                    let var8 = 0;
                    var8 <
                    (var3 as typeof var3 & { contourHeights: { ceilingHeights: { length: number } } }).contourHeights.ceilingHeights.length;
                    var8++
                ) {
                    (var3 as typeof var3 & { contourHeights: { ceilingHeights: Int32Array<ArrayBuffer>[] } }).contourHeights.ceilingHeights[
                        var8
                    ] = new Int32Array(var7);
                    for (let var9 = 0; var9 < var7; var9++) {
                        (var3 as typeof var3 & { contourHeights: { ceilingHeights: unknown[][] } }).contourHeights.ceilingHeights[var8][
                            var9
                        ] = arg0.method_302();
                    }
                }
            }
            (var3 as typeof var3 & { field_3433: number }).field_3433 = arg0.method_69();
            (var3 as typeof var3 & { field_3434: boolean }).field_3434 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_3701 = new Array<unknown>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_3701[var11] = arg0.method_69();
                }
            }
            var3.field_3687 = arg0.method_69();
            var3.field_3688 = arg0.method_69();
            var3.bgsound = arg0.method_69();
            var3.field_2641 = arg0.g1();
            var3.field_3689 = arg0.method_69();
            var3.field_3690 = arg0.method_69();
            var3.field_3691 = arg0.method_69();
            var3.field_2642 = arg0.g1();
            var3.field_2643 = arg0.method_69();
            var3.field_2644 = arg0.method_69();
            var3.field_2645 = arg0.method_20();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: unknown[] }).bgsound_random[var13] = arg0.method_69();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_2646: number }).field_2646 = arg0.g1();
                var3.field_2647 = arg0.g1();
                var3.field_2648 = arg0.method_69();
                var3.field_2649 = arg0.method_69();
                var3.field_2650 = arg0.method_20();
            }
        }
        const var14 = arg0.method_69();
        this.field_3720 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_3720[var16] = new ModelRT7(
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0
            );
        }
        {
            this.name = '';
        }
    }

    // 780 obf: bootstrap.bnz._hrn
    method_1911(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 780 obf: bootstrap.bnz._hrq
    method_1912(arg0?: unknown, arg1?: unknown): void {}

    // 780 obf: bootstrap.bnz._oy
    method_452(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 780 obf: bootstrap.bnz._vlf
    method_3366(arg0: {
        // 780 obf: bootstrap._dtu
        field_1498: number;
        // 780 obf: bootstrap._fop
        field_2586: unknown;
        // 780 obf: bootstrap._zs
        field_1495: number;
    }): number {
        return arg0.field_1498 | ((arg0.field_2586 ? 1 : 0) << 8) | (arg0.field_1495 << 9);
    }

    // 780 obf: bootstrap.bnz._dqb
    method_1866(arg0: {
        // 780 obf: bootstrap._isj
        getPos: () => unknown;

        // 780 obf: bootstrap._isi
        setPos: (arg0: unknown) => void;

        // 780 obf: bootstrap._gcd
        method_286: (arg0: unknown) => void;

        // 780 obf: bootstrap._gcf
        method_288: (arg0: unknown) => void;

        // 780 obf: bootstrap._isq
        method_289: (arg0: unknown) => void;

        // 780 obf: bootstrap._isz
        method_295: (arg0: unknown) => void;

        // 780 obf: bootstrap._isr
        method_290: (arg0: number) => void;

        // 780 obf: bootstrap._itf
        method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        const var1 = new Array<{
            // 780 obf: bootstrap.level
            level: number;
            // 780 obf: bootstrap._myp
            field_3702: unknown;
            // 780 obf: bootstrap._fon
            field_1397: number;
            // 780 obf: bootstrap._pke
            primaryTextureAtlasID: number;
            // 780 obf: bootstrap._pkf
            secondaryTextureAtlasID: number;
            // 780 obf: bootstrap._jjc
            field_3703: unknown;
            // 780 obf: bootstrap._jjd
            field_3704: unknown;
            // 780 obf: bootstrap._haf
            field_2742: unknown;
            // 780 obf: bootstrap._dtx
            field_3428: unknown;
            // 780 obf: bootstrap._vko
            field_3701: unknown[];
            // 780 obf: bootstrap._bnv
            faceCount: number;
            // 780 obf: bootstrap._ijj
            field_3705: {
                field_3706: unknown;
                level: number;
                field_3707: number;
                field_3708: number;
                angle: number;
                field_1498: number;
                inRemoveRoofArea: unknown;
                field_3699: boolean;
                field_3433: number;
                field_3434: unknown;
                field_3429: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_3709: number;
                field_3685: number;
                field_3710: number;
                field_3711: number;
                field_3702: unknown;
                field_1397: number;
                field_3712: unknown;
                field_1496: unknown;
                field_1497: unknown;
                locationWidth: number;
                locationLength: number;
                field_2207: unknown;
                field_1495: number;
                field_3428: unknown;
            }[];
            // 780 obf: bootstrap._jjf
            field_3713: {
                field_3692: number;
                field_3693: Float32Array;
                field_3687: unknown;
                field_3688: unknown;
                field_3689: unknown;
                field_3690: unknown;
                field_3691: unknown;
                field_3694: unknown;
                field_3695: unknown;
                field_3696: unknown;
                field_3697: unknown;
                field_3698: unknown;
            }[];
            // 780 obf: bootstrap._jjh
            field_3714: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_3693: Float32Array;
                field_3687: unknown;
                field_3688: unknown;
                field_3689: unknown;
                field_3690: unknown;
                field_3691: unknown;
                field_3694: unknown;
                field_3695: unknown;
                field_3696: unknown;
                field_3697: unknown;
                field_3698: unknown;
            }[];
            // 780 obf: bootstrap._vll
            field_3715: number;
            // 780 obf: bootstrap._vlm
            field_3716: number;
        }>(0);
        const var2 = new Array<{
            // 780 obf: bootstrap._fph
            field_3429: boolean;
            // 780 obf: bootstrap._hma
            hillChangeMode: number;
            // 780 obf: bootstrap._hlv
            contourHeights: unknown;
            // 780 obf: bootstrap._dtv
            angle: number;
            // 780 obf: bootstrap.level
            level: number;
            // 780 obf: bootstrap._fon
            field_1397: number;
            // 780 obf: bootstrap._zs
            field_1495: number;
            // 780 obf: bootstrap._dtx
            field_3428: unknown;
            // 780 obf: bootstrap._dtu
            field_1498: number;
            // 780 obf: bootstrap._fop
            field_2586: unknown;
            // 780 obf: bootstrap._fng
            field_3433: unknown;
            // 780 obf: bootstrap._fnh
            field_3434: unknown;
            // 780 obf: bootstrap._hnf
            field_1496: unknown;
            // 780 obf: bootstrap._hng
            field_1497: unknown;
            // 780 obf: bootstrap._fny
            field_3444: unknown;
            // 780 obf: bootstrap._vko
            field_3701: unknown[];
        }>(0);
        for (let var3 = 0; var3 < this.field_3719.length; var3++) {
            const var4 = this.field_3719[var3];
            const var5 = (this.method_3366 as ((arg0: typeof var4) => number) & typeof this.method_3366)(var4);
            const var6 = this.field_3720[var5];
            if (var6 === undefined) {
                throw new Error('1492 ');
            }
            const var7 = var6.method_1057()!.method_971();
            const var8 = var6.method_1057()!.method_972();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_1059();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_1108: unknown }).field_1108) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_3699 = true;
            if (var4.field_3700) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_3699 = false;
            }
            let var13 = false;
            for (let var14 = 0; var14 < var1.length; var14++) {
                const var15 = var1[var14];
                if (var7 !== -1 && var15.primaryTextureAtlasID !== -1 && var7 !== var15.primaryTextureAtlasID) {
                    continue;
                }
                if (var8 !== -1 && var15.secondaryTextureAtlasID !== -1 && var8 !== var15.secondaryTextureAtlasID) {
                    continue;
                }
                if (var4.field_2742 !== var15.field_2742) {
                    continue;
                }
                if (var4.field_3428 !== var15.field_3428) {
                    continue;
                }
                if (var4.field_3701 !== undefined) {
                    const var16 = new Array<unknown>(0);
                    _vlj: for (let var17 = 0; var17 < var4.field_3701.length; var17++) {
                        if (var15.field_3701 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_3701.length; var18++) {
                                if (var15.field_3701[var18] === var4.field_3701[var17]) {
                                    continue _vlj;
                                }
                            }
                        }
                        var16.push(var4.field_3701[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_3701 !== undefined && var16.length > PointLightConstants.field_545 - var15.field_3701.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_3701 === undefined) {
                                var15.field_3701 = new Array<unknown>(1);
                                var15.field_3701[0] = var16[var19];
                            } else {
                                var15.field_3701.push(var16[var19]);
                            }
                        }
                    }
                }
                if ((var9 + var15.faceCount) * 3 > 65535) {
                    continue;
                }
                var15.faceCount += var9;
                if (var15.primaryTextureAtlasID === -1) {
                    var15.primaryTextureAtlasID = var7;
                }
                if (var15.secondaryTextureAtlasID === -1) {
                    var15.secondaryTextureAtlasID = var8;
                }
                (var15.field_3705.push as ((arg0: typeof var4) => number) & typeof var15.field_3705.push)(var4);
                this.method_3367(var4, var15.field_3713, var15.field_3714);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_3692: number;
                    field_3693: Float32Array;
                    field_3687: unknown;
                    field_3688: unknown;
                    field_3689: unknown;
                    field_3690: unknown;
                    field_3691: unknown;
                    field_3694: unknown;
                    field_3695: unknown;
                    field_3696: unknown;
                    field_3697: unknown;
                    field_3698: unknown;
                }>(0);
                const var21 = new Array<{
                    // 780 obf: bootstrap._myi
                    bgsound_random: unknown;
                    // 780 obf: bootstrap._myj
                    bgsound_mindelay: unknown;
                    // 780 obf: bootstrap._myl
                    bgsound_maxdelay: unknown;
                    // 780 obf: bootstrap._mxr
                    field_3693: Float32Array;
                    // 780 obf: bootstrap._mxs
                    field_3687: unknown;
                    // 780 obf: bootstrap._mxt
                    field_3688: unknown;
                    // 780 obf: bootstrap._mxu
                    field_3689: unknown;
                    // 780 obf: bootstrap._mxw
                    field_3690: unknown;
                    // 780 obf: bootstrap._mxy
                    field_3691: unknown;
                    // 780 obf: bootstrap._mxz
                    field_3694: unknown;
                    // 780 obf: bootstrap._myb
                    field_3695: unknown;
                    // 780 obf: bootstrap._myd
                    field_3696: unknown;
                    // 780 obf: bootstrap._myf
                    field_3697: unknown;
                    // 780 obf: bootstrap._myg
                    field_3698: unknown;
                }>(0);
                this.method_3367(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_3702: var4.field_3702,
                    field_1397: var4.field_1397,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_3703: var6.method_1073(),
                    field_3704: var6.method_1072(),
                    field_2742: var4.field_2742,
                    field_3428: var4.field_3428,
                    field_3701: var4.field_3701,
                    faceCount: var9,
                    field_3705: [var4],
                    field_3713: var20,
                    field_3714: var21,
                    field_3715: var4.field_2207 ? 1 : 0,
                    field_3716: var4.field_3699 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_3368(var1, arg0);
        this.method_3369(var2, arg0);
    }

    // 780 obf: bootstrap.bnz._vln
    method_3367(
        arg0: {
            // 780 obf: bootstrap._vkp
            bgsound: number;
            // 780 obf: bootstrap._vke
            field_3684: number;
            // 780 obf: bootstrap._vjz
            field_3685: number;
            // 780 obf: bootstrap._vkg
            field_3686: number;
            // 780 obf: bootstrap._mxs
            field_3687: unknown;
            // 780 obf: bootstrap._mxt
            field_3688: unknown;
            // 780 obf: bootstrap._mxu
            field_3689: unknown;
            // 780 obf: bootstrap._mxw
            field_3690: unknown;
            // 780 obf: bootstrap._mxy
            field_3691: unknown;
            // 780 obf: bootstrap._vkq
            field_2641: unknown;
            // 780 obf: bootstrap._vks
            field_2642: unknown;
            // 780 obf: bootstrap._vkt
            field_2643: unknown;
            // 780 obf: bootstrap._vkv
            field_2644: unknown;
            // 780 obf: bootstrap._vkx
            field_2645: unknown;
            // 780 obf: bootstrap._myi
            bgsound_random?: { length: number };
            // 780 obf: bootstrap._myj
            bgsound_mindelay: unknown;
            // 780 obf: bootstrap._myl
            bgsound_maxdelay: unknown;
            // 780 obf: bootstrap._vkz
            field_2647: unknown;
            // 780 obf: bootstrap._vla
            field_2648: unknown;
            // 780 obf: bootstrap._vlb
            field_2649: unknown;
            // 780 obf: bootstrap._vld
            field_2650: unknown;
        },
        arg1: {
            field_3692: number;
            field_3693: Float32Array;
            field_3687: unknown;
            field_3688: unknown;
            field_3689: unknown;
            field_3690: unknown;
            field_3691: unknown;
            field_3694: unknown;
            field_3695: unknown;
            field_3696: unknown;
            field_3697: unknown;
            field_3698: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_3693: Float32Array;
            field_3687: unknown;
            field_3688: unknown;
            field_3689: unknown;
            field_3690: unknown;
            field_3691: unknown;
            field_3694: unknown;
            field_3695: unknown;
            field_3696: unknown;
            field_3697: unknown;
            field_3698: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_3684;
            var1[1] = arg0.field_3685;
            var1[2] = arg0.field_3686;
            const var2 = {
                field_3692: arg0.bgsound,
                field_3693: var1,
                field_3687: arg0.field_3687,
                field_3688: arg0.field_3688,
                field_3689: arg0.field_3689,
                field_3690: arg0.field_3690,
                field_3691: arg0.field_3691,
                field_3694: arg0.field_2641,
                field_3695: arg0.field_2642,
                field_3696: arg0.field_2643,
                field_3697: arg0.field_2644,
                field_3698: arg0.field_2645
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_3684;
            var3[1] = arg0.field_3685;
            var3[2] = arg0.field_3686;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_3693: var3,
                field_3687: arg0.field_3687,
                field_3688: arg0.field_3688,
                field_3689: arg0.field_3689,
                field_3690: arg0.field_3690,
                field_3691: arg0.field_3691,
                field_3694: arg0.field_2641,
                field_3695: arg0.field_2647,
                field_3696: arg0.field_2648,
                field_3697: arg0.field_2649,
                field_3698: arg0.field_2650
            };
            arg2.push(var4);
        }
    }

    // 780 obf: bootstrap.bnz._vlo
    method_3368(
        arg0: {
            field_3705: {
                field_3706: unknown;
                level: number;
                field_3707: number;
                field_3708: number;
                angle: number;
                field_1498: number;
                inRemoveRoofArea: unknown;
                field_3699: boolean;
                field_3433: number;
                field_3434: unknown;
                field_3429: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_3709: number;
                field_3685: number;
                field_3710: number;
                field_3711: number;
                field_3702: unknown;
                field_1397: number;
                field_3712: unknown;
                field_1496: unknown;
                field_1497: unknown;
                locationWidth: number;
                locationLength: number;
                field_2207: unknown;
                field_1495: number;
                field_3428: unknown;
            }[];
            field_2742: unknown;
            field_3428: unknown;
            field_3701: unknown[];
            field_3713: {
                field_3692: number;
                field_3693: Float32Array;
                field_3687: unknown;
                field_3688: unknown;
                field_3689: unknown;
                field_3690: unknown;
                field_3691: unknown;
                field_3694: unknown;
                field_3695: unknown;
                field_3696: unknown;
                field_3697: unknown;
                field_3698: unknown;
            }[];
            field_3714: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_3693: Float32Array;
                field_3687: unknown;
                field_3688: unknown;
                field_3689: unknown;
                field_3690: unknown;
                field_3691: unknown;
                field_3694: unknown;
                field_3695: unknown;
                field_3696: unknown;
                field_3697: unknown;
                field_3698: unknown;
            }[];
        }[],
        arg1: {
            // 780 obf: bootstrap._isj
            getPos: () => unknown;

            // 780 obf: bootstrap._isi
            setPos: (arg0: unknown) => void;

            // 780 obf: bootstrap._gcd
            method_286: (arg0: unknown) => void;

            // 780 obf: bootstrap._gcf
            method_288: (arg0: unknown) => void;

            // 780 obf: bootstrap._isq
            method_289: (arg0: unknown) => void;

            // 780 obf: bootstrap._isz
            method_295: (arg0: unknown) => void;

            // 780 obf: bootstrap._isr
            method_290: (arg0: number) => void;

            // 780 obf: bootstrap._itf
            method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos((var1 as number) + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_3705.length);
            const var6 = new Array<{
                // 780 obf: bootstrap._gvd
                field_2207: boolean;
                // 780 obf: bootstrap._zs
                field_1495: number;
                // 780 obf: bootstrap._dtu
                field_1498: number;
                // 780 obf: bootstrap._dtv
                angle: number;
                // 780 obf: bootstrap._dtx
                field_3428: unknown;
                // 780 obf: bootstrap._myv
                field_3717: boolean;
                // 780 obf: bootstrap._myn
                field_1139: number;
                // 780 obf: bootstrap.level
                level: number;
                // 780 obf: bootstrap._myp
                field_3702: unknown;
                // 780 obf: bootstrap._fon
                field_1397: number;
                // 780 obf: bootstrap._dtz
                field_3712: unknown;
                // 780 obf: bootstrap._hnf
                field_1496: unknown;
                // 780 obf: bootstrap._hng
                field_1497: unknown;
                // 780 obf: bootstrap._grc
                field_1125: {
                    method_764: (arg0: {
                        // 780 obf: bootstrap._isj
                        getPos: () => unknown;

                        // 780 obf: bootstrap._isi
                        setPos: (arg0: unknown) => void;

                        // 780 obf: bootstrap._gcd
                        method_286: (arg0: unknown) => void;

                        // 780 obf: bootstrap._gcf
                        method_288: (arg0: unknown) => void;

                        // 780 obf: bootstrap._isq
                        method_289: (arg0: unknown) => void;

                        // 780 obf: bootstrap._isz
                        method_295: (arg0: unknown) => void;

                        // 780 obf: bootstrap._isr
                        method_290: (arg0: number) => void;

                        // 780 obf: bootstrap._itf
                        method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                    }) => void;
                };
                // 780 obf: bootstrap._myt
                field_3718: Float32Array;
                // 780 obf: bootstrap._vlq
                field_2617: number;
                // 780 obf: bootstrap._vlr
                field_2618: number;
            }>(var4.field_3705.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_3705.length; var8++) {
                const var9 = var4.field_3705[var8];
                if (var9.field_3706) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_3720[(this.method_3366 as ((arg0: typeof var9) => number) & typeof this.method_3366)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_3707 << 3) |
                    (var9.field_3708 << 9) |
                    (var9.angle << 15) |
                    (var9.field_1498 << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_3699 ? 1 : 0) << 23);
                const var13 = new (
                    ModelRT7 as (new (
                        arg0: undefined,
                        arg1: undefined,
                        arg2: undefined,
                        arg3: undefined,
                        arg4: typeof var10,
                        arg5: undefined,
                        arg6: undefined,
                        arg7: number
                    ) => ModelRT7) &
                        typeof ModelRT7
                )(undefined, undefined, undefined, undefined, var10, undefined, undefined, var12);
                (
                    LocShape.method_1509 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_6037
                    ) => ReturnType<typeof LocShape.method_1509>) &
                        typeof LocShape.method_1509
                )(var9.field_1498, var9.angle, var9.field_3433, var9.field_3434 as boolean, field_6037);
                var13.rotate(
                    quat4.method_957(field_6040, (field_6037 as typeof field_6037 & { field_1508: number }).field_1508, field_6038),
                    true
                );
                if (var9.field_3429 === false && var9.hillChangeMode !== HillChange.field_1022 && var9.contourHeights !== undefined) {
                    (this.method_3370 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_3370)(
                        var9,
                        var13,
                        0
                    );
                }
                field_6039[0] = var9.field_3709 + (field_6037 as typeof field_6037 & { field_1509: number }).field_1509;
                field_6039[1] = var9.field_3685 + var9.field_3710;
                field_6039[2] = var9.field_3711 + (field_6037 as typeof field_6037 & { field_1510: number }).field_1510;
                var13.translate(field_6039);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 780 obf: bootstrap._gvd
                          field_2207: boolean;
                          // 780 obf: bootstrap._zs
                          field_1495: number;
                          // 780 obf: bootstrap._dtu
                          field_1498: number;
                          // 780 obf: bootstrap._dtv
                          angle: number;
                          // 780 obf: bootstrap._dtx
                          field_3428: unknown;
                          // 780 obf: bootstrap._myv
                          field_3717: boolean;
                          // 780 obf: bootstrap._myn
                          field_1139: number;
                          // 780 obf: bootstrap.level
                          level: number;
                          // 780 obf: bootstrap._myp
                          field_3702: unknown;
                          // 780 obf: bootstrap._fon
                          field_1397: number;
                          // 780 obf: bootstrap._dtz
                          field_3712: unknown;
                          // 780 obf: bootstrap._hnf
                          field_1496: unknown;
                          // 780 obf: bootstrap._hng
                          field_1497: unknown;
                          // 780 obf: bootstrap._grc
                          field_1125: {
                              method_764: (arg0: {
                                  // 780 obf: bootstrap._isj
                                  getPos: () => unknown;

                                  // 780 obf: bootstrap._isi
                                  setPos: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._gcd
                                  method_286: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._gcf
                                  method_288: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._isq
                                  method_289: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._isz
                                  method_295: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._isr
                                  method_290: (arg0: number) => void;

                                  // 780 obf: bootstrap._itf
                                  method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          // 780 obf: bootstrap._myt
                          field_3718: Float32Array;
                          // 780 obf: bootstrap._vlq
                          field_2617: number;
                          // 780 obf: bootstrap._vlr
                          field_2618: number;
                      }
                    | {
                          field_1139: number;
                          level: number;
                          field_3702: unknown;
                          field_1397: number;
                          field_3712: unknown;
                          field_1496: unknown;
                          field_1497: unknown;
                          field_1125: {
                              method_764: (arg0: {
                                  // 780 obf: bootstrap._isj
                                  getPos: () => unknown;

                                  // 780 obf: bootstrap._isi
                                  setPos: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._gcd
                                  method_286: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._gcf
                                  method_288: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._isq
                                  method_289: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._isz
                                  method_295: (arg0: unknown) => void;

                                  // 780 obf: bootstrap._isr
                                  method_290: (arg0: number) => void;

                                  // 780 obf: bootstrap._itf
                                  method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          field_3718: Float32Array<ArrayBufferLike>;
                          field_2617: number;
                          field_2618: number;
                      }) = {
                    field_1139: var12,
                    level: var9.level,
                    field_3702: var9.field_3702,
                    field_1397: var9.field_1397,
                    field_3712: var9.field_3712,
                    field_1496: var9.field_1496,
                    field_1497: var9.field_1497,
                    field_1125: (
                        var13.method_1058() as {
                            serialize: () => {
                                method_764: (arg0: {
                                    // 780 obf: bootstrap._isj
                                    getPos: () => unknown;

                                    // 780 obf: bootstrap._isi
                                    setPos: (arg0: unknown) => void;

                                    // 780 obf: bootstrap._gcd
                                    method_286: (arg0: unknown) => void;

                                    // 780 obf: bootstrap._gcf
                                    method_288: (arg0: unknown) => void;

                                    // 780 obf: bootstrap._isq
                                    method_289: (arg0: unknown) => void;

                                    // 780 obf: bootstrap._isz
                                    method_295: (arg0: unknown) => void;

                                    // 780 obf: bootstrap._isr
                                    method_290: (arg0: number) => void;

                                    // 780 obf: bootstrap._itf
                                    method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_3718: (vec3.create as ((arg0: typeof field_6039) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                        field_6039
                    ),
                    field_2617: var9.locationWidth / MapConstants.field_937,
                    field_2618: var9.locationLength / MapConstants.field_937
                };
                if (var9.field_2207) {
                    var6[var8 - var7].field_2207 = true;
                    var6[var8 - var7].field_1495 = var9.field_1495;
                    var6[var8 - var7].field_1498 = var9.field_1498;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_3428 = var9.field_3428;
                }
                if (!var9.field_3699) {
                    var6[var8 - var7].field_3717 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.method_286(var14.method_1073() ? 1 : 0);
            arg1.method_286(var14.method_1072() ? 1 : 0);
            arg1.method_286(var4.field_2742 ? 1 : 0);
            arg1.method_286(var4.field_3428 ? 1 : 0);
            if (var4.field_3701 !== undefined) {
                arg1.method_288(var4.field_3701.length);
                for (let var15 = 0; var15 < var4.field_3701.length; var15++) {
                    arg1.method_288(var4.field_3701[var15]);
                }
            } else {
                arg1.method_288(0);
            }
            arg1.method_288(var4.field_3713.length);
            for (let var16 = 0; var16 < var4.field_3713.length; var16++) {
                const var17:
                    | {
                          // 780 obf: bootstrap._mxp
                          field_3692: unknown;
                          // 780 obf: bootstrap._mxr
                          field_3693: unknown[];
                          // 780 obf: bootstrap._mxs
                          field_3687: unknown;
                          // 780 obf: bootstrap._mxt
                          field_3688: unknown;
                          // 780 obf: bootstrap._mxu
                          field_3689: unknown;
                          // 780 obf: bootstrap._mxw
                          field_3690: unknown;
                          // 780 obf: bootstrap._mxy
                          field_3691: unknown;
                          // 780 obf: bootstrap._mxz
                          field_3694: unknown;
                          // 780 obf: bootstrap._myb
                          field_3695: unknown;
                          // 780 obf: bootstrap._myd
                          field_3696: unknown;
                          // 780 obf: bootstrap._myf
                          field_3697: unknown;
                          // 780 obf: bootstrap._myg
                          field_3698: unknown;
                          // 780 obf: bootstrap._myi
                          bgsound_random: unknown[];
                          // 780 obf: bootstrap._myj
                          bgsound_mindelay: unknown;
                          // 780 obf: bootstrap._myl
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_3692: number;
                          field_3693: Float32Array;
                          field_3687: unknown;
                          field_3688: unknown;
                          field_3689: unknown;
                          field_3690: unknown;
                          field_3691: unknown;
                          field_3694: unknown;
                          field_3695: unknown;
                          field_3696: unknown;
                          field_3697: unknown;
                          field_3698: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_3693: Float32Array;
                          field_3687: unknown;
                          field_3688: unknown;
                          field_3689: unknown;
                          field_3690: unknown;
                          field_3691: unknown;
                          field_3694: unknown;
                          field_3695: unknown;
                          field_3696: unknown;
                          field_3697: unknown;
                          field_3698: unknown;
                      } = var4.field_3713[var16];
                arg1.method_288(var17.field_3692);
                arg1.method_289(var17.field_3693[0]);
                arg1.method_289(var17.field_3693[1]);
                arg1.method_289(var17.field_3693[2]);
                arg1.method_288(var17.field_3687);
                arg1.method_288(var17.field_3688);
                arg1.method_288(var17.field_3689);
                arg1.method_288(var17.field_3690);
                arg1.method_288(var17.field_3691);
                arg1.method_286(var17.field_3694);
                arg1.method_286(var17.field_3695);
                arg1.method_288(var17.field_3696);
                arg1.method_288(var17.field_3697);
                arg1.method_295(var17.field_3698);
            }
            arg1.method_288(var4.field_3714.length);
            for (let var18 = 0; var18 < var4.field_3714.length; var18++) {
                const var19:
                    | {
                          // 780 obf: bootstrap._mxp
                          field_3692: unknown;
                          // 780 obf: bootstrap._mxr
                          field_3693: unknown[];
                          // 780 obf: bootstrap._mxs
                          field_3687: unknown;
                          // 780 obf: bootstrap._mxt
                          field_3688: unknown;
                          // 780 obf: bootstrap._mxu
                          field_3689: unknown;
                          // 780 obf: bootstrap._mxw
                          field_3690: unknown;
                          // 780 obf: bootstrap._mxy
                          field_3691: unknown;
                          // 780 obf: bootstrap._mxz
                          field_3694: unknown;
                          // 780 obf: bootstrap._myb
                          field_3695: unknown;
                          // 780 obf: bootstrap._myd
                          field_3696: unknown;
                          // 780 obf: bootstrap._myf
                          field_3697: unknown;
                          // 780 obf: bootstrap._myg
                          field_3698: unknown;
                          // 780 obf: bootstrap._myi
                          bgsound_random: unknown[];
                          // 780 obf: bootstrap._myj
                          bgsound_mindelay: unknown;
                          // 780 obf: bootstrap._myl
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_3692: number;
                          field_3693: Float32Array;
                          field_3687: unknown;
                          field_3688: unknown;
                          field_3689: unknown;
                          field_3690: unknown;
                          field_3691: unknown;
                          field_3694: unknown;
                          field_3695: unknown;
                          field_3696: unknown;
                          field_3697: unknown;
                          field_3698: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_3693: Float32Array;
                          field_3687: unknown;
                          field_3688: unknown;
                          field_3689: unknown;
                          field_3690: unknown;
                          field_3691: unknown;
                          field_3694: unknown;
                          field_3695: unknown;
                          field_3696: unknown;
                          field_3697: unknown;
                          field_3698: unknown;
                      } = var4.field_3714[var18];
                arg1.method_286((var19.bgsound_random as { length: unknown }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.method_288((var19.bgsound_random as unknown[])[var20]);
                }
                arg1.method_289(var19.bgsound_mindelay);
                arg1.method_289(var19.bgsound_maxdelay);
                arg1.method_289(var19.field_3693[0]);
                arg1.method_289(var19.field_3693[1]);
                arg1.method_289(var19.field_3693[2]);
                arg1.method_288(var19.field_3687);
                arg1.method_288(var19.field_3688);
                arg1.method_288(var19.field_3689);
                arg1.method_288(var19.field_3690);
                arg1.method_288(var19.field_3691);
                arg1.method_286(var19.field_3694);
                arg1.method_286(var19.field_3695);
                arg1.method_288(var19.field_3696);
                arg1.method_288(var19.field_3697);
                arg1.method_295(var19.field_3698);
            }
            arg1.method_288(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.method_290(var22.field_1139);
                arg1.method_286(var22.level);
                arg1.method_286(var22.field_3702);
                arg1.method_286(var22.field_1397 === undefined ? -1 : var22.field_1397);
                arg1.method_288(var22.field_3712);
                arg1.method_288(var22.field_1496);
                arg1.method_288(var22.field_1497);
                var22.field_1125.method_764(arg1);
                arg1.method_288(var22.field_3718[0]);
                arg1.method_288(var22.field_3718[1]);
                arg1.method_288(var22.field_3718[2]);
                arg1.method_286(var22.field_2617);
                arg1.method_286(var22.field_2618);
                if (var22.field_2207) {
                    arg1.method_286(1);
                    arg1.method_290(var22.field_1495);
                    arg1.method_286(var22.field_1498);
                    arg1.method_286(var22.angle);
                    arg1.method_286(var22.field_3428 ? 1 : 0);
                } else {
                    arg1.method_286(0);
                }
                if (var22.field_3717) {
                    arg1.method_286(1);
                } else {
                    arg1.method_286(0);
                }
            }
            var14.method_764(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].method_607();
            }
            var14.method_607();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.method_288(var2);
        arg1.setPos(var24);
    }

    // 780 obf: bootstrap.bnz._vlt
    method_3369(
        arg0: {
            field_3429: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_1397: number;
            field_1495: number;
            field_3428: unknown;
            field_1498: number;
            field_2586: unknown;
            field_3433: unknown;
            field_3434: unknown;
            field_1496: unknown;
            field_1497: unknown;
            field_3444: unknown;
            field_3701: unknown[];
        }[],
        arg1: {
            method_288: (arg0: unknown) => void;
            method_286: (arg0: unknown) => void;
            method_290: (arg0: number) => void;

            // 780 obf: bootstrap._isz
            method_295: (arg0: number) => void;

            // 780 obf: bootstrap._itf
            method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        arg1.method_288(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_3720[this.method_3366(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_3429 === false && var2.hillChangeMode !== HillChange.field_1022 && var2.contourHeights !== undefined) {
                (this.method_3370 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_3370)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.method_286(var2.level);
            arg1.method_286(var2.field_1397 === undefined ? -1 : var2.field_1397);
            arg1.method_290(var2.field_1495);
            arg1.method_286(var2.field_3428 ? 1 : 0);
            arg1.method_286(var2.field_1498);
            arg1.method_286(var2.angle);
            arg1.method_286(var2.field_2586 ? 1 : 0);
            arg1.method_288(var2.field_3433);
            arg1.method_286(var2.field_3434 ? 1 : 0);
            arg1.method_288(var2.field_1496);
            arg1.method_288(var2.field_1497);
            arg1.method_286(var2.field_3444);
            if (var2.field_3701 !== undefined) {
                arg1.method_286(var2.field_3701.length);
                for (let var4 = 0; var4 < var2.field_3701.length; var4++) {
                    arg1.method_288(var2.field_3701[var4]);
                }
            } else {
                arg1.method_286(0);
            }
            var3.method_764(arg1);
            var3.method_607();
        }
    }

    // 780 obf: bootstrap.bnz._vlv
    method_3370(
        arg0: {
            // 780 obf: bootstrap._hly
            locationWidth: number;
            // 780 obf: bootstrap._hlz
            locationLength: number;
            // 780 obf: bootstrap._hlv
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 780 obf: bootstrap._vjz
            field_3685: number;
            // 780 obf: bootstrap._hma
            hillChangeMode: number;
            // 780 obf: bootstrap._hmb
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7661 = (arg0_2: number, arg1: number): number => {
            const var1 = arg0.locationWidth;
            const var2 = arg0.locationLength;
            if (arg2 === 1) {
                const var3 = arg0_2;
                arg0_2 = arg1;
                arg1 = -var3;
            } else if (arg2 === 2) {
                arg0_2 = -arg0_2;
                arg1 = -arg1;
            } else if (arg2 === 3) {
                const var4 = arg0_2;
                arg0_2 = -arg1;
                arg1 = var4;
            }

            arg0_2 += var1 / 2;
            if (arg0_2 < 0) {
                arg0_2 = 0;
            } else if (arg0_2 >= var1) {
                arg0_2 = var1 - 1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 >= var2) {
                arg1 = var2 - 1;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            const var10 =
                (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) + arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                var5;
            const var11 =
                (arg0.contourHeights.floorHeights[var6][var7 + 1] * (var5 - var8) +
                    arg0.contourHeights.floorHeights[var6 + 1][var7 + 1] * var8) /
                var5;
            return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3685;
        };

        const method_7662 = (arg0_2: number, arg1: number) => {
            if (arg0.contourHeights.ceilingHeights === undefined) {
                return undefined;
            }
            const var1 = arg0.locationWidth;
            const var2 = arg0.locationLength;
            if (arg2 === 1) {
                const var3 = arg0_2;
                arg0_2 = arg1;
                arg1 = -var3;
            } else if (arg2 === 2) {
                arg0_2 = -arg0_2;
                arg1 = -arg1;
            } else if (arg2 === 3) {
                const var4 = arg0_2;
                arg0_2 = -arg1;
                arg1 = var4;
            }

            arg0_2 += var1 / 2;
            if (arg0_2 < 0) {
                arg0_2 = 0;
            } else if (arg0_2 >= var1) {
                arg0_2 = var1 - 1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 >= var2) {
                arg1 = var2 - 1;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            const var10 =
                (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                    arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                var5;
            const var11 =
                (arg0.contourHeights.ceilingHeights[var6][var7 + 1] * (var5 - var8) +
                    arg0.contourHeights.ceilingHeights[var6 + 1][var7 + 1] * var8) /
                var5;
            return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3685;
        };
        if (arg0.hillChangeMode === HillChange.field_1025) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_1071(var3, var4, var5, var6, method_7661);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_1005(arg0.hillChangeMode, arg0.hillChangeValue, method_7661, method_7662 as (arg0: number, arg1: number) => number);
        }
    }

    // 780 obf: bootstrap.bnz.tidyup
    tidyup(): void {
        for (const var1 in this.field_3720) {
            const var2 = this.field_3720[var1];
            if (var2 !== undefined) {
                var2.method_607();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
