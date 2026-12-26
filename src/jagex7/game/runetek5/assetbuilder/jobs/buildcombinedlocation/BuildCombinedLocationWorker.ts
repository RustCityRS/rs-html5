import type { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 855 obf: bootstrap.cax.d
const field_5895 = {};
// 855 obf: bootstrap.cax.c
const field_5896 = quat4.create();
// 855 obf: bootstrap.cax.b
const field_5897 = vec3.create();
// 855 obf: bootstrap.cax.a
const field_5898 = new Float32Array([0, 1, 0]);

// 855 obf: bootstrap.cax
export class BuildCombinedLocationWorker {
    // 855 obf: bootstrap.cax._xdy
    field_2932!: {
        field_2920: boolean;
        field_2921: unknown;
        field_2766: unknown;
        field_2115: unknown;
        field_2922: unknown[];
        level: number;
        field_2893: unknown;
        field_2101: number;
        field_2278: unknown;
        bgsound: number;
        field_2915: number;
        field_2916: number;
        field_2917: number;
        field_2918: unknown;
        field_2919: unknown;
        field_2903: unknown;
        field_2905: unknown;
        field_2906: unknown;
        field_2295: unknown;
        field_2296: unknown;
        field_2297: unknown;
        field_2298: unknown;
        field_2299: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_2301: unknown;
        field_2302: unknown;
        field_2303: unknown;
        field_2304: unknown;
    }[];
    // 855 obf: bootstrap.cax._xfj
    field_2933!: ModelRT7[];
    // 855 obf: bootstrap.cax._ftp
    field_2103: number;
    // 855 obf: bootstrap.cax.name
    name!: string;

    // 855 obf: bootstrap.cax.<init>
    constructor(arg0: Packet) {
        this.field_2103 = LODLevel.field_326;
        this.method_1950(arg0);
    }

    // 855 obf: bootstrap.cax._noj
    method_1950(arg0: Packet): void {
        this.field_2103 = arg0.g1();
        const var1 = arg0.method_142();
        this.field_2932 = new Array<{
            // 855 obf: bootstrap._xfl
            field_2920: boolean;
            // 855 obf: bootstrap._xem
            field_2921: unknown;
            // 855 obf: bootstrap._hgv
            field_2766: unknown;
            // 855 obf: bootstrap._dtc
            field_2115: unknown;
            // 855 obf: bootstrap._xet
            field_2922: unknown[];
            // 855 obf: bootstrap.level
            level: number;
            // 855 obf: bootstrap._nse
            field_2893: unknown;
            // 855 obf: bootstrap._fsk
            field_2101: number;
            // 855 obf: bootstrap._hbq
            field_2278: unknown;
            // 855 obf: bootstrap._xeu
            bgsound: number;
            // 855 obf: bootstrap._xek
            field_2915: number;
            // 855 obf: bootstrap._xee
            field_2916: number;
            // 855 obf: bootstrap._xel
            field_2917: number;
            // 855 obf: bootstrap._nrg
            field_2918: unknown;
            // 855 obf: bootstrap._nri
            field_2919: unknown;
            // 855 obf: bootstrap._nrj
            field_2903: unknown;
            // 855 obf: bootstrap._nrl
            field_2905: unknown;
            // 855 obf: bootstrap._nrm
            field_2906: unknown;
            // 855 obf: bootstrap._xev
            field_2295: unknown;
            // 855 obf: bootstrap._xew
            field_2296: unknown;
            // 855 obf: bootstrap._xex
            field_2297: unknown;
            // 855 obf: bootstrap._xez
            field_2298: unknown;
            // 855 obf: bootstrap._xfa
            field_2299: unknown;
            // 855 obf: bootstrap._nrx
            bgsound_random: { length: number };
            // 855 obf: bootstrap._nrz
            bgsound_mindelay: unknown;
            // 855 obf: bootstrap._nsa
            bgsound_maxdelay: unknown;
            // 855 obf: bootstrap._xfc
            field_2301: unknown;
            // 855 obf: bootstrap._xfe
            field_2302: unknown;
            // 855 obf: bootstrap._xff
            field_2303: unknown;
            // 855 obf: bootstrap._xfh
            field_2304: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_2932[var2] = {} as {
                field_2920: boolean;
                field_2921: boolean;
                field_2766: boolean;
                field_2115: boolean;
                field_2922: unknown[];
                level: number;
                field_2893: number;
                field_2101: number;
                field_2278: boolean;
                bgsound: number;
                field_2915: number;
                field_2916: number;
                field_2917: number;
                field_2918: unknown;
                field_2919: unknown;
                field_2903: unknown;
                field_2905: unknown;
                field_2906: unknown;
                field_2295: number;
                field_2296: number;
                field_2297: unknown;
                field_2298: unknown;
                field_2299: unknown;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_2301: number;
                field_2302: unknown;
                field_2303: unknown;
                field_2304: unknown;
            });
            (var3 as typeof var3 & { field_2112: number }).field_2112 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_2893 = arg0.g1();
            (var3 as typeof var3 & { field_2925: number }).field_2925 = arg0.g1();
            (var3 as typeof var3 & { field_2926: number }).field_2926 = arg0.g1();
            (var3 as typeof var3 & { field_2927: number }).field_2927 = arg0.method_647();
            var3.field_2916 = arg0.method_647();
            (var3 as typeof var3 & { field_2928: number }).field_2928 = arg0.method_647();
            (var3 as typeof var3 & { field_2929: number }).field_2929 = arg0.method_647();
            (var3 as typeof var3 & { field_2895: number }).field_2895 = arg0.method_142();
            (var3 as typeof var3 & { field_2896: number }).field_2896 = arg0.method_142();
            var3.field_2915 = arg0.g3();
            var3.field_2917 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.method_142();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.method_142();
            (var3 as typeof var3 & { field_2888: number }).field_2888 = arg0.method_142();
            (var3 as typeof var3 & { field_2116: number }).field_2116 = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_2934: boolean }).field_2934 = arg0.g1() === 1;
            var3.field_2115 = !(var3 as typeof var3 & { field_2934: unknown }).field_2934;
            var3.field_2101 = arg0.method_145();
            if (var3.field_2101 === -1) {
                (var3.field_2101 as number | undefined) = undefined;
            }
            var3.field_2278 = arg0.g1() === 1;
            var3.field_2921 = arg0.g1() === 1;
            var3.field_2766 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2117: boolean }).field_2117 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2924: boolean }).field_2924 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2137: number }).field_2137 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.method_647();
            (var3 as typeof var3 & { field_2118: boolean }).field_2118 = arg0.g1() === 1;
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
                            arg0.method_647();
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
                        ] = arg0.method_647();
                    }
                }
            }
            (var3 as typeof var3 & { field_2123: number }).field_2123 = arg0.method_142();
            (var3 as typeof var3 & { field_2124: boolean }).field_2124 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_2922 = new Array<unknown>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_2922[var11] = arg0.method_142();
                }
            }
            var3.field_2918 = arg0.method_142();
            var3.field_2919 = arg0.method_142();
            var3.bgsound = arg0.method_142();
            var3.field_2295 = arg0.g1();
            var3.field_2903 = arg0.method_142();
            var3.field_2905 = arg0.method_142();
            var3.field_2906 = arg0.method_142();
            var3.field_2296 = arg0.g1();
            var3.field_2297 = arg0.method_142();
            var3.field_2298 = arg0.method_142();
            var3.field_2299 = arg0.method_144();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: unknown[] }).bgsound_random[var13] = arg0.method_142();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_2300: number }).field_2300 = arg0.g1();
                var3.field_2301 = arg0.g1();
                var3.field_2302 = arg0.method_142();
                var3.field_2303 = arg0.method_142();
                var3.field_2304 = arg0.method_144();
            }
        }
        const var14 = arg0.method_142();
        this.field_2933 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_2933[var16] = new ModelRT7(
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

    // 855 obf: bootstrap.cax._ibo
    method_1951(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 855 obf: bootstrap.cax._ibs
    method_1952(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: bootstrap.cax._pn
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 855 obf: bootstrap.cax._xfk
    method_2594(arg0: {
        // 855 obf: bootstrap._dta
        field_2116: number;
        // 855 obf: bootstrap._fsl
        field_2117: unknown;
        // 855 obf: bootstrap._zt
        field_2112: number;
    }): number {
        return arg0.field_2116 | ((arg0.field_2117 ? 1 : 0) << 8) | (arg0.field_2112 << 9);
    }

    // 855 obf: bootstrap.cax._dpd
    method_1954(arg0: {
        // 855 obf: bootstrap._jdf
        getPos: () => unknown;

        // 855 obf: bootstrap._jde
        setPos: (arg0: unknown) => void;

        // 855 obf: bootstrap._ghr
        method_179: (arg0: unknown) => void;

        // 855 obf: bootstrap._ghs
        method_178: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdl
        method_636: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdw
        method_641: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdn
        method_188: (arg0: number) => void;

        // 855 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        const var1 = new Array<{
            // 855 obf: bootstrap.level
            level: number;
            // 855 obf: bootstrap._nse
            field_2893: unknown;
            // 855 obf: bootstrap._fsk
            field_2101: number;
            // 855 obf: bootstrap._qji
            primaryTextureAtlasID: number;
            // 855 obf: bootstrap._qjk
            secondaryTextureAtlasID: number;
            // 855 obf: bootstrap._jtj
            field_2890: unknown;
            // 855 obf: bootstrap._jtk
            field_2889: unknown;
            // 855 obf: bootstrap._hgv
            field_2766: unknown;
            // 855 obf: bootstrap._dtc
            field_2115: unknown;
            // 855 obf: bootstrap._xet
            field_2922: unknown[];
            // 855 obf: bootstrap._bnq
            faceCount: number;
            // 855 obf: bootstrap._itl
            field_2923: {
                field_2924: unknown;
                level: number;
                field_2925: number;
                field_2926: number;
                angle: number;
                field_2116: number;
                inRemoveRoofArea: unknown;
                field_2920: boolean;
                field_2123: number;
                field_2124: unknown;
                field_2118: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_2927: number;
                field_2916: number;
                field_2928: number;
                field_2929: number;
                field_2893: unknown;
                field_2101: number;
                field_2888: unknown;
                field_2895: unknown;
                field_2896: unknown;
                locationWidth: number;
                locationLength: number;
                field_2278: unknown;
                field_2112: number;
                field_2115: unknown;
            }[];
            // 855 obf: bootstrap._jtm
            field_2901: {
                field_2902: number;
                field_2907: Float32Array;
                field_2918: unknown;
                field_2919: unknown;
                field_2903: unknown;
                field_2905: unknown;
                field_2906: unknown;
                field_2904: unknown;
                field_2908: unknown;
                field_2909: unknown;
                field_2910: unknown;
                field_2911: unknown;
            }[];
            // 855 obf: bootstrap._jto
            field_2912: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_2907: Float32Array;
                field_2918: unknown;
                field_2919: unknown;
                field_2903: unknown;
                field_2905: unknown;
                field_2906: unknown;
                field_2904: unknown;
                field_2908: unknown;
                field_2909: unknown;
                field_2910: unknown;
                field_2911: unknown;
            }[];
            // 855 obf: bootstrap._xfp
            field_2930: number;
            // 855 obf: bootstrap._xfr
            field_2931: number;
        }>(0);
        const var2 = new Array<{
            // 855 obf: bootstrap._fte
            field_2118: boolean;
            // 855 obf: bootstrap._hwn
            hillChangeMode: number;
            // 855 obf: bootstrap._hwh
            contourHeights: unknown;
            // 855 obf: bootstrap._dtb
            angle: number;
            // 855 obf: bootstrap.level
            level: number;
            // 855 obf: bootstrap._fsk
            field_2101: number;
            // 855 obf: bootstrap._zt
            field_2112: number;
            // 855 obf: bootstrap._dtc
            field_2115: unknown;
            // 855 obf: bootstrap._dta
            field_2116: number;
            // 855 obf: bootstrap._fsl
            field_2117: unknown;
            // 855 obf: bootstrap._frc
            field_2123: unknown;
            // 855 obf: bootstrap._frd
            field_2124: unknown;
            // 855 obf: bootstrap._hxo
            field_2895: unknown;
            // 855 obf: bootstrap._hxq
            field_2896: unknown;
            // 855 obf: bootstrap._fru
            field_2137: unknown;
            // 855 obf: bootstrap._xet
            field_2922: unknown[];
        }>(0);
        for (let var3 = 0; var3 < this.field_2932.length; var3++) {
            const var4 = this.field_2932[var3];
            const var5 = (this.method_2594 as ((arg0: typeof var4) => number) & typeof this.method_2594)(var4);
            const var6 = this.field_2933[var5];
            if (var6 === undefined) {
                throw new Error('1709 ');
            }
            const var7 = var6.method_975()!.method_770();
            const var8 = var6.method_975()!.method_771();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_977();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_1025: unknown }).field_1025) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_2920 = true;
            if (var4.field_2921) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_2920 = false;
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
                if (var4.field_2766 !== var15.field_2766) {
                    continue;
                }
                if (var4.field_2115 !== var15.field_2115) {
                    continue;
                }
                if (var4.field_2922 !== undefined) {
                    const var16 = new Array<unknown>(0);
                    _xfn: for (let var17 = 0; var17 < var4.field_2922.length; var17++) {
                        if (var15.field_2922 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_2922.length; var18++) {
                                if (var15.field_2922[var18] === var4.field_2922[var17]) {
                                    continue _xfn;
                                }
                            }
                        }
                        var16.push(var4.field_2922[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_2922 !== undefined && var16.length > PointLightConstants.field_658 - var15.field_2922.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_2922 === undefined) {
                                var15.field_2922 = new Array<unknown>(1);
                                var15.field_2922[0] = var16[var19];
                            } else {
                                var15.field_2922.push(var16[var19]);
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
                (var15.field_2923.push as ((arg0: typeof var4) => number) & typeof var15.field_2923.push)(var4);
                this.method_2595(var4, var15.field_2901, var15.field_2912);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_2902: number;
                    field_2907: Float32Array;
                    field_2918: unknown;
                    field_2919: unknown;
                    field_2903: unknown;
                    field_2905: unknown;
                    field_2906: unknown;
                    field_2904: unknown;
                    field_2908: unknown;
                    field_2909: unknown;
                    field_2910: unknown;
                    field_2911: unknown;
                }>(0);
                const var21 = new Array<{
                    // 855 obf: bootstrap._nrx
                    bgsound_random: unknown;
                    // 855 obf: bootstrap._nrz
                    bgsound_mindelay: unknown;
                    // 855 obf: bootstrap._nsa
                    bgsound_maxdelay: unknown;
                    // 855 obf: bootstrap._nrf
                    field_2907: Float32Array;
                    // 855 obf: bootstrap._nrg
                    field_2918: unknown;
                    // 855 obf: bootstrap._nri
                    field_2919: unknown;
                    // 855 obf: bootstrap._nrj
                    field_2903: unknown;
                    // 855 obf: bootstrap._nrl
                    field_2905: unknown;
                    // 855 obf: bootstrap._nrm
                    field_2906: unknown;
                    // 855 obf: bootstrap._nrn
                    field_2904: unknown;
                    // 855 obf: bootstrap._nrp
                    field_2908: unknown;
                    // 855 obf: bootstrap._nrr
                    field_2909: unknown;
                    // 855 obf: bootstrap._nrt
                    field_2910: unknown;
                    // 855 obf: bootstrap._nrv
                    field_2911: unknown;
                }>(0);
                this.method_2595(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_2893: var4.field_2893,
                    field_2101: var4.field_2101,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_2890: var6.method_992(),
                    field_2889: var6.method_991(),
                    field_2766: var4.field_2766,
                    field_2115: var4.field_2115,
                    field_2922: var4.field_2922,
                    faceCount: var9,
                    field_2923: [var4],
                    field_2901: var20,
                    field_2912: var21,
                    field_2930: var4.field_2278 ? 1 : 0,
                    field_2931: var4.field_2920 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_2596(var1, arg0);
        this.method_2597(var2, arg0);
    }

    // 855 obf: bootstrap.cax._xft
    method_2595(
        arg0: {
            // 855 obf: bootstrap._xeu
            bgsound: number;
            // 855 obf: bootstrap._xek
            field_2915: number;
            // 855 obf: bootstrap._xee
            field_2916: number;
            // 855 obf: bootstrap._xel
            field_2917: number;
            // 855 obf: bootstrap._nrg
            field_2918: unknown;
            // 855 obf: bootstrap._nri
            field_2919: unknown;
            // 855 obf: bootstrap._nrj
            field_2903: unknown;
            // 855 obf: bootstrap._nrl
            field_2905: unknown;
            // 855 obf: bootstrap._nrm
            field_2906: unknown;
            // 855 obf: bootstrap._xev
            field_2295: unknown;
            // 855 obf: bootstrap._xew
            field_2296: unknown;
            // 855 obf: bootstrap._xex
            field_2297: unknown;
            // 855 obf: bootstrap._xez
            field_2298: unknown;
            // 855 obf: bootstrap._xfa
            field_2299: unknown;
            // 855 obf: bootstrap._nrx
            bgsound_random?: { length: number };
            // 855 obf: bootstrap._nrz
            bgsound_mindelay: unknown;
            // 855 obf: bootstrap._nsa
            bgsound_maxdelay: unknown;
            // 855 obf: bootstrap._xfc
            field_2301: unknown;
            // 855 obf: bootstrap._xfe
            field_2302: unknown;
            // 855 obf: bootstrap._xff
            field_2303: unknown;
            // 855 obf: bootstrap._xfh
            field_2304: unknown;
        },
        arg1: {
            field_2902: number;
            field_2907: Float32Array;
            field_2918: unknown;
            field_2919: unknown;
            field_2903: unknown;
            field_2905: unknown;
            field_2906: unknown;
            field_2904: unknown;
            field_2908: unknown;
            field_2909: unknown;
            field_2910: unknown;
            field_2911: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_2907: Float32Array;
            field_2918: unknown;
            field_2919: unknown;
            field_2903: unknown;
            field_2905: unknown;
            field_2906: unknown;
            field_2904: unknown;
            field_2908: unknown;
            field_2909: unknown;
            field_2910: unknown;
            field_2911: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_2915;
            var1[1] = arg0.field_2916;
            var1[2] = arg0.field_2917;
            const var2 = {
                field_2902: arg0.bgsound,
                field_2907: var1,
                field_2918: arg0.field_2918,
                field_2919: arg0.field_2919,
                field_2903: arg0.field_2903,
                field_2905: arg0.field_2905,
                field_2906: arg0.field_2906,
                field_2904: arg0.field_2295,
                field_2908: arg0.field_2296,
                field_2909: arg0.field_2297,
                field_2910: arg0.field_2298,
                field_2911: arg0.field_2299
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_2915;
            var3[1] = arg0.field_2916;
            var3[2] = arg0.field_2917;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_2907: var3,
                field_2918: arg0.field_2918,
                field_2919: arg0.field_2919,
                field_2903: arg0.field_2903,
                field_2905: arg0.field_2905,
                field_2906: arg0.field_2906,
                field_2904: arg0.field_2295,
                field_2908: arg0.field_2301,
                field_2909: arg0.field_2302,
                field_2910: arg0.field_2303,
                field_2911: arg0.field_2304
            };
            arg2.push(var4);
        }
    }

    // 855 obf: bootstrap.cax._xfu
    method_2596(
        arg0: {
            field_2923: {
                field_2924: unknown;
                level: number;
                field_2925: number;
                field_2926: number;
                angle: number;
                field_2116: number;
                inRemoveRoofArea: unknown;
                field_2920: boolean;
                field_2123: number;
                field_2124: unknown;
                field_2118: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_2927: number;
                field_2916: number;
                field_2928: number;
                field_2929: number;
                field_2893: unknown;
                field_2101: number;
                field_2888: unknown;
                field_2895: unknown;
                field_2896: unknown;
                locationWidth: number;
                locationLength: number;
                field_2278: unknown;
                field_2112: number;
                field_2115: unknown;
            }[];
            field_2766: unknown;
            field_2115: unknown;
            field_2922: unknown[];
            field_2901: {
                field_2902: number;
                field_2907: Float32Array;
                field_2918: unknown;
                field_2919: unknown;
                field_2903: unknown;
                field_2905: unknown;
                field_2906: unknown;
                field_2904: unknown;
                field_2908: unknown;
                field_2909: unknown;
                field_2910: unknown;
                field_2911: unknown;
            }[];
            field_2912: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_2907: Float32Array;
                field_2918: unknown;
                field_2919: unknown;
                field_2903: unknown;
                field_2905: unknown;
                field_2906: unknown;
                field_2904: unknown;
                field_2908: unknown;
                field_2909: unknown;
                field_2910: unknown;
                field_2911: unknown;
            }[];
        }[],
        arg1: {
            // 855 obf: bootstrap._jdf
            getPos: () => unknown;

            // 855 obf: bootstrap._jde
            setPos: (arg0: unknown) => void;

            // 855 obf: bootstrap._ghr
            method_179: (arg0: unknown) => void;

            // 855 obf: bootstrap._ghs
            method_178: (arg0: unknown) => void;

            // 855 obf: bootstrap._jdl
            method_636: (arg0: unknown) => void;

            // 855 obf: bootstrap._jdw
            method_641: (arg0: unknown) => void;

            // 855 obf: bootstrap._jdn
            method_188: (arg0: number) => void;

            // 855 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos((var1 as number) + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_2923.length);
            const var6 = new Array<{
                // 855 obf: bootstrap._hbq
                field_2278: boolean;
                // 855 obf: bootstrap._zt
                field_2112: number;
                // 855 obf: bootstrap._dta
                field_2116: number;
                // 855 obf: bootstrap._dtb
                angle: number;
                // 855 obf: bootstrap._dtc
                field_2115: unknown;
                // 855 obf: bootstrap._nsk
                field_2892: boolean;
                // 855 obf: bootstrap._nsc
                field_1036: number;
                // 855 obf: bootstrap.level
                level: number;
                // 855 obf: bootstrap._nse
                field_2893: unknown;
                // 855 obf: bootstrap._fsk
                field_2101: number;
                // 855 obf: bootstrap._dte
                field_2888: unknown;
                // 855 obf: bootstrap._hxo
                field_2895: unknown;
                // 855 obf: bootstrap._hxq
                field_2896: unknown;
                // 855 obf: bootstrap._gxv
                field_1000: {
                    method_201: (arg0: {
                        // 855 obf: bootstrap._jdf
                        getPos: () => unknown;

                        // 855 obf: bootstrap._jde
                        setPos: (arg0: unknown) => void;

                        // 855 obf: bootstrap._ghr
                        method_179: (arg0: unknown) => void;

                        // 855 obf: bootstrap._ghs
                        method_178: (arg0: unknown) => void;

                        // 855 obf: bootstrap._jdl
                        method_636: (arg0: unknown) => void;

                        // 855 obf: bootstrap._jdw
                        method_641: (arg0: unknown) => void;

                        // 855 obf: bootstrap._jdn
                        method_188: (arg0: number) => void;

                        // 855 obf: bootstrap._jeb
                        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                    }) => void;
                };
                // 855 obf: bootstrap._nsi
                field_2894: Float32Array;
                // 855 obf: bootstrap._xfw
                field_2275: number;
                // 855 obf: bootstrap._xfy
                field_2276: number;
            }>(var4.field_2923.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_2923.length; var8++) {
                const var9 = var4.field_2923[var8];
                if (var9.field_2924) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_2933[(this.method_2594 as ((arg0: typeof var9) => number) & typeof this.method_2594)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_2925 << 3) |
                    (var9.field_2926 << 9) |
                    (var9.angle << 15) |
                    (var9.field_2116 << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_2920 ? 1 : 0) << 23);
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
                    LocShape.method_1779 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5895
                    ) => ReturnType<typeof LocShape.method_1779>) &
                        typeof LocShape.method_1779
                )(var9.field_2116, var9.angle, var9.field_2123, var9.field_2124 as boolean, field_5895);
                if ((field_5895 as typeof field_5895 & { field_2036: number }).field_2036 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.method_781(field_5898, (field_5895 as typeof field_5895 & { field_2036: number }).field_2036, field_5896),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_2118 === false && var9.hillChangeMode !== HillChange.field_843 && var9.contourHeights !== undefined) {
                    (this.method_2598 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_2598)(
                        var9,
                        var13,
                        0
                    );
                }
                field_5897[0] = var9.field_2927 + (field_5895 as typeof field_5895 & { field_2037: number }).field_2037;
                field_5897[1] = var9.field_2916 + var9.field_2928;
                field_5897[2] = var9.field_2929 + (field_5895 as typeof field_5895 & { field_2038: number }).field_2038;
                var13.translate(field_5897);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 855 obf: bootstrap._hbq
                          field_2278: boolean;
                          // 855 obf: bootstrap._zt
                          field_2112: number;
                          // 855 obf: bootstrap._dta
                          field_2116: number;
                          // 855 obf: bootstrap._dtb
                          angle: number;
                          // 855 obf: bootstrap._dtc
                          field_2115: unknown;
                          // 855 obf: bootstrap._nsk
                          field_2892: boolean;
                          // 855 obf: bootstrap._nsc
                          field_1036: number;
                          // 855 obf: bootstrap.level
                          level: number;
                          // 855 obf: bootstrap._nse
                          field_2893: unknown;
                          // 855 obf: bootstrap._fsk
                          field_2101: number;
                          // 855 obf: bootstrap._dte
                          field_2888: unknown;
                          // 855 obf: bootstrap._hxo
                          field_2895: unknown;
                          // 855 obf: bootstrap._hxq
                          field_2896: unknown;
                          // 855 obf: bootstrap._gxv
                          field_1000: {
                              method_201: (arg0: {
                                  // 855 obf: bootstrap._jdf
                                  getPos: () => unknown;

                                  // 855 obf: bootstrap._jde
                                  setPos: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._ghr
                                  method_179: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._ghs
                                  method_178: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._jdl
                                  method_636: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._jdw
                                  method_641: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._jdn
                                  method_188: (arg0: number) => void;

                                  // 855 obf: bootstrap._jeb
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          // 855 obf: bootstrap._nsi
                          field_2894: Float32Array;
                          // 855 obf: bootstrap._xfw
                          field_2275: number;
                          // 855 obf: bootstrap._xfy
                          field_2276: number;
                      }
                    | {
                          field_1036: number;
                          level: number;
                          field_2893: unknown;
                          field_2101: number;
                          field_2888: unknown;
                          field_2895: unknown;
                          field_2896: unknown;
                          field_1000: {
                              method_201: (arg0: {
                                  // 855 obf: bootstrap._jdf
                                  getPos: () => unknown;

                                  // 855 obf: bootstrap._jde
                                  setPos: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._ghr
                                  method_179: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._ghs
                                  method_178: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._jdl
                                  method_636: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._jdw
                                  method_641: (arg0: unknown) => void;

                                  // 855 obf: bootstrap._jdn
                                  method_188: (arg0: number) => void;

                                  // 855 obf: bootstrap._jeb
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          field_2894: Float32Array<ArrayBufferLike>;
                          field_2275: number;
                          field_2276: number;
                      }) = {
                    field_1036: var12,
                    level: var9.level,
                    field_2893: var9.field_2893,
                    field_2101: var9.field_2101,
                    field_2888: var9.field_2888,
                    field_2895: var9.field_2895,
                    field_2896: var9.field_2896,
                    field_1000: (
                        var13.method_976() as {
                            serialize: () => {
                                method_201: (arg0: {
                                    // 855 obf: bootstrap._jdf
                                    getPos: () => unknown;

                                    // 855 obf: bootstrap._jde
                                    setPos: (arg0: unknown) => void;

                                    // 855 obf: bootstrap._ghr
                                    method_179: (arg0: unknown) => void;

                                    // 855 obf: bootstrap._ghs
                                    method_178: (arg0: unknown) => void;

                                    // 855 obf: bootstrap._jdl
                                    method_636: (arg0: unknown) => void;

                                    // 855 obf: bootstrap._jdw
                                    method_641: (arg0: unknown) => void;

                                    // 855 obf: bootstrap._jdn
                                    method_188: (arg0: number) => void;

                                    // 855 obf: bootstrap._jeb
                                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_2894: (vec3.create as ((arg0: typeof field_5897) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                        field_5897
                    ),
                    field_2275: var9.locationWidth / MapConstants.field_1418,
                    field_2276: var9.locationLength / MapConstants.field_1418
                };
                if (var9.field_2278) {
                    var6[var8 - var7].field_2278 = true;
                    var6[var8 - var7].field_2112 = var9.field_2112;
                    var6[var8 - var7].field_2116 = var9.field_2116;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_2115 = var9.field_2115;
                }
                if (!var9.field_2920) {
                    var6[var8 - var7].field_2892 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.method_179(var14.method_992() ? 1 : 0);
            arg1.method_179(var14.method_991() ? 1 : 0);
            arg1.method_179(var4.field_2766 ? 1 : 0);
            arg1.method_179(var4.field_2115 ? 1 : 0);
            if (var4.field_2922 !== undefined) {
                arg1.method_178(var4.field_2922.length);
                for (let var15 = 0; var15 < var4.field_2922.length; var15++) {
                    arg1.method_178(var4.field_2922[var15]);
                }
            } else {
                arg1.method_178(0);
            }
            arg1.method_178(var4.field_2901.length);
            for (let var16 = 0; var16 < var4.field_2901.length; var16++) {
                const var17:
                    | {
                          // 855 obf: bootstrap._nrd
                          field_2902: unknown;
                          // 855 obf: bootstrap._nrf
                          field_2907: unknown[];
                          // 855 obf: bootstrap._nrg
                          field_2918: unknown;
                          // 855 obf: bootstrap._nri
                          field_2919: unknown;
                          // 855 obf: bootstrap._nrj
                          field_2903: unknown;
                          // 855 obf: bootstrap._nrl
                          field_2905: unknown;
                          // 855 obf: bootstrap._nrm
                          field_2906: unknown;
                          // 855 obf: bootstrap._nrn
                          field_2904: unknown;
                          // 855 obf: bootstrap._nrp
                          field_2908: unknown;
                          // 855 obf: bootstrap._nrr
                          field_2909: unknown;
                          // 855 obf: bootstrap._nrt
                          field_2910: unknown;
                          // 855 obf: bootstrap._nrv
                          field_2911: unknown;
                          // 855 obf: bootstrap._nrx
                          bgsound_random: unknown[];
                          // 855 obf: bootstrap._nrz
                          bgsound_mindelay: unknown;
                          // 855 obf: bootstrap._nsa
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_2902: number;
                          field_2907: Float32Array;
                          field_2918: unknown;
                          field_2919: unknown;
                          field_2903: unknown;
                          field_2905: unknown;
                          field_2906: unknown;
                          field_2904: unknown;
                          field_2908: unknown;
                          field_2909: unknown;
                          field_2910: unknown;
                          field_2911: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_2907: Float32Array;
                          field_2918: unknown;
                          field_2919: unknown;
                          field_2903: unknown;
                          field_2905: unknown;
                          field_2906: unknown;
                          field_2904: unknown;
                          field_2908: unknown;
                          field_2909: unknown;
                          field_2910: unknown;
                          field_2911: unknown;
                      } = var4.field_2901[var16];
                arg1.method_178(var17.field_2902);
                arg1.method_636(var17.field_2907[0]);
                arg1.method_636(var17.field_2907[1]);
                arg1.method_636(var17.field_2907[2]);
                arg1.method_178(var17.field_2918);
                arg1.method_178(var17.field_2919);
                arg1.method_178(var17.field_2903);
                arg1.method_178(var17.field_2905);
                arg1.method_178(var17.field_2906);
                arg1.method_179(var17.field_2904);
                arg1.method_179(var17.field_2908);
                arg1.method_178(var17.field_2909);
                arg1.method_178(var17.field_2910);
                arg1.method_641(var17.field_2911);
            }
            arg1.method_178(var4.field_2912.length);
            for (let var18 = 0; var18 < var4.field_2912.length; var18++) {
                const var19:
                    | {
                          // 855 obf: bootstrap._nrd
                          field_2902: unknown;
                          // 855 obf: bootstrap._nrf
                          field_2907: unknown[];
                          // 855 obf: bootstrap._nrg
                          field_2918: unknown;
                          // 855 obf: bootstrap._nri
                          field_2919: unknown;
                          // 855 obf: bootstrap._nrj
                          field_2903: unknown;
                          // 855 obf: bootstrap._nrl
                          field_2905: unknown;
                          // 855 obf: bootstrap._nrm
                          field_2906: unknown;
                          // 855 obf: bootstrap._nrn
                          field_2904: unknown;
                          // 855 obf: bootstrap._nrp
                          field_2908: unknown;
                          // 855 obf: bootstrap._nrr
                          field_2909: unknown;
                          // 855 obf: bootstrap._nrt
                          field_2910: unknown;
                          // 855 obf: bootstrap._nrv
                          field_2911: unknown;
                          // 855 obf: bootstrap._nrx
                          bgsound_random: unknown[];
                          // 855 obf: bootstrap._nrz
                          bgsound_mindelay: unknown;
                          // 855 obf: bootstrap._nsa
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_2902: number;
                          field_2907: Float32Array;
                          field_2918: unknown;
                          field_2919: unknown;
                          field_2903: unknown;
                          field_2905: unknown;
                          field_2906: unknown;
                          field_2904: unknown;
                          field_2908: unknown;
                          field_2909: unknown;
                          field_2910: unknown;
                          field_2911: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_2907: Float32Array;
                          field_2918: unknown;
                          field_2919: unknown;
                          field_2903: unknown;
                          field_2905: unknown;
                          field_2906: unknown;
                          field_2904: unknown;
                          field_2908: unknown;
                          field_2909: unknown;
                          field_2910: unknown;
                          field_2911: unknown;
                      } = var4.field_2912[var18];
                arg1.method_179((var19.bgsound_random as { length: unknown }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.method_178((var19.bgsound_random as unknown[])[var20]);
                }
                arg1.method_636(var19.bgsound_mindelay);
                arg1.method_636(var19.bgsound_maxdelay);
                arg1.method_636(var19.field_2907[0]);
                arg1.method_636(var19.field_2907[1]);
                arg1.method_636(var19.field_2907[2]);
                arg1.method_178(var19.field_2918);
                arg1.method_178(var19.field_2919);
                arg1.method_178(var19.field_2903);
                arg1.method_178(var19.field_2905);
                arg1.method_178(var19.field_2906);
                arg1.method_179(var19.field_2904);
                arg1.method_179(var19.field_2908);
                arg1.method_178(var19.field_2909);
                arg1.method_178(var19.field_2910);
                arg1.method_641(var19.field_2911);
            }
            arg1.method_178(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.method_188(var22.field_1036);
                arg1.method_179(var22.level);
                arg1.method_179(var22.field_2893);
                arg1.method_179(var22.field_2101 === undefined ? -1 : var22.field_2101);
                arg1.method_178(var22.field_2888);
                arg1.method_178(var22.field_2895);
                arg1.method_178(var22.field_2896);
                var22.field_1000.method_201(arg1);
                arg1.method_178(var22.field_2894[0]);
                arg1.method_178(var22.field_2894[1]);
                arg1.method_178(var22.field_2894[2]);
                arg1.method_179(var22.field_2275);
                arg1.method_179(var22.field_2276);
                if (var22.field_2278) {
                    arg1.method_179(1);
                    arg1.method_188(var22.field_2112);
                    arg1.method_179(var22.field_2116);
                    arg1.method_179(var22.angle);
                    arg1.method_179(var22.field_2115 ? 1 : 0);
                } else {
                    arg1.method_179(0);
                }
                if (var22.field_2892) {
                    arg1.method_179(1);
                } else {
                    arg1.method_179(0);
                }
            }
            var14.method_201(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].method_93();
            }
            var14.method_93();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.method_178(var2);
        arg1.setPos(var24);
    }

    // 855 obf: bootstrap.cax._xga
    method_2597(
        arg0: {
            field_2118: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_2101: number;
            field_2112: number;
            field_2115: unknown;
            field_2116: number;
            field_2117: unknown;
            field_2123: unknown;
            field_2124: unknown;
            field_2895: unknown;
            field_2896: unknown;
            field_2137: unknown;
            field_2922: unknown[];
        }[],
        arg1: {
            method_178: (arg0: unknown) => void;
            method_179: (arg0: unknown) => void;
            method_188: (arg0: number) => void;

            // 855 obf: bootstrap._jdw
            method_641: (arg0: number) => void;

            // 855 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        arg1.method_178(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_2933[this.method_2594(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_2118 === false && var2.hillChangeMode !== HillChange.field_843 && var2.contourHeights !== undefined) {
                (this.method_2598 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_2598)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.method_179(var2.level);
            arg1.method_179(var2.field_2101 === undefined ? -1 : var2.field_2101);
            arg1.method_188(var2.field_2112);
            arg1.method_179(var2.field_2115 ? 1 : 0);
            arg1.method_179(var2.field_2116);
            arg1.method_179(var2.angle);
            arg1.method_179(var2.field_2117 ? 1 : 0);
            arg1.method_178(var2.field_2123);
            arg1.method_179(var2.field_2124 ? 1 : 0);
            arg1.method_178(var2.field_2895);
            arg1.method_178(var2.field_2896);
            arg1.method_179(var2.field_2137);
            if (var2.field_2922 !== undefined) {
                arg1.method_179(var2.field_2922.length);
                for (let var4 = 0; var4 < var2.field_2922.length; var4++) {
                    arg1.method_178(var2.field_2922[var4]);
                }
            } else {
                arg1.method_179(0);
            }
            var3.method_201(arg1);
            var3.method_93();
        }
    }

    // 855 obf: bootstrap.cax._xgb
    method_2598(
        arg0: {
            // 855 obf: bootstrap._hwk
            locationWidth: number;
            // 855 obf: bootstrap._hwm
            locationLength: number;
            // 855 obf: bootstrap._hwh
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 855 obf: bootstrap._xee
            field_2916: number;
            // 855 obf: bootstrap._hwn
            hillChangeMode: number;
            // 855 obf: bootstrap._hwp
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7859 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.floorHeights[var6][var7] - arg0.field_2916;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.floorHeights[var6][var7];
                const var11 = arg0.contourHeights.floorHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2916;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_2916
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2916;
            }
        };

        const method_7860 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.ceilingHeights[var6][var7] - arg0.field_2916;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.ceilingHeights[var6][var7];
                const var11 = arg0.contourHeights.ceilingHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2916;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_2916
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2916;
            }
        };
        if (arg0.hillChangeMode === HillChange.field_846) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_990(var3, var4, var5, var6, method_7859);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_808(arg0.hillChangeMode, arg0.hillChangeValue, method_7859, method_7860 as (arg0: number, arg1: number) => number);
        }
    }

    // 855 obf: bootstrap.cax.tidyup
    tidyup(): void {
        for (const var1 in this.field_2933) {
            const var2 = this.field_2933[var1];
            if (var2 !== undefined) {
                var2.method_93();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
