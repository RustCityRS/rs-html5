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

// Candidate method: _gyv = getFineWaterDepth
// Candidate method: _gyw = getTileLink
// Candidate method: _hw = build
// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.bur.c
const field_6350 = new Float32Array(16);
// 780 obf: bootstrap.bur.b
const field_6351 = CoordFine();
// 780 obf: bootstrap.bur.a
const field_6352 = new Array<{ method_3054: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.field_546);
// 780 obf: bootstrap.bur.e
const field_6353 = new PointLightList(undefined, PointLightConstants.field_546);
// 780 obf: bootstrap.bur
export class Terrain {
    // 780 obf: bootstrap.bur._csz
    squareX: number | undefined;
    // 780 obf: bootstrap.bur._ctb
    squareZ: number | undefined;
    // 780 obf: bootstrap.bur._fah
    compositeMap: unknown;
    // 780 obf: bootstrap.bur._bns
    waterPatches: unknown;
    // 780 obf: bootstrap.bur._jng
    terrainWorker: BuildTerrainMain | null;
    // 780 obf: bootstrap.bur._jni
    field_3914: number;
    // 780 obf: bootstrap.bur._jnj
    field_3915: TerrainPatch[] | null;
    // 780 obf: bootstrap.bur._jnk
    field_3916: boolean;
    // 780 obf: bootstrap.bur._jnm
    heightMap: Float32Array[][] | null;
    // 780 obf: bootstrap.bur._jno
    field_3917: Int32Array[][] | undefined;
    // 780 obf: bootstrap.bur._jnp
    underwaterHeightMap: Float32Array[] | null;
    // 780 obf: bootstrap.bur._jnr
    field_3918: number[][][] | null;
    // 780 obf: bootstrap.bur._bql
    field_1110: Float32Array;
    // 780 obf: bootstrap.bur._bzn
    field_3440: number;
    // 780 obf: bootstrap.bur._jns
    field_3919: unknown;
    // 780 obf: bootstrap.bur._bqm
    field_1111: Float32Array | undefined;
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

    // 780 obf: bootstrap.bur.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_3914 = LODLevel.field_543;
        this.field_3915 = null;
        this.field_3916 = false;
        this.heightMap = null;
        this.field_3917 = undefined;
        this.underwaterHeightMap = null;
        this.field_3918 = null;
        this.field_1110 = mat3_.create();
        this.field_3440 = 0;
        this.field_3919 = ShaderType.field_512;
        this.field_1111 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('944 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_512, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_1111[3] = -1;
    }

    // 780 obf: bootstrap.bur._hw
    method_1470(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1400();
        const var2 = this.method_1402();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1401(var2);
            return;
        }
        if (var2 !== LODLevel.field_543) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.field_512;
                if ((this.method_1100() as { method_1541: () => unknown }).method_1541() === arg0) {
                    var3 += AssetPriority.field_526;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_527;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_528;
                }

