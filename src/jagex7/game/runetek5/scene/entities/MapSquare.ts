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

// 822 obf: bootstrap.bst
export class MapSquare {
    // 822 obf: bootstrap.bst._cuk
    squareX: number | undefined;
    // 822 obf: bootstrap.bst._cul
    squareZ: number | undefined;
    // 822 obf: bootstrap.bst._ffu
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 822 obf: bootstrap.bst._hcq
    terrain: Terrain | null;
    // 822 obf: bootstrap.bst._hcs
    staticPointLightLoader: {
        method_2250: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_3969: () => unknown[];
        method_150: () => void;
    } | null;
    // 822 obf: bootstrap.bst._ftz
    lightSources: LightSource[] | null;
    // 822 obf: bootstrap.bst._hct
    waterLoader: {
        method_2250: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        method_3669: () => { length: number };
        method_150: () => void;
    } | null;
    // 822 obf: bootstrap.bst._hcu
    waterContainer: WaterContainer | null;
    // 822 obf: bootstrap.bst._hcw
    method_3777: boolean;
    // 822 obf: bootstrap.bst._hcx
    environmentLoader: { method_2250: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; method_150: () => void } | null;
    // 822 obf: bootstrap.bst._hcz
    field_4158: LocationLoader | null;
    // 822 obf: bootstrap.bst._hdb
    field_4159: boolean;
    // 822 obf: bootstrap.bst._hdd
    locationContainers: (LocationContainer | null)[][] | null;
    // 822 obf: bootstrap.bst._cus
    field_3674: TerrainImpostor | null;
    // 822 obf: bootstrap.bst._hde
    field_4160: { method_150: () => void } | null;
    // 822 obf: bootstrap.bst._hdf
    field_4161: Terrain | null;
    // 822 obf: bootstrap.bst._hdg
    field_4162: WaterContainer | null;
    // 822 obf: bootstrap.bst._hdi
    field_4163: LightSource[] | null;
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
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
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

