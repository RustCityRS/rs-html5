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

// Candidate method: _heu = getFineWaterDepth
// Candidate method: _hev = getTileLink
// Candidate method: _is = build
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.buv.c
const field_5503 = new Float32Array(16);
// 854 obf: bootstrap.buv.b
const field_5504 = CoordFine();
// 854 obf: bootstrap.buv.a
const field_5505 = new Array<{ method_87: (arg0: unknown, arg1: boolean) => void }>(PointLightConstants.field_341);
// 854 obf: bootstrap.buv.e
const field_5506 = new PointLightList(undefined, PointLightConstants.field_341);
// 854 obf: bootstrap.buv
export class Terrain {
    // 854 obf: bootstrap.buv._cut
    squareX: number | undefined;
    // 854 obf: bootstrap.buv._cuv
    squareZ: number | undefined;
    // 854 obf: bootstrap.buv._fda
    compositeMap: unknown;
    // 854 obf: bootstrap.buv._bnv
    waterPatches: unknown;
    // 854 obf: bootstrap.buv._jxr
    terrainWorker: BuildTerrainMain | null;
    // 854 obf: bootstrap.buv._jxs
    field_1883: number;
    // 854 obf: bootstrap.buv._jxu
    field_1884: TerrainPatch[] | null;
    // 854 obf: bootstrap.buv._jxw
    field_1885: boolean;
    // 854 obf: bootstrap.buv._jxx
    heightMap: Float32Array[][] | null;
    // 854 obf: bootstrap.buv._jxy
    field_1886: Int32Array[][] | undefined;
    // 854 obf: bootstrap.buv._jya
    underwaterHeightMap: Float32Array[] | null;
    // 854 obf: bootstrap.buv._jyc
    field_1887: number[][][] | null;
    // 854 obf: bootstrap.buv._bra
    field_770: Float32Array;
    // 854 obf: bootstrap.buv._bzs
    field_1711: number;
    // 854 obf: bootstrap.buv._jyd
    field_1888: unknown;
    // 854 obf: bootstrap.buv._brb
    field_771: Float32Array | undefined;
    // 854 obf: bootstrap.bui._fue
    method_1079!: typeof Entity.prototype.method_1079;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._fuk
    method_1446!: typeof Entity.prototype.method_1446;
    // 854 obf: bootstrap.bui._ful
    method_1447!: typeof Entity.prototype.method_1447;
    // 854 obf: bootstrap.bui._fum
    method_1448!: typeof Entity.prototype.method_1448;
    // 854 obf: bootstrap.bui._fun
    method_1449!: typeof Entity.prototype.method_1449;
    // 854 obf: bootstrap.bui._fuo
    method_1450!: typeof Entity.prototype.method_1450;
    // 854 obf: bootstrap.bui._fuq
    method_1451!: typeof Entity.prototype.method_1451;
    // 854 obf: bootstrap.bui._fut
    method_1452!: typeof Entity.prototype.method_1452;
    // 854 obf: bootstrap.bui._fuv
    method_1453!: typeof Entity.prototype.method_1453;
    // 854 obf: bootstrap.bui._fuw
    method_1454!: typeof Entity.prototype.method_1454;
    // 854 obf: bootstrap.bui._fuy
    method_1455!: typeof Entity.prototype.method_1455;
    // 854 obf: bootstrap.bui._fuz
    method_1456!: typeof Entity.prototype.method_1456;
    // 854 obf: bootstrap.bui._fva
    method_1457!: typeof Entity.prototype.method_1457;
    // 854 obf: bootstrap.bui._fvc
    method_89!: typeof Entity.prototype.method_89;
    // 854 obf: bootstrap.bui._fvd
    method_1458!: typeof Entity.prototype.method_1458;
    // 854 obf: bootstrap.bui._fve
    method_989!: typeof Entity.prototype.method_989;
    // 854 obf: bootstrap.bui._fvg
    method_1459!: typeof Entity.prototype.method_1459;
    // 854 obf: bootstrap.bui._fvh
    method_1460!: typeof Entity.prototype.method_1460;
    // 854 obf: bootstrap.bui._fvj
    method_1461!: typeof Entity.prototype.method_1461;
    // 854 obf: bootstrap.bui._fvl
    method_1462!: typeof Entity.prototype.method_1462;
    // 854 obf: bootstrap.bui._fvm
    method_1463!: typeof Entity.prototype.method_1463;
    // 854 obf: bootstrap.bui._bdg
    method_828!: typeof Entity.prototype.method_828;
    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 854 obf: bootstrap.bui._fvo
    method_1464!: typeof Entity.prototype.method_1464;
    // 854 obf: bootstrap.bui._fvp
    method_1465!: typeof Entity.prototype.method_1465;
    // 854 obf: bootstrap.bui._fvr
    method_1468!: typeof Entity.prototype.method_1468;
    // 854 obf: bootstrap.bui._fvu
    method_1469!: typeof Entity.prototype.method_1469;
    // 854 obf: bootstrap.bui._fvw
    method_1470!: typeof Entity.prototype.method_1470;
    // 854 obf: bootstrap.bui._fvy
    method_1471!: typeof Entity.prototype.method_1471;
    // 854 obf: bootstrap.bui._fwa
    method_1472!: typeof Entity.prototype.method_1472;
    // 854 obf: bootstrap.bui._fwb
    method_1473!: typeof Entity.prototype.method_1473;
    // 854 obf: bootstrap.bui._fwc
    method_1474!: typeof Entity.prototype.method_1474;
    // 854 obf: bootstrap.bui._fwe
    method_1475!: typeof Entity.prototype.method_1475;
    // 854 obf: bootstrap.bui._fwg
    method_1476!: typeof Entity.prototype.method_1476;
    // 854 obf: bootstrap.bui._fwh
    method_1477!: typeof Entity.prototype.method_1477;
    // 854 obf: bootstrap.bui._fwl
    method_1478!: typeof Entity.prototype.method_1478;
    // 854 obf: bootstrap.bui._fwn
    method_1479!: typeof Entity.prototype.method_1479;
    // 854 obf: bootstrap.bui._fwp
    method_1480!: typeof Entity.prototype.method_1480;
    // 854 obf: bootstrap.bui._fwr
    method_1481!: typeof Entity.prototype.method_1481;
    // 854 obf: bootstrap.bui._fwt
    method_1482!: typeof Entity.prototype.method_1482;
    // 854 obf: bootstrap.bui._jr
    method_1483!: typeof Entity.prototype.method_1483;
    // 854 obf: bootstrap.bui._fwu
    method_1484!: typeof Entity.prototype.method_1484;
    // 854 obf: bootstrap.bui._fww
    method_1485!: typeof Entity.prototype.method_1485;
    // 854 obf: bootstrap.bui._fwy
    method_1486!: typeof Entity.prototype.method_1486;
    // 854 obf: bootstrap.bui._fxa
    method_1487!: typeof Entity.prototype.method_1487;
    // 854 obf: bootstrap.bui.node
    node!: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent!: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._ftr
    field_1508!: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509!: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510!: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512!: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513!: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515!: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516!: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517!: boolean;

