import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { class_34 } from '../../../../unidentified/class_34';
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

// 783 obf: bootstrap.bih.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// Candidate method: _ia = build
// Candidate method: _iky = applyRemoveLocation
// Candidate method: _ilh = doesRequestMatchLocation
// Candidate method: _iln = findRequestLocation
// Candidate method: _ilo = findRequestLocationInList
// Candidate method: _it = destroy

// 783 obf: bootstrap.bih.n
const field_5500: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.field_1522) {
        field_5500.push(var2);
    }
}
field_5500.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 783 obf: bootstrap.bih.i
const method_4481 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.field_1521 || selector === LODLevel.field_1503) {
        return class_34.field_2239;
    } else if (selector === LODLevel.LOW) {
        return class_34.field_2240;
    } else if (selector === LODLevel.field_1520 || selector === LODLevel.field_960) {
        return class_34.field_2242;
    } else if (selector === LODLevel.field_1519 || selector === LODLevel.HIGH || selector === LODLevel.field_1183) {
        return class_34.field_2245;
    } else {
        throw new Error('1181 ' + arg0);
    }
};
// 783 obf: bootstrap.bih.m
const field_5501 = 0;
// 783 obf: bootstrap.bih.s
const field_5502 = 1;
// 783 obf: bootstrap.bih.b
const field_5503 = 2;
// 783 obf: bootstrap.bih.g
const field_5504 = 3;
// 783 obf: bootstrap.bih.h
let field_5505 = 0;
// 783 obf: bootstrap.bih.r
const field_5506 = 1;
// 783 obf: bootstrap.bih.k
const field_5507 = 3;
// 783 obf: bootstrap.bih.d
const field_5508 = CoordFine();
// 783 obf: bootstrap.bih.f
const field_5509 = new Array<unknown>(PointLightConstants.field_848);
// 783 obf: bootstrap.bih.j
const field_5510 = new Float32Array(3);
// 783 obf: bootstrap.bih.c
const field_5511 = quat4.create();
// 783 obf: bootstrap.bih
export class LocationContainer {
    // 783 obf: bootstrap.bih._cst
    squareX: number | undefined;
    // 783 obf: bootstrap.bih._csu
    squareZ: number | undefined;
    // 783 obf: bootstrap.bih._iim
    field_2662: number | undefined;
    // 783 obf: bootstrap.bih._iio
    field_2663: number | undefined;
    // 783 obf: bootstrap.bih._iiq
    field_2664: number | undefined;
    // 783 obf: bootstrap.bih._iis
    field_2665: number | undefined;
    // 783 obf: bootstrap.bih._iiu
    field_2612:
        | {
              field_2307: {
                  method_2093: () => unknown;
                  method_2096: (
                      arg0: { method_2198: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_1965: (arg0: unknown) => number;
                  method_1966: (arg0: unknown) => number;
                  method_2199: () => number;
                  method_2200: () => number;
              };
              field_2580: number;
              level: unknown;
              x: number;
              field_1784: number;
              angle: unknown;
              field_2349: unknown;
              field_2308: number;
          }[]
        | undefined;
    // 783 obf: bootstrap.bih._iiv
    field_2666: {
        level: unknown;
        field_2349: unknown;
        field_2308: number;
        angle: unknown;
        field_2564: unknown;
        field_2625: unknown;
        x: number;
        field_1784: number;
        field_1663: unknown;
        field_2569: unknown;
        field_2570: unknown;
    }[];
    // 783 obf: bootstrap.bih._bnh
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 783 obf: bootstrap.bih._iix
    field_2667: unknown[];
    // 783 obf: bootstrap.bih._iiz
    field_2668: Location[];
    // 783 obf: bootstrap.bih._ija
    field_2669: Location[];
    // 783 obf: bootstrap.bih._ijc
    field_2670: unknown[];
    // 783 obf: bootstrap.bih._ije
    field_2671: {
        method_1337: () => unknown;
        method_2089: () => number;
        method_68: () => void;
        method_2043: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_2201: (arg0: unknown) => unknown; method_2202: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1634: () => number;
        method_219: () => unknown;
        method_1958: () => void;
    }[];
    // 783 obf: bootstrap.bih._ijg
    field_2672!: {
        field_2612: LocationContainerAInstance[];
        field_2661: undefined;
        field_2659: number;
        field_2660: null;
        field_2627: null;
    }[];
    // 783 obf: bootstrap.bih._ijn
    field_2673: number;
    // 783 obf: bootstrap.sx._fqd
    method_1337!: typeof Entity.prototype.method_1337;
    // 783 obf: bootstrap.sx._fqf
    method_1458!: typeof Entity.prototype.method_1458;
    // 783 obf: bootstrap.sx._fqg
    method_1445!: typeof Entity.prototype.method_1445;
    // 783 obf: bootstrap.sx._fqh
    method_53!: typeof Entity.prototype.method_53;
    // 783 obf: bootstrap.sx._fqj
    method_1628!: typeof Entity.prototype.method_1628;
    // 783 obf: bootstrap.sx._fqk
    method_1629!: typeof Entity.prototype.method_1629;
    // 783 obf: bootstrap.sx._fql
    method_1630!: typeof Entity.prototype.method_1630;
    // 783 obf: bootstrap.sx._fqn
    method_1631!: typeof Entity.prototype.method_1631;
    // 783 obf: bootstrap.sx._fqo
    method_1632!: typeof Entity.prototype.method_1632;
    // 783 obf: bootstrap.sx._fqq
    method_1633!: typeof Entity.prototype.method_1633;
    // 783 obf: bootstrap.sx._fqs
    method_1634!: typeof Entity.prototype.method_1634;
    // 783 obf: bootstrap.sx._fqt
    method_1635!: typeof Entity.prototype.method_1635;
    // 783 obf: bootstrap.sx._fqv
    method_1636!: typeof Entity.prototype.method_1636;
    // 783 obf: bootstrap.sx._fqw
    method_1637!: typeof Entity.prototype.method_1637;
    // 783 obf: bootstrap.sx._fqx
    method_1638!: typeof Entity.prototype.method_1638;
    // 783 obf: bootstrap.sx._fqz
    method_1639!: typeof Entity.prototype.method_1639;
    // 783 obf: bootstrap.sx._frb
    method_1287!: typeof Entity.prototype.method_1287;
    // 783 obf: bootstrap.sx._frd
    method_1437!: typeof Entity.prototype.method_1437;
    // 783 obf: bootstrap.sx._frf
    method_1434!: typeof Entity.prototype.method_1434;
    // 783 obf: bootstrap.sx._frg
    method_1640!: typeof Entity.prototype.method_1640;
    // 783 obf: bootstrap.sx._frh
    method_1641!: typeof Entity.prototype.method_1641;
    // 783 obf: bootstrap.sx._fri
    method_1642!: typeof Entity.prototype.method_1642;
    // 783 obf: bootstrap.sx._frk
    method_1643!: typeof Entity.prototype.method_1643;
    // 783 obf: bootstrap.sx._frm
    method_1644!: typeof Entity.prototype.method_1644;
    // 783 obf: bootstrap.sx._bda
    method_745!: typeof Entity.prototype.method_745;
    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 783 obf: bootstrap.sx._frn
    method_1645!: typeof Entity.prototype.method_1645;
    // 783 obf: bootstrap.sx._fro
    method_1646!: typeof Entity.prototype.method_1646;
    // 783 obf: bootstrap.sx._is
    method_1647!: typeof Entity.prototype.method_1647;
    // 783 obf: bootstrap.sx._ir
    method_1648!: typeof Entity.prototype.method_1648;
    // 783 obf: bootstrap.sx._frq
    method_1649!: typeof Entity.prototype.method_1649;
    // 783 obf: bootstrap.sx._frt
    method_1650!: typeof Entity.prototype.method_1650;
    // 783 obf: bootstrap.sx._fru
    method_1651!: typeof Entity.prototype.method_1651;
    // 783 obf: bootstrap.sx._frv
    method_1652!: typeof Entity.prototype.method_1652;
    // 783 obf: bootstrap.sx._frw
    method_1653!: typeof Entity.prototype.method_1653;
    // 783 obf: bootstrap.sx._fry
    method_1654!: typeof Entity.prototype.method_1654;
    // 783 obf: bootstrap.sx._frz
    method_1655!: typeof Entity.prototype.method_1655;
    // 783 obf: bootstrap.sx._fsb
    method_1656!: typeof Entity.prototype.method_1656;
    // 783 obf: bootstrap.sx._fsc
    method_1657!: typeof Entity.prototype.method_1657;
    // 783 obf: bootstrap.sx._fsd
    method_1658!: typeof Entity.prototype.method_1658;
    // 783 obf: bootstrap.sx._fsg
    method_1659!: typeof Entity.prototype.method_1659;
    // 783 obf: bootstrap.sx._fsi
    method_1660!: typeof Entity.prototype.method_1660;
    // 783 obf: bootstrap.sx._fsj
    method_1661!: typeof Entity.prototype.method_1661;
    // 783 obf: bootstrap.sx._fsk
    method_1662!: typeof Entity.prototype.method_1662;
    // 783 obf: bootstrap.sx._fsm
    method_1663!: typeof Entity.prototype.method_1663;
    // 783 obf: bootstrap.sx._je
    method_1664!: typeof Entity.prototype.method_1664;
    // 783 obf: bootstrap.sx._fso
    method_1665!: typeof Entity.prototype.method_1665;
    // 783 obf: bootstrap.sx._fsq
    method_1666!: typeof Entity.prototype.method_1666;
    // 783 obf: bootstrap.sx._fss
    method_1667!: typeof Entity.prototype.method_1667;
    // 783 obf: bootstrap.sx._fst
    method_1668!: typeof Entity.prototype.method_1668;
    // 783 obf: bootstrap.sx.node
    node!: {
        method_1287: () => { getHeight: () => number };
        method_1437: (arg0: unknown) => void;
        method_615: (arg0: unknown) => void;
        method_1432: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 783 obf: bootstrap.sx.parent
    parent!: { method_1639: unknown } | null;
    // 783 obf: bootstrap.sx._fpn
    field_83!: number;
    // 783 obf: bootstrap.sx._fpp
    field_1659!: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level!: number;
    // 783 obf: bootstrap.sx._fol
    field_1663: unknown;
    // 783 obf: bootstrap.sx._csr
    world!: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 783 obf: bootstrap.sx._fpr
    field_1664!: number;
    // 783 obf: bootstrap.sx._fpt
    field_1665!: number;
    // 783 obf: bootstrap.sx._fpu
    field_1666!: boolean;
    // 783 obf: bootstrap.sx._fpv
    field_1667: unknown;
    // 783 obf: bootstrap.sx._fpx
    field_1668!: boolean;
    // 783 obf: bootstrap.sx._fpy
    field_1669!: number;
    // 783 obf: bootstrap.sx._frr
    field_1670: unknown;
    // 783 obf: bootstrap.sx._fpz
    field_1671!: boolean;
    // 783 obf: bootstrap.sx._fqb
    field_1672!: boolean;
    // 783 obf: bootstrap.sx._fqc
    field_1673!: boolean;

    // 783 obf: bootstrap.bih.<init>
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
        arg9: typeof LocationContainer.prototype.field_2612,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_2662 = undefined;
        this.field_2663 = undefined;
        this.field_2664 = undefined;
        this.field_2665 = undefined;
        this.field_2612 = undefined;
        this.field_2666 = new Array<{
            level: unknown;
            field_2349: unknown;
            field_2308: number;
            angle: unknown;
            field_2564: unknown;
            field_2625: unknown;
            x: number;
            field_1784: number;
            field_1663: unknown;
            field_2569: unknown;
            field_2570: unknown;
        }>(0);
        this.waterPatches = null;
        this.field_2667 = new Array<unknown>(0);
        this.field_2668 = new Array<Location>(0);
        this.field_2669 = new Array<Location>(0);
        this.field_2670 = new Array<unknown>(0);
        this.field_2671 = new Array<{
            // 783 obf: bootstrap._fqd
            method_1337: () => unknown;

            // 783 obf: bootstrap._foz
            method_2089: () => number;

            // 783 obf: bootstrap._it
            method_68: () => void;

            // 783 obf: bootstrap._ia
            method_2043: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 783 obf: bootstrap._iyk
                    method_2201: (arg0: number) => unknown;

                    // 783 obf: bootstrap._iym
                    method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 783 obf: bootstrap._fqs
            method_1634: () => number;

            // 783 obf: bootstrap._bze
            method_219: () => unknown;

            // 783 obf: bootstrap._dto
            method_1958: () => void;
        }>(0);
        (this.field_2672 as
            | { field_2612: LocationContainerAInstance[]; field_2661: undefined; field_2659: number; field_2660: null; field_2627: null }[]
            | Record<
                  number,
                  {
                      field_2612: LocationContainerAInstance[];
                      field_2661: undefined;
                      field_2659: number;
                      field_2660: null;
                      field_2627: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_5500.length; var1++) {
            this.field_2672[field_5500[var1]] = {
                field_2612: new Array<LocationContainerAInstance>(0),
                field_2661: undefined,
                field_2659: field_5501,
                field_2660: null,
                field_2627: null
            };
        }
        this.field_2673 = LODLevel.field_1522;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('1182 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_2298, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_2662 = arg5;
        this.field_2663 = arg6;
        this.field_2664 = arg7;
        this.field_2665 = arg8;
        this.field_2612 = arg9;
        this.waterPatches = arg10;
        this.method_1437(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_2664 - this.field_2662 + 1) * MapConstants.field_1586,
                    MapConstants.field_1598,
                    (this.field_2665 - this.field_2663 + 1) * MapConstants.field_1586
                ])
            )
        );
        this.method_2214();
    }

