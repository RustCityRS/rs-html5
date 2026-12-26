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

// Candidate method: _hep = getFineWaterDepth
// Candidate method: _heq = getTileLink
// Candidate method: _ih = build
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.gb.c
const field_6800 = new Float32Array(16);
// 822 obf: bootstrap.gb.b
const field_6801 = CoordFine();
// 822 obf: bootstrap.gb.a
const field_6802 = new Array<{ method_1052: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.field_404);
// 822 obf: bootstrap.gb.e
const field_6803 = new PointLightList(undefined, PointLightConstants.field_404);
// 822 obf: bootstrap.gb
export class Terrain {
    // 822 obf: bootstrap.gb._cuk
    squareX: number | undefined;
    // 822 obf: bootstrap.gb._cul
    squareZ: number | undefined;
    // 822 obf: bootstrap.gb._ffu
    compositeMap: unknown;
    // 822 obf: bootstrap.gb._bnn
    waterPatches: unknown;
    // 822 obf: bootstrap.gb._jum
    terrainWorker: BuildTerrainMain | null;
    // 822 obf: bootstrap.gb._juo
    field_4152: number;
    // 822 obf: bootstrap.gb._juq
    field_4153: TerrainPatch[] | null;
    // 822 obf: bootstrap.gb._jus
    field_4154: boolean;
    // 822 obf: bootstrap.gb._jut
    heightMap: Float32Array[][] | null;
    // 822 obf: bootstrap.gb._juv
    field_4155: Int32Array[][] | undefined;
    // 822 obf: bootstrap.gb._juw
    underwaterHeightMap: Float32Array[] | null;
    // 822 obf: bootstrap.gb._juy
    field_4156: number[][][] | null;
    // 822 obf: bootstrap.gb._bqs
    field_819: Float32Array;
    // 822 obf: bootstrap.gb._bzv
    field_2060: number;
    // 822 obf: bootstrap.gb._juz
    field_4157: unknown;
    // 822 obf: bootstrap.gb._bqu
    field_701: Float32Array | undefined;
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

