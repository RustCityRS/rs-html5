import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { class_67 } from '../../../../unidentified/class_67';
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

// 780 obf: bootstrap.gf.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// Candidate method: _hw = build
// Candidate method: _ilf = applyRemoveLocation
// Candidate method: _iln = doesRequestMatchLocation
// Candidate method: _ilu = findRequestLocation
// Candidate method: _ilw = findRequestLocationInList
// Candidate method: _iq = destroy

// 780 obf: bootstrap.gf.n
const field_6162: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.field_543) {
        field_6162.push(var2);
    }
}
field_6162.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 780 obf: bootstrap.gf.i
const method_4750 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.field_542 || selector === LODLevel.field_539) {
        return class_67.field_516;
    } else if (selector === LODLevel.LOW) {
        return class_67.field_517;
    } else if (selector === LODLevel.field_541 || selector === LODLevel.field_538) {
        return class_67.field_519;
    } else if (selector === LODLevel.field_540 || selector === LODLevel.HIGH || selector === LODLevel.field_537) {
        return class_67.field_522;
    } else {
        throw new Error('905 ' + arg0);
    }
};
// 780 obf: bootstrap.gf.m
const field_6163 = 0;
// 780 obf: bootstrap.gf.r
const field_6164 = 1;
// 780 obf: bootstrap.gf.b
const field_6165 = 2;
// 780 obf: bootstrap.gf.g
const field_6166 = 3;
// 780 obf: bootstrap.gf.h
let field_6167 = 0;
// 780 obf: bootstrap.gf.q
const field_6168 = 1;
// 780 obf: bootstrap.gf.k
const field_6169 = 3;
// 780 obf: bootstrap.gf.d
const field_6170 = CoordFine();
// 780 obf: bootstrap.gf.f
const field_6171 = new Array<unknown>(PointLightConstants.field_545);
// 780 obf: bootstrap.gf.j
const field_6172 = new Float32Array(3);
// 780 obf: bootstrap.gf.c
const field_6173 = quat4.create();
// 780 obf: bootstrap.gf
export class LocationContainer {
    // 780 obf: bootstrap.gf._csz
    squareX: number | undefined;
    // 780 obf: bootstrap.gf._ctb
    squareZ: number | undefined;
    // 780 obf: bootstrap.gf._ije
    field_3806: number | undefined;
    // 780 obf: bootstrap.gf._ijf
    field_3807: number | undefined;
    // 780 obf: bootstrap.gf._ijg
    field_3808: number | undefined;
    // 780 obf: bootstrap.gf._iji
    field_3809: number | undefined;
    // 780 obf: bootstrap.gf._ijj
    field_3705:
        | {
              field_2585: {
                  method_1972: () => unknown;
                  method_1970: (
                      arg0: { method_2628: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_1916: (arg0: unknown) => number;
                  method_1917: (arg0: unknown) => number;
                  method_1930: () => number;
                  method_1931: () => number;
              };
              field_3444: number;
              level: unknown;
              x: number;
              field_954: number;
              angle: unknown;
              field_1495: unknown;
              field_1498: number;
          }[]
        | undefined;
    // 780 obf: bootstrap.gf._ijk
    field_3810: {
        level: unknown;
        field_1495: unknown;
        field_1498: number;
        angle: unknown;
        field_2586: unknown;
        field_3721: unknown;
        x: number;
        field_954: number;
        field_1397: unknown;
        field_3433: unknown;
        field_3434: unknown;
    }[];
    // 780 obf: bootstrap.gf._bns
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 780 obf: bootstrap.gf._ijl
    field_3811: unknown[];
    // 780 obf: bootstrap.gf._ijm
    field_3812: Location[];
    // 780 obf: bootstrap.gf._ijo
    field_3813: Location[];
    // 780 obf: bootstrap.gf._ijq
    field_3814: unknown[];
    // 780 obf: bootstrap.gf._ijr
    field_3815: {
        method_1100: () => unknown;
        method_3099: () => number;
        method_607: () => void;
        method_1470: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_1978: (arg0: unknown) => unknown; method_1979: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1400: () => number;
        method_1707: () => unknown;
        method_3101: () => void;
    }[];
    // 780 obf: bootstrap.gf._ijs
    field_3816!: {
        field_3705: LocationContainerAInstance[];
        field_3805: undefined;
        field_3803: number;
        field_3804: null;
        field_3795: null;
    }[];
    // 780 obf: bootstrap.gf._ika
    field_3817: number;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: typeof Entity.prototype.method_1100;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._io
    method_1414!: typeof Entity.prototype.method_1414;
    // 780 obf: bootstrap.kf._il
    method_1348!: typeof Entity.prototype.method_1348;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._jb
    method_1430!: typeof Entity.prototype.method_1430;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: unknown) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.gf.<init>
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
        arg9: typeof LocationContainer.prototype.field_3705,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3806 = undefined;
        this.field_3807 = undefined;
        this.field_3808 = undefined;
        this.field_3809 = undefined;
        this.field_3705 = undefined;
        this.field_3810 = new Array<{
            level: unknown;
            field_1495: unknown;
            field_1498: number;
            angle: unknown;
            field_2586: unknown;
            field_3721: unknown;
            x: number;
            field_954: number;
            field_1397: unknown;
            field_3433: unknown;
            field_3434: unknown;
        }>(0);
        this.waterPatches = null;
        this.field_3811 = new Array<unknown>(0);
        this.field_3812 = new Array<Location>(0);
        this.field_3813 = new Array<Location>(0);
        this.field_3814 = new Array<unknown>(0);
        this.field_3815 = new Array<{
            // 780 obf: bootstrap._fqg
            method_1100: () => unknown;

            // 780 obf: bootstrap._foz
            method_3099: () => number;

            // 780 obf: bootstrap._iq
            method_607: () => void;

            // 780 obf: bootstrap._hw
            method_1470: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 780 obf: bootstrap._iyr
                    method_1978: (arg0: number) => unknown;

                    // 780 obf: bootstrap._iys
                    method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 780 obf: bootstrap._fqw
            method_1400: () => number;

            // 780 obf: bootstrap._bzj
            method_1707: () => unknown;

            // 780 obf: bootstrap._dug
            method_3101: () => void;
        }>(0);
        (this.field_3816 as
            | { field_3705: LocationContainerAInstance[]; field_3805: undefined; field_3803: number; field_3804: null; field_3795: null }[]
            | Record<
                  number,
                  {
                      field_3705: LocationContainerAInstance[];
                      field_3805: undefined;
                      field_3803: number;
                      field_3804: null;
                      field_3795: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_6162.length; var1++) {
            this.field_3816[field_6162[var1]] = {
                field_3705: new Array<LocationContainerAInstance>(0),
                field_3805: undefined,
                field_3803: field_6163,
                field_3804: null,
                field_3795: null
            };
        }
        this.field_3817 = LODLevel.field_543;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('906 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1445, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3806 = arg5;
        this.field_3807 = arg6;
        this.field_3808 = arg7;
        this.field_3809 = arg8;
        this.field_3705 = arg9;
        this.waterPatches = arg10;
        this.method_1406(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_3808 - this.field_3806 + 1) * MapConstants.field_937,
                    MapConstants.field_949,
                    (this.field_3809 - this.field_3807 + 1) * MapConstants.field_937
                ])
            )
        );
        this.method_3493();
    }

    // 780 obf: bootstrap.gf._ikb
    method_3485(): number | undefined {
        return this.field_3806;
    }

    // 780 obf: bootstrap.gf._ikc
    method_3486(): number | undefined {
        return this.field_3807;
    }

    // 780 obf: bootstrap.gf._ikd
    method_1527(): number {
        return (this.field_3808! - this.field_3806!) * MapConstants.field_937;
    }

    // 780 obf: bootstrap.gf._ikf
    method_3492(): boolean {
        return this.field_3817 === LODLevel.field_537;
    }

    // 780 obf: bootstrap.gf._ikh
    method_3493(): void {
        const var1 = (this.method_1398() as { method_1436: () => unknown }).method_1436();
        for (let var2 = 0; var2 < this.field_3705!.length; var2++) {
            const var3 = this.field_3705![var2];
            if (!this.method_3494(var3)) {
                continue;
            }
            if (var3.field_2585.method_1972()) {
                (this.field_3810.push as ((arg0: typeof var3) => number) & typeof this.field_3810.push)(var3);
                continue;
            }
            const var4 = (this.method_3495 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_3495)(var3, var1);
            var3.field_3444 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.field_2585.method_1970 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.field_2585.method_1970>) &
                        typeof var3.field_2585.method_1970
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.field_948 + var3.x,
                    this.squareZ! * MapConstants.field_948 + var3.field_954,
                    var3.angle
                )
            );
            this.field_3816[var4].field_3705.push(var5);
        }
        this.field_3705 = undefined;
    }

    // 780 obf: bootstrap.gf._iki
    method_3494(arg0?: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap._bnf
        field_954: number;
        // 780 obf: bootstrap._dts
        field_2585: {
            method_1972: () => unknown;
            method_1970: (
                arg0: { method_2628: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_1916: (arg0: unknown) => number;
            method_1917: (arg0: unknown) => number;
            method_1930: () => number;
            method_1931: () => number;
        };
        // 780 obf: bootstrap._zs
        field_1495: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.field_3806! || arg0.x > this.field_3808!) {
            return false;
        }
        if (arg0.field_954 < this.field_3807! || arg0.field_954 > this.field_3809!) {
            return false;
        }
        if (arg0.field_2585 === null) {
            throw new Error('907 ' + arg0.field_1495 + '907 ' + this.squareX + '907 ' + this.squareZ);
        }
        return true;
    }

    // 780 obf: bootstrap.gf._ikj
    method_3495(
        arg0: {
            // 780 obf: bootstrap._dts
            field_2585: {
                method_1916: (arg0: unknown) => number;
                method_1917: (arg0: unknown) => number;
                method_1930: () => number;
                method_1931: () => number;
            };
            // 780 obf: bootstrap._dtv
            angle: unknown;
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
            // 780 obf: bootstrap.level
            level: unknown;
            // 780 obf: bootstrap._dtu
            field_1498: number;
        },
        arg1: {
            // 780 obf: bootstrap._gyw
            method_2628: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.field_2585.method_1916(arg0.angle);
        const var2 = arg0.field_2585.method_1917(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.field_948) {
            var5 = MapConstants.field_948 - 1;
        }
        let var6 = arg0.field_954 - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.field_954 + var2 + 1;
        if (var7 >= MapConstants.field_948) {
            var7 = MapConstants.field_948 - 1;
        }
        _ikk: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.method_2628(
                    arg0.level,
                    this.squareX! * MapConstants.field_948 + var8,
                    this.squareZ! * MapConstants.field_948 + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.field_3091) === 0) {
                    var3 = false;
                    break _ikk;
                }
            }
        }
        return this.getLODForDistance(arg0, var3);
    }

    // 780 obf: bootstrap.gf._hw
    method_1470(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap._iyr
            method_1978: (arg0: number) => unknown;

            // 780 obf: bootstrap._iys
            method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1400();
        const var2 = this.method_1402();
        for (let var3 = 0; var3 < field_6162.length; var3++) {
            const var4 = field_6162[var3];
            if (var2 <= var4) {
                if (!this.method_3500(arg1, arg4, arg5, this.field_3816[var4], method_4750(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_3501(this.field_3816[var4], var4);
                if (this.field_3817 < var4) {
                    this.field_3817 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.field_537) {
            if (!this.method_3496(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_3498(this.field_3813, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_3498(this.field_3814 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_3497(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1401(var2);
            this.field_3817 = var2;
            for (let var6 = 0; var6 < field_6162.length; var6++) {
                const var7 = field_6162[var6];
                this.method_3499(arg0, this.field_3816[var7], var7, var2);
            }
            const var8 = this.method_1100();
            const var9 = this.method_1398();
            if (var2 === LODLevel.field_537) {
                for (let var10 = 0; var10 < this.field_3815.length; var10++) {
                    const var11 = this.field_3815[var10].method_1100() as {
                        // 780 obf: bootstrap._grq
                        method_1540: () => unknown;

                        // 780 obf: bootstrap._dpd
                        method_1529: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 780 obf: bootstrap._gru
                        method_1488: () => void;
                    };
                    if (!var11.method_1540()) {
                        (
                            var8 as {
                                method_1092: (arg0: {
                                    // 780 obf: bootstrap._grq
                                    method_1540: () => unknown;

                                    // 780 obf: bootstrap._dpd
                                    method_1529: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 780 obf: bootstrap._gru
                                    method_1488: () => void;
                                }) => void;
                            }
                        ).method_1092(var11);
                        var11.method_1529(arg0, (var9 as { method_3515: () => unknown }).method_3515(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_3815.length; var12++) {
                    const var13 = this.field_3815[var12].method_1100() as {
                        // 780 obf: bootstrap._grq
                        method_1540: () => unknown;

                        // 780 obf: bootstrap._dpd
                        method_1529: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 780 obf: bootstrap._gru
                        method_1488: () => void;
                    };
                    if (var13.method_1540()) {
                        var13.method_1488();
                    }
                }
            }
            (this.method_1100() as { method_1532: (arg0: boolean) => void }).method_1532(true);
        }
    }

    // 780 obf: bootstrap.gf._ikq
    method_3496(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 780 obf: bootstrap._iyr
            method_1978: (arg0: number) => unknown;

            // 780 obf: bootstrap._iys
            method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_3815.length; var2++) {
            const var3 = this.field_3815[var2];
            var3.method_1470(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_1978: (arg0: unknown) => unknown; method_1979: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1400() !== LODLevel.field_537) {
                var1 = false;
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.gf._iks
    method_3497(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 780 obf: bootstrap._iyr
            method_1978: (arg0: number) => unknown;

            // 780 obf: bootstrap._iys
            method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_3497(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 780 obf: bootstrap._iyr
            method_1978: (arg0: number) => unknown;

            // 780 obf: bootstrap._iys
            method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_3812.length === 0 && this.field_3810.length > 0) {
            for (let var1 = 0; var1 < this.field_3810.length; var1++) {
                const var2 = this.field_3810[var1];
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
                    this.method_1398(),
                    var2.level as number,
                    var2.field_1495,
                    var2.field_1498,
                    var2.angle,
                    var2.field_2586,
                    !var2.field_3721,
                    this.squareX! * MapConstants.field_948 + var2.x,
                    this.squareZ! * MapConstants.field_948 + var2.field_954,
                    var2.x - this.field_3806!,
                    var2.field_954 - this.field_3807!,
                    var2.field_1397,
                    undefined,
                    var2.field_3433,
                    var2.field_3434
                );
                var3.method_1537(var4);
                this.field_3812.push(var4);
                (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var3);
                var4.method_1403(LODLevel.field_537);
            }
        }
        return this.method_3498(this.field_3812, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 780 obf: bootstrap.gf._iku
    method_3498(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.method_1470 as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.method_1470>) &
                    typeof var3.method_1470
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1400() !== LODLevel.field_537) {
                var1 = false;
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.gf._ikv
    getLODForDistance(
        arg0: {
            // 780 obf: bootstrap._dts
            field_2585: {
                method_1930: () => number;
                method_1931: () => number;
                method_1916: (arg0: number) => number;
                method_1917: (arg0: number) => number;
            };
            // 780 obf: bootstrap._dtu
            field_1498: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.field_2585.method_1930();
        const var3 = arg0.field_2585.method_1931();
        const var4 = arg0.field_1498;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.field_2587) {
            var1 = LODLevel.field_537;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.field_2588) {
            var1 = LODLevel.field_537;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.field_537;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.field_1533) {
            var1 = LODLevel.field_537;
        } else {
            const var5 = arg0.field_2585.method_1916(0) * arg0.field_2585.method_1917(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.field_538;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.field_538;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.field_537;
        }
        return var1;
    }

    // 780 obf: bootstrap.gf._ikw
    method_3499(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._ijy
            field_3795: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_3795 !== null) {
            for (let var1 = 0; var1 < arg1.field_3795.length; var1++) {
                arg1.field_3795[var1].method_1401(arg3);
            }
            if (arg3 === LODLevel.field_537) {
                for (let var2 = 0; var2 < arg1.field_3795.length; var2++) {
                    arg1.field_3795[var2].method_3475();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_3795.length; var3++) {
                    arg1.field_3795[var3].method_3476();
                }
            }
        }
    }

    // 780 obf: bootstrap.gf._iky
    method_3500(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._iyr
            method_1978: (arg0: number) => unknown;

            // 780 obf: bootstrap._iys
            method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 780 obf: bootstrap._ijj
            field_3705: LocationContainerAInstance[];
            // 780 obf: bootstrap._ijy
            field_3795: unknown;
            // 780 obf: bootstrap._ijv
            field_3803: number;
            // 780 obf: bootstrap._ijx
            field_3804: null | undefined;
            // 780 obf: bootstrap._iju
            field_3805?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_3500(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._iyr
            method_1978: (arg0: number) => unknown;

            // 780 obf: bootstrap._iys
            method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 780 obf: bootstrap._ijj
            field_3705: LocationContainerAInstance[];
            // 780 obf: bootstrap._ijy
            field_3795: unknown;
            // 780 obf: bootstrap._ijv
            field_3803: number;
            // 780 obf: bootstrap._ijx
            field_3804: null | undefined;
            // 780 obf: bootstrap._iju
            field_3805?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 780 obf: bootstrap._ijy
            field_3795: unknown;
            // 780 obf: bootstrap._myy
            field_3796: unknown[];
        };

        if (arg3.field_3705.length === 0) {
            return true;
        }
        const var2 = this.method_1398();
        if (arg3.field_3795 === null) {
            if ((this.method_1398() as { method_1512: () => unknown }).method_1512() === BuildMode.field_959) {
                const var3: {
                    // 780 obf: bootstrap._iid
                    method_3489: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 780 obf: bootstrap._iie
                    method_3490: (arg0: string) => void;

                    // 780 obf: bootstrap._iia
                    method_3491: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_3516: () => {
                            // 780 obf: bootstrap._iid
                            method_3489: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 780 obf: bootstrap._iie
                            method_3490: (arg0: string) => void;

                            // 780 obf: bootstrap._iia
                            method_3491: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_3516();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_3806 + '_' + this.field_3807;
                if (arg3.field_3803 === field_6163 && field_6167 < field_6169) {
                    field_6167++;
                    var3.method_3489(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_3804 = arg1 as null | undefined;
                            arg3.field_3803 = field_6166;
                            field_6167--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_3804 = undefined;
                            arg3.field_3803 = field_6165;
                            field_6167--;
                        }
                    );
                    arg3.field_3803 = field_6164;
                }
                if (arg3.field_3804 === null) {
                    return false;
                }
                if (arg3.field_3803 === field_6166) {
                    try {
                        arg3.field_3805 = new (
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
                        )(arg4, arg5, arg0, this, arg3.field_3705, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_3805.method_1868 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_1868>) &
                                typeof arg3.field_3805.method_1868
                        )(arg3.field_3804);
                        arg3.field_3805.method_1872(AssetJobResult.field_2530, var1);
                    } catch ($ex) {
                        arg3.field_3805 = undefined;
                        arg3.field_3804 = undefined;
                        arg3.field_3803 = field_6165;
                        var3.method_3490(var4);
                    }
                }
            }
            if (arg3.field_3805 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { method_1438: () => unknown }).method_1438();
                const var7 = (var2 as { method_1436: () => unknown }).method_1436();
                let var8 = true;
                let var9 = true;
                _ila: for (let var10 = 0; var10 < arg3.field_3705.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_3705[var10];
                    const var12 = var11.field_3799;
                    if (var11.field_3800 === null) {
                        const var13 = (
                            var12 as {
                                field_2585: {
                                    method_1977: (
                                        arg0: {
                                            // 780 obf: bootstrap._iyr
                                            method_1978: (arg0: number) => unknown;

                                            // 780 obf: bootstrap._iys
                                            method_1979: (arg0: BuildCombinedLocationMain | undefined) => void;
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
                        ).field_2585.method_1977(
                            arg2,
                            var5,
                            (var12 as { field_1498: unknown }).field_1498,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2586: unknown }).field_2586,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_3800 as { renderModel: { method_582: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { method_574: () => void } }).renderModel.method_574();
                                var11.field_2956 = (
                                    var13 as typeof var13 & { renderModel: { method_1058: () => { method_1020: () => number[] } } }
                                ).renderModel
                                    .method_1058()
                                    .method_1020()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_1978(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.field_948 + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.field_948 + (var12 as { field_954: number }).field_954;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { method_1437: (arg0: number, arg1: number) => unknown }).method_1437(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                field_2585: {
                                    method_1968: (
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
                        ).field_2585.method_1968(
                            (var12 as { field_2585: unknown }).field_2585,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3721: unknown }).field_3721
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { field_2585: { method_1928: () => unknown } }).field_2585.method_1928();
                    if (var11.field_3429 === undefined) {
                        if (var18 === HillChange.field_1023 || var18 === HillChange.field_1024 || var18 === HillChange.field_1025) {
                            var11.field_3429 = (
                                var12 as {
                                    field_2585: {
                                        method_1967: (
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
                            ).field_2585.method_1967(
                                (var12 as { field_2585: unknown }).field_2585,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_3721: unknown }).field_3721
                            ) as boolean | undefined;
                        } else {
                            var11.field_3429 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_3429 === false && var18 !== HillChange.field_1022) {
                        var11.contourHeights = (
                            var12 as {
                                field_2585: {
                                    method_1969: (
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
                        ).field_2585.method_1969(
                            (var12 as { field_2585: unknown }).field_2585,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3721: unknown }).field_3721
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_1978(arg4)) {
                    return false;
                }
                arg3.field_3805 = new (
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
                    arg3.field_3705,
                    this.squareX,
                    this.squareZ,
                    (this.method_1398() as { method_1512: () => unknown }).method_1512() === BuildMode.field_959
                );
                arg2.method_1979(arg3.field_3805);
                if (arg3.field_3805.method_1139()) {
                    arg3.field_3805 = undefined;
                    return false;
                }
            }
            if (!arg3.field_3805.method_1139()) {
                return false;
            }
            if (!arg3.field_3805.method_1865()) {
                arg3.field_3805 = undefined;
                return false;
            }
            const var19 = arg3.field_3805.method_3487();
            if (var19 !== undefined) {
                const var20: {
                    // 780 obf: bootstrap._iid
                    method_3489: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 780 obf: bootstrap._iie
                    method_3490: (arg0: string) => void;

                    // 780 obf: bootstrap._iia
                    method_3491: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_3516: () => {
                            // 780 obf: bootstrap._iid
                            method_3489: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 780 obf: bootstrap._iie
                            method_3490: (arg0: string) => void;

                            // 780 obf: bootstrap._iia
                            method_3491: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_3516();
                var20.method_3491(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_3806 + '_' + this.field_3807,
                    var19.getData()
                );
            }
            var1 = arg3.field_3805.method_1864() as {
                // 780 obf: bootstrap._ijy
                field_3795: unknown;
                // 780 obf: bootstrap._myy
                field_3796: unknown[];
            };
            arg3.field_3795 = var1.field_3795;
            for (let var21 = 0; var21 < var1.field_3796.length; var21++) {
                this.field_3815.push(
                    var1.field_3796[var21] as {
                        method_1100: () => unknown;
                        method_3099: () => number;
                        method_607: () => void;
                        method_1470: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_1978: (arg0: unknown) => unknown; method_1979: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1400: () => number;
                        method_1707: () => unknown;
                        method_3101: () => void;
                    }
                );
            }
            arg3.field_3805 = undefined;
            for (let var22 = 0; var22 < arg3.field_3705.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_3705[var22];
                var23.method_3514();
            }
            arg3.field_3804 = undefined;
        }
        return true;
    }

    // 780 obf: bootstrap.gf._iq
    method_607(): void {
        for (let var1 = field_6162.length - 1; var1 >= 0; var1--) {
            this.method_3501(this.field_3816[field_6162[var1]], var1);
        }
        this.method_3502(this.field_3812);
        this.method_3502(this.field_3813);
        this.method_3502(this.field_3814 as Location[]);
        this.method_1401(LODLevel.field_543);
        this.field_3817 = LODLevel.field_543;
    }

    // 780 obf: bootstrap.gf._ilc
    method_3501(
        arg0: {
            // 780 obf: bootstrap._ijy
            field_3795: { method_607: () => void; method_1100: () => unknown }[] | null;
            // 780 obf: bootstrap._iju
            field_3805?: { cancel: () => void } | undefined;
            // 780 obf: bootstrap._ijx
            field_3804: null;
            // 780 obf: bootstrap._ijv
            field_3803: number;
        },
        arg1: number
    ): void {
        if (arg0.field_3795 !== null) {
            for (let var1 = 0; var1 < arg0.field_3795.length; var1++) {
                const var2 = arg0.field_3795[var1];
                var2.method_607();
                (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1100());
            }
            arg0.field_3795 = null;
        }
        for (let var3 = 0; var3 < this.field_3815.length; var3++) {
            if (this.field_3815[var3].method_3099() === arg1) {
                this.field_3815[var3].method_607();
                this.field_3815.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_3805 !== undefined) {
            arg0.field_3805.cancel();
            arg0.field_3805 = undefined;
        }
        arg0.field_3804 = null;
        arg0.field_3803 = field_6163;
    }

    // 780 obf: bootstrap.gf._ild
    method_3502(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].method_607();
        }
        arg0.length = 0;
    }

    // 780 obf: bootstrap.gf._ile
    method_1502(
        arg0: {
            // 780 obf: bootstrap._pev
            method_1499: () => unknown;

            // 780 obf: bootstrap._bad
            getType: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => number;

            // 780 obf: bootstrap._pes
            method_1495: () => number;

            // 780 obf: bootstrap._pet
            method_1498: (arg0: number) => void;

            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;

            // 780 obf: bootstrap._fow
            method_1496: () => unknown;
        },
        arg1?: unknown
    ): {} | null;
    method_1502(
        this: LocationContainer,
        arg0: {
            // 780 obf: bootstrap._pev
            method_1499: () => unknown;

            // 780 obf: bootstrap._bad
            getType: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => number;

            // 780 obf: bootstrap._pes
            method_1495: () => number;

            // 780 obf: bootstrap._pet
            method_1498: (arg0: number) => void;

            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;

            // 780 obf: bootstrap._fow
            method_1496: () => unknown;
        },
        arg1?: unknown
    ): {} | null {
        if (arg0.method_1499() === undefined) {
            const var1 = this.method_3506(arg0);
            if (var1 !== undefined) {
                if ((var1 as typeof var1 & { method_3096: () => unknown }).method_3096()) {
                    this.method_3503(arg0, null, false);
                    return var1;
                }
            }
        }
        this.method_3503(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.method_1494();
        const var5 = arg0.method_1495();
        arg0.method_1498(-1);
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
            this.method_1398(),
            arg0.method_1394() as number,
            var3,
            arg0.method_1497(),
            arg0.method_1496(),
            arg0.method_1497() === LocShape.field_1513,
            false,
            var4,
            var5,
            (var4 % MapConstants.field_948) - this.field_3806!,
            (var5 % MapConstants.field_948) - this.field_3807!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.method_1499()
        );
        var2.method_1537(var6);
        this.field_3813.push(var6);
        (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var2);
        var6.method_1403(LODLevel.field_537);
        this.method_1405(1);
        return var6;
    }

    // 780 obf: bootstrap.gf._ilf
    method_1503(
        arg0: {
            // 780 obf: bootstrap._bad
            getType: () => number;

            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => unknown;

            // 780 obf: bootstrap._pes
            method_1495: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_3503(arg0, arg1, true);
        if (this.method_3503(arg0, arg1, false)) {
            return;
        } else {
            this.method_3504(arg0);
        }
    }

    // 780 obf: bootstrap.gf._ilg
    method_3503(
        arg0: {
            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => unknown;

            // 780 obf: bootstrap._pes
            method_1495: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_3813.length; var1++) {
            const var2 = this.field_3813[var1];
            if (var2 !== arg1 && this.method_3508(arg0, var2)) {
                if (arg2 && !var2.method_3100()) {
                    continue;
                }
                var2.method_607();
                (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1100());
                this.field_3813.splice(var1, 1);
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.gf._ilh
    method_3504(arg0: {
        // 780 obf: bootstrap._bad
        getType: () => number;

        // 780 obf: bootstrap._fqn
        method_1394: () => unknown;

        // 780 obf: bootstrap._per
        method_1494: () => unknown;

        // 780 obf: bootstrap._pes
        method_1495: () => unknown;

        // 780 obf: bootstrap._fox
        method_1497: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1100: () => unknown;
                  method_3099: () => number;
                  method_607: () => void;
                  method_1470: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_1978: (arg0: unknown) => unknown; method_1979: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1400: () => number;
                  method_1707: () => unknown;
                  method_3101: () => void;
              };
        for (let var3 = 0; var3 < this.field_3812.length; var3++) {
            var2 = this.field_3812[var3];
            if (!var2.method_1707() && (var1 === -1 || var1 === var2.getID()) && this.method_3508(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_3814.length; var4++) {
            var2 = this.field_3814[var4] as Location;
            if (!var2.method_1707() && (var1 === -1 || var1 === var2.getID()) && this.method_3508(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_3815.length; var5++) {
            var2 = this.field_3815[var5];
            if (!var2.method_1707() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.method_3508 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_3508)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_6162.length - 1; var6 >= 0; var6--) {
            if (this.method_3505(arg0, this.field_3816[field_6162[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.gf._ili
    method_3505(
        arg0: {
            // 780 obf: bootstrap._bad
            getType: () => unknown;

            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => unknown;

            // 780 obf: bootstrap._pes
            method_1495: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;
        },
        arg1: {
            // 780 obf: bootstrap._ijy
            field_3795: { method_3471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_3795 !== null) {
            for (let var1 = 0; var1 < arg1.field_3795.length; var1++) {
                const var2 = arg1.field_3795[var1].method_3471(
                    arg0.getType(),
                    arg0.method_1394(),
                    arg0.method_1494(),
                    arg0.method_1495(),
                    arg0.method_1497()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 780 obf: bootstrap.gf._ilk
    method_3506(arg0: {
        // 780 obf: bootstrap._bad
        getType: () => unknown;

        // 780 obf: bootstrap._fqn
        method_1394: () => unknown;

        // 780 obf: bootstrap._per
        method_1494: () => unknown;

        // 780 obf: bootstrap._pes
        method_1495: () => unknown;

        // 780 obf: bootstrap._fox
        method_1497: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1100: () => unknown;
                  method_3099: () => number;
                  method_607: () => void;
                  method_1470: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_1978: (arg0: unknown) => unknown; method_1979: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1400: () => number;
                  method_1707: () => unknown;
                  method_3101: () => void;
              };
        for (let var3 = 0; var3 < this.field_3812.length; var3++) {
            var2 = this.field_3812[var3];
            if (var2.method_1707() && var1 === var2.getID() && this.method_3508(arg0, var2)) {
                var2.method_3101();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_3814.length; var4++) {
            var2 = this.field_3814[var4] as Location;
            if (var2.method_1707() && var1 === var2.getID() && this.method_3508(arg0, var2)) {
                var2.method_3101();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_3815.length; var5++) {
            var2 = this.field_3815[var5];
            if (var2.method_1707() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.method_3508 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_3508)(arg0, var2)) {
                var2.method_3101();
                return var2;
            }
        }
        for (let var6 = field_6162.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_3507(arg0, this.field_3816[field_6162[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.gf._ilm
    method_3507(
        arg0: {
            // 780 obf: bootstrap._bad
            getType: () => unknown;

            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => unknown;

            // 780 obf: bootstrap._pes
            method_1495: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;
        },
        arg1: {
            // 780 obf: bootstrap._ijy
            field_3795: { method_3472: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_3795 !== null) {
            for (let var1 = 0; var1 < arg1.field_3795.length; var1++) {
                const var2 = arg1.field_3795[var1].method_3472(
                    arg0.getType(),
                    arg0.method_1394(),
                    arg0.method_1494(),
                    arg0.method_1495(),
                    arg0.method_1497()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.gf._iln
    method_3508(
        arg0: {
            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => unknown;

            // 780 obf: bootstrap._pes
            method_1495: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.method_3095();
        return (
            arg0.method_1394() === arg1.method_1394() &&
            arg0.method_1494() === var1.x &&
            arg0.method_1495() === var1.field_954 &&
            arg0.method_1497() === arg1.method_1497()
        );
    }

    // 780 obf: bootstrap.gf._ilp
    method_1528(
        arg0: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        },
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        }
    ): void {
        this.method_3509(arg0, arg1);
        for (let var1 = field_6162.length - 1; var1 >= 0; var1--) {
            this.method_3510(arg0, arg1, this.field_3816[field_6162[var1]]);
        }
    }

    // 780 obf: bootstrap.gf._ilq
    method_3509(
        arg0: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        },
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_3813.length; var1++) {
            const var2 = this.field_3813[var1];
            (var2.method_1100() as { method_46: (arg0: Float32Array<ArrayBuffer>) => void }).method_46(field_6172);
            if (field_6172[0] >= arg0.field_953[0] && field_6172[0] <= arg1.field_953[0] && field_6172[2] >= arg0.field_953[2] && field_6172[2] <= arg1.field_953[2]) {
                var2.method_607();
                (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1100());
                this.field_3813.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_3815.length; var3++) {
            const var4 = this.field_3815[var3];
            if (!var4.method_1707()) {
                continue;
            }
            (var4.method_1100() as { method_46: (arg0: Float32Array<ArrayBuffer>) => void }).method_46(field_6172);
            if (field_6172[0] >= arg0.field_953[0] && field_6172[0] <= arg1.field_953[0] && field_6172[2] >= arg0.field_953[2] && field_6172[2] <= arg1.field_953[2]) {
                var4.method_3101();
            }
        }
    }

    // 780 obf: bootstrap.gf._ilr
    method_3510(
        arg0: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        },
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        },
        arg2: {
            // 780 obf: bootstrap._ijy
            field_3795: { method_3473: (arg0: { field_953: unknown }, arg1: { field_953: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_3795 !== null) {
            for (let var1 = 0; var1 < arg2.field_3795.length; var1++) {
                arg2.field_3795[var1].method_3473(arg0, arg1);
            }
        }
    }

    // 780 obf: bootstrap.gf._ils
    method_1504(arg0: {
        // 780 obf: bootstrap._nah
        method_1484: () => unknown;

        // 780 obf: bootstrap._pew
        method_1500: () => number;

        // 780 obf: bootstrap._pet
        method_1498: (arg0: unknown) => void;

        // 780 obf: bootstrap._pev
        method_1499: () => unknown;

        // 780 obf: bootstrap._bad
        getType: () => unknown;

        // 780 obf: bootstrap._per
        method_1494: () => number;

        // 780 obf: bootstrap._pes
        method_1495: () => number;

        // 780 obf: bootstrap._fqn
        method_1394: () => unknown;

        // 780 obf: bootstrap._fox
        method_1497: () => unknown;

        // 780 obf: bootstrap._fow
        method_1496: () => unknown;
    }): boolean {
        const var1 = this.method_3450(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.method_3096()) {
            var1.method_2948(arg0.method_1484(), arg0.method_1500());
        } else {
            arg0.method_1498(var1.getID());
            const var2 = this.method_1502(arg0);
            if (!(var2 as { method_3096: () => unknown }).method_3096()) {
                throw new Error('908 ');
            }
            (var2 as { method_2948: (arg0: unknown, arg1: number) => void }).method_2948(arg0.method_1484(), arg0.method_1500());
        }
        return true;
    }

    // 780 obf: bootstrap.gf._ilu
    method_3450(arg0: {
        // 780 obf: bootstrap._fqn
        method_1394: () => unknown;

        // 780 obf: bootstrap._per
        method_1494: () => unknown;

        // 780 obf: bootstrap._pes
        method_1495: () => unknown;

        // 780 obf: bootstrap._fox
        method_1497: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.method_3511(this.field_3812, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_3511(this.field_3813, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_3511(this.field_3814 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (this.method_3511 as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) & typeof this.method_3511)(
            this.field_3815,
            arg0
        );
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_6162.length - 1; var2 >= 0; var2--) {
            var1 = this.method_3512(this.field_3816[field_6162[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 780 obf: bootstrap.gf._ilw
    method_3511(
        arg0: Location[],
        arg1: {
            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => unknown;

            // 780 obf: bootstrap._pes
            method_1495: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.method_3508(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 780 obf: bootstrap.gf._ilx
    method_3512(
        arg0: {
            // 780 obf: bootstrap._ijy
            field_3795: { method_3474: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;

            // 780 obf: bootstrap._per
            method_1494: () => unknown;

            // 780 obf: bootstrap._pes
            method_1495: () => unknown;

            // 780 obf: bootstrap._fox
            method_1497: () => unknown;
        }
    ): unknown {
        if (arg0.field_3795 !== null) {
            for (let var1 = 0; var1 < arg0.field_3795.length; var1++) {
                const var2 = arg0.field_3795[var1].method_3474(
                    arg1.method_1394(),
                    arg1.method_1494(),
                    arg1.method_1495(),
                    arg1.method_1497()
                );
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 780 obf: bootstrap.gf._ily
    method_3107(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.field_949;
        const var2 = arg0[2] - this.squareZ! * MapConstants.field_949;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_6172[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_6172[1] = 0;
            field_6172[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.method_38(quat4.method_959(this.waterPatches![var3].rotation, field_6173), field_6172);
            if (Math.abs(field_6172[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_6172[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 780 obf: bootstrap.gf._ilz
    method_3513(): void {
        const var1 = (this.method_1398() as { method_1438: () => unknown }).method_1438();
        for (let var2 = 0; var2 < field_6162.length; var2++) {
            const var3 = this.field_3816[field_6162[var2]];
            if (var3.field_3795 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_3705.length; var4++) {
                const var5 = var3.field_3705[var4];
                const var6 = var5.field_3799;
                const var7 = this.squareX! * MapConstants.field_948 + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.field_948 + (var6 as { field_954: number }).field_954;
                if ((var6 as { field_2585: { method_1939: (arg0: unknown, arg1: boolean) => unknown } }).field_2585.method_1939((var6 as { field_1498: unknown }).field_1498, !(var6 as { field_3721: unknown }).field_3721)) {
                    (
                        var1 as {
                            method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_3109(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { field_2585: { method_1916: (arg0: unknown) => unknown } }).field_2585.method_1916(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2585: { method_1917: (arg0: unknown) => unknown } }).field_2585.method_1917(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2585: { method_1938: (arg0: unknown) => number } }).field_2585.method_1938(
                            (var6 as { field_1498: unknown }).field_1498
                        ) === 0
                            ? var5.field_2956
                            : (var6 as { field_2585: { method_1938: (arg0: unknown) => unknown } }).field_2585.method_1938(
                                  (var6 as { field_1498: unknown }).field_1498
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 780 obf: bootstrap.gf.a
class LocationContainerAInstanceImpl {
    // 780 obf: bootstrap.gf.a._ikl
    readonly field_3799: unknown;
    // 780 obf: bootstrap.gf.a._fon
    field_1397: unknown;
    // 780 obf: bootstrap.gf.a._ikn
    field_3800: { renderModel: { method_582: () => void } } | null;
    // 780 obf: bootstrap.gf.a._iko
    field_2956: number;
    // 780 obf: bootstrap.gf.a.height
    height: number | undefined;
    // 780 obf: bootstrap.gf.a._fph
    field_3429: boolean | undefined;
    // 780 obf: bootstrap.gf.a._hlv
    contourHeights: unknown;
    // 780 obf: bootstrap.gf.a._fny
    field_3444: number;

    // 780 obf: bootstrap.gf.a.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap._dts
            field_2585: {
                method_1972: () => unknown;
                method_1970: (
                    arg0: { method_2628: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_1916: (arg0: unknown) => number;
                method_1917: (arg0: unknown) => number;
                method_1930: () => number;
                method_1931: () => number;
            };
            // 780 obf: bootstrap._fny
            field_3444: number;
            // 780 obf: bootstrap.level
            level: unknown;
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
            // 780 obf: bootstrap._dtv
            angle: unknown;
            // 780 obf: bootstrap._zs
            field_1495: unknown;
            // 780 obf: bootstrap._dtu
            field_1498: number;
        },
        arg1: unknown
    ) {
        this.field_3799 = arg0;
        this.field_1397 = arg1;
        this.field_3800 = null;
        this.field_2956 = 0;
        this.height = undefined;
        this.field_3429 = undefined;
        this.contourHeights = undefined;
        this.field_3444 = -1;
    }

    // 780 obf: bootstrap.gf.a._ikp
    method_3514(): void {
        if (this.field_3800 !== undefined && this.field_3800 !== null) {
            this.field_3800.renderModel.method_582();
        }
        this.field_3800 = null;
        this.height = undefined;
        this.field_3429 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