    // 783 obf: bootstrap.bih._ijo
    method_2164(): number | undefined {
        return this.field_2662;
    }

    // 783 obf: bootstrap.bih._ijp
    method_2165(): number | undefined {
        return this.field_2663;
    }

    // 783 obf: bootstrap.bih._ijr
    method_2212(): number {
        return (this.field_2664! - this.field_2662!) * MapConstants.field_1586;
    }

    // 783 obf: bootstrap.bih._ijt
    method_2213(): boolean {
        return this.field_2673 === LODLevel.field_1183;
    }

    // 783 obf: bootstrap.bih._iju
    method_2214(): void {
        const var1 = (this.method_1632() as { method_1669: () => unknown }).method_1669();
        for (let var2 = 0; var2 < this.field_2612!.length; var2++) {
            const var3 = this.field_2612![var2];
            if (!this.method_2215(var3)) {
                continue;
            }
            if (var3.field_2307.method_2093()) {
                (this.field_2666.push as ((arg0: typeof var3) => number) & typeof this.field_2666.push)(var3);
                continue;
            }
            const var4 = (this.method_2216 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_2216)(var3, var1);
            var3.field_2580 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.field_2307.method_2096 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.field_2307.method_2096>) &
                        typeof var3.field_2307.method_2096
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.field_1597 + var3.x,
                    this.squareZ! * MapConstants.field_1597 + var3.field_1784,
                    var3.angle
                )
            );
            this.field_2672[var4].field_2612.push(var5);
        }
        this.field_2612 = undefined;
    }

    // 783 obf: bootstrap.bih._ijw
    method_2215(arg0?: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap._bmu
        field_1784: number;
        // 783 obf: bootstrap._dta
        field_2307: {
            method_2093: () => unknown;
            method_2096: (
                arg0: { method_2198: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_1965: (arg0: unknown) => number;
            method_1966: (arg0: unknown) => number;
            method_2199: () => number;
            method_2200: () => number;
        };
        // 783 obf: bootstrap._zk
        field_2349: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.field_2662! || arg0.x > this.field_2664!) {
            return false;
        }
        if (arg0.field_1784 < this.field_2663! || arg0.field_1784 > this.field_2665!) {
            return false;
        }
        if (arg0.field_2307 === null) {
            throw new Error('1183 ' + arg0.field_2349 + '1183 ' + this.squareX + '1183 ' + this.squareZ);
        }
        return true;
    }

    // 783 obf: bootstrap.bih._ijy
    method_2216(
        arg0: {
            // 783 obf: bootstrap._dta
            field_2307: {
                method_1965: (arg0: unknown) => number;
                method_1966: (arg0: unknown) => number;
                method_2199: () => number;
                method_2200: () => number;
            };
            // 783 obf: bootstrap._dtc
            angle: unknown;
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
            // 783 obf: bootstrap.level
            level: unknown;
            // 783 obf: bootstrap._dtb
            field_2308: number;
        },
        arg1: {
            // 783 obf: bootstrap._gyl
            method_2198: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.field_2307.method_1965(arg0.angle);
        const var2 = arg0.field_2307.method_1966(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.field_1597) {
            var5 = MapConstants.field_1597 - 1;
        }
        let var6 = arg0.field_1784 - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.field_1784 + var2 + 1;
        if (var7 >= MapConstants.field_1597) {
            var7 = MapConstants.field_1597 - 1;
        }
        _ijz: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.method_2198(
                    arg0.level,
                    this.squareX! * MapConstants.field_1597 + var8,
                    this.squareZ! * MapConstants.field_1597 + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.field_2256) === 0) {
                    var3 = false;
                    break _ijz;
                }
            }
        }
        return this.getLODForDistance(arg0, var3);
    }

    // 783 obf: bootstrap.bih._ia
    method_2043(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap._iyk
            method_2201: (arg0: number) => unknown;

            // 783 obf: bootstrap._iym
            method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1634();
        const var2 = this.method_1636();
        for (let var3 = 0; var3 < field_5500.length; var3++) {
            const var4 = field_5500[var3];
            if (var2 <= var4) {
                if (!this.method_2221(arg1, arg4, arg5, this.field_2672[var4], method_4481(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_2222(this.field_2672[var4], var4);
                if (this.field_2673 < var4) {
                    this.field_2673 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.field_1183) {
            if (!this.method_2217(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_2219(this.field_2669, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_2219(this.field_2670 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_2218(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1635(var2);
            this.field_2673 = var2;
            for (let var6 = 0; var6 < field_5500.length; var6++) {
                const var7 = field_5500[var6];
                this.method_2220(arg0, this.field_2672[var7], var7, var2);
            }
            const var8 = this.method_1337();
            const var9 = this.method_1632();
            if (var2 === LODLevel.field_1183) {
                for (let var10 = 0; var10 < this.field_2671.length; var10++) {
                    const var11 = this.field_2671[var10].method_1337() as {
                        // 783 obf: bootstrap._grh
                        method_1443: () => unknown;

                        // 783 obf: bootstrap._dog
                        method_1428: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 783 obf: bootstrap._grk
                        method_1446: () => void;
                    };
                    if (!var11.method_1443()) {
                        (
                            var8 as {
                                method_1444: (arg0: {
                                    // 783 obf: bootstrap._grh
                                    method_1443: () => unknown;

                                    // 783 obf: bootstrap._dog
                                    method_1428: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 783 obf: bootstrap._grk
                                    method_1446: () => void;
                                }) => void;
                            }
                        ).method_1444(var11);
                        var11.method_1428(arg0, (var9 as { method_2240: () => unknown }).method_2240(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_2671.length; var12++) {
                    const var13 = this.field_2671[var12].method_1337() as {
                        // 783 obf: bootstrap._grh
                        method_1443: () => unknown;

                        // 783 obf: bootstrap._dog
                        method_1428: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 783 obf: bootstrap._grk
                        method_1446: () => void;
                    };
                    if (var13.method_1443()) {
                        var13.method_1446();
                    }
                }
            }
            (this.method_1337() as { method_1431: (arg0: boolean) => void }).method_1431(true);
        }
    }

    // 783 obf: bootstrap.bih._ikh
    method_2217(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 783 obf: bootstrap._iyk
            method_2201: (arg0: number) => unknown;

            // 783 obf: bootstrap._iym
            method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_2671.length; var2++) {
            const var3 = this.field_2671[var2];
            var3.method_2043(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_2201: (arg0: unknown) => unknown; method_2202: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1634() !== LODLevel.field_1183) {
                var1 = false;
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bih._iki
    method_2218(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 783 obf: bootstrap._iyk
            method_2201: (arg0: number) => unknown;

            // 783 obf: bootstrap._iym
            method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_2218(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 783 obf: bootstrap._iyk
            method_2201: (arg0: number) => unknown;

            // 783 obf: bootstrap._iym
            method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_2668.length === 0 && this.field_2666.length > 0) {
            for (let var1 = 0; var1 < this.field_2666.length; var1++) {
                const var2 = this.field_2666[var1];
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
                    this.method_1632(),
                    var2.level as number,
                    var2.field_2349,
                    var2.field_2308,
                    var2.angle,
                    var2.field_2564,
                    !var2.field_2625,
                    this.squareX! * MapConstants.field_1597 + var2.x,
                    this.squareZ! * MapConstants.field_1597 + var2.field_1784,
                    var2.x - this.field_2662!,
                    var2.field_1784 - this.field_2663!,
                    var2.field_1663,
                    undefined,
                    var2.field_2569,
                    var2.field_2570
                );
                var3.method_1440(var4);
                this.field_2668.push(var4);
                (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var3);
                var4.method_1637(LODLevel.field_1183);
            }
        }
        return this.method_2219(this.field_2668, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 783 obf: bootstrap.bih._ikj
    method_2219(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.method_2043 as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.method_2043>) &
                    typeof var3.method_2043
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1634() !== LODLevel.field_1183) {
                var1 = false;
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bih._ikl
    getLODForDistance(
        arg0: {
            // 783 obf: bootstrap._dta
            field_2307: {
                method_2199: () => number;
                method_2200: () => number;
                method_1965: (arg0: number) => number;
                method_1966: (arg0: number) => number;
            };
            // 783 obf: bootstrap._dtb
            field_2308: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.field_2307.method_2199();
        const var3 = arg0.field_2307.method_2200();
        const var4 = arg0.field_2308;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.field_2657) {
            var1 = LODLevel.field_1183;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.field_2658) {
            var1 = LODLevel.field_1183;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.field_1183;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.field_2558) {
            var1 = LODLevel.field_1183;
        } else {
            const var5 = arg0.field_2307.method_1965(0) * arg0.field_2307.method_1966(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.field_960;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.field_960;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.field_1183;
        }
        return var1;
    }

    // 783 obf: bootstrap.bih._ikn
    method_2220(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._ijl
            field_2627: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_2627 !== null) {
            for (let var1 = 0; var1 < arg1.field_2627.length; var1++) {
                arg1.field_2627[var1].method_1635(arg3);
            }
            if (arg3 === LODLevel.field_1183) {
                for (let var2 = 0; var2 < arg1.field_2627.length; var2++) {
                    arg1.field_2627[var2].method_2006();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_2627.length; var3++) {
                    arg1.field_2627[var3].method_2007();
                }
            }
        }
    }

    // 783 obf: bootstrap.bih._ikp
    method_2221(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._iyk
            method_2201: (arg0: number) => unknown;

            // 783 obf: bootstrap._iym
            method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 783 obf: bootstrap._iiu
            field_2612: LocationContainerAInstance[];
            // 783 obf: bootstrap._ijl
            field_2627: unknown;
            // 783 obf: bootstrap._ijj
            field_2659: number;
            // 783 obf: bootstrap._ijk
            field_2660: null | undefined;
            // 783 obf: bootstrap._iji
            field_2661?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_2221(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._iyk
            method_2201: (arg0: number) => unknown;

            // 783 obf: bootstrap._iym
            method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 783 obf: bootstrap._iiu
            field_2612: LocationContainerAInstance[];
            // 783 obf: bootstrap._ijl
            field_2627: unknown;
            // 783 obf: bootstrap._ijj
            field_2659: number;
            // 783 obf: bootstrap._ijk
            field_2660: null | undefined;
            // 783 obf: bootstrap._iji
            field_2661?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 783 obf: bootstrap._ijl
            field_2627: unknown;
            // 783 obf: bootstrap._myb
            field_2628: unknown[];
        };

        if (arg3.field_2612.length === 0) {
            return true;
        }
        const var2 = this.method_1632();
        if (arg3.field_2627 === null) {
            if ((this.method_1632() as { method_2241: () => unknown }).method_2241() === BuildMode.field_1038) {
                const var3: {
                    // 783 obf: bootstrap._ihh
                    method_2209: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 783 obf: bootstrap._ihj
                    method_2210: (arg0: string) => void;

                    // 783 obf: bootstrap._ihf
                    method_2211: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_2242: () => {
                            // 783 obf: bootstrap._ihh
                            method_2209: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 783 obf: bootstrap._ihj
                            method_2210: (arg0: string) => void;

                            // 783 obf: bootstrap._ihf
                            method_2211: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_2242();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_2662 + '_' + this.field_2663;
                if (arg3.field_2659 === field_5501 && field_5505 < field_5507) {
                    field_5505++;
                    var3.method_2209(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_2660 = arg1 as null | undefined;
                            arg3.field_2659 = field_5504;
                            field_5505--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_2660 = undefined;
                            arg3.field_2659 = field_5503;
                            field_5505--;
                        }
                    );
                    arg3.field_2659 = field_5502;
                }
                if (arg3.field_2660 === null) {
                    return false;
                }
                if (arg3.field_2659 === field_5504) {
                    try {
                        arg3.field_2661 = new (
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
                        )(arg4, arg5, arg0, this, arg3.field_2612, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_2661.method_2150 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_2150>) &
                                typeof arg3.field_2661.method_2150
                        )(arg3.field_2660);
                        arg3.field_2661.method_2154(AssetJobResult.field_2588, var1);
                    } catch ($ex) {
                        arg3.field_2661 = undefined;
                        arg3.field_2660 = undefined;
                        arg3.field_2659 = field_5503;
                        var3.method_2210(var4);
                    }
                }
            }
            if (arg3.field_2661 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { method_1671: () => unknown }).method_1671();
                const var7 = (var2 as { method_1669: () => unknown }).method_1669();
                let var8 = true;
                let var9 = true;
                _ikr: for (let var10 = 0; var10 < arg3.field_2612.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_2612[var10];
                    const var12 = var11.field_2631;
                    if (var11.field_2632 === null) {
                        const var13 = (
                            var12 as {
                                field_2307: {
                                    method_2097: (
                                        arg0: {
                                            // 783 obf: bootstrap._iyk
                                            method_2201: (arg0: number) => unknown;

                                            // 783 obf: bootstrap._iym
                                            method_2202: (arg0: BuildCombinedLocationMain | undefined) => void;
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
                        ).field_2307.method_2097(
                            arg2,
                            var5,
                            (var12 as { field_2308: unknown }).field_2308,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2564: unknown }).field_2564,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_2632 as { renderModel: { method_66: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { method_65: () => void } }).renderModel.method_65();
                                var11.field_2674 = (
                                    var13 as typeof var13 & { renderModel: { method_1287: () => { method_1243: () => number[] } } }
                                ).renderModel
                                    .method_1287()
                                    .method_1243()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_2201(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.field_1597 + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.field_1597 + (var12 as { field_1784: number }).field_1784;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { method_1670: (arg0: number, arg1: number) => unknown }).method_1670(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                field_2307: {
                                    method_2095: (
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
                        ).field_2307.method_2095(
                            (var12 as { field_2307: unknown }).field_2307,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2625: unknown }).field_2625
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { field_2307: { method_2084: () => unknown } }).field_2307.method_2084();
                    if (var11.field_2565 === undefined) {
                        if (var18 === HillChange.field_952 || var18 === HillChange.field_953 || var18 === HillChange.field_954) {
                            var11.field_2565 = (
                                var12 as {
                                    field_2307: {
                                        method_2098: (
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
                            ).field_2307.method_2098(
                                (var12 as { field_2307: unknown }).field_2307,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_2625: unknown }).field_2625
                            ) as boolean | undefined;
                        } else {
                            var11.field_2565 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_2565 === false && var18 !== HillChange.field_951) {
                        var11.contourHeights = (
                            var12 as {
                                field_2307: {
                                    method_2099: (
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
                        ).field_2307.method_2099(
                            (var12 as { field_2307: unknown }).field_2307,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_2625: unknown }).field_2625
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_2201(arg4)) {
                    return false;
                }
                arg3.field_2661 = new (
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
                    arg3.field_2612,
                    this.squareX,
                    this.squareZ,
                    (this.method_1632() as { method_2241: () => unknown }).method_2241() === BuildMode.field_1038
                );
                arg2.method_2202(arg3.field_2661);
                if (arg3.field_2661.method_1350()) {
                    arg3.field_2661 = undefined;
                    return false;
                }
            }
            if (!arg3.field_2661.method_1350()) {
                return false;
            }
            if (!arg3.field_2661.method_2147()) {
                arg3.field_2661 = undefined;
                return false;
            }
            const var19 = arg3.field_2661.method_2166();
            if (var19 !== undefined) {
                const var20: {
                    // 783 obf: bootstrap._ihh
                    method_2209: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 783 obf: bootstrap._ihj
                    method_2210: (arg0: string) => void;

                    // 783 obf: bootstrap._ihf
                    method_2211: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_2242: () => {
                            // 783 obf: bootstrap._ihh
                            method_2209: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 783 obf: bootstrap._ihj
                            method_2210: (arg0: string) => void;

                            // 783 obf: bootstrap._ihf
                            method_2211: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_2242();
                var20.method_2211(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_2662 + '_' + this.field_2663,
                    var19.getData()
                );
            }
            var1 = arg3.field_2661.method_2146() as {
                // 783 obf: bootstrap._ijl
                field_2627: unknown;
                // 783 obf: bootstrap._myb
                field_2628: unknown[];
            };
            arg3.field_2627 = var1.field_2627;
            for (let var21 = 0; var21 < var1.field_2628.length; var21++) {
                this.field_2671.push(
                    var1.field_2628[var21] as {
                        method_1337: () => unknown;
                        method_2089: () => number;
                        method_68: () => void;
                        method_2043: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_2201: (arg0: unknown) => unknown; method_2202: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1634: () => number;
                        method_219: () => unknown;
                        method_1958: () => void;
                    }
                );
            }
            arg3.field_2661 = undefined;
            for (let var22 = 0; var22 < arg3.field_2612.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_2612[var22];
                var23.method_2239();
            }
            arg3.field_2660 = undefined;
        }
        return true;
    }

    // 783 obf: bootstrap.bih._it
    method_68(): void {
        for (let var1 = field_5500.length - 1; var1 >= 0; var1--) {
            this.method_2222(this.field_2672[field_5500[var1]], var1);
        }
        this.method_2223(this.field_2668);
        this.method_2223(this.field_2669);
        this.method_2223(this.field_2670 as Location[]);
        this.method_1635(LODLevel.field_1522);
        this.field_2673 = LODLevel.field_1522;
    }

    // 783 obf: bootstrap.bih._iks
    method_2222(
        arg0: {
            // 783 obf: bootstrap._ijl
            field_2627: { method_68: () => void; method_1337: () => unknown }[] | null;
            // 783 obf: bootstrap._iji
            field_2661?: { cancel: () => void } | undefined;
            // 783 obf: bootstrap._ijk
            field_2660: null;
            // 783 obf: bootstrap._ijj
            field_2659: number;
        },
        arg1: number
    ): void {
        if (arg0.field_2627 !== null) {
            for (let var1 = 0; var1 < arg0.field_2627.length; var1++) {
                const var2 = arg0.field_2627[var1];
                var2.method_68();
                (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1337());
            }
            arg0.field_2627 = null;
        }
        for (let var3 = 0; var3 < this.field_2671.length; var3++) {
            if (this.field_2671[var3].method_2089() === arg1) {
                this.field_2671[var3].method_68();
                this.field_2671.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_2661 !== undefined) {
            arg0.field_2661.cancel();
            arg0.field_2661 = undefined;
        }
        arg0.field_2660 = null;
        arg0.field_2659 = field_5501;
    }

    // 783 obf: bootstrap.bih._iku
    method_2223(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].method_68();
        }
        arg0.length = 0;
    }

    // 783 obf: bootstrap.bih._ikw
    method_2224(
        arg0: {
            // 783 obf: bootstrap._peg
            method_2203: () => unknown;

            // 783 obf: bootstrap._zv
            getType: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => number;

            // 783 obf: bootstrap._pec
            method_2205: () => number;

            // 783 obf: bootstrap._pee
            method_2206: (arg0: number) => void;

            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;

            // 783 obf: bootstrap._fou
            method_2086: () => unknown;
        },
        arg1?: unknown
    ): {} | null;
    method_2224(
        this: LocationContainer,
        arg0: {
            // 783 obf: bootstrap._peg
            method_2203: () => unknown;

            // 783 obf: bootstrap._zv
            getType: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => number;

            // 783 obf: bootstrap._pec
            method_2205: () => number;

            // 783 obf: bootstrap._pee
            method_2206: (arg0: number) => void;

            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;

            // 783 obf: bootstrap._fou
            method_2086: () => unknown;
        },
        arg1?: unknown
    ): {} | null {
        if (arg0.method_2203() === undefined) {
            const var1 = this.method_2228(arg0);
            if (var1 !== undefined) {
                if ((var1 as typeof var1 & { method_1961: () => unknown }).method_1961()) {
                    this.method_2225(arg0, null, false);
                    return var1;
                }
            }
        }
        this.method_2225(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.method_2204();
        const var5 = arg0.method_2205();
        arg0.method_2206(-1);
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
            this.method_1632(),
            arg0.method_1628() as number,
            var3,
            arg0.method_2087(),
            arg0.method_2086(),
            arg0.method_2087() === LocShape.field_2538,
            false,
            var4,
            var5,
            (var4 % MapConstants.field_1597) - this.field_2662!,
            (var5 % MapConstants.field_1597) - this.field_2663!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.method_2203()
        );
        var2.method_1440(var6);
        this.field_2669.push(var6);
        (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var2);
        var6.method_1637(LODLevel.field_1183);
        this.method_1639(1);
        return var6;
    }

    // 783 obf: bootstrap.bih._iky
    method_2119(
        arg0: {
            // 783 obf: bootstrap._zv
            getType: () => number;

            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => unknown;

            // 783 obf: bootstrap._pec
            method_2205: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_2225(arg0, arg1, true);
        if (this.method_2225(arg0, arg1, false)) {
            return;
        } else {
            this.method_2226(arg0);
        }
    }

    // 783 obf: bootstrap.bih._ila
    method_2225(
        arg0: {
            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => unknown;

            // 783 obf: bootstrap._pec
            method_2205: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_2669.length; var1++) {
            const var2 = this.field_2669[var1];
            if (var2 !== arg1 && this.method_2230(arg0, var2)) {
                if (arg2 && !var2.method_2090()) {
                    continue;
                }
                var2.method_68();
                (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1337());
                this.field_2669.splice(var1, 1);
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bih._ilb
    method_2226(arg0: {
        // 783 obf: bootstrap._zv
        getType: () => number;

        // 783 obf: bootstrap._fqj
        method_1628: () => unknown;

        // 783 obf: bootstrap._peb
        method_2204: () => unknown;

        // 783 obf: bootstrap._pec
        method_2205: () => unknown;

        // 783 obf: bootstrap._fow
        method_2087: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1337: () => unknown;
                  method_2089: () => number;
                  method_68: () => void;
                  method_2043: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2201: (arg0: unknown) => unknown; method_2202: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1634: () => number;
                  method_219: () => unknown;
                  method_1958: () => void;
              };
        for (let var3 = 0; var3 < this.field_2668.length; var3++) {
            var2 = this.field_2668[var3];
            if (!var2.method_219() && (var1 === -1 || var1 === var2.getID()) && this.method_2230(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_2670.length; var4++) {
            var2 = this.field_2670[var4] as Location;
            if (!var2.method_219() && (var1 === -1 || var1 === var2.getID()) && this.method_2230(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_2671.length; var5++) {
            var2 = this.field_2671[var5];
            if (!var2.method_219() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.method_2230 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_2230)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_5500.length - 1; var6 >= 0; var6--) {
            if (this.method_2227(arg0, this.field_2672[field_5500[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bih._ilc
    method_2227(
        arg0: {
            // 783 obf: bootstrap._zv
            getType: () => unknown;

            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => unknown;

            // 783 obf: bootstrap._pec
            method_2205: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;
        },
        arg1: {
            // 783 obf: bootstrap._ijl
            field_2627: { method_2002: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_2627 !== null) {
            for (let var1 = 0; var1 < arg1.field_2627.length; var1++) {
                const var2 = arg1.field_2627[var1].method_2002(
                    arg0.getType(),
                    arg0.method_1628(),
                    arg0.method_2204(),
                    arg0.method_2205(),
                    arg0.method_2087()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bih._ile
    method_2228(arg0: {
        // 783 obf: bootstrap._zv
        getType: () => unknown;

        // 783 obf: bootstrap._fqj
        method_1628: () => unknown;

        // 783 obf: bootstrap._peb
        method_2204: () => unknown;

        // 783 obf: bootstrap._pec
        method_2205: () => unknown;

        // 783 obf: bootstrap._fow
        method_2087: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1337: () => unknown;
                  method_2089: () => number;
                  method_68: () => void;
                  method_2043: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2201: (arg0: unknown) => unknown; method_2202: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1634: () => number;
                  method_219: () => unknown;
                  method_1958: () => void;
              };
        for (let var3 = 0; var3 < this.field_2668.length; var3++) {
            var2 = this.field_2668[var3];
            if (var2.method_219() && var1 === var2.getID() && this.method_2230(arg0, var2)) {
                var2.method_1958();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_2670.length; var4++) {
            var2 = this.field_2670[var4] as Location;
            if (var2.method_219() && var1 === var2.getID() && this.method_2230(arg0, var2)) {
                var2.method_1958();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_2671.length; var5++) {
            var2 = this.field_2671[var5];
            if (var2.method_219() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.method_2230 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_2230)(arg0, var2)) {
                var2.method_1958();
                return var2;
            }
        }
        for (let var6 = field_5500.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_2229(arg0, this.field_2672[field_5500[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.bih._ilf
    method_2229(
        arg0: {
            // 783 obf: bootstrap._zv
            getType: () => unknown;

            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => unknown;

            // 783 obf: bootstrap._pec
            method_2205: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;
        },
        arg1: {
            // 783 obf: bootstrap._ijl
            field_2627: { method_2003: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_2627 !== null) {
            for (let var1 = 0; var1 < arg1.field_2627.length; var1++) {
                const var2 = arg1.field_2627[var1].method_2003(
                    arg0.getType(),
                    arg0.method_1628(),
                    arg0.method_2204(),
                    arg0.method_2205(),
                    arg0.method_2087()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.bih._ilh
    method_2230(
        arg0: {
            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => unknown;

            // 783 obf: bootstrap._pec
            method_2205: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.method_1957();
        return (
            arg0.method_1628() === arg1.method_1628() &&
            arg0.method_2204() === var1.x &&
            arg0.method_2205() === var1.field_1784 &&
            arg0.method_2087() === arg1.method_2087()
        );
    }

    // 783 obf: bootstrap.bih._ili
    method_2231(
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        },
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        }
    ): void {
        this.method_2232(arg0, arg1);
        for (let var1 = field_5500.length - 1; var1 >= 0; var1--) {
            this.method_2233(arg0, arg1, this.field_2672[field_5500[var1]]);
        }
    }

    // 783 obf: bootstrap.bih._ilj
    method_2232(
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        },
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_2669.length; var1++) {
            const var2 = this.field_2669[var1];
            (var2.method_1337() as { method_615: (arg0: Float32Array<ArrayBuffer>) => void }).method_615(field_5510);
            if (field_5510[0] >= arg0.field_1452[0] && field_5510[0] <= arg1.field_1452[0] && field_5510[2] >= arg0.field_1452[2] && field_5510[2] <= arg1.field_1452[2]) {
                var2.method_68();
                (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1337());
                this.field_2669.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_2671.length; var3++) {
            const var4 = this.field_2671[var3];
            if (!var4.method_219()) {
                continue;
            }
            (var4.method_1337() as { method_615: (arg0: Float32Array<ArrayBuffer>) => void }).method_615(field_5510);
            if (field_5510[0] >= arg0.field_1452[0] && field_5510[0] <= arg1.field_1452[0] && field_5510[2] >= arg0.field_1452[2] && field_5510[2] <= arg1.field_1452[2]) {
                var4.method_1958();
            }
        }
    }

    // 783 obf: bootstrap.bih._ilk
    method_2233(
        arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        },
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        },
        arg2: {
            // 783 obf: bootstrap._ijl
            field_2627: { method_2004: (arg0: { field_1452: unknown }, arg1: { field_1452: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_2627 !== null) {
            for (let var1 = 0; var1 < arg2.field_2627.length; var1++) {
                arg2.field_2627[var1].method_2004(arg0, arg1);
            }
        }
    }

    // 783 obf: bootstrap.bih._ilm
    method_2234(arg0: {
        // 783 obf: bootstrap._mzo
        method_2207: () => unknown;

        // 783 obf: bootstrap._peh
        method_2208: () => number;

        // 783 obf: bootstrap._pee
        method_2206: (arg0: unknown) => void;

        // 783 obf: bootstrap._peg
        method_2203: () => unknown;

        // 783 obf: bootstrap._zv
        getType: () => unknown;

        // 783 obf: bootstrap._peb
        method_2204: () => number;

        // 783 obf: bootstrap._pec
        method_2205: () => number;

        // 783 obf: bootstrap._fqj
        method_1628: () => unknown;

        // 783 obf: bootstrap._fow
        method_2087: () => unknown;

        // 783 obf: bootstrap._fou
        method_2086: () => unknown;
    }): boolean {
        const var1 = this.method_2235(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.method_1961()) {
            var1.method_2064(arg0.method_2207(), arg0.method_2208());
        } else {
            arg0.method_2206(var1.getID());
            const var2 = this.method_2224(arg0);
            if (!(var2 as { method_1961: () => unknown }).method_1961()) {
                throw new Error('1184 ');
            }
            (var2 as { method_2064: (arg0: unknown, arg1: number) => void }).method_2064(arg0.method_2207(), arg0.method_2208());
        }
        return true;
    }

    // 783 obf: bootstrap.bih._iln
    method_2235(arg0: {
        // 783 obf: bootstrap._fqj
        method_1628: () => unknown;

        // 783 obf: bootstrap._peb
        method_2204: () => unknown;

        // 783 obf: bootstrap._pec
        method_2205: () => unknown;

        // 783 obf: bootstrap._fow
        method_2087: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.method_2236(this.field_2668, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_2236(this.field_2669, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_2236(this.field_2670 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (this.method_2236 as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) & typeof this.method_2236)(
            this.field_2671,
            arg0
        );
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_5500.length - 1; var2 >= 0; var2--) {
            var1 = this.method_2237(this.field_2672[field_5500[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 783 obf: bootstrap.bih._ilo
    method_2236(
        arg0: Location[],
        arg1: {
            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => unknown;

            // 783 obf: bootstrap._pec
            method_2205: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.method_2230(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 783 obf: bootstrap.bih._ilp
    method_2237(
        arg0: {
            // 783 obf: bootstrap._ijl
            field_2627: { method_2005: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => unknown;

            // 783 obf: bootstrap._pec
            method_2205: () => unknown;

            // 783 obf: bootstrap._fow
            method_2087: () => unknown;
        }
    ): unknown {
        if (arg0.field_2627 !== null) {
            for (let var1 = 0; var1 < arg0.field_2627.length; var1++) {
                const var2 = arg0.field_2627[var1].method_2005(
                    arg1.method_1628(),
                    arg1.method_2204(),
                    arg1.method_2205(),
                    arg1.method_2087()
                );
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 783 obf: bootstrap.bih._ilq
    method_2118(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.field_1598;
        const var2 = arg0[2] - this.squareZ! * MapConstants.field_1598;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_5510[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_5510[1] = 0;
            field_5510[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.method_594(quat4.method_628(this.waterPatches![var3].rotation, field_5511), field_5510);
            if (Math.abs(field_5510[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_5510[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 783 obf: bootstrap.bih._ilr
    method_2238(): void {
        const var1 = (this.method_1632() as { method_1671: () => unknown }).method_1671();
        for (let var2 = 0; var2 < field_5500.length; var2++) {
            const var3 = this.field_2672[field_5500[var2]];
            if (var3.field_2627 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_2612.length; var4++) {
                const var5 = var3.field_2612[var4];
                const var6 = var5.field_2631;
                const var7 = this.squareX! * MapConstants.field_1597 + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.field_1597 + (var6 as { field_1784: number }).field_1784;
                if ((var6 as { field_2307: { method_1964: (arg0: unknown, arg1: boolean) => unknown } }).field_2307.method_1964((var6 as { field_2308: unknown }).field_2308, !(var6 as { field_2625: unknown }).field_2625)) {
                    (
                        var1 as {
                            method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_1967(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { field_2307: { method_1965: (arg0: unknown) => unknown } }).field_2307.method_1965(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2307: { method_1966: (arg0: unknown) => unknown } }).field_2307.method_1966(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2307: { method_2101: (arg0: unknown) => number } }).field_2307.method_2101(
                            (var6 as { field_2308: unknown }).field_2308
                        ) === 0
                            ? var5.field_2674
                            : (var6 as { field_2307: { method_2101: (arg0: unknown) => unknown } }).field_2307.method_2101(
                                  (var6 as { field_2308: unknown }).field_2308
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
// 783 obf: bootstrap.bih.a
class LocationContainerAInstanceImpl {
    // 783 obf: bootstrap.bih.a._ikb
    readonly field_2631: unknown;
    // 783 obf: bootstrap.bih.a._fol
    field_1663: unknown;
    // 783 obf: bootstrap.bih.a._ikd
    field_2632: { renderModel: { method_66: () => void } } | null;
    // 783 obf: bootstrap.bih.a._ike
    field_2674: number;
    // 783 obf: bootstrap.bih.a.height
    height: number | undefined;
    // 783 obf: bootstrap.bih.a._fpj
    field_2565: boolean | undefined;
    // 783 obf: bootstrap.bih.a._hlj
    contourHeights: unknown;
    // 783 obf: bootstrap.bih.a._fnt
    field_2580: number;

    // 783 obf: bootstrap.bih.a.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._dta
            field_2307: {
                method_2093: () => unknown;
                method_2096: (
                    arg0: { method_2198: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_1965: (arg0: unknown) => number;
                method_1966: (arg0: unknown) => number;
                method_2199: () => number;
                method_2200: () => number;
            };
            // 783 obf: bootstrap._fnt
            field_2580: number;
            // 783 obf: bootstrap.level
            level: unknown;
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
            // 783 obf: bootstrap._dtc
            angle: unknown;
            // 783 obf: bootstrap._zk
            field_2349: unknown;
            // 783 obf: bootstrap._dtb
            field_2308: number;
        },
        arg1: unknown
    ) {
        this.field_2631 = arg0;
        this.field_1663 = arg1;
        this.field_2632 = null;
        this.field_2674 = 0;
        this.height = undefined;
        this.field_2565 = undefined;
        this.contourHeights = undefined;
        this.field_2580 = -1;
    }

    // 783 obf: bootstrap.bih.a._ikg
    method_2239(): void {
        if (this.field_2632 !== undefined && this.field_2632 !== null) {
            this.field_2632.renderModel.method_66();
        }
        this.field_2632 = null;
        this.height = undefined;
        this.field_2565 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
