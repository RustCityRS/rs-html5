import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { MapConstants } from '../../../../constants/MapConstants';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { LODConstants } from '../../lod/LODConstants';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { MapSquareConstants } from '../MapSquareConstants';
import { EnvironmentLoader } from '../loaders/EnvironmentLoader';
import { LocationLoader } from '../loaders/LocationLoader';
import { StaticPointLightLoader } from '../loaders/StaticPointLightLoader';
import { WaterLoader } from '../loaders/WaterLoader';
import { LightSource } from './LightSource';
import { LocationContainer } from './LocationContainer';
import { Terrain } from './Terrain';
import { TerrainImpostor } from './TerrainImpostor';
import { WaterContainer } from './WaterContainer';

// 831 obf: bootstrap.qu
export class MapSquare {
    // 831 obf: bootstrap.qu._cux
    squareX: number | undefined;
    // 831 obf: bootstrap.qu._cuy
    squareZ: number | undefined;
    // 831 obf: bootstrap.qu._fgd
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 831 obf: bootstrap.qu._het
    terrain: Terrain | null;
    // 831 obf: bootstrap.qu._heu
    staticPointLightLoader: {
        method_1906: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_3371: () => unknown[];
        method_420: () => void;
    } | null;
    // 831 obf: bootstrap.qu._fux
    lightSources: LightSource[] | null;
    // 831 obf: bootstrap.qu._hev
    waterLoader: {
        method_1906: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        method_2592: () => { length: number };
        method_420: () => void;
    } | null;
    // 831 obf: bootstrap.qu._hew
    waterContainer: WaterContainer | null;
    // 831 obf: bootstrap.qu._hey
    method_2593: boolean;
    // 831 obf: bootstrap.qu._hfa
    environmentLoader: { method_1906: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; method_420: () => void } | null;
    // 831 obf: bootstrap.qu._hfc
    field_3827: LocationLoader | null;
    // 831 obf: bootstrap.qu._hfd
    field_3828: boolean;
    // 831 obf: bootstrap.qu._hfe
    locationContainers: (LocationContainer | null)[][] | null;
    // 831 obf: bootstrap.qu._cve
    field_3820: TerrainImpostor | null;
    // 831 obf: bootstrap.qu._hfg
    field_3829: { method_420: () => void } | null;
    // 831 obf: bootstrap.qu._hfi
    field_3830: Terrain | null;
    // 831 obf: bootstrap.qu._hfj
    field_3831: WaterContainer | null;
    // 831 obf: bootstrap.qu._hfl
    field_3832: LightSource[] | null;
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
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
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

