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

// 854 obf: bootstrap.bdg
export class MapSquare {
    // 854 obf: bootstrap.bdg._cut
    squareX: number | undefined;
    // 854 obf: bootstrap.bdg._cuv
    squareZ: number | undefined;
    // 854 obf: bootstrap.bdg._fda
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 854 obf: bootstrap.bdg._hco
    terrain: Terrain | null;
    // 854 obf: bootstrap.bdg._hcq
    staticPointLightLoader: {
        method_1528: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_1527: () => unknown[];
        method_302: () => void;
    } | null;
    // 854 obf: bootstrap.bdg._fsk
    lightSources: LightSource[] | null;
    // 854 obf: bootstrap.bdg._hcs
    waterLoader: {
        method_1528: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        method_1887: () => { length: number };
        method_302: () => void;
    } | null;
    // 854 obf: bootstrap.bdg._hcu
    waterContainer: WaterContainer | null;
    // 854 obf: bootstrap.bdg._hcw
    method_1902: boolean;
    // 854 obf: bootstrap.bdg._hcy
    environmentLoader: { method_1528: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; method_302: () => void } | null;
    // 854 obf: bootstrap.bdg._hda
    field_1889: LocationLoader | null;
    // 854 obf: bootstrap.bdg._hdb
    field_1890: boolean;
    // 854 obf: bootstrap.bdg._hdd
    locationContainers: (LocationContainer | null)[][] | null;
    // 854 obf: bootstrap.bdg._cvb
    field_1524: TerrainImpostor | null;
    // 854 obf: bootstrap.bdg._hde
    field_1891: { method_302: () => void } | null;
    // 854 obf: bootstrap.bdg._hdg
    field_1892: Terrain | null;
    // 854 obf: bootstrap.bdg._hdi
    field_1893: WaterContainer | null;
    // 854 obf: bootstrap.bdg._hdj
    field_1894: LightSource[] | null;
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
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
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

