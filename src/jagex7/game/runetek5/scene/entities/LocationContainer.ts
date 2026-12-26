import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CombinedLocation } from './CombinedLocation';

import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { class_53 } from '../../../../unidentified/class_53';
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

// 831 obf: bootstrap.bct.a
type LocationContainerAInstance = LocationContainerAInstanceImpl;

// Candidate method: _ih = build
// Candidate method: _ixe = getLODForDistance
// Candidate method: _ixo = applyAddLocation
// Candidate method: _ixp = applyRemoveLocation
// Candidate method: _ixx = doesRequestMatchLocation
// Candidate method: _iyf = findRequestLocation
// Candidate method: _iyh = findRequestLocationInList
// Candidate method: _je = destroy

// 831 obf: bootstrap.bct.o
const field_6312: number[] = [];
for (const var1 in LODLevel) {
    const var2 = (LODLevel as typeof LODLevel & Record<string, unknown>)[var1];
    if (typeof var2 === 'number' && var2 !== LODLevel.field_288) {
        field_6312.push(var2);
    }
}
field_6312.sort((arg0: number, arg1: number): number => {
    return arg1 - arg0;
});

// 831 obf: bootstrap.bct.j
const method_4878 = (arg0: number) => {
    const selector = arg0;
    if (selector === LODLevel.field_2095 || selector === LODLevel.field_1624) {
        return class_53.field_1959;
    } else if (selector === LODLevel.LOW) {
        return class_53.field_1960;
    } else if (selector === LODLevel.field_2094 || selector === LODLevel.field_891) {
        return class_53.field_1962;
    } else if (selector === LODLevel.field_2093 || selector === LODLevel.HIGH || selector === LODLevel.field_660) {
        return class_53.field_1965;
    } else {
        throw new Error('290 ' + arg0);
    }
};
// 831 obf: bootstrap.bct.n
const field_6313 = 0;
// 831 obf: bootstrap.bct.t
const field_6314 = 1;
// 831 obf: bootstrap.bct.b
const field_6315 = 2;
// 831 obf: bootstrap.bct.h
const field_6316 = 3;
// 831 obf: bootstrap.bct.i
let field_6317 = 0;
// 831 obf: bootstrap.bct.s
const field_6318 = 1;
// 831 obf: bootstrap.bct.m
const field_6319 = 3;
// 831 obf: bootstrap.bct.d
const field_6320 = CoordFine();
// 831 obf: bootstrap.bct.g
const field_6321 = new Array<unknown>(PointLightConstants.field_931);
// 831 obf: bootstrap.bct.k
const field_6322 = new Float32Array(3);
// 831 obf: bootstrap.bct.c
const field_6323 = quat4.create();
// 831 obf: bootstrap.bct
export class LocationContainer {
    // 831 obf: bootstrap.bct._cux
    squareX: number | undefined;
    // 831 obf: bootstrap.bct._cuy
    squareZ: number | undefined;
    // 831 obf: bootstrap.bct._ivg
    field_3807: number | undefined;
    // 831 obf: bootstrap.bct._ivh
    field_3808: number | undefined;
    // 831 obf: bootstrap.bct._ivj
    field_3809: number | undefined;
    // 831 obf: bootstrap.bct._ivl
    field_3810: number | undefined;
    // 831 obf: bootstrap.bct._ivn
    field_3777:
        | {
              field_2934: {
                  method_3099: () => unknown;
                  method_2477: (
                      arg0: { method_1707: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                      arg1: unknown,
                      arg2: number,
                      arg3: number,
                      arg4: unknown
                  ) => unknown;
                  method_2470: (arg0: unknown) => number;
                  method_2471: (arg0: unknown) => number;
                  method_3414: () => number;
                  method_3415: () => number;
              };
              field_3556: number;
              level: unknown;
              x: number;
              field_1989: number;
              angle: unknown;
              field_2378: unknown;
              field_2381: number;
          }[]
        | undefined;
    // 831 obf: bootstrap.bct._ivp
    field_3811: {
        level: unknown;
        field_2378: unknown;
        field_2381: number;
        angle: unknown;
        field_3544: unknown;
        field_3788: unknown;
        x: number;
        field_1989: number;
        field_2160: unknown;
        field_3546: unknown;
        field_3547: unknown;
    }[];
    // 831 obf: bootstrap.bct._bop
    waterPatches: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null;
    // 831 obf: bootstrap.bct._ivr
    field_3812: unknown[];
    // 831 obf: bootstrap.bct._ivs
    field_3813: Location[];
    // 831 obf: bootstrap.bct._ivt
    field_3460: Location[];
    // 831 obf: bootstrap.bct._ivv
    field_3814: unknown[];
    // 831 obf: bootstrap.bct._ivx
    field_3815: {
        method_1290: () => unknown;
        method_3091: () => number;
        method_420: () => void;
        method_1507: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: { method_2783: (arg0: unknown) => unknown; method_2700: (arg0: unknown) => unknown },
            arg5: unknown
        ) => void;
        method_1643: () => number;
        method_2252: () => unknown;
        method_3093: () => void;
    }[];
    // 831 obf: bootstrap.bct._ivz
    field_3816!: {
        field_3777: LocationContainerAInstance[];
        field_3806: undefined;
        field_3804: number;
        field_3805: null;
        field_3793: null;
    }[];
    // 831 obf: bootstrap.bct._iwh
    field_3817: number;
    // 831 obf: bootstrap.on._fwu
    method_1290!: typeof Entity.prototype.method_1290;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._jc
    method_1657!: typeof Entity.prototype.method_1657;
    // 831 obf: bootstrap.on._ja
    method_1369!: typeof Entity.prototype.method_1369;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._jm
    method_1673!: typeof Entity.prototype.method_1673;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: unknown) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._cut
    world!: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.bct.<init>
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
        arg9: typeof LocationContainer.prototype.field_3777,
        arg10: { patchOrigin: number[]; rotation: Float32Array | number[]; width: number; length: number }[] | null
    ) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.field_3807 = undefined;
        this.field_3808 = undefined;
        this.field_3809 = undefined;
        this.field_3810 = undefined;
        this.field_3777 = undefined;
        this.field_3811 = new Array<{
            level: unknown;
            field_2378: unknown;
            field_2381: number;
            angle: unknown;
            field_3544: unknown;
            field_3788: unknown;
            x: number;
            field_1989: number;
            field_2160: unknown;
            field_3546: unknown;
            field_3547: unknown;
        }>(0);
        this.waterPatches = null;
        this.field_3812 = new Array<unknown>(0);
        this.field_3813 = new Array<Location>(0);
        this.field_3460 = new Array<Location>(0);
        this.field_3814 = new Array<unknown>(0);
        this.field_3815 = new Array<{
            // 831 obf: bootstrap._fwu
            method_1290: () => unknown;

            // 831 obf: bootstrap._fvp
            method_3091: () => number;

            // 831 obf: bootstrap._je
            method_420: () => void;

            // 831 obf: bootstrap._ih
            method_1507: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: {
                    // 831 obf: bootstrap._jlu
                    method_2783: (arg0: number) => unknown;

                    // 831 obf: bootstrap._jlv
                    method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
                },
                arg5: unknown
            ) => void;

            // 831 obf: bootstrap._fxk
            method_1643: () => number;

            // 831 obf: bootstrap._cak
            method_2252: () => unknown;

            // 831 obf: bootstrap._dwx
            method_3093: () => void;
        }>(0);
        (this.field_3816 as
            | { field_3777: LocationContainerAInstance[]; field_3806: undefined; field_3804: number; field_3805: null; field_3793: null }[]
            | Record<
                  number,
                  {
                      field_3777: LocationContainerAInstance[];
                      field_3806: undefined;
                      field_3804: number;
                      field_3805: null;
                      field_3793: null;
                  }
              >) = {};
        for (let var1 = 0; var1 < field_6312.length; var1++) {
            this.field_3816[field_6312[var1]] = {
                field_3777: new Array<LocationContainerAInstance>(0),
                field_3806: undefined,
                field_3804: field_6313,
                field_3805: null,
                field_3793: null
            };
        }
        this.field_3817 = LODLevel.field_288;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined || arg10 === undefined) {
            throw new Error('291 ');
        }

        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_2084, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.field_3807 = arg5;
        this.field_3808 = arg6;
        this.field_3809 = arg7;
        this.field_3810 = arg8;
        this.field_3777 = arg9;
        this.waterPatches = arg10;
        this.method_1649(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([
                    (this.field_3809 - this.field_3807 + 1) * MapConstants.field_912,
                    MapConstants.field_924,
                    (this.field_3810 - this.field_3808 + 1) * MapConstants.field_912
                ])
            )
        );
        this.method_3420();
    }

    // 831 obf: bootstrap.bct._iwj
    method_3392(): number | undefined {
        return this.field_3807;
    }

    // 831 obf: bootstrap.bct._iwl
    method_3393(): number | undefined {
        return this.field_3808;
    }

    // 831 obf: bootstrap.bct._iwm
    method_2779(): number {
        return (this.field_3809! - this.field_3807!) * MapConstants.field_912;
    }

    // 831 obf: bootstrap.bct._iwn
    method_3419(): boolean {
        return this.field_3817 === LODLevel.field_660;
    }

    // 831 obf: bootstrap.bct._iwo
    method_3420(): void {
        const var1 = (this.method_1641() as { method_1679: () => unknown }).method_1679();
        for (let var2 = 0; var2 < this.field_3777!.length; var2++) {
            const var3 = this.field_3777![var2];
            if (!this.method_3421(var3)) {
                continue;
            }
            if (var3.field_2934.method_3099()) {
                (this.field_3811.push as ((arg0: typeof var3) => number) & typeof this.field_3811.push)(var3);
                continue;
            }
            const var4 = (this.method_3422 as ((arg0: typeof var3, arg1: typeof var1) => number) & typeof this.method_3422)(var3, var1);
            var3.field_3556 = var4;
            const var5 = new LocationContainerAInstanceImpl(
                var3,
                (
                    var3.field_2934.method_2477 as ((
                        arg0: typeof var1,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => ReturnType<typeof var3.field_2934.method_2477>) &
                        typeof var3.field_2934.method_2477
                )(
                    var1,
                    var3.level,
                    this.squareX! * MapConstants.field_923 + var3.x,
                    this.squareZ! * MapConstants.field_923 + var3.field_1989,
                    var3.angle
                )
            );
            this.field_3816[var4].field_3777.push(var5);
        }
        this.field_3777 = undefined;
    }

    // 831 obf: bootstrap.bct._iwp
    method_3421(arg0?: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap._bob
        field_1989: number;
        // 831 obf: bootstrap._dwg
        field_2934: {
            method_3099: () => unknown;
            method_2477: (
                arg0: { method_1707: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: unknown
            ) => unknown;
            method_2470: (arg0: unknown) => number;
            method_2471: (arg0: unknown) => number;
            method_3414: () => number;
            method_3415: () => number;
        };
        // 831 obf: bootstrap._bak
        field_2378: unknown;
    }): boolean {
        if (arg0 === undefined) {
            return false;
        }
        if (arg0.x < this.field_3807! || arg0.x > this.field_3809!) {
            return false;
        }
        if (arg0.field_1989 < this.field_3808! || arg0.field_1989 > this.field_3810!) {
            return false;
        }
        if (arg0.field_2934 === null) {
            throw new Error('292 ' + arg0.field_2378 + '292 ' + this.squareX + '292 ' + this.squareZ);
        }
        return true;
    }

    // 831 obf: bootstrap.bct._iwr
    method_3422(
        arg0: {
            // 831 obf: bootstrap._dwg
            field_2934: {
                method_2470: (arg0: unknown) => number;
                method_2471: (arg0: unknown) => number;
                method_3414: () => number;
                method_3415: () => number;
            };
            // 831 obf: bootstrap._dwj
            angle: unknown;
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
            // 831 obf: bootstrap.level
            level: unknown;
            // 831 obf: bootstrap._dwi
            field_2381: number;
        },
        arg1: {
            // 831 obf: bootstrap._hgw
            method_1707: (arg0: unknown, arg1: number, arg2: number) => number;
        }
    ): number {
        const var1 = arg0.field_2934.method_2470(arg0.angle);
        const var2 = arg0.field_2934.method_2471(arg0.angle);
        let var3 = true;
        let var4 = arg0.x - 1;
        if (var4 < 0) {
            var4 = 0;
        }
        let var5 = arg0.x + var1 + 1;
        if (var5 >= MapConstants.field_923) {
            var5 = MapConstants.field_923 - 1;
        }
        let var6 = arg0.field_1989 - 1;
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg0.field_1989 + var2 + 1;
        if (var7 >= MapConstants.field_923) {
            var7 = MapConstants.field_923 - 1;
        }
        _iws: for (let var8 = var4; var8 < var5; var8++) {
            for (let var9 = var6; var9 < var7; var9++) {
                const var10 = arg1.method_1707(
                    arg0.level,
                    this.squareX! * MapConstants.field_923 + var8,
                    this.squareZ! * MapConstants.field_923 + var9
                );
                if (var10 !== -1 && (var10 & LinkMapConstants.field_1608) === 0) {
                    var3 = false;
                    break _iws;
                }
            }
        }
        return this.method_2853(arg0, var3);
    }

    // 831 obf: bootstrap.bct._ih
    method_1507(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap._jlu
            method_2783: (arg0: number) => unknown;

            // 831 obf: bootstrap._jlv
            method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg6: unknown,
        arg7: unknown
    ): undefined {
        const var1 = this.method_1643();
        const var2 = this.method_1645();
        for (let var3 = 0; var3 < field_6312.length; var3++) {
            const var4 = field_6312[var3];
            if (var2 <= var4) {
                if (!this.method_3427(arg1, arg4, arg5, this.field_3816[var4], method_4878(var4), var4)) {
                    return;
                }
            } else if (!arg7) {
                this.method_3428(this.field_3816[var4], var4);
                if (this.field_3817 < var4) {
                    this.field_3817 = var4;
                }
            }
        }
        let var5 = true;
        if (var2 === LODLevel.field_660) {
            if (!this.method_3423(arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_3425(this.field_3460, arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
            if (!this.method_3425(this.field_3814 as Location[], arg1, arg2, arg3, arg4, arg5, arg6)) {
                var5 = false;
            }
        }
        if (!this.method_3424(arg1, arg2, arg3, arg4, arg5, arg6)) {
            var5 = false;
        }
        if (var5) {
            this.method_1644(var2);
            this.field_3817 = var2;
            for (let var6 = 0; var6 < field_6312.length; var6++) {
                const var7 = field_6312[var6];
                this.method_3426(arg0, this.field_3816[var7], var7, var2);
            }
            const var8 = this.method_1290();
            const var9 = this.method_1641();
            if (var2 === LODLevel.field_660) {
                for (let var10 = 0; var10 < this.field_3815.length; var10++) {
                    const var11 = this.field_3815[var10].method_1290() as {
                        // 831 obf: bootstrap._hab
                        method_1824: () => unknown;

                        // 831 obf: bootstrap._dqz
                        visibilityTest2: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 831 obf: bootstrap._hae
                        method_1817: () => void;
                    };
                    if (!var11.method_1824()) {
                        (
                            var8 as {
                                method_1059: (arg0: {
                                    // 831 obf: bootstrap._hab
                                    method_1824: () => unknown;

                                    // 831 obf: bootstrap._dqz
                                    visibilityTest2: (arg0: unknown, arg1: unknown, arg2: number) => void;

                                    // 831 obf: bootstrap._hae
                                    method_1817: () => void;
                                }) => void;
                            }
                        ).method_1059(var11);
                        var11.visibilityTest2(arg0, (var9 as { method_3443: () => unknown }).method_3443(), 0);
                    }
                }
            } else {
                for (let var12 = 0; var12 < this.field_3815.length; var12++) {
                    const var13 = this.field_3815[var12].method_1290() as {
                        // 831 obf: bootstrap._hab
                        method_1824: () => unknown;

                        // 831 obf: bootstrap._dqz
                        visibilityTest2: (arg0: unknown, arg1: unknown, arg2: number) => void;

                        // 831 obf: bootstrap._hae
                        method_1817: () => void;
                    };
                    if (var13.method_1824()) {
                        var13.method_1817();
                    }
                }
            }
            (this.method_1290() as { method_1882: (arg0: boolean) => void }).method_1882(true);
        }
    }

    // 831 obf: bootstrap.bct._ixa
    method_3423(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 831 obf: bootstrap._jlu
            method_2783: (arg0: number) => unknown;

            // 831 obf: bootstrap._jlv
            method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < this.field_3815.length; var2++) {
            const var3 = this.field_3815[var2];
            var3.method_1507(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4 as { method_2783: (arg0: unknown) => unknown; method_2700: (arg0: unknown) => unknown },
                arg5
            );
            if (var3.method_1643() !== LODLevel.field_660) {
                var1 = false;
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.bct._ixb
    method_3424(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 831 obf: bootstrap._jlu
            method_2783: (arg0: number) => unknown;

            // 831 obf: bootstrap._jlv
            method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean;
    method_3424(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 831 obf: bootstrap._jlu
            method_2783: (arg0: number) => unknown;

            // 831 obf: bootstrap._jlv
            method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg5: unknown
    ): boolean {
        if (this.field_3813.length === 0 && this.field_3811.length > 0) {
            for (let var1 = 0; var1 < this.field_3811.length; var1++) {
                const var2 = this.field_3811[var1];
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
                    this.method_1641(),
                    var2.level as number,
                    var2.field_2378,
                    var2.field_2381,
                    var2.angle,
                    var2.field_3544,
                    !var2.field_3788,
                    this.squareX! * MapConstants.field_923 + var2.x,
                    this.squareZ! * MapConstants.field_923 + var2.field_1989,
                    var2.x - this.field_3807!,
                    var2.field_1989 - this.field_3808!,
                    var2.field_2160,
                    undefined,
                    var2.field_3546,
                    var2.field_3547
                );
                var3.method_1886(var4);
                this.field_3813.push(var4);
                (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var3);
                var4.method_1646(LODLevel.field_660);
            }
        }
        return this.method_3425(this.field_3813, arg0, arg1, arg2, arg3, arg4, arg5);
    }

    // 831 obf: bootstrap.bct._ixc
    method_3425(arg0: Location[], arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown): boolean {
        let var1 = true;
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0[var2];
            (
                var3.method_1507 as ((
                    arg0: typeof arg1,
                    arg1_2: typeof arg2,
                    arg2_2: typeof arg3,
                    arg3_2: typeof arg4,
                    arg4_2: typeof arg5,
                    arg5_2: typeof arg6
                ) => ReturnType<typeof var3.method_1507>) &
                    typeof var3.method_1507
            )(arg1, arg2, arg3, arg4, arg5, arg6);
            if (var3.method_1643() !== LODLevel.field_660) {
                var1 = false;
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.bct._ixe
    method_2853(
        arg0: {
            // 831 obf: bootstrap._dwg
            field_2934: {
                method_3414: () => number;
                method_3415: () => number;
                method_2470: (arg0: number) => number;
                method_2471: (arg0: number) => number;
            };
            // 831 obf: bootstrap._dwi
            field_2381: number;
        },
        arg1: boolean
    ): number {
        let var1: number;
        const var2 = arg0.field_2934.method_3414();
        const var3 = arg0.field_2934.method_3415();
        const var4 = arg0.field_2381;
        if (var2 !== -1) {
            var1 = var2;
        } else if (var3 === LocIndoorsOverride.field_3802) {
            var1 = LODLevel.field_660;
        } else if (LocShape.isWall(var4)) {
            var1 = LODLevel.LOW;
        } else if (arg1 && var3 !== LocIndoorsOverride.field_3803) {
            var1 = LODLevel.field_660;
        } else if (LocShape.isWallDecor(var4)) {
            var1 = LODLevel.field_660;
        } else if (LocShape.isRoofEdge(var4) || LocShape.isRoof(var4)) {
            var1 = LODLevel.LOW;
        } else if (var4 === LocShape.field_2410) {
            var1 = LODLevel.field_660;
        } else {
            const var5 = arg0.field_2934.method_2470(0) * arg0.field_2934.method_2471(0);
            if (var5 === 1) {
                var1 = LODLevel.HIGH;
            } else if (Number(var5 >= 2) & Number(var5 <= 4)) {
                var1 = LODLevel.field_891;
            } else {
                var1 = LODLevel.LOW;
            }
        }

        if (var1 === LODLevel.LOW) {
            var1 = LODLevel.field_891;
        }
        if (var1 === LODLevel.HIGH) {
            var1 = LODLevel.field_660;
        }
        return var1;
    }

    // 831 obf: bootstrap.bct._ixg
    method_3426(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._iwf
            field_3793: CombinedLocation[] | null;
        },
        arg2: number,
        arg3: number
    ): void {
        if (arg1.field_3793 !== null) {
            for (let var1 = 0; var1 < arg1.field_3793.length; var1++) {
                arg1.field_3793[var1].method_1644(arg3);
            }
            if (arg3 === LODLevel.field_660) {
                for (let var2 = 0; var2 < arg1.field_3793.length; var2++) {
                    arg1.field_3793[var2].method_3378();
                }
            } else {
                for (let var3 = 0; var3 < arg1.field_3793.length; var3++) {
                    arg1.field_3793[var3].method_3379();
                }
            }
        }
    }

    // 831 obf: bootstrap.bct._ixh
    method_3427(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._jlu
            method_2783: (arg0: number) => unknown;

            // 831 obf: bootstrap._jlv
            method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 831 obf: bootstrap._ivn
            field_3777: LocationContainerAInstance[];
            // 831 obf: bootstrap._iwf
            field_3793: unknown;
            // 831 obf: bootstrap._iwc
            field_3804: number;
            // 831 obf: bootstrap._iwd
            field_3805: null | undefined;
            // 831 obf: bootstrap._iwb
            field_3806?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean;
    method_3427(
        this: LocationContainer,
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._jlu
            method_2783: (arg0: number) => unknown;

            // 831 obf: bootstrap._jlv
            method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
        },
        arg3: {
            // 831 obf: bootstrap._ivn
            field_3777: LocationContainerAInstance[];
            // 831 obf: bootstrap._iwf
            field_3793: unknown;
            // 831 obf: bootstrap._iwc
            field_3804: number;
            // 831 obf: bootstrap._iwd
            field_3805: null | undefined;
            // 831 obf: bootstrap._iwb
            field_3806?: BuildCombinedLocationMain | undefined;
        },
        arg4: number,
        arg5: number
    ): boolean {
        let var1: {
            // 831 obf: bootstrap._iwf
            field_3793: unknown;
            // 831 obf: bootstrap._ntn
            field_3794: unknown[];
        };

        if (arg3.field_3777.length === 0) {
            return true;
        }
        const var2 = this.method_1641();
        if (arg3.field_3793 === null) {
            if ((this.method_1641() as { method_2671: () => unknown }).method_2671() === BuildMode.field_1234) {
                const var3: {
                    // 831 obf: bootstrap._iul
                    method_3416: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 831 obf: bootstrap._ium
                    method_3417: (arg0: string) => void;

                    // 831 obf: bootstrap._iuh
                    method_3418: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_3444: () => {
                            // 831 obf: bootstrap._iul
                            method_3416: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 831 obf: bootstrap._ium
                            method_3417: (arg0: string) => void;

                            // 831 obf: bootstrap._iuh
                            method_3418: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_3444();
                const var4 = 'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_3807 + '_' + this.field_3808;
                if (arg3.field_3804 === field_6313 && field_6317 < field_6319) {
                    field_6317++;
                    var3.method_3416(
                        var4,
                        (arg0: unknown, arg1: unknown): void => {
                            arg3.field_3805 = arg1 as null | undefined;
                            arg3.field_3804 = field_6316;
                            field_6317--;
                        },
                        (arg0?: unknown): void => {
                            arg3.field_3805 = undefined;
                            arg3.field_3804 = field_6315;
                            field_6317--;
                        }
                    );
                    arg3.field_3804 = field_6314;
                }
                if (arg3.field_3805 === null) {
                    return false;
                }
                if (arg3.field_3804 === field_6316) {
                    try {
                        arg3.field_3806 = new (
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
                        )(arg4, arg5, arg0, this, arg3.field_3777, this.squareX, this.squareZ, false);
                        var1 = (
                            arg3.field_3806.method_2699 as ((
                                arg0: undefined
                            ) => ReturnType<typeof BuildCombinedLocationMain.prototype.method_2699>) &
                                typeof arg3.field_3806.method_2699
                        )(arg3.field_3805);
                        arg3.field_3806.method_2678(AssetJobResult.field_3150, var1);
                    } catch ($ex) {
                        arg3.field_3806 = undefined;
                        arg3.field_3805 = undefined;
                        arg3.field_3804 = field_6315;
                        var3.method_3417(var4);
                    }
                }
            }
            if (arg3.field_3806 === undefined) {
                const var5 = arg4;
                const var6 = (var2 as { method_1681: () => unknown }).method_1681();
                const var7 = (var2 as { method_1679: () => unknown }).method_1679();
                let var8 = true;
                let var9 = true;
                _ixj: for (let var10 = 0; var10 < arg3.field_3777.length; var10++) {
                    const var11: LocationContainerAInstance = arg3.field_3777[var10];
                    const var12 = var11.field_3797;
                    if (var11.field_3798 === null) {
                        const var13 = (
                            var12 as {
                                field_2934: {
                                    method_3103: (
                                        arg0: {
                                            // 831 obf: bootstrap._jlu
                                            method_2783: (arg0: number) => unknown;

                                            // 831 obf: bootstrap._jlv
                                            method_2700: (arg0: BuildCombinedLocationMain | undefined) => void;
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
                        ).field_2934.method_3103(
                            arg2,
                            var5,
                            (var12 as { field_2381: unknown }).field_2381,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3544: unknown }).field_3544,
                            undefined,
                            false
                        );
                        if (var13 !== null) {
                            (var11.field_3798 as { renderModel: { method_418: () => void } } | {} | null | undefined) = var13;
                            if (var13 !== undefined) {
                                (var13 as typeof var13 & { renderModel: { method_417: () => void } }).renderModel.method_417();
                                var11.field_3481 = (
                                    var13 as typeof var13 & { renderModel: { method_1024: () => { method_990: () => number[] } } }
                                ).renderModel
                                    .method_1024()
                                    .method_990()[1];
                            }
                        } else {
                            var8 = false;
                        }
                    }
                    if (!arg2.method_2783(var5)) {
                        continue;
                    }
                    const var14 = this.squareX! * MapConstants.field_923 + (var12 as { x: number }).x;
                    const var15 = this.squareZ! * MapConstants.field_923 + (var12 as { field_1989: number }).field_1989;
                    let var16 = (var12 as { level: unknown }).level;
                    if ((var7 as { method_1680: (arg0: number, arg1: number) => unknown }).method_1680(var14, var15)) {
                        (var16 as number)++;
                    }
                    if (var11.height === undefined) {
                        const var17 = (
                            var12 as {
                                field_2934: {
                                    method_3101: (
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
                        ).field_2934.method_3101(
                            (var12 as { field_2934: unknown }).field_2934,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3788: unknown }).field_3788
                        );
                        if (var17 !== -1) {
                            var11.height = var17 as number | undefined;
                        } else {
                            var9 = false;
                        }
                    }
                    const var18 = (var12 as { field_2934: { method_3084: () => unknown } }).field_2934.method_3084();
                    if (var11.field_3545 === undefined) {
                        if (var18 === HillChange.field_881 || var18 === HillChange.field_882 || var18 === HillChange.field_883) {
                            var11.field_3545 = (
                                var12 as {
                                    field_2934: {
                                        method_3104: (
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
                            ).field_2934.method_3104(
                                (var12 as { field_2934: unknown }).field_2934,
                                var11.height,
                                var6,
                                var16,
                                var14,
                                var15,
                                (var12 as { angle: unknown }).angle,
                                (var12 as { field_3788: unknown }).field_3788
                            ) as boolean | undefined;
                        } else {
                            var11.field_3545 = false;
                        }
                    }
                    if (var11.contourHeights === undefined && var11.field_3545 === false && var18 !== HillChange.field_880) {
                        var11.contourHeights = (
                            var12 as {
                                field_2934: {
                                    method_3105: (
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
                        ).field_2934.method_3105(
                            (var12 as { field_2934: unknown }).field_2934,
                            var6,
                            var16,
                            var14,
                            var15,
                            (var12 as { angle: unknown }).angle,
                            (var12 as { field_3788: unknown }).field_3788
                        );
                        if (var11.contourHeights === undefined) {
                            var9 = false;
                        }
                    }
                }
                if (!var8 || !var9) {
                    return false;
                }
                if (!arg2.method_2783(arg4)) {
                    return false;
                }
                arg3.field_3806 = new (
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
                    arg3.field_3777,
                    this.squareX,
                    this.squareZ,
                    (this.method_1641() as { method_2671: () => unknown }).method_2671() === BuildMode.field_1234
                );
                arg2.method_2700(arg3.field_3806);
                if (arg3.field_3806.method_1083()) {
                    arg3.field_3806 = undefined;
                    return false;
                }
            }
            if (!arg3.field_3806.method_1083()) {
                return false;
            }
            if (!arg3.field_3806.method_3390()) {
                arg3.field_3806 = undefined;
                return false;
            }
            const var19 = arg3.field_3806.method_3394();
            if (var19 !== undefined) {
                const var20: {
                    // 831 obf: bootstrap._iul
                    method_3416: (arg0: string, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0?: unknown) => void) => void;

                    // 831 obf: bootstrap._ium
                    method_3417: (arg0: string) => void;

                    // 831 obf: bootstrap._iuh
                    method_3418: (arg0: string, arg1: unknown) => void;
                } = (
                    var2 as {
                        method_3444: () => {
                            // 831 obf: bootstrap._iul
                            method_3416: (
                                arg0: string,
                                arg1: (arg0: unknown, arg1: unknown) => void,
                                arg2: (arg0?: unknown) => void
                            ) => void;

                            // 831 obf: bootstrap._ium
                            method_3417: (arg0: string) => void;

                            // 831 obf: bootstrap._iuh
                            method_3418: (arg0: string, arg1: unknown) => void;
                        };
                    }
                ).method_3444();
                var20.method_3418(
                    'lc_' + arg5 + '_' + this.squareX + '_' + this.squareZ + '_' + this.field_3807 + '_' + this.field_3808,
                    var19.getData()
                );
            }
            var1 = arg3.field_3806.method_3389() as {
                // 831 obf: bootstrap._iwf
                field_3793: unknown;
                // 831 obf: bootstrap._ntn
                field_3794: unknown[];
            };
            arg3.field_3793 = var1.field_3793;
            for (let var21 = 0; var21 < var1.field_3794.length; var21++) {
                this.field_3815.push(
                    var1.field_3794[var21] as {
                        method_1290: () => unknown;
                        method_3091: () => number;
                        method_420: () => void;
                        method_1507: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: { method_2783: (arg0: unknown) => unknown; method_2700: (arg0: unknown) => unknown },
                            arg5: unknown
                        ) => void;
                        method_1643: () => number;
                        method_2252: () => unknown;
                        method_3093: () => void;
                    }
                );
            }
            arg3.field_3806 = undefined;
            for (let var22 = 0; var22 < arg3.field_3777.length; var22++) {
                const var23: LocationContainerAInstance = arg3.field_3777[var22];
                var23.method_3442();
            }
            arg3.field_3805 = undefined;
        }
        return true;
    }

    // 831 obf: bootstrap.bct._je
    method_420(): void {
        for (let var1 = field_6312.length - 1; var1 >= 0; var1--) {
            this.method_3428(this.field_3816[field_6312[var1]], var1);
        }
        this.method_3429(this.field_3813);
        this.method_3429(this.field_3460);
        this.method_3429(this.field_3814 as Location[]);
        this.method_1644(LODLevel.field_288);
        this.field_3817 = LODLevel.field_288;
    }

    // 831 obf: bootstrap.bct._ixl
    method_3428(
        arg0: {
            // 831 obf: bootstrap._iwf
            field_3793: { method_420: () => void; method_1290: () => unknown }[] | null;
            // 831 obf: bootstrap._iwb
            field_3806?: { cancel: () => void } | undefined;
            // 831 obf: bootstrap._iwd
            field_3805: null;
            // 831 obf: bootstrap._iwc
            field_3804: number;
        },
        arg1: number
    ): void {
        if (arg0.field_3793 !== null) {
            for (let var1 = 0; var1 < arg0.field_3793.length; var1++) {
                const var2 = arg0.field_3793[var1];
                var2.method_420();
                (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1290());
            }
            arg0.field_3793 = null;
        }
        for (let var3 = 0; var3 < this.field_3815.length; var3++) {
            if (this.field_3815[var3].method_3091() === arg1) {
                this.field_3815[var3].method_420();
                this.field_3815.splice(var3, 1);
                var3--;
            }
        }
        if (arg0.field_3806 !== undefined) {
            arg0.field_3806.cancel();
            arg0.field_3806 = undefined;
        }
        arg0.field_3805 = null;
        arg0.field_3804 = field_6313;
    }

    // 831 obf: bootstrap.bct._ixn
    method_3429(arg0: Location[]): void {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            arg0[var1].method_420();
        }
        arg0.length = 0;
    }

    // 831 obf: bootstrap.bct._ixo
    method_1953(arg0: {
        // 831 obf: bootstrap._qba
        method_1949: () => unknown;

        // 831 obf: bootstrap._bau
        getType: () => unknown;

        // 831 obf: bootstrap._qas
        method_1944: () => number;

        // 831 obf: bootstrap._qau
        method_1945: () => number;

        // 831 obf: bootstrap._qav
        method_1948: (arg0: number) => void;

        // 831 obf: bootstrap._fxc
        method_1637: () => unknown;

        // 831 obf: bootstrap._fvn
        method_1947: () => unknown;

        // 831 obf: bootstrap._fvm
        method_1946: () => unknown;
    }): {} | null;
    method_1953(
        this: LocationContainer,
        arg0: {
            // 831 obf: bootstrap._qba
            method_1949: () => unknown;

            // 831 obf: bootstrap._bau
            getType: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => number;

            // 831 obf: bootstrap._qau
            method_1945: () => number;

            // 831 obf: bootstrap._qav
            method_1948: (arg0: number) => void;

            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;

            // 831 obf: bootstrap._fvm
            method_1946: () => unknown;
        }
    ): {} | null {
        if (arg0.method_1949() === undefined) {
            const var1 = this.method_3433(arg0);
            if (var1 !== undefined) {
                this.method_3430(arg0, null, false);
                return var1;
            }
        }
        this.method_3430(arg0, null, true);
        const var2 = new GraphNode();
        const var3 = arg0.getType();
        const var4 = arg0.method_1944();
        const var5 = arg0.method_1945();
        arg0.method_1948(-1);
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
            this.method_1641(),
            arg0.method_1637() as number,
            var3,
            arg0.method_1947(),
            arg0.method_1946(),
            arg0.method_1947() === LocShape.field_2390,
            false,
            var4,
            var5,
            (var4 % MapConstants.field_923) - this.field_3807!,
            (var5 % MapConstants.field_923) - this.field_3808!,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            arg0,
            arg0.method_1949()
        );
        var2.method_1886(var6);
        this.field_3460.push(var6);
        (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var2);
        var6.method_1646(LODLevel.field_660);
        this.method_1648(1);
        return var6;
    }

    // 831 obf: bootstrap.bct._ixp
    method_1954(
        arg0: {
            // 831 obf: bootstrap._bau
            getType: () => number;

            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => unknown;

            // 831 obf: bootstrap._qau
            method_1945: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;
        },
        arg1: unknown
    ): undefined {
        this.method_3430(arg0, arg1, true);
        if (this.method_3430(arg0, arg1, false)) {
            return;
        } else {
            this.method_3431(arg0);
        }
    }

    // 831 obf: bootstrap.bct._ixq
    method_3430(
        arg0: {
            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => unknown;

            // 831 obf: bootstrap._qau
            method_1945: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;
        },
        arg1: unknown,
        arg2: boolean
    ): boolean {
        for (let var1 = 0; var1 < this.field_3460.length; var1++) {
            const var2 = this.field_3460[var1];
            if (var2 !== arg1 && this.method_3435(arg0, var2)) {
                if (arg2 && !var2.method_3092()) {
                    continue;
                }
                var2.method_420();
                (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1290());
                this.field_3460.splice(var1, 1);
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bct._ixr
    method_3431(arg0: {
        // 831 obf: bootstrap._bau
        getType: () => number;

        // 831 obf: bootstrap._fxc
        method_1637: () => unknown;

        // 831 obf: bootstrap._qas
        method_1944: () => unknown;

        // 831 obf: bootstrap._qau
        method_1945: () => unknown;

        // 831 obf: bootstrap._fvn
        method_1947: () => unknown;
    }): boolean {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1290: () => unknown;
                  method_3091: () => number;
                  method_420: () => void;
                  method_1507: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2783: (arg0: unknown) => unknown; method_2700: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1643: () => number;
                  method_2252: () => unknown;
                  method_3093: () => void;
              };
        for (let var3 = 0; var3 < this.field_3813.length; var3++) {
            var2 = this.field_3813[var3];
            if (!var2.method_2252() && (var1 === -1 || var1 === var2.getID()) && this.method_3435(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var4 = 0; var4 < this.field_3814.length; var4++) {
            var2 = this.field_3814[var4] as Location;
            if (!var2.method_2252() && (var1 === -1 || var1 === var2.getID()) && this.method_3435(arg0, var2)) {
                var2.hide();
                return true;
            }
        }
        for (let var5 = 0; var5 < this.field_3815.length; var5++) {
            var2 = this.field_3815[var5];
            if (!var2.method_2252() && (var1 === -1 || var1 === (var2 as typeof var2 & { getID: () => number }).getID()) && (this.method_3435 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_3435)(arg0, var2)) {
                (var2 as typeof var2 & { hide: () => void }).hide();
                return true;
            }
        }
        for (let var6 = field_6312.length - 1; var6 >= 0; var6--) {
            if (this.method_3432(arg0, this.field_3816[field_6312[var6]])) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bct._ixs
    method_3432(
        arg0: {
            // 831 obf: bootstrap._bau
            getType: () => unknown;

            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => unknown;

            // 831 obf: bootstrap._qau
            method_1945: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;
        },
        arg1: {
            // 831 obf: bootstrap._iwf
            field_3793: { method_3374: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): boolean {
        if (arg1.field_3793 !== null) {
            for (let var1 = 0; var1 < arg1.field_3793.length; var1++) {
                const var2 = arg1.field_3793[var1].method_3374(
                    arg0.getType(),
                    arg0.method_1637(),
                    arg0.method_1944(),
                    arg0.method_1945(),
                    arg0.method_1947()
                );
                if (var2) {
                    return true;
                }
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bct._ixt
    method_3433(arg0: {
        // 831 obf: bootstrap._bau
        getType: () => unknown;

        // 831 obf: bootstrap._fxc
        method_1637: () => unknown;

        // 831 obf: bootstrap._qas
        method_1944: () => unknown;

        // 831 obf: bootstrap._qau
        method_1945: () => unknown;

        // 831 obf: bootstrap._fvn
        method_1947: () => unknown;
    }): {} | null | undefined {
        const var1 = arg0.getType();
        let var2:
            | Location
            | {
                  method_1290: () => unknown;
                  method_3091: () => number;
                  method_420: () => void;
                  method_1507: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: { method_2783: (arg0: unknown) => unknown; method_2700: (arg0: unknown) => unknown },
                      arg5: unknown
                  ) => void;
                  method_1643: () => number;
                  method_2252: () => unknown;
                  method_3093: () => void;
              };
        for (let var3 = 0; var3 < this.field_3813.length; var3++) {
            var2 = this.field_3813[var3];
            if (var2.method_2252() && var1 === var2.getID() && this.method_3435(arg0, var2)) {
                var2.method_3093();
                return var2;
            }
        }
        for (let var4 = 0; var4 < this.field_3814.length; var4++) {
            var2 = this.field_3814[var4] as Location;
            if (var2.method_2252() && var1 === var2.getID() && this.method_3435(arg0, var2)) {
                var2.method_3093();
                return var2;
            }
        }
        for (let var5 = 0; var5 < this.field_3815.length; var5++) {
            var2 = this.field_3815[var5];
            if (var2.method_2252() && var1 === (var2 as typeof var2 & { getID: () => unknown }).getID() && (this.method_3435 as ((arg0_2: typeof arg0, arg1: typeof var2) => boolean) & typeof this.method_3435)(arg0, var2)) {
                var2.method_3093();
                return var2;
            }
        }
        for (let var6 = field_6312.length - 1; var6 >= 0; var6--) {
            const var7 = this.method_3434(arg0, this.field_3816[field_6312[var6]]);
            if (var7 !== undefined) {
                return var7;
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.bct._ixv
    method_3434(
        arg0: {
            // 831 obf: bootstrap._bau
            getType: () => unknown;

            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => unknown;

            // 831 obf: bootstrap._qau
            method_1945: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;
        },
        arg1: {
            // 831 obf: bootstrap._iwf
            field_3793: { method_3375: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown }[] | null;
        }
    ): unknown {
        if (arg1.field_3793 !== null) {
            for (let var1 = 0; var1 < arg1.field_3793.length; var1++) {
                const var2 = arg1.field_3793[var1].method_3375(
                    arg0.getType(),
                    arg0.method_1637(),
                    arg0.method_1944(),
                    arg0.method_1945(),
                    arg0.method_1947()
                );
                if (var2) {
                    return var2;
                }
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.bct._ixx
    method_3435(
        arg0: {
            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => unknown;

            // 831 obf: bootstrap._qau
            method_1945: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;
        },
        arg1: Location
    ): boolean {
        const var1 = arg1.method_3087();
        return (
            arg0.method_1637() === arg1.method_1637() &&
            arg0.method_1944() === var1.x &&
            arg0.method_1945() === var1.field_1989 &&
            arg0.method_1947() === arg1.method_1947()
        );
    }

    // 831 obf: bootstrap.bct._ixz
    method_2780(
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        },
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        }
    ): void {
        this.method_3436(arg0, arg1);
        for (let var1 = field_6312.length - 1; var1 >= 0; var1--) {
            this.method_3437(arg0, arg1, this.field_3816[field_6312[var1]]);
        }
    }

    // 831 obf: bootstrap.bct._iya
    method_3436(
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        },
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        }
    ): void {
        for (let var1 = 0; var1 < this.field_3460.length; var1++) {
            const var2 = this.field_3460[var1];
            (var2.method_1290() as { method_375: (arg0: Float32Array<ArrayBuffer>) => void }).method_375(field_6322);
            if (field_6322[0] >= arg0.field_1920[0] && field_6322[0] <= arg1.field_1920[0] && field_6322[2] >= arg0.field_1920[2] && field_6322[2] <= arg1.field_1920[2]) {
                var2.method_420();
                (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(var2.method_1290());
                this.field_3460.splice(var1, 1);
                var1--;
            }
        }
        for (let var3 = 0; var3 < this.field_3815.length; var3++) {
            const var4 = this.field_3815[var3];
            if (!var4.method_2252()) {
                continue;
            }
            (var4.method_1290() as { method_375: (arg0: Float32Array<ArrayBuffer>) => void }).method_375(field_6322);
            if (field_6322[0] >= arg0.field_1920[0] && field_6322[0] <= arg1.field_1920[0] && field_6322[2] >= arg0.field_1920[2] && field_6322[2] <= arg1.field_1920[2]) {
                var4.method_3093();
            }
        }
    }

    // 831 obf: bootstrap.bct._iyb
    method_3437(
        arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        },
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        },
        arg2: {
            // 831 obf: bootstrap._iwf
            field_3793: { method_3376: (arg0: { field_1920: unknown }, arg1: { field_1920: unknown }) => void }[] | null;
        }
    ): void {
        if (arg2.field_3793 !== null) {
            for (let var1 = 0; var1 < arg2.field_3793.length; var1++) {
                arg2.field_3793[var1].method_3376(arg0, arg1);
            }
        }
    }

    // 831 obf: bootstrap.bct._iyd
    method_1955(arg0: {
        // 831 obf: bootstrap._nur
        method_1950: () => unknown;

        // 831 obf: bootstrap._qbb
        method_1951: () => number;

        // 831 obf: bootstrap._qav
        method_1948: (arg0: unknown) => void;

        // 831 obf: bootstrap._qba
        method_1949: () => unknown;

        // 831 obf: bootstrap._bau
        getType: () => unknown;

        // 831 obf: bootstrap._qas
        method_1944: () => number;

        // 831 obf: bootstrap._qau
        method_1945: () => number;

        // 831 obf: bootstrap._fxc
        method_1637: () => unknown;

        // 831 obf: bootstrap._fvn
        method_1947: () => unknown;

        // 831 obf: bootstrap._fvm
        method_1946: () => unknown;
    }): boolean {
        const var1 = this.method_3438(arg0);
        if (var1 === null) {
            return true;
        }
        if (var1.method_3088()) {
            var1.method_1529(arg0.method_1950(), arg0.method_1951());
        } else {
            arg0.method_1948(var1.getID());
            const var2 = this.method_1953(arg0);
            if (!(var2 as { method_3088: () => unknown }).method_3088()) {
                throw new Error('293 ');
            }
            (var2 as { method_1529: (arg0: unknown, arg1: number) => void }).method_1529(arg0.method_1950(), arg0.method_1951());
        }
        return true;
    }

    // 831 obf: bootstrap.bct._iyf
    method_3438(arg0: {
        // 831 obf: bootstrap._fxc
        method_1637: () => unknown;

        // 831 obf: bootstrap._qas
        method_1944: () => unknown;

        // 831 obf: bootstrap._qau
        method_1945: () => unknown;

        // 831 obf: bootstrap._fvn
        method_1947: () => unknown;
    }): Location | null {
        let var1: Location | null = null;
        var1 = this.method_3439(this.field_3813, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_3439(this.field_3460, arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = this.method_3439(this.field_3814 as Location[], arg0);
        if (var1 !== null) {
            return var1;
        }
        var1 = (this.method_3439 as ((arg0_2: unknown, arg1: typeof arg0) => Location | null) & typeof this.method_3439)(
            this.field_3815,
            arg0
        );
        if (var1 !== null) {
            return var1;
        }
        for (let var2 = field_6312.length - 1; var2 >= 0; var2--) {
            var1 = this.method_3440(this.field_3816[field_6312[var2]], arg0) as Location | null;
            if (var1 !== null) {
                return var1;
            }
        }
        return null;
    }

    // 831 obf: bootstrap.bct._iyh
    method_3439(
        arg0: Location[],
        arg1: {
            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => unknown;

            // 831 obf: bootstrap._qau
            method_1945: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;
        }
    ): Location | null {
        if (arg0 === null) {
            return null;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (this.method_3435(arg1, arg0[var1])) {
                return arg0[var1];
            }
        }
        return null;
    }

    // 831 obf: bootstrap.bct._iyj
    method_3440(
        arg0: {
            // 831 obf: bootstrap._iwf
            field_3793: { method_3377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown }[] | null;
        },
        arg1: {
            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => unknown;

            // 831 obf: bootstrap._qau
            method_1945: () => unknown;

            // 831 obf: bootstrap._fvn
            method_1947: () => unknown;
        }
    ): unknown {
        if (arg0.field_3793 !== null) {
            for (let var1 = 0; var1 < arg0.field_3793.length; var1++) {
                const var2 = arg0.field_3793[var1].method_3377(
                    arg1.method_1637(),
                    arg1.method_1944(),
                    arg1.method_1945(),
                    arg1.method_1947()
                );
                if (var2 !== undefined) {
                    return var2;
                }
            }
        }
        return null;
    }

    // 831 obf: bootstrap.bct._iyl
    method_3122(arg0: number[]): { patchOrigin: number[]; rotation: unknown; width: number; length: number } | undefined {
        const var1 = arg0[0] - this.squareX! * MapConstants.field_924;
        const var2 = arg0[2] - this.squareZ! * MapConstants.field_924;
        for (let var3 = 0; var3 < this.waterPatches!.length; var3++) {
            field_6322[0] = var1 - this.waterPatches![var3].patchOrigin[0];
            field_6322[1] = 0;
            field_6322[2] = var2 - this.waterPatches![var3].patchOrigin[2];
            quat4.method_368(quat4.method_607(this.waterPatches![var3].rotation, field_6323), field_6322);
            if (Math.abs(field_6322[0]) > this.waterPatches![var3].width / 2) {
                continue;
            }
            if (Math.abs(field_6322[2]) > this.waterPatches![var3].length / 2) {
                continue;
            }
            return this.waterPatches![var3];
        }
        return undefined;
    }

    // 831 obf: bootstrap.bct._iyn
    method_3441(): void {
        const var1 = (this.method_1641() as { method_1681: () => unknown }).method_1681();
        for (let var2 = 0; var2 < field_6312.length; var2++) {
            const var3 = this.field_3816[field_6312[var2]];
            if (var3.field_3793 === null) {
                continue;
            }
            for (let var4 = 0; var4 < var3.field_3777.length; var4++) {
                const var5 = var3.field_3777[var4];
                const var6 = var5.field_3797;
                const var7 = this.squareX! * MapConstants.field_923 + (var6 as { x: number }).x;
                const var8 = this.squareZ! * MapConstants.field_923 + (var6 as { field_1989: number }).field_1989;
                if ((var6 as { field_2934: { method_3102: (arg0: unknown, arg1: boolean) => unknown } }).field_2934.method_3102((var6 as { field_2381: unknown }).field_2381, !(var6 as { field_3788: unknown }).field_3788)) {
                    (
                        var1 as {
                            method_2830: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown) => void;
                        }
                    ).method_2830(
                        (var6 as { level: unknown }).level,
                        var7,
                        var8,
                        (var6 as { field_2934: { method_2470: (arg0: unknown) => unknown } }).field_2934.method_2470(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2934: { method_2471: (arg0: unknown) => unknown } }).field_2934.method_2471(
                            (var6 as { angle: unknown }).angle
                        ),
                        (var6 as { field_2934: { method_3107: (arg0: unknown) => number } }).field_2934.method_3107(
                            (var6 as { field_2381: unknown }).field_2381
                        ) === 0
                            ? var5.field_3481
                            : (var6 as { field_2934: { method_3107: (arg0: unknown) => unknown } }).field_2934.method_3107(
                                  (var6 as { field_2381: unknown }).field_2381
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
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 831 obf: bootstrap.bct.a
class LocationContainerAInstanceImpl {
    // 831 obf: bootstrap.bct.a._iwu
    readonly field_3797: unknown;
    // 831 obf: bootstrap.bct.a._fve
    field_2160: unknown;
    // 831 obf: bootstrap.bct.a._iwv
    field_3798: { renderModel: { method_418: () => void } } | null;
    // 831 obf: bootstrap.bct.a._iwx
    field_3481: number;
    // 831 obf: bootstrap.bct.a.height
    height: number | undefined;
    // 831 obf: bootstrap.bct.a._fvy
    field_3545: boolean | undefined;
    // 831 obf: bootstrap.bct.a._hxq
    contourHeights: unknown;
    // 831 obf: bootstrap.bct.a._fup
    field_3556: number;

    // 831 obf: bootstrap.bct.a.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._dwg
            field_2934: {
                method_3099: () => unknown;
                method_2477: (
                    arg0: { method_1707: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown },
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_2470: (arg0: unknown) => number;
                method_2471: (arg0: unknown) => number;
                method_3414: () => number;
                method_3415: () => number;
            };
            // 831 obf: bootstrap._fup
            field_3556: number;
            // 831 obf: bootstrap.level
            level: unknown;
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
            // 831 obf: bootstrap._dwj
            angle: unknown;
            // 831 obf: bootstrap._bak
            field_2378: unknown;
            // 831 obf: bootstrap._dwi
            field_2381: number;
        },
        arg1: unknown
    ) {
        this.field_3797 = arg0;
        this.field_2160 = arg1;
        this.field_3798 = null;
        this.field_3481 = 0;
        this.height = undefined;
        this.field_3545 = undefined;
        this.contourHeights = undefined;
        this.field_3556 = -1;
    }

    // 831 obf: bootstrap.bct.a._iwz
    method_3442(): void {
        if (this.field_3798 !== undefined && this.field_3798 !== null) {
            this.field_3798.renderModel.method_418();
        }
        this.field_3798 = null;
        this.height = undefined;
        this.field_3545 = undefined;
        this.contourHeights = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