    // 831 obf: bootstrap.qu.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 831 obf: bootstrap.qu.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('235 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_2593 = false;
        this.environmentLoader = null;
        this.field_3827 = null;
        this.field_3828 = false;
        this.locationContainers = null;
        this.field_3820 = null;
        this.field_3829 = null;
        this.field_3830 = null;
        this.field_3831 = null;
        this.field_3832 = null;
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_2085, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_3474(arg5);
        }
        this.method_1649(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_924, MapConstants.field_924, MapConstants.field_924]))
        );
    }

    // 831 obf: bootstrap.qu._hfn
    method_2433(): number | undefined {
        return this.squareX;
    }

    // 831 obf: bootstrap.qu._hfo
    method_2434(): number | undefined {
        return this.squareZ;
    }

    // 831 obf: bootstrap.qu._hfq
    method_2860(): Terrain | null {
        return this.terrain;
    }

    // 831 obf: bootstrap.qu._hfr
    method_3455(): LightSource[] | null {
        return this.lightSources;
    }

    // 831 obf: bootstrap.qu._hft
    method_2861(): WaterContainer | null {
        return this.waterContainer;
    }

    // 831 obf: bootstrap.qu._hfv
    method_2862(): boolean {
        return this.method_2593;
    }

    // 831 obf: bootstrap.qu._hfw
    method_3456(): unknown {
        return this.environmentLoader;
    }

    // 831 obf: bootstrap.qu._hfy
    method_2435(): LocationLoader | null {
        return this.field_3827;
    }

    // 831 obf: bootstrap.qu._ih
    method_1507(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown[],
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number,
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    ): boolean | undefined;
    method_1507(
        this: MapSquare,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown[],
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number,
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    ): boolean | undefined {
        const var1 = this.method_1643();
        const var2 = this.method_1645();
        const var3 = this.method_1641();
        let var4 = true;
        if ((var3 as { method_1819: () => unknown }).method_1819() && this.field_3820 === null) {
            this.method_3475(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_1906: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; method_420: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_1906()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_1906() && this.field_3829 !== null) {
            this.method_3459();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_1906: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      method_2592: () => { length: number };
                      method_420: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_1906()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.method_2592();
        if (this.terrain === null) {
            const var6 = new GraphNode();
            this.terrain = new (
                Terrain as (new (
                    arg0: typeof var6,
                    arg1: MapSquare,
                    arg2: typeof var3,
                    arg3: number,
                    arg4: number | undefined,
                    arg5: typeof var5,
                    arg6: { clientCompositeZones: unknown[][][] } | undefined
                ) => Terrain) &
                    typeof Terrain
            )(var6, this, var3, this.squareX!, this.squareZ, var5, this.compositeMap);
            var6.method_1886(this.terrain);
            (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var6);
            if (this.field_3830 !== null || LODLevel.isWorldMapLOD(var2)) {
                this.terrain.method_2829();
            }
        }
        this.terrain.method_1646(var2);
        if (!this.terrain.method_1647()) {
            (
                this.terrain.method_1507 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.method_1507
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1647()) {
                return false;
            }
            if (this.field_3830 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_3441();
                            }
                        }
                    }
                }
                this.method_3462();
            }
        }
        if (var5.length > 0) {
            this.method_2593 = true;
            if (this.waterContainer === null) {
                const var10 = new GraphNode();
                this.waterContainer = new (
                    WaterContainer as (new (
                        arg0: typeof var10,
                        arg1: MapSquare,
                        arg2: typeof var3,
                        arg3: number,
                        arg4: number | undefined,
                        arg5: typeof var5
                    ) => WaterContainer) &
                        typeof WaterContainer
                )(var10, this, var3, this.squareX!, this.squareZ, var5);
                var10.method_1886(this.waterContainer);
                (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var10);
            }
            this.waterContainer.method_1646(var2);
            if (!this.waterContainer.method_1647()) {
                (
                    this.waterContainer.method_1507 as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.method_1507
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1647()) {
                    var4 = false;
                } else {
                    this.method_3465();
                }
            }
        } else {
            this.method_2593 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_2847()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_1906: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_3371: () => unknown[];
                          method_420: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_1906()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { method_1681: () => unknown }).method_1681())) {
                    const var11 = this.method_1290();
                    const var12 = this.staticPointLightLoader!.method_3371();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var14);
                        const var15 = (this.lightSources[var13] = (
                            LightSource as ((
                                arg0: typeof var14,
                                arg1: typeof var11,
                                arg2: typeof var3,
                                arg3_2: typeof arg3,
                                arg4: unknown
                            ) => LightSource) &
                                typeof LightSource
                        )(var14, var11, var3, arg3, var12[var13]));
                        var14.method_1886(var15);
                        var14.translate(var15.method_3446());
                        var15.method_3447();
                        (var3 as { method_3477: (arg0: number, arg1: LightSource) => void }).method_3477(var15.method_3391(), var15);
                    }
                    this.method_3468();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_3466();
        }
        if (var2 < LODLevel.field_288 && var2 <= LODConstants.method_2847()) {
            if (!this.field_3828 || this.locationContainers === null) {
                if (this.field_3827 === null) {
                    this.field_3827 = new (
                        LocationLoader as (new (arg0: {
                            squareX: number | undefined;
                            squareZ: number | undefined;
                            compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
                        }) => LocationLoader) &
                            typeof LocationLoader
                    )({
                        squareX: this.squareX,
                        squareZ: this.squareZ,
                        compositeMap: this.compositeMap
                    });
                }
                if (!this.field_3827.method_1906()) {
                    if (!(this.field_3827.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_3827.load)(arg2, arg3, (var3 as { method_1679: () => unknown }).method_1679())) {
                        var4 = false;
                    }
                }
                if (this.field_3827.method_1906()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_3454 : MapSquareConstants.field_3453;
                    let var17 = MapConstants.field_923 / var16;
                    if (LODLevel.isWorldMapLOD(var2)) {
                        this.locationContainers = null;
                        var17 = 0;
                    } else if (this.locationContainers === null) {
                        this.locationContainers = new Array<(LocationContainer | null)[]>(var17);
                        for (let var18 = 0; var18 < var17; var18++) {
                            this.locationContainers[var18] = new Array<LocationContainer | null>(var17);
                        }
                    }

                    for (let var19 = 0; var19 < var17; var19++) {
                        for (let var20 = 0; var20 < var17; var20++) {
                            if (this.locationContainers![var19][var20] === undefined || this.locationContainers![var19][var20] === null) {
                                const var21 = new GraphNode();
                                this.locationContainers![var19][var20] = new (
                                    LocationContainer as (new (
                                        arg0: typeof var21,
                                        arg1: MapSquare,
                                        arg2: typeof var3,
                                        arg3: number,
                                        arg4: number | undefined,
                                        arg5: number,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number,
                                        arg9: unknown,
                                        arg10: typeof var5
                                    ) => LocationContainer) &
                                        typeof LocationContainer
                                )(
                                    var21,
                                    this,
                                    var3,
                                    this.squareX!,
                                    this.squareZ,
                                    var19 * var16,
                                    var20 * var16,
                                    (var19 + 1) * var16 - 1,
                                    (var20 + 1) * var16 - 1,
                                    this.field_3827.method_2465(),
                                    var5
                                );
                                var21.method_1886(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([var19 * var16 * MapConstants.field_912, 0, var20 * var16 * MapConstants.field_912])
                                );
                                (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var21);
                            }
                        }
                    }
                    this.field_3828 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_3828 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_3454 : MapSquareConstants.field_3453;
                const var23 = MapConstants.field_923 / var22;
                let var24 = 0;
                let var25 = 0;
                let var26 = var23;
                let var27 = var23;
                if (arg7 === arg8) {
                    if (this.squareZ! - arg10 === arg8) {
                        var27--;
                    } else if (this.squareZ! - arg10 === -arg8) {
                        var25++;
                    }

                    if (this.squareX! - arg9 === arg8) {
                        var26--;
                    } else if (this.squareX! - arg9 === -arg8) {
                        var24++;
                    }
                }
                for (let var28 = var24; var28 < var26; var28++) {
                    for (let var29 = var25; var29 < var27; var29++) {
                        const var30: LocationContainer | null = this.locationContainers[var28][var29];
                        const var31 = var30!.method_1290();
                        const var32 = (var31 as { method_1821: () => unknown }).method_1821();
                        const var33 = (var32 as { method_1003: (arg0: unknown[]) => unknown }).method_1003(arg6);
                        const var34 = (
                            LODConstants.method_2853 as ((arg0: typeof var33, arg1: unknown) => number) & typeof LODConstants.method_2853
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.field_288 && var34 <= LODConstants.method_2847()) {
                            var30!.method_1646(var34);
                            if (!var30!.method_1647()) {
                                (
                                    var30!.method_1507 as (
                                        arg0_2: typeof arg0,
                                        arg1_2: typeof arg1,
                                        arg2_2: typeof arg2,
                                        arg3_2: typeof arg3,
                                        arg4_2: typeof arg4,
                                        arg5_2: typeof arg5,
                                        arg6: typeof arg11,
                                        arg7: typeof arg12
                                    ) => void
                                )(arg0, arg1, arg2, arg3, arg4, arg5, arg11, arg12);
                                if (!var30!.method_1647()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.method_420();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_3469();
        }

        if (var4) {
            this.method_1644(var2);
            (this.method_1290() as { method_1882: (arg0: boolean) => void }).method_1882(false);
            return true;
        } else if (this.method_1647()) {
            this.method_1644(var2 + 1);
            return false;
        }
    }

    // 831 obf: bootstrap.qu._je
    method_420(): void {
        this.method_3457();
        this.method_3466();
        this.method_3460();
        this.method_3463();
        this.method_3469();
        if (this.field_3827 !== null) {
            this.field_3827.method_420();
            this.field_3827 = null;
        }
        this.method_1644(LODLevel.field_288);
    }

    // 831 obf: bootstrap.qu._hfz
    method_3457(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.method_420();
            this.environmentLoader = null;
        }
        this.method_3459();
    }

    // 831 obf: bootstrap.qu._hga
    method_3458(): void {
        if (this.environmentLoader !== null) {
            this.field_3829 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 831 obf: bootstrap.qu._hgb
    method_3459(): void {
        if (this.field_3829 !== null) {
            this.field_3829.method_420();
            this.field_3829 = null;
        }
    }

    // 831 obf: bootstrap.qu._hgd
    method_3460(): void {
        if (this.terrain !== null) {
            this.terrain.method_420();
            (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.method_1290());
            this.terrain = null;
        }
        this.method_3462();
    }

    // 831 obf: bootstrap.qu._hge
    method_3461(): void {
        if (this.terrain !== null) {
            this.field_3830 = this.terrain;
            this.terrain = null;
        }
    }

    // 831 obf: bootstrap.qu._hgg
    method_3462(): void {
        if (this.field_3830 !== null) {
            this.field_3830.method_420();
            (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3830.method_1290());
            this.field_3830 = null;
        }
    }

    // 831 obf: bootstrap.qu._hgh
    method_3463(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_420();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.method_420();
            (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.method_1290());
            this.waterContainer = null;
        }
        this.method_3465();
    }

    // 831 obf: bootstrap.qu._hgi
    method_3464(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_420();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_3831 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 831 obf: bootstrap.qu._hgj
    method_3465(): void {
        if (this.field_3831 !== null) {
            this.field_3831.method_420();
            (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3831.method_1290());
            this.field_3831 = null;
        }
    }

    // 831 obf: bootstrap.qu._hgl
    method_3466(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_420();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.method_1641();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_3478: (arg0: number) => void }).method_3478(var3.method_3391());
                const var4 = var3.method_1290();
                (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_420();
            }
            this.lightSources = null;
        }
        this.method_3468();
    }

    // 831 obf: bootstrap.qu._hgn
    method_3467(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_420();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_3832 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 831 obf: bootstrap.qu._hgo
    method_3468(): void {
        if (this.field_3832 !== null) {
            const var1 = this.method_1641();
            for (let var2 = 0; var2 < this.field_3832.length; var2++) {
                const var3 = this.field_3832[var2];
                (var1 as { method_3478: (arg0: number) => void }).method_3478(var3.method_3391());
                const var4 = var3.method_1290();
                (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_420();
            }
            this.field_3832 = null;
        }
    }

    // 831 obf: bootstrap.qu._hgp
    method_3469(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.method_420();
                        (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(var3.method_1290());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 831 obf: bootstrap.qu._hgr
    method_2776(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1647()) {
            return (
                this.terrain.method_2776 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_2776
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_3830 !== null && this.field_3830.method_1647()) {
            let var1 = (
                this.field_3830.method_2776 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3830.method_2776
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 831 obf: bootstrap.qu._hgt
    method_1682(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1647()) {
            return (
                this.terrain.method_1682 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1682
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_3830 !== null && this.field_3830.method_1647()) {
            let var1 = (
                this.field_3830.method_1682 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3830.method_1682
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 831 obf: bootstrap.qu._hgu
    method_2599(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1647()) {
            return (
                this.terrain.method_2599 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_2599
            )(arg0, arg1, arg2);
        }
        if (this.field_3830 !== null && this.field_3830.method_1647()) {
            (
                this.field_3830.method_2599 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3830.method_2599
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 831 obf: bootstrap.qu._hgw
    method_1707(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1647()) {
            return (
                this.terrain.method_1707 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_1707
            )(arg0, arg1, arg2);
        }
        if (this.field_3830 !== null && this.field_3830.method_1647()) {
            (
                this.field_3830.method_1707 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3830.method_1707
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 831 obf: bootstrap.qu._hgx
    method_1681(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1647()) {
            return this.terrain.method_1681(arg0);
        }
        if (this.field_3830 !== null && this.field_3830.method_1647()) {
            return this.field_3830.method_1681(arg0);
        }
        return null;
    }

    // 831 obf: bootstrap.qu._dxg
    method_2830(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_2830 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_2830
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 831 obf: bootstrap.qu._dxi
    method_2831(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_2831 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_2831
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 831 obf: bootstrap.qu._hgy
    method_2775(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_3454 : MapSquareConstants.field_3453;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 831 obf: bootstrap.qu._hgz
    method_3470(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('236 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('237 ');
        }
        for (let var1 = 0; var1 < MapConstants.field_649; var1++) {
            for (let var2 = 0; var2 < MapConstants.field_910; var2++) {
                for (let var3 = 0; var3 < MapConstants.field_910; var3++) {
                    if (
                        !(
                            this.method_3471 as ((
                                arg0:
                                    | {
                                          // 831 obf: bootstrap.level
                                          level: unknown;
                                          // 831 obf: bootstrap._vfh
                                          zoneX: number;
                                          // 831 obf: bootstrap._vfi
                                          zoneZ: number;
                                          // 831 obf: bootstrap._gci
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_3471
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 831 obf: bootstrap.level
                                      level: unknown;
                                      // 831 obf: bootstrap._vfh
                                      zoneX: number;
                                      // 831 obf: bootstrap._vfi
                                      zoneZ: number;
                                      // 831 obf: bootstrap._gci
                                      zoneAngle: unknown;
                                  }
                                | undefined,
                            arg0[var1][var2][var3]
                        )
                    ) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    // 831 obf: bootstrap.qu._hhb
    method_3471(
        arg0?: {
            // 831 obf: bootstrap.level
            level: unknown;
            // 831 obf: bootstrap._vfh
            zoneX: number;
            // 831 obf: bootstrap._vfi
            zoneZ: number;
            // 831 obf: bootstrap._gci
            zoneAngle: unknown;
        },
        arg1?: {
            // 831 obf: bootstrap.level
            level: unknown;
            // 831 obf: bootstrap._vfh
            zoneX: number;
            // 831 obf: bootstrap._vfi
            zoneZ: number;
            // 831 obf: bootstrap._gci
            zoneAngle: unknown;
        }
    ): boolean {
        if (arg0 === undefined && arg1 === undefined) {
            return true;
        }
        if (arg0 === undefined || arg1 === undefined) {
            return false;
        }
        if (arg0.level !== arg1.level || arg0.zoneX !== arg1.zoneX || arg0.zoneZ !== arg1.zoneZ || arg0.zoneAngle !== arg1.zoneAngle) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.qu._hhc
    method_3472(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_3458();
        this.method_3461();
        this.method_3464();
        this.method_3467();
        this.field_3828 = false;
        if (this.field_3827 !== null) {
            this.field_3827.method_420();
            this.field_3827 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.field_910; var1++) {
                for (let var2 = 0; var2 < MapConstants.field_910; var2++) {
                    for (let var3 = 0; var3 < MapConstants.field_649; var3++) {
                        if (
                            !(
                                this.method_3471 as ((
                                    arg0:
                                        | {
                                              // 831 obf: bootstrap.level
                                              level: unknown;
                                              // 831 obf: bootstrap._vfh
                                              zoneX: number;
                                              // 831 obf: bootstrap._vfi
                                              zoneZ: number;
                                              // 831 obf: bootstrap._gci
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_3471
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 831 obf: bootstrap.level
                                          level: unknown;
                                          // 831 obf: bootstrap._vfh
                                          zoneX: number;
                                          // 831 obf: bootstrap._vfi
                                          zoneZ: number;
                                          // 831 obf: bootstrap._gci
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.method_420();
                                (this.method_1290() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.method_1290()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_3474(arg0);
        this.method_1644(LODLevel.field_288);
    }

    // 831 obf: bootstrap.qu._hhd
    method_3473(arg0?: {
        // 831 obf: bootstrap.level
        level: unknown;
        // 831 obf: bootstrap._vfh
        zoneX: unknown;
        // 831 obf: bootstrap._vfi
        zoneZ: unknown;
        // 831 obf: bootstrap._gci
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 831 obf: bootstrap.qu._hhe
    method_3474(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.field_649; var4++) {
            for (let var5 = 0; var5 < MapConstants.field_910; var5++) {
                for (let var6 = 0; var6 < MapConstants.field_910; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.field_910);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.field_910);
                        const var10 = var8 | (var9 << 16);
                        let var11 = var3[var10];
                        if (var11 === undefined) {
                            var11 = var3[var10] = var2.length;
                            var2.push({
                                squareX: var8,
                                squareZ: var9
                            });
                        }
                        var7.squareIndex = var11;
                    }
                }
            }
        }
        (var1.squareList as { squareX: number; squareZ: number }[] | null) = var2;
        return var1;
    }

    // 831 obf: bootstrap.qu._hhj
    method_3475(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    method_3475(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.field_3820 = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.method_1641(), arg1!, arg2);
        var1.method_1886(this.field_3820);
        (this.method_1290() as { method_1059: (arg0: GraphNode) => void }).method_1059(var1);
    }

    // 831 obf: bootstrap.qu._hhk
    method_3476(): void {
        if (this.field_3820 !== undefined && this.field_3820 !== null) {
            this.field_3820.method_420();
            this.field_3820.method_1290().method_1817();
            this.field_3820 = null;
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