    // 854 obf: bootstrap.bdg.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 854 obf: bootstrap.bdg.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1235 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_1902 = false;
        this.environmentLoader = null;
        this.field_1889 = null;
        this.field_1890 = false;
        this.locationContainers = null;
        this.field_1524 = null;
        this.field_1891 = null;
        this.field_1892 = null;
        this.field_1893 = null;
        this.field_1894 = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1049, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_1984(arg5);
        }
        this.method_1458(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_994, MapConstants.field_994, MapConstants.field_994]))
        );
    }

    // 854 obf: bootstrap.bdg._hdl
    method_1958(): number | undefined {
        return this.squareX;
    }

    // 854 obf: bootstrap.bdg._hdm
    method_1959(): number | undefined {
        return this.squareZ;
    }

    // 854 obf: bootstrap.bdg._hdo
    method_1960(): Terrain | null {
        return this.terrain;
    }

    // 854 obf: bootstrap.bdg._hdp
    method_1961(): LightSource[] | null {
        return this.lightSources;
    }

    // 854 obf: bootstrap.bdg._hdt
    method_1962(): WaterContainer | null {
        return this.waterContainer;
    }

    // 854 obf: bootstrap.bdg._hdu
    method_1963(): boolean {
        return this.method_1902;
    }

    // 854 obf: bootstrap.bdg._hdv
    method_1964(): unknown {
        return this.environmentLoader;
    }

    // 854 obf: bootstrap.bdg._hdw
    method_1965(): LocationLoader | null {
        return this.field_1889;
    }

    // 854 obf: bootstrap.bdg._is
    method_1616(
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
    method_1616(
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
        const var1 = this.method_1452();
        const var2 = this.method_1454();
        const var3 = this.method_1450();
        let var4 = true;
        if ((var3 as { method_1987: () => unknown }).method_1987() && this.field_1524 === null) {
            this.method_1985(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_1528: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; method_302: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_1528()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_1528() && this.field_1891 !== null) {
            this.method_1968();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_1528: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      method_1887: () => { length: number };
                      method_302: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_1528()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.method_1887();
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
            var6.method_1761(this.terrain);
            (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var6);
            if (this.field_1892 !== null || LODLevel.isWorldMapLOD(var2)) {
                this.terrain.method_1953();
            }
        }
        this.terrain.method_1455(var2);
        if (!this.terrain.method_1456()) {
            (
                this.terrain.method_1616 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.method_1616
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1456()) {
                return false;
            }
            if (this.field_1892 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_1836();
                            }
                        }
                    }
                }
                this.method_1971();
            }
        }
        if (var5.length > 0) {
            this.method_1902 = true;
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
                var10.method_1761(this.waterContainer);
                (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var10);
            }
            this.waterContainer.method_1455(var2);
            if (!this.waterContainer.method_1456()) {
                (
                    this.waterContainer.method_1616 as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.method_1616
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1456()) {
                    var4 = false;
                } else {
                    this.method_1974();
                }
            }
        } else {
            this.method_1902 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_1946()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_1528: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_1527: () => unknown[];
                          method_302: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_1528()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { method_1491: () => unknown }).method_1491())) {
                    const var11 = this.method_1079();
                    const var12 = this.staticPointLightLoader!.method_1527();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var14);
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
                        var14.method_1761(var15);
                        var14.translate(var15.method_1841());
                        var15.method_1842();
                        (var3 as { method_1988: (arg0: number, arg1: LightSource) => void }).method_1988(var15.method_1789(), var15);
                    }
                    this.method_1977();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_1975();
        }
        if (var2 < LODLevel.field_648 && var2 <= LODConstants.method_1946()) {
            if (!this.field_1890 || this.locationContainers === null) {
                if (this.field_1889 === null) {
                    this.field_1889 = new (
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
                if (!this.field_1889.method_1528()) {
                    if (!(this.field_1889.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_1889.load)(arg2, arg3, (var3 as { method_1489: () => unknown }).method_1489())) {
                        var4 = false;
                    }
                }
                if (this.field_1889.method_1528()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_1809 : MapSquareConstants.field_1808;
                    let var17 = MapConstants.field_993 / var16;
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
                                    this.field_1889.method_1853(),
                                    var5
                                );
                                var21.method_1761(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([var19 * var16 * MapConstants.field_982, 0, var20 * var16 * MapConstants.field_982])
                                );
                                (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var21);
                            }
                        }
                    }
                    this.field_1890 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_1890 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_1809 : MapSquareConstants.field_1808;
                const var23 = MapConstants.field_993 / var22;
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
                        const var31 = var30!.method_1079();
                        const var32 = (var31 as { method_1561: () => unknown }).method_1561();
                        const var33 = (var32 as { method_78: (arg0: unknown[]) => unknown }).method_78(arg6);
                        const var34 = (
                            LODConstants.getLODForDistance as ((arg0: typeof var33, arg1: unknown) => number) &
                                typeof LODConstants.getLODForDistance
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.field_648 && var34 <= LODConstants.method_1946()) {
                            var30!.method_1455(var34);
                            if (!var30!.method_1456()) {
                                (
                                    var30!.method_1616 as (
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
                                if (!var30!.method_1456()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.method_302();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_1978();
        }

        if (var4) {
            this.method_1453(var2);
            (this.method_1079() as { method_1757: (arg0: boolean) => void }).method_1757(false);
            return true;
        } else if (this.method_1456()) {
            this.method_1453(var2 + 1);
            return false;
        }
    }

    // 854 obf: bootstrap.bdg._jl
    method_302(): void {
        this.method_1966();
        this.method_1975();
        this.method_1969();
        this.method_1972();
        this.method_1978();
        if (this.field_1889 !== null) {
            this.field_1889.method_302();
            this.field_1889 = null;
        }
        this.method_1453(LODLevel.field_648);
    }

    // 854 obf: bootstrap.bdg._hdy
    method_1966(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.method_302();
            this.environmentLoader = null;
        }
        this.method_1968();
    }

    // 854 obf: bootstrap.bdg._hea
    method_1967(): void {
        if (this.environmentLoader !== null) {
            this.field_1891 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 854 obf: bootstrap.bdg._heb
    method_1968(): void {
        if (this.field_1891 !== null) {
            this.field_1891.method_302();
            this.field_1891 = null;
        }
    }

    // 854 obf: bootstrap.bdg._hed
    method_1969(): void {
        if (this.terrain !== null) {
            this.terrain.method_302();
            (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.method_1079());
            this.terrain = null;
        }
        this.method_1971();
    }

    // 854 obf: bootstrap.bdg._hee
    method_1970(): void {
        if (this.terrain !== null) {
            this.field_1892 = this.terrain;
            this.terrain = null;
        }
    }

    // 854 obf: bootstrap.bdg._hef
    method_1971(): void {
        if (this.field_1892 !== null) {
            this.field_1892.method_302();
            (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_1892.method_1079());
            this.field_1892 = null;
        }
    }

    // 854 obf: bootstrap.bdg._heh
    method_1972(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_302();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.method_302();
            (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.method_1079());
            this.waterContainer = null;
        }
        this.method_1974();
    }

    // 854 obf: bootstrap.bdg._hei
    method_1973(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_302();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_1893 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 854 obf: bootstrap.bdg._hek
    method_1974(): void {
        if (this.field_1893 !== null) {
            this.field_1893.method_302();
            (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_1893.method_1079());
            this.field_1893 = null;
        }
    }

    // 854 obf: bootstrap.bdg._hel
    method_1975(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_302();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.method_1450();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_1989: (arg0: number) => void }).method_1989(var3.method_1789());
                const var4 = var3.method_1079();
                (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_302();
            }
            this.lightSources = null;
        }
        this.method_1977();
    }

    // 854 obf: bootstrap.bdg._hem
    method_1976(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_302();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_1894 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 854 obf: bootstrap.bdg._hen
    method_1977(): void {
        if (this.field_1894 !== null) {
            const var1 = this.method_1450();
            for (let var2 = 0; var2 < this.field_1894.length; var2++) {
                const var3 = this.field_1894[var2];
                (var1 as { method_1989: (arg0: number) => void }).method_1989(var3.method_1789());
                const var4 = var3.method_1079();
                (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_302();
            }
            this.field_1894 = null;
        }
    }

    // 854 obf: bootstrap.bdg._hep
    method_1978(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.method_302();
                        (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(var3.method_1079());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 854 obf: bootstrap.bdg._her
    method_1954(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1456()) {
            return (
                this.terrain.method_1954 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1954
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_1892 !== null && this.field_1892.method_1456()) {
            let var1 = (
                this.field_1892.method_1954 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_1892.method_1954
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 854 obf: bootstrap.bdg._het
    method_1492(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1456()) {
            return (
                this.terrain.method_1492 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1492
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_1892 !== null && this.field_1892.method_1456()) {
            let var1 = (
                this.field_1892.method_1492 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_1892.method_1492
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 854 obf: bootstrap.bdg._heu
    method_1908(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1456()) {
            return (
                this.terrain.method_1908 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_1908
            )(arg0, arg1, arg2);
        }
        if (this.field_1892 !== null && this.field_1892.method_1456()) {
            (
                this.field_1892.method_1908 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_1892.method_1908
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 854 obf: bootstrap.bdg._hev
    method_1796(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1456()) {
            return (
                this.terrain.method_1796 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_1796
            )(arg0, arg1, arg2);
        }
        if (this.field_1892 !== null && this.field_1892.method_1456()) {
            (
                this.field_1892.method_1796 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_1892.method_1796
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 854 obf: bootstrap.bdg._hex
    method_1491(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1456()) {
            return this.terrain.method_1491(arg0);
        }
        if (this.field_1892 !== null && this.field_1892.method_1456()) {
            return this.field_1892.method_1491(arg0);
        }
        return null;
    }

    // 854 obf: bootstrap.bdg._dur
    method_1558(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1558 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1558
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 854 obf: bootstrap.bdg._dus
    method_1559(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1559 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1559
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 854 obf: bootstrap.bdg._hey
    method_1979(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_1809 : MapSquareConstants.field_1808;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 854 obf: bootstrap.bdg._hfa
    method_1980(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1236 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('1237 ');
        }
        for (let var1 = 0; var1 < MapConstants.field_91; var1++) {
            for (let var2 = 0; var2 < MapConstants.field_980; var2++) {
                for (let var3 = 0; var3 < MapConstants.field_980; var3++) {
                    if (
                        !(
                            this.method_1981 as ((
                                arg0:
                                    | {
                                          // 854 obf: bootstrap.level
                                          level: unknown;
                                          // 854 obf: bootstrap._vhp
                                          zoneX: number;
                                          // 854 obf: bootstrap._vhq
                                          zoneZ: number;
                                          // 854 obf: bootstrap._fzz
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_1981
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 854 obf: bootstrap.level
                                      level: unknown;
                                      // 854 obf: bootstrap._vhp
                                      zoneX: number;
                                      // 854 obf: bootstrap._vhq
                                      zoneZ: number;
                                      // 854 obf: bootstrap._fzz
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

    // 854 obf: bootstrap.bdg._hfc
    method_1981(
        arg0?: {
            // 854 obf: bootstrap.level
            level: unknown;
            // 854 obf: bootstrap._vhp
            zoneX: number;
            // 854 obf: bootstrap._vhq
            zoneZ: number;
            // 854 obf: bootstrap._fzz
            zoneAngle: unknown;
        },
        arg1?: {
            // 854 obf: bootstrap.level
            level: unknown;
            // 854 obf: bootstrap._vhp
            zoneX: number;
            // 854 obf: bootstrap._vhq
            zoneZ: number;
            // 854 obf: bootstrap._fzz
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

    // 854 obf: bootstrap.bdg._hfd
    method_1982(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_1967();
        this.method_1970();
        this.method_1973();
        this.method_1976();
        this.field_1890 = false;
        if (this.field_1889 !== null) {
            this.field_1889.method_302();
            this.field_1889 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.field_980; var1++) {
                for (let var2 = 0; var2 < MapConstants.field_980; var2++) {
                    for (let var3 = 0; var3 < MapConstants.field_91; var3++) {
                        if (
                            !(
                                this.method_1981 as ((
                                    arg0:
                                        | {
                                              // 854 obf: bootstrap.level
                                              level: unknown;
                                              // 854 obf: bootstrap._vhp
                                              zoneX: number;
                                              // 854 obf: bootstrap._vhq
                                              zoneZ: number;
                                              // 854 obf: bootstrap._fzz
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_1981
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 854 obf: bootstrap.level
                                          level: unknown;
                                          // 854 obf: bootstrap._vhp
                                          zoneX: number;
                                          // 854 obf: bootstrap._vhq
                                          zoneZ: number;
                                          // 854 obf: bootstrap._fzz
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.method_302();
                                (this.method_1079() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.method_1079()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_1984(arg0);
        this.method_1453(LODLevel.field_648);
    }

    // 854 obf: bootstrap.bdg._hff
    method_1983(arg0?: {
        // 854 obf: bootstrap.level
        level: unknown;
        // 854 obf: bootstrap._vhp
        zoneX: unknown;
        // 854 obf: bootstrap._vhq
        zoneZ: unknown;
        // 854 obf: bootstrap._fzz
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 854 obf: bootstrap.bdg._hfg
    method_1984(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.field_91; var4++) {
            for (let var5 = 0; var5 < MapConstants.field_980; var5++) {
                for (let var6 = 0; var6 < MapConstants.field_980; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.field_980);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.field_980);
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

    // 854 obf: bootstrap.bdg._hfo
    method_1985(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    method_1985(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.field_1524 = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.method_1450(), arg1!, arg2);
        var1.method_1761(this.field_1524);
        (this.method_1079() as { method_854: (arg0: GraphNode) => void }).method_854(var1);
    }

    // 854 obf: bootstrap.bdg._hfq
    method_1986(): void {
        if (this.field_1524 !== undefined && this.field_1524 !== null) {
            this.field_1524.method_302();
            this.field_1524.method_1079().method_1764();
            this.field_1524 = null;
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