    // 854 obf: bootstrap.buv.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: unknown, arg6: unknown) {
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.waterPatches = null;
        this.terrainWorker = null;
        this.field_1883 = LODLevel.field_648;
        this.field_1884 = null;
        this.field_1885 = false;
        this.heightMap = null;
        this.field_1886 = undefined;
        this.underwaterHeightMap = null;
        this.field_1887 = null;
        this.field_770 = mat3_.create();
        this.field_1711 = 0;
        this.field_1888 = ShaderType.field_377;
        this.field_771 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined) {
            throw new Error('1331 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_377, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        this.compositeMap = arg6;
        this.waterPatches = arg5;
        this.field_771[3] = -1;
    }

    // 854 obf: bootstrap.buv._is
    method_1616(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: BuildTerrainMain | null) => boolean;
        },
        arg5: number,
        arg6: unknown
    ): undefined {
        const var1 = this.method_1452();
        const var2 = this.method_1454();
        if (var2 <= LODLevel.HIGH && var1 <= LODLevel.HIGH) {
            this.method_1453(var2);
            return;
        }
        if (var2 !== LODLevel.field_648) {
            if (this.terrainWorker === null) {
                let var3 = AssetPriority.field_377;
                if ((this.method_1079() as { method_1765: () => unknown }).method_1765() === arg0) {
                    var3 += AssetPriority.field_1495;
                }
                if (arg5 <= 1) {
                    var3 += AssetPriority.field_1496;
                } else if (arg5 <= 3) {
                    var3 += AssetPriority.field_1497;
                }

                if (!LODLevel.isWorldMapLOD(var2) && var2 > var1) {
                    var3 += AssetPriority.field_1498;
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
                this.field_1883 = var2;
                if (!arg4.method_1665(this.terrainWorker)) {
                    this.terrainWorker = null;
                }
                return;
            }
            const var4 = this.terrainWorker.method_974();
            if (!(var4 as { field_998: unknown }).field_998) {
                return;
            } else if (!(var4 as { field_1002: unknown }).field_1002) {
                this.terrainWorker = null;
                return;
            }

            const var5 = this.terrainWorker.method_988();
            if (var5 !== null) {
                this.method_302();
                this.field_1884 = new Array<TerrainPatch>(MapConstants.field_91);
                this.heightMap = new Array<Float32Array[]>(MapConstants.field_91);
                this.field_1887 = new Array<number[][]>(MapConstants.field_91);
                for (let var6 = 0; var6 < MapConstants.field_91; var6++) {
                    if ((var5 as typeof var5 & unknown[])[var6] !== undefined) {
                        this.field_1884[var6] = new (
                            TerrainPatch as (new (arg0: {
                                field_261: unknown;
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
                            field_261: arg1,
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
                        this.field_1884[var6].method_129();
                        this.heightMap[var6] = (var5 as typeof var5 & { tileHeights: Float32Array<ArrayBufferLike>[] }[])[var6].tileHeights;
                        if (var6 === 0) {
                            this.underwaterHeightMap = (
                                var5 as typeof var5 & { tileUnderwaterHeights: Float32Array<ArrayBufferLike>[] | null }[]
                            )[var6].tileUnderwaterHeights;
                        }
                        this.field_1887[var6] = (var5 as typeof var5 & { tileLinks: number[][] }[])[var6].tileLinks;
                    } else {
                        const var7 = (this.heightMap[var6] = new Array<Float32Array>(MapConstants.field_993 + 2));
                        if (var6 === 0) {
                            this.underwaterHeightMap = new Array<Float32Array>(MapConstants.field_993 + 2);
                        }
                        for (let var8 = 0; var8 < MapConstants.field_993 + 2; var8++) {
                            var7[var8] = new Float32Array(MapConstants.field_993 + 2);
                            if (var6 === 0) {
                                this.underwaterHeightMap![var8] = new Float32Array(MapConstants.field_993 + 2);
                            }
                        }
                        if (var6 > 0) {
                            for (let var9 = 0; var9 < MapConstants.field_993; var9++) {
                                for (let var10 = 0; var10 < MapConstants.field_993; var10++) {
                                    var7[var9 + 1][var10 + 1] = this.method_1954(var6 - 1, var9, var10, true) + 960;
                                }
                            }
                        }
                    }
                }
            } else {
                this.field_1885 = true;
            }
            this.terrainWorker.method_984();
            this.terrainWorker = null;
            this.field_1711 = Date.now();
            if (this.field_1883 !== var2) {
                return;
            }
        } else {
            this.method_302();
        }
        this.method_1453(var2);
    }

    // 854 obf: bootstrap.buv._jyh
    method_1952(arg0: boolean): void {
        this.field_1888 = arg0 === true ? ShaderType.field_390 : ShaderType.field_377;
    }

    // 854 obf: bootstrap.buv._jyj
    method_1953(): void {
        if (this.field_771 !== undefined) {
            this.field_771[3] = 0;
        }
    }

    // 854 obf: bootstrap.buv._jl
    method_302(): void {
        if (this.field_1884 !== null) {
            for (let var1 = 0; var1 < MapConstants.field_91; var1++) {
                if (this.field_1884[var1] !== undefined) {
                    this.field_1884[var1].method_128();
                }
            }
            this.field_1884 = null;
        }
        this.heightMap = null;
        this.underwaterHeightMap = null;
        this.field_1887 = null;
    }

    // 854 obf: bootstrap.buv._jh
    method_1467(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1468(arg0)) {
            if (this.field_1884 === null) {
                this.method_1470(false);
                return;
            }
            if (this.field_771 !== undefined && this.field_771[3] < 0) {
                this.field_771[3] = (Date.now() - this.field_1711) / 1e3 - 1;
                if (this.field_771[3] >= 0) {
                    this.field_771 = undefined;
                }
            }
            mat4.method_43(arg1, this.field_770);
            this.method_1466();
            this.method_1470(true);
        } else if (!this.method_1469()) {
            return;
        }

        this.method_1472(true);
    }

    // 854 obf: bootstrap.buv._jf
    method_612(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        const var1 = EffectManager.method_703();
        const var2 = this.method_1450();
        let var3 = (var2 as { method_1780: () => number }).method_1780();
        const var4 = (var2 as { method_1711: () => number }).method_1711();
        const var5 = (var2 as { method_1957: () => number[] }).method_1957();
        const var6 = var1!.method_126(EffectId.field_87);
        const var7 = var1!.method_608(EffectId.field_85);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1452() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_91; var9++) {
            if (this.field_1884![var9] !== undefined) {
                const var10 = new PointLightList(undefined, PointLightConstants.field_341);
                if (var8) {
                    field_5504.level = var9;
                    const var11 = (
                        var2 as {
                            method_1707: (
                                arg0: CoordFine,
                                arg1: { method_87: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1707(field_5504, field_5505, true);
                    if (var11 > 0) {
                        for (let var12 = 0; var12 < var11; var12++) {
                            const var13 = field_5505[var12];
                            var13.method_87(arg3, false);
                            var10.method_1443(var13);
                        }
                    }
                    (var7 as { method_597: (arg0: PointLightList) => void }).method_597(var10);
                }
                let var14: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var14 = 0;
                }
                (
                    this.field_1884![var9].method_612 as (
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
                )(arg0, var10, arg1, arg2, this.field_770, this.field_771, var9 > var4, var14, this.field_1888);
            }
        }
        if (var8) {
            var7.method_598();
        }
    }

    // 854 obf: bootstrap.buv._jg
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        const var1 = EffectManager.method_703();
        const var2 = this.method_1450();
        let var3 = (var2 as { method_1780: () => number }).method_1780();
        const var4 = (var2 as { method_1711: () => number }).method_1711();
        const var5 = (var2 as { method_1957: () => number[] }).method_1957();
        const var6 = var1!.method_126(EffectId.field_87);
        const var7 = var1!.method_608(EffectId.field_85);
        const var8 = !var6 && var7.isEnabled();
        if (this.method_1452() >= LODLevel.LOW || this.squareX! < var5[0] - 1 || this.squareX! > var5[0] + 1 || this.squareZ! < var5[1] - 1 || this.squareZ! > var5[1] + 1) {
            var3 = 0;
        }
        for (let var9 = 0; var9 < MapConstants.field_91; var9++) {
            if (this.field_1884![var9] !== undefined) {
                if (var8) {
                    field_5504.level = var9;
                    field_5506.method_1444();
                    const var10 = (
                        var2 as {
                            method_1707: (
                                arg0: CoordFine,
                                arg1: { method_87: (arg0: unknown, arg1: boolean) => void }[],
                                arg2: boolean
                            ) => number;
                        }
                    ).method_1707(field_5504, field_5505, true);
                    if (var10 > 0) {
                        for (let var11 = 0; var11 < var10; var11++) {
                            const var12 = field_5505[var11];
                            var12.method_87(arg2, false);
                            field_5506.method_1443(var12);
                        }
                    }
                    (var7 as { method_597: (arg0: PointLightList) => void }).method_597(field_5506);
                }
                let var13: number | undefined = undefined;
                if (!var6 && var9 > var3) {
                    var13 = 0;
                }
                (
                    this.field_1884![var9].method_755 as (
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBufferLike> | undefined,
                        arg4: boolean,
                        arg5: typeof var13,
                        arg6: unknown
                    ) => void
                )(arg0, arg1, this.field_770, this.field_771, var9 > var4, var13, this.field_1888);
            }
        }
        if (var8) {
            var7.method_598();
        }
    }

    // 854 obf: bootstrap.buv._jk
    method_1466(): void {
        if (this.field_771 !== undefined && this.field_771[3] < 0) {
            this.method_1465(DrawableSortFlags.field_1500);
        } else {
            this.method_1465(DrawableSortFlags.field_1499);
        }
    }

    // 854 obf: bootstrap.buv._bzw
    method_1673(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2?: number): void {
        if (this.field_1884 !== null) {
            mat4.method_43(arg1, this.field_770);
            let var1 = arg2;
            let var2 = arg2;
            if (arg2 === undefined) {
                var1 = 0;
                var2 = MapConstants.field_91 - 1;
            }
            for (arg2 = var1; arg2! <= var2!; arg2!++) {
                if (this.field_1884[arg2!] !== undefined) {
                    (
                        this.field_1884[arg2!].method_755 as ((
                            arg0_2: typeof arg0,
                            arg1_2: typeof arg1,
                            arg2: Float32Array<ArrayBufferLike>,
                            arg3: undefined,
                            arg4: boolean,
                            arg5: undefined,
                            arg6: { id: number; field_373: unknown; field_374: unknown; field_375: unknown }
                        ) => void) &
                            typeof TerrainPatch.prototype.method_755
                    )(arg0, arg1, this.field_770, undefined, false, undefined, ShaderType.field_377);
                }
            }
        }
    }

    // 854 obf: bootstrap.buv._dur
    method_1558(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_1886 === undefined) {
            this.field_1886 = new Array<Int32Array[]>(MapConstants.field_91);
        }
        let var1 = this.field_1886[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_993);
            this.field_1886[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_993; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_993);
                for (let var3 = 0; var3 < MapConstants.field_993; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_993; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_993; var5++) {
                var1[var4][var5] += arg5;
            }
        }
    }

    // 854 obf: bootstrap.buv._dus
    method_1559(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        if (arg5 === 0) {
            return;
        }
        if (this.field_1886 === undefined) {
            this.field_1886 = new Array<Int32Array[]>(MapConstants.field_91);
        }
        let var1 = this.field_1886[arg0];
        if (var1 === undefined) {
            var1 = new Array<Int32Array>(MapConstants.field_993);
            this.field_1886[arg0] = var1;
            for (let var2 = 0; var2 < MapConstants.field_993; var2++) {
                var1[var2] = new Int32Array(MapConstants.field_993);
                for (let var3 = 0; var3 < MapConstants.field_993; var3++) {
                    var1[var2][var3] = 0;
                }
            }
        }
        for (let var4 = arg1; var4 < arg1 + arg3 && var4 < MapConstants.field_993; var4++) {
            for (let var5 = arg2; var5 < arg2 + arg4 && var5 < MapConstants.field_993; var5++) {
                var1[var4][var5] -= arg5;
            }
        }
    }

    // 854 obf: bootstrap.buv._her
    method_1954(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number;
    method_1954(this: Terrain, arg0: number, arg1: number, arg2: number, arg3: boolean, arg4?: unknown): number {
        if (this.field_1885) {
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

    // 854 obf: bootstrap.buv._jyk
    method_1955(): boolean {
        return this.field_1885;
    }

    // 854 obf: bootstrap.buv._jyl
    method_1956(arg0: number, arg1: number, arg2: number): number | Int32Array {
        const var1 = this.field_1886 && this.field_1886[arg0];
        if (var1 !== undefined) {
            return var1[Math.max(0, Math.min(MapConstants.field_993 - 1, arg1))][Math.max(0, Math.min(MapConstants.field_993 - 1, arg2))];
        }
        return 0;
    }

    // 854 obf: bootstrap.buv._het
    method_1492(arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown): number {
        if (this.field_1885) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_982;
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
                    return var7 + (this.method_1956(arg0, var2 - 1, var3 - 1) as number);
                }
                return var7;
            }
            let var8 = var6![var2][var3 + 1];
            if (var4 !== 0) {
                var8 = (var8 * (var1 - var4) + var6![var2 + 1][var3 + 1] * var4) / var1;
            }
            let var9 = (var7 * (var1 - var5) + var8 * var5) / var1;
            if (arg4) {
                var9 += this.method_1956(arg0, var2 - 1, var3 - 1) as number;
            }
            return var9;
        }
    }

    // 854 obf: bootstrap.buv._heu
    method_1908(arg0: number, arg1: number, arg2: number): number {
        if (this.field_1885) {
            return 0;
        }
        if (this.heightMap === null || this.heightMap[arg0] === undefined) {
            return -1;
        } else {
            const var1 = MapConstants.field_982;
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

    // 854 obf: bootstrap.buv._hev
    method_1796(arg0: number, arg1: number, arg2: number): number {
        if (this.field_1887 === null || this.field_1887[arg0] === undefined) {
            return -1;
        } else {
            return this.field_1887[arg0][arg1 + 1][arg2 + 1];
        }
    }

    // 854 obf: bootstrap.buv._hex
    method_1491(arg0: number): Float32Array[] | null {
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
