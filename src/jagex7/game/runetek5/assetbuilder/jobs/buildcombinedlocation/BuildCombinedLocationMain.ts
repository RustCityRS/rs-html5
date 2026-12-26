import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../../math/primitives/AABB';
import { class_139 } from '../../../../../unidentified/class_139';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { LODLevel } from '../../../lod/LODLevel';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';

// 822 obf: bootstrap.bei.b
const field_5505 = CoordFine();
// 822 obf: bootstrap.bei.c
const field_5506 = new Array<{ method_2072: () => unknown }>(PointLightConstants.field_403);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1989' | 'method_2048' | 'method_2049' | 'method_2050'> = AssetJob2;
// 822 obf: bootstrap.bei
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 822 obf: bootstrap.bei._fvl
    field_1619: unknown;
    // 822 obf: bootstrap.bei._bi
    field_236: unknown;
    // 822 obf: bootstrap.bei._nlx
    field_2163: {
        method_1634: () => {
            method_1674: () => unknown;
            method_1672: () => { method_1673: (arg0: number, arg1: number) => unknown };
            method_1827: (arg0: CoordFine, arg1: { method_2072: unknown }[], arg2: boolean) => number;
        };
        method_2073: () => number;
        method_2074: () => number;
        method_1355: () => { method_1237: (arg0: GraphNode) => void };
        method_2035: (arg0: Float32Array) => unknown;
    };
    // 822 obf: bootstrap.bei._nlz
    field_2164: {
        field_2165: {
            field_1870: {
                method_681: () => number;
                method_1970: (arg0?: unknown) => unknown;
                method_1971: (arg0?: unknown) => unknown;
                method_1969: (arg0: number, arg1: boolean) => unknown;
                method_2016: (arg0: number) => number;
                getOffset: () => unknown[];
                method_2009: (arg0: { method_1673: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                method_2006: () => unknown;
                method_2076: () => unknown;
                method_2014: (arg0: number) => unknown;
                method_2015: () => unknown;
                method_1992: () => unknown;
                method_1993: () => unknown;
                method_2017: () => unknown;
                method_2018: () => unknown;
                method_2019: () => unknown;
                method_2020: () => unknown;
                method_2021: () => unknown;
                method_2022: () => unknown;
                method_2023: () => unknown;
                method_2024: () => unknown;
                method_2025: () => unknown;
                method_2026: () => unknown[];
                method_2032: () => unknown;
                method_2033: () => unknown;
                method_2027: () => unknown;
                method_2028: () => unknown;
                method_2029: () => unknown;
                method_2030: () => unknown;
                method_2031: () => unknown;
            };
            angle: unknown;
            x: number;
            field_1519: number;
            level: number;
            field_1871: number;
            field_2159: unknown;
            field_1857: number;
            field_2049: unknown;
            field_2064: unknown;
            field_2054: unknown;
            field_2055: unknown;
        };
        field_2166: {
            renderModel: {
                method_950: () => unknown;
                method_939: () => { method_620: unknown };
                method_117: (arg0: {
                    method_119: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    method_120: unknown;
                    method_118: unknown;
                    method_819: unknown;
                    method_621: unknown;
                }) => void;
            };
        };
        height: number;
        field_2050: unknown;
        contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
    }[];
    // 822 obf: bootstrap.bei._cuk
    squareX: number;
    // 822 obf: bootstrap.bei._cul
    squareZ: number;
    // 822 obf: bootstrap.bei._nma
    field_2167: boolean;
    // 822 obf: bootstrap.bei._nmb
    field_2168: Packet | undefined;

    // 822 obf: bootstrap.bei.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._fwk
            method_1634: () => {
                method_1674: () => unknown;
                method_1672: () => { method_1673: (arg0: unknown, arg1: unknown) => unknown };
                method_1827: (arg0: CoordFine, arg1: { method_2072: unknown }[], arg2: boolean) => number;
            };

            // 822 obf: bootstrap._iqr
            method_2073: () => number;

            // 822 obf: bootstrap._iqs
            method_2074: () => number;

            // 822 obf: bootstrap._fvx
            method_1355: () => { method_1237: (arg0: GraphNode) => void };

            // 822 obf: bootstrap._ist
            method_2035: (arg0: unknown) => unknown;
        },
        arg4: {
            field_2165: {
                field_1870: {
                    method_681: () => number;
                    method_1970: (arg0?: unknown) => unknown;
                    method_1971: (arg0?: unknown) => unknown;
                    method_1969: (arg0: number, arg1: boolean) => unknown;
                    method_2016: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_2009: (arg0: { method_1673: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                    method_2006: () => unknown;
                    method_2076: () => unknown;
                    method_2014: (arg0: number) => unknown;
                    method_2015: () => unknown;
                    method_1992: () => unknown;
                    method_1993: () => unknown;
                    method_2017: () => unknown;
                    method_2018: () => unknown;
                    method_2019: () => unknown;
                    method_2020: () => unknown;
                    method_2021: () => unknown;
                    method_2022: () => unknown;
                    method_2023: () => unknown;
                    method_2024: () => unknown;
                    method_2025: () => unknown;
                    method_2026: () => unknown[];
                    method_2032: () => unknown;
                    method_2033: () => unknown;
                    method_2027: () => unknown;
                    method_2028: () => unknown;
                    method_2029: () => unknown;
                    method_2030: () => unknown;
                    method_2031: () => unknown;
                };
                angle: unknown;
                x: number;
                field_1519: number;
                level: number;
                field_1871: number;
                field_2159: unknown;
                field_1857: number;
                field_2049: unknown;
                field_2064: unknown;
                field_2054: unknown;
                field_2055: unknown;
            };
            field_2166: {
                renderModel: {
                    method_950: () => unknown;
                    method_939: () => { method_620: unknown };
                    method_117: (arg0: {
                        method_119: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        method_120: unknown;
                        method_118: unknown;
                        method_819: unknown;
                        method_621: unknown;
                    }) => void;
                };
            };
            height: number;
            field_2050: unknown;
            contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1295 ');
        }
        super(class_139.field_1863, AssetWorkerMessage2.field_1863, arg0);
        this.field_1619 = arg1;
        this.field_236 = arg2;
        this.field_2163 = arg3;
        this.field_2164 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_2167 = arg7;
        this.field_2168 = undefined;
    }

    // 822 obf: bootstrap.bei._nmc
    method_2075(): Packet | undefined {
        return this.field_2168;
    }

    // 822 obf: bootstrap.bei._dry
    method_1989(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 822 obf: bootstrap.bei._drz
    method_2048(arg0: {
        // 822 obf: bootstrap._giw
        method_119: (arg0: unknown) => void;

        // 822 obf: bootstrap._izp
        getPos: () => number;

        // 822 obf: bootstrap._izn
        setPos: (arg0: number) => void;

        // 822 obf: bootstrap._izy
        method_120: (arg0: number) => void;

        // 822 obf: bootstrap._giy
        method_118: (arg0: unknown) => void;

        // 822 obf: bootstrap._izx
        method_819: (arg0: unknown) => void;

        // 822 obf: bootstrap._jad
        method_621: (arg0: unknown) => void;
    }): void {
        arg0.method_119(this.field_1619);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_2163.method_1634();
        const var6 = var5.method_1674();
        const var7 = var5.method_1672();
        for (let var8 = 0; var8 < this.field_2164.length; var8++) {
            const var9 = this.field_2164[var8];
            const var10 = var9.field_2165;
            if (var9.field_2166 === undefined || var9.field_2166.renderModel === undefined) {
                continue;
            }
            if (var9.field_2166.renderModel.method_950()) {
                continue;
            }
            const var11 = (var10.field_1870.method_1970(var10.angle) as number) * MapConstants.field_1133;
            const var12 = (var10.field_1870.method_1971(var10.angle) as number) * MapConstants.field_1133;
            const var13 = this.squareX * MapConstants.field_1145 + var10.x * MapConstants.field_1133 + var11 / 2;
            const var14 = this.squareZ * MapConstants.field_1145 + var10.field_1519 * MapConstants.field_1133 + var12 / 2;
            const var15 = this.squareX * MapConstants.field_1144 + var10.x;
            const var16 = this.squareZ * MapConstants.field_1144 + var10.field_1519;
            let var17 = var10.level;
            if (var7.method_1673(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.field_1870.method_1969(var10.field_1871, !var10.field_2159)) {
                const var19 = var10.field_1870.method_2016(var10.field_1871);
                var18 = var19 === 0 ? (var9.field_2166.renderModel.method_939().method_620 as () => number[])()[1] : var19;
            }
            arg0.method_120(var10.field_1857);
            arg0.method_119(var10.level);
            arg0.method_119(var17);
            arg0.method_119(var10.x - this.field_2163.method_2073());
            arg0.method_119(var10.field_1519 - this.field_2163.method_2074());
            const var20 = var10.field_1870.getOffset();
            arg0.method_118(
                (var10.x - this.field_2163.method_2073()) * MapConstants.field_1133 +
                    var11 / 2 +
                    ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.method_118(var9.height);
            arg0.method_118(var20 === null ? 0 : var20[1]);
            arg0.method_118(
                (var10.field_1519 - this.field_2163.method_2074()) * MapConstants.field_1133 +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.method_118(var15);
            arg0.method_118(var16);
            arg0.method_819(var13);
            arg0.method_819(var14);
            arg0.method_118(var11);
            arg0.method_118(var12);
            arg0.method_118(var18);
            arg0.method_119(var10.field_1871);
            arg0.method_119(var10.angle);
            arg0.method_119(var10.field_2159 ? 1 : 0);
            const var21 = var10.field_1870.method_2009(var7, var10.level, var15, var16, var10.angle);
            arg0.method_119(var21 ?? -1);
            arg0.method_119(var10.field_1870.method_2006() ? 1 : 0);
            arg0.method_119(var10.field_1870.method_2076() ? 1 : 0);
            arg0.method_119(var10.field_1870.method_2014(var10.field_1871) ? 1 : 0);
            arg0.method_119(var10.field_2049 ? 1 : 0);
            arg0.method_119(var10.field_1870.method_2015() ? 1 : 0);
            arg0.method_119(var10.field_2064);
            arg0.method_119(var10.field_1870.method_1992());
            arg0.method_118(var10.field_1870.method_1993());
            arg0.method_119(var9.field_2050 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.method_119(1);
                    arg0.method_119(var22.floorHeights.length);
                    arg0.method_119(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.method_118(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.method_119(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.method_119(1);
                    arg0.method_119(var22.ceilingHeights.length);
                    arg0.method_119(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.method_118(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.method_119(0);
                }
            } else {
                arg0.method_118(0);
            }
            arg0.method_118(var10.field_2054);
            arg0.method_119(var10.field_2055 ? 1 : 0);
            field_5505.level = var10.level;
            field_5505.field_1460[0] = var13;
            field_5505.field_1460[1] = var9.height;
            field_5505.field_1460[2] = var14;
            let var27 = var5.method_1827(field_5505, field_5506, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.method_119(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.method_118(field_5506[var28].method_2072());
            }
            arg0.method_118(var10.field_1870.method_1970());
            arg0.method_118(var10.field_1870.method_1971());
            arg0.method_118(var10.field_1870.method_2017());
            arg0.method_119(var10.field_1870.method_2018());
            arg0.method_118(var10.field_1870.method_2019());
            arg0.method_118(var10.field_1870.method_2020());
            arg0.method_118(var10.field_1870.method_2021());
            arg0.method_119(var10.field_1870.method_2022());
            arg0.method_118(var10.field_1870.method_2023());
            arg0.method_118(var10.field_1870.method_2024());
            arg0.method_621(var10.field_1870.method_2025());
            const var29 = var10.field_1870.method_2026();
            if (var29 !== undefined) {
                arg0.method_119(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.method_118(var29[var30]);
                }
                arg0.method_819(var10.field_1870.method_2032());
                arg0.method_819(var10.field_1870.method_2033());
                arg0.method_119(var10.field_1870.method_2027());
                arg0.method_119(var10.field_1870.method_2028());
                arg0.method_118(var10.field_1870.method_2029());
                arg0.method_118(var10.field_1870.method_2030());
                arg0.method_621(var10.field_1870.method_2031());
            } else {
                arg0.method_119(0);
            }
            const var31 = var10.field_1871 | ((var10.field_2049 ? 1 : 0) << 8) | (var10.field_1857 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_950: () => unknown;
                            method_939: () => { method_620: unknown };
                            method_117: (arg0: {
                                method_119: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                method_120: unknown;
                                method_118: unknown;
                                method_819: unknown;
                                method_621: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_2166.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.method_118(var1);
        arg0.setPos(var32);
        arg0.method_118(var3);
        for (const var33 in var2) {
            (arg0.method_120 as ((arg0: string) => void) & typeof arg0.method_120)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            method_117: (arg0: {
                                // 822 obf: bootstrap._giw
                                method_119: (arg0: unknown) => void;

                                // 822 obf: bootstrap._izp
                                getPos: () => number;

                                // 822 obf: bootstrap._izn
                                setPos: (arg0: number) => void;

                                // 822 obf: bootstrap._izy
                                method_120: (arg0: number) => void;

                                // 822 obf: bootstrap._giy
                                method_118: (arg0: unknown) => void;

                                // 822 obf: bootstrap._izx
                                method_819: (arg0: unknown) => void;

                                // 822 obf: bootstrap._jad
                                method_621: (arg0: unknown) => void;
                            }) => void;
                        }
                    >
            )[var33].method_117(arg0);
        }
    }

    // 822 obf: bootstrap.bei._dsa
    method_2049(arg0: Packet): BuildCombinedLocationWorker {
        this.method_2048(
            arg0 as {
                // 822 obf: bootstrap._giw
                method_119: (arg0: unknown) => void;

                // 822 obf: bootstrap._izp
                getPos: () => number;

                // 822 obf: bootstrap._izn
                setPos: (arg0: number) => void;

                // 822 obf: bootstrap._izy
                method_120: (arg0: number) => void;

                // 822 obf: bootstrap._giy
                method_118: (arg0: unknown) => void;

                // 822 obf: bootstrap._izx
                method_819: (arg0: unknown) => void;

                // 822 obf: bootstrap._jad
                method_621: (arg0: unknown) => void;
            }
        );
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 822 obf: bootstrap.bei._dsc
    method_2050(arg0: Packet | undefined, arg1: number): { field_2161: CombinedLocation[]; field_2162: Location[] } {
        let var1: ModelRT7;

        if (this.field_2167) {
            this.field_2168 = new Packet(arg1);
            arg0!.method_584(this.field_2168.getData(), 0, arg1);
            arg0 = this.field_2168;
            arg0.setPos(0);
        }

        const var3 = this.field_2163.method_1634();
        const var4 = var3.method_1674();
        const var5 = new Array<CombinedLocation>(arg0!.method_116());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.method_116();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.method_116();
            }
            const var14 = arg0!.method_116();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_2115: number }).field_2115 = arg0!.method_116();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_2120: Float32Array<ArrayBufferLike> }).field_2120 = var18;
                (var17 as typeof var17 & { field_2132: number }).field_2132 = arg0!.method_116();
                (var17 as typeof var17 & { field_2133: number }).field_2133 = arg0!.method_116();
                (var17 as typeof var17 & { field_2116: number }).field_2116 = arg0!.method_116();
                (var17 as typeof var17 & { field_2118: number }).field_2118 = arg0!.method_116();
                (var17 as typeof var17 & { field_2119: number }).field_2119 = arg0!.method_116();
                (var17 as typeof var17 & { field_2117: number }).field_2117 = arg0!.g1();
                (var17 as typeof var17 & { field_2121: number }).field_2121 = arg0!.g1();
                (var17 as typeof var17 & { field_2122: number }).field_2122 = arg0!.method_116();
                (var17 as typeof var17 & { field_2123: number }).field_2123 = arg0!.method_116();
                (var17 as typeof var17 & { field_2124: number }).field_2124 = arg0!.method_130();
            }
            const var19 = arg0!.method_116();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.method_116();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_2120: Float32Array<ArrayBufferLike> }).field_2120 = var25;
                (var22 as typeof var22 & { field_2132: number }).field_2132 = arg0!.method_116();
                (var22 as typeof var22 & { field_2133: number }).field_2133 = arg0!.method_116();
                (var22 as typeof var22 & { field_2116: number }).field_2116 = arg0!.method_116();
                (var22 as typeof var22 & { field_2118: number }).field_2118 = arg0!.method_116();
                (var22 as typeof var22 & { field_2119: number }).field_2119 = arg0!.method_116();
                (var22 as typeof var22 & { field_2117: number }).field_2117 = arg0!.g1();
                (var22 as typeof var22 & { field_2121: number }).field_2121 = arg0!.g1();
                (var22 as typeof var22 & { field_2122: number }).field_2122 = arg0!.method_116();
                (var22 as typeof var22 & { field_2123: number }).field_2123 = arg0!.method_116();
                (var22 as typeof var22 & { field_2124: number }).field_2124 = arg0!.method_130();
            }
            const var26 = arg0!.method_116();
            const var27 = new Array<{ field_2106: unknown; field_1857: number; field_1870: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { field_2106: boolean; field_1857: number; field_1870: unknown });
                (var29 as typeof var29 & { field_988: number }).field_988 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.method_131();
                (var29 as typeof var29 & { field_2105: number }).field_2105 = arg0!.g1();
                (var29 as typeof var29 & { field_1617: number }).field_1617 = arg0!.method_131();
                if ((var29 as typeof var29 & { field_1617: number }).field_1617 === -1) {
                    (var29 as typeof var29 & { field_1617: unknown }).field_1617 = undefined;
                }
                const var30 = arg0!.method_116();
                const var31 = arg0!.method_116();
                const var32 = arg0!.method_116();
                (var29 as typeof var29 & { field_709: unknown }).field_709 = AABB({ field_678: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.method_116();
                var33[1] = arg0!.method_116();
                var33[2] = arg0!.method_116();
                (var29 as typeof var29 & { field_2107: Float32Array<ArrayBuffer> }).field_2107 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.field_2106 = arg0!.g1() === 1;
                if (var29.field_2106) {
                    var29.field_1857 = arg0!.g4();
                    (var29 as typeof var29 & { field_2108: number }).field_2108 = var31;
                    (var29 as typeof var29 & { field_2109: number }).field_2109 = var32;
                    (var29 as typeof var29 & { field_1871: number }).field_1871 = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_1872: boolean }).field_1872 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_1873: number }).field_1873 = var30;
                }
                (var29 as typeof var29 & { field_2104: boolean }).field_2104 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_1972: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_1972((var29 as typeof var29 & { field_2105: unknown }).field_2105, var31, var32, var34, var35, var30);
                }
            }
            _nnj: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.field_2106) {
                    const var38 = var37.field_1857;
                    for (let var39 = 0; var39 < this.field_2164.length; var39++) {
                        if (this.field_2164[var39].field_2165.field_1870.method_681() === var38) {
                            var37.field_1870 = this.field_2164[var39].field_2165.field_1870;
                            continue _nnj;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_2163.method_1355().method_1237(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_236,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_2167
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
                this.field_236,
                var40,
                this.field_2163,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_2077: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_2077(var12),
                this.field_2163.method_2035(var40.method_1671()),
                var27
            );
            var40.method_1872(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.method_116());

        const var2: {
            // 822 obf: bootstrap.bei._iqo
            field_2161: CombinedLocation[];
            // 822 obf: bootstrap.bei._nnl
            field_2162: Location[];
        } = {
            field_2161: var5,
            field_2162: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.method_131();
            let var44: number | undefined = arg0!.method_131();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.method_116();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.method_116();
            const var53 = arg0!.method_116();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.method_116();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_236,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_2167
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_2163,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.field_1144 - this.field_2163.method_2073(),
                var53 - this.squareZ * MapConstants.field_1144 - this.field_2163.method_2074(),
                var44,
                (var3 as typeof var3 & { method_2077: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_2077(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1639(LODLevel.field_395);
            var59.method_1997(var54);
            var58.method_1872(var59);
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
