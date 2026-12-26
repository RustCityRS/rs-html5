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

// 780 obf: bootstrap.ue
export class MapSquare {
    // 780 obf: bootstrap.ue._csz
    squareX: number | undefined;
    // 780 obf: bootstrap.ue._ctb
    squareZ: number | undefined;
    // 780 obf: bootstrap.ue._fah
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 780 obf: bootstrap.ue._gwt
    terrain: Terrain | null;
    // 780 obf: bootstrap.ue._gwv
    staticPointLightLoader: {
        method_1791: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_3680: () => unknown[];
        method_607: () => void;
    } | null;
    // 780 obf: bootstrap.ue._fog
    lightSources: LightSource[] | null;
    // 780 obf: bootstrap.ue._gww
    waterLoader: {
        method_1791: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        method_3388: () => { length: number };
        method_607: () => void;
    } | null;
    // 780 obf: bootstrap.ue._gwx
    waterContainer: WaterContainer | null;
    // 780 obf: bootstrap.ue._gwy
    method_3389: boolean;
    // 780 obf: bootstrap.ue._gwz
    environmentLoader: { method_1791: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; method_607: () => void } | null;
    // 780 obf: bootstrap.ue._gxb
    field_3920: LocationLoader | null;
    // 780 obf: bootstrap.ue._gxc
    field_3921: boolean;
    // 780 obf: bootstrap.ue._gxe
    locationContainers: (LocationContainer | null)[][] | null;
    // 780 obf: bootstrap.ue._ctg
    field_3905: TerrainImpostor | null;
    // 780 obf: bootstrap.ue._gxg
    field_3922: { method_607: () => void } | null;
    // 780 obf: bootstrap.ue._gxi
    field_3923: Terrain | null;
    // 780 obf: bootstrap.ue._gxj
    field_3924: WaterContainer | null;
    // 780 obf: bootstrap.ue._gxl
    field_3925: LightSource[] | null;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: typeof Entity.prototype.method_1100;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._io
    method_1414!: typeof Entity.prototype.method_1414;
    // 780 obf: bootstrap.kf._il
    method_1348!: typeof Entity.prototype.method_1348;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._jb
    method_1430!: typeof Entity.prototype.method_1430;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.ue.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 780 obf: bootstrap.ue.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('850 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_3389 = false;
        this.environmentLoader = null;
        this.field_3920 = null;
        this.field_3921 = false;
        this.locationContainers = null;
        this.field_3905 = null;
        this.field_3922 = null;
        this.field_3923 = null;
        this.field_3924 = null;
        this.field_3925 = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1446, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_3707(arg5);
        }
        this.method_1406(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_949, MapConstants.field_949, MapConstants.field_949]))
        );
    }

    // 780 obf: bootstrap.ue._gxm
    method_2851(): number | undefined {
        return this.squareX;
    }

    // 780 obf: bootstrap.ue._gxo
    method_2852(): number | undefined {
        return this.squareZ;
    }

    // 780 obf: bootstrap.ue._gxp
    method_2606(): Terrain | null {
        return this.terrain;
    }

    // 780 obf: bootstrap.ue._gxq
    method_3688(): LightSource[] | null {
        return this.lightSources;
    }

    // 780 obf: bootstrap.ue._gxr
    method_2608(): WaterContainer | null {
        return this.waterContainer;
    }

    // 780 obf: bootstrap.ue._gxs
    method_2609(): boolean {
        return this.method_3389;
    }

    // 780 obf: bootstrap.ue._gxt
    method_3689(): unknown {
        return this.environmentLoader;
    }

    // 780 obf: bootstrap.ue._gxv
    method_2610(): LocationLoader | null {
        return this.field_3920;
    }

    // 780 obf: bootstrap.ue._hw
    method_1470(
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
    method_1470(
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
        const var1 = this.method_1400();
        const var2 = this.method_1402();
        const var3 = this.method_1398();
        let var4 = true;
        if ((var3 as { method_2677: () => unknown }).method_2677() && this.field_3905 === null) {
            this.method_3708(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_1791: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; method_607: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_1791()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_1791() && this.field_3922 !== null) {
            this.method_3692();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_1791: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      method_3388: () => { length: number };
                      method_607: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_1791()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.method_3388();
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
            var6.method_1537(this.terrain);
            (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var6);
            if (this.field_3923 !== null || LODLevel.method_384(var2)) {
                this.terrain.method_3684();
            }
        }
        this.terrain.method_1403(var2);
        if (!this.terrain.method_1404()) {
            (
                this.terrain.method_1470 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.method_1470
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1404()) {
                return false;
            }
            if (this.field_3923 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_3513();
                            }
                        }
                    }
                }
                this.method_3695();
            }
        }
        if (var5.length > 0) {
            this.method_3389 = true;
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
                var10.method_1537(this.waterContainer);
                (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var10);
            }
            this.waterContainer.method_1403(var2);
            if (!this.waterContainer.method_1404()) {
                (
                    this.waterContainer.method_1470 as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.method_1470
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1404()) {
                    var4 = false;
                } else {
                    this.method_3698();
                }
            }
        } else {
            this.method_3389 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_2268()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_1791: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_3680: () => unknown[];
                          method_607: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_1791()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { method_1438: () => unknown }).method_1438())) {
                    const var11 = this.method_1100();
                    const var12 = this.staticPointLightLoader!.method_3680();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var14);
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
                        var14.method_1537(var15);
                        var14.translate(var15.method_3675());
                        var15.method_3676();
                        (var3 as { method_3710: (arg0: number, arg1: LightSource) => void }).method_3710(var15.method_3484(), var15);
                    }
                    this.method_3701();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_3699();
        }
        if (var2 < LODLevel.field_543 && var2 <= LODConstants.method_2268()) {
            if (!this.field_3921 || this.locationContainers === null) {
                if (this.field_3920 === null) {
                    this.field_3920 = new (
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
                if (!this.field_3920.method_1791()) {
                    if (!(this.field_3920.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_3920.load)(arg2, arg3, (var3 as { method_1436: () => unknown }).method_1436())) {
                        var4 = false;
                    }
                }
                if (this.field_3920.method_1791()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_3063 : MapSquareConstants.field_3062;
                    let var17 = MapConstants.field_948 / var16;
                    if (LODLevel.method_384(var2)) {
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
                                    this.field_3920.method_2611(),
                                    var5
                                );
                                var21.method_1537(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([var19 * var16 * MapConstants.field_937, 0, var20 * var16 * MapConstants.field_937])
                                );
                                (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var21);
                            }
                        }
                    }
                    this.field_3921 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_3921 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_3063 : MapSquareConstants.field_3062;
                const var23 = MapConstants.field_948 / var22;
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
                        const var31 = var30!.method_1100();
                        const var32 = (var31 as { method_1535: () => unknown }).method_1535();
                        const var33 = (var32 as { method_1034: (arg0: unknown[]) => unknown }).method_1034(arg6);
                        const var34 = (
                            LODConstants.getLODForDistance as ((arg0: typeof var33, arg1: unknown) => number) &
                                typeof LODConstants.getLODForDistance
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.field_543 && var34 <= LODConstants.method_2268()) {
                            var30!.method_1403(var34);
                            if (!var30!.method_1404()) {
                                (
                                    var30!.method_1470 as (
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
                                if (!var30!.method_1404()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.method_607();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_3702();
        }

        if (var4) {
            this.method_1401(var2);
            (this.method_1100() as { method_1532: (arg0: boolean) => void }).method_1532(false);
            return true;
        } else if (this.method_1404()) {
            this.method_1401(var2 + 1);
            return false;
        }
    }

    // 780 obf: bootstrap.ue._iq
    method_607(): void {
        this.method_3690();
        this.method_3699();
        this.method_3693();
        this.method_3696();
        this.method_3702();
        if (this.field_3920 !== null) {
            this.field_3920.method_607();
            this.field_3920 = null;
        }
        this.method_1401(LODLevel.field_543);
    }

    // 780 obf: bootstrap.ue._gxw
    method_3690(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.method_607();
            this.environmentLoader = null;
        }
        this.method_3692();
    }

    // 780 obf: bootstrap.ue._gxx
    method_3691(): void {
        if (this.environmentLoader !== null) {
            this.field_3922 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 780 obf: bootstrap.ue._gxz
    method_3692(): void {
        if (this.field_3922 !== null) {
            this.field_3922.method_607();
            this.field_3922 = null;
        }
    }

    // 780 obf: bootstrap.ue._gya
    method_3693(): void {
        if (this.terrain !== null) {
            this.terrain.method_607();
            (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.method_1100());
            this.terrain = null;
        }
        this.method_3695();
    }

    // 780 obf: bootstrap.ue._gyc
    method_3694(): void {
        if (this.terrain !== null) {
            this.field_3923 = this.terrain;
            this.terrain = null;
        }
    }

    // 780 obf: bootstrap.ue._gye
    method_3695(): void {
        if (this.field_3923 !== null) {
            this.field_3923.method_607();
            (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3923.method_1100());
            this.field_3923 = null;
        }
    }

    // 780 obf: bootstrap.ue._gyf
    method_3696(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_607();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.method_607();
            (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.method_1100());
            this.waterContainer = null;
        }
        this.method_3698();
    }

    // 780 obf: bootstrap.ue._gyh
    method_3697(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_607();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_3924 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 780 obf: bootstrap.ue._gyj
    method_3698(): void {
        if (this.field_3924 !== null) {
            this.field_3924.method_607();
            (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_3924.method_1100());
            this.field_3924 = null;
        }
    }

    // 780 obf: bootstrap.ue._gyl
    method_3699(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_607();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.method_1398();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_3711: (arg0: number) => void }).method_3711(var3.method_3484());
                const var4 = var3.method_1100();
                (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_607();
            }
            this.lightSources = null;
        }
        this.method_3701();
    }

    // 780 obf: bootstrap.ue._gym
    method_3700(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_607();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_3925 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 780 obf: bootstrap.ue._gyo
    method_3701(): void {
        if (this.field_3925 !== null) {
            const var1 = this.method_1398();
            for (let var2 = 0; var2 < this.field_3925.length; var2++) {
                const var3 = this.field_3925[var2];
                (var1 as { method_3711: (arg0: number) => void }).method_3711(var3.method_3484());
                const var4 = var3.method_1100();
                (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_607();
            }
            this.field_3925 = null;
        }
    }

    // 780 obf: bootstrap.ue._gyq
    method_3702(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.method_607();
                        (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(var3.method_1100());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 780 obf: bootstrap.ue._gyr
    method_1521(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1404()) {
            return (
                this.terrain.method_1521 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1521
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_3923 !== null && this.field_3923.method_1404()) {
            let var1 = (
                this.field_3923.method_1521 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3923.method_1521
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 780 obf: bootstrap.ue._gyt
    method_1439(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1404()) {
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
        if (this.field_3923 !== null && this.field_3923.method_1404()) {
            let var1 = (
                this.field_3923.method_1439 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_3923.method_1439
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 780 obf: bootstrap.ue._gyv
    method_3395(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1404()) {
            return (
                this.terrain.method_3395 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_3395
            )(arg0, arg1, arg2);
        }
        if (this.field_3923 !== null && this.field_3923.method_1404()) {
            (
                this.field_3923.method_3395 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3923.method_3395
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 780 obf: bootstrap.ue._gyw
    method_2628(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1404()) {
            return (
                this.terrain.method_2628 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_2628
            )(arg0, arg1, arg2);
        }
        if (this.field_3923 !== null && this.field_3923.method_1404()) {
            (
                this.field_3923.method_2628 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_3923.method_2628
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 780 obf: bootstrap.ue._gyx
    method_1438(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1404()) {
            return this.terrain.method_1438(arg0);
        }
        if (this.field_3923 !== null && this.field_3923.method_1404()) {
            return this.field_3923.method_1438(arg0);
        }
        return null;
    }

    // 780 obf: bootstrap.ue._dur
    method_3109(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_3109 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_3109
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 780 obf: bootstrap.ue._dut
    method_3110(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_3110 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_3110
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 780 obf: bootstrap.ue._gyz
    method_1520(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_3063 : MapSquareConstants.field_3062;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 780 obf: bootstrap.ue._gza
    method_3703(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('851 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('852 ');
        }
        for (let var1 = 0; var1 < MapConstants.field_389; var1++) {
            for (let var2 = 0; var2 < MapConstants.field_935; var2++) {
                for (let var3 = 0; var3 < MapConstants.field_935; var3++) {
                    if (
                        !(
                            this.method_3704 as ((
                                arg0:
                                    | {
                                          // 780 obf: bootstrap.level
                                          level: unknown;
                                          // 780 obf: bootstrap._ttl
                                          zoneX: number;
                                          // 780 obf: bootstrap._ttn
                                          zoneZ: number;
                                          // 780 obf: bootstrap._hsz
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_3704
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 780 obf: bootstrap.level
                                      level: unknown;
                                      // 780 obf: bootstrap._ttl
                                      zoneX: number;
                                      // 780 obf: bootstrap._ttn
                                      zoneZ: number;
                                      // 780 obf: bootstrap._hsz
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

    // 780 obf: bootstrap.ue._gzc
    method_3704(
        arg0?: {
            // 780 obf: bootstrap.level
            level: unknown;
            // 780 obf: bootstrap._ttl
            zoneX: number;
            // 780 obf: bootstrap._ttn
            zoneZ: number;
            // 780 obf: bootstrap._hsz
            zoneAngle: unknown;
        },
        arg1?: {
            // 780 obf: bootstrap.level
            level: unknown;
            // 780 obf: bootstrap._ttl
            zoneX: number;
            // 780 obf: bootstrap._ttn
            zoneZ: number;
            // 780 obf: bootstrap._hsz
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

    // 780 obf: bootstrap.ue._gzd
    method_3705(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_3691();
        this.method_3694();
        this.method_3697();
        this.method_3700();
        this.field_3921 = false;
        if (this.field_3920 !== null) {
            this.field_3920.method_607();
            this.field_3920 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.field_935; var1++) {
                for (let var2 = 0; var2 < MapConstants.field_935; var2++) {
                    for (let var3 = 0; var3 < MapConstants.field_389; var3++) {
                        if (
                            !(
                                this.method_3704 as ((
                                    arg0:
                                        | {
                                              // 780 obf: bootstrap.level
                                              level: unknown;
                                              // 780 obf: bootstrap._ttl
                                              zoneX: number;
                                              // 780 obf: bootstrap._ttn
                                              zoneZ: number;
                                              // 780 obf: bootstrap._hsz
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_3704
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 780 obf: bootstrap.level
                                          level: unknown;
                                          // 780 obf: bootstrap._ttl
                                          zoneX: number;
                                          // 780 obf: bootstrap._ttn
                                          zoneZ: number;
                                          // 780 obf: bootstrap._hsz
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.method_607();
                                (this.method_1100() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.method_1100()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_3707(arg0);
        this.method_1401(LODLevel.field_543);
    }

    // 780 obf: bootstrap.ue._gzf
    method_3706(arg0?: {
        // 780 obf: bootstrap.level
        level: unknown;
        // 780 obf: bootstrap._ttl
        zoneX: unknown;
        // 780 obf: bootstrap._ttn
        zoneZ: unknown;
        // 780 obf: bootstrap._hsz
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 780 obf: bootstrap.ue._gzg
    method_3707(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.field_389; var4++) {
            for (let var5 = 0; var5 < MapConstants.field_935; var5++) {
                for (let var6 = 0; var6 < MapConstants.field_935; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.field_935);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.field_935);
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

    // 780 obf: bootstrap.ue._gzm
    method_3708(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    method_3708(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.field_3905 = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.method_1398(), arg1!, arg2);
        var1.method_1537(this.field_3905);
        (this.method_1100() as { method_1092: (arg0: GraphNode) => void }).method_1092(var1);
    }

    // 780 obf: bootstrap.ue._gzn
    method_3709(): void {
        if (this.field_3905 !== undefined && this.field_3905 !== null) {
            this.field_3905.method_607();
            this.field_3905.method_1100().method_1488();
            this.field_3905 = null;
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