    // 822 obf: bootstrap.gb.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_4152 = LODLevel.field_1573;
        this.field_4153 = null;
        this.field_4154 = false;
        this.heightMap = null;
        this.field_4155 = undefined;
        this.underwaterHeightMap = null;
        this.field_4156 = null;
        this.field_819 = mat3_.create();
        this.field_2060 = 0;
        this.field_4157 = ShaderType.field_442;
        this.field_701 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1067 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_442, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_701[3] = -1;
    }

    // 822 obf: bootstrap.gb._ih
    method_1529(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1636();
        const var2 = this.method_1638();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1637(var2);
            return;
        }
        if (var2 !== LODLevel.field_1573) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.field_442;
                if ((this.method_1355() as { method_1875: () => unknown }).method_1875() === arg0) {
                    var3 += AssetPriority.field_1197;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_1198;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_1199;
                }

                if (!LODLevel.isWorldMapLOD(var2) && var2 > var1) {
                    var3 += AssetPriority.field_1200;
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
                this.field_4152 = var2;
                if (!arg4.method_1994(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.method_1420();
            if (!(var4 as { field_2024: unknown }).field_2024) {
                return;
            } else if (!(var4 as { field_2026: unknown }).field_2026) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_1991();
            if (var5 !== null) {
                this.method_150();
                this.field_4153 = new Array<TerrainPatch>(MapConstants.field_387);
                this.heightMap = new Array<Float32Array[]>(MapConstants.field_387);
                this.field_4156 = new Array<number[][]>(MapConstants.field_387);
                for (let var6 = 0; var6 < MapConstants.field_387; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_4153[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_236: unknown;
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
                            field_236: arg1,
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
                        this.field_4153[var6].method_155();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_4156[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.field_1144 + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.field_1144 + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.field_1144 + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.field_1144 + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.field_1144 + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.field_1144; var9++) {
                                for (let var10 = 0; var10 < MapConstants.field_1144; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_2498(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_4154 = true;
            }
            this.terrainWorker.method_1988();
            this.terrainWorker = null;
            this.field_2060 = Date.now();
            if (this.field_4152 !== var2) {
                return;
            }
        } else {
            this.method_150();
        }
        this.method_1637(var2);
    }

    // 822 obf: bootstrap.gb._jvc
    method_3965(arg0: boolean): void {
        this.field_4157 = arg0 === true ? ShaderType.field_467 : ShaderType.field_442;
    }

    // 822 obf: bootstrap.gb._jve
    method_3966(): void {
        if (this.field_701 !== undefined) {
            this.field_701[3] = 0;
        }
    }

    // 822 obf: bootstrap.gb._jk
    method_150(): void {
        if (this.field_4153 !== null) {
            for (let var1 = 0; var1 < MapConstants.field_387; var1++) {
                if (this.field_4153[var1] !== undefined) {
                    this.field_4153[var1].method_156();
                }
            }
            this.field_4153 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_4156 = null;
    }

    // 822 obf: bootstrap.gb._jh
    method_1178(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1651(arg0)) {
            if (this.field_4153 === null) {
                this.method_1653(false);
                return;
            }
            if (this.field_701 !== undefined && this.field_701[3] < 0) {
                this.field_701[3] = (Date.now() - this.field_2060) / 1e3 - 1;
                if (this.field_701[3] >= 0) {
                    this.field_701 = undefined;
                }
            }
            mat4.method_246(arg1, this.field_819);
            this.method_1650();
            this.method_1653(true);
        } else if (!this.method_1652()) {
            return;
        }

        this.method_1655(true);
    }

    // 822 obf: bootstrap.gb._jd
    method_334(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.getEffectState();
        const var2 = this.method_1634();
        let var3 = (var2 as { method_2063: () => number }).method_2063();
        const var4 = (var2 as { method_2037: () => number }).method_2037();
        const var5 = (var2 as { method_3968: () => number[] }).method_3968();
        const var6 = var1!.method_285(EffectId.field_384);
        const var7 = var1!.method_212(EffectId.field_383);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1636() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_387; var9++) {
            if (this.field_4153![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.field_404);
                if (var8) {
                    field_6801.level = var9;
                    const var11 = (
                        var2 as {
                            method_1827: (
                                arg0: CoordFine,
                                arg1: { method_1052: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1827(field_6801, field_6802, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_6802[var12];
                            var13.method_1052(arg3, false);
                            var10.method_1626(var13);
                        }
                    }
                    (var7 as { method_522: (arg0: PointLightList) => void }).method_522(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_4153![var9].method_334 as (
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
                )(arg0, var10, arg1, arg2, this.field_819, this.field_701, var9 > var4, var14, this.field_4157);
            }
        }
        if (var8) {
            var7.method_523();
        }
    }

    // 822 obf: bootstrap.gb._jf
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.getEffectState();
        const var2 = this.method_1634();
        let var3 = (var2 as { method_2063: () => number }).method_2063();
        const var4 = (var2 as { method_2037: () => number }).method_2037();
        const var5 = (var2 as { method_3968: () => number[] }).method_3968();
        const var6 = var1!.method_285(EffectId.field_384);
        const var7 = var1!.method_212(EffectId.field_383);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1636() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_387; var9++) {
            if (this.field_4153![var9] !== undefined) {
                if (var8) {
                    field_6801.level = var9;
                    field_6803.method_1627();
                    const var10 = (
                        var2 as {
                            method_1827: (
                                arg0: CoordFine,
                                arg1: { method_1052: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1827(field_6801, field_6802, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_6802[var11];
                            var12.method_1052(arg2, false);
                            field_6803.method_1626(var12);
                        }
                    }
                    (var7 as { method_522: (arg0: PointLightList) => void }).method_522(field_6803);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_4153![var9].method_601 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_819, this.field_701, var9 > var4, var13, this.field_4157);
            }
        }
        if (var8) {
            var7.method_523();
        }
    }

    // 822 obf: bootstrap.gb._ji
    method_1650(): void {
        if (this.field_701 !== undefined && this.field_701[3] < 0) {
            this.method_1649(DrawableSortFlags.field_1500);
        } else {
            this.method_1649(DrawableSortFlags.field_1499);
        }
    }

    // 822 obf: bootstrap.gb._bzy
    method_2002(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_4153 !== null) {
            mat4.method_246(arg1, this.field_819);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.field_387 - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_4153[arg2!] !== undefined) {
                    (
                        this.field_4153[arg2!].method_601 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_452: unknown; field_453: unknown; field_454: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_601
                    )(arg0, arg1, this.field_819, undefined, false, undefined, ShaderType.field_442);
                }
            }
        }
    }

    // 822 obf: bootstrap.gb._dxa
    method_1972(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_4155 === undefined) {
            this.field_4155 = new Array<Int32Array[]>(MapConstants.field_387);
        }
        let var1 = this.field_4155[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_1144);
            this.field_4155[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_1144; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_1144);
                for (let var3 = 0; var3 < MapConstants.field_1144; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_1144; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_1144; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 822 obf: bootstrap.gb._dxb
    method_1973(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_4155 === undefined) {
            this.field_4155 = new Array<Int32Array[]>(MapConstants.field_387);
        }
        let var1 = this.field_4155[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_1144);
            this.field_4155[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_1144; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_1144);
                for (let var3 = 0; var3 < MapConstants.field_1144; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_1144; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_1144; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 822 obf: bootstrap.gb._hem
    method_2498(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number;
    method_2498(this: Terrain, arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_4154) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            let var1: number;
            if (arg3 && arg0 === 0) {
                var1 = this.underwaterHeightMap![arg1 + 1][arg2 + 1];
                if (arg4) {
                    return (
                        var1 +
                        (this as Terrain & { getLocationOffset: (arg0: number, arg1: number, arg2: number) => number }).getLocationOffset(
                            arg0,
                            arg1,
                            arg2
                        )
                    );
                }
            } else {
                var1 = this.heightMap[arg0][arg1 + 1][arg2 + 1];
                if (arg4) {
                    return (
                        var1 +
                        (this as Terrain & { getLocationOffset: (arg0: number, arg1: number, arg2: number) => number }).getLocationOffset(
                            arg0,
                            arg1,
                            arg2
                        )
                    );
                }
            }
            return var1;
        }
    }

    // 822 obf: bootstrap.gb._jvf
    method_3881(): boolean {
        return this.field_4154;
    }

    // 822 obf: bootstrap.gb._jvg
    method_3967(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_4155 && this.field_4155[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.field_1144 - 1, arg1))][Math.max(0, Math.min(MapConstants.field_1144 - 1, arg2))];
        }
        return 0;
    }

    // 822 obf: bootstrap.gb._hen
    method_1675(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_4154) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_1133;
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
                    return var7 + (this.method_3967(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_3967(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 822 obf: bootstrap.gb._hep
    method_3783(arg0: number, arg1: number, arg2: number): number {
        if (this.field_4154) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_1133;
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

    // 822 obf: bootstrap.gb._heq
    method_1710(arg0: number, arg1: number, arg2: number): number {
        if (this.field_4156 === null || this.field_4156[arg0] === undefined) {
            return -1;
        } else {
            return this.field_4156[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 822 obf: bootstrap.gb._her
    method_1674(arg0: number): Float32Array[] | null {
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
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