                if (!LODLevel.method_384(var2) && var2 > var1) {
                    var3 += AssetPriority.field_529;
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
                this.field_3914 = var2;
                if (!arg4.method_1778(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.method_1771();
            if (!(var4 as { field_2181: unknown }).field_2181) {
                return;
            } else if (!(var4 as { field_2185: unknown }).field_2185) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_1792();
            if (var5 !== null) {
                this.method_607();
                this.field_3915 = new Array<TerrainPatch>(MapConstants.field_389);
                this.heightMap = new Array<Float32Array[]>(MapConstants.field_389);
                this.field_3918 = new Array<number[][]>(MapConstants.field_389);
                for (let var6 = 0; var6 < MapConstants.field_389; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_3915[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_266: unknown;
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
                            field_266: arg1,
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
                        this.field_3915[var6].method_574();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_3918[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.field_948 + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.field_948 + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.field_948 + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.field_948 + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.field_948 + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.field_948; var9++) {
                                for (let var10 = 0; var10 < MapConstants.field_948; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_1521(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_3916 = true;
            }
            this.terrainWorker.method_1788();
            this.terrainWorker = null;
            this.field_3440 = Date.now();
            if (this.field_3914 !== var2) {
                return;
            }
        } else {
            this.method_607();
        }
        this.method_1401(var2);
    }

    // 780 obf: bootstrap.bur._jnu
    method_3683(arg0: boolean): void {
        this.field_3919 = arg0 === true ? ShaderType.field_784 : ShaderType.field_512;
    }

    // 780 obf: bootstrap.bur._jnw
    method_3684(): void {
        if (this.field_1111 !== undefined) {
            this.field_1111[3] = 0;
        }
    }

    // 780 obf: bootstrap.bur._iq
    method_607(): void {
        if (this.field_3915 !== null) {
            for (let var1 = 0; var1 < MapConstants.field_389; var1++) {
                if (this.field_3915[var1] !== undefined) {
                    this.field_3915[var1].method_582();
                }
            }
            this.field_3915 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_3918 = null;
    }

    // 780 obf: bootstrap.bur._il
    method_1348(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1415(arg0)) {
            if (this.field_3915 === null) {
                this.method_1417(false);
                return;
            }
            if (this.field_1111 !== undefined && this.field_1111[3] < 0) {
                this.field_1111[3] = (Date.now() - this.field_3440) / 1e3 - 1;
                if (this.field_1111[3] >= 0) {
                    this.field_1111 = undefined;
                }
            }
            mat4.method_41(arg1, this.field_1110);
            this.method_1414();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        this.method_1419(true);
    }

    // 780 obf: bootstrap.bur._ih
    method_707(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.method_889();
        const var2 = this.method_1398();
        let var3 = (var2 as { method_3477: () => number }).method_3477();
        const var4 = (var2 as { method_3108: () => number }).method_3108();
        const var5 = (var2 as { method_3687: () => number[] }).method_3687();
        const var6 = var1!.method_178(EffectId.field_385);
        const var7 = var1!.method_703(EffectId.field_384);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1400() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_389; var9++) {
            if (this.field_3915![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.field_546);
                if (var8) {
                    field_6351.level = var9;
                    const var11 = (
                        var2 as {
                            method_3053: (
                                arg0: CoordFine,
                                arg1: { method_3054: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_3053(field_6351, field_6352, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_6352[var12];
                            var13.method_3054(arg3, false);
                            var10.method_2962(var13);
                        }
                    }
                    (var7 as { method_650: (arg0: PointLightList) => void }).method_650(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_3915![var9].method_707 as (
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
                )(arg0, var10, arg1, arg2, this.field_1110, this.field_1111, var9 > var4, var14, this.field_3919);
            }
        }
        if (var8) {
            var7.method_651();
        }
    }

    // 780 obf: bootstrap.bur._ij
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.method_889();
        const var2 = this.method_1398();
        let var3 = (var2 as { method_3477: () => number }).method_3477();
        const var4 = (var2 as { method_3108: () => number }).method_3108();
        const var5 = (var2 as { method_3687: () => number[] }).method_3687();
        const var6 = var1!.method_178(EffectId.field_385);
        const var7 = var1!.method_703(EffectId.field_384);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1400() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_389; var9++) {
            if (this.field_3915![var9] !== undefined) {
                if (var8) {
                    field_6351.level = var9;
                    field_6353.method_2963();
                    const var10 = (
                        var2 as {
                            method_3053: (
                                arg0: CoordFine,
                                arg1: { method_3054: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_3053(field_6351, field_6352, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_6352[var11];
                            var12.method_3054(arg2, false);
                            field_6353.method_2962(var12);
                        }
                    }
                    (var7 as { method_650: (arg0: PointLightList) => void }).method_650(field_6353);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_3915![var9].method_768 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_1110, this.field_1111, var9 > var4, var13, this.field_3919);
            }
        }
        if (var8) {
            var7.method_651();
        }
    }

    // 780 obf: bootstrap.bur._io
    method_1414(): void {
        if (this.field_1111 !== undefined && this.field_1111[3] < 0) {
            this.method_1413(DrawableSortFlags.field_1279);
        } else {
            this.method_1413(DrawableSortFlags.field_1278);
        }
    }

    // 780 obf: bootstrap.bur._bzq
    method_2607(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_3915 !== null) {
            mat4.method_41(arg1, this.field_1110);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.field_389 - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_3915[arg2!] !== undefined) {
                    (
                        this.field_3915[arg2!].method_768 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_267: unknown; field_268: unknown; field_770: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_768
                    )(arg0, arg1, this.field_1110, undefined, false, undefined, ShaderType.field_512);
                }
            }
        }
    }

    // 780 obf: bootstrap.bur._dur
    method_3109(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3917 === undefined) {
            this.field_3917 = new Array<Int32Array[]>(MapConstants.field_389);
        }
        let var1 = this.field_3917[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_948);
            this.field_3917[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_948; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_948);
                for (let var3 = 0; var3 < MapConstants.field_948; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_948; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_948; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 780 obf: bootstrap.bur._dut
    method_3110(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3917 === undefined) {
            this.field_3917 = new Array<Int32Array[]>(MapConstants.field_389);
        }
        let var1 = this.field_3917[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_948);
            this.field_3917[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_948; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_948);
                for (let var3 = 0; var3 < MapConstants.field_948; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_948; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_948; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 780 obf: bootstrap.bur._gyr
    method_1521(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_3916) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            let var1: number;
            if (arg3 && arg0 === 0) {
                var1 = this.underwaterHeightMap![arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_3686(arg0, arg1, arg2) as number);
                }
            } else {
                var1 = this.heightMap[arg0][arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_3686(arg0, arg1, arg2) as number);
                }
            }
            return var1;
        }
    }

    // 780 obf: bootstrap.bur._jny
    method_3685(): boolean {
        return this.field_3916;
    }

    // 780 obf: bootstrap.bur._jnz
    method_3686(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_3917 && this.field_3917[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.field_948 - 1, arg1))][Math.max(0, Math.min(MapConstants.field_948 - 1, arg2))];
        }
        return 0;
    }

    // 780 obf: bootstrap.bur._gyt
    method_1439(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_3916) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_937;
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
                    return var7 + (this.method_3686(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_3686(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 780 obf: bootstrap.bur._gyv
    method_3395(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3916) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_937;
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

    // 780 obf: bootstrap.bur._gyw
    method_2628(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3918 === null || this.field_3918[arg0] === undefined) {
            return -1;
        } else {
            return this.field_3918[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 780 obf: bootstrap.bur._gyx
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
