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

// 858 obf: bootstrap.yn
export class MapSquare {
    // 858 obf: bootstrap.yn._cvc
    squareX: number | undefined;
    // 858 obf: bootstrap.yn._cvd
    squareZ: number | undefined;
    // 858 obf: bootstrap.yn._fcc
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 858 obf: bootstrap.yn._hbx
    terrain: Terrain | null;
    // 858 obf: bootstrap.yn._hbz
    staticPointLightLoader: {
        method_699: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_1377: () => unknown[];
        destroy: () => void;
    } | null;
    // 858 obf: bootstrap.yn._frw
    lightSources: LightSource[] | null;
    // 858 obf: bootstrap.yn._hca
    waterLoader: {
        method_699: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        getWaterPatches: () => { length: number };
        destroy: () => void;
    } | null;
    // 858 obf: bootstrap.yn._hcc
    waterContainer: WaterContainer | null;
    // 858 obf: bootstrap.yn._hcd
    method_1347: boolean;
    // 858 obf: bootstrap.yn._hce
    environmentLoader: { method_699: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; destroy: () => void } | null;
    // 858 obf: bootstrap.yn._hcg
    field_1423: LocationLoader | null;
    // 858 obf: bootstrap.yn._hch
    field_1424: boolean;
    // 858 obf: bootstrap.yn._hcj
    locationContainers: (LocationContainer | null)[][] | null;
    // 858 obf: bootstrap.yn._cvj
    terrainImpostor: TerrainImpostor | null;
    // 858 obf: bootstrap.yn._hcl
    field_1425: { destroy: () => void } | null;
    // 858 obf: bootstrap.yn._hcn
    field_1426: Terrain | null;
    // 858 obf: bootstrap.yn._hcp
    field_1427: WaterContainer | null;
    // 858 obf: bootstrap.yn._hcr
    field_1428: LightSource[] | null;
    // 858 obf: bootstrap.td._fts
    getNode!: typeof Entity.prototype.getNode;
    // 858 obf: bootstrap.td._ftt
    getParent!: typeof Entity.prototype.getParent;
    // 858 obf: bootstrap.td._ftv
    setParent!: typeof Entity.prototype.setParent;
    // 858 obf: bootstrap.td._ftx
    getEntityType!: typeof Entity.prototype.getEntityType;
    // 858 obf: bootstrap.td._ftz
    getLevel!: typeof Entity.prototype.getLevel;
    // 858 obf: bootstrap.td._fub
    setLevel!: typeof Entity.prototype.setLevel;
    // 858 obf: bootstrap.td._fuc
    method_1094!: typeof Entity.prototype.method_1094;
    // 858 obf: bootstrap.td._fud
    method_1095!: typeof Entity.prototype.method_1095;
    // 858 obf: bootstrap.td._fuf
    getWorld!: typeof Entity.prototype.getWorld;
    // 858 obf: bootstrap.td._fug
    setWorld!: typeof Entity.prototype.setWorld;
    // 858 obf: bootstrap.td._fuh
    method_1096!: typeof Entity.prototype.method_1096;
    // 858 obf: bootstrap.td._fui
    method_1097!: typeof Entity.prototype.method_1097;
    // 858 obf: bootstrap.td._fuj
    getLOD!: typeof Entity.prototype.getLOD;
    // 858 obf: bootstrap.td._fuk
    method_1098!: typeof Entity.prototype.method_1098;
    // 858 obf: bootstrap.td._ful
    method_1099!: typeof Entity.prototype.method_1099;
    // 858 obf: bootstrap.td._fun
    method_1100!: typeof Entity.prototype.method_1100;
    // 858 obf: bootstrap.td._fup
    getAABB!: typeof Entity.prototype.getAABB;
    // 858 obf: bootstrap.td._fuq
    setAABB!: typeof Entity.prototype.setAABB;
    // 858 obf: bootstrap.td._fus
    method_920!: typeof Entity.prototype.method_920;
    // 858 obf: bootstrap.td._fuu
    method_1101!: typeof Entity.prototype.method_1101;
    // 858 obf: bootstrap.td._fuw
    method_1102!: typeof Entity.prototype.method_1102;
    // 858 obf: bootstrap.td._fux
    method_1103!: typeof Entity.prototype.method_1103;
    // 858 obf: bootstrap.td._fuz
    method_1104!: typeof Entity.prototype.method_1104;
    // 858 obf: bootstrap.td._fva
    method_1105!: typeof Entity.prototype.method_1105;
    // 858 obf: bootstrap.td._bdo
    getPosition!: typeof Entity.prototype.getPosition;
    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 858 obf: bootstrap.td._fvc
    getDrawSortMode!: typeof Entity.prototype.getDrawSortMode;
    // 858 obf: bootstrap.td._fve
    method_1106!: typeof Entity.prototype.method_1106;
    // 858 obf: bootstrap.td._it
    method_1107!: typeof Entity.prototype.method_1107;
    // 858 obf: bootstrap.td._ir
    method_806!: typeof Entity.prototype.method_806;
    // 858 obf: bootstrap.td._fvf
    method_1108!: typeof Entity.prototype.method_1108;
    // 858 obf: bootstrap.td._fvh
    method_1109!: typeof Entity.prototype.method_1109;
    // 858 obf: bootstrap.td._fvj
    method_1110!: typeof Entity.prototype.method_1110;
    // 858 obf: bootstrap.td._fvk
    method_1111!: typeof Entity.prototype.method_1111;
    // 858 obf: bootstrap.td._fvm
    method_1112!: typeof Entity.prototype.method_1112;
    // 858 obf: bootstrap.td._fvo
    method_1113!: typeof Entity.prototype.method_1113;
    // 858 obf: bootstrap.td._fvp
    method_1114!: typeof Entity.prototype.method_1114;
    // 858 obf: bootstrap.td._fvq
    method_1115!: typeof Entity.prototype.method_1115;
    // 858 obf: bootstrap.td._fvr
    method_1116!: typeof Entity.prototype.method_1116;
    // 858 obf: bootstrap.td._fvt
    method_1117!: typeof Entity.prototype.method_1117;
    // 858 obf: bootstrap.td._fvx
    method_1118!: typeof Entity.prototype.method_1118;
    // 858 obf: bootstrap.td._fvy
    method_1119!: typeof Entity.prototype.method_1119;
    // 858 obf: bootstrap.td._fvz
    method_1120!: typeof Entity.prototype.method_1120;
    // 858 obf: bootstrap.td._fwb
    method_1121!: typeof Entity.prototype.method_1121;
    // 858 obf: bootstrap.td._fwc
    getOverlayHeight!: typeof Entity.prototype.getOverlayHeight;
    // 858 obf: bootstrap.td._jf
    method_1122!: typeof Entity.prototype.method_1122;
    // 858 obf: bootstrap.td._fwd
    method_1123!: typeof Entity.prototype.method_1123;
    // 858 obf: bootstrap.td._fwf
    method_1124!: typeof Entity.prototype.method_1124;
    // 858 obf: bootstrap.td._fwh
    method_1093!: typeof Entity.prototype.method_1093;
    // 858 obf: bootstrap.td._fwi
    method_1092!: typeof Entity.prototype.method_1092;
    // 858 obf: bootstrap.td.node
    node!: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: Float32Array<ArrayBufferLike>) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent!: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._fta
    entityType!: number;
    // 858 obf: bootstrap.td._ftb
    field_1099!: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level!: number;
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.td._clq
    world!: {
        method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
        getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 858 obf: bootstrap.td._fte
    field_1104!: number;
    // 858 obf: bootstrap.td._ftf
    field_1105!: number;
    // 858 obf: bootstrap.td._ftg
    field_1106!: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108!: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109!: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111!: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112!: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113!: boolean;

    // 858 obf: bootstrap.yn.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 858 obf: bootstrap.yn.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1099 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_1347 = false;
        this.environmentLoader = null;
        this.field_1423 = null;
        this.field_1424 = false;
        this.locationContainers = null;
        this.terrainImpostor = null;
        this.field_1425 = null;
        this.field_1426 = null;
        this.field_1427 = null;
        this.field_1428 = null;
        BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.MAPSQUARE, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_1420(arg5);
        }
        this.setAABB(
            AABB(
                new Float32Array([0, 0, 0]),
                new Float32Array([MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE, MapConstants.FINE_PER_SQUARE])
            )
        );
    }

    // 858 obf: bootstrap.yn._hct
    getSquareX(): number | undefined {
        return this.squareX;
    }

    // 858 obf: bootstrap.yn._hcv
    getSquareZ(): number | undefined {
        return this.squareZ;
    }

    // 858 obf: bootstrap.yn._hcx
    getTerrain(): Terrain | null {
        return this.terrain;
    }

    // 858 obf: bootstrap.yn._hcy
    getLightSources(): LightSource[] | null {
        return this.lightSources;
    }

    // 858 obf: bootstrap.yn._hcz
    getWaterContainer(): WaterContainer | null {
        return this.waterContainer;
    }

    // 858 obf: bootstrap.yn._hdb
    method_1400(): boolean {
        return this.method_1347;
    }

    // 858 obf: bootstrap.yn._hdd
    method_1401(): unknown {
        return this.environmentLoader;
    }

    // 858 obf: bootstrap.yn._hdf
    method_1402(): LocationLoader | null {
        return this.field_1423;
    }

    // 858 obf: bootstrap.yn._hw
    build(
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
    build(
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
        const var1 = this.method_1096();
        const var2 = this.getLOD();
        const var3 = this.getWorld();
        let var4 = true;
        if ((var3 as { method_1421: () => unknown }).method_1421() && this.terrainImpostor === null) {
            this.setTerrainImpostor(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_699: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; destroy: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_699()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_699() && this.field_1425 !== null) {
            this.method_1405();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_699: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      getWaterPatches: () => { length: number };
                      destroy: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_699()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.getWaterPatches();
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
            var6.setEntity(this.terrain);
            (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var6);
            if (this.field_1426 !== null || LODLevel.isWorldMapLOD(var2)) {
                this.terrain.method_1379();
            }
        }
        this.terrain.method_1098(var2);
        if (!this.terrain.method_1099()) {
            (
                this.terrain.build as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.build
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1099()) {
                return false;
            }
            if (this.field_1426 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_1338();
                            }
                        }
                    }
                }
                this.method_1408();
            }
        }
        if (var5.length > 0) {
            this.method_1347 = true;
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
                var10.setEntity(this.waterContainer);
                (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var10);
            }
            this.waterContainer.method_1098(var2);
            if (!this.waterContainer.method_1099()) {
                (
                    this.waterContainer.build as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.build
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1099()) {
                    var4 = false;
                } else {
                    this.method_1411();
                }
            }
        } else {
            this.method_1347 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_1394()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_699: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_1377: () => unknown[];
                          destroy: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_699()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { getHeightMap: () => unknown }).getHeightMap())) {
                    const var11 = this.getNode();
                    const var12 = this.staticPointLightLoader!.method_1377();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var14);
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
                        var14.setEntity(var15);
                        var14.translate(var15.method_1357());
                        var15.method_1358();
                        (var3 as { method_1422: (arg0: number, arg1: LightSource) => void }).method_1422(var15.method_1283(), var15);
                    }
                    this.method_1414();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_1412();
        }
        if (var2 < LODLevel.NONE && var2 <= LODConstants.method_1394()) {
            if (!this.field_1424 || this.locationContainers === null) {
                if (this.field_1423 === null) {
                    this.field_1423 = new (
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
                if (!this.field_1423.method_699()) {
                    if (!(this.field_1423.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_1423.load)(arg2, arg3, (var3 as { method_1125: () => unknown }).method_1125())) {
                        var4 = false;
                    }
                }
                if (this.field_1423.method_699()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_1323 : MapSquareConstants.field_1322;
                    let var17 = MapConstants.TILES_PER_SQUARE / var16;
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
                                    this.field_1423.method_1342(),
                                    var5
                                );
                                var21.setEntity(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([
                                        var19 * var16 * MapConstants.FINE_PER_TILE,
                                        0,
                                        var20 * var16 * MapConstants.FINE_PER_TILE
                                    ])
                                );
                                (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var21);
                            }
                        }
                    }
                    this.field_1424 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_1424 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_1323 : MapSquareConstants.field_1322;
                const var23 = MapConstants.TILES_PER_SQUARE / var22;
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
                        const var31 = var30!.getNode();
                        const var32 = (var31 as { getWorldBoundingBox: () => unknown }).getWorldBoundingBox();
                        const var33 = (var32 as { method_512: (arg0: unknown[]) => unknown }).method_512(arg6);
                        const var34 = (
                            LODConstants.getLODForDistance as ((arg0: typeof var33, arg1: unknown) => number) &
                                typeof LODConstants.getLODForDistance
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.NONE && var34 <= LODConstants.method_1394()) {
                            var30!.method_1098(var34);
                            if (!var30!.method_1099()) {
                                (
                                    var30!.build as (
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
                                if (!var30!.method_1099()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.destroy();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_1415();
        }

        if (var4) {
            this.method_1097(var2);
            (this.getNode() as { unionAABBWithChildren: (arg0: boolean) => void }).unionAABBWithChildren(false);
            return true;
        } else if (this.method_1099()) {
            this.method_1097(var2 + 1);
            return false;
        }
    }

    // 858 obf: bootstrap.yn._iv
    destroy(): void {
        this.method_1403();
        this.method_1412();
        this.method_1406();
        this.method_1409();
        this.method_1415();
        if (this.field_1423 !== null) {
            this.field_1423.destroy();
            this.field_1423 = null;
        }
        this.method_1097(LODLevel.NONE);
    }

    // 858 obf: bootstrap.yn._hdh
    method_1403(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.destroy();
            this.environmentLoader = null;
        }
        this.method_1405();
    }

    // 858 obf: bootstrap.yn._hdj
    method_1404(): void {
        if (this.environmentLoader !== null) {
            this.field_1425 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 858 obf: bootstrap.yn._hdl
    method_1405(): void {
        if (this.field_1425 !== null) {
            this.field_1425.destroy();
            this.field_1425 = null;
        }
    }

    // 858 obf: bootstrap.yn._hdm
    method_1406(): void {
        if (this.terrain !== null) {
            this.terrain.destroy();
            (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.getNode());
            this.terrain = null;
        }
        this.method_1408();
    }

    // 858 obf: bootstrap.yn._hdo
    method_1407(): void {
        if (this.terrain !== null) {
            this.field_1426 = this.terrain;
            this.terrain = null;
        }
    }

    // 858 obf: bootstrap.yn._hdp
    method_1408(): void {
        if (this.field_1426 !== null) {
            this.field_1426.destroy();
            (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_1426.getNode());
            this.field_1426 = null;
        }
    }

    // 858 obf: bootstrap.yn._hds
    method_1409(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.destroy();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.destroy();
            (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.getNode());
            this.waterContainer = null;
        }
        this.method_1411();
    }

    // 858 obf: bootstrap.yn._hdu
    method_1410(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.destroy();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_1427 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 858 obf: bootstrap.yn._hdw
    method_1411(): void {
        if (this.field_1427 !== null) {
            this.field_1427.destroy();
            (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_1427.getNode());
            this.field_1427 = null;
        }
    }

    // 858 obf: bootstrap.yn._hdx
    method_1412(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.destroy();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.getWorld();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_1423: (arg0: number) => void }).method_1423(var3.method_1283());
                const var4 = var3.getNode();
                (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.destroy();
            }
            this.lightSources = null;
        }
        this.method_1414();
    }

    // 858 obf: bootstrap.yn._hdy
    method_1413(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.destroy();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_1428 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 858 obf: bootstrap.yn._hea
    method_1414(): void {
        if (this.field_1428 !== null) {
            const var1 = this.getWorld();
            for (let var2 = 0; var2 < this.field_1428.length; var2++) {
                const var3 = this.field_1428[var2];
                (var1 as { method_1423: (arg0: number) => void }).method_1423(var3.method_1283());
                const var4 = var3.getNode();
                (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.destroy();
            }
            this.field_1428 = null;
        }
    }

    // 858 obf: bootstrap.yn._heb
    method_1415(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.destroy();
                        (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(var3.getNode());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 858 obf: bootstrap.yn._hed
    method_1380(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1099()) {
            return (
                this.terrain.method_1380 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1380
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_1426 !== null && this.field_1426.method_1099()) {
            let var1 = (
                this.field_1426.method_1380 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_1426.method_1380
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 858 obf: bootstrap.yn._hee
    method_1126(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1099()) {
            return (
                this.terrain.method_1126 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1126
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_1426 !== null && this.field_1426.method_1099()) {
            let var1 = (
                this.field_1426.method_1126 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_1426.method_1126
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 858 obf: bootstrap.yn._heg
    getFineWaterDepth(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1099()) {
            return (
                this.terrain.getFineWaterDepth as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.getFineWaterDepth
            )(arg0, arg1, arg2);
        }
        if (this.field_1426 !== null && this.field_1426.method_1099()) {
            (
                this.field_1426.getFineWaterDepth as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_1426.getFineWaterDepth
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 858 obf: bootstrap.yn._hei
    getTileLink(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1099()) {
            return (
                this.terrain.getTileLink as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.getTileLink
            )(arg0, arg1, arg2);
        }
        if (this.field_1426 !== null && this.field_1426.method_1099()) {
            (
                this.field_1426.getTileLink as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_1426.getTileLink
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 858 obf: bootstrap.yn._hek
    getHeightMap(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1099()) {
            return this.terrain.getHeightMap(arg0);
        }
        if (this.field_1426 !== null && this.field_1426.method_1099()) {
            return this.field_1426.getHeightMap(arg0);
        }
        return null;
    }

    // 858 obf: bootstrap.yn._duo
    method_1135(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1135 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1135
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 858 obf: bootstrap.yn._dur
    method_1136(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1136 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1136
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 858 obf: bootstrap.yn._hel
    getLocationContainer(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_1323 : MapSquareConstants.field_1322;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 858 obf: bootstrap.yn._hem
    method_1416(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1100 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('1101 ');
        }
        for (let var1 = 0; var1 < MapConstants.LEVELS; var1++) {
            for (let var2 = 0; var2 < MapConstants.ZONES_PER_SQUARE; var2++) {
                for (let var3 = 0; var3 < MapConstants.ZONES_PER_SQUARE; var3++) {
                    if (
                        !(
                            this.method_1417 as ((
                                arg0:
                                    | {
                                          // 858 obf: bootstrap.level
                                          level: unknown;
                                          // 858 obf: bootstrap._vgi
                                          zoneX: number;
                                          // 858 obf: bootstrap._vgj
                                          zoneZ: number;
                                          // 858 obf: bootstrap._fzg
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_1417
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 858 obf: bootstrap.level
                                      level: unknown;
                                      // 858 obf: bootstrap._vgi
                                      zoneX: number;
                                      // 858 obf: bootstrap._vgj
                                      zoneZ: number;
                                      // 858 obf: bootstrap._fzg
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

    // 858 obf: bootstrap.yn._heo
    method_1417(
        arg0?: {
            // 858 obf: bootstrap.level
            level: unknown;
            // 858 obf: bootstrap._vgi
            zoneX: number;
            // 858 obf: bootstrap._vgj
            zoneZ: number;
            // 858 obf: bootstrap._fzg
            zoneAngle: unknown;
        },
        arg1?: {
            // 858 obf: bootstrap.level
            level: unknown;
            // 858 obf: bootstrap._vgi
            zoneX: number;
            // 858 obf: bootstrap._vgj
            zoneZ: number;
            // 858 obf: bootstrap._fzg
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

    // 858 obf: bootstrap.yn._heq
    method_1418(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_1404();
        this.method_1407();
        this.method_1410();
        this.method_1413();
        this.field_1424 = false;
        if (this.field_1423 !== null) {
            this.field_1423.destroy();
            this.field_1423 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.ZONES_PER_SQUARE; var1++) {
                for (let var2 = 0; var2 < MapConstants.ZONES_PER_SQUARE; var2++) {
                    for (let var3 = 0; var3 < MapConstants.LEVELS; var3++) {
                        if (
                            !(
                                this.method_1417 as ((
                                    arg0:
                                        | {
                                              // 858 obf: bootstrap.level
                                              level: unknown;
                                              // 858 obf: bootstrap._vgi
                                              zoneX: number;
                                              // 858 obf: bootstrap._vgj
                                              zoneZ: number;
                                              // 858 obf: bootstrap._fzg
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_1417
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 858 obf: bootstrap.level
                                          level: unknown;
                                          // 858 obf: bootstrap._vgi
                                          zoneX: number;
                                          // 858 obf: bootstrap._vgj
                                          zoneZ: number;
                                          // 858 obf: bootstrap._fzg
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.destroy();
                                (this.getNode() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.getNode()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_1420(arg0);
        this.method_1097(LODLevel.NONE);
    }

    // 858 obf: bootstrap.yn._hes
    method_1419(arg0?: {
        // 858 obf: bootstrap.level
        level: unknown;
        // 858 obf: bootstrap._vgi
        zoneX: unknown;
        // 858 obf: bootstrap._vgj
        zoneZ: unknown;
        // 858 obf: bootstrap._fzg
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 858 obf: bootstrap.yn._het
    method_1420(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.LEVELS; var4++) {
            for (let var5 = 0; var5 < MapConstants.ZONES_PER_SQUARE; var5++) {
                for (let var6 = 0; var6 < MapConstants.ZONES_PER_SQUARE; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.ZONES_PER_SQUARE);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.ZONES_PER_SQUARE);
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

    // 858 obf: bootstrap.yn._hey
    setTerrainImpostor(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    setTerrainImpostor(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.terrainImpostor = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.getWorld(), arg1!, arg2);
        var1.setEntity(this.terrainImpostor);
        (this.getNode() as { addChild: (arg0: GraphNode) => void }).addChild(var1);
    }

    // 858 obf: bootstrap.yn._hfa
    clearTerrainImpostor(): void {
        if (this.terrainImpostor !== undefined && this.terrainImpostor !== null) {
            this.terrainImpostor.destroy();
            this.terrainImpostor.getNode().removeFromParent();
            this.terrainImpostor = null;
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
