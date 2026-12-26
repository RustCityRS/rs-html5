import type { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { quat4 } from '../../../../../glMatrix/quat4';
import { vec3 } from '../../../../../glMatrix/vec3';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { LocShape } from '../../../config/loctype/LocShape';
import { LODLevel } from '../../../lod/LODLevel';

// 822 obf: bootstrap.ov.d
const field_5501 = {};
// 822 obf: bootstrap.ov.c
const field_5502 = quat4.create();
// 822 obf: bootstrap.ov.b
const field_5503 = vec3.create();
// 822 obf: bootstrap.ov.a
const field_5504 = new Float32Array([0, 1, 0]);

// 822 obf: bootstrap.ov
export class BuildCombinedLocationWorker {
    // 822 obf: bootstrap.ov._wow
    field_2157!: {
        field_2143: boolean;
        field_2144: unknown;
        field_1087: unknown;
        field_1872: unknown;
        field_2145: unknown[];
        level: number;
        field_2105: unknown;
        field_1617: number;
        field_2106: unknown;
        bgsound: number;
        field_2129: number;
        field_2130: number;
        field_2131: number;
        field_2132: unknown;
        field_2133: unknown;
        field_2116: unknown;
        field_2118: unknown;
        field_2119: unknown;
        field_2134: unknown;
        field_2135: unknown;
        field_2136: unknown;
        field_2137: unknown;
        field_2138: unknown;
        bgsound_random: { length: number };
        bgsound_mindelay: unknown;
        bgsound_maxdelay: unknown;
        field_2139: unknown;
        field_2140: unknown;
        field_2141: unknown;
        field_2142: unknown;
    }[];
    // 822 obf: bootstrap.ov._wql
    field_2158!: ModelRT7[];
    // 822 obf: bootstrap.ov._fvl
    field_1619: number;
    // 822 obf: bootstrap.ov.name
    name!: string;

    // 822 obf: bootstrap.ov.<init>
    constructor(arg0: Packet) {
        this.field_1619 = LODLevel.field_1573;
        this.method_2064(arg0);
    }

    // 822 obf: bootstrap.ov._njk
    method_2064(arg0: Packet): void {
        this.field_1619 = arg0.g1();
        const var1 = arg0.method_116();
        this.field_2157 = new Array<{
            // 822 obf: bootstrap._wqo
            field_2143: boolean;
            // 822 obf: bootstrap._wpl
            field_2144: unknown;
            // 822 obf: bootstrap._hgd
            field_1087: unknown;
            // 822 obf: bootstrap._dwh
            field_1872: unknown;
            // 822 obf: bootstrap._wpr
            field_2145: unknown[];
            // 822 obf: bootstrap.level
            level: number;
            // 822 obf: bootstrap._nne
            field_2105: unknown;
            // 822 obf: bootstrap._fuf
            field_1617: number;
            // 822 obf: bootstrap._hbc
            field_2106: unknown;
            // 822 obf: bootstrap._wps
            bgsound: number;
            // 822 obf: bootstrap._wpi
            field_2129: number;
            // 822 obf: bootstrap._wpc
            field_2130: number;
            // 822 obf: bootstrap._wpk
            field_2131: number;
            // 822 obf: bootstrap._nmh
            field_2132: unknown;
            // 822 obf: bootstrap._nmi
            field_2133: unknown;
            // 822 obf: bootstrap._nmj
            field_2116: unknown;
            // 822 obf: bootstrap._nml
            field_2118: unknown;
            // 822 obf: bootstrap._nmn
            field_2119: unknown;
            // 822 obf: bootstrap._wpu
            field_2134: unknown;
            // 822 obf: bootstrap._wpw
            field_2135: unknown;
            // 822 obf: bootstrap._wpx
            field_2136: unknown;
            // 822 obf: bootstrap._wpy
            field_2137: unknown;
            // 822 obf: bootstrap._wqa
            field_2138: unknown;
            // 822 obf: bootstrap._nmx
            bgsound_random: { length: number };
            // 822 obf: bootstrap._nmz
            bgsound_mindelay: unknown;
            // 822 obf: bootstrap._nnb
            bgsound_maxdelay: unknown;
            // 822 obf: bootstrap._wqd
            field_2139: unknown;
            // 822 obf: bootstrap._wqf
            field_2140: unknown;
            // 822 obf: bootstrap._wqh
            field_2141: unknown;
            // 822 obf: bootstrap._wqj
            field_2142: unknown;
        }>(var1);
        for (let var2 = 0; var2 < var1; var2++) {
            const var3 = (this.field_2157[var2] = {} as {
                field_2143: boolean;
                field_2144: boolean;
                field_1087: boolean;
                field_1872: boolean;
                field_2145: unknown[];
                level: number;
                field_2105: number;
                field_1617: number;
                field_2106: boolean;
                bgsound: number;
                field_2129: number;
                field_2130: number;
                field_2131: number;
                field_2132: unknown;
                field_2133: unknown;
                field_2116: unknown;
                field_2118: unknown;
                field_2119: unknown;
                field_2134: number;
                field_2135: number;
                field_2136: unknown;
                field_2137: unknown;
                field_2138: unknown;
                bgsound_random: { length: number };
                bgsound_mindelay: number;
                bgsound_maxdelay: number;
                field_2139: number;
                field_2140: unknown;
                field_2141: unknown;
                field_2142: unknown;
            });
            (var3 as typeof var3 & { field_1857: number }).field_1857 = arg0.g4();
            var3.level = arg0.g1();
            var3.field_2105 = arg0.g1();
            (var3 as typeof var3 & { field_2148: number }).field_2148 = arg0.g1();
            (var3 as typeof var3 & { field_2149: number }).field_2149 = arg0.g1();
            (var3 as typeof var3 & { field_2150: number }).field_2150 = arg0.method_572();
            var3.field_2130 = arg0.method_572();
            (var3 as typeof var3 & { field_2151: number }).field_2151 = arg0.method_572();
            (var3 as typeof var3 & { field_2152: number }).field_2152 = arg0.method_572();
            (var3 as typeof var3 & { field_2108: number }).field_2108 = arg0.method_116();
            (var3 as typeof var3 & { field_2109: number }).field_2109 = arg0.method_116();
            var3.field_2129 = arg0.g3();
            var3.field_2131 = arg0.g3();
            (var3 as typeof var3 & { locationWidth: number }).locationWidth = arg0.method_116();
            (var3 as typeof var3 & { locationLength: number }).locationLength = arg0.method_116();
            (var3 as typeof var3 & { field_1873: number }).field_1873 = arg0.method_116();
            (var3 as typeof var3 & { field_1871: number }).field_1871 = arg0.g1();
            (var3 as typeof var3 & { angle: number }).angle = arg0.g1();
            (var3 as typeof var3 & { field_2159: boolean }).field_2159 = arg0.g1() === 1;
            var3.field_1872 = !(var3 as typeof var3 & { field_2159: unknown }).field_2159;
            var3.field_1617 = arg0.method_131();
            if (var3.field_1617 === -1) {
                (var3.field_1617 as number | undefined) = undefined;
            }
            var3.field_2106 = arg0.g1() === 1;
            var3.field_2144 = arg0.g1() === 1;
            var3.field_1087 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2049: boolean }).field_2049 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2147: boolean }).field_2147 = arg0.g1() === 1;
            (var3 as typeof var3 & { field_2064: number }).field_2064 = arg0.g1();
            (var3 as typeof var3 & { hillChangeMode: number }).hillChangeMode = arg0.g1();
            (var3 as typeof var3 & { hillChangeValue: number }).hillChangeValue = arg0.method_572();
            (var3 as typeof var3 & { field_2050: boolean }).field_2050 = arg0.g1() === 1;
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
                            arg0.method_572();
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
                        ] = arg0.method_572();
                    }
                }
            }
            (var3 as typeof var3 & { field_2054: number }).field_2054 = arg0.method_116();
            (var3 as typeof var3 & { field_2055: boolean }).field_2055 = arg0.g1() === 1;
            const var10 = arg0.g1();
            if (var10 > 0) {
                var3.field_2145 = new Array<unknown>(var10);
                for (let var11 = 0; var11 < var10; var11++) {
                    var3.field_2145[var11] = arg0.method_116();
                }
            }
            var3.field_2132 = arg0.method_116();
            var3.field_2133 = arg0.method_116();
            var3.bgsound = arg0.method_116();
            var3.field_2134 = arg0.g1();
            var3.field_2116 = arg0.method_116();
            var3.field_2118 = arg0.method_116();
            var3.field_2119 = arg0.method_116();
            var3.field_2135 = arg0.g1();
            var3.field_2136 = arg0.method_116();
            var3.field_2137 = arg0.method_116();
            var3.field_2138 = arg0.method_130();
            const var12 = arg0.g1();
            if (var12 > 0) {
                var3.bgsound_random = new Int32Array(var12);
                for (let var13 = 0; var13 < var12; var13++) {
                    (var3 as typeof var3 & { bgsound_random: unknown[] }).bgsound_random[var13] = arg0.method_116();
                }
                var3.bgsound_mindelay = arg0.g3();
                var3.bgsound_maxdelay = arg0.g3();
                (var3 as typeof var3 & { field_2160: number }).field_2160 = arg0.g1();
                var3.field_2139 = arg0.g1();
                var3.field_2140 = arg0.method_116();
                var3.field_2141 = arg0.method_116();
                var3.field_2142 = arg0.method_130();
            }
        }
        const var14 = arg0.method_116();
        this.field_2158 = new Array<ModelRT7>(var14);
        for (let var15 = 0; var15 < var14; var15++) {
            const var16 = arg0.g4();
            this.field_2158[var16] = new ModelRT7(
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

    // 822 obf: bootstrap.ov._hxw
    method_2065(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 822 obf: bootstrap.ov._hxz
    method_2066(arg0?: unknown, arg1?: unknown): void {}

    // 822 obf: bootstrap.ov._pj
    service(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 822 obf: bootstrap.ov._wqm
    method_2067(arg0: {
        // 822 obf: bootstrap._dwd
        field_1871: number;
        // 822 obf: bootstrap._fug
        field_2049: unknown;
        // 822 obf: bootstrap._zu
        field_1857: number;
    }): number {
        return arg0.field_1871 | ((arg0.field_2049 ? 1 : 0) << 8) | (arg0.field_1857 << 9);
    }

    // 822 obf: bootstrap.ov._drz
    method_2048(arg0: {
        // 822 obf: bootstrap._izp
        getPos: () => unknown;

        // 822 obf: bootstrap._izn
        setPos: (arg0: unknown) => void;

        // 822 obf: bootstrap._giw
        method_119: (arg0: unknown) => void;

        // 822 obf: bootstrap._giy
        method_118: (arg0: unknown) => void;

        // 822 obf: bootstrap._izx
        method_819: (arg0: unknown) => void;

        // 822 obf: bootstrap._jad
        method_621: (arg0: unknown) => void;

        // 822 obf: bootstrap._izy
        method_120: (arg0: number) => void;

        // 822 obf: bootstrap._jaj
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        const var1 = new Array<{
            // 822 obf: bootstrap.level
            level: number;
            // 822 obf: bootstrap._nne
            field_2105: unknown;
            // 822 obf: bootstrap._fuf
            field_1617: number;
            // 822 obf: bootstrap._pzy
            primaryTextureAtlasID: number;
            // 822 obf: bootstrap._qaa
            secondaryTextureAtlasID: number;
            // 822 obf: bootstrap._jps
            field_2102: unknown;
            // 822 obf: bootstrap._jpu
            field_2101: unknown;
            // 822 obf: bootstrap._hgd
            field_1087: unknown;
            // 822 obf: bootstrap._dwh
            field_1872: unknown;
            // 822 obf: bootstrap._wpr
            field_2145: unknown[];
            // 822 obf: bootstrap._bnq
            faceCount: number;
            // 822 obf: bootstrap._ipx
            field_2146: {
                field_2147: unknown;
                level: number;
                field_2148: number;
                field_2149: number;
                angle: number;
                field_1871: number;
                inRemoveRoofArea: unknown;
                field_2143: boolean;
                field_2054: number;
                field_2055: unknown;
                field_2050: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_2150: number;
                field_2130: number;
                field_2151: number;
                field_2152: number;
                field_2105: unknown;
                field_1617: number;
                field_1873: unknown;
                field_2108: unknown;
                field_2109: unknown;
                locationWidth: number;
                locationLength: number;
                field_2106: unknown;
                field_1857: number;
                field_1872: unknown;
            }[];
            // 822 obf: bootstrap._jpw
            field_2114: {
                field_2115: number;
                field_2120: Float32Array;
                field_2132: unknown;
                field_2133: unknown;
                field_2116: unknown;
                field_2118: unknown;
                field_2119: unknown;
                field_2117: unknown;
                field_2121: unknown;
                field_2122: unknown;
                field_2123: unknown;
                field_2124: unknown;
            }[];
            // 822 obf: bootstrap._jpy
            field_2125: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_2120: Float32Array;
                field_2132: unknown;
                field_2133: unknown;
                field_2116: unknown;
                field_2118: unknown;
                field_2119: unknown;
                field_2117: unknown;
                field_2121: unknown;
                field_2122: unknown;
                field_2123: unknown;
                field_2124: unknown;
            }[];
            // 822 obf: bootstrap._wqq
            field_2153: number;
            // 822 obf: bootstrap._wqr
            field_2154: number;
        }>(0);
        const var2 = new Array<{
            // 822 obf: bootstrap._fva
            field_2050: boolean;
            // 822 obf: bootstrap._hrx
            hillChangeMode: number;
            // 822 obf: bootstrap._hrp
            contourHeights: unknown;
            // 822 obf: bootstrap._dwf
            angle: number;
            // 822 obf: bootstrap.level
            level: number;
            // 822 obf: bootstrap._fuf
            field_1617: number;
            // 822 obf: bootstrap._zu
            field_1857: number;
            // 822 obf: bootstrap._dwh
            field_1872: unknown;
            // 822 obf: bootstrap._dwd
            field_1871: number;
            // 822 obf: bootstrap._fug
            field_2049: unknown;
            // 822 obf: bootstrap._ftf
            field_2054: unknown;
            // 822 obf: bootstrap._ftg
            field_2055: unknown;
            // 822 obf: bootstrap._htg
            field_2108: unknown;
            // 822 obf: bootstrap._hti
            field_2109: unknown;
            // 822 obf: bootstrap._fts
            field_2064: unknown;
            // 822 obf: bootstrap._wpr
            field_2145: unknown[];
        }>(0);
        for (let var3 = 0; var3 < this.field_2157.length; var3++) {
            const var4 = this.field_2157[var3];
            const var5 = (this.method_2067 as ((arg0: typeof var4) => number) & typeof this.method_2067)(var4);
            const var6 = this.field_2158[var5];
            if (var6 === undefined) {
                throw new Error('1638 ');
            }
            const var7 = var6.method_938()!.method_573();
            const var8 = var6.method_938()!.method_574();
            let var9 = 0;
            let var10 = false;
            const var11 = var6.method_940();
            for (let var12 = 0; var12 < var11!.length; var12++) {
                if ((var11![var12] as NonNullable<typeof var11>[number] & { field_818: unknown }).field_818) {
                    var10 = true;
                }
                var9 += var11![var12].faceCount;
            }
            var4.field_2143 = true;
            if (var4.field_2144) {
                (var2.push as ((arg0: typeof var4) => number) & typeof var2.push)(var4);
                var4.field_2143 = false;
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
                if (var4.field_1087 !== var15.field_1087) {
                    continue;
                }
                if (var4.field_1872 !== var15.field_1872) {
                    continue;
                }
                if (var4.field_2145 !== undefined) {
                    const var16 = new Array<unknown>(0);
                    _wqp: for (let var17 = 0; var17 < var4.field_2145.length; var17++) {
                        if (var15.field_2145 !== undefined) {
                            for (let var18 = 0; var18 < var15.field_2145.length; var18++) {
                                if (var15.field_2145[var18] === var4.field_2145[var17]) {
                                    continue _wqp;
                                }
                            }
                        }
                        var16.push(var4.field_2145[var17]);
                    }
                    if (var16.length > 0) {
                        if (var15.field_2145 !== undefined && var16.length > PointLightConstants.field_403 - var15.field_2145.length) {
                            continue;
                        }
                        for (let var19 = 0; var19 < var16.length; var19++) {
                            if (var15.field_2145 === undefined) {
                                var15.field_2145 = new Array<unknown>(1);
                                var15.field_2145[0] = var16[var19];
                            } else {
                                var15.field_2145.push(var16[var19]);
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
                (var15.field_2146.push as ((arg0: typeof var4) => number) & typeof var15.field_2146.push)(var4);
                this.method_2068(var4, var15.field_2114, var15.field_2125);
                var13 = true;
                break;
            }
            if (!var13) {
                const var20 = new Array<{
                    field_2115: number;
                    field_2120: Float32Array;
                    field_2132: unknown;
                    field_2133: unknown;
                    field_2116: unknown;
                    field_2118: unknown;
                    field_2119: unknown;
                    field_2117: unknown;
                    field_2121: unknown;
                    field_2122: unknown;
                    field_2123: unknown;
                    field_2124: unknown;
                }>(0);
                const var21 = new Array<{
                    // 822 obf: bootstrap._nmx
                    bgsound_random: unknown;
                    // 822 obf: bootstrap._nmz
                    bgsound_mindelay: unknown;
                    // 822 obf: bootstrap._nnb
                    bgsound_maxdelay: unknown;
                    // 822 obf: bootstrap._nmg
                    field_2120: Float32Array;
                    // 822 obf: bootstrap._nmh
                    field_2132: unknown;
                    // 822 obf: bootstrap._nmi
                    field_2133: unknown;
                    // 822 obf: bootstrap._nmj
                    field_2116: unknown;
                    // 822 obf: bootstrap._nml
                    field_2118: unknown;
                    // 822 obf: bootstrap._nmn
                    field_2119: unknown;
                    // 822 obf: bootstrap._nmp
                    field_2117: unknown;
                    // 822 obf: bootstrap._nmq
                    field_2121: unknown;
                    // 822 obf: bootstrap._nms
                    field_2122: unknown;
                    // 822 obf: bootstrap._nmu
                    field_2123: unknown;
                    // 822 obf: bootstrap._nmw
                    field_2124: unknown;
                }>(0);
                this.method_2068(var4, var20, var21);
                const var22 = {
                    level: var4.level,
                    field_2105: var4.field_2105,
                    field_1617: var4.field_1617,
                    primaryTextureAtlasID: var7,
                    secondaryTextureAtlasID: var8,
                    field_2102: var6.method_955(),
                    field_2101: var6.method_954(),
                    field_1087: var4.field_1087,
                    field_1872: var4.field_1872,
                    field_2145: var4.field_2145,
                    faceCount: var9,
                    field_2146: [var4],
                    field_2114: var20,
                    field_2125: var21,
                    field_2153: var4.field_2106 ? 1 : 0,
                    field_2154: var4.field_2143 ? 0 : 1
                };
                (var1.push as ((arg0: typeof var22) => number) & typeof var1.push)(var22);
            }
        }
        this.method_2069(var1, arg0);
        this.method_2070(var2, arg0);
    }

    // 822 obf: bootstrap.ov._wqs
    method_2068(
        arg0: {
            // 822 obf: bootstrap._wps
            bgsound: number;
            // 822 obf: bootstrap._wpi
            field_2129: number;
            // 822 obf: bootstrap._wpc
            field_2130: number;
            // 822 obf: bootstrap._wpk
            field_2131: number;
            // 822 obf: bootstrap._nmh
            field_2132: unknown;
            // 822 obf: bootstrap._nmi
            field_2133: unknown;
            // 822 obf: bootstrap._nmj
            field_2116: unknown;
            // 822 obf: bootstrap._nml
            field_2118: unknown;
            // 822 obf: bootstrap._nmn
            field_2119: unknown;
            // 822 obf: bootstrap._wpu
            field_2134: unknown;
            // 822 obf: bootstrap._wpw
            field_2135: unknown;
            // 822 obf: bootstrap._wpx
            field_2136: unknown;
            // 822 obf: bootstrap._wpy
            field_2137: unknown;
            // 822 obf: bootstrap._wqa
            field_2138: unknown;
            // 822 obf: bootstrap._nmx
            bgsound_random?: { length: number };
            // 822 obf: bootstrap._nmz
            bgsound_mindelay: unknown;
            // 822 obf: bootstrap._nnb
            bgsound_maxdelay: unknown;
            // 822 obf: bootstrap._wqd
            field_2139: unknown;
            // 822 obf: bootstrap._wqf
            field_2140: unknown;
            // 822 obf: bootstrap._wqh
            field_2141: unknown;
            // 822 obf: bootstrap._wqj
            field_2142: unknown;
        },
        arg1: {
            field_2115: number;
            field_2120: Float32Array;
            field_2132: unknown;
            field_2133: unknown;
            field_2116: unknown;
            field_2118: unknown;
            field_2119: unknown;
            field_2117: unknown;
            field_2121: unknown;
            field_2122: unknown;
            field_2123: unknown;
            field_2124: unknown;
        }[],
        arg2: {
            bgsound_random: unknown;
            bgsound_mindelay: unknown;
            bgsound_maxdelay: unknown;
            field_2120: Float32Array;
            field_2132: unknown;
            field_2133: unknown;
            field_2116: unknown;
            field_2118: unknown;
            field_2119: unknown;
            field_2117: unknown;
            field_2121: unknown;
            field_2122: unknown;
            field_2123: unknown;
            field_2124: unknown;
        }[]
    ): void {
        if (arg0.bgsound >= 0) {
            const var1: Float32Array = vec3.create();
            var1[0] = arg0.field_2129;
            var1[1] = arg0.field_2130;
            var1[2] = arg0.field_2131;
            const var2 = {
                field_2115: arg0.bgsound,
                field_2120: var1,
                field_2132: arg0.field_2132,
                field_2133: arg0.field_2133,
                field_2116: arg0.field_2116,
                field_2118: arg0.field_2118,
                field_2119: arg0.field_2119,
                field_2117: arg0.field_2134,
                field_2121: arg0.field_2135,
                field_2122: arg0.field_2136,
                field_2123: arg0.field_2137,
                field_2124: arg0.field_2138
            };
            arg1.push(var2);
        }
        if (arg0.bgsound_random !== undefined && arg0.bgsound_random.length > 0) {
            const var3: Float32Array = vec3.create();
            var3[0] = arg0.field_2129;
            var3[1] = arg0.field_2130;
            var3[2] = arg0.field_2131;
            const var4 = {
                bgsound_random: arg0.bgsound_random,
                bgsound_mindelay: arg0.bgsound_mindelay,
                bgsound_maxdelay: arg0.bgsound_maxdelay,
                field_2120: var3,
                field_2132: arg0.field_2132,
                field_2133: arg0.field_2133,
                field_2116: arg0.field_2116,
                field_2118: arg0.field_2118,
                field_2119: arg0.field_2119,
                field_2117: arg0.field_2134,
                field_2121: arg0.field_2139,
                field_2122: arg0.field_2140,
                field_2123: arg0.field_2141,
                field_2124: arg0.field_2142
            };
            arg2.push(var4);
        }
    }

    // 822 obf: bootstrap.ov._wqt
    method_2069(
        arg0: {
            field_2146: {
                field_2147: unknown;
                level: number;
                field_2148: number;
                field_2149: number;
                angle: number;
                field_1871: number;
                inRemoveRoofArea: unknown;
                field_2143: boolean;
                field_2054: number;
                field_2055: unknown;
                field_2050: boolean;
                hillChangeMode: number;
                contourHeights: unknown;
                field_2150: number;
                field_2130: number;
                field_2151: number;
                field_2152: number;
                field_2105: unknown;
                field_1617: number;
                field_1873: unknown;
                field_2108: unknown;
                field_2109: unknown;
                locationWidth: number;
                locationLength: number;
                field_2106: unknown;
                field_1857: number;
                field_1872: unknown;
            }[];
            field_1087: unknown;
            field_1872: unknown;
            field_2145: unknown[];
            field_2114: {
                field_2115: number;
                field_2120: Float32Array;
                field_2132: unknown;
                field_2133: unknown;
                field_2116: unknown;
                field_2118: unknown;
                field_2119: unknown;
                field_2117: unknown;
                field_2121: unknown;
                field_2122: unknown;
                field_2123: unknown;
                field_2124: unknown;
            }[];
            field_2125: {
                bgsound_random: unknown;
                bgsound_mindelay: unknown;
                bgsound_maxdelay: unknown;
                field_2120: Float32Array;
                field_2132: unknown;
                field_2133: unknown;
                field_2116: unknown;
                field_2118: unknown;
                field_2119: unknown;
                field_2117: unknown;
                field_2121: unknown;
                field_2122: unknown;
                field_2123: unknown;
                field_2124: unknown;
            }[];
        }[],
        arg1: {
            // 822 obf: bootstrap._izp
            getPos: () => unknown;

            // 822 obf: bootstrap._izn
            setPos: (arg0: unknown) => void;

            // 822 obf: bootstrap._giw
            method_119: (arg0: unknown) => void;

            // 822 obf: bootstrap._giy
            method_118: (arg0: unknown) => void;

            // 822 obf: bootstrap._izx
            method_819: (arg0: unknown) => void;

            // 822 obf: bootstrap._jad
            method_621: (arg0: unknown) => void;

            // 822 obf: bootstrap._izy
            method_120: (arg0: number) => void;

            // 822 obf: bootstrap._jaj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        const var1 = arg1.getPos();
        arg1.setPos((var1 as number) + 2);
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            const var5 = new Array<ModelRT7>(var4.field_2146.length);
            const var6 = new Array<{
                // 822 obf: bootstrap._hbc
                field_2106: boolean;
                // 822 obf: bootstrap._zu
                field_1857: number;
                // 822 obf: bootstrap._dwd
                field_1871: number;
                // 822 obf: bootstrap._dwf
                angle: number;
                // 822 obf: bootstrap._dwh
                field_1872: unknown;
                // 822 obf: bootstrap._nni
                field_2104: boolean;
                // 822 obf: bootstrap._nnd
                field_988: number;
                // 822 obf: bootstrap.level
                level: number;
                // 822 obf: bootstrap._nne
                field_2105: unknown;
                // 822 obf: bootstrap._fuf
                field_1617: number;
                // 822 obf: bootstrap._dwj
                field_1873: unknown;
                // 822 obf: bootstrap._htg
                field_2108: unknown;
                // 822 obf: bootstrap._hti
                field_2109: unknown;
                // 822 obf: bootstrap._gxl
                field_709: {
                    method_117: (arg0: {
                        // 822 obf: bootstrap._izp
                        getPos: () => unknown;

                        // 822 obf: bootstrap._izn
                        setPos: (arg0: unknown) => void;

                        // 822 obf: bootstrap._giw
                        method_119: (arg0: unknown) => void;

                        // 822 obf: bootstrap._giy
                        method_118: (arg0: unknown) => void;

                        // 822 obf: bootstrap._izx
                        method_819: (arg0: unknown) => void;

                        // 822 obf: bootstrap._jad
                        method_621: (arg0: unknown) => void;

                        // 822 obf: bootstrap._izy
                        method_120: (arg0: number) => void;

                        // 822 obf: bootstrap._jaj
                        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                    }) => void;
                };
                // 822 obf: bootstrap._nnh
                field_2107: Float32Array;
                // 822 obf: bootstrap._wqv
                field_2155: number;
                // 822 obf: bootstrap._wqw
                field_2156: number;
            }>(var4.field_2146.length);
            let var7 = 0;
            for (let var8 = 0; var8 < var4.field_2146.length; var8++) {
                const var9 = var4.field_2146[var8];
                if (var9.field_2147) {
                    var5.length--;
                    var6.length--;
                    var7++;
                    continue;
                }
                const var10 = this.field_2158[(this.method_2067 as ((arg0: typeof var9) => number) & typeof this.method_2067)(var9)];
                const var11 = var9.level + 1;
                const var12 =
                    var11 |
                    (var9.field_2148 << 3) |
                    (var9.field_2149 << 9) |
                    (var9.angle << 15) |
                    (var9.field_1871 << 17) |
                    ((var9.inRemoveRoofArea ? 1 : 0) << 22) |
                    ((var9.field_2143 ? 1 : 0) << 23);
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
                    LocShape.method_1976 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5501
                    ) => ReturnType<typeof LocShape.method_1976>) &
                        typeof LocShape.method_1976
                )(var9.field_1871, var9.angle, var9.field_2054, var9.field_2055 as boolean, field_5501);
                if ((field_5501 as typeof field_5501 & { field_1875: number }).field_1875 !== (var9.angle * Math.PI) / 2) {
                    var13.rotate(
                        quat4.method_546(field_5504, (field_5501 as typeof field_5501 & { field_1875: number }).field_1875, field_5502),
                        true
                    );
                } else if (var9.angle !== 0) {
                    var13.zoneAngle(var9.angle, true);
                }

                if (var9.field_2050 === false && var9.hillChangeMode !== HillChange.field_828 && var9.contourHeights !== undefined) {
                    (this.method_2071 as ((arg0: typeof var9, arg1: typeof var13, arg2: number) => void) & typeof this.method_2071)(
                        var9,
                        var13,
                        0
                    );
                }
                field_5503[0] = var9.field_2150 + (field_5501 as typeof field_5501 & { field_1876: number }).field_1876;
                field_5503[1] = var9.field_2130 + var9.field_2151;
                field_5503[2] = var9.field_2152 + (field_5501 as typeof field_5501 & { field_1877: number }).field_1877;
                var13.translate(field_5503);
                var5[var8 - var7] = var13;
                (var6[var8 - var7] as
                    | {
                          // 822 obf: bootstrap._hbc
                          field_2106: boolean;
                          // 822 obf: bootstrap._zu
                          field_1857: number;
                          // 822 obf: bootstrap._dwd
                          field_1871: number;
                          // 822 obf: bootstrap._dwf
                          angle: number;
                          // 822 obf: bootstrap._dwh
                          field_1872: unknown;
                          // 822 obf: bootstrap._nni
                          field_2104: boolean;
                          // 822 obf: bootstrap._nnd
                          field_988: number;
                          // 822 obf: bootstrap.level
                          level: number;
                          // 822 obf: bootstrap._nne
                          field_2105: unknown;
                          // 822 obf: bootstrap._fuf
                          field_1617: number;
                          // 822 obf: bootstrap._dwj
                          field_1873: unknown;
                          // 822 obf: bootstrap._htg
                          field_2108: unknown;
                          // 822 obf: bootstrap._hti
                          field_2109: unknown;
                          // 822 obf: bootstrap._gxl
                          field_709: {
                              method_117: (arg0: {
                                  // 822 obf: bootstrap._izp
                                  getPos: () => unknown;

                                  // 822 obf: bootstrap._izn
                                  setPos: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._giw
                                  method_119: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._giy
                                  method_118: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._izx
                                  method_819: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._jad
                                  method_621: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._izy
                                  method_120: (arg0: number) => void;

                                  // 822 obf: bootstrap._jaj
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          // 822 obf: bootstrap._nnh
                          field_2107: Float32Array;
                          // 822 obf: bootstrap._wqv
                          field_2155: number;
                          // 822 obf: bootstrap._wqw
                          field_2156: number;
                      }
                    | {
                          field_988: number;
                          level: number;
                          field_2105: unknown;
                          field_1617: number;
                          field_1873: unknown;
                          field_2108: unknown;
                          field_2109: unknown;
                          field_709: {
                              method_117: (arg0: {
                                  // 822 obf: bootstrap._izp
                                  getPos: () => unknown;

                                  // 822 obf: bootstrap._izn
                                  setPos: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._giw
                                  method_119: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._giy
                                  method_118: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._izx
                                  method_819: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._jad
                                  method_621: (arg0: unknown) => void;

                                  // 822 obf: bootstrap._izy
                                  method_120: (arg0: number) => void;

                                  // 822 obf: bootstrap._jaj
                                  pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                              }) => void;
                          };
                          field_2107: Float32Array<ArrayBufferLike>;
                          field_2155: number;
                          field_2156: number;
                      }) = {
                    field_988: var12,
                    level: var9.level,
                    field_2105: var9.field_2105,
                    field_1617: var9.field_1617,
                    field_1873: var9.field_1873,
                    field_2108: var9.field_2108,
                    field_2109: var9.field_2109,
                    field_709: (
                        var13.method_939() as {
                            serialize: () => {
                                method_117: (arg0: {
                                    // 822 obf: bootstrap._izp
                                    getPos: () => unknown;

                                    // 822 obf: bootstrap._izn
                                    setPos: (arg0: unknown) => void;

                                    // 822 obf: bootstrap._giw
                                    method_119: (arg0: unknown) => void;

                                    // 822 obf: bootstrap._giy
                                    method_118: (arg0: unknown) => void;

                                    // 822 obf: bootstrap._izx
                                    method_819: (arg0: unknown) => void;

                                    // 822 obf: bootstrap._jad
                                    method_621: (arg0: unknown) => void;

                                    // 822 obf: bootstrap._izy
                                    method_120: (arg0: number) => void;

                                    // 822 obf: bootstrap._jaj
                                    pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
                                }) => void;
                            };
                        }
                    ).serialize(),
                    field_2107: (vec3.create as ((arg0: typeof field_5503) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                        field_5503
                    ),
                    field_2155: var9.locationWidth / MapConstants.field_1133,
                    field_2156: var9.locationLength / MapConstants.field_1133
                };
                if (var9.field_2106) {
                    var6[var8 - var7].field_2106 = true;
                    var6[var8 - var7].field_1857 = var9.field_1857;
                    var6[var8 - var7].field_1871 = var9.field_1871;
                    var6[var8 - var7].angle = var9.angle;
                    var6[var8 - var7].field_1872 = var9.field_1872;
                }
                if (!var9.field_2143) {
                    var6[var8 - var7].field_2104 = true;
                }
            }
            if (var5.length === 0) {
                continue;
            }
            const var14 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, var5);
            arg1.method_119(var14.method_955() ? 1 : 0);
            arg1.method_119(var14.method_954() ? 1 : 0);
            arg1.method_119(var4.field_1087 ? 1 : 0);
            arg1.method_119(var4.field_1872 ? 1 : 0);
            if (var4.field_2145 !== undefined) {
                arg1.method_118(var4.field_2145.length);
                for (let var15 = 0; var15 < var4.field_2145.length; var15++) {
                    arg1.method_118(var4.field_2145[var15]);
                }
            } else {
                arg1.method_118(0);
            }
            arg1.method_118(var4.field_2114.length);
            for (let var16 = 0; var16 < var4.field_2114.length; var16++) {
                const var17:
                    | {
                          // 822 obf: bootstrap._nme
                          field_2115: unknown;
                          // 822 obf: bootstrap._nmg
                          field_2120: unknown[];
                          // 822 obf: bootstrap._nmh
                          field_2132: unknown;
                          // 822 obf: bootstrap._nmi
                          field_2133: unknown;
                          // 822 obf: bootstrap._nmj
                          field_2116: unknown;
                          // 822 obf: bootstrap._nml
                          field_2118: unknown;
                          // 822 obf: bootstrap._nmn
                          field_2119: unknown;
                          // 822 obf: bootstrap._nmp
                          field_2117: unknown;
                          // 822 obf: bootstrap._nmq
                          field_2121: unknown;
                          // 822 obf: bootstrap._nms
                          field_2122: unknown;
                          // 822 obf: bootstrap._nmu
                          field_2123: unknown;
                          // 822 obf: bootstrap._nmw
                          field_2124: unknown;
                          // 822 obf: bootstrap._nmx
                          bgsound_random: unknown[];
                          // 822 obf: bootstrap._nmz
                          bgsound_mindelay: unknown;
                          // 822 obf: bootstrap._nnb
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_2115: number;
                          field_2120: Float32Array;
                          field_2132: unknown;
                          field_2133: unknown;
                          field_2116: unknown;
                          field_2118: unknown;
                          field_2119: unknown;
                          field_2117: unknown;
                          field_2121: unknown;
                          field_2122: unknown;
                          field_2123: unknown;
                          field_2124: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_2120: Float32Array;
                          field_2132: unknown;
                          field_2133: unknown;
                          field_2116: unknown;
                          field_2118: unknown;
                          field_2119: unknown;
                          field_2117: unknown;
                          field_2121: unknown;
                          field_2122: unknown;
                          field_2123: unknown;
                          field_2124: unknown;
                      } = var4.field_2114[var16];
                arg1.method_118(var17.field_2115);
                arg1.method_819(var17.field_2120[0]);
                arg1.method_819(var17.field_2120[1]);
                arg1.method_819(var17.field_2120[2]);
                arg1.method_118(var17.field_2132);
                arg1.method_118(var17.field_2133);
                arg1.method_118(var17.field_2116);
                arg1.method_118(var17.field_2118);
                arg1.method_118(var17.field_2119);
                arg1.method_119(var17.field_2117);
                arg1.method_119(var17.field_2121);
                arg1.method_118(var17.field_2122);
                arg1.method_118(var17.field_2123);
                arg1.method_621(var17.field_2124);
            }
            arg1.method_118(var4.field_2125.length);
            for (let var18 = 0; var18 < var4.field_2125.length; var18++) {
                const var19:
                    | {
                          // 822 obf: bootstrap._nme
                          field_2115: unknown;
                          // 822 obf: bootstrap._nmg
                          field_2120: unknown[];
                          // 822 obf: bootstrap._nmh
                          field_2132: unknown;
                          // 822 obf: bootstrap._nmi
                          field_2133: unknown;
                          // 822 obf: bootstrap._nmj
                          field_2116: unknown;
                          // 822 obf: bootstrap._nml
                          field_2118: unknown;
                          // 822 obf: bootstrap._nmn
                          field_2119: unknown;
                          // 822 obf: bootstrap._nmp
                          field_2117: unknown;
                          // 822 obf: bootstrap._nmq
                          field_2121: unknown;
                          // 822 obf: bootstrap._nms
                          field_2122: unknown;
                          // 822 obf: bootstrap._nmu
                          field_2123: unknown;
                          // 822 obf: bootstrap._nmw
                          field_2124: unknown;
                          // 822 obf: bootstrap._nmx
                          bgsound_random: unknown[];
                          // 822 obf: bootstrap._nmz
                          bgsound_mindelay: unknown;
                          // 822 obf: bootstrap._nnb
                          bgsound_maxdelay: unknown;
                      }
                    | {
                          field_2115: number;
                          field_2120: Float32Array;
                          field_2132: unknown;
                          field_2133: unknown;
                          field_2116: unknown;
                          field_2118: unknown;
                          field_2119: unknown;
                          field_2117: unknown;
                          field_2121: unknown;
                          field_2122: unknown;
                          field_2123: unknown;
                          field_2124: unknown;
                      }
                    | {
                          bgsound_random: unknown;
                          bgsound_mindelay: unknown;
                          bgsound_maxdelay: unknown;
                          field_2120: Float32Array;
                          field_2132: unknown;
                          field_2133: unknown;
                          field_2116: unknown;
                          field_2118: unknown;
                          field_2119: unknown;
                          field_2117: unknown;
                          field_2121: unknown;
                          field_2122: unknown;
                          field_2123: unknown;
                          field_2124: unknown;
                      } = var4.field_2125[var18];
                arg1.method_119((var19.bgsound_random as { length: unknown }).length);
                for (let var20 = 0; var20 < (var19.bgsound_random as { length: number }).length; var20++) {
                    arg1.method_118((var19.bgsound_random as unknown[])[var20]);
                }
                arg1.method_819(var19.bgsound_mindelay);
                arg1.method_819(var19.bgsound_maxdelay);
                arg1.method_819(var19.field_2120[0]);
                arg1.method_819(var19.field_2120[1]);
                arg1.method_819(var19.field_2120[2]);
                arg1.method_118(var19.field_2132);
                arg1.method_118(var19.field_2133);
                arg1.method_118(var19.field_2116);
                arg1.method_118(var19.field_2118);
                arg1.method_118(var19.field_2119);
                arg1.method_119(var19.field_2117);
                arg1.method_119(var19.field_2121);
                arg1.method_118(var19.field_2122);
                arg1.method_118(var19.field_2123);
                arg1.method_621(var19.field_2124);
            }
            arg1.method_118(var6.length);
            for (let var21 = 0; var21 < var6.length; var21++) {
                const var22 = var6[var21];
                arg1.method_120(var22.field_988);
                arg1.method_119(var22.level);
                arg1.method_119(var22.field_2105);
                arg1.method_119(var22.field_1617 === undefined ? -1 : var22.field_1617);
                arg1.method_118(var22.field_1873);
                arg1.method_118(var22.field_2108);
                arg1.method_118(var22.field_2109);
                var22.field_709.method_117(arg1);
                arg1.method_118(var22.field_2107[0]);
                arg1.method_118(var22.field_2107[1]);
                arg1.method_118(var22.field_2107[2]);
                arg1.method_119(var22.field_2155);
                arg1.method_119(var22.field_2156);
                if (var22.field_2106) {
                    arg1.method_119(1);
                    arg1.method_120(var22.field_1857);
                    arg1.method_119(var22.field_1871);
                    arg1.method_119(var22.angle);
                    arg1.method_119(var22.field_1872 ? 1 : 0);
                } else {
                    arg1.method_119(0);
                }
                if (var22.field_2104) {
                    arg1.method_119(1);
                } else {
                    arg1.method_119(0);
                }
            }
            var14.method_117(arg1);
            var2++;
            for (let var23 = 0; var23 < var5.length; var23++) {
                var5[var23].method_150();
            }
            var14.method_150();
        }
        const var24 = arg1.getPos();
        arg1.setPos(var1);
        arg1.method_118(var2);
        arg1.setPos(var24);
    }

    // 822 obf: bootstrap.ov._wqy
    method_2070(
        arg0: {
            field_2050: boolean;
            hillChangeMode: number;
            contourHeights: unknown;
            angle: number;
            level: number;
            field_1617: number;
            field_1857: number;
            field_1872: unknown;
            field_1871: number;
            field_2049: unknown;
            field_2054: unknown;
            field_2055: unknown;
            field_2108: unknown;
            field_2109: unknown;
            field_2064: unknown;
            field_2145: unknown[];
        }[],
        arg1: {
            method_118: (arg0: unknown) => void;
            method_119: (arg0: unknown) => void;
            method_120: (arg0: number) => void;

            // 822 obf: bootstrap._jad
            method_621: (arg0: number) => void;

            // 822 obf: bootstrap._jaj
            pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
        }
    ): void {
        arg1.method_118(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            let var3 = this.field_2158[this.method_2067(var2)];
            var3 = new (
                ModelRT7 as (new (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined, arg4: typeof var3) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, undefined, undefined, undefined, var3);
            if (var2.field_2050 === false && var2.hillChangeMode !== HillChange.field_828 && var2.contourHeights !== undefined) {
                (this.method_2071 as ((arg0: typeof var2, arg1: typeof var3, arg2: number) => void) & typeof this.method_2071)(
                    var2,
                    var3,
                    var2.angle
                );
            }
            arg1.method_119(var2.level);
            arg1.method_119(var2.field_1617 === undefined ? -1 : var2.field_1617);
            arg1.method_120(var2.field_1857);
            arg1.method_119(var2.field_1872 ? 1 : 0);
            arg1.method_119(var2.field_1871);
            arg1.method_119(var2.angle);
            arg1.method_119(var2.field_2049 ? 1 : 0);
            arg1.method_118(var2.field_2054);
            arg1.method_119(var2.field_2055 ? 1 : 0);
            arg1.method_118(var2.field_2108);
            arg1.method_118(var2.field_2109);
            arg1.method_119(var2.field_2064);
            if (var2.field_2145 !== undefined) {
                arg1.method_119(var2.field_2145.length);
                for (let var4 = 0; var4 < var2.field_2145.length; var4++) {
                    arg1.method_118(var2.field_2145[var4]);
                }
            } else {
                arg1.method_119(0);
            }
            var3.method_117(arg1);
            var3.method_150();
        }
    }

    // 822 obf: bootstrap.ov._wra
    method_2071(
        arg0: {
            // 822 obf: bootstrap._hrt
            locationWidth: number;
            // 822 obf: bootstrap._hrv
            locationLength: number;
            // 822 obf: bootstrap._hrp
            contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
            // 822 obf: bootstrap._wpc
            field_2130: number;
            // 822 obf: bootstrap._hrx
            hillChangeMode: number;
            // 822 obf: bootstrap._hry
            hillChangeValue: number;
        },
        arg1: ModelRT7,
        arg2: number
    ): void {
        const method_7854 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.floorHeights[var6][var7] - arg0.field_2130;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.floorHeights[var6][var7];
                const var11 = arg0.contourHeights.floorHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2130;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.floorHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.floorHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_2130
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2130;
            }
        };

        const method_7855 = (arg0_2: number, arg1: number) => {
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
                return arg0.contourHeights.ceilingHeights[var6][var7] - arg0.field_2130;
            }

            if (var8 === 0) {
                const var10 = arg0.contourHeights.ceilingHeights[var6][var7];
                const var11 = arg0.contourHeights.ceilingHeights[var6][var7 + 1];
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2130;
            } else if (var9 === 0) {
                return (
                    (arg0.contourHeights.ceilingHeights[var6][var7] * (var5 - var8) +
                        arg0.contourHeights.ceilingHeights[var6 + 1][var7] * var8) /
                        var5 -
                    arg0.field_2130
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
                return (var10 * (var5 - var9) + var11 * var9) / var5 - arg0.field_2130;
            }
        };
        if (arg0.hillChangeMode === HillChange.field_831) {
            const var3 = (arg0.hillChangeValue & 255) * 4;
            const var4 = ((arg0.hillChangeValue >> 8) & 255) * 4;
            const var5 = ((arg0.hillChangeValue >> 16) & 255) << 2;
            const var6 = ((arg0.hillChangeValue >> 24) & 255) << 2;
            const var7 = arg1.method_953(var3, var4, var5, var6, method_7854);
            if (var7 !== undefined) {
                arg1.transform(var7);
            }
        } else {
            arg1.method_616(arg0.hillChangeMode, arg0.hillChangeValue, method_7854, method_7855 as (arg0: number, arg1: number) => number);
        }
    }

    // 822 obf: bootstrap.ov.tidyup
    tidyup(): void {
        for (const var1 in this.field_2158) {
            const var2 = this.field_2158[var1];
            if (var2 !== undefined) {
                var2.method_150();
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
