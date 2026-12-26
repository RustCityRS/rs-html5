import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import type { MapSquare } from './MapSquare';

import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { ShaderType } from '../../../../graphics/runetek7/materials/shaders/ShaderType';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { TerrainPatch } from '../../../../graphics/runetek7/terrain/TerrainPatch';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { BuildTerrainMain } from '../../assetbuilder/jobs/buildterrain/BuildTerrainMain';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 858 obf: bootstrap.qr.c
const field_3764 = new Float32Array(16);
// 858 obf: bootstrap.qr.b
const field_3765 = CoordFine();
// 858 obf: bootstrap.qr.a
const field_3766 = new Array<{ update: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
// 858 obf: bootstrap.qr.e
const field_3767 = new PointLightList(undefined, PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
// 858 obf: bootstrap.qr
export class Terrain {
    // 858 obf: bootstrap.qr._cvc
    squareX: number | undefined;
    // 858 obf: bootstrap.qr._cvd
    squareZ: number | undefined;
    // 858 obf: bootstrap.qr._fcc
    compositeMap: unknown;
    // 858 obf: bootstrap.qr._boh
    waterPatches: unknown;
    // 858 obf: bootstrap.qr._jyj
    terrainWorker: BuildTerrainMain | null;
    // 858 obf: bootstrap.qr._jyl
    field_1400: number;
    // 858 obf: bootstrap.qr._jym
    field_1401: TerrainPatch[] | null;
    // 858 obf: bootstrap.qr._jyo
    field_1402: boolean;
    // 858 obf: bootstrap.qr._jyq
    heightMap: Float32Array[][] | null;
    // 858 obf: bootstrap.qr._jyr
    field_1403: Int32Array[][] | undefined;
    // 858 obf: bootstrap.qr._jys
    underwaterHeightMap: Float32Array[] | null;
    // 858 obf: bootstrap.qr._jyt
    field_1404: number[][][] | null;
    // 858 obf: bootstrap.qr._brk
    field_524: Float32Array;
    // 858 obf: bootstrap.qr._cao
    field_1132: number;
    // 858 obf: bootstrap.qr._jyu
    field_1405: unknown;
    // 858 obf: bootstrap.qr._brl
    field_525: Float32Array | undefined;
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

    // 858 obf: bootstrap.qr.<init>
    constructor(arg0: GraphNode, arg1: MapSquare, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_1400 = LODLevel.NONE;
        this.field_1401 = null;
        this.field_1402 = false;
        this.heightMap = null;
        this.field_1403 = undefined;
        this.underwaterHeightMap = null;
        this.field_1404 = null;
        this.field_524 = mat3_.create();
        this.field_1132 = 0;
        this.field_1405 = ShaderType.TERRAIN;
        this.field_525 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1195 ');
        }

        BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.TERRAIN, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_525[3] = -1;
    }

    // 858 obf: bootstrap.qr._hw
    build(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1096();
        const var2 = this.getLOD();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1097(var2);
            return;
        }
        if (var2 !== LODLevel.NONE) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.TERRAIN;
                if ((this.getNode() as { getVisibilityTestCycle: () => unknown }).getVisibilityTestCycle() === arg0) {
                    var3 += AssetPriority.field_1190;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_1191;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_1192;
                }

                if (!LODLevel.isWorldMapLOD(var2) && var2 > var1) {
                    var3 += AssetPriority.field_1193;
                }
                this.terrainWorker = new (
                    BuildTerrainMain as (new (
                        arg0: number,
                        arg1: number,
                        arg2: number | undefined,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown,
                        arg6_2: typeof arg6
                    ) => BuildTerrainMain) &
                        typeof BuildTerrainMain
                )(var3, this.squareX!, this.squareZ, var2, this.compositeMap, this.waterPatches, arg6);
                this.field_1400 = var2;
                if (!arg4.method_636(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.getStatus();
            if (!(var4 as { completed: unknown }).completed) {
                return;
            } else if (!(var4 as { successful: unknown }).successful) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_614();
            if (var5 !== null) {
                this.destroy();
                this.field_1401 = new Array<TerrainPatch>(MapConstants.LEVELS);
                this.heightMap = new Array<Float32Array[]>(MapConstants.LEVELS);
                this.field_1404 = new Array<number[][]>(MapConstants.LEVELS);
                for (let var6 = 0; var6 < MapConstants.LEVELS; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_1401[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_33: unknown;
                                serializedModel:
                                    | {
                                          faceCount: number;
                                          arrayBufferData: ArrayBuffer;
                                          textureAtlasesInfo: unknown;
                                          terrainRanges: unknown;
                                          tileUnit: number;
                                          tileResolution: number;
                                          buildWorld: unknown;
                                      }
                                    | undefined;
                            }) => TerrainPatch) &
                                typeof TerrainPatch
                        )({
                            field_33: arg1,
                            serializedModel: (
                                var5 as typeof var5 &
                                    {
                                        terrainPatch:
                                            | {
                                                  faceCount: number;
                                                  arrayBufferData: ArrayBuffer;
                                                  textureAtlasesInfo: unknown;
                                                  terrainRanges: unknown;
                                                  tileUnit: number;
                                                  tileResolution: number;
                                                  buildWorld: unknown;
                                              }
                                            | undefined;
                                    }[]
                            )[var6].terrainPatch
                        });
                        this.field_1401[var6].incRefCount();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_1404[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.TILES_PER_SQUARE + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.TILES_PER_SQUARE + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.TILES_PER_SQUARE + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.TILES_PER_SQUARE + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.TILES_PER_SQUARE; var9++) {
                                for (let var10 = 0; var10 < MapConstants.TILES_PER_SQUARE; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_1380(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_1402 = true;
            }
            this.terrainWorker.method_603();
            this.terrainWorker = null;
            this.field_1132 = Date.now();
            if (this.field_1400 !== var2) {
                return;
            }
        } else {
            this.destroy();
        }
        this.method_1097(var2);
    }

    // 858 obf: bootstrap.qr._jyy
    method_1378(arg0: boolean): void {
        this.field_1405 = arg0 === true ? ShaderType.field_305 : ShaderType.TERRAIN;
    }

    // 858 obf: bootstrap.qr._jza
    method_1379(): void {
        if (this.field_525 !== undefined) {
            this.field_525[3] = 0;
        }
    }

    // 858 obf: bootstrap.qr._iv
    destroy(): void {
        if (this.field_1401 !== null) {
            for (let var1 = 0; var1 < MapConstants.LEVELS; var1++) {
                if (this.field_1401[var1] !== undefined) {
                    this.field_1401[var1].decRefCount();
                }
            }
            this.field_1401 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_1404 = null;
    }

    // 858 obf: bootstrap.qr._ir
    method_806(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1108(arg0)) {
            if (this.field_1401 === null) {
                this.method_1110(false);
                return;
            }
            if (this.field_525 !== undefined && this.field_525[3] < 0) {
                this.field_525[3] = (Date.now() - this.field_1132) / 1e3 - 1;
                if (this.field_525[3] >= 0) {
                    this.field_525 = undefined;
                }
            }
            mat4.method_142(arg1, this.field_524);
            this.method_1107();
            this.method_1110(true);
        } else if (!this.method_1109()) {
            return;
        }

        this.method_1112(true);
    }

    // 858 obf: bootstrap.qr._ij
    gatherDrawCommands(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.getEffectState();
        const var2 = this.getWorld();
        let var3 = (var2 as { method_1152: () => number }).method_1152();
        const var4 = (var2 as { method_1153: () => number }).method_1153();
        const var5 = (var2 as { method_1383: () => number[] }).method_1383();
        const var6 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var7 = var1!.getEffect(EffectId.POINTLIGHT);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1096() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.LEVELS; var9++) {
            if (this.field_1401![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
                if (var8) {
                    field_3765.level = var9;
                    const var11 = (
                        var2 as {
                            method_1273: (
                                arg0: CoordFine,
                                arg1: { update: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1273(field_3765, field_3766, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_3766[var12];
                            var13.update(arg3, false);
                            var10.method_913(var13);
                        }
                    }
                    (var7 as { method_371: (arg0: PointLightList) => void }).method_371(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_1401![var9].gatherDrawCommands as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof var10,
                        arg2_2: typeof arg1,
                        arg3: typeof arg2,
                        arg4: Float32Array<ArrayBufferLike>,
                        arg5: Float32Array<ArrayBufferLike> | undefined,
                        arg6: boolean,
                        arg7: typeof var14,
                        arg8: unknown
                    ) => void
                )(arg0, var10, arg1, arg2, this.field_524, this.field_525, var9 > var4, var14, this.field_1405);
            }
        }
        if (var8) {
            var7.method_372();
        }
    }

    // 858 obf: bootstrap.qr._il
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.getEffectState();
        const var2 = this.getWorld();
        let var3 = (var2 as { method_1152: () => number }).method_1152();
        const var4 = (var2 as { method_1153: () => number }).method_1153();
        const var5 = (var2 as { method_1383: () => number[] }).method_1383();
        const var6 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var7 = var1!.getEffect(EffectId.POINTLIGHT);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1096() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.LEVELS; var9++) {
            if (this.field_1401![var9] !== undefined) {
                if (var8) {
                    field_3765.level = var9;
                    field_3767.method_914();
                    const var10 = (
                        var2 as {
                            method_1273: (
                                arg0: CoordFine,
                                arg1: { update: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1273(field_3765, field_3766, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_3766[var11];
                            var12.update(arg2, false);
                            field_3767.method_913(var12);
                        }
                    }
                    (var7 as { method_371: (arg0: PointLightList) => void }).method_371(field_3767);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_1401![var9].method_486 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_524, this.field_525, var9 > var4, var13, this.field_1405);
            }
        }
        if (var8) {
            var7.method_372();
        }
    }

    // 858 obf: bootstrap.qr._it
    method_1107(): void {
        if (this.field_525 !== undefined && this.field_525[3] < 0) {
            this.method_1106(DrawableSortFlags.FLAG_ALPHA_FIRST);
        } else {
            this.method_1106(DrawableSortFlags.FLAG_OPAQUE);
        }
    }

    // 858 obf: bootstrap.qr._car
    method_1150(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_1401 !== null) {
            mat4.method_142(arg1, this.field_524);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.LEVELS - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_1401[arg2!] !== undefined) {
                    (
                        this.field_1401[arg2!].method_486 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_292: unknown; field_293: unknown; effectList$1: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_486
                    )(arg0, arg1, this.field_524, undefined, false, undefined, ShaderType.TERRAIN);
                }
            }
        }
    }

    // 858 obf: bootstrap.qr._duo
    method_1135(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_1403 === undefined) {
            this.field_1403 = new Array<Int32Array[]>(MapConstants.LEVELS);
        }
        let var1 = this.field_1403[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.TILES_PER_SQUARE);
            this.field_1403[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.TILES_PER_SQUARE; var2++) {
                var1[var2] = new Int32Array(MapConstants.TILES_PER_SQUARE);
                for (let var3 = 0; var3 < MapConstants.TILES_PER_SQUARE; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.TILES_PER_SQUARE; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.TILES_PER_SQUARE; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 858 obf: bootstrap.qr._dur
    method_1136(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_1403 === undefined) {
            this.field_1403 = new Array<Int32Array[]>(MapConstants.LEVELS);
        }
        let var1 = this.field_1403[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.TILES_PER_SQUARE);
            this.field_1403[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.TILES_PER_SQUARE; var2++) {
                var1[var2] = new Int32Array(MapConstants.TILES_PER_SQUARE);
                for (let var3 = 0; var3 < MapConstants.TILES_PER_SQUARE; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.TILES_PER_SQUARE; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.TILES_PER_SQUARE; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 858 obf: bootstrap.qr._hed
    method_1380(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_1402) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            let var1: number;
            if (arg3 && arg0 === 0) {
                var1 = this.underwaterHeightMap![arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_1382(arg0, arg1, arg2) as number);
                }
            } else {
                var1 = this.heightMap[arg0][arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_1382(arg0, arg1, arg2) as number);
                }
            }
            return var1;
        }
    }

    // 858 obf: bootstrap.qr._jzc
    method_1381(): boolean {
        return this.field_1402;
    }

    // 858 obf: bootstrap.qr._jzd
    method_1382(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_1403 && this.field_1403[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.TILES_PER_SQUARE - 1, arg1))][
                Math.max(0, Math.min(MapConstants.TILES_PER_SQUARE - 1, arg2))
            ];
        }
        return 0;
    }

    // 858 obf: bootstrap.qr._hee
    method_1126(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_1402) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.FINE_PER_TILE;
            const var2 = Math.floor(arg1 / var1) + 1;
            const var3 = Math.floor(arg2 / var1) + 1;
            const var4 = arg1 & (var1 - 1);
            const var5 = arg2 & (var1 - 1);
            let var6: Float32Array[] | null;
            if (arg3 && arg0 === 0) {
                var6 = this.underwaterHeightMap;
            } else {
                var6 = this.heightMap[arg0];
            }
            let var7 = var6![var2][var3];
            if (var4 !== 0) {
                var7 = (var7 * (var1 - var4) + var6![var2 + 1][var3] * var4) / var1;
            }
            if (var5 === 0) {
                if (arg4) {
                    return var7 + (this.method_1382(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_1382(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 858 obf: bootstrap.qr._heg
    getFineWaterDepth(arg0: number, arg1: number, arg2: number): number {
        if (this.field_1402) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.FINE_PER_TILE;
            const var2 = Math.floor(arg1 / var1) + 1;
            const var3 = Math.floor(arg2 / var1) + 1;
            const var4 = arg1 & (var1 - 1);
            const var5 = arg2 & (var1 - 1);
            const var6 = this.underwaterHeightMap;
            const var7 = this.heightMap[arg0];
            const var8 =
                ((var6![var2][var3] - var7[var2][var3]) * (var1 - var4) + (var6![var2 + 1][var3] - var7[var2 + 1][var3]) * var4) / var1;
            const var9 =
                ((var6![var2][var3 + 1] - var7[var2][var3 + 1]) * (var1 - var4) +
                    (var6![var2 + 1][var3 + 1] - var7[var2 + 1][var3 + 1]) * var4) /
                var1;
            return (var8 * (var1 - var5) + var9 * var5) / var1;
        }
    }

    // 858 obf: bootstrap.qr._hei
    getTileLink(arg0: number, arg1: number, arg2: number): number {
        if (this.field_1404 === null || this.field_1404[arg0] === undefined) {
            return -1;
        } else {
            return this.field_1404[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 858 obf: bootstrap.qr._hek
    getHeightMap(arg0: number): Float32Array[] | null {
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return null;
        } else {
            return this.heightMap[arg0];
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
