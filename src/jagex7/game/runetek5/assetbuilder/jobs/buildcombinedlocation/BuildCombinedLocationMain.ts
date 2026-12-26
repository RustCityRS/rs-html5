import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../../math/primitives/AABB';
import { class_106 } from '../../../../../unidentified/class_106';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { LODLevel } from '../../../lod/LODLevel';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';

// Candidate method: _dpd = serializeForTransfer

// 855 obf: bootstrap.bpa.b
const field_5899 = CoordFine();
// 855 obf: bootstrap.bpa.c
const field_5900 = new Array<{ method_2599: () => unknown }>(PointLightConstants.field_658);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1804' | 'method_1954' | 'method_1960' | 'method_1961'> = AssetJob2;
// 855 obf: bootstrap.bpa
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 855 obf: bootstrap.bpa._ftp
    field_2103: unknown;
    // 855 obf: bootstrap.bpa._bi
    field_129: unknown;
    // 855 obf: bootstrap.bpa._nqw
    field_2937: {
        method_1814: () => {
            method_1330: () => unknown;
            method_1328: () => { method_1329: (arg0: number, arg1: number) => unknown };
            method_1900: (arg0: CoordFine, arg1: { method_2599: unknown }[], arg2: boolean) => number;
        };
        method_2600: () => number;
        method_2601: () => number;
        method_1336: () => { method_1022: (arg0: GraphNode) => void };
        method_1902: (arg0: Float32Array) => unknown;
    };
    // 855 obf: bootstrap.bpa._nqx
    field_2938: {
        field_2939: {
            field_2094: {
                method_358: () => number;
                method_1802: (arg0?: unknown) => unknown;
                method_1803: (arg0?: unknown) => unknown;
                method_1871: (arg0: number, arg1: boolean) => unknown;
                method_1880: (arg0: number) => number;
                getOffset: () => unknown[];
                method_1873: (arg0: { method_1329: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                method_1347: () => unknown;
                method_1986: () => unknown;
                method_1983: () => unknown;
                method_1878: (arg0: number) => unknown;
                method_1879: () => unknown;
                method_1807: () => unknown;
                method_1808: () => unknown;
                method_1881: () => unknown;
                method_1882: () => unknown;
                method_1883: () => unknown;
                method_1884: () => unknown;
                method_1885: () => unknown;
                method_1886: () => unknown;
                method_1887: () => unknown;
                method_1888: () => unknown;
                method_1889: () => unknown;
                method_1890: () => unknown[];
                method_1896: () => unknown;
                method_1897: () => unknown;
                method_1891: () => unknown;
                method_1892: () => unknown;
                method_1893: () => unknown;
                method_1894: () => unknown;
                method_1895: () => unknown;
            };
            angle: unknown;
            x: number;
            field_1636: number;
            level: number;
            field_2116: number;
            field_2934: unknown;
            field_2112: number;
            field_2117: unknown;
            field_2137: unknown;
            field_2123: unknown;
            field_2124: unknown;
        };
        field_2940: {
            renderModel: {
                method_987: () => unknown;
                method_976: () => { method_924: unknown };
                method_201: (arg0: {
                    method_179: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    method_188: unknown;
                    method_178: unknown;
                    method_636: unknown;
                    method_641: unknown;
                }) => void;
            };
        };
        height: number;
        field_2118: unknown;
        contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
    }[];
    // 855 obf: bootstrap.bpa._cui
    squareX: number;
    // 855 obf: bootstrap.bpa._cuj
    squareZ: number;
    // 855 obf: bootstrap.bpa._nqy
    field_2941: boolean;
    // 855 obf: bootstrap.bpa._nqz
    field_2942: Packet | undefined;

    // 855 obf: bootstrap.bpa.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._fut
            method_1814: () => {
                method_1330: () => unknown;
                method_1328: () => { method_1329: (arg0: unknown, arg1: unknown) => unknown };
                method_1900: (arg0: CoordFine, arg1: { method_2599: unknown }[], arg2: boolean) => number;
            };

            // 855 obf: bootstrap._iuh
            method_2600: () => number;

            // 855 obf: bootstrap._iui
            method_2601: () => number;

            // 855 obf: bootstrap._fue
            method_1336: () => { method_1022: (arg0: GraphNode) => void };

            // 855 obf: bootstrap._iwi
            method_1902: (arg0: unknown) => unknown;
        },
        arg4: {
            field_2939: {
                field_2094: {
                    method_358: () => number;
                    method_1802: (arg0?: unknown) => unknown;
                    method_1803: (arg0?: unknown) => unknown;
                    method_1871: (arg0: number, arg1: boolean) => unknown;
                    method_1880: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_1873: (arg0: { method_1329: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                    method_1347: () => unknown;
                    method_1986: () => unknown;
                    method_1983: () => unknown;
                    method_1878: (arg0: number) => unknown;
                    method_1879: () => unknown;
                    method_1807: () => unknown;
                    method_1808: () => unknown;
                    method_1881: () => unknown;
                    method_1882: () => unknown;
                    method_1883: () => unknown;
                    method_1884: () => unknown;
                    method_1885: () => unknown;
                    method_1886: () => unknown;
                    method_1887: () => unknown;
                    method_1888: () => unknown;
                    method_1889: () => unknown;
                    method_1890: () => unknown[];
                    method_1896: () => unknown;
                    method_1897: () => unknown;
                    method_1891: () => unknown;
                    method_1892: () => unknown;
                    method_1893: () => unknown;
                    method_1894: () => unknown;
                    method_1895: () => unknown;
                };
                angle: unknown;
                x: number;
                field_1636: number;
                level: number;
                field_2116: number;
                field_2934: unknown;
                field_2112: number;
                field_2117: unknown;
                field_2137: unknown;
                field_2123: unknown;
                field_2124: unknown;
            };
            field_2940: {
                renderModel: {
                    method_987: () => unknown;
                    method_976: () => { method_924: unknown };
                    method_201: (arg0: {
                        method_179: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        method_188: unknown;
                        method_178: unknown;
                        method_636: unknown;
                        method_641: unknown;
                    }) => void;
                };
            };
            height: number;
            field_2118: unknown;
            contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1351 ');
        }
        super(class_106.field_2065, AssetWorkerMessage2.field_2065, arg0);
        this.field_2103 = arg1;
        this.field_129 = arg2;
        this.field_2937 = arg3;
        this.field_2938 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_2941 = arg7;
        this.field_2942 = undefined;
    }

    // 855 obf: bootstrap.bpa._nrb
    method_2602(): Packet | undefined {
        return this.field_2942;
    }

    // 855 obf: bootstrap.bpa._dpb
    method_1804(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 855 obf: bootstrap.bpa._dpd
    method_1954(arg0: {
        // 855 obf: bootstrap._ghr
        method_179: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdf
        getPos: () => number;

        // 855 obf: bootstrap._jde
        setPos: (arg0: number) => void;

        // 855 obf: bootstrap._jdn
        method_188: (arg0: number) => void;

        // 855 obf: bootstrap._ghs
        method_178: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdl
        method_636: (arg0: unknown) => void;

        // 855 obf: bootstrap._jdw
        method_641: (arg0: unknown) => void;
    }): void {
        arg0.method_179(this.field_2103);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_2937.method_1814();
        const var6 = var5.method_1330();
        const var7 = var5.method_1328();
        for (let var8 = 0; var8 < this.field_2938.length; var8++) {
            const var9 = this.field_2938[var8];
            const var10 = var9.field_2939;
            if (var9.field_2940 === undefined || var9.field_2940.renderModel === undefined) {
                continue;
            }
            if (var9.field_2940.renderModel.method_987()) {
                continue;
            }
            const var11 = (var10.field_2094.method_1802(var10.angle) as number) * MapConstants.field_1418;
            const var12 = (var10.field_2094.method_1803(var10.angle) as number) * MapConstants.field_1418;
            const var13 = this.squareX * MapConstants.field_1430 + var10.x * MapConstants.field_1418 + var11 / 2;
            const var14 = this.squareZ * MapConstants.field_1430 + var10.field_1636 * MapConstants.field_1418 + var12 / 2;
            const var15 = this.squareX * MapConstants.field_1429 + var10.x;
            const var16 = this.squareZ * MapConstants.field_1429 + var10.field_1636;
            let var17 = var10.level;
            if (var7.method_1329(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.field_2094.method_1871(var10.field_2116, !var10.field_2934)) {
                const var19 = var10.field_2094.method_1880(var10.field_2116);
                var18 = var19 === 0 ? (var9.field_2940.renderModel.method_976().method_924 as () => number[])()[1] : var19;
            }
            arg0.method_188(var10.field_2112);
            arg0.method_179(var10.level);
            arg0.method_179(var17);
            arg0.method_179(var10.x - this.field_2937.method_2600());
            arg0.method_179(var10.field_1636 - this.field_2937.method_2601());
            const var20 = var10.field_2094.getOffset();
            arg0.method_178(
                (var10.x - this.field_2937.method_2600()) * MapConstants.field_1418 +
                    var11 / 2 +
                    ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.method_178(var9.height);
            arg0.method_178(var20 === null ? 0 : var20[1]);
            arg0.method_178(
                (var10.field_1636 - this.field_2937.method_2601()) * MapConstants.field_1418 +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.method_178(var15);
            arg0.method_178(var16);
            arg0.method_636(var13);
            arg0.method_636(var14);
            arg0.method_178(var11);
            arg0.method_178(var12);
            arg0.method_178(var18);
            arg0.method_179(var10.field_2116);
            arg0.method_179(var10.angle);
            arg0.method_179(var10.field_2934 ? 1 : 0);
            const var21 = var10.field_2094.method_1873(var7, var10.level, var15, var16, var10.angle);
            arg0.method_179(var21 ?? -1);
            arg0.method_179(var10.field_2094.method_1347() || var10.field_2094.method_1986() ? 1 : 0);
            arg0.method_179(var10.field_2094.method_1983() ? 1 : 0);
            arg0.method_179(var10.field_2094.method_1878(var10.field_2116) ? 1 : 0);
            arg0.method_179(var10.field_2117 ? 1 : 0);
            arg0.method_179(var10.field_2094.method_1879() ? 1 : 0);
            arg0.method_179(var10.field_2137);
            arg0.method_179(var10.field_2094.method_1807());
            arg0.method_178(var10.field_2094.method_1808());
            arg0.method_179(var9.field_2118 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.method_179(1);
                    arg0.method_179(var22.floorHeights.length);
                    arg0.method_179(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.method_178(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.method_179(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.method_179(1);
                    arg0.method_179(var22.ceilingHeights.length);
                    arg0.method_179(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.method_178(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.method_179(0);
                }
            } else {
                arg0.method_178(0);
            }
            arg0.method_178(var10.field_2123);
            arg0.method_179(var10.field_2124 ? 1 : 0);
            field_5899.level = var10.level;
            field_5899.field_1638[0] = var13;
            field_5899.field_1638[1] = var9.height;
            field_5899.field_1638[2] = var14;
            let var27 = var5.method_1900(field_5899, field_5900, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.method_179(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.method_178(field_5900[var28].method_2599());
            }
            arg0.method_178(var10.field_2094.method_1802());
            arg0.method_178(var10.field_2094.method_1803());
            arg0.method_178(var10.field_2094.method_1881());
            arg0.method_179(var10.field_2094.method_1882());
            arg0.method_178(var10.field_2094.method_1883());
            arg0.method_178(var10.field_2094.method_1884());
            arg0.method_178(var10.field_2094.method_1885());
            arg0.method_179(var10.field_2094.method_1886());
            arg0.method_178(var10.field_2094.method_1887());
            arg0.method_178(var10.field_2094.method_1888());
            arg0.method_641(var10.field_2094.method_1889());
            const var29 = var10.field_2094.method_1890();
            if (var29 !== undefined) {
                arg0.method_179(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.method_178(var29[var30]);
                }
                arg0.method_636(var10.field_2094.method_1896());
                arg0.method_636(var10.field_2094.method_1897());
                arg0.method_179(var10.field_2094.method_1891());
                arg0.method_179(var10.field_2094.method_1892());
                arg0.method_178(var10.field_2094.method_1893());
                arg0.method_178(var10.field_2094.method_1894());
                arg0.method_641(var10.field_2094.method_1895());
            } else {
                arg0.method_179(0);
            }
            const var31 = var10.field_2116 | ((var10.field_2117 ? 1 : 0) << 8) | (var10.field_2112 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_987: () => unknown;
                            method_976: () => { method_924: unknown };
                            method_201: (arg0: {
                                method_179: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                method_188: unknown;
                                method_178: unknown;
                                method_636: unknown;
                                method_641: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_2940.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.method_178(var1);
        arg0.setPos(var32);
        arg0.method_178(var3);
        for (const var33 in var2) {
            (arg0.method_188 as ((arg0: string) => void) & typeof arg0.method_188)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            method_201: (arg0: {
                                // 855 obf: bootstrap._ghr
                                method_179: (arg0: unknown) => void;

                                // 855 obf: bootstrap._jdf
                                getPos: () => number;

                                // 855 obf: bootstrap._jde
                                setPos: (arg0: number) => void;

                                // 855 obf: bootstrap._jdn
                                method_188: (arg0: number) => void;

                                // 855 obf: bootstrap._ghs
                                method_178: (arg0: unknown) => void;

                                // 855 obf: bootstrap._jdl
                                method_636: (arg0: unknown) => void;

                                // 855 obf: bootstrap._jdw
                                method_641: (arg0: unknown) => void;
                            }) => void;
                        }
                    >
            )[var33].method_201(arg0);
        }
    }

    // 855 obf: bootstrap.bpa._dpf
    method_1960(arg0: Packet): BuildCombinedLocationWorker {
        this.method_1954(
            arg0 as {
                // 855 obf: bootstrap._ghr
                method_179: (arg0: unknown) => void;

                // 855 obf: bootstrap._jdf
                getPos: () => number;

                // 855 obf: bootstrap._jde
                setPos: (arg0: number) => void;

                // 855 obf: bootstrap._jdn
                method_188: (arg0: number) => void;

                // 855 obf: bootstrap._ghs
                method_178: (arg0: unknown) => void;

                // 855 obf: bootstrap._jdl
                method_636: (arg0: unknown) => void;

                // 855 obf: bootstrap._jdw
                method_641: (arg0: unknown) => void;
            }
        );
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 855 obf: bootstrap.bpa._dph
    method_1961(arg0: Packet | undefined, arg1: number): { field_2935: CombinedLocation[]; field_2936: Location[] } {
        let var1: ModelRT7;

        if (this.field_2941) {
            this.field_2942 = Packet(arg1);
            arg0!.method_664(this.field_2942.getData(), 0, arg1);
            arg0 = this.field_2942;
            arg0.setPos(0);
        }

        const var3 = this.field_2937.method_1814();
        const var4 = var3.method_1330();
        const var5 = new Array<CombinedLocation>(arg0!.method_142());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.method_142();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.method_142();
            }
            const var14 = arg0!.method_142();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_2902: number }).field_2902 = arg0!.method_142();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_2907: Float32Array<ArrayBufferLike> }).field_2907 = var18;
                (var17 as typeof var17 & { field_2918: number }).field_2918 = arg0!.method_142();
                (var17 as typeof var17 & { field_2919: number }).field_2919 = arg0!.method_142();
                (var17 as typeof var17 & { field_2903: number }).field_2903 = arg0!.method_142();
                (var17 as typeof var17 & { field_2905: number }).field_2905 = arg0!.method_142();
                (var17 as typeof var17 & { field_2906: number }).field_2906 = arg0!.method_142();
                (var17 as typeof var17 & { field_2904: number }).field_2904 = arg0!.g1();
                (var17 as typeof var17 & { field_2908: number }).field_2908 = arg0!.g1();
                (var17 as typeof var17 & { field_2909: number }).field_2909 = arg0!.method_142();
                (var17 as typeof var17 & { field_2910: number }).field_2910 = arg0!.method_142();
                (var17 as typeof var17 & { field_2911: number }).field_2911 = arg0!.method_144();
            }
            const var19 = arg0!.method_142();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.method_142();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_2907: Float32Array<ArrayBufferLike> }).field_2907 = var25;
                (var22 as typeof var22 & { field_2918: number }).field_2918 = arg0!.method_142();
                (var22 as typeof var22 & { field_2919: number }).field_2919 = arg0!.method_142();
                (var22 as typeof var22 & { field_2903: number }).field_2903 = arg0!.method_142();
                (var22 as typeof var22 & { field_2905: number }).field_2905 = arg0!.method_142();
                (var22 as typeof var22 & { field_2906: number }).field_2906 = arg0!.method_142();
                (var22 as typeof var22 & { field_2904: number }).field_2904 = arg0!.g1();
                (var22 as typeof var22 & { field_2908: number }).field_2908 = arg0!.g1();
                (var22 as typeof var22 & { field_2909: number }).field_2909 = arg0!.method_142();
                (var22 as typeof var22 & { field_2910: number }).field_2910 = arg0!.method_142();
                (var22 as typeof var22 & { field_2911: number }).field_2911 = arg0!.method_144();
            }
            const var26 = arg0!.method_142();
            const var27 = new Array<{ field_2278: unknown; field_2112: number; field_2094: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { field_2278: boolean; field_2112: number; field_2094: unknown });
                (var29 as typeof var29 & { field_1036: number }).field_1036 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.method_145();
                (var29 as typeof var29 & { field_2893: number }).field_2893 = arg0!.g1();
                (var29 as typeof var29 & { field_2101: number }).field_2101 = arg0!.method_145();
                if ((var29 as typeof var29 & { field_2101: number }).field_2101 === -1) {
                    (var29 as typeof var29 & { field_2101: unknown }).field_2101 = undefined;
                }
                const var30 = arg0!.method_142();
                const var31 = arg0!.method_142();
                const var32 = arg0!.method_142();
                (var29 as typeof var29 & { field_1000: unknown }).field_1000 = AABB({ field_870: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.method_142();
                var33[1] = arg0!.method_142();
                var33[2] = arg0!.method_142();
                (var29 as typeof var29 & { field_2894: Float32Array<ArrayBuffer> }).field_2894 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.field_2278 = arg0!.g1() === 1;
                if (var29.field_2278) {
                    var29.field_2112 = arg0!.g4();
                    (var29 as typeof var29 & { field_2895: number }).field_2895 = var31;
                    (var29 as typeof var29 & { field_2896: number }).field_2896 = var32;
                    (var29 as typeof var29 & { field_2116: number }).field_2116 = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_2115: boolean }).field_2115 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_2888: number }).field_2888 = var30;
                }
                (var29 as typeof var29 & { field_2892: boolean }).field_2892 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_1908: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_1908((var29 as typeof var29 & { field_2893: unknown }).field_2893, var31, var32, var34, var35, var30);
                }
            }
            _nsl: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.field_2278) {
                    const var38 = var37.field_2112;
                    for (let var39 = 0; var39 < this.field_2938.length; var39++) {
                        if (this.field_2938[var39].field_2939.field_2094.method_358() === var38) {
                            var37.field_2094 = this.field_2938[var39].field_2939.field_2094;
                            continue _nsl;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_2937.method_1336().method_1022(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_129,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_2941
            );
            var5[var6] = new (
                CombinedLocation as (new (
                    arg0: unknown,
                    arg1: typeof var40,
                    arg2: unknown,
                    arg3: typeof var3,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: boolean,
                    arg8: typeof var1,
                    arg9: typeof var15,
                    arg10: typeof var20,
                    arg11: unknown,
                    arg12: unknown,
                    arg13: typeof var27
                ) => CombinedLocation) &
                    typeof CombinedLocation
            )(
                this.field_129,
                var40,
                this.field_2937,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_2603: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_2603(var12),
                this.field_2937.method_1902(var40.method_1335()),
                var27
            );
            var40.method_2190(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.method_142());

        const var2: {
            // 855 obf: bootstrap.bpa._iue
            field_2935: CombinedLocation[];
            // 855 obf: bootstrap.bpa._nsm
            field_2936: Location[];
        } = {
            field_2935: var5,
            field_2936: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.method_145();
            let var44: number | undefined = arg0!.method_145();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.method_142();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.method_142();
            const var53 = arg0!.method_142();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.method_142();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_129,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_2941
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_2937,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.field_1429 - this.field_2937.method_2600(),
                var53 - this.squareZ * MapConstants.field_1429 - this.field_2937.method_2601(),
                var44,
                (var3 as typeof var3 & { method_2603: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_2603(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1819(LODLevel.field_821);
            var59.method_1857(var54);
            var58.method_2190(var59);
        }
        return var2;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
