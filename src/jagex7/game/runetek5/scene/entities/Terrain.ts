import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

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

// Candidate method: _hau = getFineWaterDepth
// Candidate method: _hav = getTileLink
// Candidate method: _ic = build
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.sj.c
const field_6044 = new Float32Array(16);
// 789 obf: bootstrap.sj.b
const field_6045 = CoordFine();
// 789 obf: bootstrap.sj.a
const field_6046 = new Array<{ method_1803: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.field_632);
// 789 obf: bootstrap.sj.e
const field_6047 = new PointLightList(undefined, PointLightConstants.field_632);
// 789 obf: bootstrap.sj
export class Terrain {
    // 789 obf: bootstrap.sj._ctn
    squareX: number | undefined;
    // 789 obf: bootstrap.sj._ctp
    squareZ: number | undefined;
    // 789 obf: bootstrap.sj._fcg
    compositeMap: unknown;
    // 789 obf: bootstrap.sj._bnh
    waterPatches: unknown;
    // 789 obf: bootstrap.sj._jpu
    terrainWorker: BuildTerrainMain | null;
    // 789 obf: bootstrap.sj._jpw
    field_3477: number;
    // 789 obf: bootstrap.sj._jpx
    field_3478: TerrainPatch[] | null;
    // 789 obf: bootstrap.sj._jpz
    field_3479: boolean;
    // 789 obf: bootstrap.sj._jqb
    heightMap: Float32Array[][] | null;
    // 789 obf: bootstrap.sj._jqd
    field_3480: Int32Array[][] | undefined;
    // 789 obf: bootstrap.sj._jqf
    underwaterHeightMap: Float32Array[] | null;
    // 789 obf: bootstrap.sj._jqh
    field_3481: number[][][] | null;
    // 789 obf: bootstrap.sj._bqq
    field_1070: Float32Array;
    // 789 obf: bootstrap.sj._bzw
    field_3482: number;
    // 789 obf: bootstrap.sj._jqi
    field_3483: unknown;
    // 789 obf: bootstrap.sj._bqr
    field_889: Float32Array | undefined;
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

