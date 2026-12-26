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

// 855 obf: bootstrap.bnj
export class MapSquare {
    // 855 obf: bootstrap.bnj._cui
    squareX: number | undefined;
    // 855 obf: bootstrap.bnj._cuj
    squareZ: number | undefined;
    // 855 obf: bootstrap.bnj._fce
    compositeMap: { clientCompositeZones: unknown[][][] } | undefined;
    // 855 obf: bootstrap.bnj._hdc
    terrain: Terrain | null;
    // 855 obf: bootstrap.bnj._hde
    staticPointLightLoader: {
        method_2680: () => boolean;
        load: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;
        method_2681: () => unknown[];
        method_93: () => void;
    } | null;
    // 855 obf: bootstrap.bnj._fse
    lightSources: LightSource[] | null;
    // 855 obf: bootstrap.bnj._hdg
    waterLoader: {
        method_2680: () => boolean;
        load: (arg0: unknown, arg1: unknown) => boolean;
        method_2679: () => { length: number };
        method_93: () => void;
    } | null;
    // 855 obf: bootstrap.bnj._hdh
    waterContainer: WaterContainer | null;
    // 855 obf: bootstrap.bnj._hdi
    method_2683: boolean;
    // 855 obf: bootstrap.bnj._hdj
    environmentLoader: { method_2680: () => boolean; load: (arg0: unknown, arg1: unknown) => boolean; method_93: () => void } | null;
    // 855 obf: bootstrap.bnj._hdk
    field_2972: LocationLoader | null;
    // 855 obf: bootstrap.bnj._hdm
    field_2973: boolean;
    // 855 obf: bootstrap.bnj._hdn
    locationContainers: (LocationContainer | null)[][] | null;
    // 855 obf: bootstrap.bnj._cup
    field_2878: TerrainImpostor | null;
    // 855 obf: bootstrap.bnj._hdo
    field_2974: { method_93: () => void } | null;
    // 855 obf: bootstrap.bnj._hdq
    field_2975: Terrain | null;
    // 855 obf: bootstrap.bnj._hds
    field_2976: WaterContainer | null;
    // 855 obf: bootstrap.bnj._hdu
    field_2977: LightSource[] | null;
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
    // 855 obf: bootstrap.qa._jc
    method_1830!: typeof Entity.prototype.method_1830;
    // 855 obf: bootstrap.qa._ja
    method_1736!: typeof Entity.prototype.method_1736;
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

