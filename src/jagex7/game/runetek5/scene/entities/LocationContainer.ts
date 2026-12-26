import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { class_119 } from '../../../../unidentified/class_119';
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

// 854 obf: bootstrap.lc.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// Candidate method: _is = build
// Candidate method: _ivh = applyAddLocation
// Candidate method: _ivj = applyRemoveLocation
// Candidate method: _ivr = doesRequestMatchLocation
// Candidate method: _iwa = findRequestLocation
// Candidate method: _iwc = findRequestLocationInList
// Candidate method: _jl = destroy

// 854 obf: bootstrap.lc.o
const field_5449: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.field_648) {
        field_5449.push(var2);
    }
}
field_5449.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 854 obf: bootstrap.lc.j
const method_4645 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.field_978 || selector === LODLevel.field_975) {
        return class_119.field_1485;
    } else if (selector === LODLevel.LOW) {
        return class_119.field_1486;
    } else if (selector === LODLevel.field_977 || selector === LODLevel.field_458) {
        return class_119.field_1488;
    } else if (selector === LODLevel.field_976 || selector === LODLevel.HIGH || selector === LODLevel.field_729) {
        return class_119.field_1491;
    } else {
        throw new Error('1291 ' + arg0);
    }
};
// 854 obf: bootstrap.lc.n
const field_5450 = 0;
// 854 obf: bootstrap.lc.t
const field_5451 = 1;
// 854 obf: bootstrap.lc.b
const field_5452 = 2;
// 854 obf: bootstrap.lc.h
const field_5453 = 3;
// 854 obf: bootstrap.lc.i
let field_5454 = 0;
// 854 obf: bootstrap.lc.s
const field_5455 = 1;
// 854 obf: bootstrap.lc.m
const field_5456 = 3;
// 854 obf: bootstrap.lc.d
const field_5457 = CoordFine();
// 854 obf: bootstrap.lc.g
const field_5458 = new Array<unknown>(PointLightConstants.field_340);
// 854 obf: bootstrap.lc.k
const field_5459 = new Float32Array(3);
// 854 obf: bootstrap.lc.c
const field_5460 = quat4.create();
// 854 obf: bootstrap.lc
export class LocationContainer {
    // 854 obf: bootstrap.lc._cut
    squareX: number | undefined;
    // 854 obf: bootstrap.lc._cuv
    squareZ: number | undefined;
    // 854 obf: bootstrap.lc._itg
    field_1823: number | undefined;
    // 854 obf: bootstrap.lc._ith
    field_1824: number | undefined;
    // 854 obf: bootstrap.lc._itj
    field_1825: number | undefined;
    // 854 obf: bootstrap.lc._itl
    field_1826: number | undefined;
    // 854 obf: bootstrap.lc._itm
    field_1785:
        | {
              field_1579: {
                  method_1675: () => unknown;
                  method_1679: (
                      arg0: { method_1796: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_1555: (arg0: unknown) => number;
                  method_1556: (arg0: unknown) => number;
                  method_1797: () => number;
                  method_1798: () => number;
              };
              field_1716: number;
              level: unknown;
              x: number;
              field_948: number;
              angle: unknown;
              field_1695: unknown;
              field_1580: number;
          }[]
        | undefined;
    // 854 obf: bootstrap.lc._ito
    field_1827: {
        level: unknown;
        field_1695: unknown;
        field_1580: number;
        angle: unknown;
        field_1698: unknown;
        field_1798: unknown;
        x: number;
        field_948: number;
        field_1507: unknown;
        field_1703: unknown;
        field_1704: unknown;
    }[];
    // 854 obf: bootstrap.lc._bnv
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 854 obf: bootstrap.lc._itq
    field_1828: unknown[];
    // 854 obf: bootstrap.lc._its
    field_1829: Location[];
    // 854 obf: bootstrap.lc._itu
    field_1830: Location[];
    // 854 obf: bootstrap.lc._itv
    field_1831: unknown[];
    // 854 obf: bootstrap.lc._itx
    field_1832: {
        method_1079: () => unknown;
        method_1669: () => number;
        method_302: () => void;
        method_1616: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_1799: (arg0: unknown) => unknown; method_1800: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1452: () => number;
        method_1551: () => unknown;
        method_1547: () => void;
    }[];
    // 854 obf: bootstrap.lc._ity
    field_1833!: {
        field_1785: LocationContainerAInstance[];
        field_1822: undefined;
        field_1820: number;
        field_1821: null;
        field_1800: null;
    }[];
    // 854 obf: bootstrap.lc._iue
    field_1834: number;
    // 854 obf: bootstrap.bui._fue
    method_1079!: typeof Entity.prototype.method_1079;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._fuk
    method_1446!: typeof Entity.prototype.method_1446;
    // 854 obf: bootstrap.bui._ful
    method_1447!: typeof Entity.prototype.method_1447;
    // 854 obf: bootstrap.bui._fum
    method_1448!: typeof Entity.prototype.method_1448;
    // 854 obf: bootstrap.bui._fun
    method_1449!: typeof Entity.prototype.method_1449;
    // 854 obf: bootstrap.bui._fuo
    method_1450!: typeof Entity.prototype.method_1450;
    // 854 obf: bootstrap.bui._fuq
    method_1451!: typeof Entity.prototype.method_1451;
    // 854 obf: bootstrap.bui._fut
    method_1452!: typeof Entity.prototype.method_1452;
    // 854 obf: bootstrap.bui._fuv
    method_1453!: typeof Entity.prototype.method_1453;
    // 854 obf: bootstrap.bui._fuw
    method_1454!: typeof Entity.prototype.method_1454;
    // 854 obf: bootstrap.bui._fuy
    method_1455!: typeof Entity.prototype.method_1455;
    // 854 obf: bootstrap.bui._fuz
    method_1456!: typeof Entity.prototype.method_1456;
    // 854 obf: bootstrap.bui._fva
    method_1457!: typeof Entity.prototype.method_1457;
    // 854 obf: bootstrap.bui._fvc
    method_89!: typeof Entity.prototype.method_89;
    // 854 obf: bootstrap.bui._fvd
    method_1458!: typeof Entity.prototype.method_1458;
    // 854 obf: bootstrap.bui._fve
    method_989!: typeof Entity.prototype.method_989;
    // 854 obf: bootstrap.bui._fvg
    method_1459!: typeof Entity.prototype.method_1459;
    // 854 obf: bootstrap.bui._fvh
    method_1460!: typeof Entity.prototype.method_1460;
    // 854 obf: bootstrap.bui._fvj
    method_1461!: typeof Entity.prototype.method_1461;
    // 854 obf: bootstrap.bui._fvl
    method_1462!: typeof Entity.prototype.method_1462;
    // 854 obf: bootstrap.bui._fvm
    method_1463!: typeof Entity.prototype.method_1463;
    // 854 obf: bootstrap.bui._bdg
    method_828!: typeof Entity.prototype.method_828;
    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 854 obf: bootstrap.bui._fvo
    method_1464!: typeof Entity.prototype.method_1464;
    // 854 obf: bootstrap.bui._fvp
    method_1465!: typeof Entity.prototype.method_1465;
    // 854 obf: bootstrap.bui._jk
    method_1466!: typeof Entity.prototype.method_1466;
    // 854 obf: bootstrap.bui._jh
    method_1467!: typeof Entity.prototype.method_1467;
    // 854 obf: bootstrap.bui._fvr
    method_1468!: typeof Entity.prototype.method_1468;
    // 854 obf: bootstrap.bui._fvu
    method_1469!: typeof Entity.prototype.method_1469;
    // 854 obf: bootstrap.bui._fvw
    method_1470!: typeof Entity.prototype.method_1470;
    // 854 obf: bootstrap.bui._fvy
    method_1471!: typeof Entity.prototype.method_1471;
    // 854 obf: bootstrap.bui._fwa
    method_1472!: typeof Entity.prototype.method_1472;
    // 854 obf: bootstrap.bui._fwb
    method_1473!: typeof Entity.prototype.method_1473;
    // 854 obf: bootstrap.bui._fwc
    method_1474!: typeof Entity.prototype.method_1474;
    // 854 obf: bootstrap.bui._fwe
    method_1475!: typeof Entity.prototype.method_1475;
    // 854 obf: bootstrap.bui._fwg
    method_1476!: typeof Entity.prototype.method_1476;
    // 854 obf: bootstrap.bui._fwh
    method_1477!: typeof Entity.prototype.method_1477;
    // 854 obf: bootstrap.bui._fwl
    method_1478!: typeof Entity.prototype.method_1478;
    // 854 obf: bootstrap.bui._fwn
    method_1479!: typeof Entity.prototype.method_1479;
    // 854 obf: bootstrap.bui._fwp
    method_1480!: typeof Entity.prototype.method_1480;
    // 854 obf: bootstrap.bui._fwr
    method_1481!: typeof Entity.prototype.method_1481;
    // 854 obf: bootstrap.bui._fwt
    method_1482!: typeof Entity.prototype.method_1482;
    // 854 obf: bootstrap.bui._jr
    method_1483!: typeof Entity.prototype.method_1483;
    // 854 obf: bootstrap.bui._fwu
    method_1484!: typeof Entity.prototype.method_1484;
    // 854 obf: bootstrap.bui._fww
    method_1485!: typeof Entity.prototype.method_1485;
    // 854 obf: bootstrap.bui._fwy
    method_1486!: typeof Entity.prototype.method_1486;
    // 854 obf: bootstrap.bui._fxa
    method_1487!: typeof Entity.prototype.method_1487;
    // 854 obf: bootstrap.bui.node
    node!: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: unknown) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent!: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._ftr
    field_1508!: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509!: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510!: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512!: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513!: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515!: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516!: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517!: boolean;

    // 854 obf: bootstrap.lc.<init>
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
        arg9: typeof LocationContainer.prototype.field_1785,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_1823 = undefined;
        this.field_1824 = undefined;
        this.field_1825 = undefined;
        this.field_1826 = undefined;
        this.field_1785 = undefined;
        this.field_1827 = new Array<{
            level: unknown;
            field_1695: unknown;
            field_1580: number;
            angle: unknown;
            field_1698: unknown;
            field_1798: unknown;
            x: number;
            field_948: number;
            field_1507: unknown;
            field_1703: unknown;
            field_1704: unknown;
        }>(0);
        this.waterPatches = null;
        this.field_1828 = new Array<unknown>(0);
        this.field_1829 = new Array<Location>(0);
        this.field_1830 = new Array<Location>(0);
        this.field_1831 = new Array<unknown>(0);
        this.field_1832 = new Array<{
            // 854 obf: bootstrap._fue
            method_1079: () => unknown;

            // 854 obf: bootstrap._ftb
            method_1669: () => number;

            // 854 obf: bootstrap._jl
            method_302: () => void;

            // 854 obf: bootstrap._is
            method_1616: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 854 obf: bootstrap._jji
                    method_1799: (arg0: number) => unknown;

                    // 854 obf: bootstrap._jjj
                    method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 854 obf: bootstrap._fut
            method_1452: () => number;

            // 854 obf: bootstrap._bzp
            method_1551: () => unknown;

            // 854 obf: bootstrap._dui
            method_1547: () => void;
        }>(0);
        (this.field_1833 as
            | { field_1785: LocationContainerAInstance[]; field_1822: undefined; field_1820: number; field_1821: null; field_1800: null }[]
            | Record<
                  number,
                  {
                      field_1785: LocationContainerAInstance[];
                      field_1822: undefined;
                      field_1820: number;
                      field_1821: null;
                      field_1800: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_5449.length; var1++) {
            this.field_1833[field_5449[var1]] = {
                field_1785: new Array<LocationContainerAInstance>(0),
                field_1822: undefined,
                field_1820: field_5450,
                field_1821: null,
                field_1800: null
            };
        }
        this.field_1834 = LODLevel.field_648;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('1292 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1048, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_1823 = arg5;
        this.field_1824 = arg6;
        this.field_1825 = arg7;
        this.field_1826 = arg8;
        this.field_1785 = arg9;
        this.waterPatches = arg10;
        this.method_1458(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_1825 - this.field_1823 + 1) * MapConstants.field_982,
                    MapConstants.field_994,
                    (this.field_1826 - this.field_1824 + 1) * MapConstants.field_982
                ])
            )
        );
        this.method_1812();
    }

    // 854 obf: bootstrap.lc._iuf
    method_1790(): number | undefined {
        return this.field_1823;
    }

    // 854 obf: bootstrap.lc._iug
    method_1791(): number | undefined {
        return this.field_1824;
    }

    // 854 obf: bootstrap.lc._iuh
    method_1810(): number {
        return (this.field_1825! - this.field_1823!) * MapConstants.field_982;
    }

    // 854 obf: bootstrap.lc._iui
    method_1811(): boolean {
        return this.field_1834 === LODLevel.field_729;
    }

    // 854 obf: bootstrap.lc._iuk
    method_1812(): void {
        const var1 = (this.method_1450() as { method_1489: () => unknown }).method_1489();
        for (let var2 = 0; var2 < this.field_1785!.length; var2++) {
            const var3 = this.field_1785![var2];
            if (!this.method_1813(var3)) {
                continue;
            }
            if (var3.field_1579.method_1675()) {
                (this.field_1827.push as ((arg0: typeof var3) => number) & typeof this.field_1827.push)(var3);
                continue;
            }
            const var4 = (this.method_1814 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_1814)(var3, var1);
            var3.field_1716 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.field_1579.method_1679 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.field_1579.method_1679>) &
                        typeof var3.field_1579.method_1679
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.field_993 + var3.x,
                    this.squareZ! * MapConstants.field_993 + var3.field_948,
                    var3.angle
                )
            );
            this.field_1833[var4].field_1785.push(var5);
        }
        this.field_1785 = undefined;
    }

    // 854 obf: bootstrap.lc._ium
    method_1813(arg0?: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
        // 854 obf: bootstrap._dtq
        field_1579: {
            method_1675: () => unknown;
            method_1679: (
                arg0: { method_1796: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_1555: (arg0: unknown) => number;
            method_1556: (arg0: unknown) => number;
            method_1797: () => number;
            method_1798: () => number;
        };
        // 854 obf: bootstrap._zy
        field_1695: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.field_1823! || arg0.x > this.field_1825!) {
            return false;
        }
        if (arg0.field_948 < this.field_1824! || arg0.field_948 > this.field_1826!) {
            return false;
        }
        if (arg0.field_1579 === null) {
            throw new Error('1293 ' + arg0.field_1695 + '1293 ' + this.squareX + '1293 ' + this.squareZ);
        }
        return true;
    }

    // 854 obf: bootstrap.lc._iun
    method_1814(
        arg0: {
            // 854 obf: bootstrap._dtq
            field_1579: {
                method_1555: (arg0: unknown) => number;
                method_1556: (arg0: unknown) => number;
                method_1797: () => number;
                method_1798: () => number;
            };
            // 854 obf: bootstrap._dtu
            angle: unknown;
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap._bni
            field_948: number;
            // 854 obf: bootstrap.level
            level: unknown;
            // 854 obf: bootstrap._dts
            field_1580: number;
        },
        arg1: {
            // 854 obf: bootstrap._hev
            method_1796: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.field_1579.method_1555(arg0.angle);
        const var2 = arg0.field_1579.method_1556(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.field_993) {
            var5 = MapConstants.field_993 - 1;
        }
        let var6 = arg0.field_948 - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.field_948 + var2 + 1;
        if (var7 >= MapConstants.field_993) {
            var7 = MapConstants.field_993 - 1;
        }
        _iuo: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.method_1796(
                    arg0.level,
                    this.squareX! * MapConstants.field_993 + var8,
                    this.squareZ! * MapConstants.field_993 + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.field_1735) === 0) {
                    var3 = false;
                    break _iuo;
                }
            }
        }
        return this.getLODForDistance(arg0, var3);
    }

    // 854 obf: bootstrap.lc._is
    method_1616(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap._jji
            method_1799: (arg0: number) => unknown;

            // 854 obf: bootstrap._jjj
            method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1452();
        const var2 = this.method_1454();
        for (let var3 = 0; var3 < field_5449.length; var3++) {
            const var4 = field_5449[var3];
            if (var2 <= var4) {
                if (!this.method_1819(arg1, arg4, arg5, this.field_1833[var4], method_4645(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_1820(this.field_1833[var4], var4);
                if (this.field_1834 < var4) {
                    this.field_1834 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.field_729) {
            if (!this.method_1815(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_1817(this.field_1830, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_1817(this.field_1831 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_1816(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1453(var2);
            this.field_1834 = var2;
            for (let var6 = 0; var6 < field_5449.length; var6++) {
                const var7 = field_5449[var6];
                this.method_1818(arg0, this.field_1833[var7], var7, var2);
            }
            const var8 = this.method_1079();
            const var9 = this.method_1450();
            if (var2 === LODLevel.field_729) {
                for (let var10 = 0; var10 < this.field_1832.length; var10++) {
                    const var11 = this.field_1832[var10].method_1079() as {
                        // 854 obf: bootstrap._gyf
                        method_1708: () => unknown;

                        // 854 obf: bootstrap._dov
                        method_1754: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 854 obf: bootstrap._gyh
                        method_1764: () => void;
                    };
                    if (!var11.method_1708()) {
                        (
                            var8 as {
                                method_854: (arg0: {
                                    // 854 obf: bootstrap._gyf
                                    method_1708: () => unknown;

                                    // 854 obf: bootstrap._dov
                                    method_1754: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 854 obf: bootstrap._gyh
                                    method_1764: () => void;
                                }) => void;
                            }
                        ).method_854(var11);
                        var11.method_1754(arg0, (var9 as { method_1838: () => unknown }).method_1838(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_1832.length; var12++) {
                    const var13 = this.field_1832[var12].method_1079() as {
                        // 854 obf: bootstrap._gyf
                        method_1708: () => unknown;

                        // 854 obf: bootstrap._dov
                        method_1754: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 854 obf: bootstrap._gyh
                        method_1764: () => void;
                    };
                    if (var13.method_1708()) {
                        var13.method_1764();
                    }
                }
            }
            (this.method_1079() as { method_1757: (arg0: boolean) => void }).method_1757(true);
        }
    }

    // 854 obf: bootstrap.lc._iuu
    method_1815(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 854 obf: bootstrap._jji
            method_1799: (arg0: number) => unknown;

            // 854 obf: bootstrap._jjj
            method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_1832.length; var2++) {
            const var3 = this.field_1832[var2];
            var3.method_1616(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_1799: (arg0: unknown) => unknown; method_1800: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1452() !== LODLevel.field_729) {
                var1 = false;
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.lc._iuw
    method_1816(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 854 obf: bootstrap._jji
            method_1799: (arg0: number) => unknown;

            // 854 obf: bootstrap._jjj
            method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_1816(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 854 obf: bootstrap._jji
            method_1799: (arg0: number) => unknown;

            // 854 obf: bootstrap._jjj
            method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_1829.length === 0 && this.field_1827.length > 0) {
            for (let var1 = 0; var1 < this.field_1827.length; var1++) {
                const var2 = this.field_1827[var1];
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
                    this.method_1450(),
                    var2.level as number,
                    var2.field_1695,
                    var2.field_1580,
                    var2.angle,
                    var2.field_1698,
                    !var2.field_1798,
                    this.squareX! * MapConstants.field_993 + var2.x,
                    this.squareZ! * MapConstants.field_993 + var2.field_948,
                    var2.x - this.field_1823!,
                    var2.field_948 - this.field_1824!,
                    var2.field_1507,
                    undefined,
                    var2.field_1703,
                    var2.field_1704
                );
                var3.method_1761(var4);
                this.field_1829.push(var4);
                (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var3);
                var4.method_1455(LODLevel.field_729);
            }
        }
        return this.method_1817(this.field_1829, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 854 obf: bootstrap.lc._iux
    method_1817(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.method_1616 as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.method_1616>) &
                    typeof var3.method_1616
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1452() !== LODLevel.field_729) {
                var1 = false;
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.lc._iuy
    getLODForDistance(
        arg0: {
            // 854 obf: bootstrap._dtq
            field_1579: {
                method_1797: () => number;
                method_1798: () => number;
                method_1555: (arg0: number) => number;
                method_1556: (arg0: number) => number;
            };
            // 854 obf: bootstrap._dts
            field_1580: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.field_1579.method_1797();
        const var3 = arg0.field_1579.method_1798();
        const var4 = arg0.field_1580;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.field_1810) {
            var1 = LODLevel.field_729;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.field_1811) {
            var1 = LODLevel.field_729;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.field_729;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.field_1609) {
            var1 = LODLevel.field_729;
        } else {
            const var5 = arg0.field_1579.method_1555(0) * arg0.field_1579.method_1556(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.field_458;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.field_458;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.field_729;
        }
        return var1;
    }

    // 854 obf: bootstrap.lc._iuz
    method_1818(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._iud
            field_1800: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_1800 !== null) {
            for (let var1 = 0; var1 < arg1.field_1800.length; var1++) {
                arg1.field_1800[var1].method_1453(arg3);
            }
            if (arg3 === LODLevel.field_729) {
                for (let var2 = 0; var2 < arg1.field_1800.length; var2++) {
                    arg1.field_1800[var2].method_1778();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_1800.length; var3++) {
                    arg1.field_1800[var3].method_1779();
                }
            }
        }
    }

    // 854 obf: bootstrap.lc._iva
    method_1819(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._jji
            method_1799: (arg0: number) => unknown;

            // 854 obf: bootstrap._jjj
            method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 854 obf: bootstrap._itm
            field_1785: LocationContainerAInstance[];
            // 854 obf: bootstrap._iud
            field_1800: unknown;
            // 854 obf: bootstrap._iua
            field_1820: number;
            // 854 obf: bootstrap._iub
            field_1821: null | undefined;
            // 854 obf: bootstrap._itz
            field_1822?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_1819(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._jji
            method_1799: (arg0: number) => unknown;

            // 854 obf: bootstrap._jjj
            method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 854 obf: bootstrap._itm
            field_1785: LocationContainerAInstance[];
            // 854 obf: bootstrap._iud
            field_1800: unknown;
            // 854 obf: bootstrap._iua
            field_1820: number;
            // 854 obf: bootstrap._iub
            field_1821: null | undefined;
            // 854 obf: bootstrap._itz
            field_1822?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 854 obf: bootstrap._iud
            field_1800: unknown;
            // 854 obf: bootstrap._nse
            field_1801: unknown[];
        };

        if (arg3.field_1785.length === 0) {
            return true;
        }
        const var2 = this.method_1450();
        if (arg3.field_1800 === null) {
            if ((this.method_1450() as { method_1839: () => unknown }).method_1839() === BuildMode.field_501) {
                const var3: {
                    // 854 obf: bootstrap._isi
                    method_1807: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 854 obf: bootstrap._isk
                    method_1808: (arg0: string) => void;

                    // 854 obf: bootstrap._isf
                    method_1809: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_1840: () => {
                            // 854 obf: bootstrap._isi
                            method_1807: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 854 obf: bootstrap._isk
                            method_1808: (arg0: string) => void;

                            // 854 obf: bootstrap._isf
                            method_1809: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_1840();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_1823 + '_' + this.field_1824;
                if (arg3.field_1820 === field_5450 && field_5454 < field_5456) {
                    field_5454++;
                    var3.method_1807(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_1821 = arg1 as null | undefined;
                            arg3.field_1820 = field_5453;
                            field_5454--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_1821 = undefined;
                            arg3.field_1820 = field_5452;
                            field_5454--;
                        }
                    );
                    arg3.field_1820 = field_5451;
                }
                if (arg3.field_1821 === null) {
                    return false;
                }
                if (arg3.field_1820 === field_5453) {
                    try {
                        arg3.field_1822 = new (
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
                        )(arg4, arg5, arg0, this, arg3.field_1785, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_1822.method_1536 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_1536>) &
                                typeof arg3.field_1822.method_1536
                        )(arg3.field_1821);
                        arg3.field_1822.method_1540(AssetJobResult.field_1570, var1);
                    } catch ($ex) {
                        arg3.field_1822 = undefined;
                        arg3.field_1821 = undefined;
                        arg3.field_1820 = field_5452;
                        var3.method_1808(var4);
                    }
                }
            }
            if (arg3.field_1822 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { method_1491: () => unknown }).method_1491();
                const var7 = (var2 as { method_1489: () => unknown }).method_1489();
                let var8 = true;
                let var9 = true;
                _ivc: for (let var10 = 0; var10 < arg3.field_1785.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_1785[var10];
                    const var12 = var11.field_1804;
                    if (var11.field_1805 === null) {
                        const var13 = (
                            var12 as {
                                field_1579: {
                                    method_1681: (
                                        arg0: {
                                            // 854 obf: bootstrap._jji
                                            method_1799: (arg0: number) => unknown;

                                            // 854 obf: bootstrap._jjj
                                            method_1800: (arg0: BuildCombinedLocationMain | undefined) => void;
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
                        ).field_1579.method_1681(
                            arg2,
                            var5,
                            (var12 as { field_1580: unknown }).field_1580,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_1698: unknown }).field_1698,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_1805 as { renderModel: { method_128: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { method_129: () => void } }).renderModel.method_129();
                                var11.field_1835 = (
                                    var13 as typeof var13 & { renderModel: { method_89: () => { method_60: () => number[] } } }
                                ).renderModel
                                    .method_89()
                                    .method_60()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_1799(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.field_993 + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.field_993 + (var12 as { field_948: number }).field_948;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { method_1490: (arg0: number, arg1: number) => unknown }).method_1490(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                field_1579: {
                                    method_1677: (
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
                        ).field_1579.method_1677(
                            (var12 as { field_1579: unknown }).field_1579,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_1798: unknown }).field_1798
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { field_1579: { method_1581: () => unknown } }).field_1579.method_1581();
                    if (var11.field_1699 === undefined) {
                        if (var18 === HillChange.field_883 || var18 === HillChange.field_884 || var18 === HillChange.field_885) {
                            var11.field_1699 = (
                                var12 as {
                                    field_1579: {
                                        method_1682: (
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
                            ).field_1579.method_1682(
                                (var12 as { field_1579: unknown }).field_1579,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_1798: unknown }).field_1798
                            ) as boolean | undefined;
                        } else {
                            var11.field_1699 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_1699 === false && var18 !== HillChange.field_882) {
                        var11.contourHeights = (
                            var12 as {
                                field_1579: {
                                    method_1683: (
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
                        ).field_1579.method_1683(
                            (var12 as { field_1579: unknown }).field_1579,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_1798: unknown }).field_1798
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_1799(arg4)) {
                    return false;
                }
                arg3.field_1822 = new (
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
                    arg3.field_1785,
                    this.squareX,
                    this.squareZ,
                    (this.method_1450() as { method_1839: () => unknown }).method_1839() === BuildMode.field_501
                );
                arg2.method_1800(arg3.field_1822);
                if (arg3.field_1822.method_789()) {
                    arg3.field_1822 = undefined;
                    return false;
                }
            }
            if (!arg3.field_1822.method_789()) {
                return false;
            }
            if (!arg3.field_1822.method_1533()) {
                arg3.field_1822 = undefined;
                return false;
            }
            const var19 = arg3.field_1822.method_1792();
            if (var19 !== undefined) {
                const var20: {
                    // 854 obf: bootstrap._isi
                    method_1807: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 854 obf: bootstrap._isk
                    method_1808: (arg0: string) => void;

                    // 854 obf: bootstrap._isf
                    method_1809: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_1840: () => {
                            // 854 obf: bootstrap._isi
                            method_1807: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 854 obf: bootstrap._isk
                            method_1808: (arg0: string) => void;

                            // 854 obf: bootstrap._isf
                            method_1809: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_1840();
                var20.method_1809(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_1823 + '_' + this.field_1824,
                    var19.getData()
                );
            }
            var1 = arg3.field_1822.method_1532() as {
                // 854 obf: bootstrap._iud
                field_1800: unknown;
                // 854 obf: bootstrap._nse
                field_1801: unknown[];
            };
            arg3.field_1800 = var1.field_1800;
            for (let var21 = 0; var21 < var1.field_1801.length; var21++) {
                this.field_1832.push(
                    var1.field_1801[var21] as {
                        method_1079: () => unknown;
                        method_1669: () => number;
                        method_302: () => void;
                        method_1616: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_1799: (arg0: unknown) => unknown; method_1800: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1452: () => number;
                        method_1551: () => unknown;
                        method_1547: () => void;
                    }
                );
            }
            arg3.field_1822 = undefined;
            for (let var22 = 0; var22 < arg3.field_1785.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_1785[var22];
                var23.method_1837();
            }
            arg3.field_1821 = undefined;
        }
        return true;
    }

    // 854 obf: bootstrap.lc._jl
    method_302(): void {
        for (let var1 = field_5449.length - 1; var1 >= 0; var1--) {
            this.method_1820(this.field_1833[field_5449[var1]], var1);
        }
        this.method_1821(this.field_1829);
        this.method_1821(this.field_1830);
        this.method_1821(this.field_1831 as Location[]);
        this.method_1453(LODLevel.field_648);
        this.field_1834 = LODLevel.field_648;
    }

    // 854 obf: bootstrap.lc._ivd
    method_1820(
        arg0: {
            // 854 obf: bootstrap._iud
            field_1800: { method_302: () => void; method_1079: () => unknown }[] | null;
            // 854 obf: bootstrap._itz
            field_1822?: { cancel: () => void } | undefined;
            // 854 obf: bootstrap._iub
            field_1821: null;
            // 854 obf: bootstrap._iua
            field_1820: number;
        },
        arg1: number
    ): void {
        if (arg0.field_1800 !== null) {
            for (let var1 = 0; var1 < arg0.field_1800.length; var1++) {
                const var2 = arg0.field_1800[var1];
                var2.method_302();
                (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1079());
            }
            arg0.field_1800 = null;
        }
        for (let var3 = 0; var3 < this.field_1832.length; var3++) {
            if (this.field_1832[var3].method_1669() === arg1) {
                this.field_1832[var3].method_302();
                this.field_1832.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_1822 !== undefined) {
            arg0.field_1822.cancel();
            arg0.field_1822 = undefined;
        }
        arg0.field_1821 = null;
        arg0.field_1820 = field_5450;
    }

    // 854 obf: bootstrap.lc._ivf
    method_1821(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].method_302();
        }
        arg0.length = 0;
    }

    // 854 obf: bootstrap.lc._ivh
    method_1822(arg0: {
        // 854 obf: bootstrap._qcl
        method_1801: () => unknown;

        // 854 obf: bootstrap._baj
        getType: () => unknown;

        // 854 obf: bootstrap._qci
        method_1802: () => number;

        // 854 obf: bootstrap._qcj
        method_1803: () => number;

        // 854 obf: bootstrap._qck
        method_1804: (arg0: number) => void;

        // 854 obf: bootstrap._fuk
        method_1446: () => unknown;

        // 854 obf: bootstrap._fsy
        method_1667: () => unknown;

        // 854 obf: bootstrap._fsw
        method_1666: () => unknown;
    }): {} | null;
    method_1822(
        this: LocationContainer,
        arg0: {
            // 854 obf: bootstrap._qcl
            method_1801: () => unknown;

            // 854 obf: bootstrap._baj
            getType: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => number;

            // 854 obf: bootstrap._qcj
            method_1803: () => number;

            // 854 obf: bootstrap._qck
            method_1804: (arg0: number) => void;

            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;

            // 854 obf: bootstrap._fsw
            method_1666: () => unknown;
        }
    ): {} | null {
        if (arg0.method_1801() === undefined) {
            const var1 = this.method_1826(arg0);
            if (var1 !== undefined) {
                this.method_1823(arg0, null, false);
                return var1;
            }
        }
        this.method_1823(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.method_1802();
        const var5 = arg0.method_1803();
        arg0.method_1804(-1);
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
            this.method_1450(),
            arg0.method_1446() as number,
            var3,
            arg0.method_1667(),
            arg0.method_1666(),
            arg0.method_1667() === LocShape.field_1589,
            false,
            var4,
            var5,
            (var4 % MapConstants.field_993) - this.field_1823!,
            (var5 % MapConstants.field_993) - this.field_1824!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.method_1801()
        );
        var2.method_1761(var6);
        this.field_1830.push(var6);
        (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var2);
        var6.method_1455(LODLevel.field_729);
        this.method_1457(1);
        return var6;
    }

    // 854 obf: bootstrap.lc._ivj
    method_1710(
        arg0: {
            // 854 obf: bootstrap._baj
            getType: () => number;

            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => unknown;

            // 854 obf: bootstrap._qcj
            method_1803: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_1823(arg0, arg1, true);
        if (this.method_1823(arg0, arg1, false)) {
            return;
        } else {
            this.method_1824(arg0);
        }
    }

    // 854 obf: bootstrap.lc._ivl
    method_1823(
        arg0: {
            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => unknown;

            // 854 obf: bootstrap._qcj
            method_1803: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_1830.length; var1++) {
            const var2 = this.field_1830[var1];
            if (var2 !== arg1 && this.method_1828(arg0, var2)) {
                if (arg2 && !var2.method_1670()) {
                    continue;
                }
                var2.method_302();
                (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1079());
                this.field_1830.splice(var1, 1);
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.lc._ivm
    method_1824(arg0: {
        // 854 obf: bootstrap._baj
        getType: () => number;

        // 854 obf: bootstrap._fuk
        method_1446: () => unknown;

        // 854 obf: bootstrap._qci
        method_1802: () => unknown;

        // 854 obf: bootstrap._qcj
        method_1803: () => unknown;

        // 854 obf: bootstrap._fsy
        method_1667: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1079: () => unknown;
                  method_1669: () => number;
                  method_302: () => void;
                  method_1616: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_1799: (arg0: unknown) => unknown; method_1800: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1452: () => number;
                  method_1551: () => unknown;
                  method_1547: () => void;
              };
        for (let var3 = 0; var3 < this.field_1829.length; var3++) {
            var2 = this.field_1829[var3];
            if (!var2.method_1551() && (var1 === -1 || var1 === var2.getID()) && this.method_1828(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_1831.length; var4++) {
            var2 = this.field_1831[var4] as Location;
            if (!var2.method_1551() && (var1 === -1 || var1 === var2.getID()) && this.method_1828(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_1832.length; var5++) {
            var2 = this.field_1832[var5];
            if (!var2.method_1551() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.method_1828 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_1828)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_5449.length - 1; var6 >= 0; var6--) {
            if (this.method_1825(arg0, this.field_1833[field_5449[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.lc._ivn
    method_1825(
        arg0: {
            // 854 obf: bootstrap._baj
            getType: () => unknown;

            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => unknown;

            // 854 obf: bootstrap._qcj
            method_1803: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;
        },
        arg1: {
            // 854 obf: bootstrap._iud
            field_1800: { method_1774: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_1800 !== null) {
            for (let var1 = 0; var1 < arg1.field_1800.length; var1++) {
                const var2 = arg1.field_1800[var1].method_1774(
                    arg0.getType(),
                    arg0.method_1446(),
                    arg0.method_1802(),
                    arg0.method_1803(),
                    arg0.method_1667()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 854 obf: bootstrap.lc._ivo
    method_1826(arg0: {
        // 854 obf: bootstrap._baj
        getType: () => unknown;

        // 854 obf: bootstrap._fuk
        method_1446: () => unknown;

        // 854 obf: bootstrap._qci
        method_1802: () => unknown;

        // 854 obf: bootstrap._qcj
        method_1803: () => unknown;

        // 854 obf: bootstrap._fsy
        method_1667: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1079: () => unknown;
                  method_1669: () => number;
                  method_302: () => void;
                  method_1616: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_1799: (arg0: unknown) => unknown; method_1800: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1452: () => number;
                  method_1551: () => unknown;
                  method_1547: () => void;
              };
        for (let var3 = 0; var3 < this.field_1829.length; var3++) {
            var2 = this.field_1829[var3];
            if (var2.method_1551() && var1 === var2.getID() && this.method_1828(arg0, var2)) {
                var2.method_1547();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_1831.length; var4++) {
            var2 = this.field_1831[var4] as Location;
            if (var2.method_1551() && var1 === var2.getID() && this.method_1828(arg0, var2)) {
                var2.method_1547();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_1832.length; var5++) {
            var2 = this.field_1832[var5];
            if (var2.method_1551() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.method_1828 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_1828)(arg0, var2)) {
                var2.method_1547();
                return var2;
            }
        }
        for (let var6 = field_5449.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_1827(arg0, this.field_1833[field_5449[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.lc._ivq
    method_1827(
        arg0: {
            // 854 obf: bootstrap._baj
            getType: () => unknown;

            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => unknown;

            // 854 obf: bootstrap._qcj
            method_1803: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;
        },
        arg1: {
            // 854 obf: bootstrap._iud
            field_1800: { method_1775: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_1800 !== null) {
            for (let var1 = 0; var1 < arg1.field_1800.length; var1++) {
                const var2 = arg1.field_1800[var1].method_1775(
                    arg0.getType(),
                    arg0.method_1446(),
                    arg0.method_1802(),
                    arg0.method_1803(),
                    arg0.method_1667()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.lc._ivr
    method_1828(
        arg0: {
            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => unknown;

            // 854 obf: bootstrap._qcj
            method_1803: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.method_1546();
        return (
            arg0.method_1446() === arg1.method_1446() &&
            arg0.method_1802() === var1.x &&
            arg0.method_1803() === var1.field_948 &&
            arg0.method_1667() === arg1.method_1667()
        );
    }

    // 854 obf: bootstrap.lc._ivt
    method_1829(
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        },
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        }
    ): void {
        this.method_1830(arg0, arg1);
        for (let var1 = field_5449.length - 1; var1 >= 0; var1--) {
            this.method_1831(arg0, arg1, this.field_1833[field_5449[var1]]);
        }
    }

    // 854 obf: bootstrap.lc._ivv
    method_1830(
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        },
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_1830.length; var1++) {
            const var2 = this.field_1830[var1];
            (var2.method_1079() as { method_48: (arg0: Float32Array<ArrayBuffer>) => void }).method_48(field_5459);
            if (field_5459[0] >= arg0.field_1468[0] && field_5459[0] <= arg1.field_1468[0] && field_5459[2] >= arg0.field_1468[2] && field_5459[2] <= arg1.field_1468[2]) {
                var2.method_302();
                (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1079());
                this.field_1830.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_1832.length; var3++) {
            const var4 = this.field_1832[var3];
            if (!var4.method_1551()) {
                continue;
            }
            (var4.method_1079() as { method_48: (arg0: Float32Array<ArrayBuffer>) => void }).method_48(field_5459);
            if (field_5459[0] >= arg0.field_1468[0] && field_5459[0] <= arg1.field_1468[0] && field_5459[2] >= arg0.field_1468[2] && field_5459[2] <= arg1.field_1468[2]) {
                var4.method_1547();
            }
        }
    }

    // 854 obf: bootstrap.lc._ivx
    method_1831(
        arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        },
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: ArrayLike<number>;
        },
        arg2: {
            // 854 obf: bootstrap._iud
            field_1800: { method_1776: (arg0: { field_1468: unknown }, arg1: { field_1468: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_1800 !== null) {
            for (let var1 = 0; var1 < arg2.field_1800.length; var1++) {
                arg2.field_1800[var1].method_1776(arg0, arg1);
            }
        }
    }

    // 854 obf: bootstrap.lc._ivz
    method_1832(arg0: {
        // 854 obf: bootstrap._ntq
        method_1805: () => unknown;

        // 854 obf: bootstrap._qcn
        method_1806: () => number;

        // 854 obf: bootstrap._qck
        method_1804: (arg0: unknown) => void;

        // 854 obf: bootstrap._qcl
        method_1801: () => unknown;

        // 854 obf: bootstrap._baj
        getType: () => unknown;

        // 854 obf: bootstrap._qci
        method_1802: () => number;

        // 854 obf: bootstrap._qcj
        method_1803: () => number;

        // 854 obf: bootstrap._fuk
        method_1446: () => unknown;

        // 854 obf: bootstrap._fsy
        method_1667: () => unknown;

        // 854 obf: bootstrap._fsw
        method_1666: () => unknown;
    }): boolean {
        const var1 = this.method_1833(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.method_1550()) {
            var1.method_1650(arg0.method_1805(), arg0.method_1806());
        } else {
            arg0.method_1804(var1.getID());
            const var2 = this.method_1822(arg0);
            if (!(var2 as { method_1550: () => unknown }).method_1550()) {
                throw new Error('1294 ');
            }
            (var2 as { method_1650: (arg0: unknown, arg1: number) => void }).method_1650(arg0.method_1805(), arg0.method_1806());
        }
        return true;
    }

    // 854 obf: bootstrap.lc._iwa
    method_1833(arg0: {
        // 854 obf: bootstrap._fuk
        method_1446: () => unknown;

        // 854 obf: bootstrap._qci
        method_1802: () => unknown;

        // 854 obf: bootstrap._qcj
        method_1803: () => unknown;

        // 854 obf: bootstrap._fsy
        method_1667: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.method_1834(this.field_1829, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_1834(this.field_1830, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_1834(this.field_1831 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (this.method_1834 as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) & typeof this.method_1834)(
            this.field_1832,
            arg0
        );
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_5449.length - 1; var2 >= 0; var2--) {
            var1 = this.method_1835(this.field_1833[field_5449[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 854 obf: bootstrap.lc._iwc
    method_1834(
        arg0: Location[],
        arg1: {
            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => unknown;

            // 854 obf: bootstrap._qcj
            method_1803: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.method_1828(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 854 obf: bootstrap.lc._iwd
    method_1835(
        arg0: {
            // 854 obf: bootstrap._iud
            field_1800: { method_1777: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 854 obf: bootstrap._fuk
            method_1446: () => unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => unknown;

            // 854 obf: bootstrap._qcj
            method_1803: () => unknown;

            // 854 obf: bootstrap._fsy
            method_1667: () => unknown;
        }
    ): unknown {
        if (arg0.field_1800 !== null) {
            for (let var1 = 0; var1 < arg0.field_1800.length; var1++) {
                const var2 = arg0.field_1800[var1].method_1777(
                    arg1.method_1446(),
                    arg1.method_1802(),
                    arg1.method_1803(),
                    arg1.method_1667()
                );
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 854 obf: bootstrap.lc._iwf
    method_1709(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.field_994;
        const var2 = arg0[2] - this.squareZ! * MapConstants.field_994;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_5459[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_5459[1] = 0;
            field_5459[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.method_40(quat4.method_707(this.waterPatches![var3].rotation, field_5460), field_5459);
            if (Math.abs(field_5459[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_5459[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 854 obf: bootstrap.lc._iwg
    method_1836(): void {
        const var1 = (this.method_1450() as { method_1491: () => unknown }).method_1491();
        for (let var2 = 0; var2 < field_5449.length; var2++) {
            const var3 = this.field_1833[field_5449[var2]];
            if (var3.field_1800 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_1785.length; var4++) {
                const var5 = var3.field_1785[var4];
                const var6 = var5.field_1804;
                const var7 = this.squareX! * MapConstants.field_993 + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.field_993 + (var6 as { field_948: number }).field_948;
                if ((var6 as { field_1579: { method_1554: (arg0: unknown, arg1: boolean) => unknown } }).field_1579.method_1554((var6 as { field_1580: unknown }).field_1580, !(var6 as { field_1798: unknown }).field_1798)) {
                    (
                        var1 as {
                            method_1558: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_1558(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { field_1579: { method_1555: (arg0: unknown) => unknown } }).field_1579.method_1555(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_1579: { method_1556: (arg0: unknown) => unknown } }).field_1579.method_1556(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_1579: { method_1686: (arg0: unknown) => number } }).field_1579.method_1686(
                            (var6 as { field_1580: unknown }).field_1580
                        ) === 0
                            ? var5.field_1835
                            : (var6 as { field_1579: { method_1686: (arg0: unknown) => unknown } }).field_1579.method_1686(
                                  (var6 as { field_1580: unknown }).field_1580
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
// 854 obf: bootstrap.lc.a
class LocationContainerAInstanceImpl {
    // 854 obf: bootstrap.lc.a._iup
    readonly field_1804: unknown;
    // 854 obf: bootstrap.lc.a._fso
    field_1507: unknown;
    // 854 obf: bootstrap.lc.a._iur
    field_1805: { renderModel: { method_128: () => void } } | null;
    // 854 obf: bootstrap.lc.a._ius
    field_1835: number;
    // 854 obf: bootstrap.lc.a.height
    height: number | undefined;
    // 854 obf: bootstrap.lc.a._ftj
    field_1699: boolean | undefined;
    // 854 obf: bootstrap.lc.a._hwb
    contourHeights: unknown;
    // 854 obf: bootstrap.lc.a._fse
    field_1716: number;

    // 854 obf: bootstrap.lc.a.<init>
    constructor(
        arg0: {
            // 854 obf: bootstrap._dtq
            field_1579: {
                method_1675: () => unknown;
                method_1679: (
                    arg0: { method_1796: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_1555: (arg0: unknown) => number;
                method_1556: (arg0: unknown) => number;
                method_1797: () => number;
                method_1798: () => number;
            };
            // 854 obf: bootstrap._fse
            field_1716: number;
            // 854 obf: bootstrap.level
            level: unknown;
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap._bni
            field_948: number;
            // 854 obf: bootstrap._dtu
            angle: unknown;
            // 854 obf: bootstrap._zy
            field_1695: unknown;
            // 854 obf: bootstrap._dts
            field_1580: number;
        },
        arg1: unknown
    ) {
        this.field_1804 = arg0;
        this.field_1507 = arg1;
        this.field_1805 = null;
        this.field_1835 = 0;
        this.height = undefined;
        this.field_1699 = undefined;
        this.contourHeights = undefined;
        this.field_1716 = -1;
    }

    // 854 obf: bootstrap.lc.a._iut
    method_1837(): void {
        if (this.field_1805 !== undefined && this.field_1805 !== null) {
            this.field_1805.renderModel.method_128();
        }
        this.field_1805 = null;
        this.height = undefined;
        this.field_1699 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
