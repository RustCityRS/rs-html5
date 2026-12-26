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

// 783 obf: bootstrap.fh
export class MapSquare {
    // 783 obf: bootstrap.fh._cst
    squareX: number | undefined;
    // 783 obf: bootstrap.fh._csu
    squareZ: number | undefined;
    // 783 obf: bootstrap.fh._fad
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 783 obf: bootstrap.fh._gwf
    terrain: Terrain | null;
    // 783 obf: bootstrap.fh._gwg
    staticPointLightLoader: {
        method_3065: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_3142: () => unknown[];
        method_68: () => void;
    } | null;
    // 783 obf: bootstrap.fh._foe
    lightSources: LightSource[] | null;
    // 783 obf: bootstrap.fh._gwi
    waterLoader: {
        method_3065: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        method_2727: () => { length: number };
        method_68: () => void;
    } | null;
    // 783 obf: bootstrap.fh._gwj
    waterContainer: WaterContainer | null;
    // 783 obf: bootstrap.fh._gwk
    method_2728: boolean;
    // 783 obf: bootstrap.fh._gwm
    environmentLoader: { method_3065: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; method_68: () => void } | null;
    // 783 obf: bootstrap.fh._gwo
    field_3466: LocationLoader | null;
    // 783 obf: bootstrap.fh._gwq
    field_3467: boolean;
    // 783 obf: bootstrap.fh._gwr
    locationContainers: (LocationContainer | null)[][] | null;
    // 783 obf: bootstrap.fh._cta
    field_3462: TerrainImpostor | null;
    // 783 obf: bootstrap.fh._gws
    field_3468: { method_68: () => void } | null;
    // 783 obf: bootstrap.fh._gwt
    field_3469: Terrain | null;
    // 783 obf: bootstrap.fh._gwv
    field_3470: WaterContainer | null;
    // 783 obf: bootstrap.fh._gwx
    field_3471: LightSource[] | null;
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
        method_1437: (arg0: Float32Array<ArrayBufferLike>) => void;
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

