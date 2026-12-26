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

// Candidate method: _gyk = getFineWaterDepth
// Candidate method: _gyl = getTileLink
// Candidate method: _ia = build
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.bhj.c
const field_5944 = new Float32Array(16);
// 783 obf: bootstrap.bhj.b
const field_5945 = CoordFine();
// 783 obf: bootstrap.bhj.a
const field_5946 = new Array<{ method_2011: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.field_849);
// 783 obf: bootstrap.bhj.e
const field_5947 = new PointLightList(undefined, PointLightConstants.field_849);
// 783 obf: bootstrap.bhj
export class Terrain {
    // 783 obf: bootstrap.bhj._cst
    squareX: number | undefined;
    // 783 obf: bootstrap.bhj._csu
    squareZ: number | undefined;
    // 783 obf: bootstrap.bhj._fad
    compositeMap: unknown;
    // 783 obf: bootstrap.bhj._bnh
    waterPatches: unknown;
    // 783 obf: bootstrap.bhj._jnm
    terrainWorker: BuildTerrainMain | null;
    // 783 obf: bootstrap.bhj._jno
    field_3440: number;
    // 783 obf: bootstrap.bhj._jnp
    field_3441: TerrainPatch[] | null;
    // 783 obf: bootstrap.bhj._jnq
    field_3442: boolean;
    // 783 obf: bootstrap.bhj._jnr
    heightMap: Float32Array[][] | null;
    // 783 obf: bootstrap.bhj._jns
    field_3443: Int32Array[][] | undefined;
    // 783 obf: bootstrap.bhj._jnt
    underwaterHeightMap: Float32Array[] | null;
    // 783 obf: bootstrap.bhj._jnu
    field_3444: number[][][] | null;
    // 783 obf: bootstrap.bhj._bqh
    field_1249: Float32Array;
    // 783 obf: bootstrap.bhj._bzh
    field_2368: number;
    // 783 obf: bootstrap.bhj._jnv
    field_3445: unknown;
    // 783 obf: bootstrap.bhj._bqj
    field_1250: Float32Array | undefined;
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

