import type { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 831 obf: bootstrap.rt.d
const field_6303 = {};
// 831 obf: bootstrap.rt.c
const field_6304 = quat4.create();
// 831 obf: bootstrap.rt.b
const field_6305 = vec3.create();
// 831 obf: bootstrap.rt.a
const field_6306 = new Float32Array([0, 1, 0]);

// 831 obf: bootstrap.rt
export class BuildCombinedLocationWorker {
    // 831 obf: bootstrap.rt._xaa
    field_3786!: {
        field_3774: boolean;
        field_3775: unknown;
        field_2114: unknown;
        field_3543: unknown;
        field_3776: unknown[];
        level: number;
        field_3740: unknown;
        field_2160: number;
        field_2456: unknown;
        bgsound: number;
        field_3760: number;
        field_3761: number;
        field_3762: number;
        field_3763: unknown;
        field_3764: unknown;
        field_3748: unknown;
        field_3750: unknown;
        field_3751: unknown;
        field_3765: unknown;
        field_3766: unknown;
        field_3767: unknown;
        field_3768: unknown;
        field_3769: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_3770: unknown;
        field_3771: unknown;
        field_3772: unknown;
        field_3773: unknown;
    }[];
    // 831 obf: bootstrap.rt._xbm
    field_3787!: ModelRT7[];
    // 831 obf: bootstrap.rt._fwi
    field_2162: number;
    // 831 obf: bootstrap.rt.name
    name!: string;

    // 831 obf: bootstrap.rt.<init>
    constructor(arg0: Packet) {
        this.field_2162 = LODLevel.field_288;
        this.method_3380(arg0);
    }

    // 831 obf: bootstrap.rt._npo
    method_3380(arg0: Packet): void {
        this.field_2162 = arg0.g1();
        const var1 = arg0.method_226();
        this.field_3786 = new Array<{
            // 831 obf: bootstrap._xbq
            field_3774: boolean;
            // 831 obf: bootstrap._xap
            field_3775: unknown;
            // 831 obf: bootstrap._hig
            field_2114: unknown;
            // 831 obf: bootstrap._dwl
            field_3543: unknown;
            // 831 obf: bootstrap._xau
            field_3776: unknown[];
            // 831 obf: bootstrap.level
            level: number;
            // 831 obf: bootstrap._ntg
            field_3740: unknown;
            // 831 obf: bootstrap._fve
            field_2160: number;
            // 831 obf: bootstrap._hdi
            field_2456: unknown;
            // 831 obf: bootstrap._xav
            bgsound: number;
            // 831 obf: bootstrap._xam
            field_3760: number;
            // 831 obf: bootstrap._xah
            field_3761: number;
            // 831 obf: bootstrap._xao
            field_3762: number;
            // 831 obf: bootstrap._nsi
            field_3763: unknown;
            // 831 obf: bootstrap._nsj
            field_3764: unknown;
            // 831 obf: bootstrap._nsl
            field_3748: unknown;
            // 831 obf: bootstrap._nsn
            field_3750: unknown;
            // 831 obf: bootstrap._nso
            field_3751: unknown;
            // 831 obf: bootstrap._xax
            field_3765: unknown;
            // 831 obf: bootstrap._xaz
            field_3766: unknown;
            // 831 obf: bootstrap._xbb
            field_3767: unknown;
            // 831 obf: bootstrap._xbc
            field_3768: unknown;
            // 831 obf: bootstrap._xbd
            field_3769: unknown;
            // 831 obf: bootstrap._nsz
            bgsound_random: { length: number };
            // 831 obf: bootstrap._ntb
            bgsound_mindelay: unknown;
            // 831 obf: bootstrap._ntc
            bgsound_maxdelay: unknown;
            // 831 obf: bootstrap._xbg
            field_3770: unknown;
            // 831 obf: bootstrap._xbi
            field_3771: unknown;
            // 831 obf: bootstrap._xbj
            field_3772: unknown;
            // 831 obf: bootstrap._xbk
            field_3773: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_3786[var2] = {} as {
                field_3774: boolean;
                field_3775: boolean;
                field_2114: boolean;
                field_3543: boolean;
                field_3776: unknown[];
                level: number;
                field_3740: number;
                field_2160: number;
                field_2456: boolean;
                bgsound: number;
                field_3760: number;
                field_3761: number;
                field_3762: number;
                field_3763: unknown;
                field_3764: unknown;
                field_3748: unknown;
                field_3750: unknown;
                field_3751: unknown;
                field_3765: number;
                field_3766: number;
                field_3767: unknown;
                field_3768: unknown;
                field_3769: unknown;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_3770: number;
                field_3771: unknown;
                field_3772: unknown;
                field_3773: unknown;
            });
            (var3 as typeof var3 & { field_2378: number }).field_2378 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_3740 = arg0.g1();
            (var3 as typeof var3 & { field_3779: number }).field_3779 = arg0.g1();
            (var3 as typeof var3 & { field_3780: number }).field_3780 = arg0.g1();
            (var3 as typeof var3 & { field_3781: number }).field_3781 = arg0.method_227();
            var3.field_3761 = arg0.method_227();
            (var3 as typeof var3 & { field_3782: number }).field_3782 = arg0.method_227();
            (var3 as typeof var3 & { field_3783: number }).field_3783 = arg0.method_227();
            (var3 as typeof var3 & { field_2379: number }).field_2379 = arg0.method_226();
            (var3 as typeof var3 & { field_2380: number }).field_2380 = arg0.method_226();
            var3.field_3760 = arg0.g3();
            var3.field_3762 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.method_226();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.method_226();
            (var3 as typeof var3 & { field_3735: number }).field_3735 = arg0.method_226();
            (var3 as typeof var3 & { field_2381: number }).field_2381 = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_3788: boolean }).field_3788 = arg0.g1() === 1;
            var3.field_3543 = !(var3 as typeof var3 & { field_3788: unknown }).field_3788;
            var3.field_2160 = arg0.method_225();
            if (var3.field_2160 === -1) {
                (var3.field_2160 as number | undefined) = undefined;
            }
            var3.field_2456 = arg0.g1() === 1;
            var3.field_3775 = arg0.g1() === 1;
            var3.field_2114 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3544: boolean }).field_3544 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3778: boolean }).field_3778 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_3556: number }).field_3556 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.method_227();
            (var3 as typeof var3 & { field_3545: boolean }).field_3545 = arg0.g1() === 1;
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
                            arg0.method_227();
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
                        ] = arg0.method_227();
                    }
                }
            }
            (var3 as typeof var3 & { field_3546: number }).field_3546 = arg0.method_226();
            (var3 as typeof var3 & { field_3547: boolean }).field_3547 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_3776 = new Array<unknown>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_3776[var11] = arg0.method_226();
                }
            }
            var3.field_3763 = arg0.method_226();
            var3.field_3764 = arg0.method_226();
            var3.bgsound = arg0.method_226();
            var3.field_3765 = arg0.g1();
            var3.field_3748 = arg0.method_226();
            var3.field_3750 = arg0.method_226();
            var3.field_3751 = arg0.method_226();
            var3.field_3766 = arg0.g1();
            var3.field_3767 = arg0.method_226();
            var3.field_3768 = arg0.method_226();
            var3.field_3769 = arg0.method_182();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: unknown[] }).bgsound_random[var13] = arg0.method_226();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_3789: number }).field_3789 = arg0.g1();
                var3.field_3770 = arg0.g1();
                var3.field_3771 = arg0.method_226();
                var3.field_3772 = arg0.method_226();
                var3.field_3773 = arg0.method_182();
            }
        }
        const var14 = arg0.method_226();
        this.field_3787 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_3787[var16] = new ModelRT7(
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

    // 831 obf: bootstrap.rt._idi
    method_3381(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 831 obf: bootstrap.rt._idm
    method_3382(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: bootstrap.rt._pz
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 831 obf: bootstrap.rt._xbo
    method_3383(arg0: {
        // 831 obf: bootstrap._dwi
        field_2381: number;
        // 831 obf: bootstrap._fvg
        field_3544: unknown;
        // 831 obf: bootstrap._bak
        field_2378: number;
    }): number {
        return arg0.field_2381 | ((arg0.field_3544 ? 1 : 0) << 8) | (arg0.field_2378 << 9);
    }

    // 831 obf: bootstrap.rt._dsb
    method_2698(arg0: {
        // 831 obf: bootstrap._jfm
        getPos: () => unknown;

        // 831 obf: bootstrap._jfk
        setPos: (arg0: unknown) => void;

        // 831 obf: bootstrap._gjx
        method_210: (arg0: unknown) => void;

        // 831 obf: bootstrap._gjz
        method_212: (arg0: unknown) => void;

        // 831 obf: bootstrap._jfv
        method_213: (arg0: unknown) => void;

        // 831 obf: bootstrap._jge
        method_219: (arg0: unknown) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap._jgj
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        const var1 = new Array<{
            // 831 obf: bootstrap.level
            level: number;
            // 831 obf: bootstrap._ntg
            field_3740: unknown;
            // 831 obf: bootstrap._fve
            field_2160: number;
            // 831 obf: bootstrap._qhl
            primaryTextureAtlasID: number;
            // 831 obf: bootstrap._qhn
            secondaryTextureAtlasID: number;
            // 831 obf: bootstrap._jvp
            field_3737: unknown;
            // 831 obf: bootstrap._jvq
            field_3736: unknown;
            // 831 obf: bootstrap._hig
            field_2114: unknown;
            // 831 obf: bootstrap._dwl
            field_3543: unknown;
            // 831 obf: bootstrap._xau
            field_3776: unknown[];
            // 831 obf: bootstrap._bor
            faceCount: number;
            // 831 obf: bootstrap._ivn
            field_3777: {
                field_3778: unknown;
                level: number;
                field_3779: number;
                field_3780: number;
                angle: number;
                field_2381: number;
                inRemoveRoofArea: unknown;
                field_3774: boolean;
                field_3546: number;
                field_3547: unknown;
                field_3545: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_3781: number;
                field_3761: number;
                field_3782: number;
                field_3783: number;
                field_3740: unknown;
                field_2160: number;
                field_3735: unknown;
                field_2379: unknown;
                field_2380: unknown;
                locationWidth: number;
                locationLength: number;
                field_2456: unknown;
                field_2378: number;
                field_3543: unknown;
            }[];
            // 831 obf: bootstrap._jvr
            field_3746: {
                field_3747: number;
                field_3752: Float32Array;
                field_3763: unknown;
                field_3764: unknown;
                field_3748: unknown;
                field_3750: unknown;
                field_3751: unknown;
                field_3749: unknown;
                field_3753: unknown;
                field_3754: unknown;
                field_3755: unknown;
                field_3756: unknown;
            }[];
            // 831 obf: bootstrap._jvs
            field_3757: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_3752: Float32Array;
                field_3763: unknown;
                field_3764: unknown;
                field_3748: unknown;
                field_3750: unknown;
                field_3751: unknown;
                field_3749: unknown;
                field_3753: unknown;
                field_3754: unknown;
                field_3755: unknown;
                field_3756: unknown;
            }[];
            // 831 obf: bootstrap._xbt
            field_3784: number;
            // 831 obf: bootstrap._xbu
            field_3785: number;
        }>(0);
        const var2 = new Array<{
            // 831 obf: bootstrap._fvy
            field_3545: boolean;
            // 831 obf: bootstrap._hxx
            hillChangeMode: number;
            // 831 obf: bootstrap._hxq
            contourHeights: unknown;
            // 831 obf: bootstrap._dwj
            angle: number;
            // 831 obf: bootstrap.level
            level: number;
            // 831 obf: bootstrap._fve
            field_2160: number;
            // 831 obf: bootstrap._bak
            field_2378: number;
            // 831 obf: bootstrap._dwl
            field_3543: unknown;
            // 831 obf: bootstrap._dwi
            field_2381: number;
            // 831 obf: bootstrap._fvg
            field_3544: unknown;
            // 831 obf: bootstrap._ftw
            field_3546: unknown;
            // 831 obf: bootstrap._fty
            field_3547: unknown;
            // 831 obf: bootstrap._hzb
            field_2379: unknown;
            // 831 obf: bootstrap._hzc
            field_2380: unknown;
            // 831 obf: bootstrap._fup
            field_3556: unknown;
            // 831 obf: bootstrap._xau
            field_3776: unknown[];
        }>(0);
        for (let var3 = 0; var3 < this.field_3786.length; var3++) {
            const var4 = this.field_3786[var3];
            const var5 = (this.method_3383 as ((arg0: typeof var4) => number) & typeof this.method_3383)(var4);
            const var6 = this.field_3787[var5];
            if (var6 === undefined) {
                throw new Error('901 ');
            }
            const var7 = var6.method_1023()!.method_826();
            const var8 = var6.method_1023()!.method_827();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_1025();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_1432: unknown }).field_1432) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_3774 = true;
            if (var4.field_3775) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_3774 = false;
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
                if (var4.field_2114 !== var15.field_2114) {
                    continue;
                }
                if (var4.field_3543 !== var15.field_3543) {
                    continue;
                }
                if (var4.field_3776 !== undefined) {
                    const var16 = new Array<unknown>(0);
                    _xbs: for (let var17 = 0; var17 < var4.field_3776.length; var17++) {
                        if (var15.field_3776 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_3776.length; var18++) {
                                if (var15.field_3776[var18] === var4.field_3776[var17]) {
                                    continue _xbs;
                                }
                            }
                        }
                        var16.push(var4.field_3776[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_3776 !== undefined && var16.length > PointLightConstants.field_931 - var15.field_3776.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_3776 === undefined) {
                                var15.field_3776 = new Array<unknown>(1);
                                var15.field_3776[0] = var16[var19];
                            } else {
                                var15.field_3776.push(var16[var19]);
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
                (var15.field_3777.push as ((arg0: typeof var4) => number) & typeof var15.field_3777.push)(var4);
                this.method_3384(var4, var15.field_3746, var15.field_3757);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_3747: number;
                    field_3752: Float32Array;
                    field_3763: unknown;
                    field_3764: unknown;
                    field_3748: unknown;
                    field_3750: unknown;
                    field_3751: unknown;
                    field_3749: unknown;
                    field_3753: unknown;
                    field_3754: unknown;
                    field_3755: unknown;
                    field_3756: unknown;
                }>(0);
                const var21 = new Array<{
                    // 831 obf: bootstrap._nsz
                    bgsound_random: unknown;
                    // 831 obf: bootstrap._ntb
                    bgsound_mindelay: unknown;
                    // 831 obf: bootstrap._ntc
                    bgsound_maxdelay: unknown;
                    // 831 obf: bootstrap._nsg
                    field_3752: Float32Array;
                    // 831 obf: bootstrap._nsi
                    field_3763: unknown;
                    // 831 obf: bootstrap._nsj
                    field_3764: unknown;
                    // 831 obf: bootstrap._nsl
                    field_3748: unknown;
                    // 831 obf: bootstrap._nsn
                    field_3750: unknown;
                    // 831 obf: bootstrap._nso
                    field_3751: unknown;
                    // 831 obf: bootstrap._nsq
                    field_3749: unknown;
                    // 831 obf: bootstrap._nss
                    field_3753: unknown;
                    // 831 obf: bootstrap._nsu
                    field_3754: unknown;
                    // 831 obf: bootstrap._nsw
                    field_3755: unknown;
                    // 831 obf: bootstrap._nsx
                    field_3756: unknown;
                }>(0);
                this.method_3384(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_3740: var4.field_3740,
                    field_2160: var4.field_2160,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_3737: var6.method_1040(),
                    field_3736: var6.method_1039(),
                    field_2114: var4.field_2114,
                    field_3543: var4.field_3543,
                    field_3776: var4.field_3776,
                    faceCount: var9,
                    field_3777: [var4],
                    field_3746: var20,
                    field_3757: var21,
                    field_3784: var4.field_2456 ? 1 : 0,
                    field_3785: var4.field_3774 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_3385(var1, arg0);
        this.method_3386(var2, arg0);
    }

    // 831 obf: bootstrap.rt._xbv
    method_3384(
        arg0: {
            // 831 obf: bootstrap._xav
            bgsound: number;
            // 831 obf: bootstrap._xam
            field_3760: number;
            // 831 obf: bootstrap._xah
            field_3761: number;
            // 831 obf: bootstrap._xao
            field_3762: number;
            // 831 obf: bootstrap._nsi
            field_3763: unknown;
            // 831 obf: bootstrap._nsj
            field_3764: unknown;
            // 831 obf: bootstrap._nsl
            field_3748: unknown;
            // 831 obf: bootstrap._nsn
            field_3750: unknown;
            // 831 obf: bootstrap._nso
            field_3751: unknown;
            // 831 obf: bootstrap._xax
            field_3765: unknown;
            // 831 obf: bootstrap._xaz
            field_3766: unknown;
            // 831 obf: bootstrap._xbb
            field_3767: unknown;
            // 831 obf: bootstrap._xbc
            field_3768: unknown;
            // 831 obf: bootstrap._xbd
            field_3769: unknown;
            // 831 obf: bootstrap._nsz
            bgsound_random?: { length: number };
            // 831 obf: bootstrap._ntb
            bgsound_mindelay: unknown;
            // 831 obf: bootstrap._ntc
            bgsound_maxdelay: unknown;
            // 831 obf: bootstrap._xbg
            field_3770: unknown;
            // 831 obf: bootstrap._xbi
            field_3771: unknown;
            // 831 obf: bootstrap._xbj
            field_3772: unknown;
            // 831 obf: bootstrap._xbk
            field_3773: unknown;
        },
        arg1: {
            field_3747: number;
            field_3752: Float32Array;
            field_3763: unknown;
            field_3764: unknown;
            field_3748: unknown;
            field_3750: unknown;
            field_3751: unknown;
            field_3749: unknown;
            field_3753: unknown;
            field_3754: unknown;
            field_3755: unknown;
            field_3756: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_3752: Float32Array;
            field_3763: unknown;
            field_3764: unknown;
            field_3748: unknown;
            field_3750: unknown;
            field_3751: unknown;
            field_3749: unknown;
            field_3753: unknown;
            field_3754: unknown;
            field_3755: unknown;
            field_3756: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_3760;
            var1[1] = arg0.field_3761;
            var1[2] = arg0.field_3762;
            const var2 = {
                field_3747: arg0.bgsound,
                field_3752: var1,
                field_3763: arg0.field_3763,
                field_3764: arg0.field_3764,
                field_3748: arg0.field_3748,
                field_3750: arg0.field_3750,
                field_3751: arg0.field_3751,
                field_3749: arg0.field_3765,
                field_3753: arg0.field_3766,
                field_3754: arg0.field_3767,
                field_3755: arg0.field_3768,
                field_3756: arg0.field_3769
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_3760;
            var3[1] = arg0.field_3761;
            var3[2] = arg0.field_3762;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_3752: var3,
                field_3763: arg0.field_3763,
                field_3764: arg0.field_3764,
                field_3748: arg0.field_3748,
                field_3750: arg0.field_3750,
                field_3751: arg0.field_3751,
                field_3749: arg0.field_3765,
                field_3753: arg0.field_3770,
                field_3754: arg0.field_3771,
                field_3755: arg0.field_3772,
                field_3756: arg0.field_3773
            };
            arg2.push(var4);
        }
    }

    // 831 obf: bootstrap.rt._xbx
    method_3385(
        arg0: {
            field_3777: {
                field_3778: unknown;
                level: number;
                field_3779: number;
                field_3780: number;
                angle: number;
                field_2381: number;
                inRemoveRoofArea: unknown;
                field_3774: boolean;
                field_3546: number;
                field_3547: unknown;
                field_3545: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_3781: number;
                field_3761: number;
                field_3782: number;
                field_3783: number;
                field_3740: unknown;
                field_2160: number;
                field_3735: unknown;
                field_2379: unknown;
                field_2380: unknown;
                locationWidth: number;
                locationLength: number;
                field_2456: unknown;
                field_2378: number;
                field_3543: unknown;
            }[];
            field_2114: unknown;
            field_3543: unknown;
            field_3776: unknown[];
            field_3746: {
                field_3747: number;
                field_3752: Float32Array;
                field_3763: unknown;
                field_3764: unknown;
                field_3748: unknown;
                field_3750: unknown;
                field_3751: unknown;
                field_3749: unknown;
                field_3753: unknown;
                field_3754: unknown;
                field_3755: unknown;
                field_3756: unknown;
            }[];
            field_3757: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_3752: Float32Array;
                field_3763: unknown;
                field_3764: unknown;
                field_3748: unknown;
                field_3750: unknown;
                field_3751: unknown;
                field_3749: unknown;
                field_3753: unknown;
                field_3754: unknown;
                field_3755: unknown;
                field_3756: unknown;
            }[];
        }[],
        arg1: {
            // 831 obf: bootstrap._jfm
            getPos: () => unknown;

            // 831 obf: bootstrap._jfk
            setPos: (arg0: unknown) => void;

            // 831 obf: bootstrap._gjx
            method_210: (arg0: unknown) => void;

            // 831 obf: bootstrap._gjz
            method_212: (arg0: unknown) => void;

            // 831 obf: bootstrap._jfv
            method_213: (arg0: unknown) => void;

            // 831 obf: bootstrap._jge
            method_219: (arg0: unknown) => void;

            // 831 obf: bootstrap._jfw
            method_214: (arg0: number) => void;

            // 831 obf: bootstrap._jgj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos((var1 as number) + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_3777.length);
            const var6 = new Array<{
                // 831 obf: bootstrap._hdi
                field_2456: boolean;
                // 831 obf: bootstrap._bak
                field_2378: number;
                // 831 obf: bootstrap._dwi
                field_2381: number;
                // 831 obf: bootstrap._dwj
                angle: number;
                // 831 obf: bootstrap._dwl
                field_3543: unknown;
                // 831 obf: bootstrap._ntl
                field_3739: boolean;
                // 831 obf: bootstrap._nte
                field_1504: number;
                // 831 obf: bootstrap.level
                level: number;
                // 831 obf: bootstrap._ntg
                field_3740: unknown;
                // 831 obf: bootstrap._fve
                field_2160: number;
                // 831 obf: bootstrap._dwn
                field_3735: unknown;
                // 831 obf: bootstrap._hzb
                field_2379: unknown;
                // 831 obf: bootstrap._hzc
                field_2380: unknown;
                // 831 obf: bootstrap._gzk
                field_1497: {
                    method_780: (arg0: {
                        // 831 obf: bootstrap._jfm
                        getPos: () => unknown;

                        // 831 obf: bootstrap._jfk
                        setPos: (arg0: unknown) => void;

                        // 831 obf: bootstrap._gjx
                        method_210: (arg0: unknown) => void;

                        // 831 obf: bootstrap._gjz
                        method_212: (arg0: unknown) => void;

                        // 831 obf: bootstrap._jfv
                        method_213: (arg0: unknown) => void;

                        // 831 obf: bootstrap._jge
                        method_219: (arg0: unknown) => void;

                        // 831 obf: bootstrap._jfw
                        method_214: (arg0: number) => void;

                        // 831 obf: bootstrap._jgj
                        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                    }) => void;
                };
                // 831 obf: bootstrap._ntk
                field_3741: Float32Array;
                // 831 obf: bootstrap._xbz
                field_3044: number;
                // 831 obf: bootstrap._xcb
                field_3045: number;
            }>(var4.field_3777.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_3777.length; var8++) {
                const var9 = var4.field_3777[var8];
                if (var9.field_3778) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_3787[(this.method_3383 as ((arg0: typeof var9) => number) & typeof this.method_3383)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_3779 << 3) |
                    (var9.field_3780 << 9) |
                    (var9.angle << 15) |
                    (var9.field_2381 << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_3774 ? 1 : 0) << 23);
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
                    LocShape.method_1958 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_6303
                    ) => ReturnType<typeof LocShape.method_1958>) &
                        typeof LocShape.method_1958
                )(var9.field_2381, var9.angle, var9.field_3546, var9.field_3547 as boolean, field_6303);
                if ((field_6303 as typeof field_6303 & { field_2385: number }).field_2385 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.method_605(field_6306, (field_6303 as typeof field_6303 & { field_2385: number }).field_2385, field_6304),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_3545 === false && var9.hillChangeMode !== HillChange.field_880 && var9.contourHeights !== undefined) {
                    (this.method_3387 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_3387)(
                        var9,
                        var13,
                        0
                    );
                }
                field_6305[0] = var9.field_3781 + (field_6303 as typeof field_6303 & { field_2386: number }).field_2386;
                field_6305[1] = var9.field_3761 + var9.field_3782;
                field_6305[2] = var9.field_3783 + (field_6303 as typeof field_6303 & { field_2387: number }).field_2387;
                var13.translate(field_6305);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 831 obf: bootstrap._hdi
                          field_2456: boolean;
                          // 831 obf: bootstrap._bak
                          field_2378: number;
                          // 831 obf: bootstrap._dwi
                          field_2381: number;
                          // 831 obf: bootstrap._dwj
                          angle: number;
                          // 831 obf: bootstrap._dwl
                          field_3543: unknown;
                          // 831 obf: bootstrap._ntl
                          field_3739: boolean;
                          // 831 obf: bootstrap._nte
                          field_1504: number;
                          // 831 obf: bootstrap.level
                          level: number;
                          // 831 obf: bootstrap._ntg
                          field_3740: unknown;
                          // 831 obf: bootstrap._fve
                          field_2160: number;
                          // 831 obf: bootstrap._dwn
                          field_3735: unknown;
                          // 831 obf: bootstrap._hzb
                          field_2379: unknown;
                          // 831 obf: bootstrap._hzc
                          field_2380: unknown;
                          // 831 obf: bootstrap._gzk
                          field_1497: {
                              method_780: (arg0: {
                                  // 831 obf: bootstrap._jfm
                                  getPos: () => unknown;

                                  // 831 obf: bootstrap._jfk
                                  setPos: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._gjx
                                  method_210: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._gjz
                                  method_212: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._jfv
                                  method_213: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._jge
                                  method_219: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._jfw
                                  method_214: (arg0: number) => void;

                                  // 831 obf: bootstrap._jgj
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          // 831 obf: bootstrap._ntk
                          field_3741: Float32Array;
                          // 831 obf: bootstrap._xbz
                          field_3044: number;
                          // 831 obf: bootstrap._xcb
                          field_3045: number;
                      }
                    | {
                          field_1504: number;
                          level: number;
                          field_3740: unknown;
                          field_2160: number;
                          field_3735: unknown;
                          field_2379: unknown;
                          field_2380: unknown;
                          field_1497: {
                              method_780: (arg0: {
                                  // 831 obf: bootstrap._jfm
                                  getPos: () => unknown;

                                  // 831 obf: bootstrap._jfk
                                  setPos: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._gjx
                                  method_210: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._gjz
                                  method_212: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._jfv
                                  method_213: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._jge
                                  method_219: (arg0: unknown) => void;

                                  // 831 obf: bootstrap._jfw
                                  method_214: (arg0: number) => void;

                                  // 831 obf: bootstrap._jgj
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          field_3741: Float32Array<ArrayBufferLike>;
                          field_3044: number;
                          field_3045: number;
                      }) = {
                    field_1504: var12,
                    level: var9.level,
                    field_3740: var9.field_3740,
                    field_2160: var9.field_2160,
                    field_3735: var9.field_3735,
                    field_2379: var9.field_2379,
                    field_2380: var9.field_2380,
                    field_1497: (
                        var13.method_1024() as {
                            serialize: () => {
                                method_780: (arg0: {
                                    // 831 obf: bootstrap._jfm
                                    getPos: () => unknown;

                                    // 831 obf: bootstrap._jfk
                                    setPos: (arg0: unknown) => void;

                                    // 831 obf: bootstrap._gjx
                                    method_210: (arg0: unknown) => void;

                                    // 831 obf: bootstrap._gjz
                                    method_212: (arg0: unknown) => void;

                                    // 831 obf: bootstrap._jfv
                                    method_213: (arg0: unknown) => void;

                                    // 831 obf: bootstrap._jge
                                    method_219: (arg0: unknown) => void;

                                    // 831 obf: bootstrap._jfw
                                    method_214: (arg0: number) => void;

                                    // 831 obf: bootstrap._jgj
                                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_3741: (vec3.create as ((arg0: typeof field_6305) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                        field_6305
                    ),
                    field_3044: var9.locationWidth / MapConstants.field_912,
                    field_3045: var9.locationLength / MapConstants.field_912
                };
                if (var9.field_2456) {
                    var6[var8 - var7].field_2456 = true;
                    var6[var8 - var7].field_2378 = var9.field_2378;
                    var6[var8 - var7].field_2381 = var9.field_2381;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_3543 = var9.field_3543;
                }
                if (!var9.field_3774) {
                    var6[var8 - var7].field_3739 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.method_210(var14.method_1040() ? 1 : 0);
            arg1.method_210(var14.method_1039() ? 1 : 0);
            arg1.method_210(var4.field_2114 ? 1 : 0);
            arg1.method_210(var4.field_3543 ? 1 : 0);
            if (var4.field_3776 !== undefined) {
                arg1.method_212(var4.field_3776.length);
                for (let var15 = 0; var15 < var4.field_3776.length; var15++) {
                    arg1.method_212(var4.field_3776[var15]);
                }
            } else {
                arg1.method_212(0);
            }
            arg1.method_212(var4.field_3746.length);
            for (let var16 = 0; var16 < var4.field_3746.length; var16++) {
                const var17:
                    | {
                          // 831 obf: bootstrap._nse
                          field_3747: unknown;
                          // 831 obf: bootstrap._nsg
                          field_3752: unknown[];
                          // 831 obf: bootstrap._nsi
                          field_3763: unknown;
                          // 831 obf: bootstrap._nsj
                          field_3764: unknown;
                          // 831 obf: bootstrap._nsl
                          field_3748: unknown;
                          // 831 obf: bootstrap._nsn
                          field_3750: unknown;
                          // 831 obf: bootstrap._nso
                          field_3751: unknown;
                          // 831 obf: bootstrap._nsq
                          field_3749: unknown;
                          // 831 obf: bootstrap._nss
                          field_3753: unknown;
                          // 831 obf: bootstrap._nsu
                          field_3754: unknown;
                          // 831 obf: bootstrap._nsw
                          field_3755: unknown;
                          // 831 obf: bootstrap._nsx
                          field_3756: unknown;
                          // 831 obf: bootstrap._nsz
                          bgsound_random: unknown[];
                          // 831 obf: bootstrap._ntb
                          bgsound_mindelay: unknown;
                          // 831 obf: bootstrap._ntc
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_3747: number;
                          field_3752: Float32Array;
                          field_3763: unknown;
                          field_3764: unknown;
                          field_3748: unknown;
                          field_3750: unknown;
                          field_3751: unknown;
                          field_3749: unknown;
                          field_3753: unknown;
                          field_3754: unknown;
                          field_3755: unknown;
                          field_3756: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_3752: Float32Array;
                          field_3763: unknown;
                          field_3764: unknown;
                          field_3748: unknown;
                          field_3750: unknown;
                          field_3751: unknown;
                          field_3749: unknown;
                          field_3753: unknown;
                          field_3754: unknown;
                          field_3755: unknown;
                          field_3756: unknown;
                      } = var4.field_3746[var16];
                arg1.method_212(var17.field_3747);
                arg1.method_213(var17.field_3752[0]);
                arg1.method_213(var17.field_3752[1]);
                arg1.method_213(var17.field_3752[2]);
                arg1.method_212(var17.field_3763);
                arg1.method_212(var17.field_3764);
                arg1.method_212(var17.field_3748);
                arg1.method_212(var17.field_3750);
                arg1.method_212(var17.field_3751);
                arg1.method_210(var17.field_3749);
                arg1.method_210(var17.field_3753);
                arg1.method_212(var17.field_3754);
                arg1.method_212(var17.field_3755);
                arg1.method_219(var17.field_3756);
            }
            arg1.method_212(var4.field_3757.length);
            for (let var18 = 0; var18 < var4.field_3757.length; var18++) {
                const var19:
                    | {
                          // 831 obf: bootstrap._nse
                          field_3747: unknown;
                          // 831 obf: bootstrap._nsg
                          field_3752: unknown[];
                          // 831 obf: bootstrap._nsi
                          field_3763: unknown;
                          // 831 obf: bootstrap._nsj
                          field_3764: unknown;
                          // 831 obf: bootstrap._nsl
                          field_3748: unknown;
                          // 831 obf: bootstrap._nsn
                          field_3750: unknown;
                          // 831 obf: bootstrap._nso
                          field_3751: unknown;
                          // 831 obf: bootstrap._nsq
                          field_3749: unknown;
                          // 831 obf: bootstrap._nss
                          field_3753: unknown;
                          // 831 obf: bootstrap._nsu
                          field_3754: unknown;
                          // 831 obf: bootstrap._nsw
                          field_3755: unknown;
                          // 831 obf: bootstrap._nsx
                          field_3756: unknown;
                          // 831 obf: bootstrap._nsz
                          bgsound_random: unknown[];
                          // 831 obf: bootstrap._ntb
                          bgsound_mindelay: unknown;
                          // 831 obf: bootstrap._ntc
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_3747: number;
                          field_3752: Float32Array;
                          field_3763: unknown;
                          field_3764: unknown;
                          field_3748: unknown;
                          field_3750: unknown;
                          field_3751: unknown;
                          field_3749: unknown;
                          field_3753: unknown;
                          field_3754: unknown;
                          field_3755: unknown;
                          field_3756: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_3752: Float32Array;
                          field_3763: unknown;
                          field_3764: unknown;
                          field_3748: unknown;
                          field_3750: unknown;
                          field_3751: unknown;
                          field_3749: unknown;
                          field_3753: unknown;
                          field_3754: unknown;
                          field_3755: unknown;
                          field_3756: unknown;
                      } = var4.field_3757[var18];
                arg1.method_210((var19.bgsound_random as { length: unknown }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.method_212((var19.bgsound_random as unknown[])[var20]);
                }
                arg1.method_213(var19.bgsound_mindelay);
                arg1.method_213(var19.bgsound_maxdelay);
                arg1.method_213(var19.field_3752[0]);
                arg1.method_213(var19.field_3752[1]);
                arg1.method_213(var19.field_3752[2]);
                arg1.method_212(var19.field_3763);
                arg1.method_212(var19.field_3764);
                arg1.method_212(var19.field_3748);
                arg1.method_212(var19.field_3750);
                arg1.method_212(var19.field_3751);
                arg1.method_210(var19.field_3749);
                arg1.method_210(var19.field_3753);
                arg1.method_212(var19.field_3754);
                arg1.method_212(var19.field_3755);
                arg1.method_219(var19.field_3756);
            }
            arg1.method_212(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.method_214(var22.field_1504);
                arg1.method_210(var22.level);
                arg1.method_210(var22.field_3740);
                arg1.method_210(var22.field_2160 === undefined ? -1 : var22.field_2160);
                arg1.method_212(var22.field_3735);
                arg1.method_212(var22.field_2379);
                arg1.method_212(var22.field_2380);
                var22.field_1497.method_780(arg1);
                arg1.method_212(var22.field_3741[0]);
                arg1.method_212(var22.field_3741[1]);
                arg1.method_212(var22.field_3741[2]);
                arg1.method_210(var22.field_3044);
                arg1.method_210(var22.field_3045);
                if (var22.field_2456) {
                    arg1.method_210(1);
                    arg1.method_214(var22.field_2378);
                    arg1.method_210(var22.field_2381);
                    arg1.method_210(var22.angle);
                    arg1.method_210(var22.field_3543 ? 1 : 0);
                } else {
                    arg1.method_210(0);
                }
                if (var22.field_3739) {
                    arg1.method_210(1);
                } else {
                    arg1.method_210(0);
                }
            }
            var14.method_780(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].method_420();
            }
            var14.method_420();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.method_212(var2);
        arg1.setPos(var24);
    }

    // 831 obf: bootstrap.rt._xcc
    method_3386(
        arg0: {
            field_3545: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_2160: number;
            field_2378: number;
            field_3543: unknown;
            field_2381: number;
            field_3544: unknown;
            field_3546: unknown;
            field_3547: unknown;
            field_2379: unknown;
            field_2380: unknown;
            field_3556: unknown;
            field_3776: unknown[];
        }[],
        arg1: {
            method_212: (arg0: unknown) => void;
            method_210: (arg0: unknown) => void;
            method_214: (arg0: number) => void;

            // 831 obf: bootstrap._jge
            method_219: (arg0: number) => void;

            // 831 obf: bootstrap._jgj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        arg1.method_212(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_3787[this.method_3383(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_3545 === false && var2.hillChangeMode !== HillChange.field_880 && var2.contourHeights !== undefined) {
                (this.method_3387 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_3387)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.method_210(var2.level);
            arg1.method_210(var2.field_2160 === undefined ? -1 : var2.field_2160);
            arg1.method_214(var2.field_2378);
            arg1.method_210(var2.field_3543 ? 1 : 0);
            arg1.method_210(var2.field_2381);
            arg1.method_210(var2.angle);
            arg1.method_210(var2.field_3544 ? 1 : 0);
            arg1.method_212(var2.field_3546);
            arg1.method_210(var2.field_3547 ? 1 : 0);
            arg1.method_212(var2.field_2379);
            arg1.method_212(var2.field_2380);
            arg1.method_210(var2.field_3556);
            if (var2.field_3776 !== undefined) {
                arg1.method_210(var2.field_3776.length);
                for (let var4 = 0; var4 < var2.field_3776.length; var4++) {
                    arg1.method_212(var2.field_3776[var4]);
                }
            } else {
                arg1.method_210(0);
            }
            var3.method_780(arg1);
            var3.method_420();
        }
    }

    // 831 obf: bootstrap.rt._xcd
    method_3387(
        arg0: {
            // 831 obf: bootstrap._hxt
            locationWidth: number;
            // 831 obf: bootstrap._hxv
            locationLength: number;
            // 831 obf: bootstrap._hxq
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 831 obf: bootstrap._xah
            field_3761: number;
            // 831 obf: bootstrap._hxx
            hillChangeMode: number;
            // 831 obf: bootstrap._hxz
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7930 = (arg0_2: number, arg1: number) => {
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
            } else if (arg0_2 > var1) {
                arg0_2 = var1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 > var2) {
                arg1 = var2;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            if (var8 === 0 && var9 === 0) {
                return arg0.contourHeights.floorHeights[var6][var7] - arg0.field_3761;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.floorHeights[var6][var7];
                const var11 = arg0.contourHeights.floorHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3761;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_3761
                );
            } else {
                const var10 =
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                    var5;
                const var11 =
                    (arg0.contourHeights.floorHeights[var6][var7 + 1] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3761;
            }
        };

        const method_7931 = (arg0_2: number, arg1: number) => {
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
            } else if (arg0_2 > var1) {
                arg0_2 = var1;
            }

            arg1 += var2 / 2;
            if (arg1 < 0) {
                arg1 = 0;
            } else if (arg1 > var2) {
                arg1 = var2;
            }

            const var5 = 512;
            const var6 = Math.floor(arg0_2 / var5);
            const var7 = Math.floor(arg1 / var5);
            const var8 = arg0_2 & (var5 - 1);
            const var9 = arg1 & (var5 - 1);
            if (var8 === 0 && var9 === 0) {
                return arg0.contourHeights.ceilingHeights[var6][var7] - arg0.field_3761;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.ceilingHeights[var6][var7];
                const var11 = arg0.contourHeights.ceilingHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3761;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_3761
                );
            } else {
                const var10 =
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                    var5;
                const var11 =
                    (arg0.contourHeights.ceilingHeights[var6][var7 + 1] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7 + 1] * var8) /
                    var5;
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_3761;
            }
        };
        if (arg0.hillChangeMode === HillChange.field_883) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_1038(var3, var4, var5, var6, method_7930);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_859(arg0.hillChangeMode, arg0.hillChangeValue, method_7930, method_7931 as (arg0: number, arg1: number) => number);
        }
    }

    // 831 obf: bootstrap.rt.tidyup
    tidyup(): void {
        for (const var1 in this.field_3787) {
            const var2 = this.field_3787[var1];
            if (var2 !== undefined) {
                var2.method_420();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