    // 822 obf: bootstrap.bst.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 822 obf: bootstrap.bst.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('972 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_3777 = false;
        this.environmentLoader = null;
        this.field_4158 = null;
        this.field_4159 = false;
        this.locationContainers = null;
        this.field_3674 = null;
        this.field_4160 = null;
        this.field_4161 = null;
        this.field_4162 = null;
        this.field_4163 = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1601, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_3989(arg5);
        }
        this.method_1642(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_1145, MapConstants.field_1145, MapConstants.field_1145]))
        );
    }

    // 822 obf: bootstrap.bst._hdj
    method_3807(): number | undefined {
        return this.squareX;
    }

    // 822 obf: bootstrap.bst._hdk
    method_3808(): number | undefined {
        return this.squareZ;
    }

    // 822 obf: bootstrap.bst._hdm
    method_2371(): Terrain | null {
        return this.terrain;
    }

    // 822 obf: bootstrap.bst._hdo
    method_3970(): LightSource[] | null {
        return this.lightSources;
    }

    // 822 obf: bootstrap.bst._hdq
    method_2372(): WaterContainer | null {
        return this.waterContainer;
    }

    // 822 obf: bootstrap.bst._hds
    method_2373(): boolean {
        return this.method_3777;
    }

    // 822 obf: bootstrap.bst._hdt
    method_3971(): unknown {
        return this.environmentLoader;
    }

    // 822 obf: bootstrap.bst._hdu
    method_2374(): LocationLoader | null {
        return this.field_4158;
    }

    // 822 obf: bootstrap.bst._ih
    method_1529(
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
    method_1529(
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
        const var1 = this.method_1636();
        const var2 = this.method_1638();
        const var3 = this.method_1634();
        let var4 = true;
        if ((var3 as { method_1818: () => unknown }).method_1818() && this.field_3674 === null) {
            this.method_3990(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_2250: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; method_150: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_2250()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_2250() && this.field_4160 !== null) {
            this.method_3974();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_2250: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      method_3669: () => { length: number };
                      method_150: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_2250()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.method_3669();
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
            var6.method_1872(this.terrain);
            (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var6);
            if (this.field_4161 !== null || LODLevel.isWorldMapLOD(var2)) {
                this.terrain.method_3966();
            }
        }
        this.terrain.method_1639(var2);
        if (!this.terrain.method_1640()) {
            (
                this.terrain.method_1529 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.method_1529
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1640()) {
                return false;
            }
            if (this.field_4161 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_2152();
                            }
                        }
                    }
                }
                this.method_3977();
            }
        }
        if (var5.length > 0) {
            this.method_3777 = true;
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
                var10.method_1872(this.waterContainer);
                (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var10);
            }
            this.waterContainer.method_1639(var2);
            if (!this.waterContainer.method_1640()) {
                (
                    this.waterContainer.method_1529 as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.method_1529
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1640()) {
                    var4 = false;
                } else {
                    this.method_3980();
                }
            }
        } else {
            this.method_3777 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_2358()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_2250: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_3969: () => unknown[];
                          method_150: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_2250()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { method_1674: () => unknown }).method_1674())) {
                    const var11 = this.method_1355();
                    const var12 = this.staticPointLightLoader!.method_3969();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var14);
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
                        var14.method_1872(var15);
                        var14.translate(var15.method_3876());
                        var15.method_3877();
                        (var3 as { method_3992: (arg0: number, arg1: LightSource) => void }).method_3992(var15.method_2072(), var15);
                    }
                    this.method_3983();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_3981();
        }
        if (var2 < LODLevel.field_1573 && var2 <= LODConstants.method_2358()) {
            if (!this.field_4159 || this.locationContainers === null) {
                if (this.field_4158 === null) {
                    this.field_4158 = new (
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
                if (!this.field_4158.method_2250()) {
                    if (!(this.field_4158.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_4158.load)(arg2, arg3, (var3 as { method_1672: () => unknown }).method_1672())) {
                        var4 = false;
                    }
                }
                if (this.field_4158.method_2250()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_2096 : MapSquareConstants.field_2095;
                    let var17 = MapConstants.field_1144 / var16;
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
                                    this.field_4158.method_2375(),
                                    var5
                                );
                                var21.method_1872(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([var19 * var16 * MapConstants.field_1133, 0, var20 * var16 * MapConstants.field_1133])
                                );
                                (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var21);
                            }
                        }
                    }
                    this.field_4159 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_4159 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_2096 : MapSquareConstants.field_2095;
                const var23 = MapConstants.field_1144 / var22;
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
                        const var31 = var30!.method_1355();
                        const var32 = (var31 as { method_1820: () => unknown }).method_1820();
                        const var33 = (var32 as { method_635: (arg0: unknown[]) => unknown }).method_635(arg6);
                        const var34 = (
                            LODConstants.getLODForDistance as ((arg0: typeof var33, arg1: unknown) => number) &
                                typeof LODConstants.getLODForDistance
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.field_1573 && var34 <= LODConstants.method_2358()) {
                            var30!.method_1639(var34);
                            if (!var30!.method_1640()) {
                                (
                                    var30!.method_1529 as (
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
                                if (!var30!.method_1640()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.method_150();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_3984();
        }

        if (var4) {
            this.method_1637(var2);
            (this.method_1355() as { method_1868: (arg0: boolean) => void }).method_1868(false);
            return true;
        } else if (this.method_1640()) {
            this.method_1637(var2 + 1);
            return false;
        }
    }

    // 822 obf: bootstrap.bst._jk
    method_150(): void {
        this.method_3972();
        this.method_3981();
        this.method_3975();
        this.method_3978();
        this.method_3984();
        if (this.field_4158 !== null) {
            this.field_4158.method_150();
            this.field_4158 = null;
        }
        this.method_1637(LODLevel.field_1573);
    }

    // 822 obf: bootstrap.bst._hdw
    method_3972(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.method_150();
            this.environmentLoader = null;
        }
        this.method_3974();
    }

    // 822 obf: bootstrap.bst._hdx
    method_3973(): void {
        if (this.environmentLoader !== null) {
            this.field_4160 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 822 obf: bootstrap.bst._hdy
    method_3974(): void {
        if (this.field_4160 !== null) {
            this.field_4160.method_150();
            this.field_4160 = null;
        }
    }

    // 822 obf: bootstrap.bst._hea
    method_3975(): void {
        if (this.terrain !== null) {
            this.terrain.method_150();
            (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.method_1355());
            this.terrain = null;
        }
        this.method_3977();
    }

    // 822 obf: bootstrap.bst._hec
    method_3976(): void {
        if (this.terrain !== null) {
            this.field_4161 = this.terrain;
            this.terrain = null;
        }
    }

    // 822 obf: bootstrap.bst._hed
    method_3977(): void {
        if (this.field_4161 !== null) {
            this.field_4161.method_150();
            (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_4161.method_1355());
            this.field_4161 = null;
        }
    }

    // 822 obf: bootstrap.bst._hee
    method_3978(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_150();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.method_150();
            (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.method_1355());
            this.waterContainer = null;
        }
        this.method_3980();
    }

    // 822 obf: bootstrap.bst._hef
    method_3979(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_150();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_4162 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 822 obf: bootstrap.bst._heg
    method_3980(): void {
        if (this.field_4162 !== null) {
            this.field_4162.method_150();
            (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_4162.method_1355());
            this.field_4162 = null;
        }
    }

    // 822 obf: bootstrap.bst._hei
    method_3981(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_150();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.method_1634();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_3993: (arg0: number) => void }).method_3993(var3.method_2072());
                const var4 = var3.method_1355();
                (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_150();
            }
            this.lightSources = null;
        }
        this.method_3983();
    }

    // 822 obf: bootstrap.bst._hej
    method_3982(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_150();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_4163 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 822 obf: bootstrap.bst._hek
    method_3983(): void {
        if (this.field_4163 !== null) {
            const var1 = this.method_1634();
            for (let var2 = 0; var2 < this.field_4163.length; var2++) {
                const var3 = this.field_4163[var2];
                (var1 as { method_3993: (arg0: number) => void }).method_3993(var3.method_2072());
                const var4 = var3.method_1355();
                (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_150();
            }
            this.field_4163 = null;
        }
    }

    // 822 obf: bootstrap.bst._hel
    method_3984(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.method_150();
                        (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(var3.method_1355());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 822 obf: bootstrap.bst._hem
    method_2498(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1640()) {
            return (
                this.terrain.method_2498 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_2498
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_4161 !== null && this.field_4161.method_1640()) {
            let var1 = (
                this.field_4161.method_2498 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_4161.method_2498
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 822 obf: bootstrap.bst._hen
    method_1675(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1640()) {
            return (
                this.terrain.method_1675 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1675
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_4161 !== null && this.field_4161.method_1640()) {
            let var1 = (
                this.field_4161.method_1675 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_4161.method_1675
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 822 obf: bootstrap.bst._hep
    method_3783(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1640()) {
            return (
                this.terrain.method_3783 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_3783
            )(arg0, arg1, arg2);
        }
        if (this.field_4161 !== null && this.field_4161.method_1640()) {
            (
                this.field_4161.method_3783 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_4161.method_3783
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 822 obf: bootstrap.bst._heq
    method_1710(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1640()) {
            return (
                this.terrain.method_1710 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_1710
            )(arg0, arg1, arg2);
        }
        if (this.field_4161 !== null && this.field_4161.method_1640()) {
            (
                this.field_4161.method_1710 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_4161.method_1710
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 822 obf: bootstrap.bst._her
    method_1674(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1640()) {
            return this.terrain.method_1674(arg0);
        }
        if (this.field_4161 !== null && this.field_4161.method_1640()) {
            return this.field_4161.method_1674(arg0);
        }
        return null;
    }

    // 822 obf: bootstrap.bst._dxa
    method_1972(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1972 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1972
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 822 obf: bootstrap.bst._dxb
    method_1973(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1973 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1973
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 822 obf: bootstrap.bst._het
    method_2376(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_2096 : MapSquareConstants.field_2095;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 822 obf: bootstrap.bst._hev
    method_3985(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('973 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('974 ');
        }
        for (let var1 = 0; var1 < MapConstants.field_387; var1++) {
            for (let var2 = 0; var2 < MapConstants.field_1131; var2++) {
                for (let var3 = 0; var3 < MapConstants.field_1131; var3++) {
                    if (
                        !(
                            this.method_3986 as ((
                                arg0:
                                    | {
                                          // 822 obf: bootstrap.level
                                          level: unknown;
                                          // 822 obf: bootstrap._uuv
                                          zoneX: number;
                                          // 822 obf: bootstrap._uux
                                          zoneZ: number;
                                          // 822 obf: bootstrap._gbm
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_3986
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 822 obf: bootstrap.level
                                      level: unknown;
                                      // 822 obf: bootstrap._uuv
                                      zoneX: number;
                                      // 822 obf: bootstrap._uux
                                      zoneZ: number;
                                      // 822 obf: bootstrap._gbm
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

    // 822 obf: bootstrap.bst._hew
    method_3986(
        arg0?: {
            // 822 obf: bootstrap.level
            level: unknown;
            // 822 obf: bootstrap._uuv
            zoneX: number;
            // 822 obf: bootstrap._uux
            zoneZ: number;
            // 822 obf: bootstrap._gbm
            zoneAngle: unknown;
        },
        arg1?: {
            // 822 obf: bootstrap.level
            level: unknown;
            // 822 obf: bootstrap._uuv
            zoneX: number;
            // 822 obf: bootstrap._uux
            zoneZ: number;
            // 822 obf: bootstrap._gbm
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

    // 822 obf: bootstrap.bst._hex
    method_3987(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_3973();
        this.method_3976();
        this.method_3979();
        this.method_3982();
        this.field_4159 = false;
        if (this.field_4158 !== null) {
            this.field_4158.method_150();
            this.field_4158 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.field_1131; var1++) {
                for (let var2 = 0; var2 < MapConstants.field_1131; var2++) {
                    for (let var3 = 0; var3 < MapConstants.field_387; var3++) {
                        if (
                            !(
                                this.method_3986 as ((
                                    arg0:
                                        | {
                                              // 822 obf: bootstrap.level
                                              level: unknown;
                                              // 822 obf: bootstrap._uuv
                                              zoneX: number;
                                              // 822 obf: bootstrap._uux
                                              zoneZ: number;
                                              // 822 obf: bootstrap._gbm
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_3986
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 822 obf: bootstrap.level
                                          level: unknown;
                                          // 822 obf: bootstrap._uuv
                                          zoneX: number;
                                          // 822 obf: bootstrap._uux
                                          zoneZ: number;
                                          // 822 obf: bootstrap._gbm
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.method_150();
                                (this.method_1355() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.method_1355()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_3989(arg0);
        this.method_1637(LODLevel.field_1573);
    }

    // 822 obf: bootstrap.bst._hez
    method_3988(arg0?: {
        // 822 obf: bootstrap.level
        level: unknown;
        // 822 obf: bootstrap._uuv
        zoneX: unknown;
        // 822 obf: bootstrap._uux
        zoneZ: unknown;
        // 822 obf: bootstrap._gbm
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 822 obf: bootstrap.bst._hfb
    method_3989(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.field_387; var4++) {
            for (let var5 = 0; var5 < MapConstants.field_1131; var5++) {
                for (let var6 = 0; var6 < MapConstants.field_1131; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.field_1131);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.field_1131);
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

    // 822 obf: bootstrap.bst._hfh
    method_3990(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    method_3990(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.field_3674 = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.method_1634(), arg1!, arg2);
        var1.method_1872(this.field_3674);
        (this.method_1355() as { method_1237: (arg0: GraphNode) => void }).method_1237(var1);
    }

    // 822 obf: bootstrap.bst._hfi
    method_3991(): void {
        if (this.field_3674 !== undefined && this.field_3674 !== null) {
            this.field_3674.method_150();
            this.field_3674.method_1355().method_1816();
            this.field_3674 = null;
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
