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

// 789 obf: bootstrap.bte
export class MapSquare {
    // 789 obf: bootstrap.bte._ctn
    squareX: number | undefined;
    // 789 obf: bootstrap.bte._ctp
    squareZ: number | undefined;
    // 789 obf: bootstrap.bte._fcg
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 789 obf: bootstrap.bte._gym
    terrain: Terrain | null;
    // 789 obf: bootstrap.bte._gyo
    staticPointLightLoader: {
        method_2051: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_3293: () => unknown[];
        method_135: () => void;
    } | null;
    // 789 obf: bootstrap.bte._fqr
    lightSources: LightSource[] | null;
    // 789 obf: bootstrap.bte._gyq
    waterLoader: {
        method_2051: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        method_3128: () => { length: number };
        method_135: () => void;
    } | null;
    // 789 obf: bootstrap.bte._gys
    waterContainer: WaterContainer | null;
    // 789 obf: bootstrap.bte._gyu
    method_3274: boolean;
    // 789 obf: bootstrap.bte._gyw
    environmentLoader: { method_2051: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; method_135: () => void } | null;
    // 789 obf: bootstrap.bte._gyx
    field_3704: LocationLoader | null;
    // 789 obf: bootstrap.bte._gyz
    field_3705: boolean;
    // 789 obf: bootstrap.bte._gzb
    locationContainers: (LocationContainer | null)[][] | null;
    // 789 obf: bootstrap.bte._ctv
    field_3700: TerrainImpostor | null;
    // 789 obf: bootstrap.bte._gzc
    field_3706: { method_135: () => void } | null;
    // 789 obf: bootstrap.bte._gze
    field_3707: Terrain | null;
    // 789 obf: bootstrap.bte._gzf
    field_3708: WaterContainer | null;
    // 789 obf: bootstrap.bte._gzg
    field_3709: LightSource[] | null;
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
        method_1405: (arg0: Float32Array<ArrayBufferLike>) => void;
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

