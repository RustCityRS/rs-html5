import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { class_82 } from '../../../../unidentified/class_82';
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

// 789 obf: bootstrap.cax.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// Candidate method: _ic = build
// Candidate method: _imk = getLODForDistance
// Candidate method: _imw = applyRemoveLocation
// Candidate method: _ine = doesRequestMatchLocation
// Candidate method: _inn = findRequestLocation
// Candidate method: _ino = findRequestLocationInList
// Candidate method: _jc = destroy

// 789 obf: bootstrap.cax.n
const field_6103: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.field_1405) {
        field_6103.push(var2);
    }
}
field_6103.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 789 obf: bootstrap.cax.i
const method_4768 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.field_1404 || selector === LODLevel.field_1100) {
        return class_82.field_1567;
    } else if (selector === LODLevel.LOW) {
        return class_82.field_1568;
    } else if (selector === LODLevel.field_1403 || selector === LODLevel.field_213) {
        return class_82.field_1570;
    } else if (selector === LODLevel.field_1402 || selector === LODLevel.HIGH || selector === LODLevel.field_741) {
        return class_82.field_1573;
    } else {
        throw new Error('719 ' + arg0);
    }
};
// 789 obf: bootstrap.cax.m
const field_6104 = 0;
// 789 obf: bootstrap.cax.s
const field_6105 = 1;
// 789 obf: bootstrap.cax.b
const field_6106 = 2;
// 789 obf: bootstrap.cax.g
const field_6107 = 3;
// 789 obf: bootstrap.cax.h
let field_6108 = 0;
// 789 obf: bootstrap.cax.r
const field_6109 = 1;
// 789 obf: bootstrap.cax.k
const field_6110 = 3;
// 789 obf: bootstrap.cax.d
const field_6111 = CoordFine();
// 789 obf: bootstrap.cax.f
const field_6112 = new Array<unknown>(PointLightConstants.field_631);
// 789 obf: bootstrap.cax.j
const field_6113 = new Float32Array(3);
// 789 obf: bootstrap.cax.c
const field_6114 = quat4.create();
// 789 obf: bootstrap.cax
export class LocationContainer {
    // 789 obf: bootstrap.cax._ctn
    squareX: number | undefined;
    // 789 obf: bootstrap.cax._ctp
    squareZ: number | undefined;
    // 789 obf: bootstrap.cax._ikm
    field_3686: number | undefined;
    // 789 obf: bootstrap.cax._ikn
    field_3687: number | undefined;
    // 789 obf: bootstrap.cax._iko
    field_3688: number | undefined;
    // 789 obf: bootstrap.cax._ikq
    field_3689: number | undefined;
    // 789 obf: bootstrap.cax._ikr
    field_3564:
        | {
              field_2010: {
                  method_2739: () => unknown;
                  method_2737: (
                      arg0: { method_1685: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_1940: (arg0: unknown) => number;
                  method_1941: (arg0: unknown) => number;
                  method_2703: () => number;
                  method_2704: () => number;
              };
              field_3661: number;
              level: unknown;
              x: number;
              field_118: number;
              angle: unknown;
              field_2516: unknown;
              field_2011: number;
          }[]
        | undefined;
    // 789 obf: bootstrap.cax._ikt
    field_3690: {
        level: unknown;
        field_2516: unknown;
        field_2011: number;
        angle: unknown;
        field_3115: unknown;
        field_3561: unknown;
        x: number;
        field_118: number;
        field_1411: unknown;
        field_3563: unknown;
        field_3562: unknown;
    }[];
    // 789 obf: bootstrap.cax._bnh
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 789 obf: bootstrap.cax._ikv
    field_3691: unknown[];
    // 789 obf: bootstrap.cax._ikw
    field_3692: Location[];
    // 789 obf: bootstrap.cax._iky
    field_2213: Location[];
    // 789 obf: bootstrap.cax._ila
    field_3693: unknown[];
    // 789 obf: bootstrap.cax._ilb
    field_3694: {
        method_1266: () => unknown;
        method_3300: () => number;
        method_135: () => void;
        method_1537: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_2742: (arg0: unknown) => unknown; method_2743: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1399: () => number;
        method_2578: () => unknown;
        method_2880: () => void;
    }[];
    // 789 obf: bootstrap.cax._ilc
    field_3695!: {
        field_3564: LocationContainerAInstance[];
        field_3685: undefined;
        field_3683: number;
        field_3684: null;
        field_3675: null;
    }[];
    // 789 obf: bootstrap.cax._ili
    field_3696: number;
    // 789 obf: bootstrap.lc._fsp
    method_1266!: typeof Entity.prototype.method_1266;
    // 789 obf: bootstrap.lc._fsr
    method_435!: typeof Entity.prototype.method_435;
    // 789 obf: bootstrap.lc._fss
    method_1392!: typeof Entity.prototype.method_1392;
    // 789 obf: bootstrap.lc._fsu
    method_165!: typeof Entity.prototype.method_165;
    // 789 obf: bootstrap.lc._fsv
    method_1393!: typeof Entity.prototype.method_1393;
    // 789 obf: bootstrap.lc._fsx
    method_1394!: typeof Entity.prototype.method_1394;
    // 789 obf: bootstrap.lc._fsy
    method_1395!: typeof Entity.prototype.method_1395;
    // 789 obf: bootstrap.lc._fsz
    method_1396!: typeof Entity.prototype.method_1396;
    // 789 obf: bootstrap.lc._ftb
    method_1397!: typeof Entity.prototype.method_1397;
    // 789 obf: bootstrap.lc._ftd
    method_1398!: typeof Entity.prototype.method_1398;
    // 789 obf: bootstrap.lc._ftf
    method_1399!: typeof Entity.prototype.method_1399;
    // 789 obf: bootstrap.lc._fth
    method_1400!: typeof Entity.prototype.method_1400;
    // 789 obf: bootstrap.lc._fti
    method_1401!: typeof Entity.prototype.method_1401;
    // 789 obf: bootstrap.lc._ftk
    method_1402!: typeof Entity.prototype.method_1402;
    // 789 obf: bootstrap.lc._ftm
    method_1403!: typeof Entity.prototype.method_1403;
    // 789 obf: bootstrap.lc._fto
    method_1404!: typeof Entity.prototype.method_1404;
    // 789 obf: bootstrap.lc._ftq
    method_1005!: typeof Entity.prototype.method_1005;
    // 789 obf: bootstrap.lc._fts
    method_1405!: typeof Entity.prototype.method_1405;
    // 789 obf: bootstrap.lc._ftt
    method_1391!: typeof Entity.prototype.method_1391;
    // 789 obf: bootstrap.lc._ftu
    method_1406!: typeof Entity.prototype.method_1406;
    // 789 obf: bootstrap.lc._ftw
    method_1407!: typeof Entity.prototype.method_1407;
    // 789 obf: bootstrap.lc._ftx
    method_1408!: typeof Entity.prototype.method_1408;
    // 789 obf: bootstrap.lc._ftz
    method_1409!: typeof Entity.prototype.method_1409;
    // 789 obf: bootstrap.lc._fua
    method_1410!: typeof Entity.prototype.method_1410;
    // 789 obf: bootstrap.lc._bct
    method_573!: typeof Entity.prototype.method_573;
    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 789 obf: bootstrap.lc._fuc
    method_1411!: typeof Entity.prototype.method_1411;
    // 789 obf: bootstrap.lc._fue
    method_1412!: typeof Entity.prototype.method_1412;
    // 789 obf: bootstrap.lc._ja
    method_1413!: typeof Entity.prototype.method_1413;
    // 789 obf: bootstrap.lc._iv
    method_1414!: typeof Entity.prototype.method_1414;
    // 789 obf: bootstrap.lc._fuf
    method_1415!: typeof Entity.prototype.method_1415;
    // 789 obf: bootstrap.lc._fui
    method_1416!: typeof Entity.prototype.method_1416;
    // 789 obf: bootstrap.lc._fuk
    method_1417!: typeof Entity.prototype.method_1417;
    // 789 obf: bootstrap.lc._fum
    method_1418!: typeof Entity.prototype.method_1418;
    // 789 obf: bootstrap.lc._fun
    method_1419!: typeof Entity.prototype.method_1419;
    // 789 obf: bootstrap.lc._fup
    method_1420!: typeof Entity.prototype.method_1420;
    // 789 obf: bootstrap.lc._fut
    method_1421!: typeof Entity.prototype.method_1421;
    // 789 obf: bootstrap.lc._fuu
    method_1422!: typeof Entity.prototype.method_1422;
    // 789 obf: bootstrap.lc._fuw
    method_1423!: typeof Entity.prototype.method_1423;
    // 789 obf: bootstrap.lc._fux
    method_1424!: typeof Entity.prototype.method_1424;
    // 789 obf: bootstrap.lc._fvd
    method_1425!: typeof Entity.prototype.method_1425;
    // 789 obf: bootstrap.lc._fvf
    method_1426!: typeof Entity.prototype.method_1426;
    // 789 obf: bootstrap.lc._fvh
    method_1427!: typeof Entity.prototype.method_1427;
    // 789 obf: bootstrap.lc._fvj
    method_1428!: typeof Entity.prototype.method_1428;
    // 789 obf: bootstrap.lc._fvl
    method_1429!: typeof Entity.prototype.method_1429;
    // 789 obf: bootstrap.lc._jk
    method_1430!: typeof Entity.prototype.method_1430;
    // 789 obf: bootstrap.lc._fvn
    method_1431!: typeof Entity.prototype.method_1431;
    // 789 obf: bootstrap.lc._fvp
    method_1432!: typeof Entity.prototype.method_1432;
    // 789 obf: bootstrap.lc._fvr
    method_1433!: typeof Entity.prototype.method_1433;
    // 789 obf: bootstrap.lc._fvt
    method_1434!: typeof Entity.prototype.method_1434;
    // 789 obf: bootstrap.lc.node
    node!: {
        method_1005: () => { getHeight: () => number };
        method_1405: (arg0: unknown) => void;
        method_422: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 789 obf: bootstrap.lc.parent
    parent!: { method_1404: unknown } | null;
    // 789 obf: bootstrap.lc._frx
    field_235!: number;
    // 789 obf: bootstrap.lc._fry
    field_1407!: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level!: number;
    // 789 obf: bootstrap.lc._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.lc._ctl
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 789 obf: bootstrap.lc._fsa
    field_1412!: number;
    // 789 obf: bootstrap.lc._fsb
    field_1413!: number;
    // 789 obf: bootstrap.lc._fsd
    field_1414!: boolean;
    // 789 obf: bootstrap.lc._fse
    field_1415: unknown;
    // 789 obf: bootstrap.lc._fsf
    field_1416!: boolean;
    // 789 obf: bootstrap.lc._fsh
    field_1417!: number;
    // 789 obf: bootstrap.lc._fuh
    field_1418: unknown;
    // 789 obf: bootstrap.lc._fsj
    field_1419!: boolean;
    // 789 obf: bootstrap.lc._fsl
    field_1420!: boolean;
    // 789 obf: bootstrap.lc._fsn
    field_1421!: boolean;

    // 789 obf: bootstrap.cax.<init>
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
        arg9: typeof LocationContainer.prototype.field_3564,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3686 = undefined;
        this.field_3687 = undefined;
        this.field_3688 = undefined;
        this.field_3689 = undefined;
        this.field_3564 = undefined;
        this.field_3690 = new Array<{
            level: unknown;
            field_2516: unknown;
            field_2011: number;
            angle: unknown;
            field_3115: unknown;
            field_3561: unknown;
            x: number;
            field_118: number;
            field_1411: unknown;
            field_3563: unknown;
            field_3562: unknown;
        }>(0);
        this.waterPatches = null;
        this.field_3691 = new Array<unknown>(0);
        this.field_3692 = new Array<Location>(0);
        this.field_2213 = new Array<Location>(0);
        this.field_3693 = new Array<unknown>(0);
        this.field_3694 = new Array<{
            // 789 obf: bootstrap._fsp
            method_1266: () => unknown;

            // 789 obf: bootstrap._frk
            method_3300: () => number;

            // 789 obf: bootstrap._jc
            method_135: () => void;

            // 789 obf: bootstrap._ic
            method_1537: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 789 obf: bootstrap._jan
                    method_2742: (arg0: number) => unknown;

                    // 789 obf: bootstrap._jao
                    method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 789 obf: bootstrap._ftf
            method_1399: () => number;

            // 789 obf: bootstrap._bzs
            method_2578: () => unknown;

            // 789 obf: bootstrap._duy
            method_2880: () => void;
        }>(0);
        (this.field_3695 as
            | { field_3564: LocationContainerAInstance[]; field_3685: undefined; field_3683: number; field_3684: null; field_3675: null }[]
            | Record<
                  number,
                  {
                      field_3564: LocationContainerAInstance[];
                      field_3685: undefined;
                      field_3683: number;
                      field_3684: null;
                      field_3675: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_6103.length; var1++) {
            this.field_3695[field_6103[var1]] = {
                field_3564: new Array<LocationContainerAInstance>(0),
                field_3685: undefined,
                field_3683: field_6104,
                field_3684: null,
                field_3675: null
            };
        }
        this.field_3696 = LODLevel.field_1405;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('720 ');
        }

        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_1670, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3686 = arg5;
        this.field_3687 = arg6;
        this.field_3688 = arg7;
        this.field_3689 = arg8;
        this.field_3564 = arg9;
        this.waterPatches = arg10;
        this.method_1405(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_3688 - this.field_3686 + 1) * MapConstants.field_101,
                    MapConstants.field_113,
                    (this.field_3689 - this.field_3687 + 1) * MapConstants.field_101
                ])
            )
        );
        this.method_3314();
    }

    // 789 obf: bootstrap.cax._ilk
    method_3306(): number | undefined {
        return this.field_3686;
    }

    // 789 obf: bootstrap.cax._ilm
    method_3307(): number | undefined {
        return this.field_3687;
    }

    // 789 obf: bootstrap.cax._iln
    method_2310(): number {
        return (this.field_3688! - this.field_3686!) * MapConstants.field_101;
    }

    // 789 obf: bootstrap.cax._ilp
    method_3313(): boolean {
        return this.field_3696 === LODLevel.field_741;
    }

    // 789 obf: bootstrap.cax._ilr
    method_3314(): void {
        const var1 = (this.method_1397() as { method_1436: () => unknown }).method_1436();
        for (let var2 = 0; var2 < this.field_3564!.length; var2++) {
            const var3 = this.field_3564![var2];
            if (!this.method_3315(var3)) {
                continue;
            }
            if (var3.field_2010.method_2739()) {
                (this.field_3690.push as ((arg0: typeof var3) => number) & typeof this.field_3690.push)(var3);
                continue;
            }
            const var4 = (this.method_3316 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_3316)(var3, var1);
            var3.field_3661 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.field_2010.method_2737 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.field_2010.method_2737>) &
                        typeof var3.field_2010.method_2737
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.field_112 + var3.x,
                    this.squareZ! * MapConstants.field_112 + var3.field_118,
                    var3.angle
                )
            );
            this.field_3695[var4].field_3564.push(var5);
        }
        this.field_3564 = undefined;
    }

    // 789 obf: bootstrap.cax._ils
    method_3315(arg0?: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap._bmw
        field_118: number;
        // 789 obf: bootstrap._dui
        field_2010: {
            method_2739: () => unknown;
            method_2737: (
                arg0: { method_1685: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_1940: (arg0: unknown) => number;
            method_1941: (arg0: unknown) => number;
            method_2703: () => number;
            method_2704: () => number;
        };
        // 789 obf: bootstrap._zg
        field_2516: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.field_3686! || arg0.x > this.field_3688!) {
            return false;
        }
        if (arg0.field_118 < this.field_3687! || arg0.field_118 > this.field_3689!) {
            return false;
        }
        if (arg0.field_2010 === null) {
            throw new Error('721 ' + arg0.field_2516 + '721 ' + this.squareX + '721 ' + this.squareZ);
        }
        return true;
    }

    // 789 obf: bootstrap.cax._ilu
    method_3316(
        arg0: {
            // 789 obf: bootstrap._dui
            field_2010: {
                method_1940: (arg0: unknown) => number;
                method_1941: (arg0: unknown) => number;
                method_2703: () => number;
                method_2704: () => number;
            };
            // 789 obf: bootstrap._dum
            angle: unknown;
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
            // 789 obf: bootstrap.level
            level: unknown;
            // 789 obf: bootstrap._duk
            field_2011: number;
        },
        arg1: {
            // 789 obf: bootstrap._hav
            method_1685: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.field_2010.method_1940(arg0.angle);
        const var2 = arg0.field_2010.method_1941(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.field_112) {
            var5 = MapConstants.field_112 - 1;
        }
        let var6 = arg0.field_118 - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.field_118 + var2 + 1;
        if (var7 >= MapConstants.field_112) {
            var7 = MapConstants.field_112 - 1;
        }
        _ilv: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.method_1685(
                    arg0.level,
                    this.squareX! * MapConstants.field_112 + var8,
                    this.squareZ! * MapConstants.field_112 + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.field_1701) === 0) {
                    var3 = false;
                    break _ilv;
                }
            }
        }
        return this.method_1983(arg0, var3);
    }

    // 789 obf: bootstrap.cax._ic
    method_1537(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap._jan
            method_2742: (arg0: number) => unknown;

            // 789 obf: bootstrap._jao
            method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1399();
        const var2 = this.method_1401();
        for (let var3 = 0; var3 < field_6103.length; var3++) {
            const var4 = field_6103[var3];
            if (var2 <= var4) {
                if (!this.method_3321(arg1, arg4, arg5, this.field_3695[var4], method_4768(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_3322(this.field_3695[var4], var4);
                if (this.field_3696 < var4) {
                    this.field_3696 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.field_741) {
            if (!this.method_3317(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_3319(this.field_2213, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_3319(this.field_3693 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_3318(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1400(var2);
            this.field_3696 = var2;
            for (let var6 = 0; var6 < field_6103.length; var6++) {
                const var7 = field_6103[var6];
                this.method_3320(arg0, this.field_3695[var7], var7, var2);
            }
            const var8 = this.method_1266();
            const var9 = this.method_1397();
            if (var2 === LODLevel.field_741) {
                for (let var10 = 0; var10 < this.field_3694.length; var10++) {
                    const var11 = this.field_3694[var10].method_1266() as {
                        // 789 obf: bootstrap._gtu
                        method_1798: () => unknown;

                        // 789 obf: bootstrap._dpl
                        method_1945: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 789 obf: bootstrap._gtw
                        method_1791: () => void;
                    };
                    if (!var11.method_1798()) {
                        (
                            var8 as {
                                method_437: (arg0: {
                                    // 789 obf: bootstrap._gtu
                                    method_1798: () => unknown;

                                    // 789 obf: bootstrap._dpl
                                    method_1945: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 789 obf: bootstrap._gtw
                                    method_1791: () => void;
                                }) => void;
                            }
                        ).method_437(var11);
                        var11.method_1945(arg0, (var9 as { method_3336: () => unknown }).method_3336(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_3694.length; var12++) {
                    const var13 = this.field_3694[var12].method_1266() as {
                        // 789 obf: bootstrap._gtu
                        method_1798: () => unknown;

                        // 789 obf: bootstrap._dpl
                        method_1945: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 789 obf: bootstrap._gtw
                        method_1791: () => void;
                    };
                    if (var13.method_1798()) {
                        var13.method_1791();
                    }
                }
            }
            (this.method_1266() as { method_1948: (arg0: boolean) => void }).method_1948(true);
        }
    }

    // 789 obf: bootstrap.cax._ime
    method_3317(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 789 obf: bootstrap._jan
            method_2742: (arg0: number) => unknown;

            // 789 obf: bootstrap._jao
            method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_3694.length; var2++) {
            const var3 = this.field_3694[var2];
            var3.method_1537(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_2742: (arg0: unknown) => unknown; method_2743: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1399() !== LODLevel.field_741) {
                var1 = false;
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.cax._imi
    method_3318(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 789 obf: bootstrap._jan
            method_2742: (arg0: number) => unknown;

            // 789 obf: bootstrap._jao
            method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_3318(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 789 obf: bootstrap._jan
            method_2742: (arg0: number) => unknown;

            // 789 obf: bootstrap._jao
            method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_3692.length === 0 && this.field_3690.length > 0) {
            for (let var1 = 0; var1 < this.field_3690.length; var1++) {
                const var2 = this.field_3690[var1];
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
                    this.method_1397(),
                    var2.level as number,
                    var2.field_2516,
                    var2.field_2011,
                    var2.angle,
                    var2.field_3115,
                    !var2.field_3561,
                    this.squareX! * MapConstants.field_112 + var2.x,
                    this.squareZ! * MapConstants.field_112 + var2.field_118,
                    var2.x - this.field_3686!,
                    var2.field_118 - this.field_3687!,
                    var2.field_1411,
                    undefined,
                    var2.field_3563,
                    var2.field_3562
                );
                var3.method_1951(var4);
                this.field_3692.push(var4);
                (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var3);
                var4.method_1402(LODLevel.field_741);
            }
        }
        return this.method_3319(this.field_3692, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 789 obf: bootstrap.cax._imj
    method_3319(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.method_1537 as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.method_1537>) &
                    typeof var3.method_1537
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1399() !== LODLevel.field_741) {
                var1 = false;
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.cax._imk
    method_1983(
        arg0: {
            // 789 obf: bootstrap._dui
            field_2010: {
                method_2703: () => number;
                method_2704: () => number;
                method_1940: (arg0: number) => number;
                method_1941: (arg0: number) => number;
            };
            // 789 obf: bootstrap._duk
            field_2011: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.field_2010.method_2703();
        const var3 = arg0.field_2010.method_2704();
        const var4 = arg0.field_2011;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.field_3111) {
            var1 = LODLevel.field_741;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.field_3112) {
            var1 = LODLevel.field_741;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.field_741;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.field_1963) {
            var1 = LODLevel.field_741;
        } else {
            const var5 = arg0.field_2010.method_1940(0) * arg0.field_2010.method_1941(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.field_213;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.field_213;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.field_741;
        }
        return var1;
    }

    // 789 obf: bootstrap.cax._imm
    method_3320(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._ilh
            field_3675: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_3675 !== null) {
            for (let var1 = 0; var1 < arg1.field_3675.length; var1++) {
                arg1.field_3675[var1].method_1400(arg3);
            }
            if (arg3 === LODLevel.field_741) {
                for (let var2 = 0; var2 < arg1.field_3675.length; var2++) {
                    arg1.field_3675[var2].method_3260();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_3675.length; var3++) {
                    arg1.field_3675[var3].method_3261();
                }
            }
        }
    }

    // 789 obf: bootstrap.cax._imo
    method_3321(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._jan
            method_2742: (arg0: number) => unknown;

            // 789 obf: bootstrap._jao
            method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 789 obf: bootstrap._ikr
            field_3564: LocationContainerAInstance[];
            // 789 obf: bootstrap._ilh
            field_3675: unknown;
            // 789 obf: bootstrap._ilf
            field_3683: number;
            // 789 obf: bootstrap._ilg
            field_3684: null | undefined;
            // 789 obf: bootstrap._ile
            field_3685?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_3321(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._jan
            method_2742: (arg0: number) => unknown;

            // 789 obf: bootstrap._jao
            method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 789 obf: bootstrap._ikr
            field_3564: LocationContainerAInstance[];
            // 789 obf: bootstrap._ilh
            field_3675: unknown;
            // 789 obf: bootstrap._ilf
            field_3683: number;
            // 789 obf: bootstrap._ilg
            field_3684: null | undefined;
            // 789 obf: bootstrap._ile
            field_3685?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 789 obf: bootstrap._ilh
            field_3675: unknown;
            // 789 obf: bootstrap._ngc
            field_3676: unknown[];
        };

        if (arg3.field_3564.length === 0) {
            return true;
        }
        const var2 = this.method_1397();
        if (arg3.field_3675 === null) {
            if ((this.method_1397() as { method_2299: () => unknown }).method_2299() === BuildMode.field_189) {
                const var3: {
                    // 789 obf: bootstrap._ijk
                    method_3310: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 789 obf: bootstrap._ijm
                    method_3311: (arg0: string) => void;

                    // 789 obf: bootstrap._ijh
                    method_3312: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_3337: () => {
                            // 789 obf: bootstrap._ijk
                            method_3310: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 789 obf: bootstrap._ijm
                            method_3311: (arg0: string) => void;

                            // 789 obf: bootstrap._ijh
                            method_3312: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_3337();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_3686 + '_' + this.field_3687;
                if (arg3.field_3683 === field_6104 && field_6108 < field_6110) {
                    field_6108++;
                    var3.method_3310(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_3684 = arg1 as null | undefined;
                            arg3.field_3683 = field_6107;
                            field_6108--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_3684 = undefined;
                            arg3.field_3683 = field_6106;
                            field_6108--;
                        }
                    );
                    arg3.field_3683 = field_6105;
                }
                if (arg3.field_3684 === null) {
                    return false;
                }
                if (arg3.field_3683 === field_6107) {
                    try {
                        arg3.field_3685 = new (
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
                        )(arg4, arg5, arg0, this, arg3.field_3564, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_3685.method_2680 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_2680>) &
                                typeof arg3.field_3685.method_2680
                        )(arg3.field_3684);
                        arg3.field_3685.method_2684(AssetJobResult.field_3098, var1);
                    } catch ($ex) {
                        arg3.field_3685 = undefined;
                        arg3.field_3684 = undefined;
                        arg3.field_3683 = field_6106;
                        var3.method_3311(var4);
                    }
                }
            }
            if (arg3.field_3685 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { method_1438: () => unknown }).method_1438();
                const var7 = (var2 as { method_1436: () => unknown }).method_1436();
                let var8 = true;
                let var9 = true;
                _imp: for (let var10 = 0; var10 < arg3.field_3564.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_3564[var10];
                    const var12 = var11.field_3679;
                    if (var11.field_3680 === null) {
                        const var13 = (
                            var12 as {
                                field_2010: {
                                    method_2741: (
                                        arg0: {
                                            // 789 obf: bootstrap._jan
                                            method_2742: (arg0: number) => unknown;

                                            // 789 obf: bootstrap._jao
                                            method_2743: (arg0: BuildCombinedLocationMain | undefined) => void;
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
                        ).field_2010.method_2741(
                            arg2,
                            var5,
                            (var12 as { field_2011: unknown }).field_2011,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3115: unknown }).field_3115,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_3680 as { renderModel: { method_167: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { method_166: () => void } }).renderModel.method_166();
                                var11.field_3697 = (
                                    var13 as typeof var13 & { renderModel: { method_1005: () => { method_522: () => number[] } } }
                                ).renderModel
                                    .method_1005()
                                    .method_522()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_2742(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.field_112 + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.field_112 + (var12 as { field_118: number }).field_118;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { method_1437: (arg0: number, arg1: number) => unknown }).method_1437(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                field_2010: {
                                    method_2735: (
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
                        ).field_2010.method_2735(
                            (var12 as { field_2010: unknown }).field_2010,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3561: unknown }).field_3561
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { field_2010: { method_2701: () => unknown } }).field_2010.method_2701();
                    if (var11.field_3655 === undefined) {
                        if (var18 === HillChange.field_559 || var18 === HillChange.field_560 || var18 === HillChange.field_561) {
                            var11.field_3655 = (
                                var12 as {
                                    field_2010: {
                                        method_2734: (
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
                            ).field_2010.method_2734(
                                (var12 as { field_2010: unknown }).field_2010,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_3561: unknown }).field_3561
                            ) as boolean | undefined;
                        } else {
                            var11.field_3655 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_3655 === false && var18 !== HillChange.field_558) {
                        var11.contourHeights = (
                            var12 as {
                                field_2010: {
                                    method_2736: (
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
                        ).field_2010.method_2736(
                            (var12 as { field_2010: unknown }).field_2010,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3561: unknown }).field_3561
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_2742(arg4)) {
                    return false;
                }
                arg3.field_3685 = new (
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
                    arg3.field_3564,
                    this.squareX,
                    this.squareZ,
                    (this.method_1397() as { method_2299: () => unknown }).method_2299() === BuildMode.field_189
                );
                arg2.method_2743(arg3.field_3685);
                if (arg3.field_3685.method_1237()) {
                    arg3.field_3685 = undefined;
                    return false;
                }
            }
            if (!arg3.field_3685.method_1237()) {
                return false;
            }
            if (!arg3.field_3685.method_2676()) {
                arg3.field_3685 = undefined;
                return false;
            }
            const var19 = arg3.field_3685.method_3308();
            if (var19 !== undefined) {
                const var20: {
                    // 789 obf: bootstrap._ijk
                    method_3310: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 789 obf: bootstrap._ijm
                    method_3311: (arg0: string) => void;

                    // 789 obf: bootstrap._ijh
                    method_3312: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_3337: () => {
                            // 789 obf: bootstrap._ijk
                            method_3310: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 789 obf: bootstrap._ijm
                            method_3311: (arg0: string) => void;

                            // 789 obf: bootstrap._ijh
                            method_3312: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_3337();
                var20.method_3312(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_3686 + '_' + this.field_3687,
                    var19.getData()
                );
            }
            var1 = arg3.field_3685.method_2675() as {
                // 789 obf: bootstrap._ilh
                field_3675: unknown;
                // 789 obf: bootstrap._ngc
                field_3676: unknown[];
            };
            arg3.field_3675 = var1.field_3675;
            for (let var21 = 0; var21 < var1.field_3676.length; var21++) {
                this.field_3694.push(
                    var1.field_3676[var21] as {
                        method_1266: () => unknown;
                        method_3300: () => number;
                        method_135: () => void;
                        method_1537: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_2742: (arg0: unknown) => unknown; method_2743: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1399: () => number;
                        method_2578: () => unknown;
                        method_2880: () => void;
                    }
                );
            }
            arg3.field_3685 = undefined;
            for (let var22 = 0; var22 < arg3.field_3564.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_3564[var22];
                var23.method_3335();
            }
            arg3.field_3684 = undefined;
        }
        return true;
    }

    // 789 obf: bootstrap.cax._jc
    method_135(): void {
        for (let var1 = field_6103.length - 1; var1 >= 0; var1--) {
            this.method_3322(this.field_3695[field_6103[var1]], var1);
        }
        this.method_3323(this.field_3692);
        this.method_3323(this.field_2213);
        this.method_3323(this.field_3693 as Location[]);
        this.method_1400(LODLevel.field_1405);
        this.field_3696 = LODLevel.field_1405;
    }

    // 789 obf: bootstrap.cax._imq
    method_3322(
        arg0: {
            // 789 obf: bootstrap._ilh
            field_3675: { method_135: () => void; method_1266: () => unknown }[] | null;
            // 789 obf: bootstrap._ile
            field_3685?: { cancel: () => void } | undefined;
            // 789 obf: bootstrap._ilg
            field_3684: null;
            // 789 obf: bootstrap._ilf
            field_3683: number;
        },
        arg1: number
    ): void {
        if (arg0.field_3675 !== null) {
            for (let var1 = 0; var1 < arg0.field_3675.length; var1++) {
                const var2 = arg0.field_3675[var1];
                var2.method_135();
                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1266());
            }
            arg0.field_3675 = null;
        }
        for (let var3 = 0; var3 < this.field_3694.length; var3++) {
            if (this.field_3694[var3].method_3300() === arg1) {
                this.field_3694[var3].method_135();
                this.field_3694.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_3685 !== undefined) {
            arg0.field_3685.cancel();
            arg0.field_3685 = undefined;
        }
        arg0.field_3684 = null;
        arg0.field_3683 = field_6104;
    }

    // 789 obf: bootstrap.cax._ims
    method_3323(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].method_135();
        }
        arg0.length = 0;
    }

    // 789 obf: bootstrap.cax._imu
    method_2294(
        arg0: {
            // 789 obf: bootstrap._plp
            method_2290: () => unknown;

            // 789 obf: bootstrap._zp
            getType: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => number;

            // 789 obf: bootstrap._pln
            method_2074: () => number;

            // 789 obf: bootstrap._plo
            method_2289: (arg0: number) => void;

            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;

            // 789 obf: bootstrap._frf
            method_2287: () => unknown;
        },
        arg1?: unknown
    ): {} | null;
    method_2294(
        this: LocationContainer,
        arg0: {
            // 789 obf: bootstrap._plp
            method_2290: () => unknown;

            // 789 obf: bootstrap._zp
            getType: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => number;

            // 789 obf: bootstrap._pln
            method_2074: () => number;

            // 789 obf: bootstrap._plo
            method_2289: (arg0: number) => void;

            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;

            // 789 obf: bootstrap._frf
            method_2287: () => unknown;
        },
        arg1?: unknown
    ): {} | null {
        if (arg0.method_2290() === undefined) {
            const var1 = this.method_3327(arg0);
            if (var1 !== undefined) {
                if ((var1 as typeof var1 & { method_2883: () => unknown }).method_2883()) {
                    this.method_3324(arg0, null, false);
                    return var1;
                }
            }
        }
        this.method_3324(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.method_2073();
        const var5 = arg0.method_2074();
        arg0.method_2289(-1);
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
            this.method_1397(),
            arg0.method_1393() as number,
            var3,
            arg0.method_2288(),
            arg0.method_2287(),
            arg0.method_2288() === LocShape.field_1943,
            false,
            var4,
            var5,
            (var4 % MapConstants.field_112) - this.field_3686!,
            (var5 % MapConstants.field_112) - this.field_3687!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.method_2290()
        );
        var2.method_1951(var6);
        this.field_2213.push(var6);
        (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var2);
        var6.method_1402(LODLevel.field_741);
        this.method_1404(1);
        return var6;
    }

    // 789 obf: bootstrap.cax._imw
    method_2295(
        arg0: {
            // 789 obf: bootstrap._zp
            getType: () => number;

            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => unknown;

            // 789 obf: bootstrap._pln
            method_2074: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_3324(arg0, arg1, true);
        if (this.method_3324(arg0, arg1, false)) {
            return;
        } else {
            this.method_3325(arg0);
        }
    }

    // 789 obf: bootstrap.cax._imx
    method_3324(
        arg0: {
            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => unknown;

            // 789 obf: bootstrap._pln
            method_2074: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_2213.length; var1++) {
            const var2: Location = this.field_2213[var1];
            if (var2 !== arg1 && this.method_3329(arg0, var2)) {
                if (arg2 && !var2.method_3301()) {
                    continue;
                }
                var2.method_135();
                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1266());
                this.field_2213.splice(var1, 1);
                return true;
            }
        }
        for (let var3 = 0; var3 < this.field_3692.length; var3++) {
            const var4: Location = this.field_3692[var3];
            if (var4 !== arg1 && this.method_3329(arg0, var4)) {
                if (arg2 && !var4.method_3301()) {
                    continue;
                }
                var4.method_135();
                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(var4.method_1266());
                this.field_3692.splice(var3, 1);
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.cax._imy
    method_3325(arg0: {
        // 789 obf: bootstrap._zp
        getType: () => number;

        // 789 obf: bootstrap._fsv
        method_1393: () => unknown;

        // 789 obf: bootstrap._plm
        method_2073: () => unknown;

        // 789 obf: bootstrap._pln
        method_2074: () => unknown;

        // 789 obf: bootstrap._frh
        method_2288: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1266: () => unknown;
                  method_3300: () => number;
                  method_135: () => void;
                  method_1537: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2742: (arg0: unknown) => unknown; method_2743: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1399: () => number;
                  method_2578: () => unknown;
                  method_2880: () => void;
              };
        for (let var3 = 0; var3 < this.field_3692.length; var3++) {
            var2 = this.field_3692[var3];
            if (!var2.method_2578() && (var1 === -1 || var1 === var2.getID()) && this.method_3329(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_3693.length; var4++) {
            var2 = this.field_3693[var4] as Location;
            if (!var2.method_2578() && (var1 === -1 || var1 === var2.getID()) && this.method_3329(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_3694.length; var5++) {
            var2 = this.field_3694[var5];
            if (!var2.method_2578() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.method_3329 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_3329)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_6103.length - 1; var6 >= 0; var6--) {
            if (this.method_3326(arg0, this.field_3695[field_6103[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.cax._ina
    method_3326(
        arg0: {
            // 789 obf: bootstrap._zp
            getType: () => unknown;

            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => unknown;

            // 789 obf: bootstrap._pln
            method_2074: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;
        },
        arg1: {
            // 789 obf: bootstrap._ilh
            field_3675: { method_3256: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_3675 !== null) {
            for (let var1 = 0; var1 < arg1.field_3675.length; var1++) {
                const var2 = arg1.field_3675[var1].method_3256(
                    arg0.getType(),
                    arg0.method_1393(),
                    arg0.method_2073(),
                    arg0.method_2074(),
                    arg0.method_2288()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 789 obf: bootstrap.cax._inb
    method_3327(arg0: {
        // 789 obf: bootstrap._zp
        getType: () => unknown;

        // 789 obf: bootstrap._fsv
        method_1393: () => unknown;

        // 789 obf: bootstrap._plm
        method_2073: () => unknown;

        // 789 obf: bootstrap._pln
        method_2074: () => unknown;

        // 789 obf: bootstrap._frh
        method_2288: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1266: () => unknown;
                  method_3300: () => number;
                  method_135: () => void;
                  method_1537: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2742: (arg0: unknown) => unknown; method_2743: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1399: () => number;
                  method_2578: () => unknown;
                  method_2880: () => void;
              };
        for (let var3 = 0; var3 < this.field_3692.length; var3++) {
            var2 = this.field_3692[var3];
            if (var2.method_2578() && var1 === var2.getID() && this.method_3329(arg0, var2)) {
                var2.method_2880();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_3693.length; var4++) {
            var2 = this.field_3693[var4] as Location;
            if (var2.method_2578() && var1 === var2.getID() && this.method_3329(arg0, var2)) {
                var2.method_2880();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_3694.length; var5++) {
            var2 = this.field_3694[var5];
            if (var2.method_2578() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.method_3329 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_3329)(arg0, var2)) {
                var2.method_2880();
                return var2;
            }
        }
        for (let var6 = field_6103.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_3328(arg0, this.field_3695[field_6103[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.cax._ind
    method_3328(
        arg0: {
            // 789 obf: bootstrap._zp
            getType: () => unknown;

            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => unknown;

            // 789 obf: bootstrap._pln
            method_2074: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;
        },
        arg1: {
            // 789 obf: bootstrap._ilh
            field_3675: { method_3257: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_3675 !== null) {
            for (let var1 = 0; var1 < arg1.field_3675.length; var1++) {
                const var2 = arg1.field_3675[var1].method_3257(
                    arg0.getType(),
                    arg0.method_1393(),
                    arg0.method_2073(),
                    arg0.method_2074(),
                    arg0.method_2288()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.cax._ine
    method_3329(
        arg0: {
            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => unknown;

            // 789 obf: bootstrap._pln
            method_2074: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.method_2879();
        return (
            arg0.method_1393() === arg1.method_1393() &&
            arg0.method_2073() === var1.x &&
            arg0.method_2074() === var1.field_118 &&
            arg0.method_2288() === arg1.method_2288()
        );
    }

    // 789 obf: bootstrap.cax._ing
    method_2311(
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        },
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        }
    ): void {
        this.method_3330(arg0, arg1);
        for (let var1 = field_6103.length - 1; var1 >= 0; var1--) {
            this.method_3331(arg0, arg1, this.field_3695[field_6103[var1]]);
        }
    }

    // 789 obf: bootstrap.cax._ini
    method_3330(
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        },
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_2213.length; var1++) {
            const var2 = this.field_2213[var1];
            (var2.method_1266() as { method_422: (arg0: Float32Array<ArrayBuffer>) => void }).method_422(field_6113);
            if (field_6113[0] >= arg0.field_117[0] && field_6113[0] <= arg1.field_117[0] && field_6113[2] >= arg0.field_117[2] && field_6113[2] <= arg1.field_117[2]) {
                var2.method_135();
                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1266());
                this.field_2213.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_3694.length; var3++) {
            const var4 = this.field_3694[var3];
            if (!var4.method_2578()) {
                continue;
            }
            (var4.method_1266() as { method_422: (arg0: Float32Array<ArrayBuffer>) => void }).method_422(field_6113);
            if (field_6113[0] >= arg0.field_117[0] && field_6113[0] <= arg1.field_117[0] && field_6113[2] >= arg0.field_117[2] && field_6113[2] <= arg1.field_117[2]) {
                var4.method_2880();
            }
        }
    }

    // 789 obf: bootstrap.cax._ink
    method_3331(
        arg0: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        },
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        },
        arg2: {
            // 789 obf: bootstrap._ilh
            field_3675: { method_3258: (arg0: { field_117: unknown }, arg1: { field_117: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_3675 !== null) {
            for (let var1 = 0; var1 < arg2.field_3675.length; var1++) {
                arg2.field_3675[var1].method_3258(arg0, arg1);
            }
        }
    }

    // 789 obf: bootstrap.cax._inm
    method_2296(arg0: {
        // 789 obf: bootstrap._nhg
        method_2291: () => unknown;

        // 789 obf: bootstrap._plq
        method_2292: () => number;

        // 789 obf: bootstrap._plo
        method_2289: (arg0: unknown) => void;

        // 789 obf: bootstrap._plp
        method_2290: () => unknown;

        // 789 obf: bootstrap._zp
        getType: () => unknown;

        // 789 obf: bootstrap._plm
        method_2073: () => number;

        // 789 obf: bootstrap._pln
        method_2074: () => number;

        // 789 obf: bootstrap._fsv
        method_1393: () => unknown;

        // 789 obf: bootstrap._frh
        method_2288: () => unknown;

        // 789 obf: bootstrap._frf
        method_2287: () => unknown;
    }): boolean {
        const var1 = this.method_2076(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.method_2883()) {
            var1.method_1662(arg0.method_2291(), arg0.method_2292());
        } else {
            arg0.method_2289(var1.getID());
            const var2 = this.method_2294(arg0);
            if (!(var2 as { method_2883: () => unknown }).method_2883()) {
                throw new Error('722 ');
            }
            (var2 as { method_1662: (arg0: unknown, arg1: number) => void }).method_1662(arg0.method_2291(), arg0.method_2292());
        }
        return true;
    }

    // 789 obf: bootstrap.cax._inn
    method_2076(arg0: {
        // 789 obf: bootstrap._fsv
        method_1393: () => unknown;

        // 789 obf: bootstrap._plm
        method_2073: () => unknown;

        // 789 obf: bootstrap._pln
        method_2074: () => unknown;

        // 789 obf: bootstrap._frh
        method_2288: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.method_3332(this.field_3692, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_3332(this.field_2213, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_3332(this.field_3693 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (this.method_3332 as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) & typeof this.method_3332)(
            this.field_3694,
            arg0
        );
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_6103.length - 1; var2 >= 0; var2--) {
            var1 = this.method_3333(this.field_3695[field_6103[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 789 obf: bootstrap.cax._ino
    method_3332(
        arg0: Location[],
        arg1: {
            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => unknown;

            // 789 obf: bootstrap._pln
            method_2074: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.method_3329(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 789 obf: bootstrap.cax._inq
    method_3333(
        arg0: {
            // 789 obf: bootstrap._ilh
            field_3675: { method_3259: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => unknown;

            // 789 obf: bootstrap._pln
            method_2074: () => unknown;

            // 789 obf: bootstrap._frh
            method_2288: () => unknown;
        }
    ): unknown {
        if (arg0.field_3675 !== null) {
            for (let var1 = 0; var1 < arg0.field_3675.length; var1++) {
                const var2 = arg0.field_3675[var1].method_3259(
                    arg1.method_1393(),
                    arg1.method_2073(),
                    arg1.method_2074(),
                    arg1.method_2288()
                );
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 789 obf: bootstrap.cax._ins
    method_3304(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.field_113;
        const var2 = arg0[2] - this.squareZ! * MapConstants.field_113;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_6113[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_6113[1] = 0;
            field_6113[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.method_414(quat4.method_569(this.waterPatches![var3].rotation, field_6114), field_6113);
            if (Math.abs(field_6113[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_6113[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 789 obf: bootstrap.cax._inu
    method_3334(): void {
        const var1 = (this.method_1397() as { method_1438: () => unknown }).method_1438();
        for (let var2 = 0; var2 < field_6103.length; var2++) {
            const var3 = this.field_3695[field_6103[var2]];
            if (var3.field_3675 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_3564.length; var4++) {
                const var5 = var3.field_3564[var4];
                const var6 = var5.field_3679;
                const var7 = this.squareX! * MapConstants.field_112 + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.field_112 + (var6 as { field_118: number }).field_118;
                if ((var6 as { field_2010: { method_2711: (arg0: unknown, arg1: boolean) => unknown } }).field_2010.method_2711((var6 as { field_2011: unknown }).field_2011, !(var6 as { field_3561: unknown }).field_3561)) {
                    (
                        var1 as {
                            method_2886: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_2886(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { field_2010: { method_1940: (arg0: unknown) => unknown } }).field_2010.method_1940(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2010: { method_1941: (arg0: unknown) => unknown } }).field_2010.method_1941(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2010: { method_2710: (arg0: unknown) => number } }).field_2010.method_2710(
                            (var6 as { field_2011: unknown }).field_2011
                        ) === 0
                            ? var5.field_3697
                            : (var6 as { field_2010: { method_2710: (arg0: unknown) => unknown } }).field_2010.method_2710(
                                  (var6 as { field_2011: unknown }).field_2011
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
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 789 obf: bootstrap.cax.a
class LocationContainerAInstanceImpl {
    // 789 obf: bootstrap.cax.a._ilx
    readonly field_3679: unknown;
    // 789 obf: bootstrap.cax.a._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.cax.a._ilz
    field_3680: { renderModel: { method_167: () => void } } | null;
    // 789 obf: bootstrap.cax.a._imb
    field_3697: number;
    // 789 obf: bootstrap.cax.a.height
    height: number | undefined;
    // 789 obf: bootstrap.cax.a._frt
    field_3655: boolean | undefined;
    // 789 obf: bootstrap.cax.a._hny
    contourHeights: unknown;
    // 789 obf: bootstrap.cax.a._fqk
    field_3661: number;

    // 789 obf: bootstrap.cax.a.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._dui
            field_2010: {
                method_2739: () => unknown;
                method_2737: (
                    arg0: { method_1685: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_1940: (arg0: unknown) => number;
                method_1941: (arg0: unknown) => number;
                method_2703: () => number;
                method_2704: () => number;
            };
            // 789 obf: bootstrap._fqk
            field_3661: number;
            // 789 obf: bootstrap.level
            level: unknown;
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
            // 789 obf: bootstrap._dum
            angle: unknown;
            // 789 obf: bootstrap._zg
            field_2516: unknown;
            // 789 obf: bootstrap._duk
            field_2011: number;
        },
        arg1: unknown
    ) {
        this.field_3679 = arg0;
        this.field_1411 = arg1;
        this.field_3680 = null;
        this.field_3697 = 0;
        this.height = undefined;
        this.field_3655 = undefined;
        this.contourHeights = undefined;
        this.field_3661 = -1;
    }

    // 789 obf: bootstrap.cax.a._imc
    method_3335(): void {
        if (this.field_3680 !== undefined && this.field_3680 !== null) {
            this.field_3680.renderModel.method_167();
        }
        this.field_3680 = null;
        this.height = undefined;
        this.field_3655 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
