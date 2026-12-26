import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { class_42 } from '../../../../unidentified/class_42';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildCombinedLocationMain } from '../../assetbuilder/jobs/buildcombinedlocation/BuildCombinedLocationMain';
import { LocIndoorsOverride } from '../../config/loctype/LocIndoorsOverride';
import { LocShape } from '../../config/loctype/LocShape';
import { LODLevel } from '../../lod/LODLevel';
import { BuildMode } from '../BuildMode';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { LinkMapConstants } from '../LinkMapConstants';
import { Location } from './Location';

// 855 obf: bootstrap.kr.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// Candidate method: _ie = build
// Candidate method: _ivo = applyAddLocation
// Candidate method: _ivp = applyRemoveLocation
// Candidate method: _ivx = doesRequestMatchLocation
// Candidate method: _iwe = findRequestLocation
// Candidate method: _iwg = findRequestLocationInList
// Candidate method: _jd = destroy

// 855 obf: bootstrap.kr.o
const field_5901: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.field_326) {
        field_5901.push(var2);
    }
}
field_5901.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 855 obf: bootstrap.kr.j
const method_4767 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.field_2034 || selector === LODLevel.field_1883) {
        return class_42.field_2002;
    } else if (selector === LODLevel.LOW) {
        return class_42.field_2003;
    } else if (selector === LODLevel.field_2033 || selector === LODLevel.field_84) {
        return class_42.field_2005;
    } else if (selector === LODLevel.field_2032 || selector === LODLevel.HIGH || selector === LODLevel.field_821) {
        return class_42.field_2008;
    } else {
        throw new Error('1082 ' + arg0);
    }
};
// 855 obf: bootstrap.kr.n
const field_5902 = 0;
// 855 obf: bootstrap.kr.t
const field_5903 = 1;
// 855 obf: bootstrap.kr.b
const field_5904 = 2;
// 855 obf: bootstrap.kr.h
const field_5905 = 3;
// 855 obf: bootstrap.kr.i
let field_5906 = 0;
// 855 obf: bootstrap.kr.s
const field_5907 = 1;
// 855 obf: bootstrap.kr.m
const field_5908 = 3;
// 855 obf: bootstrap.kr.d
const field_5909 = CoordFine();
// 855 obf: bootstrap.kr.g
const field_5910 = new Array<unknown>(PointLightConstants.field_658);
// 855 obf: bootstrap.kr.k
const field_5911 = new Float32Array(3);
// 855 obf: bootstrap.kr.c
const field_5912 = quat4.create();
// 855 obf: bootstrap.kr
export class LocationContainer {
    // 855 obf: bootstrap.kr._cui
    squareX: number | undefined;
    // 855 obf: bootstrap.kr._cuj
    squareZ: number | undefined;
    // 855 obf: bootstrap.kr._ite
    field_2946: number | undefined;
    // 855 obf: bootstrap.kr._itg
    field_2947: number | undefined;
    // 855 obf: bootstrap.kr._iti
    field_2948: number | undefined;
    // 855 obf: bootstrap.kr._itk
    field_2949: number | undefined;
    // 855 obf: bootstrap.kr._itl
    field_2923:
        | {
              field_2094: {
                  method_1868: () => unknown;
                  method_1873: (
                      arg0: { method_2375: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_1802: (arg0: unknown) => number;
                  method_1803: (arg0: unknown) => number;
                  method_1981: () => number;
                  method_1982: () => number;
              };
              field_2137: number;
              level: unknown;
              x: number;
              field_1636: number;
              angle: unknown;
              field_2112: unknown;
              field_2116: number;
          }[]
        | undefined;
    // 855 obf: bootstrap.kr._itn
    field_2950: {
        level: unknown;
        field_2112: unknown;
        field_2116: number;
        angle: unknown;
        field_2117: unknown;
        field_2934: unknown;
        x: number;
        field_1636: number;
        field_2101: unknown;
        field_2123: unknown;
        field_2124: unknown;
    }[];
    // 855 obf: bootstrap.kr._bnn
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 855 obf: bootstrap.kr._itp
    field_2951: unknown[];
    // 855 obf: bootstrap.kr._itq
    field_2952: Location[];
    // 855 obf: bootstrap.kr._its
    field_2953: Location[];
    // 855 obf: bootstrap.kr._itu
    field_2954: unknown[];
    // 855 obf: bootstrap.kr._itv
    field_2955: {
        method_1336: () => unknown;
        method_1858: () => number;
        method_93: () => void;
        method_1712: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_2000: (arg0: unknown) => unknown; method_2001: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1816: () => number;
        method_1855: () => unknown;
        method_1860: () => void;
    }[];
    // 855 obf: bootstrap.kr._itx
    field_2956!: {
        field_2923: LocationContainerAInstance[];
        field_2945: undefined;
        field_2943: number;
        field_2944: null;
        field_2935: null;
    }[];
    // 855 obf: bootstrap.kr._iug
    field_2957: number;
    // 855 obf: bootstrap.qa._fue
    method_1336!: typeof Entity.prototype.method_1336;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._jc
    method_1830!: typeof Entity.prototype.method_1830;
    // 855 obf: bootstrap.qa._ja
    method_1736!: typeof Entity.prototype.method_1736;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._jl
    method_1846!: typeof Entity.prototype.method_1846;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: unknown) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ckf
    world!: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.kr.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: typeof LocationContainer.prototype.field_2923,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_2946 = undefined;
        this.field_2947 = undefined;
        this.field_2948 = undefined;
        this.field_2949 = undefined;
        this.field_2923 = undefined;
        this.field_2950 = new Array<{
            level: unknown;
            field_2112: unknown;
            field_2116: number;
            angle: unknown;
            field_2117: unknown;
            field_2934: unknown;
            x: number;
            field_1636: number;
            field_2101: unknown;
            field_2123: unknown;
            field_2124: unknown;
        }>(0);
        this.waterPatches = null;
        this.field_2951 = new Array<unknown>(0);
        this.field_2952 = new Array<Location>(0);
        this.field_2953 = new Array<Location>(0);
        this.field_2954 = new Array<unknown>(0);
        this.field_2955 = new Array<{
            // 855 obf: bootstrap._fue
            method_1336: () => unknown;

            // 855 obf: bootstrap._fst
            method_1858: () => number;

            // 855 obf: bootstrap._jd
            method_93: () => void;

            // 855 obf: bootstrap._ie
            method_1712: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 855 obf: bootstrap._jjl
                    method_2000: (arg0: number) => unknown;

                    // 855 obf: bootstrap._jjm
                    method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 855 obf: bootstrap._fuv
            method_1816: () => number;

            // 855 obf: bootstrap._bzc
            method_1855: () => unknown;

            // 855 obf: bootstrap._dtn
            method_1860: () => void;
        }>(0);
        (this.field_2956 as
            | { field_2923: LocationContainerAInstance[]; field_2945: undefined; field_2943: number; field_2944: null; field_2935: null }[]
            | Record<
                  number,
                  {
                      field_2923: LocationContainerAInstance[];
                      field_2945: undefined;
                      field_2943: number;
                      field_2944: null;
                      field_2935: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_5901.length; var1++) {
            this.field_2956[field_5901[var1]] = {
                field_2923: new Array<LocationContainerAInstance>(0),
                field_2945: undefined,
                field_2943: field_5902,
                field_2944: null,
                field_2935: null
            };
        }
        this.field_2957 = LODLevel.field_326;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('1083 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1625, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_2946 = arg5;
        this.field_2947 = arg6;
        this.field_2948 = arg7;
        this.field_2949 = arg8;
        this.field_2923 = arg9;
        this.waterPatches = arg10;
        this.method_1822(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_2948 - this.field_2946 + 1) * MapConstants.field_1418,
                    MapConstants.field_1430,
                    (this.field_2949 - this.field_2947 + 1) * MapConstants.field_1418
                ])
            )
        );
        this.method_2615();
    }

    // 855 obf: bootstrap.kr._iuh
    method_2600(): number | undefined {
        return this.field_2946;
    }

    // 855 obf: bootstrap.kr._iui
    method_2601(): number | undefined {
        return this.field_2947;
    }

    // 855 obf: bootstrap.kr._iuk
    method_2613(): number {
        return (this.field_2948! - this.field_2946!) * MapConstants.field_1418;
    }

    // 855 obf: bootstrap.kr._iul
    method_2614(): boolean {
        return this.field_2957 === LODLevel.field_821;
    }

    // 855 obf: bootstrap.kr._iun
    method_2615(): void {
        const var1 = (this.method_1814() as { method_1328: () => unknown }).method_1328();
        for (let var2 = 0; var2 < this.field_2923!.length; var2++) {
            const var3 = this.field_2923![var2];
            if (!this.method_2616(var3)) {
                continue;
            }
            if (var3.field_2094.method_1868()) {
                (this.field_2950.push as ((arg0: typeof var3) => number) & typeof this.field_2950.push)(var3);
                continue;
            }
            const var4 = (this.method_2617 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_2617)(var3, var1);
            var3.field_2137 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.field_2094.method_1873 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.field_2094.method_1873>) &
                        typeof var3.field_2094.method_1873
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.field_1429 + var3.x,
                    this.squareZ! * MapConstants.field_1429 + var3.field_1636,
                    var3.angle
                )
            );
            this.field_2956[var4].field_2923.push(var5);
        }
        this.field_2923 = undefined;
    }

    // 855 obf: bootstrap.kr._iuo
    method_2616(arg0?: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
        // 855 obf: bootstrap._dsz
        field_2094: {
            method_1868: () => unknown;
            method_1873: (
                arg0: { method_2375: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_1802: (arg0: unknown) => number;
            method_1803: (arg0: unknown) => number;
            method_1981: () => number;
            method_1982: () => number;
        };
        // 855 obf: bootstrap._zt
        field_2112: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.field_2946! || arg0.x > this.field_2948!) {
            return false;
        }
        if (arg0.field_1636 < this.field_2947! || arg0.field_1636 > this.field_2949!) {
            return false;
        }
        if (arg0.field_2094 === null) {
            throw new Error('1084 ' + arg0.field_2112 + '1084 ' + this.squareX + '1084 ' + this.squareZ);
        }
        return true;
    }

    // 855 obf: bootstrap.kr._iuq
    method_2617(
        arg0: {
            // 855 obf: bootstrap._dsz
            field_2094: {
                method_1802: (arg0: unknown) => number;
                method_1803: (arg0: unknown) => number;
                method_1981: () => number;
                method_1982: () => number;
            };
            // 855 obf: bootstrap._dtb
            angle: unknown;
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
            // 855 obf: bootstrap.level
            level: unknown;
            // 855 obf: bootstrap._dta
            field_2116: number;
        },
        arg1: {
            // 855 obf: bootstrap._hfh
            method_2375: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.field_2094.method_1802(arg0.angle);
        const var2 = arg0.field_2094.method_1803(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.field_1429) {
            var5 = MapConstants.field_1429 - 1;
        }
        let var6 = arg0.field_1636 - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.field_1636 + var2 + 1;
        if (var7 >= MapConstants.field_1429) {
            var7 = MapConstants.field_1429 - 1;
        }
        _ius: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.method_2375(
                    arg0.level,
                    this.squareX! * MapConstants.field_1429 + var8,
                    this.squareZ! * MapConstants.field_1429 + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.field_1593) === 0) {
                    var3 = false;
                    break _ius;
                }
            }
        }
        return this.getLODForDistance(arg0, var3);
    }

    // 855 obf: bootstrap.kr._ie
    method_1712(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap._jjl
            method_2000: (arg0: number) => unknown;

            // 855 obf: bootstrap._jjm
            method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1816();
        const var2 = this.method_1818();
        for (let var3 = 0; var3 < field_5901.length; var3++) {
            const var4 = field_5901[var3];
            if (var2 <= var4) {
                if (!this.method_2622(arg1, arg4, arg5, this.field_2956[var4], method_4767(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_2623(this.field_2956[var4], var4);
                if (this.field_2957 < var4) {
                    this.field_2957 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.field_821) {
            if (!this.method_2618(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_2620(this.field_2953, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_2620(this.field_2954 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_2619(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1817(var2);
            this.field_2957 = var2;
            for (let var6 = 0; var6 < field_5901.length; var6++) {
                const var7 = field_5901[var6];
                this.method_2621(arg0, this.field_2956[var7], var7, var2);
            }
            const var8 = this.method_1336();
            const var9 = this.method_1814();
            if (var2 === LODLevel.field_821) {
                for (let var10 = 0; var10 < this.field_2955.length; var10++) {
                    const var11 = this.field_2955[var10].method_1336() as {
                        // 855 obf: bootstrap._gyj
                        method_1901: () => unknown;

                        // 855 obf: bootstrap._dob
                        method_2183: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 855 obf: bootstrap._gyn
                        method_2192: () => void;
                    };
                    if (!var11.method_1901()) {
                        (
                            var8 as {
                                method_1022: (arg0: {
                                    // 855 obf: bootstrap._gyj
                                    method_1901: () => unknown;

                                    // 855 obf: bootstrap._dob
                                    method_2183: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 855 obf: bootstrap._gyn
                                    method_2192: () => void;
                                }) => void;
                            }
                        ).method_1022(var11);
                        var11.method_2183(arg0, (var9 as { method_2641: () => unknown }).method_2641(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_2955.length; var12++) {
                    const var13 = this.field_2955[var12].method_1336() as {
                        // 855 obf: bootstrap._gyj
                        method_1901: () => unknown;

                        // 855 obf: bootstrap._dob
                        method_2183: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 855 obf: bootstrap._gyn
                        method_2192: () => void;
                    };
                    if (var13.method_1901()) {
                        var13.method_2192();
                    }
                }
            }
            (this.method_1336() as { method_2186: (arg0: boolean) => void }).method_2186(true);
        }
    }

    // 855 obf: bootstrap.kr._iva
    method_2618(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 855 obf: bootstrap._jjl
            method_2000: (arg0: number) => unknown;

            // 855 obf: bootstrap._jjm
            method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_2955.length; var2++) {
            const var3 = this.field_2955[var2];
            var3.method_1712(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_2000: (arg0: unknown) => unknown; method_2001: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1816() !== LODLevel.field_821) {
                var1 = false;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.kr._ivc
    method_2619(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 855 obf: bootstrap._jjl
            method_2000: (arg0: number) => unknown;

            // 855 obf: bootstrap._jjm
            method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_2619(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 855 obf: bootstrap._jjl
            method_2000: (arg0: number) => unknown;

            // 855 obf: bootstrap._jjm
            method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_2952.length === 0 && this.field_2950.length > 0) {
            for (let var1 = 0; var1 < this.field_2950.length; var1++) {
                const var2 = this.field_2950[var1];
                const var3 = new GraphNode();
                const var4 = new (
                    Location as (new (
                        arg0: typeof var3,
                        arg1: LocationContainer,
                        arg2: unknown,
                        arg3: number,
                        arg4: unknown,
                        arg5: number,
                        arg6: unknown,
                        arg7: unknown,
                        arg8: boolean,
                        arg9: number,
                        arg10: number,
                        arg11: number,
                        arg12: number,
                        arg13: unknown,
                        arg14: undefined,
                        arg15: unknown,
                        arg16: unknown
                    ) => Location) &
                        typeof Location
                )(
                    var3,
                    this,
                    this.method_1814(),
                    var2.level as number,
                    var2.field_2112,
                    var2.field_2116,
                    var2.angle,
                    var2.field_2117,
                    !var2.field_2934,
                    this.squareX! * MapConstants.field_1429 + var2.x,
                    this.squareZ! * MapConstants.field_1429 + var2.field_1636,
                    var2.x - this.field_2946!,
                    var2.field_1636 - this.field_2947!,
                    var2.field_2101,
                    undefined,
                    var2.field_2123,
                    var2.field_2124
                );
                var3.method_2190(var4);
                this.field_2952.push(var4);
                (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var3);
                var4.method_1819(LODLevel.field_821);
            }
        }
        return this.method_2620(this.field_2952, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 855 obf: bootstrap.kr._ivd
    method_2620(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.method_1712 as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.method_1712>) &
                    typeof var3.method_1712
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1816() !== LODLevel.field_821) {
                var1 = false;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.kr._ivf
    getLODForDistance(
        arg0: {
            // 855 obf: bootstrap._dsz
            field_2094: {
                method_1981: () => number;
                method_1982: () => number;
                method_1802: (arg0: number) => number;
                method_1803: (arg0: number) => number;
            };
            // 855 obf: bootstrap._dta
            field_2116: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.field_2094.method_1981();
        const var3 = arg0.field_2094.method_1982();
        const var4 = arg0.field_2116;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.field_2250) {
            var1 = LODLevel.field_821;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.field_2251) {
            var1 = LODLevel.field_821;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.field_821;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.field_2061) {
            var1 = LODLevel.field_821;
        } else {
            const var5 = arg0.field_2094.method_1802(0) * arg0.field_2094.method_1803(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.field_84;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.field_84;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.field_821;
        }
        return var1;
    }

    // 855 obf: bootstrap.kr._ivg
    method_2621(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._iue
            field_2935: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_2935 !== null) {
            for (let var1 = 0; var1 < arg1.field_2935.length; var1++) {
                arg1.field_2935[var1].method_1817(arg3);
            }
            if (arg3 === LODLevel.field_821) {
                for (let var2 = 0; var2 < arg1.field_2935.length; var2++) {
                    arg1.field_2935[var2].method_2592();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_2935.length; var3++) {
                    arg1.field_2935[var3].method_2593();
                }
            }
        }
    }

    // 855 obf: bootstrap.kr._ivi
    method_2622(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._jjl
            method_2000: (arg0: number) => unknown;

            // 855 obf: bootstrap._jjm
            method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 855 obf: bootstrap._itl
            field_2923: LocationContainerAInstance[];
            // 855 obf: bootstrap._iue
            field_2935: unknown;
            // 855 obf: bootstrap._iua
            field_2943: number;
            // 855 obf: bootstrap._iuc
            field_2944: null | undefined;
            // 855 obf: bootstrap._ity
            field_2945?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_2622(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._jjl
            method_2000: (arg0: number) => unknown;

            // 855 obf: bootstrap._jjm
            method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 855 obf: bootstrap._itl
            field_2923: LocationContainerAInstance[];
            // 855 obf: bootstrap._iue
            field_2935: unknown;
            // 855 obf: bootstrap._iua
            field_2943: number;
            // 855 obf: bootstrap._iuc
            field_2944: null | undefined;
            // 855 obf: bootstrap._ity
            field_2945?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 855 obf: bootstrap._iue
            field_2935: unknown;
            // 855 obf: bootstrap._nsm
            field_2936: unknown[];
        };

        if (arg3.field_2923.length === 0) {
            return true;
        }
        const var2 = this.method_1814();
        if (arg3.field_2935 === null) {
            if ((this.method_1814() as { method_2399: () => unknown }).method_2399() === BuildMode.field_49) {
                const var3: {
                    // 855 obf: bootstrap._isi
                    method_2610: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 855 obf: bootstrap._isj
                    method_2611: (arg0: string) => void;

                    // 855 obf: bootstrap._isg
                    method_2612: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_2642: () => {
                            // 855 obf: bootstrap._isi
                            method_2610: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 855 obf: bootstrap._isj
                            method_2611: (arg0: string) => void;

                            // 855 obf: bootstrap._isg
                            method_2612: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_2642();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_2946 + '_' + this.field_2947;
                if (arg3.field_2943 === field_5902 && field_5906 < field_5908) {
                    field_5906++;
                    var3.method_2610(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_2944 = arg1 as null | undefined;
                            arg3.field_2943 = field_5905;
                            field_5906--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_2944 = undefined;
                            arg3.field_2943 = field_5904;
                            field_5906--;
                        }
                    );
                    arg3.field_2943 = field_5903;
                }
                if (arg3.field_2944 === null) {
                    return false;
                }
                if (arg3.field_2943 === field_5905) {
                    try {
                        arg3.field_2945 = new (
                            BuildCombinedLocationMain as (new (
                                arg0_2: number,
                                arg1: number,
                                arg2: typeof arg0,
                                arg3: LocationContainer,
                                arg4: LocationContainerAInstance[],
                                arg5: number | undefined,
                                arg6: number | undefined,
                                arg7: boolean
                            ) => BuildCombinedLocationMain) &
                                typeof BuildCombinedLocationMain
                        )(arg4, arg5, arg0, this, arg3.field_2923, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_2945.method_1961 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_1961>) &
                                typeof arg3.field_2945.method_1961
                        )(arg3.field_2944);
                        arg3.field_2945.method_1965(AssetJobResult.field_2159, var1);
                    } catch ($ex) {
                        arg3.field_2945 = undefined;
                        arg3.field_2944 = undefined;
                        arg3.field_2943 = field_5904;
                        var3.method_2611(var4);
                    }
                }
            }
            if (arg3.field_2945 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { method_1330: () => unknown }).method_1330();
                const var7 = (var2 as { method_1328: () => unknown }).method_1328();
                let var8 = true;
                let var9 = true;
                _ivj: for (let var10 = 0; var10 < arg3.field_2923.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_2923[var10];
                    const var12 = var11.field_2939;
                    if (var11.field_2940 === null) {
                        const var13 = (
                            var12 as {
                                field_2094: {
                                    method_1875: (
                                        arg0: {
                                            // 855 obf: bootstrap._jjl
                                            method_2000: (arg0: number) => unknown;

                                            // 855 obf: bootstrap._jjm
                                            method_2001: (arg0: BuildCombinedLocationMain | undefined) => void;
                                        },
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: boolean
                                    ) => unknown;
                                };
                            }
                        ).field_2094.method_1875(
                            arg2,
                            var5,
                            (var12 as { field_2116: unknown }).field_2116,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2117: unknown }).field_2117,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_2940 as { renderModel: { method_91: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { method_90: () => void } }).renderModel.method_90();
                                var11.field_2958 = (
                                    var13 as typeof var13 & { renderModel: { method_976: () => { method_924: () => number[] } } }
                                ).renderModel
                                    .method_976()
                                    .method_924()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_2000(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.field_1429 + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.field_1429 + (var12 as { field_1636: number }).field_1636;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { method_1329: (arg0: number, arg1: number) => unknown }).method_1329(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                field_2094: {
                                    method_1870: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: unknown
                                    ) => unknown;
                                };
                            }
                        ).field_2094.method_1870(
                            (var12 as { field_2094: unknown }).field_2094,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2934: unknown }).field_2934
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { field_2094: { method_1807: () => unknown } }).field_2094.method_1807();
                    if (var11.field_2118 === undefined) {
                        if (var18 === HillChange.field_844 || var18 === HillChange.field_845 || var18 === HillChange.field_846) {
                            var11.field_2118 = (
                                var12 as {
                                    field_2094: {
                                        method_1876: (
                                            arg0: unknown,
                                            arg1: number | undefined,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: unknown,
                                            arg5: unknown,
                                            arg6: unknown,
                                            arg7: unknown
                                        ) => unknown;
                                    };
                                }
                            ).field_2094.method_1876(
                                (var12 as { field_2094: unknown }).field_2094,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_2934: unknown }).field_2934
                            ) as boolean | undefined;
                        } else {
                            var11.field_2118 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_2118 === false && var18 !== HillChange.field_843) {
                        var11.contourHeights = (
                            var12 as {
                                field_2094: {
                                    method_1877: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: unknown,
                                        arg6: unknown
                                    ) => unknown;
                                };
                            }
                        ).field_2094.method_1877(
                            (var12 as { field_2094: unknown }).field_2094,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2934: unknown }).field_2934
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_2000(arg4)) {
                    return false;
                }
                arg3.field_2945 = new (
                    BuildCombinedLocationMain as (new (
                        arg0_2: number,
                        arg1: number,
                        arg2: typeof arg0,
                        arg3: LocationContainer,
                        arg4: LocationContainerAInstance[],
                        arg5: number | undefined,
                        arg6: number | undefined,
                        arg7: boolean
                    ) => BuildCombinedLocationMain) &
                        typeof BuildCombinedLocationMain
                )(
                    arg4,
                    arg5,
                    arg0,
                    this,
                    arg3.field_2923,
                    this.squareX,
                    this.squareZ,
                    (this.method_1814() as { method_2399: () => unknown }).method_2399() === BuildMode.field_49
                );
                arg2.method_2001(arg3.field_2945);
                if (arg3.field_2945.method_1053()) {
                    arg3.field_2945 = undefined;
                    return false;
                }
            }
            if (!arg3.field_2945.method_1053()) {
                return false;
            }
            if (!arg3.field_2945.method_1959()) {
                arg3.field_2945 = undefined;
                return false;
            }
            const var19 = arg3.field_2945.method_2602();
            if (var19 !== undefined) {
                const var20: {
                    // 855 obf: bootstrap._isi
                    method_2610: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 855 obf: bootstrap._isj
                    method_2611: (arg0: string) => void;

                    // 855 obf: bootstrap._isg
                    method_2612: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_2642: () => {
                            // 855 obf: bootstrap._isi
                            method_2610: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 855 obf: bootstrap._isj
                            method_2611: (arg0: string) => void;

                            // 855 obf: bootstrap._isg
                            method_2612: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_2642();
                var20.method_2612(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_2946 + '_' + this.field_2947,
                    var19.getData()
                );
            }
            var1 = arg3.field_2945.method_1958() as {
                // 855 obf: bootstrap._iue
                field_2935: unknown;
                // 855 obf: bootstrap._nsm
                field_2936: unknown[];
            };
            arg3.field_2935 = var1.field_2935;
            for (let var21 = 0; var21 < var1.field_2936.length; var21++) {
                this.field_2955.push(
                    var1.field_2936[var21] as {
                        method_1336: () => unknown;
                        method_1858: () => number;
                        method_93: () => void;
                        method_1712: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_2000: (arg0: unknown) => unknown; method_2001: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1816: () => number;
                        method_1855: () => unknown;
                        method_1860: () => void;
                    }
                );
            }
            arg3.field_2945 = undefined;
            for (let var22 = 0; var22 < arg3.field_2923.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_2923[var22];
                var23.method_2640();
            }
            arg3.field_2944 = undefined;
        }
        return true;
    }

    // 855 obf: bootstrap.kr._jd
    method_93(): void {
        for (let var1 = field_5901.length - 1; var1 >= 0; var1--) {
            this.method_2623(this.field_2956[field_5901[var1]], var1);
        }
        this.method_2624(this.field_2952);
        this.method_2624(this.field_2953);
        this.method_2624(this.field_2954 as Location[]);
        this.method_1817(LODLevel.field_326);
        this.field_2957 = LODLevel.field_326;
    }

    // 855 obf: bootstrap.kr._ivl
    method_2623(
        arg0: {
            // 855 obf: bootstrap._iue
            field_2935: { method_93: () => void; method_1336: () => unknown }[] | null;
            // 855 obf: bootstrap._ity
            field_2945?: { cancel: () => void } | undefined;
            // 855 obf: bootstrap._iuc
            field_2944: null;
            // 855 obf: bootstrap._iua
            field_2943: number;
        },
        arg1: number
    ): void {
        if (arg0.field_2935 !== null) {
            for (let var1 = 0; var1 < arg0.field_2935.length; var1++) {
                const var2 = arg0.field_2935[var1];
                var2.method_93();
                (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1336());
            }
            arg0.field_2935 = null;
        }
        for (let var3 = 0; var3 < this.field_2955.length; var3++) {
            if (this.field_2955[var3].method_1858() === arg1) {
                this.field_2955[var3].method_93();
                this.field_2955.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_2945 !== undefined) {
            arg0.field_2945.cancel();
            arg0.field_2945 = undefined;
        }
        arg0.field_2944 = null;
        arg0.field_2943 = field_5902;
    }

    // 855 obf: bootstrap.kr._ivm
    method_2624(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].method_93();
        }
        arg0.length = 0;
    }

    // 855 obf: bootstrap.kr._ivo
    method_2625(arg0: {
        // 855 obf: bootstrap._qdb
        method_2604: () => unknown;

        // 855 obf: bootstrap._bae
        getType: () => unknown;

        // 855 obf: bootstrap._qcv
        method_2605: () => number;

        // 855 obf: bootstrap._qcx
        method_2606: () => number;

        // 855 obf: bootstrap._qcz
        method_2607: (arg0: number) => void;

        // 855 obf: bootstrap._ful
        method_1151: () => unknown;

        // 855 obf: bootstrap._fsq
        method_1853: () => unknown;

        // 855 obf: bootstrap._fsp
        method_1852: () => unknown;
    }): {} | null;
    method_2625(
        this: LocationContainer,
        arg0: {
            // 855 obf: bootstrap._qdb
            method_2604: () => unknown;

            // 855 obf: bootstrap._bae
            getType: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => number;

            // 855 obf: bootstrap._qcx
            method_2606: () => number;

            // 855 obf: bootstrap._qcz
            method_2607: (arg0: number) => void;

            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;

            // 855 obf: bootstrap._fsp
            method_1852: () => unknown;
        }
    ): {} | null {
        if (arg0.method_2604() === undefined) {
            const var1 = this.method_2629(arg0);
            if (var1 !== undefined) {
                this.method_2626(arg0, null, false);
                return var1;
            }
        }
        this.method_2626(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.method_2605();
        const var5 = arg0.method_2606();
        arg0.method_2607(-1);
        const var6 = new (
            Location as (new (
                arg0_2: typeof var2,
                arg1: LocationContainer,
                arg2: unknown,
                arg3: number,
                arg4: typeof var3,
                arg5: unknown,
                arg6: unknown,
                arg7: boolean,
                arg8: boolean,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: number,
                arg13: undefined,
                arg14: undefined,
                arg15: undefined,
                arg16: undefined,
                arg17: undefined,
                arg18: typeof arg0,
                arg19: unknown
            ) => Location) &
                typeof Location
        )(
            var2,
            this,
            this.method_1814(),
            arg0.method_1151() as number,
            var3,
            arg0.method_1853(),
            arg0.method_1852(),
            arg0.method_1853() === LocShape.field_2041,
            false,
            var4,
            var5,
            (var4 % MapConstants.field_1429) - this.field_2946!,
            (var5 % MapConstants.field_1429) - this.field_2947!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.method_2604()
        );
        var2.method_2190(var6);
        this.field_2953.push(var6);
        (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var2);
        var6.method_1819(LODLevel.field_821);
        this.method_1821(1);
        return var6;
    }

    // 855 obf: bootstrap.kr._ivp
    method_1903(
        arg0: {
            // 855 obf: bootstrap._bae
            getType: () => number;

            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => unknown;

            // 855 obf: bootstrap._qcx
            method_2606: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_2626(arg0, arg1, true);
        if (this.method_2626(arg0, arg1, false)) {
            return;
        } else {
            this.method_2627(arg0);
        }
    }

    // 855 obf: bootstrap.kr._ivq
    method_2626(
        arg0: {
            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => unknown;

            // 855 obf: bootstrap._qcx
            method_2606: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_2953.length; var1++) {
            const var2 = this.field_2953[var1];
            if (var2 !== arg1 && this.method_2631(arg0, var2)) {
                if (arg2 && !var2.method_1859()) {
                    continue;
                }
                var2.method_93();
                (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1336());
                this.field_2953.splice(var1, 1);
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.kr._ivr
    method_2627(arg0: {
        // 855 obf: bootstrap._bae
        getType: () => number;

        // 855 obf: bootstrap._ful
        method_1151: () => unknown;

        // 855 obf: bootstrap._qcv
        method_2605: () => unknown;

        // 855 obf: bootstrap._qcx
        method_2606: () => unknown;

        // 855 obf: bootstrap._fsq
        method_1853: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1336: () => unknown;
                  method_1858: () => number;
                  method_93: () => void;
                  method_1712: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2000: (arg0: unknown) => unknown; method_2001: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1816: () => number;
                  method_1855: () => unknown;
                  method_1860: () => void;
              };
        for (let var3 = 0; var3 < this.field_2952.length; var3++) {
            var2 = this.field_2952[var3];
            if (!var2.method_1855() && (var1 === -1 || var1 === var2.getID()) && this.method_2631(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_2954.length; var4++) {
            var2 = this.field_2954[var4] as Location;
            if (!var2.method_1855() && (var1 === -1 || var1 === var2.getID()) && this.method_2631(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_2955.length; var5++) {
            var2 = this.field_2955[var5];
            if (!var2.method_1855() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.method_2631 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_2631)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_5901.length - 1; var6 >= 0; var6--) {
            if (this.method_2628(arg0, this.field_2956[field_5901[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.kr._ivt
    method_2628(
        arg0: {
            // 855 obf: bootstrap._bae
            getType: () => unknown;

            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => unknown;

            // 855 obf: bootstrap._qcx
            method_2606: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;
        },
        arg1: {
            // 855 obf: bootstrap._iue
            field_2935: { method_2588: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_2935 !== null) {
            for (let var1 = 0; var1 < arg1.field_2935.length; var1++) {
                const var2 = arg1.field_2935[var1].method_2588(
                    arg0.getType(),
                    arg0.method_1151(),
                    arg0.method_2605(),
                    arg0.method_2606(),
                    arg0.method_1853()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 855 obf: bootstrap.kr._ivv
    method_2629(arg0: {
        // 855 obf: bootstrap._bae
        getType: () => unknown;

        // 855 obf: bootstrap._ful
        method_1151: () => unknown;

        // 855 obf: bootstrap._qcv
        method_2605: () => unknown;

        // 855 obf: bootstrap._qcx
        method_2606: () => unknown;

        // 855 obf: bootstrap._fsq
        method_1853: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1336: () => unknown;
                  method_1858: () => number;
                  method_93: () => void;
                  method_1712: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2000: (arg0: unknown) => unknown; method_2001: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1816: () => number;
                  method_1855: () => unknown;
                  method_1860: () => void;
              };
        for (let var3 = 0; var3 < this.field_2952.length; var3++) {
            var2 = this.field_2952[var3];
            if (var2.method_1855() && var1 === var2.getID() && this.method_2631(arg0, var2)) {
                var2.method_1860();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_2954.length; var4++) {
            var2 = this.field_2954[var4] as Location;
            if (var2.method_1855() && var1 === var2.getID() && this.method_2631(arg0, var2)) {
                var2.method_1860();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_2955.length; var5++) {
            var2 = this.field_2955[var5];
            if (var2.method_1855() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.method_2631 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_2631)(arg0, var2)) {
                var2.method_1860();
                return var2;
            }
        }
        for (let var6 = field_5901.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_2630(arg0, this.field_2956[field_5901[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.kr._ivw
    method_2630(
        arg0: {
            // 855 obf: bootstrap._bae
            getType: () => unknown;

            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => unknown;

            // 855 obf: bootstrap._qcx
            method_2606: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;
        },
        arg1: {
            // 855 obf: bootstrap._iue
            field_2935: { method_2589: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_2935 !== null) {
            for (let var1 = 0; var1 < arg1.field_2935.length; var1++) {
                const var2 = arg1.field_2935[var1].method_2589(
                    arg0.getType(),
                    arg0.method_1151(),
                    arg0.method_2605(),
                    arg0.method_2606(),
                    arg0.method_1853()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.kr._ivx
    method_2631(
        arg0: {
            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => unknown;

            // 855 obf: bootstrap._qcx
            method_2606: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.method_1354();
        return (
            arg0.method_1151() === arg1.method_1151() &&
            arg0.method_2605() === var1.x &&
            arg0.method_2606() === var1.field_1636 &&
            arg0.method_1853() === arg1.method_1853()
        );
    }

    // 855 obf: bootstrap.kr._ivy
    method_2632(
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        },
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        }
    ): void {
        this.method_2633(arg0, arg1);
        for (let var1 = field_5901.length - 1; var1 >= 0; var1--) {
            this.method_2634(arg0, arg1, this.field_2956[field_5901[var1]]);
        }
    }

    // 855 obf: bootstrap.kr._ivz
    method_2633(
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        },
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_2953.length; var1++) {
            const var2 = this.field_2953[var1];
            (var2.method_1336() as { method_343: (arg0: Float32Array<ArrayBuffer>) => void }).method_343(field_5911);
            if (field_5911[0] >= arg0.field_1638[0] && field_5911[0] <= arg1.field_1638[0] && field_5911[2] >= arg0.field_1638[2] && field_5911[2] <= arg1.field_1638[2]) {
                var2.method_93();
                (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1336());
                this.field_2953.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_2955.length; var3++) {
            const var4 = this.field_2955[var3];
            if (!var4.method_1855()) {
                continue;
            }
            (var4.method_1336() as { method_343: (arg0: Float32Array<ArrayBuffer>) => void }).method_343(field_5911);
            if (field_5911[0] >= arg0.field_1638[0] && field_5911[0] <= arg1.field_1638[0] && field_5911[2] >= arg0.field_1638[2] && field_5911[2] <= arg1.field_1638[2]) {
                var4.method_1860();
            }
        }
    }

    // 855 obf: bootstrap.kr._iwb
    method_2634(
        arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        },
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        },
        arg2: {
            // 855 obf: bootstrap._iue
            field_2935: { method_2590: (arg0: { field_1638: unknown }, arg1: { field_1638: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_2935 !== null) {
            for (let var1 = 0; var1 < arg2.field_2935.length; var1++) {
                arg2.field_2935[var1].method_2590(arg0, arg1);
            }
        }
    }

    // 855 obf: bootstrap.kr._iwd
    method_2635(arg0: {
        // 855 obf: bootstrap._ntv
        method_2608: () => unknown;

        // 855 obf: bootstrap._qdc
        method_2609: () => number;

        // 855 obf: bootstrap._qcz
        method_2607: (arg0: unknown) => void;

        // 855 obf: bootstrap._qdb
        method_2604: () => unknown;

        // 855 obf: bootstrap._bae
        getType: () => unknown;

        // 855 obf: bootstrap._qcv
        method_2605: () => number;

        // 855 obf: bootstrap._qcx
        method_2606: () => number;

        // 855 obf: bootstrap._ful
        method_1151: () => unknown;

        // 855 obf: bootstrap._fsq
        method_1853: () => unknown;

        // 855 obf: bootstrap._fsp
        method_1852: () => unknown;
    }): boolean {
        const var1 = this.method_2636(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.method_1854()) {
            var1.method_1762(arg0.method_2608(), arg0.method_2609());
        } else {
            arg0.method_2607(var1.getID());
            const var2 = this.method_2625(arg0);
            if (!(var2 as { method_1854: () => unknown }).method_1854()) {
                throw new Error('1085 ');
            }
            (var2 as { method_1762: (arg0: unknown, arg1: number) => void }).method_1762(arg0.method_2608(), arg0.method_2609());
        }
        return true;
    }

    // 855 obf: bootstrap.kr._iwe
    method_2636(arg0: {
        // 855 obf: bootstrap._ful
        method_1151: () => unknown;

        // 855 obf: bootstrap._qcv
        method_2605: () => unknown;

        // 855 obf: bootstrap._qcx
        method_2606: () => unknown;

        // 855 obf: bootstrap._fsq
        method_1853: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.method_2637(this.field_2952, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_2637(this.field_2953, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_2637(this.field_2954 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (this.method_2637 as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) & typeof this.method_2637)(
            this.field_2955,
            arg0
        );
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_5901.length - 1; var2 >= 0; var2--) {
            var1 = this.method_2638(this.field_2956[field_5901[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 855 obf: bootstrap.kr._iwg
    method_2637(
        arg0: Location[],
        arg1: {
            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => unknown;

            // 855 obf: bootstrap._qcx
            method_2606: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.method_2631(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 855 obf: bootstrap.kr._iwh
    method_2638(
        arg0: {
            // 855 obf: bootstrap._iue
            field_2935: { method_2591: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 855 obf: bootstrap._ful
            method_1151: () => unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => unknown;

            // 855 obf: bootstrap._qcx
            method_2606: () => unknown;

            // 855 obf: bootstrap._fsq
            method_1853: () => unknown;
        }
    ): unknown {
        if (arg0.field_2935 !== null) {
            for (let var1 = 0; var1 < arg0.field_2935.length; var1++) {
                const var2 = arg0.field_2935[var1].method_2591(
                    arg1.method_1151(),
                    arg1.method_2605(),
                    arg1.method_2606(),
                    arg1.method_1853()
                );
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 855 obf: bootstrap.kr._iwi
    method_1902(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.field_1430;
        const var2 = arg0[2] - this.squareZ! * MapConstants.field_1430;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_5911[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_5911[1] = 0;
            field_5911[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.method_322(quat4.method_783(this.waterPatches![var3].rotation, field_5912), field_5911);
            if (Math.abs(field_5911[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_5911[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 855 obf: bootstrap.kr._iwj
    method_2639(): void {
        const var1 = (this.method_1814() as { method_1330: () => unknown }).method_1330();
        for (let var2 = 0; var2 < field_5901.length; var2++) {
            const var3 = this.field_2956[field_5901[var2]];
            if (var3.field_2935 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_2923.length; var4++) {
                const var5 = var3.field_2923[var4];
                const var6 = var5.field_2939;
                const var7 = this.squareX! * MapConstants.field_1429 + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.field_1429 + (var6 as { field_1636: number }).field_1636;
                if ((var6 as { field_2094: { method_1871: (arg0: unknown, arg1: boolean) => unknown } }).field_2094.method_1871((var6 as { field_2116: unknown }).field_2116, !(var6 as { field_2934: unknown }).field_2934)) {
                    (
                        var1 as {
                            method_1908: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_1908(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { field_2094: { method_1802: (arg0: unknown) => unknown } }).field_2094.method_1802(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2094: { method_1803: (arg0: unknown) => unknown } }).field_2094.method_1803(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2094: { method_1880: (arg0: unknown) => number } }).field_2094.method_1880(
                            (var6 as { field_2116: unknown }).field_2116
                        ) === 0
                            ? var5.field_2958
                            : (var6 as { field_2094: { method_1880: (arg0: unknown) => unknown } }).field_2094.method_1880(
                                  (var6 as { field_2116: unknown }).field_2116
                              )
                    );
                }
            }
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 855 obf: bootstrap.kr.a
class LocationContainerAInstanceImpl {
    // 855 obf: bootstrap.kr.a._iuu
    readonly field_2939: unknown;
    // 855 obf: bootstrap.kr.a._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.kr.a._iuw
    field_2940: { renderModel: { method_91: () => void } } | null;
    // 855 obf: bootstrap.kr.a._iux
    field_2958: number;
    // 855 obf: bootstrap.kr.a.height
    height: number | undefined;
    // 855 obf: bootstrap.kr.a._fte
    field_2118: boolean | undefined;
    // 855 obf: bootstrap.kr.a._hwh
    contourHeights: unknown;
    // 855 obf: bootstrap.kr.a._fru
    field_2137: number;

    // 855 obf: bootstrap.kr.a.<init>
    constructor(
        arg0: {
            // 855 obf: bootstrap._dsz
            field_2094: {
                method_1868: () => unknown;
                method_1873: (
                    arg0: { method_2375: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_1802: (arg0: unknown) => number;
                method_1803: (arg0: unknown) => number;
                method_1981: () => number;
                method_1982: () => number;
            };
            // 855 obf: bootstrap._fru
            field_2137: number;
            // 855 obf: bootstrap.level
            level: unknown;
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
            // 855 obf: bootstrap._dtb
            angle: unknown;
            // 855 obf: bootstrap._zt
            field_2112: unknown;
            // 855 obf: bootstrap._dta
            field_2116: number;
        },
        arg1: unknown
    ) {
        this.field_2939 = arg0;
        this.field_2101 = arg1;
        this.field_2940 = null;
        this.field_2958 = 0;
        this.height = undefined;
        this.field_2118 = undefined;
        this.contourHeights = undefined;
        this.field_2137 = -1;
    }

    // 855 obf: bootstrap.kr.a._iuz
    method_2640(): void {
        if (this.field_2940 !== undefined && this.field_2940 !== null) {
            this.field_2940.renderModel.method_91();
        }
        this.field_2940 = null;
        this.height = undefined;
        this.field_2118 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