    // 789 obf: bootstrap.bte.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 789 obf: bootstrap.bte.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('664 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_3274 = false;
        this.environmentLoader = null;
        this.field_3704 = null;
        this.field_3705 = false;
        this.locationContainers = null;
        this.field_3700 = null;
        this.field_3706 = null;
        this.field_3707 = null;
        this.field_3708 = null;
        this.field_3709 = null;
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_1671, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_3364(arg5);
        }
        this.method_1405(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_113, MapConstants.field_113, MapConstants.field_113]))
        );
    }

    // 789 obf: bootstrap.bte._gzi
    method_1905(): number | undefined {
        return this.squareX;
    }

    // 789 obf: bootstrap.bte._gzk
    method_1906(): number | undefined {
        return this.squareZ;
    }

    // 789 obf: bootstrap.bte._gzm
    method_2047(): Terrain | null {
        return this.terrain;
    }

    // 789 obf: bootstrap.bte._gzo
    method_3345(): LightSource[] | null {
        return this.lightSources;
    }

    // 789 obf: bootstrap.bte._gzp
    method_2049(): WaterContainer | null {
        return this.waterContainer;
    }

    // 789 obf: bootstrap.bte._gzr
    method_2050(): boolean {
        return this.method_3274;
    }

    // 789 obf: bootstrap.bte._gzs
    method_3346(): unknown {
        return this.environmentLoader;
    }

    // 789 obf: bootstrap.bte._gzu
    method_1907(): LocationLoader | null {
        return this.field_3704;
    }

    // 789 obf: bootstrap.bte._ic
    method_1537(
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
    method_1537(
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
        const var1 = this.method_1399();
        const var2 = this.method_1401();
        const var3 = this.method_1397();
        let var4 = true;
        if ((var3 as { method_1793: () => unknown }).method_1793() && this.field_3700 === null) {
            this.method_3365(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_2051: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; method_135: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_2051()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_2051() && this.field_3706 !== null) {
            this.method_3349();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_2051: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      method_3128: () => { length: number };
                      method_135: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_2051()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.method_3128();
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
            var6.method_1951(this.terrain);
            (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var6);
            if (this.field_3707 !== null || LODLevel.isWorldMapLOD(var2)) {
                this.terrain.method_3159();
            }
        }
        this.terrain.method_1402(var2);
        if (!this.terrain.method_1403()) {
            (
                this.terrain.method_1537 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.method_1537
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1403()) {
                return false;
            }
            if (this.field_3707 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_3334();
                            }
                        }
                    }
                }
                this.method_3352();
            }
        }
        if (var5.length > 0) {
            this.method_3274 = true;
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
                var10.method_1951(this.waterContainer);
                (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var10);
            }
            this.waterContainer.method_1402(var2);
            if (!this.waterContainer.method_1403()) {
                (
                    this.waterContainer.method_1537 as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.method_1537
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1403()) {
                    var4 = false;
                } else {
                    this.method_3355();
                }
            }
        } else {
            this.method_3274 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_1977()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_2051: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_3293: () => unknown[];
                          method_135: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_2051()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { method_1438: () => unknown }).method_1438())) {
                    const var11 = this.method_1266();
                    const var12 = this.staticPointLightLoader!.method_3293();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var14);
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
                        var14.method_1951(var15);
                        var14.translate(var15.method_3340());
                        var15.method_3341();
                        (var3 as { method_3367: (arg0: number, arg1: LightSource) => void }).method_3367(var15.method_3305(), var15);
                    }
                    this.method_3358();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_3356();
        }
        if (var2 < LODLevel.field_1405 && var2 <= LODConstants.method_1977()) {
            if (!this.field_3705 || this.locationContainers === null) {
                if (this.field_3704 === null) {
                    this.field_3704 = new (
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
                if (!this.field_3704.method_2051()) {
                    if (!(this.field_3704.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_3704.load)(arg2, arg3, (var3 as { method_1436: () => unknown }).method_1436())) {
                        var4 = false;
                    }
                }
                if (this.field_3704.method_2051()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_2208 : MapSquareConstants.field_2207;
                    let var17 = MapConstants.field_112 / var16;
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
                                    this.field_3704.method_1935(),
                                    var5
                                );
                                var21.method_1951(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([var19 * var16 * MapConstants.field_101, 0, var20 * var16 * MapConstants.field_101])
                                );
                                (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var21);
                            }
                        }
                    }
                    this.field_3705 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_3705 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_2208 : MapSquareConstants.field_2207;
                const var23 = MapConstants.field_112 / var22;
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
                        const var31 = var30!.method_1266();
                        const var32 = (var31 as { method_1795: () => unknown }).method_1795();
                        const var33 = (var32 as { method_537: (arg0: unknown[]) => unknown }).method_537(arg6);
                        const var34 = (
                            LODConstants.method_1983 as ((arg0: typeof var33, arg1: unknown) => number) & typeof LODConstants.method_1983
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.field_1405 && var34 <= LODConstants.method_1977()) {
                            var30!.method_1402(var34);
                            if (!var30!.method_1403()) {
                                (
                                    var30!.method_1537 as (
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
                                if (!var30!.method_1403()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.method_135();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_3359();
        }

        if (var4) {
            this.method_1400(var2);
            (this.method_1266() as { method_1948: (arg0: boolean) => void }).method_1948(false);
            return true;
        } else if (this.method_1403()) {
            this.method_1400(var2 + 1);
            return false;
        }
    }

    // 789 obf: bootstrap.bte._jc
    method_135(): void {
        this.method_3347();
        this.method_3356();
        this.method_3350();
        this.method_3353();
        this.method_3359();
        if (this.field_3704 !== null) {
            this.field_3704.method_135();
            this.field_3704 = null;
        }
        this.method_1400(LODLevel.field_1405);
    }

    // 789 obf: bootstrap.bte._gzw
    method_3347(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.method_135();
            this.environmentLoader = null;
        }
        this.method_3349();
    }

    // 789 obf: bootstrap.bte._gzy
    method_3348(): void {
        if (this.environmentLoader !== null) {
            this.field_3706 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 789 obf: bootstrap.bte._haa
    method_3349(): void {
        if (this.field_3706 !== null) {
            this.field_3706.method_135();
            this.field_3706 = null;
        }
    }

    // 789 obf: bootstrap.bte._hac
    method_3350(): void {
        if (this.terrain !== null) {
            this.terrain.method_135();
            (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.method_1266());
            this.terrain = null;
        }
        this.method_3352();
    }

    // 789 obf: bootstrap.bte._had
    method_3351(): void {
        if (this.terrain !== null) {
            this.field_3707 = this.terrain;
            this.terrain = null;
        }
    }

    // 789 obf: bootstrap.bte._haf
    method_3352(): void {
        if (this.field_3707 !== null) {
            this.field_3707.method_135();
            (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3707.method_1266());
            this.field_3707 = null;
        }
    }

    // 789 obf: bootstrap.bte._hah
    method_3353(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_135();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.method_135();
            (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.method_1266());
            this.waterContainer = null;
        }
        this.method_3355();
    }

    // 789 obf: bootstrap.bte._haj
    method_3354(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_135();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_3708 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 789 obf: bootstrap.bte._hal
    method_3355(): void {
        if (this.field_3708 !== null) {
            this.field_3708.method_135();
            (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3708.method_1266());
            this.field_3708 = null;
        }
    }

    // 789 obf: bootstrap.bte._ham
    method_3356(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_135();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.method_1397();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_3368: (arg0: number) => void }).method_3368(var3.method_3305());
                const var4 = var3.method_1266();
                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_135();
            }
            this.lightSources = null;
        }
        this.method_3358();
    }

    // 789 obf: bootstrap.bte._han
    method_3357(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_135();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_3709 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 789 obf: bootstrap.bte._hap
    method_3358(): void {
        if (this.field_3709 !== null) {
            const var1 = this.method_1397();
            for (let var2 = 0; var2 < this.field_3709.length; var2++) {
                const var3 = this.field_3709[var2];
                (var1 as { method_3368: (arg0: number) => void }).method_3368(var3.method_3305());
                const var4 = var3.method_1266();
                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_135();
            }
            this.field_3709 = null;
        }
    }

    // 789 obf: bootstrap.bte._haq
    method_3359(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.method_135();
                        (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(var3.method_1266());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 789 obf: bootstrap.bte._har
    method_2305(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1403()) {
            return (
                this.terrain.method_2305 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_2305
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_3707 !== null && this.field_3707.method_1403()) {
            let var1 = (
                this.field_3707.method_2305 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3707.method_2305
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 789 obf: bootstrap.bte._has
    method_1439(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1403()) {
            return (
                this.terrain.method_1439 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1439
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_3707 !== null && this.field_3707.method_1403()) {
            let var1 = (
                this.field_3707.method_1439 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3707.method_1439
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 789 obf: bootstrap.bte._hau
    method_3162(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1403()) {
            return (
                this.terrain.method_3162 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_3162
            )(arg0, arg1, arg2);
        }
        if (this.field_3707 !== null && this.field_3707.method_1403()) {
            (
                this.field_3707.method_3162 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3707.method_3162
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 789 obf: bootstrap.bte._hav
    method_1685(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1403()) {
            return (
                this.terrain.method_1685 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_1685
            )(arg0, arg1, arg2);
        }
        if (this.field_3707 !== null && this.field_3707.method_1403()) {
            (
                this.field_3707.method_1685 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3707.method_1685
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 789 obf: bootstrap.bte._hax
    method_1438(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1403()) {
            return this.terrain.method_1438(arg0);
        }
        if (this.field_3707 !== null && this.field_3707.method_1403()) {
            return this.field_3707.method_1438(arg0);
        }
        return null;
    }

    // 789 obf: bootstrap.bte._dvg
    method_2886(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_2886 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_2886
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 789 obf: bootstrap.bte._dvh
    method_2887(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_2887 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_2887
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 789 obf: bootstrap.bte._hay
    method_2052(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_2208 : MapSquareConstants.field_2207;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 789 obf: bootstrap.bte._hba
    method_3360(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('665 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('666 ');
        }
        for (let var1 = 0; var1 < MapConstants.field_98; var1++) {
            for (let var2 = 0; var2 < MapConstants.field_99; var2++) {
                for (let var3 = 0; var3 < MapConstants.field_99; var3++) {
                    if (
                        !(
                            this.method_3361 as ((
                                arg0:
                                    | {
                                          // 789 obf: bootstrap.level
                                          level: unknown;
                                          // 789 obf: bootstrap._ufh
                                          zoneX: number;
                                          // 789 obf: bootstrap._ufj
                                          zoneZ: number;
                                          // 789 obf: bootstrap._fyt
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_3361
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 789 obf: bootstrap.level
                                      level: unknown;
                                      // 789 obf: bootstrap._ufh
                                      zoneX: number;
                                      // 789 obf: bootstrap._ufj
                                      zoneZ: number;
                                      // 789 obf: bootstrap._fyt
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

    // 789 obf: bootstrap.bte._hbc
    method_3361(
        arg0?: {
            // 789 obf: bootstrap.level
            level: unknown;
            // 789 obf: bootstrap._ufh
            zoneX: number;
            // 789 obf: bootstrap._ufj
            zoneZ: number;
            // 789 obf: bootstrap._fyt
            zoneAngle: unknown;
        },
        arg1?: {
            // 789 obf: bootstrap.level
            level: unknown;
            // 789 obf: bootstrap._ufh
            zoneX: number;
            // 789 obf: bootstrap._ufj
            zoneZ: number;
            // 789 obf: bootstrap._fyt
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

    // 789 obf: bootstrap.bte._hbe
    method_3362(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_3348();
        this.method_3351();
        this.method_3354();
        this.method_3357();
        this.field_3705 = false;
        if (this.field_3704 !== null) {
            this.field_3704.method_135();
            this.field_3704 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.field_99; var1++) {
                for (let var2 = 0; var2 < MapConstants.field_99; var2++) {
                    for (let var3 = 0; var3 < MapConstants.field_98; var3++) {
                        if (
                            !(
                                this.method_3361 as ((
                                    arg0:
                                        | {
                                              // 789 obf: bootstrap.level
                                              level: unknown;
                                              // 789 obf: bootstrap._ufh
                                              zoneX: number;
                                              // 789 obf: bootstrap._ufj
                                              zoneZ: number;
                                              // 789 obf: bootstrap._fyt
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_3361
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 789 obf: bootstrap.level
                                          level: unknown;
                                          // 789 obf: bootstrap._ufh
                                          zoneX: number;
                                          // 789 obf: bootstrap._ufj
                                          zoneZ: number;
                                          // 789 obf: bootstrap._fyt
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.method_135();
                                (this.method_1266() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.method_1266()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_3364(arg0);
        this.method_1400(LODLevel.field_1405);
    }

    // 789 obf: bootstrap.bte._hbf
    method_3363(arg0?: {
        // 789 obf: bootstrap.level
        level: unknown;
        // 789 obf: bootstrap._ufh
        zoneX: unknown;
        // 789 obf: bootstrap._ufj
        zoneZ: unknown;
        // 789 obf: bootstrap._fyt
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 789 obf: bootstrap.bte._hbh
    method_3364(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.field_98; var4++) {
            for (let var5 = 0; var5 < MapConstants.field_99; var5++) {
                for (let var6 = 0; var6 < MapConstants.field_99; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.field_99);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.field_99);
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

    // 789 obf: bootstrap.bte._hbp
    method_3365(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    method_3365(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.field_3700 = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.method_1397(), arg1!, arg2);
        var1.method_1951(this.field_3700);
        (this.method_1266() as { method_437: (arg0: GraphNode) => void }).method_437(var1);
    }

    // 789 obf: bootstrap.bte._hbr
    method_3366(): void {
        if (this.field_3700 !== undefined && this.field_3700 !== null) {
            this.field_3700.method_135();
            this.field_3700.method_1266().method_1791();
            this.field_3700 = null;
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
