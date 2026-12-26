import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { class_15 } from '../../../../unidentified/class_15';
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

// 822 obf: bootstrap.bpu.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// Candidate method: _ih = build
// Candidate method: _irw = applyAddLocation
// Candidate method: _iry = applyRemoveLocation
// Candidate method: _isi = doesRequestMatchLocation
// Candidate method: _isp = findRequestLocation
// Candidate method: _isq = findRequestLocationInList
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bpu.o
const field_5713: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.field_1573) {
        field_5713.push(var2);
    }
}
field_5713.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 822 obf: bootstrap.bpu.j
const method_4687 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.field_1572 || selector === LODLevel.field_1024) {
        return class_15.field_1187;
    } else if (selector === LODLevel.LOW) {
        return class_15.field_1188;
    } else if (selector === LODLevel.field_1571 || selector === LODLevel.field_206) {
        return class_15.field_1190;
    } else if (selector === LODLevel.field_1570 || selector === LODLevel.HIGH || selector === LODLevel.field_395) {
        return class_15.field_1193;
    } else {
        throw new Error('1027 ' + arg0);
    }
};
// 822 obf: bootstrap.bpu.n
const field_5714 = 0;
// 822 obf: bootstrap.bpu.t
const field_5715 = 1;
// 822 obf: bootstrap.bpu.b
const field_5716 = 2;
// 822 obf: bootstrap.bpu.h
const field_5717 = 3;
// 822 obf: bootstrap.bpu.i
let field_5718 = 0;
// 822 obf: bootstrap.bpu.s
const field_5719 = 1;
// 822 obf: bootstrap.bpu.m
const field_5720 = 3;
// 822 obf: bootstrap.bpu.d
const field_5721 = CoordFine();
// 822 obf: bootstrap.bpu.g
const field_5722 = new Array<unknown>(PointLightConstants.field_403);
// 822 obf: bootstrap.bpu.k
const field_5723 = new Float32Array(3);
// 822 obf: bootstrap.bpu.c
const field_5724 = quat4.create();
// 822 obf: bootstrap.bpu
export class LocationContainer {
    // 822 obf: bootstrap.bpu._cuk
    squareX: number | undefined;
    // 822 obf: bootstrap.bpu._cul
    squareZ: number | undefined;
    // 822 obf: bootstrap.bpu._ipr
    field_2547: number | undefined;
    // 822 obf: bootstrap.bpu._ips
    field_2548: number | undefined;
    // 822 obf: bootstrap.bpu._ipu
    field_2549: number | undefined;
    // 822 obf: bootstrap.bpu._ipw
    field_2550: number | undefined;
    // 822 obf: bootstrap.bpu._ipx
    field_2146:
        | {
              field_1870: {
                  method_2004: () => unknown;
                  method_2009: (
                      arg0: { method_1710: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_1970: (arg0: unknown) => number;
                  method_1971: (arg0: unknown) => number;
                  method_2113: () => number;
                  method_2114: () => number;
              };
              field_2064: number;
              level: unknown;
              x: number;
              field_1519: number;
              angle: unknown;
              field_1857: unknown;
              field_1871: number;
          }[]
        | undefined;
    // 822 obf: bootstrap.bpu._ipy
    field_2551: {
        level: unknown;
        field_1857: unknown;
        field_1871: number;
        angle: unknown;
        field_2049: unknown;
        field_2159: unknown;
        x: number;
        field_1519: number;
        field_1617: unknown;
        field_2054: unknown;
        field_2055: unknown;
    }[];
    // 822 obf: bootstrap.bpu._bnn
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 822 obf: bootstrap.bpu._iqa
    field_2552: unknown[];
    // 822 obf: bootstrap.bpu._iqc
    field_2553: Location[];
    // 822 obf: bootstrap.bpu._iqe
    field_2554: Location[];
    // 822 obf: bootstrap.bpu._iqf
    field_2555: unknown[];
    // 822 obf: bootstrap.bpu._iqg
    field_2556: {
        method_1355: () => unknown;
        method_1998: () => number;
        method_150: () => void;
        method_1529: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_2115: (arg0: unknown) => unknown; method_2116: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1636: () => number;
        method_1966: () => unknown;
        method_1962: () => void;
    }[];
    // 822 obf: bootstrap.bpu._iqi
    field_2557!: {
        field_2146: LocationContainerAInstance[];
        field_2546: undefined;
        field_2544: number;
        field_2545: null;
        field_2161: null;
    }[];
    // 822 obf: bootstrap.bpu._iqp
    field_2558: number;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: typeof Entity.prototype.method_1355;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fwe
    method_1630!: typeof Entity.prototype.method_1630;
    // 822 obf: bootstrap.bdf._fwf
    method_1631!: typeof Entity.prototype.method_1631;
    // 822 obf: bootstrap.bdf._fwg
    method_1632!: typeof Entity.prototype.method_1632;
    // 822 obf: bootstrap.bdf._fwi
    method_1633!: typeof Entity.prototype.method_1633;
    // 822 obf: bootstrap.bdf._fwk
    method_1634!: typeof Entity.prototype.method_1634;
    // 822 obf: bootstrap.bdf._fwm
    method_1635!: typeof Entity.prototype.method_1635;
    // 822 obf: bootstrap.bdf._fwn
    method_1636!: typeof Entity.prototype.method_1636;
    // 822 obf: bootstrap.bdf._fwo
    method_1637!: typeof Entity.prototype.method_1637;
    // 822 obf: bootstrap.bdf._fwq
    method_1638!: typeof Entity.prototype.method_1638;
    // 822 obf: bootstrap.bdf._fws
    method_1639!: typeof Entity.prototype.method_1639;
    // 822 obf: bootstrap.bdf._fwt
    method_1640!: typeof Entity.prototype.method_1640;
    // 822 obf: bootstrap.bdf._fwv
    method_1641!: typeof Entity.prototype.method_1641;
    // 822 obf: bootstrap.bdf._fwx
    method_939!: typeof Entity.prototype.method_939;
    // 822 obf: bootstrap.bdf._fwz
    method_1642!: typeof Entity.prototype.method_1642;
    // 822 obf: bootstrap.bdf._fxb
    method_1628!: typeof Entity.prototype.method_1628;
    // 822 obf: bootstrap.bdf._fxd
    method_1643!: typeof Entity.prototype.method_1643;
    // 822 obf: bootstrap.bdf._fxf
    method_1644!: typeof Entity.prototype.method_1644;
    // 822 obf: bootstrap.bdf._fxh
    method_1645!: typeof Entity.prototype.method_1645;
    // 822 obf: bootstrap.bdf._fxi
    method_1646!: typeof Entity.prototype.method_1646;
    // 822 obf: bootstrap.bdf._fxk
    method_1647!: typeof Entity.prototype.method_1647;
    // 822 obf: bootstrap.bdf._bdn
    method_347!: typeof Entity.prototype.method_347;
    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 822 obf: bootstrap.bdf._fxl
    method_1648!: typeof Entity.prototype.method_1648;
    // 822 obf: bootstrap.bdf._fxm
    method_1649!: typeof Entity.prototype.method_1649;
    // 822 obf: bootstrap.bdf._ji
    method_1650!: typeof Entity.prototype.method_1650;
    // 822 obf: bootstrap.bdf._jh
    method_1178!: typeof Entity.prototype.method_1178;
    // 822 obf: bootstrap.bdf._fxo
    method_1651!: typeof Entity.prototype.method_1651;
    // 822 obf: bootstrap.bdf._fxs
    method_1652!: typeof Entity.prototype.method_1652;
    // 822 obf: bootstrap.bdf._fxu
    method_1653!: typeof Entity.prototype.method_1653;
    // 822 obf: bootstrap.bdf._fxv
    method_1654!: typeof Entity.prototype.method_1654;
    // 822 obf: bootstrap.bdf._fxw
    method_1655!: typeof Entity.prototype.method_1655;
    // 822 obf: bootstrap.bdf._fxx
    method_1656!: typeof Entity.prototype.method_1656;
    // 822 obf: bootstrap.bdf._fxy
    method_1657!: typeof Entity.prototype.method_1657;
    // 822 obf: bootstrap.bdf._fxz
    method_1658!: typeof Entity.prototype.method_1658;
    // 822 obf: bootstrap.bdf._fya
    method_1659!: typeof Entity.prototype.method_1659;
    // 822 obf: bootstrap.bdf._fyb
    method_1660!: typeof Entity.prototype.method_1660;
    // 822 obf: bootstrap.bdf._fyf
    method_1661!: typeof Entity.prototype.method_1661;
    // 822 obf: bootstrap.bdf._fyh
    method_1662!: typeof Entity.prototype.method_1662;
    // 822 obf: bootstrap.bdf._fyj
    method_1663!: typeof Entity.prototype.method_1663;
    // 822 obf: bootstrap.bdf._fyk
    method_1664!: typeof Entity.prototype.method_1664;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._jr
    method_1666!: typeof Entity.prototype.method_1666;
    // 822 obf: bootstrap.bdf._fym
    method_1667!: typeof Entity.prototype.method_1667;
    // 822 obf: bootstrap.bdf._fyo
    method_1668!: typeof Entity.prototype.method_1668;
    // 822 obf: bootstrap.bdf._fyr
    method_1669!: typeof Entity.prototype.method_1669;
    // 822 obf: bootstrap.bdf._fys
    method_1670!: typeof Entity.prototype.method_1670;
    // 822 obf: bootstrap.bdf.node
    node!: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: unknown) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent!: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bdf._cue
    world!: {
        method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
        method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 822 obf: bootstrap.bdf._fvk
    field_1618!: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619!: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620!: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622!: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623!: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625!: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626!: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627!: boolean;

    // 822 obf: bootstrap.bpu.<init>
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
        arg9: typeof LocationContainer.prototype.field_2146,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_2547 = undefined;
        this.field_2548 = undefined;
        this.field_2549 = undefined;
        this.field_2550 = undefined;
        this.field_2146 = undefined;
        this.field_2551 = new Array<{
            level: unknown;
            field_1857: unknown;
            field_1871: number;
            angle: unknown;
            field_2049: unknown;
            field_2159: unknown;
            x: number;
            field_1519: number;
            field_1617: unknown;
            field_2054: unknown;
            field_2055: unknown;
        }>(0);
        this.waterPatches = null;
        this.field_2552 = new Array<unknown>(0);
        this.field_2553 = new Array<Location>(0);
        this.field_2554 = new Array<Location>(0);
        this.field_2555 = new Array<unknown>(0);
        this.field_2556 = new Array<{
            // 822 obf: bootstrap._fvx
            method_1355: () => unknown;

            // 822 obf: bootstrap._fuq
            method_1998: () => number;

            // 822 obf: bootstrap._jk
            method_150: () => void;

            // 822 obf: bootstrap._ih
            method_1529: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 822 obf: bootstrap._jft
                    method_2115: (arg0: number) => unknown;

                    // 822 obf: bootstrap._jfu
                    method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 822 obf: bootstrap._fwn
            method_1636: () => number;

            // 822 obf: bootstrap._bzs
            method_1966: () => unknown;

            // 822 obf: bootstrap._dws
            method_1962: () => void;
        }>(0);
        (this.field_2557 as
            | { field_2146: LocationContainerAInstance[]; field_2546: undefined; field_2544: number; field_2545: null; field_2161: null }[]
            | Record<
                  number,
                  {
                      field_2146: LocationContainerAInstance[];
                      field_2546: undefined;
                      field_2544: number;
                      field_2545: null;
                      field_2161: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_5713.length; var1++) {
            this.field_2557[field_5713[var1]] = {
                field_2146: new Array<LocationContainerAInstance>(0),
                field_2546: undefined,
                field_2544: field_5714,
                field_2545: null,
                field_2161: null
            };
        }
        this.field_2558 = LODLevel.field_1573;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('1028 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1600, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_2547 = arg5;
        this.field_2548 = arg6;
        this.field_2549 = arg7;
        this.field_2550 = arg8;
        this.field_2146 = arg9;
        this.waterPatches = arg10;
        this.method_1642(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_2549 - this.field_2547 + 1) * MapConstants.field_1133,
                    MapConstants.field_1145,
                    (this.field_2550 - this.field_2548 + 1) * MapConstants.field_1133
                ])
            )
        );
        this.method_2128();
    }

    // 822 obf: bootstrap.bpu._iqr
    method_2073(): number | undefined {
        return this.field_2547;
    }

    // 822 obf: bootstrap.bpu._iqs
    method_2074(): number | undefined {
        return this.field_2548;
    }

    // 822 obf: bootstrap.bpu._iqt
    method_2126(): number {
        return (this.field_2549! - this.field_2547!) * MapConstants.field_1133;
    }

    // 822 obf: bootstrap.bpu._iqv
    method_2127(): boolean {
        return this.field_2558 === LODLevel.field_395;
    }

    // 822 obf: bootstrap.bpu._iqx
    method_2128(): void {
        const var1 = (this.method_1634() as { method_1672: () => unknown }).method_1672();
        for (let var2 = 0; var2 < this.field_2146!.length; var2++) {
            const var3 = this.field_2146![var2];
            if (!this.method_2129(var3)) {
                continue;
            }
            if (var3.field_1870.method_2004()) {
                (this.field_2551.push as ((arg0: typeof var3) => number) & typeof this.field_2551.push)(var3);
                continue;
            }
            const var4 = (this.method_2130 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_2130)(var3, var1);
            var3.field_2064 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.field_1870.method_2009 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.field_1870.method_2009>) &
                        typeof var3.field_1870.method_2009
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.field_1144 + var3.x,
                    this.squareZ! * MapConstants.field_1144 + var3.field_1519,
                    var3.angle
                )
            );
            this.field_2557[var4].field_2146.push(var5);
        }
        this.field_2146 = undefined;
    }

    // 822 obf: bootstrap.bpu._iqz
    method_2129(arg0?: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap._bnc
        field_1519: number;
        // 822 obf: bootstrap._dwb
        field_1870: {
            method_2004: () => unknown;
            method_2009: (
                arg0: { method_1710: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_1970: (arg0: unknown) => number;
            method_1971: (arg0: unknown) => number;
            method_2113: () => number;
            method_2114: () => number;
        };
        // 822 obf: bootstrap._zu
        field_1857: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.field_2547! || arg0.x > this.field_2549!) {
            return false;
        }
        if (arg0.field_1519 < this.field_2548! || arg0.field_1519 > this.field_2550!) {
            return false;
        }
        if (arg0.field_1870 === null) {
            throw new Error('1029 ' + arg0.field_1857 + '1029 ' + this.squareX + '1029 ' + this.squareZ);
        }
        return true;
    }

    // 822 obf: bootstrap.bpu._irb
    method_2130(
        arg0: {
            // 822 obf: bootstrap._dwb
            field_1870: {
                method_1970: (arg0: unknown) => number;
                method_1971: (arg0: unknown) => number;
                method_2113: () => number;
                method_2114: () => number;
            };
            // 822 obf: bootstrap._dwf
            angle: unknown;
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
            // 822 obf: bootstrap.level
            level: unknown;
            // 822 obf: bootstrap._dwd
            field_1871: number;
        },
        arg1: {
            // 822 obf: bootstrap._heq
            method_1710: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.field_1870.method_1970(arg0.angle);
        const var2 = arg0.field_1870.method_1971(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.field_1144) {
            var5 = MapConstants.field_1144 - 1;
        }
        let var6 = arg0.field_1519 - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.field_1519 + var2 + 1;
        if (var7 >= MapConstants.field_1144) {
            var7 = MapConstants.field_1144 - 1;
        }
        _ird: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.method_1710(
                    arg0.level,
                    this.squareX! * MapConstants.field_1144 + var8,
                    this.squareZ! * MapConstants.field_1144 + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.field_1578) === 0) {
                    var3 = false;
                    break _ird;
                }
            }
        }
        return this.getLODForDistance(arg0, var3);
    }

    // 822 obf: bootstrap.bpu._ih
    method_1529(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap._jft
            method_2115: (arg0: number) => unknown;

            // 822 obf: bootstrap._jfu
            method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1636();
        const var2 = this.method_1638();
        for (let var3 = 0; var3 < field_5713.length; var3++) {
            const var4 = field_5713[var3];
            if (var2 <= var4) {
                if (!this.method_2135(arg1, arg4, arg5, this.field_2557[var4], method_4687(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_2136(this.field_2557[var4], var4);
                if (this.field_2558 < var4) {
                    this.field_2558 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.field_395) {
            if (!this.method_2131(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_2133(this.field_2554, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_2133(this.field_2555 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_2132(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1637(var2);
            this.field_2558 = var2;
            for (let var6 = 0; var6 < field_5713.length; var6++) {
                const var7 = field_5713[var6];
                this.method_2134(arg0, this.field_2557[var7], var7, var2);
            }
            const var8 = this.method_1355();
            const var9 = this.method_1634();
            if (var2 === LODLevel.field_395) {
                for (let var10 = 0; var10 < this.field_2556.length; var10++) {
                    const var11 = this.field_2556[var10].method_1355() as {
                        // 822 obf: bootstrap._gya
                        method_1823: () => unknown;

                        // 822 obf: bootstrap._dqz
                        method_1865: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 822 obf: bootstrap._gyd
                        method_1816: () => void;
                    };
                    if (!var11.method_1823()) {
                        (
                            var8 as {
                                method_1237: (arg0: {
                                    // 822 obf: bootstrap._gya
                                    method_1823: () => unknown;

                                    // 822 obf: bootstrap._dqz
                                    method_1865: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 822 obf: bootstrap._gyd
                                    method_1816: () => void;
                                }) => void;
                            }
                        ).method_1237(var11);
                        var11.method_1865(arg0, (var9 as { method_2154: () => unknown }).method_2154(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_2556.length; var12++) {
                    const var13 = this.field_2556[var12].method_1355() as {
                        // 822 obf: bootstrap._gya
                        method_1823: () => unknown;

                        // 822 obf: bootstrap._dqz
                        method_1865: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 822 obf: bootstrap._gyd
                        method_1816: () => void;
                    };
                    if (var13.method_1823()) {
                        var13.method_1816();
                    }
                }
            }
            (this.method_1355() as { method_1868: (arg0: boolean) => void }).method_1868(true);
        }
    }

    // 822 obf: bootstrap.bpu._irk
    method_2131(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 822 obf: bootstrap._jft
            method_2115: (arg0: number) => unknown;

            // 822 obf: bootstrap._jfu
            method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_2556.length; var2++) {
            const var3 = this.field_2556[var2];
            var3.method_1529(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_2115: (arg0: unknown) => unknown; method_2116: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1636() !== LODLevel.field_395) {
                var1 = false;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.bpu._irl
    method_2132(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 822 obf: bootstrap._jft
            method_2115: (arg0: number) => unknown;

            // 822 obf: bootstrap._jfu
            method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_2132(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 822 obf: bootstrap._jft
            method_2115: (arg0: number) => unknown;

            // 822 obf: bootstrap._jfu
            method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_2553.length === 0 && this.field_2551.length > 0) {
            for (let var1 = 0; var1 < this.field_2551.length; var1++) {
                const var2 = this.field_2551[var1];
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
                    this.method_1634(),
                    var2.level as number,
                    var2.field_1857,
                    var2.field_1871,
                    var2.angle,
                    var2.field_2049,
                    !var2.field_2159,
                    this.squareX! * MapConstants.field_1144 + var2.x,
                    this.squareZ! * MapConstants.field_1144 + var2.field_1519,
                    var2.x - this.field_2547!,
                    var2.field_1519 - this.field_2548!,
                    var2.field_1617,
                    undefined,
                    var2.field_2054,
                    var2.field_2055
                );
                var3.method_1872(var4);
                this.field_2553.push(var4);
                (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var3);
                var4.method_1639(LODLevel.field_395);
            }
        }
        return this.method_2133(this.field_2553, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 822 obf: bootstrap.bpu._irm
    method_2133(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.method_1529 as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.method_1529>) &
                    typeof var3.method_1529
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1636() !== LODLevel.field_395) {
                var1 = false;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.bpu._irn
    getLODForDistance(
        arg0: {
            // 822 obf: bootstrap._dwb
            field_1870: {
                method_2113: () => number;
                method_2114: () => number;
                method_1970: (arg0: number) => number;
                method_1971: (arg0: number) => number;
            };
            // 822 obf: bootstrap._dwd
            field_1871: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.field_1870.method_2113();
        const var3 = arg0.field_1870.method_2114();
        const var4 = arg0.field_1871;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.field_2169) {
            var1 = LODLevel.field_395;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.field_2170) {
            var1 = LODLevel.field_395;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.field_395;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.field_1900) {
            var1 = LODLevel.field_395;
        } else {
            const var5 = arg0.field_1870.method_1970(0) * arg0.field_1870.method_1971(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.field_206;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.field_206;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.field_395;
        }
        return var1;
    }

    // 822 obf: bootstrap.bpu._iro
    method_2134(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._iqo
            field_2161: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_2161 !== null) {
            for (let var1 = 0; var1 < arg1.field_2161.length; var1++) {
                arg1.field_2161[var1].method_1637(arg3);
            }
            if (arg3 === LODLevel.field_395) {
                for (let var2 = 0; var2 < arg1.field_2161.length; var2++) {
                    arg1.field_2161[var2].method_2061();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_2161.length; var3++) {
                    arg1.field_2161[var3].method_2062();
                }
            }
        }
    }

    // 822 obf: bootstrap.bpu._irq
    method_2135(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._jft
            method_2115: (arg0: number) => unknown;

            // 822 obf: bootstrap._jfu
            method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 822 obf: bootstrap._ipx
            field_2146: LocationContainerAInstance[];
            // 822 obf: bootstrap._iqo
            field_2161: unknown;
            // 822 obf: bootstrap._iql
            field_2544: number;
            // 822 obf: bootstrap._iqn
            field_2545: null | undefined;
            // 822 obf: bootstrap._iqj
            field_2546?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_2135(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._jft
            method_2115: (arg0: number) => unknown;

            // 822 obf: bootstrap._jfu
            method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 822 obf: bootstrap._ipx
            field_2146: LocationContainerAInstance[];
            // 822 obf: bootstrap._iqo
            field_2161: unknown;
            // 822 obf: bootstrap._iql
            field_2544: number;
            // 822 obf: bootstrap._iqn
            field_2545: null | undefined;
            // 822 obf: bootstrap._iqj
            field_2546?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 822 obf: bootstrap._iqo
            field_2161: unknown;
            // 822 obf: bootstrap._nnl
            field_2162: unknown[];
        };

        if (arg3.field_2146.length === 0) {
            return true;
        }
        const var2 = this.method_1634();
        if (arg3.field_2161 === null) {
            if ((this.method_1634() as { method_2155: () => unknown }).method_2155() === BuildMode.field_52) {
                const var3: {
                    // 822 obf: bootstrap._iou
                    method_2123: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 822 obf: bootstrap._iov
                    method_2124: (arg0: string) => void;

                    // 822 obf: bootstrap._ior
                    method_2125: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_2156: () => {
                            // 822 obf: bootstrap._iou
                            method_2123: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 822 obf: bootstrap._iov
                            method_2124: (arg0: string) => void;

                            // 822 obf: bootstrap._ior
                            method_2125: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_2156();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_2547 + '_' + this.field_2548;
                if (arg3.field_2544 === field_5714 && field_5718 < field_5720) {
                    field_5718++;
                    var3.method_2123(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_2545 = arg1 as null | undefined;
                            arg3.field_2544 = field_5717;
                            field_5718--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_2545 = undefined;
                            arg3.field_2544 = field_5716;
                            field_5718--;
                        }
                    );
                    arg3.field_2544 = field_5715;
                }
                if (arg3.field_2545 === null) {
                    return false;
                }
                if (arg3.field_2544 === field_5717) {
                    try {
                        arg3.field_2546 = new (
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
                        )(arg4, arg5, arg0, this, arg3.field_2146, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_2546.method_2050 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_2050>) &
                                typeof arg3.field_2546.method_2050
                        )(arg3.field_2545);
                        arg3.field_2546.method_2054(AssetJobResult.field_1859, var1);
                    } catch ($ex) {
                        arg3.field_2546 = undefined;
                        arg3.field_2545 = undefined;
                        arg3.field_2544 = field_5716;
                        var3.method_2124(var4);
                    }
                }
            }
            if (arg3.field_2546 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { method_1674: () => unknown }).method_1674();
                const var7 = (var2 as { method_1672: () => unknown }).method_1672();
                let var8 = true;
                let var9 = true;
                _irs: for (let var10 = 0; var10 < arg3.field_2146.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_2146[var10];
                    const var12 = var11.field_2165;
                    if (var11.field_2166 === null) {
                        const var13 = (
                            var12 as {
                                field_1870: {
                                    method_2011: (
                                        arg0: {
                                            // 822 obf: bootstrap._jft
                                            method_2115: (arg0: number) => unknown;

                                            // 822 obf: bootstrap._jfu
                                            method_2116: (arg0: BuildCombinedLocationMain | undefined) => void;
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
                        ).field_1870.method_2011(
                            arg2,
                            var5,
                            (var12 as { field_1871: unknown }).field_1871,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2049: unknown }).field_2049,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_2166 as { renderModel: { method_156: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { method_155: () => void } }).renderModel.method_155();
                                var11.field_2559 = (
                                    var13 as typeof var13 & { renderModel: { method_939: () => { method_620: () => number[] } } }
                                ).renderModel
                                    .method_939()
                                    .method_620()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_2115(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.field_1144 + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.field_1144 + (var12 as { field_1519: number }).field_1519;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { method_1673: (arg0: number, arg1: number) => unknown }).method_1673(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                field_1870: {
                                    method_2007: (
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
                        ).field_1870.method_2007(
                            (var12 as { field_1870: unknown }).field_1870,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2159: unknown }).field_2159
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { field_1870: { method_1992: () => unknown } }).field_1870.method_1992();
                    if (var11.field_2050 === undefined) {
                        if (var18 === HillChange.field_829 || var18 === HillChange.field_830 || var18 === HillChange.field_831) {
                            var11.field_2050 = (
                                var12 as {
                                    field_1870: {
                                        method_2012: (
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
                            ).field_1870.method_2012(
                                (var12 as { field_1870: unknown }).field_1870,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_2159: unknown }).field_2159
                            ) as boolean | undefined;
                        } else {
                            var11.field_2050 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_2050 === false && var18 !== HillChange.field_828) {
                        var11.contourHeights = (
                            var12 as {
                                field_1870: {
                                    method_2013: (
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
                        ).field_1870.method_2013(
                            (var12 as { field_1870: unknown }).field_1870,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2159: unknown }).field_2159
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_2115(arg4)) {
                    return false;
                }
                arg3.field_2546 = new (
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
                    arg3.field_2146,
                    this.squareX,
                    this.squareZ,
                    (this.method_1634() as { method_2155: () => unknown }).method_2155() === BuildMode.field_52
                );
                arg2.method_2116(arg3.field_2546);
                if (arg3.field_2546.method_1044()) {
                    arg3.field_2546 = undefined;
                    return false;
                }
            }
            if (!arg3.field_2546.method_1044()) {
                return false;
            }
            if (!arg3.field_2546.method_2047()) {
                arg3.field_2546 = undefined;
                return false;
            }
            const var19 = arg3.field_2546.method_2075();
            if (var19 !== undefined) {
                const var20: {
                    // 822 obf: bootstrap._iou
                    method_2123: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 822 obf: bootstrap._iov
                    method_2124: (arg0: string) => void;

                    // 822 obf: bootstrap._ior
                    method_2125: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_2156: () => {
                            // 822 obf: bootstrap._iou
                            method_2123: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 822 obf: bootstrap._iov
                            method_2124: (arg0: string) => void;

                            // 822 obf: bootstrap._ior
                            method_2125: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_2156();
                var20.method_2125(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_2547 + '_' + this.field_2548,
                    var19.getData()
                );
            }
            var1 = arg3.field_2546.method_2046() as {
                // 822 obf: bootstrap._iqo
                field_2161: unknown;
                // 822 obf: bootstrap._nnl
                field_2162: unknown[];
            };
            arg3.field_2161 = var1.field_2161;
            for (let var21 = 0; var21 < var1.field_2162.length; var21++) {
                this.field_2556.push(
                    var1.field_2162[var21] as {
                        method_1355: () => unknown;
                        method_1998: () => number;
                        method_150: () => void;
                        method_1529: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_2115: (arg0: unknown) => unknown; method_2116: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1636: () => number;
                        method_1966: () => unknown;
                        method_1962: () => void;
                    }
                );
            }
            arg3.field_2546 = undefined;
            for (let var22 = 0; var22 < arg3.field_2146.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_2146[var22];
                var23.method_2153();
            }
            arg3.field_2545 = undefined;
        }
        return true;
    }

    // 822 obf: bootstrap.bpu._jk
    method_150(): void {
        for (let var1 = field_5713.length - 1; var1 >= 0; var1--) {
            this.method_2136(this.field_2557[field_5713[var1]], var1);
        }
        this.method_2137(this.field_2553);
        this.method_2137(this.field_2554);
        this.method_2137(this.field_2555 as Location[]);
        this.method_1637(LODLevel.field_1573);
        this.field_2558 = LODLevel.field_1573;
    }

    // 822 obf: bootstrap.bpu._iru
    method_2136(
        arg0: {
            // 822 obf: bootstrap._iqo
            field_2161: { method_150: () => void; method_1355: () => unknown }[] | null;
            // 822 obf: bootstrap._iqj
            field_2546?: { cancel: () => void } | undefined;
            // 822 obf: bootstrap._iqn
            field_2545: null;
            // 822 obf: bootstrap._iql
            field_2544: number;
        },
        arg1: number
    ): void {
        if (arg0.field_2161 !== null) {
            for (let var1 = 0; var1 < arg0.field_2161.length; var1++) {
                const var2 = arg0.field_2161[var1];
                var2.method_150();
                (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1355());
            }
            arg0.field_2161 = null;
        }
        for (let var3 = 0; var3 < this.field_2556.length; var3++) {
            if (this.field_2556[var3].method_1998() === arg1) {
                this.field_2556[var3].method_150();
                this.field_2556.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_2546 !== undefined) {
            arg0.field_2546.cancel();
            arg0.field_2546 = undefined;
        }
        arg0.field_2545 = null;
        arg0.field_2544 = field_5714;
    }

    // 822 obf: bootstrap.bpu._irv
    method_2137(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].method_150();
        }
        arg0.length = 0;
    }

    // 822 obf: bootstrap.bpu._irw
    method_2138(arg0: {
        // 822 obf: bootstrap._ptp
        method_2117: () => unknown;

        // 822 obf: bootstrap._bae
        getType: () => unknown;

        // 822 obf: bootstrap._ptk
        method_2118: () => number;

        // 822 obf: bootstrap._ptl
        method_2119: () => number;

        // 822 obf: bootstrap._ptn
        method_2120: (arg0: number) => void;

        // 822 obf: bootstrap._fwe
        method_1630: () => unknown;

        // 822 obf: bootstrap._fun
        method_1996: () => unknown;

        // 822 obf: bootstrap._fum
        method_1995: () => unknown;
    }): {} | null;
    method_2138(
        this: LocationContainer,
        arg0: {
            // 822 obf: bootstrap._ptp
            method_2117: () => unknown;

            // 822 obf: bootstrap._bae
            getType: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => number;

            // 822 obf: bootstrap._ptl
            method_2119: () => number;

            // 822 obf: bootstrap._ptn
            method_2120: (arg0: number) => void;

            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;

            // 822 obf: bootstrap._fum
            method_1995: () => unknown;
        }
    ): {} | null {
        if (arg0.method_2117() === undefined) {
            const var1 = this.method_2142(arg0);
            if (var1 !== undefined) {
                this.method_2139(arg0, null, false);
                return var1;
            }
        }
        this.method_2139(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.method_2118();
        const var5 = arg0.method_2119();
        arg0.method_2120(-1);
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
            this.method_1634(),
            arg0.method_1630() as number,
            var3,
            arg0.method_1996(),
            arg0.method_1995(),
            arg0.method_1996() === LocShape.field_1880,
            false,
            var4,
            var5,
            (var4 % MapConstants.field_1144) - this.field_2547!,
            (var5 % MapConstants.field_1144) - this.field_2548!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.method_2117()
        );
        var2.method_1872(var6);
        this.field_2554.push(var6);
        (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var2);
        var6.method_1639(LODLevel.field_395);
        this.method_1641(1);
        return var6;
    }

    // 822 obf: bootstrap.bpu._iry
    method_2036(
        arg0: {
            // 822 obf: bootstrap._bae
            getType: () => number;

            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => unknown;

            // 822 obf: bootstrap._ptl
            method_2119: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_2139(arg0, arg1, true);
        if (this.method_2139(arg0, arg1, false)) {
            return;
        } else {
            this.method_2140(arg0);
        }
    }

    // 822 obf: bootstrap.bpu._isa
    method_2139(
        arg0: {
            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => unknown;

            // 822 obf: bootstrap._ptl
            method_2119: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_2554.length; var1++) {
            const var2 = this.field_2554[var1];
            if (var2 !== arg1 && this.method_2144(arg0, var2)) {
                if (arg2 && !var2.method_1999()) {
                    continue;
                }
                var2.method_150();
                (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1355());
                this.field_2554.splice(var1, 1);
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bpu._isb
    method_2140(arg0: {
        // 822 obf: bootstrap._bae
        getType: () => number;

        // 822 obf: bootstrap._fwe
        method_1630: () => unknown;

        // 822 obf: bootstrap._ptk
        method_2118: () => unknown;

        // 822 obf: bootstrap._ptl
        method_2119: () => unknown;

        // 822 obf: bootstrap._fun
        method_1996: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1355: () => unknown;
                  method_1998: () => number;
                  method_150: () => void;
                  method_1529: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2115: (arg0: unknown) => unknown; method_2116: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1636: () => number;
                  method_1966: () => unknown;
                  method_1962: () => void;
              };
        for (let var3 = 0; var3 < this.field_2553.length; var3++) {
            var2 = this.field_2553[var3];
            if (!var2.method_1966() && (var1 === -1 || var1 === var2.getID()) && this.method_2144(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_2555.length; var4++) {
            var2 = this.field_2555[var4] as Location;
            if (!var2.method_1966() && (var1 === -1 || var1 === var2.getID()) && this.method_2144(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_2556.length; var5++) {
            var2 = this.field_2556[var5];
            if (!var2.method_1966() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.method_2144 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_2144)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_5713.length - 1; var6 >= 0; var6--) {
            if (this.method_2141(arg0, this.field_2557[field_5713[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bpu._isd
    method_2141(
        arg0: {
            // 822 obf: bootstrap._bae
            getType: () => unknown;

            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => unknown;

            // 822 obf: bootstrap._ptl
            method_2119: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;
        },
        arg1: {
            // 822 obf: bootstrap._iqo
            field_2161: { method_2057: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_2161 !== null) {
            for (let var1 = 0; var1 < arg1.field_2161.length; var1++) {
                const var2 = arg1.field_2161[var1].method_2057(
                    arg0.getType(),
                    arg0.method_1630(),
                    arg0.method_2118(),
                    arg0.method_2119(),
                    arg0.method_1996()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bpu._isf
    method_2142(arg0: {
        // 822 obf: bootstrap._bae
        getType: () => unknown;

        // 822 obf: bootstrap._fwe
        method_1630: () => unknown;

        // 822 obf: bootstrap._ptk
        method_2118: () => unknown;

        // 822 obf: bootstrap._ptl
        method_2119: () => unknown;

        // 822 obf: bootstrap._fun
        method_1996: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1355: () => unknown;
                  method_1998: () => number;
                  method_150: () => void;
                  method_1529: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2115: (arg0: unknown) => unknown; method_2116: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1636: () => number;
                  method_1966: () => unknown;
                  method_1962: () => void;
              };
        for (let var3 = 0; var3 < this.field_2553.length; var3++) {
            var2 = this.field_2553[var3];
            if (var2.method_1966() && var1 === var2.getID() && this.method_2144(arg0, var2)) {
                var2.method_1962();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_2555.length; var4++) {
            var2 = this.field_2555[var4] as Location;
            if (var2.method_1966() && var1 === var2.getID() && this.method_2144(arg0, var2)) {
                var2.method_1962();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_2556.length; var5++) {
            var2 = this.field_2556[var5];
            if (var2.method_1966() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.method_2144 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_2144)(arg0, var2)) {
                var2.method_1962();
                return var2;
            }
        }
        for (let var6 = field_5713.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_2143(arg0, this.field_2557[field_5713[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.bpu._ish
    method_2143(
        arg0: {
            // 822 obf: bootstrap._bae
            getType: () => unknown;

            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => unknown;

            // 822 obf: bootstrap._ptl
            method_2119: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;
        },
        arg1: {
            // 822 obf: bootstrap._iqo
            field_2161: { method_2058: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_2161 !== null) {
            for (let var1 = 0; var1 < arg1.field_2161.length; var1++) {
                const var2 = arg1.field_2161[var1].method_2058(
                    arg0.getType(),
                    arg0.method_1630(),
                    arg0.method_2118(),
                    arg0.method_2119(),
                    arg0.method_1996()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.bpu._isi
    method_2144(
        arg0: {
            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => unknown;

            // 822 obf: bootstrap._ptl
            method_2119: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.method_1961();
        return (
            arg0.method_1630() === arg1.method_1630() &&
            arg0.method_2118() === var1.x &&
            arg0.method_2119() === var1.field_1519 &&
            arg0.method_1996() === arg1.method_1996()
        );
    }

    // 822 obf: bootstrap.bpu._isj
    method_2145(
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        },
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        }
    ): void {
        this.method_2146(arg0, arg1);
        for (let var1 = field_5713.length - 1; var1 >= 0; var1--) {
            this.method_2147(arg0, arg1, this.field_2557[field_5713[var1]]);
        }
    }

    // 822 obf: bootstrap.bpu._isl
    method_2146(
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        },
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_2554.length; var1++) {
            const var2 = this.field_2554[var1];
            (var2.method_1355() as { method_251: (arg0: Float32Array<ArrayBuffer>) => void }).method_251(field_5723);
            if (field_5723[0] >= arg0.field_1460[0] && field_5723[0] <= arg1.field_1460[0] && field_5723[2] >= arg0.field_1460[2] && field_5723[2] <= arg1.field_1460[2]) {
                var2.method_150();
                (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1355());
                this.field_2554.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_2556.length; var3++) {
            const var4 = this.field_2556[var3];
            if (!var4.method_1966()) {
                continue;
            }
            (var4.method_1355() as { method_251: (arg0: Float32Array<ArrayBuffer>) => void }).method_251(field_5723);
            if (field_5723[0] >= arg0.field_1460[0] && field_5723[0] <= arg1.field_1460[0] && field_5723[2] >= arg0.field_1460[2] && field_5723[2] <= arg1.field_1460[2]) {
                var4.method_1962();
            }
        }
    }

    // 822 obf: bootstrap.bpu._ism
    method_2147(
        arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        },
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        },
        arg2: {
            // 822 obf: bootstrap._iqo
            field_2161: { method_2059: (arg0: { field_1460: unknown }, arg1: { field_1460: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_2161 !== null) {
            for (let var1 = 0; var1 < arg2.field_2161.length; var1++) {
                arg2.field_2161[var1].method_2059(arg0, arg1);
            }
        }
    }

    // 822 obf: bootstrap.bpu._isn
    method_2148(arg0: {
        // 822 obf: bootstrap._nou
        method_2121: () => unknown;

        // 822 obf: bootstrap._ptq
        method_2122: () => number;

        // 822 obf: bootstrap._ptn
        method_2120: (arg0: unknown) => void;

        // 822 obf: bootstrap._ptp
        method_2117: () => unknown;

        // 822 obf: bootstrap._bae
        getType: () => unknown;

        // 822 obf: bootstrap._ptk
        method_2118: () => number;

        // 822 obf: bootstrap._ptl
        method_2119: () => number;

        // 822 obf: bootstrap._fwe
        method_1630: () => unknown;

        // 822 obf: bootstrap._fun
        method_1996: () => unknown;

        // 822 obf: bootstrap._fum
        method_1995: () => unknown;
    }): boolean {
        const var1 = this.method_2149(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.method_1965()) {
            var1.method_1550(arg0.method_2121(), arg0.method_2122());
        } else {
            arg0.method_2120(var1.getID());
            const var2 = this.method_2138(arg0);
            if (!(var2 as { method_1965: () => unknown }).method_1965()) {
                throw new Error('1030 ');
            }
            (var2 as { method_1550: (arg0: unknown, arg1: number) => void }).method_1550(arg0.method_2121(), arg0.method_2122());
        }
        return true;
    }

    // 822 obf: bootstrap.bpu._isp
    method_2149(arg0: {
        // 822 obf: bootstrap._fwe
        method_1630: () => unknown;

        // 822 obf: bootstrap._ptk
        method_2118: () => unknown;

        // 822 obf: bootstrap._ptl
        method_2119: () => unknown;

        // 822 obf: bootstrap._fun
        method_1996: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.method_2150(this.field_2553, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_2150(this.field_2554, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_2150(this.field_2555 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (this.method_2150 as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) & typeof this.method_2150)(
            this.field_2556,
            arg0
        );
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_5713.length - 1; var2 >= 0; var2--) {
            var1 = this.method_2151(this.field_2557[field_5713[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 822 obf: bootstrap.bpu._isq
    method_2150(
        arg0: Location[],
        arg1: {
            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => unknown;

            // 822 obf: bootstrap._ptl
            method_2119: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.method_2144(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 822 obf: bootstrap.bpu._isr
    method_2151(
        arg0: {
            // 822 obf: bootstrap._iqo
            field_2161: { method_2060: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => unknown;

            // 822 obf: bootstrap._ptl
            method_2119: () => unknown;

            // 822 obf: bootstrap._fun
            method_1996: () => unknown;
        }
    ): unknown {
        if (arg0.field_2161 !== null) {
            for (let var1 = 0; var1 < arg0.field_2161.length; var1++) {
                const var2 = arg0.field_2161[var1].method_2060(
                    arg1.method_1630(),
                    arg1.method_2118(),
                    arg1.method_2119(),
                    arg1.method_1996()
                );
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 822 obf: bootstrap.bpu._ist
    method_2035(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.field_1145;
        const var2 = arg0[2] - this.squareZ! * MapConstants.field_1145;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_5723[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_5723[1] = 0;
            field_5723[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.method_243(quat4.method_548(this.waterPatches![var3].rotation, field_5724), field_5723);
            if (Math.abs(field_5723[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_5723[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 822 obf: bootstrap.bpu._isv
    method_2152(): void {
        const var1 = (this.method_1634() as { method_1674: () => unknown }).method_1674();
        for (let var2 = 0; var2 < field_5713.length; var2++) {
            const var3 = this.field_2557[field_5713[var2]];
            if (var3.field_2161 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_2146.length; var4++) {
                const var5 = var3.field_2146[var4];
                const var6 = var5.field_2165;
                const var7 = this.squareX! * MapConstants.field_1144 + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.field_1144 + (var6 as { field_1519: number }).field_1519;
                if ((var6 as { field_1870: { method_1969: (arg0: unknown, arg1: boolean) => unknown } }).field_1870.method_1969((var6 as { field_1871: unknown }).field_1871, !(var6 as { field_2159: unknown }).field_2159)) {
                    (
                        var1 as {
                            method_1972: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_1972(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { field_1870: { method_1970: (arg0: unknown) => unknown } }).field_1870.method_1970(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_1870: { method_1971: (arg0: unknown) => unknown } }).field_1870.method_1971(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_1870: { method_2016: (arg0: unknown) => number } }).field_1870.method_2016(
                            (var6 as { field_1871: unknown }).field_1871
                        ) === 0
                            ? var5.field_2559
                            : (var6 as { field_1870: { method_2016: (arg0: unknown) => unknown } }).field_1870.method_2016(
                                  (var6 as { field_1871: unknown }).field_1871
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
// 822 obf: bootstrap.bpu.a
class LocationContainerAInstanceImpl {
    // 822 obf: bootstrap.bpu.a._irf
    readonly field_2165: unknown;
    // 822 obf: bootstrap.bpu.a._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bpu.a._irg
    field_2166: { renderModel: { method_156: () => void } } | null;
    // 822 obf: bootstrap.bpu.a._irh
    field_2559: number;
    // 822 obf: bootstrap.bpu.a.height
    height: number | undefined;
    // 822 obf: bootstrap.bpu.a._fva
    field_2050: boolean | undefined;
    // 822 obf: bootstrap.bpu.a._hrp
    contourHeights: unknown;
    // 822 obf: bootstrap.bpu.a._fts
    field_2064: number;

    // 822 obf: bootstrap.bpu.a.<init>
    constructor(
        arg0: {
            // 822 obf: bootstrap._dwb
            field_1870: {
                method_2004: () => unknown;
                method_2009: (
                    arg0: { method_1710: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_1970: (arg0: unknown) => number;
                method_1971: (arg0: unknown) => number;
                method_2113: () => number;
                method_2114: () => number;
            };
            // 822 obf: bootstrap._fts
            field_2064: number;
            // 822 obf: bootstrap.level
            level: unknown;
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
            // 822 obf: bootstrap._dwf
            angle: unknown;
            // 822 obf: bootstrap._zu
            field_1857: unknown;
            // 822 obf: bootstrap._dwd
            field_1871: number;
        },
        arg1: unknown
    ) {
        this.field_2165 = arg0;
        this.field_1617 = arg1;
        this.field_2166 = null;
        this.field_2559 = 0;
        this.height = undefined;
        this.field_2050 = undefined;
        this.contourHeights = undefined;
        this.field_2064 = -1;
    }

    // 822 obf: bootstrap.bpu.a._iri
    method_2153(): void {
        if (this.field_2166 !== undefined && this.field_2166 !== null) {
            this.field_2166.renderModel.method_156();
        }
        this.field_2166 = null;
        this.height = undefined;
        this.field_2050 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
