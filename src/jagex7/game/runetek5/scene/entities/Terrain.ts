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

// Candidate method: _hgu = getFineWaterDepth
// Candidate method: _hgw = getTileLink
// Candidate method: _ih = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.bzg.c
const field_6097 = new Float32Array(16);
// 831 obf: bootstrap.bzg.b
const field_6098 = CoordFine();
// 831 obf: bootstrap.bzg.a
const field_6099 = new Array<{ method_1367: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.field_932);
// 831 obf: bootstrap.bzg.e
const field_6100 = new PointLightList(undefined, PointLightConstants.field_932);
// 831 obf: bootstrap.bzg
export class Terrain {
    // 831 obf: bootstrap.bzg._cux
    squareX: number | undefined;
    // 831 obf: bootstrap.bzg._cuy
    squareZ: number | undefined;
    // 831 obf: bootstrap.bzg._fgd
    compositeMap: unknown;
    // 831 obf: bootstrap.bzg._bop
    waterPatches: unknown;
    // 831 obf: bootstrap.bzg._kaf
    terrainWorker: BuildTerrainMain | null;
    // 831 obf: bootstrap.bzg._kah
    field_3447: number;
    // 831 obf: bootstrap.bzg._kai
    field_3448: TerrainPatch[] | null;
    // 831 obf: bootstrap.bzg._kak
    field_3449: boolean;
    // 831 obf: bootstrap.bzg._kal
    heightMap: Float32Array[][] | null;
    // 831 obf: bootstrap.bzg._kan
    field_3450: Int32Array[][] | undefined;
    // 831 obf: bootstrap.bzg._kap
    underwaterHeightMap: Float32Array[] | null;
    // 831 obf: bootstrap.bzg._kaq
    field_3451: number[][][] | null;
    // 831 obf: bootstrap.bzg._bro
    field_1433: Float32Array;
    // 831 obf: bootstrap.bzg._cam
    field_3057: number;
    // 831 obf: bootstrap.bzg._kas
    field_3452: unknown;
    // 831 obf: bootstrap.bzg._brp
    field_1353: Float32Array | undefined;
    // 831 obf: bootstrap.on._fwu
    method_1290!: typeof Entity.prototype.method_1290;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._jm
    method_1673!: typeof Entity.prototype.method_1673;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._cut
    world!: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.bzg.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_3447 = LODLevel.field_288;
        this.field_3448 = null;
        this.field_3449 = false;
        this.heightMap = null;
        this.field_3450 = undefined;
        this.underwaterHeightMap = null;
        this.field_3451 = null;
        this.field_1433 = mat3_.create();
        this.field_3057 = 0;
        this.field_3452 = ShaderType.field_977;
        this.field_1353 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('330 ');
        }

        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_977, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_1353[3] = -1;
    }

    // 831 obf: bootstrap.bzg._ih
    method_1507(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1643();
        const var2 = this.method_1645();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1644(var2);
            return;
        }
        if (var2 !== LODLevel.field_288) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.field_977;
                if ((this.method_1290() as { method_1889: () => unknown }).method_1889() === arg0) {
                    var3 += AssetPriority.field_1969;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_1970;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_1971;
                }

                if (!LODLevel.isWorldMapLOD(var2) && var2 > var1) {
                    var3 += AssetPriority.field_1972;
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
                this.field_3447 = var2;
                if (!arg4.method_1968(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.method_1202();
            if (!(var4 as { field_2441: unknown }).field_2441) {
                return;
            } else if (!(var4 as { field_2445: unknown }).field_2445) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_1995();
            if (var5 !== null) {
                this.method_420();
                this.field_3448 = new Array<TerrainPatch>(MapConstants.field_649);
                this.heightMap = new Array<Float32Array[]>(MapConstants.field_649);
                this.field_3451 = new Array<number[][]>(MapConstants.field_649);
                for (let var6 = 0; var6 < MapConstants.field_649; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_3448[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_936: unknown;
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
                            field_936: arg1,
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
                        this.field_3448[var6].method_417();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_3451[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.field_923 + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.field_923 + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.field_923 + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.field_923 + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.field_923 + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.field_923; var9++) {
                                for (let var10 = 0; var10 < MapConstants.field_923; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_2776(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_3449 = true;
            }
            this.terrainWorker.method_1994();
            this.terrainWorker = null;
            this.field_3057 = Date.now();
            if (this.field_3447 !== var2) {
                return;
            }
        } else {
            this.method_420();
        }
        this.method_1644(var2);
    }

    // 831 obf: bootstrap.bzg._kav
    method_2828(arg0: boolean): void {
        this.field_3452 = arg0 === true ? ShaderType.field_991 : ShaderType.field_977;
    }

    // 831 obf: bootstrap.bzg._kax
    method_2829(): void {
        if (this.field_1353 !== undefined) {
            this.field_1353[3] = 0;
        }
    }

    // 831 obf: bootstrap.bzg._je
    method_420(): void {
        if (this.field_3448 !== null) {
            for (let var1 = 0; var1 < MapConstants.field_649; var1++) {
                if (this.field_3448[var1] !== undefined) {
                    this.field_3448[var1].method_418();
                }
            }
            this.field_3448 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_3451 = null;
    }

    // 831 obf: bootstrap.bzg._ja
    method_1369(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1658(arg0)) {
            if (this.field_3448 === null) {
                this.method_1660(false);
                return;
            }
            if (this.field_1353 !== undefined && this.field_1353[3] < 0) {
                this.field_1353[3] = (Date.now() - this.field_3057) / 1e3 - 1;
                if (this.field_1353[3] >= 0) {
                    this.field_1353 = undefined;
                }
            }
            mat4.method_370(arg1, this.field_1433);
            this.method_1657();
            this.method_1660(true);
        } else if (!this.method_1659()) {
            return;
        }

        this.method_1662(true);
    }

    // 831 obf: bootstrap.bzg._it
    method_569(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.method_758();
        const var2 = this.method_1641();
        let var3 = (var2 as { method_2834: () => number }).method_2834();
        const var4 = (var2 as { method_2835: () => number }).method_2835();
        const var5 = (var2 as { method_2836: () => number[] }).method_2836();
        const var6 = var1!.method_356(EffectId.field_645);
        const var7 = var1!.method_144(EffectId.field_643);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1643() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_649; var9++) {
            if (this.field_3448![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.field_932);
                if (var8) {
                    field_6098.level = var9;
                    const var11 = (
                        var2 as {
                            method_1828: (
                                arg0: CoordFine,
                                arg1: { method_1367: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1828(field_6098, field_6099, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_6099[var12];
                            var13.method_1367(arg3, false);
                            var10.method_1626(var13);
                        }
                    }
                    (var7 as { method_505: (arg0: PointLightList) => void }).method_505(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_3448![var9].method_569 as (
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
                )(arg0, var10, arg1, arg2, this.field_1433, this.field_1353, var9 > var4, var14, this.field_3452);
            }
        }
        if (var8) {
            var7.method_506();
        }
    }

    // 831 obf: bootstrap.bzg._iv
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.method_758();
        const var2 = this.method_1641();
        let var3 = (var2 as { method_2834: () => number }).method_2834();
        const var4 = (var2 as { method_2835: () => number }).method_2835();
        const var5 = (var2 as { method_2836: () => number[] }).method_2836();
        const var6 = var1!.method_356(EffectId.field_645);
        const var7 = var1!.method_144(EffectId.field_643);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1643() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_649; var9++) {
            if (this.field_3448![var9] !== undefined) {
                if (var8) {
                    field_6098.level = var9;
                    field_6100.method_1627();
                    const var10 = (
                        var2 as {
                            method_1828: (
                                arg0: CoordFine,
                                arg1: { method_1367: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1828(field_6098, field_6099, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_6099[var11];
                            var12.method_1367(arg2, false);
                            field_6100.method_1626(var12);
                        }
                    }
                    (var7 as { method_505: (arg0: PointLightList) => void }).method_505(field_6100);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_3448![var9].method_844 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_1433, this.field_1353, var9 > var4, var13, this.field_3452);
            }
        }
        if (var8) {
            var7.method_506();
        }
    }

    // 831 obf: bootstrap.bzg._jc
    method_1657(): void {
        if (this.field_1353 !== undefined && this.field_1353[3] < 0) {
            this.method_1656(DrawableSortFlags.field_1832);
        } else {
            this.method_1656(DrawableSortFlags.field_1831);
        }
    }

    // 831 obf: bootstrap.bzg._cap
    method_2590(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_3448 !== null) {
            mat4.method_370(arg1, this.field_1433);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.field_649 - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_3448[arg2!] !== undefined) {
                    (
                        this.field_3448[arg2!].method_844 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_973: unknown; field_974: unknown; field_975: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_844
                    )(arg0, arg1, this.field_1433, undefined, false, undefined, ShaderType.field_977);
                }
            }
        }
    }

    // 831 obf: bootstrap.bzg._dxg
    method_2830(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3450 === undefined) {
            this.field_3450 = new Array<Int32Array[]>(MapConstants.field_649);
        }
        let var1 = this.field_3450[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_923);
            this.field_3450[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_923; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_923);
                for (let var3 = 0; var3 < MapConstants.field_923; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_923; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_923; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 831 obf: bootstrap.bzg._dxi
    method_2831(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3450 === undefined) {
            this.field_3450 = new Array<Int32Array[]>(MapConstants.field_649);
        }
        let var1 = this.field_3450[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_923);
            this.field_3450[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_923; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_923);
                for (let var3 = 0; var3 < MapConstants.field_923; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_923; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_923; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 831 obf: bootstrap.bzg._hgr
    method_2776(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number;
    method_2776(this: Terrain, arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_3449) {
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

    // 831 obf: bootstrap.bzg._kay
    method_2832(): boolean {
        return this.field_3449;
    }

    // 831 obf: bootstrap.bzg._kba
    method_2833(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_3450 && this.field_3450[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.field_923 - 1, arg1))][Math.max(0, Math.min(MapConstants.field_923 - 1, arg2))];
        }
        return 0;
    }

    // 831 obf: bootstrap.bzg._hgt
    method_1682(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_3449) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_912;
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
                    return var7 + (this.method_2833(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_2833(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 831 obf: bootstrap.bzg._hgu
    method_2599(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3449) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_912;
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

    // 831 obf: bootstrap.bzg._hgw
    method_1707(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3451 === null || this.field_3451[arg0] === undefined) {
            return -1;
        } else {
            return this.field_3451[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 831 obf: bootstrap.bzg._hgx
    method_1681(arg0: number): Float32Array[] | null {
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
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