    // 783 obf: bootstrap.bhj.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_3440 = LODLevel.field_1522;
        this.field_3441 = null;
        this.field_3442 = false;
        this.heightMap = null;
        this.field_3443 = undefined;
        this.underwaterHeightMap = null;
        this.field_3444 = null;
        this.field_1249 = mat3_.create();
        this.field_2368 = 0;
        this.field_3445 = ShaderType.field_883;
        this.field_1250 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1221 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_883, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_1250[3] = -1;
    }

    // 783 obf: bootstrap.bhj._ia
    method_2043(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1634();
        const var2 = this.method_1636();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1635(var2);
            return;
        }
        if (var2 !== LODLevel.field_1522) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.field_883;
                if ((this.method_1337() as { method_1447: () => unknown }).method_1447() === arg0) {
                    var3 += AssetPriority.field_2249;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_2250;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_2251;
                }

                if (!LODLevel.method_1499(var2) && var2 > var1) {
                    var3 += AssetPriority.field_2252;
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
                this.field_3440 = var2;
                if (!arg4.method_1834(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.method_1769();
            if (!(var4 as { field_1744: unknown }).field_1744) {
                return;
            } else if (!(var4 as { field_1748: unknown }).field_1748) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_1787();
            if (var5 !== null) {
                this.method_68();
                this.field_3441 = new Array<TerrainPatch>(MapConstants.field_373);
                this.heightMap = new Array<Float32Array[]>(MapConstants.field_373);
                this.field_3444 = new Array<number[][]>(MapConstants.field_373);
                for (let var6 = 0; var6 < MapConstants.field_373; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_3441[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_159: unknown;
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
                            field_159: arg1,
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
                        this.field_3441[var6].method_65();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_3444[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.field_1597 + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.field_1597 + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.field_1597 + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.field_1597 + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.field_1597 + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.field_1597; var9++) {
                                for (let var10 = 0; var10 < MapConstants.field_1597; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_3113(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_3442 = true;
            }
            this.terrainWorker.method_1778();
            this.terrainWorker = null;
            this.field_2368 = Date.now();
            if (this.field_3440 !== var2) {
                return;
            }
        } else {
            this.method_68();
        }
        this.method_1635(var2);
    }

    // 783 obf: bootstrap.bhj._jnx
    method_3111(arg0: boolean): void {
        this.field_3445 = arg0 === true ? ShaderType.field_895 : ShaderType.field_883;
    }

    // 783 obf: bootstrap.bhj._jny
    method_3112(): void {
        if (this.field_1250 !== undefined) {
            this.field_1250[3] = 0;
        }
    }

    // 783 obf: bootstrap.bhj._it
    method_68(): void {
        if (this.field_3441 !== null) {
            for (let var1 = 0; var1 < MapConstants.field_373; var1++) {
                if (this.field_3441[var1] !== undefined) {
                    this.field_3441[var1].method_66();
                }
            }
            this.field_3441 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_3444 = null;
    }

    // 783 obf: bootstrap.bhj._ir
    method_1648(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1649(arg0)) {
            if (this.field_3441 === null) {
                this.method_1651(false);
                return;
            }
            if (this.field_1250 !== undefined && this.field_1250[3] < 0) {
                this.field_1250[3] = (Date.now() - this.field_2368) / 1e3 - 1;
                if (this.field_1250[3] >= 0) {
                    this.field_1250 = undefined;
                }
            }
            mat4.method_610(arg1, this.field_1249);
            this.method_1647();
            this.method_1651(true);
        } else if (!this.method_1650()) {
            return;
        }

        this.method_1653(true);
    }

    // 783 obf: bootstrap.bhj._il
    method_1009(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.method_1055();
        const var2 = this.method_1632();
        let var3 = (var2 as { method_2012: () => number }).method_2012();
        const var4 = (var2 as { method_2013: () => number }).method_2013();
        const var5 = (var2 as { method_3116: () => number[] }).method_3116();
        const var6 = var1!.method_707(EffectId.field_370);
        const var7 = var1!.method_642(EffectId.field_368);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1634() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_373; var9++) {
            if (this.field_3441![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.field_849);
                if (var8) {
                    field_5945.level = var9;
                    const var11 = (
                        var2 as {
                            method_2117: (
                                arg0: CoordFine,
                                arg1: { method_2011: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_2117(field_5945, field_5946, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_5946[var12];
                            var13.method_2011(arg3, false);
                            var10.method_1972(var13);
                        }
                    }
                    (var7 as { method_1036: (arg0: PointLightList) => void }).method_1036(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_3441![var9].method_1009 as (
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
                )(arg0, var10, arg1, arg2, this.field_1249, this.field_1250, var9 > var4, var14, this.field_3445);
            }
        }
        if (var8) {
            var7.method_1037();
        }
    }

    // 783 obf: bootstrap.bhj._io
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.method_1055();
        const var2 = this.method_1632();
        let var3 = (var2 as { method_2012: () => number }).method_2012();
        const var4 = (var2 as { method_2013: () => number }).method_2013();
        const var5 = (var2 as { method_3116: () => number[] }).method_3116();
        const var6 = var1!.method_707(EffectId.field_370);
        const var7 = var1!.method_642(EffectId.field_368);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1634() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_373; var9++) {
            if (this.field_3441![var9] !== undefined) {
                if (var8) {
                    field_5945.level = var9;
                    field_5947.method_1973();
                    const var10 = (
                        var2 as {
                            method_2117: (
                                arg0: CoordFine,
                                arg1: { method_2011: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_2117(field_5945, field_5946, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_5946[var11];
                            var12.method_2011(arg2, false);
                            field_5947.method_1972(var12);
                        }
                    }
                    (var7 as { method_1036: (arg0: PointLightList) => void }).method_1036(field_5947);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_3441![var9].method_1120 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_1249, this.field_1250, var9 > var4, var13, this.field_3445);
            }
        }
        if (var8) {
            var7.method_1037();
        }
    }

    // 783 obf: bootstrap.bhj._is
    method_1647(): void {
        if (this.field_1250 !== undefined && this.field_1250[3] < 0) {
            this.method_1646(DrawableSortFlags.field_2288);
        } else {
            this.method_1646(DrawableSortFlags.field_2287);
        }
    }

    // 783 obf: bootstrap.bhj._bzj
    method_2009(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_3441 !== null) {
            mat4.method_610(arg1, this.field_1249);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.field_373 - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_3441[arg2!] !== undefined) {
                    (
                        this.field_3441[arg2!].method_1120 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_829: unknown; field_830: unknown; field_881: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_1120
                    )(arg0, arg1, this.field_1249, undefined, false, undefined, ShaderType.field_883);
                }
            }
        }
    }

    // 783 obf: bootstrap.bhj._dtx
    method_1967(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3443 === undefined) {
            this.field_3443 = new Array<Int32Array[]>(MapConstants.field_373);
        }
        let var1 = this.field_3443[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_1597);
            this.field_3443[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_1597; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_1597);
                for (let var3 = 0; var3 < MapConstants.field_1597; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_1597; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_1597; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 783 obf: bootstrap.bhj._dtz
    method_1968(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_3443 === undefined) {
            this.field_3443 = new Array<Int32Array[]>(MapConstants.field_373);
        }
        let var1 = this.field_3443[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_1597);
            this.field_3443[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_1597; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_1597);
                for (let var3 = 0; var3 < MapConstants.field_1597; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_1597; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_1597; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 783 obf: bootstrap.bhj._gyh
    method_3113(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_3442) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            let var1: number;
            if (arg3 && arg0 === 0) {
                var1 = this.underwaterHeightMap![arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_3115(arg0, arg1, arg2) as number);
                }
            } else {
                var1 = this.heightMap[arg0][arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_3115(arg0, arg1, arg2) as number);
                }
            }
            return var1;
        }
    }

    // 783 obf: bootstrap.bhj._jnz
    method_3114(): boolean {
        return this.field_3442;
    }

    // 783 obf: bootstrap.bhj._joa
    method_3115(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_3443 && this.field_3443[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.field_1597 - 1, arg1))][Math.max(0, Math.min(MapConstants.field_1597 - 1, arg2))];
        }
        return 0;
    }

    // 783 obf: bootstrap.bhj._gyj
    method_1672(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_3442) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_1586;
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
                    return var7 + (this.method_3115(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_3115(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 783 obf: bootstrap.bhj._gyk
    method_2734(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3442) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_1586;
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

    // 783 obf: bootstrap.bhj._gyl
    method_2198(arg0: number, arg1: number, arg2: number): number {
        if (this.field_3444 === null || this.field_3444[arg0] === undefined) {
            return -1;
        } else {
            return this.field_3444[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 783 obf: bootstrap.bhj._gym
    method_1671(arg0: number): Float32Array[] | null {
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