    // 855 obf: bootstrap.bnj.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    );
    // 855 obf: bootstrap.bnj.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: number,
        arg4?: number,
        arg5?: { zoneX: number; zoneZ: number; squareIndex: number }[][][]
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1026 ');
        }
        this.squareX = undefined;
        this.squareZ = undefined;
        this.compositeMap = undefined;
        this.terrain = null;
        this.staticPointLightLoader = null;
        this.lightSources = null;
        this.waterLoader = null;
        this.waterContainer = null;
        this.method_2683 = false;
        this.environmentLoader = null;
        this.field_2972 = null;
        this.field_2973 = false;
        this.locationContainers = null;
        this.field_2878 = null;
        this.field_2974 = null;
        this.field_2975 = null;
        this.field_2976 = null;
        this.field_2977 = null;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1626, -1);
        this.squareX = arg3;
        this.squareZ = arg4;
        if (arg5 !== undefined) {
            this.compositeMap = this.method_2754(arg5);
        }
        this.method_1822(
            AABB(new Float32Array([0, 0, 0]), new Float32Array([MapConstants.field_1430, MapConstants.field_1430, MapConstants.field_1430]))
        );
    }

    // 855 obf: bootstrap.bnj._hdw
    method_2728(): number | undefined {
        return this.squareX;
    }

    // 855 obf: bootstrap.bnj._hdy
    method_2729(): number | undefined {
        return this.squareZ;
    }

    // 855 obf: bootstrap.bnj._hdz
    method_2730(): Terrain | null {
        return this.terrain;
    }

    // 855 obf: bootstrap.bnj._hea
    method_2731(): LightSource[] | null {
        return this.lightSources;
    }

    // 855 obf: bootstrap.bnj._hec
    method_2732(): WaterContainer | null {
        return this.waterContainer;
    }

    // 855 obf: bootstrap.bnj._hee
    method_2733(): boolean {
        return this.method_2683;
    }

    // 855 obf: bootstrap.bnj._heg
    method_2734(): unknown {
        return this.environmentLoader;
    }

    // 855 obf: bootstrap.bnj._hei
    method_2735(): LocationLoader | null {
        return this.field_2972;
    }

    // 855 obf: bootstrap.bnj._ie
    method_1712(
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
    method_1712(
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
        const var1 = this.method_1816();
        const var2 = this.method_1818();
        const var3 = this.method_1814();
        let var4 = true;
        if ((var3 as { method_1324: () => unknown }).method_1324() && this.field_2878 === null) {
            this.method_2755(arg1, this.squareX, this.squareZ);
        }
        if (this.environmentLoader === null) {
            (this.environmentLoader as
                | { method_2680: () => unknown; load: (arg0: unknown, arg1: unknown) => unknown; method_93: () => void }
                | EnvironmentLoader
                | null) = new EnvironmentLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.environmentLoader!.method_2680()) {
            if (!this.environmentLoader!.load(arg2, arg3)) {
                var4 = false;
            }
        }
        if (this.environmentLoader!.method_2680() && this.field_2974 !== null) {
            this.method_2738();
        }
        if (this.waterLoader === null) {
            (this.waterLoader as
                | {
                      method_2680: () => unknown;
                      load: (arg0: unknown, arg1: unknown) => unknown;
                      method_2679: () => { length: number };
                      method_93: () => void;
                  }
                | WaterLoader
                | null) = new WaterLoader({
                squareX: this.squareX,
                squareZ: this.squareZ,
                compositeMap: this.compositeMap
            });
        }
        if (!this.waterLoader!.method_2680()) {
            if (!this.waterLoader!.load(arg2, arg3)) {
                return false;
            }
        }
        const var5 = this.waterLoader!.method_2679();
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
            var6.method_2190(this.terrain);
            (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var6);
            if (this.field_2975 !== null || LODLevel.isWorldMapLOD(var2)) {
                this.terrain.method_2580();
            }
        }
        this.terrain.method_1819(var2);
        if (!this.terrain.method_1820()) {
            (
                this.terrain.method_1712 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5: number,
                    arg6: typeof arg13
                ) => void) &
                    typeof this.terrain.method_1712
            )(arg0, arg1, arg2, arg3, arg4, arg7, arg13);
            if (!this.terrain.method_1820()) {
                return false;
            }
            if (this.field_2975 !== null) {
                if (this.locationContainers !== null) {
                    for (let var7 = 0; var7 < this.locationContainers.length; var7++) {
                        for (let var8 = 0; var8 < this.locationContainers[var7].length; var8++) {
                            const var9: LocationContainer | null = this.locationContainers[var7][var8];
                            if (var9 !== undefined && var9 !== null) {
                                var9.method_2639();
                            }
                        }
                    }
                }
                this.method_2741();
            }
        }
        if (var5.length > 0) {
            this.method_2683 = true;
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
                var10.method_2190(this.waterContainer);
                (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var10);
            }
            this.waterContainer.method_1819(var2);
            if (!this.waterContainer.method_1820()) {
                (
                    this.waterContainer.method_1712 as ((
                        arg0_2: typeof arg0,
                        arg1_2: typeof arg1,
                        arg2_2: typeof arg2,
                        arg3: typeof arg4
                    ) => void) &
                        typeof this.waterContainer.method_1712
                )(arg0, arg1, arg2, arg4);
                if (!this.waterContainer.method_1820()) {
                    var4 = false;
                } else {
                    this.method_2744();
                }
            }
        } else {
            this.method_2683 = false;
        }
        if (var2 <= LODLevel.LOW && var2 <= LODConstants.method_2295()) {
            if (this.staticPointLightLoader === null) {
                (this.staticPointLightLoader as
                    | {
                          method_2680: () => unknown;
                          load: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          method_2681: () => unknown[];
                          method_93: () => void;
                      }
                    | StaticPointLightLoader
                    | null) = new StaticPointLightLoader({
                    squareX: this.squareX,
                    squareZ: this.squareZ,
                    compositeMap: this.compositeMap
                });
            }
            if (!this.staticPointLightLoader!.method_2680()) {
                if (this.staticPointLightLoader!.load(arg2, arg3, (var3 as { method_1330: () => unknown }).method_1330())) {
                    const var11 = this.method_1336();
                    const var12 = this.staticPointLightLoader!.method_2681();
                    this.lightSources = new Array<LightSource>(var12.length);
                    for (let var13 = 0; var13 < var12.length; var13++) {
                        const var14 = new GraphNode();
                        (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var14);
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
                        var14.method_2190(var15);
                        var14.translate(var15.method_2692());
                        var15.method_2693();
                        (var3 as { method_2757: (arg0: number, arg1: LightSource) => void }).method_2757(var15.method_2599(), var15);
                    }
                    this.method_2747();
                } else {
                    var4 = false;
                }
            }
        } else {
            this.method_2745();
        }
        if (var2 < LODLevel.field_326 && var2 <= LODConstants.method_2295()) {
            if (!this.field_2973 || this.locationContainers === null) {
                if (this.field_2972 === null) {
                    this.field_2972 = new (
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
                if (!this.field_2972.method_2680()) {
                    if (!(this.field_2972.load as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: unknown) => boolean) & typeof this.field_2972.load)(arg2, arg3, (var3 as { method_1328: () => unknown }).method_1328())) {
                        var4 = false;
                    }
                }
                if (this.field_2972.method_2680()) {
                    const var16 = this.compositeMap !== undefined ? MapSquareConstants.field_2795 : MapSquareConstants.field_2794;
                    let var17 = MapConstants.field_1429 / var16;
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
                                    this.field_2972.method_2689(),
                                    var5
                                );
                                var21.method_2190(this.locationContainers![var19][var20]);
                                var21.translate(
                                    new Float32Array([var19 * var16 * MapConstants.field_1418, 0, var20 * var16 * MapConstants.field_1418])
                                );
                                (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var21);
                            }
                        }
                    }
                    this.field_2973 = true;
                } else {
                    var4 = false;
                }
            }
            if (this.field_2973 && this.locationContainers !== null) {
                const var22 = this.compositeMap !== undefined ? MapSquareConstants.field_2795 : MapSquareConstants.field_2794;
                const var23 = MapConstants.field_1429 / var22;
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
                        const var31 = var30!.method_1336();
                        const var32 = (var31 as { method_1338: () => unknown }).method_1338();
                        const var33 = (var32 as { method_938: (arg0: unknown[]) => unknown }).method_938(arg6);
                        const var34 = (
                            LODConstants.getLODForDistance as ((arg0: typeof var33, arg1: unknown) => number) &
                                typeof LODConstants.getLODForDistance
                        )(var33, arg6[1]);
                        if (var34 < LODLevel.field_326 && var34 <= LODConstants.method_2295()) {
                            var30!.method_1819(var34);
                            if (!var30!.method_1820()) {
                                (
                                    var30!.method_1712 as (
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
                                if (!var30!.method_1820()) {
                                    var4 = false;
                                }
                            }
                        } else if (!arg12) {
                            var30!.method_93();
                        }
                    }
                }
            }
        } else if (!arg12) {
            this.method_2748();
        }

        if (var4) {
            this.method_1817(var2);
            (this.method_1336() as { method_2186: (arg0: boolean) => void }).method_2186(false);
            return true;
        } else if (this.method_1820()) {
            this.method_1817(var2 + 1);
            return false;
        }
    }

    // 855 obf: bootstrap.bnj._jd
    method_93(): void {
        this.method_2736();
        this.method_2745();
        this.method_2739();
        this.method_2742();
        this.method_2748();
        if (this.field_2972 !== null) {
            this.field_2972.method_93();
            this.field_2972 = null;
        }
        this.method_1817(LODLevel.field_326);
    }

    // 855 obf: bootstrap.bnj._hek
    method_2736(): void {
        if (this.environmentLoader !== null) {
            this.environmentLoader.method_93();
            this.environmentLoader = null;
        }
        this.method_2738();
    }

    // 855 obf: bootstrap.bnj._hel
    method_2737(): void {
        if (this.environmentLoader !== null) {
            this.field_2974 = this.environmentLoader;
            this.environmentLoader = null;
        }
    }

    // 855 obf: bootstrap.bnj._hen
    method_2738(): void {
        if (this.field_2974 !== null) {
            this.field_2974.method_93();
            this.field_2974 = null;
        }
    }

    // 855 obf: bootstrap.bnj._heo
    method_2739(): void {
        if (this.terrain !== null) {
            this.terrain.method_93();
            (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(this.terrain.method_1336());
            this.terrain = null;
        }
        this.method_2741();
    }

    // 855 obf: bootstrap.bnj._hep
    method_2740(): void {
        if (this.terrain !== null) {
            this.field_2975 = this.terrain;
            this.terrain = null;
        }
    }

    // 855 obf: bootstrap.bnj._her
    method_2741(): void {
        if (this.field_2975 !== null) {
            this.field_2975.method_93();
            (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_2975.method_1336());
            this.field_2975 = null;
        }
    }

    // 855 obf: bootstrap.bnj._hes
    method_2742(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_93();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.waterContainer.method_93();
            (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(this.waterContainer.method_1336());
            this.waterContainer = null;
        }
        this.method_2744();
    }

    // 855 obf: bootstrap.bnj._heu
    method_2743(): void {
        if (this.waterLoader !== null) {
            this.waterLoader.method_93();
            this.waterLoader = null;
        }
        if (this.waterContainer !== null) {
            this.field_2976 = this.waterContainer;
            this.waterContainer = null;
        }
    }

    // 855 obf: bootstrap.bnj._hew
    method_2744(): void {
        if (this.field_2976 !== null) {
            this.field_2976.method_93();
            (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(this.field_2976.method_1336());
            this.field_2976 = null;
        }
    }

    // 855 obf: bootstrap.bnj._hex
    method_2745(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_93();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            const var1 = this.method_1814();
            for (let var2 = 0; var2 < this.lightSources.length; var2++) {
                const var3 = this.lightSources[var2];
                (var1 as { method_2758: (arg0: number) => void }).method_2758(var3.method_2599());
                const var4 = var3.method_1336();
                (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_93();
            }
            this.lightSources = null;
        }
        this.method_2747();
    }

    // 855 obf: bootstrap.bnj._hey
    method_2746(): void {
        if (this.staticPointLightLoader !== null) {
            this.staticPointLightLoader.method_93();
            this.staticPointLightLoader = null;
        }
        if (this.lightSources !== null) {
            this.field_2977 = this.lightSources;
            this.lightSources = null;
        }
    }

    // 855 obf: bootstrap.bnj._hez
    method_2747(): void {
        if (this.field_2977 !== null) {
            const var1 = this.method_1814();
            for (let var2 = 0; var2 < this.field_2977.length; var2++) {
                const var3 = this.field_2977[var2];
                (var1 as { method_2758: (arg0: number) => void }).method_2758(var3.method_2599());
                const var4 = var3.method_1336();
                (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(var4);
                var3.method_93();
            }
            this.field_2977 = null;
        }
    }

    // 855 obf: bootstrap.bnj._hfb
    method_2748(): void {
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < this.locationContainers.length; var1++) {
                for (let var2 = 0; var2 < this.locationContainers[var1].length; var2++) {
                    let var3 = this.locationContainers[var1][var2];
                    if (var3 !== null) {
                        var3.method_93();
                        (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(var3.method_1336());
                        var3 = null;
                    }
                }
            }
            this.locationContainers = null;
        }
    }

    // 855 obf: bootstrap.bnj._hfd
    method_1974(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1820()) {
            return (
                this.terrain.method_1974 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1974
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_2975 !== null && this.field_2975.method_1820()) {
            let var1 = (
                this.field_2975.method_1974 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_2975.method_1974
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 855 obf: bootstrap.bnj._hfe
    method_1331(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): number {
        if (this.terrain !== null && this.terrain.method_1820()) {
            return (
                this.terrain.method_1331 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.terrain.method_1331
            )(arg0, arg1, arg2, arg3, arg4);
        }
        if (this.field_2975 !== null && this.field_2975.method_1820()) {
            let var1 = (
                this.field_2975.method_1331 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4
                ) => number) &
                    typeof this.field_2975.method_1331
            )(arg0, arg1, arg2, arg3, arg4);
            if (var1 === 0) {
                var1 = -1;
            }
            return var1;
        }
        return -1;
    }

    // 855 obf: bootstrap.bnj._hfg
    method_2583(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1820()) {
            return (
                this.terrain.method_2583 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_2583
            )(arg0, arg1, arg2);
        }
        if (this.field_2975 !== null && this.field_2975.method_1820()) {
            (
                this.field_2975.method_2583 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_2975.method_2583
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 855 obf: bootstrap.bnj._hfh
    method_2375(arg0: number, arg1: unknown, arg2: unknown): number {
        if (this.terrain !== null && this.terrain.method_1820()) {
            return (
                this.terrain.method_2375 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.terrain.method_2375
            )(arg0, arg1, arg2);
        }
        if (this.field_2975 !== null && this.field_2975.method_1820()) {
            (
                this.field_2975.method_2375 as ((arg0: number, arg1_2: typeof arg1, arg2_2: typeof arg2) => number) &
                    typeof this.field_2975.method_2375
            )(arg0, arg1, arg2);
        }
        return -1;
    }

    // 855 obf: bootstrap.bnj._hfj
    method_1330(arg0: number): Float32Array<ArrayBufferLike>[] | null {
        if (this.terrain !== null && this.terrain.method_1820()) {
            return this.terrain.method_1330(arg0);
        }
        if (this.field_2975 !== null && this.field_2975.method_1820()) {
            return this.field_2975.method_1330(arg0);
        }
        return null;
    }

    // 855 obf: bootstrap.bnj._dtw
    method_1908(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1908 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1908
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 855 obf: bootstrap.bnj._dty
    method_1909(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        if (this.terrain !== null) {
            (
                this.terrain.method_1909 as ((
                    arg0: number,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof arg3,
                    arg4_2: typeof arg4,
                    arg5_2: typeof arg5
                ) => void) &
                    typeof this.terrain.method_1909
            )(arg0, arg1, arg2, arg3, arg4, arg5);
        }
    }

    // 855 obf: bootstrap.bnj._hfl
    method_2749(arg0: number, arg1: number): LocationContainer | null {
        if (this.locationContainers === null) {
            return null;
        }
        const var1 = this.compositeMap !== undefined ? MapSquareConstants.field_2795 : MapSquareConstants.field_2794;
        const var2 = Math.floor(arg0 / var1);
        const var3 = Math.floor(arg1 / var1);
        return this.locationContainers[var2][var3];
    }

    // 855 obf: bootstrap.bnj._hfn
    method_2750(arg0?: unknown[][][]): boolean {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1027 ');
        }
        if (this.compositeMap === undefined) {
            throw new Error('1028 ');
        }
        for (let var1 = 0; var1 < MapConstants.field_722; var1++) {
            for (let var2 = 0; var2 < MapConstants.field_1416; var2++) {
                for (let var3 = 0; var3 < MapConstants.field_1416; var3++) {
                    if (
                        !(
                            this.method_2751 as ((
                                arg0:
                                    | {
                                          // 855 obf: bootstrap.level
                                          level: unknown;
                                          // 855 obf: bootstrap._vhj
                                          zoneX: number;
                                          // 855 obf: bootstrap._vhk
                                          zoneZ: number;
                                          // 855 obf: bootstrap._gaa
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg1: unknown
                            ) => boolean) &
                                typeof this.method_2751
                        )(
                            this.compositeMap.clientCompositeZones[var1][var2][var3] as
                                | {
                                      // 855 obf: bootstrap.level
                                      level: unknown;
                                      // 855 obf: bootstrap._vhj
                                      zoneX: number;
                                      // 855 obf: bootstrap._vhk
                                      zoneZ: number;
                                      // 855 obf: bootstrap._gaa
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

    // 855 obf: bootstrap.bnj._hfp
    method_2751(
        arg0?: {
            // 855 obf: bootstrap.level
            level: unknown;
            // 855 obf: bootstrap._vhj
            zoneX: number;
            // 855 obf: bootstrap._vhk
            zoneZ: number;
            // 855 obf: bootstrap._gaa
            zoneAngle: unknown;
        },
        arg1?: {
            // 855 obf: bootstrap.level
            level: unknown;
            // 855 obf: bootstrap._vhj
            zoneX: number;
            // 855 obf: bootstrap._vhk
            zoneZ: number;
            // 855 obf: bootstrap._gaa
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

    // 855 obf: bootstrap.bnj._hfr
    method_2752(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): void {
        this.method_2737();
        this.method_2740();
        this.method_2743();
        this.method_2746();
        this.field_2973 = false;
        if (this.field_2972 !== null) {
            this.field_2972.method_93();
            this.field_2972 = null;
        }
        if (this.locationContainers !== null) {
            for (let var1 = 0; var1 < MapConstants.field_1416; var1++) {
                for (let var2 = 0; var2 < MapConstants.field_1416; var2++) {
                    for (let var3 = 0; var3 < MapConstants.field_722; var3++) {
                        if (
                            !(
                                this.method_2751 as ((
                                    arg0:
                                        | {
                                              // 855 obf: bootstrap.level
                                              level: unknown;
                                              // 855 obf: bootstrap._vhj
                                              zoneX: number;
                                              // 855 obf: bootstrap._vhk
                                              zoneZ: number;
                                              // 855 obf: bootstrap._gaa
                                              zoneAngle: unknown;
                                          }
                                        | undefined,
                                    arg1: { zoneX: number; zoneZ: number; squareIndex: number }
                                ) => boolean) &
                                    typeof this.method_2751
                            )(
                                this.compositeMap!.clientCompositeZones[var3][var1][var2] as
                                    | {
                                          // 855 obf: bootstrap.level
                                          level: unknown;
                                          // 855 obf: bootstrap._vhj
                                          zoneX: number;
                                          // 855 obf: bootstrap._vhk
                                          zoneZ: number;
                                          // 855 obf: bootstrap._gaa
                                          zoneAngle: unknown;
                                      }
                                    | undefined,
                                arg0[var3][var1][var2]
                            )
                        ) {
                            if (this.locationContainers[var1][var2] !== null) {
                                this.locationContainers[var1][var2]!.method_93();
                                (this.method_1336() as { removeChild: (arg0: unknown) => void }).removeChild(
                                    this.locationContainers[var1][var2]!.method_1336()
                                );
                                this.locationContainers[var1][var2] = null;
                            }
                            break;
                        }
                    }
                }
            }
        }
        this.compositeMap = this.method_2754(arg0);
        this.method_1817(LODLevel.field_326);
    }

    // 855 obf: bootstrap.bnj._hfs
    method_2753(arg0?: {
        // 855 obf: bootstrap.level
        level: unknown;
        // 855 obf: bootstrap._vhj
        zoneX: unknown;
        // 855 obf: bootstrap._vhk
        zoneZ: unknown;
        // 855 obf: bootstrap._gaa
        zoneAngle: unknown;
    }): string {
        if (arg0 === undefined) {
            return '';
        } else {
            return arg0.level + ',' + arg0.zoneX + ',' + arg0.zoneZ + ' (' + arg0.zoneAngle + ')';
        }
    }

    // 855 obf: bootstrap.bnj._hft
    method_2754(arg0: { zoneX: number; zoneZ: number; squareIndex: number }[][][]): {
        clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number }[][][];
        squareList: { squareX: number; squareZ: number }[] | null;
    } {
        const var1 = {
            clientCompositeZones: arg0,
            squareList: null
        };
        const var2 = new Array<{ squareX: number; squareZ: number }>(0);
        const var3: Record<number, number> = {};
        for (let var4 = 0; var4 < MapConstants.field_722; var4++) {
            for (let var5 = 0; var5 < MapConstants.field_1416; var5++) {
                for (let var6 = 0; var6 < MapConstants.field_1416; var6++) {
                    const var7 = var1.clientCompositeZones[var4][var5][var6];
                    if (var7 !== undefined) {
                        const var8 = Math.floor(var7.zoneX / MapConstants.field_1416);
                        const var9 = Math.floor(var7.zoneZ / MapConstants.field_1416);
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

    // 855 obf: bootstrap.bnj._hfz
    method_2755(arg0: unknown, arg1: number | undefined, arg2: number | undefined): void;
    method_2755(this: MapSquare, arg0: unknown, arg1: number | undefined, arg2: number | undefined): void {
        const var1 = new GraphNode();
        this.field_2878 = new (
            TerrainImpostor as (new (
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2_2: MapSquare,
                arg3: unknown,
                arg4: number,
                arg5: typeof arg2
            ) => TerrainImpostor) &
                typeof TerrainImpostor
        )(arg0, var1, this, this.method_1814(), arg1!, arg2);
        var1.method_2190(this.field_2878);
        (this.method_1336() as { method_1022: (arg0: GraphNode) => void }).method_1022(var1);
    }

    // 855 obf: bootstrap.bnj._hga
    method_2756(): void {
        if (this.field_2878 !== undefined && this.field_2878 !== null) {
            this.field_2878.method_93();
            this.field_2878.method_1336().method_2192();
            this.field_2878 = null;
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