    // 783 obf: bootstrap.fh.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 783 obf: bootstrap.fh.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1126 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_2728 = false;
        this.environmentLoader = null;
        this.field_3466 = null;
        this.field_3467 = false;
        this.locationContainers = null;
        this.field_3462 = null;
        this.field_3468 = null;
        this.field_3469 = null;
        this.field_3470 = null;
        this.field_3471 = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_2299, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_3197(arg5);
        }
        this.method_1437(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_1598, MapConstants.field_1598, MapConstants.field_1598]))
        );
    }

    // 783 obf: bootstrap.fh._gwz
    method_3171(): number | undefined {
        return this.squareX;
    }

    // 783 obf: bootstrap.fh._gxb
    method_3172(): number | undefined {
        return this.squareZ;
    }

    // 783 obf: bootstrap.fh._gxd
    method_3173(): Terrain | null {
        return this.terrain;
    }

    // 783 obf: bootstrap.fh._gxe
    method_3174(): LightSource[] | null {
        return this.lightSources;
    }

    // 783 obf: bootstrap.fh._gxg
    method_3175(): WaterContainer | null {
        return this.waterContainer;
    }

    // 783 obf: bootstrap.fh._gxi
    method_3176(): boolean {
        return this.method_2728;
    }

    // 783 obf: bootstrap.fh._gxj
    method_3177(): unknown {
        return this.environmentLoader;
    }

    // 783 obf: bootstrap.fh._gxl
    method_3178(): LocationLoader | null {
        return this.field_3466;
    }

    // 783 obf: bootstrap.fh._ia
    method_2043(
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
    method_2043(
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
        const var1 = this.method_1634();
        const var2 = this.method_1636();
        const var3 = this.method_1632();
        let var4 = true;
        if ((var3 as { method_2441: () => unknown }).method_2441() && this.field_3462 === null) {
            this.method_3198(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_3065: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; method_68: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_3065()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_3065() && this.field_3468 !== null) {
            this.method_3181();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_3065: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      method_2727: () => { length: number };
                      method_68: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_3065()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.method_2727();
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
            var6.method_1440(this.terrain);
            (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var6);
            if (this.field_3469 !== null || LODLevel.method_1499(var2)) {
                this.terrain.method_3112();
            }
        }
        this.terrain.method_1637(var2);
        if (!this.terrain.method_1638()) {
            (
                this.terrain.method_2043 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.method_2043
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1638()) {
                return false;
            }
            if (this.field_3469 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_2238();
                            }
                        }
                    }
                }
                this.method_3184();
            }
        }
        if (var5.length > 0) {
            this.method_2728 = true;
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
                var10.method_1440(this.waterContainer);
                (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var10);
            }
            this.waterContainer.method_1637(var2);
            if (!this.waterContainer.method_1638()) {
                (
                    this.waterContainer.method_2043 as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.method_2043
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1638()) {
                    var4 = false;
                } else {
                    this.method_3187();
                }
            }
        } else {
            this.method_2728 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_2631()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_3065: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_3142: () => unknown[];
                          method_68: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_3065()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { method_1671: () => unknown }).method_1671())) {
                    const var11 = this.method_1337();
                    const var12 = this.staticPointLightLoader!.method_3142();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var14);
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
                        var14.method_1440(var15);
                        var14.translate(var15.method_3082());
                        var15.method_3083();
                        (var3 as { method_3200: (arg0: number, arg1: LightSource) => void }).method_3200(var15.method_2163(), var15);
                    }
                    this.method_3190();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_3188();
        }
        if (var2 < LODLevel.field_1522 && var2 <= LODConstants.method_2631()) {
            if (!this.field_3467 || this.locationContainers === null) {
                if (this.field_3466 === null) {
                    this.field_3466 = new (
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
                if (!this.field_3466.method_3065()) {
                    if (!(this.field_3466.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_3466.load)(arg2, arg3, (var3 as { method_1669: () => unknown }).method_1669())) {
                        var4 = false;
                    }
                }
                if (this.field_3466.method_3065()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_2496 : MapSquareConstants.field_2495;
                    let var17 = MapConstants.field_1597 / var16;
                    if (LODLevel.method_1499(var2)) {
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
                                    this.field_3466.method_3135(),
                                    var5
                                );
                                var21.method_1440(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([var19 * var16 * MapConstants.field_1586, 0, var20 * var16 * MapConstants.field_1586])
                                );
                                (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var21);
                            }
                        }
                    }
                    this.field_3467 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_3467 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_2496 : MapSquareConstants.field_2495;
                const var23 = MapConstants.field_1597 / var22;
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
                        const var31 = var30!.method_1337();
                        const var32 = (var31 as { method_1438: () => unknown }).method_1438();
                        const var33 = (var32 as { method_1257: (arg0: unknown[]) => unknown }).method_1257(arg6);
                        const var34 = (
                            LODConstants.getLODForDistance as ((arg0: typeof var33, arg1: unknown) => number) &
                                typeof LODConstants.getLODForDistance
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.field_1522 && var34 <= LODConstants.method_2631()) {
                            var30!.method_1637(var34);
                            if (!var30!.method_1638()) {
                                (
                                    var30!.method_2043 as (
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
                                if (!var30!.method_1638()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.method_68();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_3191();
        }

        if (var4) {
            this.method_1635(var2);
            (this.method_1337() as { method_1431: (arg0: boolean) => void }).method_1431(false);
            return true;
        } else if (this.method_1638()) {
            this.method_1635(var2 + 1);
            return false;
        }
    }

    // 783 obf: bootstrap.fh._it
    method_68(): void {
        this.method_3179();
        this.method_3188();
        this.method_3182();
        this.method_3185();
        this.method_3191();
        if (this.field_3466 !== null) {
            this.field_3466.method_68();
            this.field_3466 = null;
        }
        this.method_1635(LODLevel.field_1522);
    }

    // 783 obf: bootstrap.fh._gxn
    method_3179(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.method_68();
            this.environmentLoader = null;
        }
        this.method_3181();
    }

    // 783 obf: bootstrap.fh._gxp
    method_3180(): void {
        if (this.environmentLoader !== null) {
            this.field_3468 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 783 obf: bootstrap.fh._gxr
    method_3181(): void {
        if (this.field_3468 !== null) {
            this.field_3468.method_68();
            this.field_3468 = null;
        }
    }

    // 783 obf: bootstrap.fh._gxs
    method_3182(): void {
        if (this.terrain !== null) {
            this.terrain.method_68();
            (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.method_1337());
            this.terrain = null;
        }
        this.method_3184();
    }

    // 783 obf: bootstrap.fh._gxu
    method_3183(): void {
        if (this.terrain !== null) {
            this.field_3469 = this.terrain;
            this.terrain = null;
        }
    }

    // 783 obf: bootstrap.fh._gxw
    method_3184(): void {
        if (this.field_3469 !== null) {
            this.field_3469.method_68();
            (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3469.method_1337());
            this.field_3469 = null;
        }
    }

    // 783 obf: bootstrap.fh._gxx
    method_3185(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_68();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.method_68();
            (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.method_1337());
            this.waterContainer = null;
        }
        this.method_3187();
    }

    // 783 obf: bootstrap.fh._gxy
    method_3186(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_68();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_3470 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 783 obf: bootstrap.fh._gxz
    method_3187(): void {
        if (this.field_3470 !== null) {
            this.field_3470.method_68();
            (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3470.method_1337());
            this.field_3470 = null;
        }
    }

    // 783 obf: bootstrap.fh._gyb
    method_3188(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_68();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.method_1632();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_3201: (arg0: number) => void }).method_3201(var3.method_2163());
                const var4 = var3.method_1337();
                (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_68();
            }
            this.lightSources = null;
        }
        this.method_3190();
    }

    // 783 obf: bootstrap.fh._gyd
    method_3189(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_68();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_3471 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 783 obf: bootstrap.fh._gye
    method_3190(): void {
        if (this.field_3471 !== null) {
            const var1 = this.method_1632();
            for (let var2 = 0; var2 < this.field_3471.length; var2++) {
                const var3 = this.field_3471[var2];
                (var1 as { method_3201: (arg0: number) => void }).method_3201(var3.method_2163());
                const var4 = var3.method_1337();
                (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_68();
            }
            this.field_3471 = null;
        }
    }

    // 783 obf: bootstrap.fh._gyg
    method_3191(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.method_68();
                        (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(var3.method_1337());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 783 obf: bootstrap.fh._gyh
    method_3113(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1638()) {
            return (
                this.terrain.method_3113 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_3113
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_3469 !== null && this.field_3469.method_1638()) {
            let var1 = (
                this.field_3469.method_3113 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3469.method_3113
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 783 obf: bootstrap.fh._gyj
    method_1672(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1638()) {
            return (
                this.terrain.method_1672 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1672
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_3469 !== null && this.field_3469.method_1638()) {
            let var1 = (
                this.field_3469.method_1672 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3469.method_1672
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 783 obf: bootstrap.fh._gyk
    method_2734(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1638()) {
            return (
                this.terrain.method_2734 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_2734
            )(arg0, arg1, arg2);
        }
        if (this.field_3469 !== null && this.field_3469.method_1638()) {
            (
                this.field_3469.method_2734 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3469.method_2734
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 783 obf: bootstrap.fh._gyl
    method_2198(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1638()) {
            return (
                this.terrain.method_2198 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_2198
            )(arg0, arg1, arg2);
        }
        if (this.field_3469 !== null && this.field_3469.method_1638()) {
            (
                this.field_3469.method_2198 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3469.method_2198
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 783 obf: bootstrap.fh._gym
    method_1671(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1638()) {
            return this.terrain.method_1671(arg0);
        }
        if (this.field_3469 !== null && this.field_3469.method_1638()) {
            return this.field_3469.method_1671(arg0);
        }
        return null;
    }

    // 783 obf: bootstrap.fh._dtx
    method_1967(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1967 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1967
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 783 obf: bootstrap.fh._dtz
    method_1968(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1968 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1968
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 783 obf: bootstrap.fh._gyn
    method_3192(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_2496 : MapSquareConstants.field_2495;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 783 obf: bootstrap.fh._gyp
    method_3193(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1127 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('1128 ');
        }
        for (let var1 = 0; var1 < MapConstants.field_373; var1++) {
            for (let var2 = 0; var2 < MapConstants.field_1584; var2++) {
                for (let var3 = 0; var3 < MapConstants.field_1584; var3++) {
                    if (
                        !(
                            this.method_3194 as ((
                                arg0:
                                    | {
                                          // 783 obf: bootstrap.level
                                          level: unknown;
                                          // 783 obf: bootstrap._tuo
                                          zoneX: number;
                                          // 783 obf: bootstrap._tup
                                          zoneZ: number;
                                          // 783 obf: bootstrap._fvr
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_3194
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 783 obf: bootstrap.level
                                      level: unknown;
                                      // 783 obf: bootstrap._tuo
                                      zoneX: number;
                                      // 783 obf: bootstrap._tup
                                      zoneZ: number;
                                      // 783 obf: bootstrap._fvr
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

    // 783 obf: bootstrap.fh._gyq
    method_3194(
        arg0?: {
            // 783 obf: bootstrap.level
            level: unknown;
            // 783 obf: bootstrap._tuo
            zoneX: number;
            // 783 obf: bootstrap._tup
            zoneZ: number;
            // 783 obf: bootstrap._fvr
            zoneAngle: unknown;
        },
        arg1?: {
            // 783 obf: bootstrap.level
            level: unknown;
            // 783 obf: bootstrap._tuo
            zoneX: number;
            // 783 obf: bootstrap._tup
            zoneZ: number;
            // 783 obf: bootstrap._fvr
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

    // 783 obf: bootstrap.fh._gys
    method_3195(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_3180();
        this.method_3183();
        this.method_3186();
        this.method_3189();
        this.field_3467 = false;
        if (this.field_3466 !== null) {
            this.field_3466.method_68();
            this.field_3466 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.field_1584; var1++) {
                for (let var2 = 0; var2 < MapConstants.field_1584; var2++) {
                    for (let var3 = 0; var3 < MapConstants.field_373; var3++) {
                        if (
                            !(
                                this.method_3194 as ((
                                    arg0:
                                        | {
                                              // 783 obf: bootstrap.level
                                              level: unknown;
                                              // 783 obf: bootstrap._tuo
                                              zoneX: number;
                                              // 783 obf: bootstrap._tup
                                              zoneZ: number;
                                              // 783 obf: bootstrap._fvr
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_3194
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 783 obf: bootstrap.level
                                          level: unknown;
                                          // 783 obf: bootstrap._tuo
                                          zoneX: number;
                                          // 783 obf: bootstrap._tup
                                          zoneZ: number;
                                          // 783 obf: bootstrap._fvr
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.method_68();
                                (this.method_1337() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.method_1337()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_3197(arg0);
        this.method_1635(LODLevel.field_1522);
    }

    // 783 obf: bootstrap.fh._gyu
    method_3196(arg0?: {
        // 783 obf: bootstrap.level
        level: unknown;
        // 783 obf: bootstrap._tuo
        zoneX: unknown;
        // 783 obf: bootstrap._tup
        zoneZ: unknown;
        // 783 obf: bootstrap._fvr
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 783 obf: bootstrap.fh._gyv
    method_3197(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.field_373; var4++) {
            for (let var5 = 0; var5 < MapConstants.field_1584; var5++) {
                for (let var6 = 0; var6 < MapConstants.field_1584; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.field_1584);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.field_1584);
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

    // 783 obf: bootstrap.fh._gzb
    method_3198(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    method_3198(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.field_3462 = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.method_1632(), arg1!, arg2);
        var1.method_1440(this.field_3462);
        (this.method_1337() as { method_1444: (arg0: GraphNode) => void }).method_1444(var1);
    }

    // 783 obf: bootstrap.fh._gzc
    method_3199(): void {
        if (this.field_3462 !== undefined && this.field_3462 !== null) {
            this.field_3462.method_68();
            this.field_3462.method_1337().method_1446();
            this.field_3462 = null;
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
