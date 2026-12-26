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

// Candidate method: _hfg = getFineWaterDepth
// Candidate method: _hfh = getTileLink
// Candidate method: _ie = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.bnc.c
const field_5880 = new Float32Array(16);
// 855 obf: bootstrap.bnc.b
const field_5881 = CoordFine();
// 855 obf: bootstrap.bnc.a
const field_5882 = new Array<{ method_356: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.field_659);
// 855 obf: bootstrap.bnc.e
const field_5883 = new PointLightList(undefined, PointLightConstants.field_659);
// 855 obf: bootstrap.bnc
export class Terrain {
    // 855 obf: bootstrap.bnc._cui
    squareX: number | undefined;
    // 855 obf: bootstrap.bnc._cuj
    squareZ: number | undefined;
    // 855 obf: bootstrap.bnc._fce
    compositeMap: unknown;
    // 855 obf: bootstrap.bnc._bnn
    waterPatches: unknown;
    // 855 obf: bootstrap.bnc._jye
    terrainWorker: BuildTerrainMain | null;
    // 855 obf: bootstrap.bnc._jyg
    field_2882: number;
    // 855 obf: bootstrap.bnc._jyi
    field_2883: TerrainPatch[] | null;
    // 855 obf: bootstrap.bnc._jyj
    field_2884: boolean;
    // 855 obf: bootstrap.bnc._jyk
    heightMap: Float32Array[][] | null;
    // 855 obf: bootstrap.bnc._jym
    field_2885: Int32Array[][] | undefined;
    // 855 obf: bootstrap.bnc._jyo
    underwaterHeightMap: Float32Array[] | null;
    // 855 obf: bootstrap.bnc._jyq
    field_2886: number[][][] | null;
    // 855 obf: bootstrap.bnc._bqs
    field_1026: Float32Array;
    // 855 obf: bootstrap.bnc._bzf
    field_2132: number;
    // 855 obf: bootstrap.bnc._jyr
    field_2887: unknown;
    // 855 obf: bootstrap.bnc._bqu
    field_892: Float32Array | undefined;
    // 855 obf: bootstrap.qa._fue
    method_1336!: typeof Entity.prototype.method_1336;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._jl
    method_1846!: typeof Entity.prototype.method_1846;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ckf
    world!: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.bnc.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_2882 = LODLevel.field_326;
        this.field_2883 = null;
        this.field_2884 = false;
        this.heightMap = null;
        this.field_2885 = undefined;
        this.underwaterHeightMap = null;
        this.field_2886 = null;
        this.field_1026 = mat3_.create();
        this.field_2132 = 0;
        this.field_2887 = ShaderType.field_700;
        this.field_892 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1122 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_700, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_892[3] = -1;
    }

    // 855 obf: bootstrap.bnc._ie
    method_1712(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1816();
        const var2 = this.method_1818();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1817(var2);
            return;
        }
        if (var2 !== LODLevel.field_326) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.field_700;
                if ((this.method_1336() as { method_2193: () => unknown }).method_2193() === arg0) {
                    var3 += AssetPriority.field_2012;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_2013;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_2014;
                }

                if (!LODLevel.isWorldMapLOD(var2) && var2 > var1) {
                    var3 += AssetPriority.field_2015;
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
                this.field_2882 = var2;
                if (!arg4.method_1851(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.method_1507();
            if (!(var4 as { field_2071: unknown }).field_2071) {
                return;
            } else if (!(var4 as { field_2075: unknown }).field_2075) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_1806();
            if (var5 !== null) {
                this.method_93();
                this.field_2883 = new Array<TerrainPatch>(MapConstants.field_722);
                this.heightMap = new Array<Float32Array[]>(MapConstants.field_722);
                this.field_2886 = new Array<number[][]>(MapConstants.field_722);
                for (let var6 = 0; var6 < MapConstants.field_722; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_2883[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_129: unknown;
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
                            field_129: arg1,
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
                        this.field_2883[var6].method_90();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_2886[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.field_1429 + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.field_1429 + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.field_1429 + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.field_1429 + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.field_1429 + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.field_1429; var9++) {
                                for (let var10 = 0; var10 < MapConstants.field_1429; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_1974(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_2884 = true;
            }
            this.terrainWorker.method_1795();
            this.terrainWorker = null;
            this.field_2132 = Date.now();
            if (this.field_2882 !== var2) {
                return;
            }
        } else {
            this.method_93();
        }
        this.method_1817(var2);
    }

    // 855 obf: bootstrap.bnc._jyt
    method_2579(arg0: boolean): void {
        this.field_2887 = arg0 === true ? ShaderType.field_714 : ShaderType.field_700;
    }

    // 855 obf: bootstrap.bnc._jyv
    method_2580(): void {
        if (this.field_892 !== undefined) {
            this.field_892[3] = 0;
        }
    }

    // 855 obf: bootstrap.bnc._jd
    method_93(): void {
        if (this.field_2883 !== null) {
            for (let var1 = 0; var1 < MapConstants.field_722; var1++) {
                if (this.field_2883[var1] !== undefined) {
                    this.field_2883[var1].method_91();
                }
            }
            this.field_2883 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_2886 = null;
    }

    // 855 obf: bootstrap.bnc._ja
    method_1736(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1831(arg0)) {
            if (this.field_2883 === null) {
                this.method_1833(false);
                return;
            }
            if (this.field_892 !== undefined && this.field_892[3] < 0) {
                this.field_892[3] = (Date.now() - this.field_2132) / 1e3 - 1;
                if (this.field_892[3] >= 0) {
                    this.field_892 = undefined;
                }
            }
            mat4.method_338(arg1, this.field_1026);
            this.method_1830();
            this.method_1833(true);
        } else if (!this.method_1832()) {
            return;
        }

        this.method_1835(true);
    }

    // 855 obf: bootstrap.bnc._it
    method_561(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.method_753();
        const var2 = this.method_1814();
        let var3 = (var2 as { method_2584: () => number }).method_2584();
        const var4 = (var2 as { method_1904: () => number }).method_1904();
        const var5 = (var2 as { method_2585: () => number[] }).method_2585();
        const var6 = var1!.method_379(EffectId.field_742);
        const var7 = var1!.method_557(EffectId.field_741);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1816() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_722; var9++) {
            if (this.field_2883![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.field_659);
                if (var8) {
                    field_5881.level = var9;
                    const var11 = (
                        var2 as {
                            method_1900: (
                                arg0: CoordFine,
                                arg1: { method_356: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1900(field_5881, field_5882, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_5882[var12];
                            var13.method_356(arg3, false);
                            var10.method_1797(var13);
                        }
                    }
                    (var7 as { method_600: (arg0: PointLightList) => void }).method_600(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_2883![var9].method_561 as (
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
                )(arg0, var10, arg1, arg2, this.field_1026, this.field_892, var9 > var4, var14, this.field_2887);
            }
        }
        if (var8) {
            var7.method_601();
        }
    }

    // 855 obf: bootstrap.bnc._iu
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.method_753();
        const var2 = this.method_1814();
        let var3 = (var2 as { method_2584: () => number }).method_2584();
        const var4 = (var2 as { method_1904: () => number }).method_1904();
        const var5 = (var2 as { method_2585: () => number[] }).method_2585();
        const var6 = var1!.method_379(EffectId.field_742);
        const var7 = var1!.method_557(EffectId.field_741);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1816() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_722; var9++) {
            if (this.field_2883![var9] !== undefined) {
                if (var8) {
                    field_5881.level = var9;
                    field_5883.method_1798();
                    const var10 = (
                        var2 as {
                            method_1900: (
                                arg0: CoordFine,
                                arg1: { method_356: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1900(field_5881, field_5882, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_5882[var11];
                            var12.method_356(arg2, false);
                            field_5883.method_1797(var12);
                        }
                    }
                    (var7 as { method_600: (arg0: PointLightList) => void }).method_600(field_5883);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_2883![var9].method_485 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_1026, this.field_892, var9 > var4, var13, this.field_2887);
            }
        }
        if (var8) {
            var7.method_601();
        }
    }

    // 855 obf: bootstrap.bnc._jc
    method_1830(): void {
        if (this.field_892 !== undefined && this.field_892[3] < 0) {
            this.method_1829(DrawableSortFlags.field_1997);
        } else {
            this.method_1829(DrawableSortFlags.field_1996);
        }
    }

    // 855 obf: bootstrap.bnc._bzi
    method_1865(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_2883 !== null) {
            mat4.method_338(arg1, this.field_1026);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.field_722 - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_2883[arg2!] !== undefined) {
                    (
                        this.field_2883[arg2!].method_485 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_696: unknown; field_697: unknown; field_698: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_485
                    )(arg0, arg1, this.field_1026, undefined, false, undefined, ShaderType.field_700);
                }
            }
        }
    }

    // 855 obf: bootstrap.bnc._dtw
    method_1908(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_2885 === undefined) {
            this.field_2885 = new Array<Int32Array[]>(MapConstants.field_722);
        }
        let var1 = this.field_2885[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_1429);
            this.field_2885[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_1429; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_1429);
                for (let var3 = 0; var3 < MapConstants.field_1429; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_1429; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_1429; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 855 obf: bootstrap.bnc._dty
    method_1909(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_2885 === undefined) {
            this.field_2885 = new Array<Int32Array[]>(MapConstants.field_722);
        }
        let var1 = this.field_2885[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_1429);
            this.field_2885[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_1429; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_1429);
                for (let var3 = 0; var3 < MapConstants.field_1429; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_1429; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_1429; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 855 obf: bootstrap.bnc._hfd
    method_1974(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_2884) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            let var1: number;
            if (arg3 && arg0 === 0) {
                var1 = this.underwaterHeightMap![arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_2582(arg0, arg1, arg2) as number);
                }
            } else {
                var1 = this.heightMap[arg0][arg1 + 1][arg2 + 1];
                if (arg4) {
                    return var1 + (this.method_2582(arg0, arg1, arg2) as number);
                }
            }
            return var1;
        }
    }

    // 855 obf: bootstrap.bnc._jyw
    method_2581(): boolean {
        return this.field_2884;
    }

    // 855 obf: bootstrap.bnc._jyx
    method_2582(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_2885 && this.field_2885[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.field_1429 - 1, arg1))][Math.max(0, Math.min(MapConstants.field_1429 - 1, arg2))];
        }
        return 0;
    }

    // 855 obf: bootstrap.bnc._hfe
    method_1331(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_2884) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_1418;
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
                    return var7 + (this.method_2582(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_2582(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 855 obf: bootstrap.bnc._hfg
    method_2583(arg0: number, arg1: number, arg2: number): number {
        if (this.field_2884) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_1418;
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

    // 855 obf: bootstrap.bnc._hfh
    method_2375(arg0: number, arg1: number, arg2: number): number {
        if (this.field_2886 === null || this.field_2886[arg0] === undefined) {
            return -1;
        } else {
            return this.field_2886[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 855 obf: bootstrap.bnc._hfj
    method_1330(arg0: number): Float32Array[] | null {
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