    // 789 obf: bootstrap.sj.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_3477 = LODLevel.field_1405;
        this.field_3478 = null;
        this.field_3479 = false;
        this.heightMap = null;
        this.field_3480 = undefined;
        this.underwaterHeightMap = null;
        this.field_3481 = null;
        this.field_1070 = mat3_.create();
        this.field_3482 = 0;
        this.field_3483 = ShaderType.field_665;
        this.field_889 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('759 ');
        }

        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_665, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_889[3] = -1;
    }

    // 789 obf: bootstrap.sj._ic
    method_1537(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1399();
        const var2 = this.method_1401();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1400(var2);
            return;
        }
        if (var2 !== LODLevel.field_1405) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.field_665;
                if ((this.method_1266() as { method_1934: () => unknown }).method_1934() === arg0) {
                    var3 += AssetPriority.field_1577;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_1578;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_1579;
                }

                if (!LODLevel.isWorldMapLOD(var2) && var2 > var1) {
                    var3 += AssetPriority.field_1580;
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
                this.field_3477 = var2;
                if (!arg4.method_3157(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.method_2213();
            if (!(var4 as { field_3280: unknown }).field_3280) {
                return;
            } else if (!(var4 as { field_3282: unknown }).field_3282) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_2674();
            if (var5 !== null) {
                this.method_135();
                this.field_3478 = new Array<TerrainPatch>(MapConstants.field_98);
                this.heightMap = new Array<Float32Array[]>(MapConstants.field_98);
                this.field_3481 = new Array<number[][]>(MapConstants.field_98);
                for (let var6 = 0; var6 < MapConstants.field_98; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_3478[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_259: unknown;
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
                            field_259: arg1,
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
                        this.field_3478[var6].method_166();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_3481[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.field_112 + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.field_112 + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.field_112 + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.field_112 + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.field_112 + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.field_112; var9++) {
                                for (let var10 = 0; var10 < MapConstants.field_112; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_2305(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_3479 = true;
            }
            this.terrainWorker.method_2686();
            this.terrainWorker = null;
            this.field_3482 = Date.now();
            if (this.field_3477 !== var2) {
                return;
            }
        } else {
            this.method_135();
        }
        this.method_1400(var2);
    }

    // 789 obf: bootstrap.sj._jql
    method_3158(arg0: boolean): void {
        this.field_3483 = arg0 === true ? ShaderType.field_678 : ShaderType.field_665;
    }

    // 789 obf: bootstrap.sj._jqn
    method_3159(): void {
        if (this.field_889 !== undefined) {
            this.field_889[3] = 0;
        }
    }

    // 789 obf: bootstrap.sj._jc
    method_135(): void {
        if (this.field_3478 !== null) {
            for (let var1 = 0; var1 < MapConstants.field_98; var1++) {
                if (this.field_3478[var1] !== undefined) {
                    this.field_3478[var1].method_167();
                }
            }
            this.field_3478 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_3481 = null;
    }

    // 789 obf: bootstrap.sj._iv
    method_1414(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1415(arg0)) {
            if (this.field_3478 === null) {
                this.method_1417(false);
                return;
            }
            if (this.field_889 !== undefined && this.field_889[3] < 0) {
                this.field_889[3] = (Date.now() - this.field_3482) / 1e3 - 1;
                if (this.field_889[3] >= 0) {
                    this.field_889 = undefined;
                }
            }
            mat4.method_417(arg1, this.field_1070);
            this.method_1413();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        this.method_1419(true);
    }

    // 789 obf: bootstrap.sj._ir
    method_647(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.method_715();
        const var2 = this.method_1397();
        let var3 = (var2 as { method_3163: () => number }).method_3163();
        const var4 = (var2 as { method_3164: () => number }).method_3164();
        const var5 = (var2 as { method_3165: () => number[] }).method_3165();
        const var6 = var1!.method_459(EffectId.field_542);
        const var7 = var1!.method_643(EffectId.field_540);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1399() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_98; var9++) {
            if (this.field_3478![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.field_632);
                if (var8) {
                    field_6045.level = var9;
                    const var11 = (
                        var2 as {
                            method_1802: (
                                arg0: CoordFine,
                                arg1: { method_1803: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1802(field_6045, field_6046, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_6046[var12];
                            var13.method_1803(arg3, false);
                            var10.method_1594(var13);
                        }
                    }
                    (var7 as { method_631: (arg0: PointLightList) => void }).method_631(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_3478![var9].method_647 as (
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
                )(arg0, var10, arg1, arg2, this.field_1070, this.field_889, var9 > var4, var14, this.field_3483);
            }
        }
        if (var8) {
            var7.method_632();
        }
    }

    // 789 obf: bootstrap.sj._it
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.method_715();
        const var2 = this.method_1397();
        let var3 = (var2 as { method_3163: () => number }).method_3163();
        const var4 = (var2 as { method_3164: () => number }).method_3164();
        const var5 = (var2 as { method_3165: () => number[] }).method_3165();
        const var6 = var1!.method_459(EffectId.field_542);
        const var7 = var1!.method_643(EffectId.field_540);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1399() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_98; var9++) {
            if (this.field_3478![var9] !== undefined) {
                if (var8) {
                    field_6045.level = var9;
                    field_6047.method_1595();
                    const var10 = (
                        var2 as {
                            method_1802: (
                                arg0: CoordFine,
                                arg1: { method_1803: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1802(field_6045, field_6046, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_6046[var11];
                            var12.method_1803(arg2, false);
                            field_6047.method_1594(var12);
                        }
                    }
                    (var7 as { method_631: (arg0: PointLightList) => void }).method_631(field_6047);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_3478![var9].method_870 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_1070, this.field_889, var9 > var4, var13, this.field_3483);
            }
        }
        if (var8) {
            var7.method_632();
        }
    }

    // 789 obf: bootstrap.sj._ja
    method_1413(): void {
        if (this.field_889 !== undefined && this.field_889[3] < 0) {
            this.method_1412(DrawableSortFlags.field_1556);
        } else {
            this.method_1412(DrawableSortFlags.field_1555);
        }
    }

    // 789 obf: bootstrap.sj._caa
    method_2048(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_3478 !== null) {
            mat4.method_417(arg1, this.field_1070);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.field_98 - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_3478[arg2!] !== undefined) {
                    (
                        this.field_3478[arg2!].method_870 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_661: unknown; field_662: unknown; field_663: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_870
                    )(arg0, arg1, this.field_1070, undefined, false, undefined, ShaderType.field_665);
                }
            }
        }
    }

    // 789 obf: bootstrap.sj._dvg
    method_2886(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3480 === undefined) {
            this.field_3480 = new Array<Int32Array[]>(MapConstants.field_98);
        }
        let var1 = this.field_3480[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_112);
            this.field_3480[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_112; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_112);
                for (let var3 = 0; var3 < MapConstants.field_112; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_112; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_112; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 789 obf: bootstrap.sj._dvh
    method_2887(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3480 === undefined) {
            this.field_3480 = new Array<Int32Array[]>(MapConstants.field_98);
        }
        let var1 = this.field_3480[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_112);
            this.field_3480[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_112; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_112);
                for (let var3 = 0; var3 < MapConstants.field_112; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_112; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_112; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 789 obf: bootstrap.sj._har
    method_2305(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_3479) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            let var1: number;
            if (arg3 && arg0 === 0) {
                var1 = this.underwaterHeightMap![arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_3161(arg0, arg1, arg2) as number);
                }
            } else {
                var1 = this.heightMap[arg0][arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_3161(arg0, arg1, arg2) as number);
                }
            }
            return var1;
        }
    }

    // 789 obf: bootstrap.sj._jqp
    method_3160(): boolean {
        return this.field_3479;
    }

    // 789 obf: bootstrap.sj._jqr
    method_3161(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_3480 && this.field_3480[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.field_112 - 1, arg1))][Math.max(0, Math.min(MapConstants.field_112 - 1, arg2))];
        }
        return 0;
    }

    // 789 obf: bootstrap.sj._has
    method_1439(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_3479) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_101;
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
                    return var7 + (this.method_3161(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_3161(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 789 obf: bootstrap.sj._hau
    method_3162(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3479) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_101;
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

    // 789 obf: bootstrap.sj._hav
    method_1685(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3481 === null || this.field_3481[arg0] === undefined) {
            return -1;
        } else {
            return this.field_3481[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 789 obf: bootstrap.sj._hax
    method_1438(arg0: number): Float32Array[] | null {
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
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
