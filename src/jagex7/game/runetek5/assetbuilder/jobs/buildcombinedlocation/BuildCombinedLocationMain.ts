import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../../math/primitives/AABB';
import { class_137 } from '../../../../../unidentified/class_137';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { LODLevel } from '../../../lod/LODLevel';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';

// 783 obf: bootstrap.ja.b
const field_5478 = CoordFine();
// 783 obf: bootstrap.ja.c
const field_5479 = new Array<{ method_2163: () => unknown }>(PointLightConstants.field_848);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1785' | 'method_2148' | 'method_2149' | 'method_2150'> = AssetJob2;
// 783 obf: bootstrap.ja
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 783 obf: bootstrap.ja._fpt
    field_1665: unknown;
    // 783 obf: bootstrap.ja._bh
    field_159: unknown;
    // 783 obf: bootstrap.ja._mwp
    field_2629: {
        method_1632: () => {
            method_1671: () => unknown;
            method_1669: () => { method_1670: (arg0: number, arg1: number) => unknown };
            method_2117: (arg0: CoordFine, arg1: { method_2163: unknown }[], arg2: boolean) => number;
        };
        method_2164: () => number;
        method_2165: () => number;
        method_1337: () => { method_1444: (arg0: GraphNode) => void };
        method_2118: (arg0: Float32Array) => unknown;
    };
    // 783 obf: bootstrap.ja._mwq
    field_2630: {
        field_2631: {
            field_2307: {
                method_1154: () => number;
                method_1965: (arg0?: unknown) => unknown;
                method_1966: (arg0?: unknown) => unknown;
                method_1964: (arg0: number, arg1: boolean) => unknown;
                method_2101: (arg0: number) => number;
                getOffset: () => unknown[];
                method_2096: (arg0: { method_1670: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                method_1864: () => unknown;
                method_2167: () => unknown;
                method_1851: (arg0: number) => unknown;
                method_2100: () => unknown;
                method_2084: () => unknown;
                method_2085: () => unknown;
                method_2102: () => unknown;
                method_2103: () => unknown;
                method_1876: () => unknown;
                method_1874: () => unknown;
                method_1875: () => unknown;
                method_2104: () => unknown;
                method_2105: () => unknown;
                method_2106: () => unknown;
                method_2107: () => unknown;
                method_2108: () => unknown[];
                method_2114: () => unknown;
                method_2115: () => unknown;
                method_2109: () => unknown;
                method_2110: () => unknown;
                method_2111: () => unknown;
                method_2112: () => unknown;
                method_2113: () => unknown;
            };
            angle: unknown;
            x: number;
            field_1784: number;
            level: number;
            field_2308: number;
            field_2625: unknown;
            field_2349: number;
            field_2564: unknown;
            field_2580: unknown;
            field_2569: unknown;
            field_2570: unknown;
        };
        field_2632: {
            renderModel: {
                method_1298: () => unknown;
                method_1287: () => { method_1243: unknown };
                method_798: (arg0: {
                    method_454: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    method_458: unknown;
                    method_456: unknown;
                    method_457: unknown;
                    method_463: unknown;
                }) => void;
            };
        };
        height: number;
        field_2565: unknown;
        contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
    }[];
    // 783 obf: bootstrap.ja._cst
    squareX: number;
    // 783 obf: bootstrap.ja._csu
    squareZ: number;
    // 783 obf: bootstrap.ja._mws
    field_2633: boolean;
    // 783 obf: bootstrap.ja._mwt
    field_2634: Packet | undefined;

    // 783 obf: bootstrap.ja.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._fqo
            method_1632: () => {
                method_1671: () => unknown;
                method_1669: () => { method_1670: (arg0: unknown, arg1: unknown) => unknown };
                method_2117: (arg0: CoordFine, arg1: { method_2163: unknown }[], arg2: boolean) => number;
            };

            // 783 obf: bootstrap._ijo
            method_2164: () => number;

            // 783 obf: bootstrap._ijp
            method_2165: () => number;

            // 783 obf: bootstrap._fqd
            method_1337: () => { method_1444: (arg0: GraphNode) => void };

            // 783 obf: bootstrap._ilq
            method_2118: (arg0: unknown) => unknown;
        },
        arg4: {
            field_2631: {
                field_2307: {
                    method_1154: () => number;
                    method_1965: (arg0?: unknown) => unknown;
                    method_1966: (arg0?: unknown) => unknown;
                    method_1964: (arg0: number, arg1: boolean) => unknown;
                    method_2101: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_2096: (arg0: { method_1670: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                    method_1864: () => unknown;
                    method_2167: () => unknown;
                    method_1851: (arg0: number) => unknown;
                    method_2100: () => unknown;
                    method_2084: () => unknown;
                    method_2085: () => unknown;
                    method_2102: () => unknown;
                    method_2103: () => unknown;
                    method_1876: () => unknown;
                    method_1874: () => unknown;
                    method_1875: () => unknown;
                    method_2104: () => unknown;
                    method_2105: () => unknown;
                    method_2106: () => unknown;
                    method_2107: () => unknown;
                    method_2108: () => unknown[];
                    method_2114: () => unknown;
                    method_2115: () => unknown;
                    method_2109: () => unknown;
                    method_2110: () => unknown;
                    method_2111: () => unknown;
                    method_2112: () => unknown;
                    method_2113: () => unknown;
                };
                angle: unknown;
                x: number;
                field_1784: number;
                level: number;
                field_2308: number;
                field_2625: unknown;
                field_2349: number;
                field_2564: unknown;
                field_2580: unknown;
                field_2569: unknown;
                field_2570: unknown;
            };
            field_2632: {
                renderModel: {
                    method_1298: () => unknown;
                    method_1287: () => { method_1243: unknown };
                    method_798: (arg0: {
                        method_454: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        method_458: unknown;
                        method_456: unknown;
                        method_457: unknown;
                        method_463: unknown;
                    }) => void;
                };
            };
            height: number;
            field_2565: unknown;
            contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1446 ');
        }
        super(class_137.field_1732, AssetWorkerMessage2.field_1732, arg0);
        this.field_1665 = arg1;
        this.field_159 = arg2;
        this.field_2629 = arg3;
        this.field_2630 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_2633 = arg7;
        this.field_2634 = undefined;
    }

    // 783 obf: bootstrap.ja._mwv
    method_2166(): Packet | undefined {
        return this.field_2634;
    }

    // 783 obf: bootstrap.ja._dpg
    method_1785(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 783 obf: bootstrap.ja._dpi
    method_2148(arg0: {
        // 783 obf: bootstrap._gby
        method_454: (arg0: unknown) => void;

        // 783 obf: bootstrap._isc
        getPos: () => number;

        // 783 obf: bootstrap._isb
        setPos: (arg0: number) => void;

        // 783 obf: bootstrap._isk
        method_458: (arg0: number) => void;

        // 783 obf: bootstrap._gbz
        method_456: (arg0: unknown) => void;

        // 783 obf: bootstrap._isi
        method_457: (arg0: unknown) => void;

        // 783 obf: bootstrap._isq
        method_463: (arg0: unknown) => void;
    }): void {
        arg0.method_454(this.field_1665);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_2629.method_1632();
        const var6 = var5.method_1671();
        const var7 = var5.method_1669();
        for (let var8 = 0; var8 < this.field_2630.length; var8++) {
            const var9 = this.field_2630[var8];
            const var10 = var9.field_2631;
            if (var9.field_2632 === undefined || var9.field_2632.renderModel === undefined) {
                continue;
            }
            if (var9.field_2632.renderModel.method_1298()) {
                continue;
            }
            const var11 = (var10.field_2307.method_1965(var10.angle) as number) * MapConstants.field_1586;
            const var12 = (var10.field_2307.method_1966(var10.angle) as number) * MapConstants.field_1586;
            const var13 = this.squareX * MapConstants.field_1598 + var10.x * MapConstants.field_1586 + var11 / 2;
            const var14 = this.squareZ * MapConstants.field_1598 + var10.field_1784 * MapConstants.field_1586 + var12 / 2;
            const var15 = this.squareX * MapConstants.field_1597 + var10.x;
            const var16 = this.squareZ * MapConstants.field_1597 + var10.field_1784;
            let var17 = var10.level;
            if (var7.method_1670(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.field_2307.method_1964(var10.field_2308, !var10.field_2625)) {
                const var19 = var10.field_2307.method_2101(var10.field_2308);
                var18 = var19 === 0 ? (var9.field_2632.renderModel.method_1287().method_1243 as () => number[])()[1] : var19;
            }
            arg0.method_458(var10.field_2349);
            arg0.method_454(var10.level);
            arg0.method_454(var17);
            arg0.method_454(var10.x - this.field_2629.method_2164());
            arg0.method_454(var10.field_1784 - this.field_2629.method_2165());
            const var20 = var10.field_2307.getOffset();
            arg0.method_456(
                (var10.x - this.field_2629.method_2164()) * MapConstants.field_1586 +
                    var11 / 2 +
                    ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.method_456(var9.height);
            arg0.method_456(var20 === null ? 0 : var20[1]);
            arg0.method_456(
                (var10.field_1784 - this.field_2629.method_2165()) * MapConstants.field_1586 +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.method_456(var15);
            arg0.method_456(var16);
            arg0.method_457(var13);
            arg0.method_457(var14);
            arg0.method_456(var11);
            arg0.method_456(var12);
            arg0.method_456(var18);
            arg0.method_454(var10.field_2308);
            arg0.method_454(var10.angle);
            arg0.method_454(var10.field_2625 ? 1 : 0);
            const var21 = var10.field_2307.method_2096(var7, var10.level, var15, var16, var10.angle);
            arg0.method_454(var21 ?? -1);
            arg0.method_454(var10.field_2307.method_1864() ? 1 : 0);
            arg0.method_454(var10.field_2307.method_2167() ? 1 : 0);
            arg0.method_454(var10.field_2307.method_1851(var10.field_2308) ? 1 : 0);
            arg0.method_454(var10.field_2564 ? 1 : 0);
            arg0.method_454(var10.field_2307.method_2100() ? 1 : 0);
            arg0.method_454(var10.field_2580);
            arg0.method_454(var10.field_2307.method_2084());
            arg0.method_456(var10.field_2307.method_2085());
            arg0.method_454(var9.field_2565 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.method_454(1);
                    arg0.method_454(var22.floorHeights.length);
                    arg0.method_454(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.method_456(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.method_454(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.method_454(1);
                    arg0.method_454(var22.ceilingHeights.length);
                    arg0.method_454(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.method_456(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.method_454(0);
                }
            } else {
                arg0.method_456(0);
            }
            arg0.method_456(var10.field_2569);
            arg0.method_454(var10.field_2570 ? 1 : 0);
            field_5478.level = var10.level;
            field_5478.field_1452[0] = var13;
            field_5478.field_1452[1] = var9.height;
            field_5478.field_1452[2] = var14;
            let var27 = var5.method_2117(field_5478, field_5479, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.method_454(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.method_456(field_5479[var28].method_2163());
            }
            arg0.method_456(var10.field_2307.method_1965());
            arg0.method_456(var10.field_2307.method_1966());
            arg0.method_456(var10.field_2307.method_2102());
            arg0.method_454(var10.field_2307.method_2103());
            arg0.method_456(var10.field_2307.method_1876());
            arg0.method_456(var10.field_2307.method_1874());
            arg0.method_456(var10.field_2307.method_1875());
            arg0.method_454(var10.field_2307.method_2104());
            arg0.method_456(var10.field_2307.method_2105());
            arg0.method_456(var10.field_2307.method_2106());
            arg0.method_463(var10.field_2307.method_2107());
            const var29 = var10.field_2307.method_2108();
            if (var29 !== undefined) {
                arg0.method_454(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.method_456(var29[var30]);
                }
                arg0.method_457(var10.field_2307.method_2114());
                arg0.method_457(var10.field_2307.method_2115());
                arg0.method_454(var10.field_2307.method_2109());
                arg0.method_454(var10.field_2307.method_2110());
                arg0.method_456(var10.field_2307.method_2111());
                arg0.method_456(var10.field_2307.method_2112());
                arg0.method_463(var10.field_2307.method_2113());
            } else {
                arg0.method_454(0);
            }
            const var31 = var10.field_2308 | ((var10.field_2564 ? 1 : 0) << 8) | (var10.field_2349 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_1298: () => unknown;
                            method_1287: () => { method_1243: unknown };
                            method_798: (arg0: {
                                method_454: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                method_458: unknown;
                                method_456: unknown;
                                method_457: unknown;
                                method_463: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_2632.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.method_456(var1);
        arg0.setPos(var32);
        arg0.method_456(var3);
        for (const var33 in var2) {
            (arg0.method_458 as ((arg0: string) => void) & typeof arg0.method_458)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            method_798: (arg0: {
                                // 783 obf: bootstrap._gby
                                method_454: (arg0: unknown) => void;

                                // 783 obf: bootstrap._isc
                                getPos: () => number;

                                // 783 obf: bootstrap._isb
                                setPos: (arg0: number) => void;

                                // 783 obf: bootstrap._isk
                                method_458: (arg0: number) => void;

                                // 783 obf: bootstrap._gbz
                                method_456: (arg0: unknown) => void;

                                // 783 obf: bootstrap._isi
                                method_457: (arg0: unknown) => void;

                                // 783 obf: bootstrap._isq
                                method_463: (arg0: unknown) => void;
                            }) => void;
                        }
                    >
            )[var33].method_798(arg0);
        }
    }

    // 783 obf: bootstrap.ja._dpj
    method_2149(arg0: Packet): BuildCombinedLocationWorker {
        this.method_2148(
            arg0 as {
                // 783 obf: bootstrap._gby
                method_454: (arg0: unknown) => void;

                // 783 obf: bootstrap._isc
                getPos: () => number;

                // 783 obf: bootstrap._isb
                setPos: (arg0: number) => void;

                // 783 obf: bootstrap._isk
                method_458: (arg0: number) => void;

                // 783 obf: bootstrap._gbz
                method_456: (arg0: unknown) => void;

                // 783 obf: bootstrap._isi
                method_457: (arg0: unknown) => void;

                // 783 obf: bootstrap._isq
                method_463: (arg0: unknown) => void;
            }
        );
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 783 obf: bootstrap.ja._dpk
    method_2150(arg0: Packet | undefined, arg1: number): { field_2627: CombinedLocation[]; field_2628: Location[] } {
        let var1: ModelRT7;

        if (this.field_2633) {
            this.field_2634 = new Packet(arg1);
            arg0!.method_485(this.field_2634.getData(), 0, arg1);
            arg0 = this.field_2634;
            arg0.setPos(0);
        }

        const var3 = this.field_2629.method_1632();
        const var4 = var3.method_1671();
        const var5 = new Array<CombinedLocation>(arg0!.method_171());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.method_171();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.method_171();
            }
            const var14 = arg0!.method_171();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_2356: number }).field_2356 = arg0!.method_171();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_2361: Float32Array<ArrayBufferLike> }).field_2361 = var18;
                (var17 as typeof var17 & { field_2598: number }).field_2598 = arg0!.method_171();
                (var17 as typeof var17 & { field_2599: number }).field_2599 = arg0!.method_171();
                (var17 as typeof var17 & { field_2357: number }).field_2357 = arg0!.method_171();
                (var17 as typeof var17 & { field_2359: number }).field_2359 = arg0!.method_171();
                (var17 as typeof var17 & { field_2360: number }).field_2360 = arg0!.method_171();
                (var17 as typeof var17 & { field_2358: number }).field_2358 = arg0!.g1();
                (var17 as typeof var17 & { field_2362: number }).field_2362 = arg0!.g1();
                (var17 as typeof var17 & { field_2363: number }).field_2363 = arg0!.method_171();
                (var17 as typeof var17 & { field_2364: number }).field_2364 = arg0!.method_171();
                (var17 as typeof var17 & { field_2365: number }).field_2365 = arg0!.method_481();
            }
            const var19 = arg0!.method_171();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.method_171();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_2361: Float32Array<ArrayBufferLike> }).field_2361 = var25;
                (var22 as typeof var22 & { field_2598: number }).field_2598 = arg0!.method_171();
                (var22 as typeof var22 & { field_2599: number }).field_2599 = arg0!.method_171();
                (var22 as typeof var22 & { field_2357: number }).field_2357 = arg0!.method_171();
                (var22 as typeof var22 & { field_2359: number }).field_2359 = arg0!.method_171();
                (var22 as typeof var22 & { field_2360: number }).field_2360 = arg0!.method_171();
                (var22 as typeof var22 & { field_2358: number }).field_2358 = arg0!.g1();
                (var22 as typeof var22 & { field_2362: number }).field_2362 = arg0!.g1();
                (var22 as typeof var22 & { field_2363: number }).field_2363 = arg0!.method_171();
                (var22 as typeof var22 & { field_2364: number }).field_2364 = arg0!.method_171();
                (var22 as typeof var22 & { field_2365: number }).field_2365 = arg0!.method_481();
            }
            const var26 = arg0!.method_171();
            const var27 = new Array<{ field_1856: unknown; field_2349: number; field_2307: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { field_1856: boolean; field_2349: number; field_2307: unknown });
                (var29 as typeof var29 & { field_1396: number }).field_1396 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.method_189();
                (var29 as typeof var29 & { field_2345: number }).field_2345 = arg0!.g1();
                (var29 as typeof var29 & { field_1663: number }).field_1663 = arg0!.method_189();
                if ((var29 as typeof var29 & { field_1663: number }).field_1663 === -1) {
                    (var29 as typeof var29 & { field_1663: unknown }).field_1663 = undefined;
                }
                const var30 = arg0!.method_171();
                const var31 = arg0!.method_171();
                const var32 = arg0!.method_171();
                (var29 as typeof var29 & { field_1385: unknown }).field_1385 = AABB({ field_1208: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.method_171();
                var33[1] = arg0!.method_171();
                var33[2] = arg0!.method_171();
                (var29 as typeof var29 & { field_2346: Float32Array<ArrayBuffer> }).field_2346 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.field_1856 = arg0!.g1() === 1;
                if (var29.field_1856) {
                    var29.field_2349 = arg0!.g4();
                    (var29 as typeof var29 & { field_2347: number }).field_2347 = var31;
                    (var29 as typeof var29 & { field_2348: number }).field_2348 = var32;
                    (var29 as typeof var29 & { field_2308: number }).field_2308 = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_2309: boolean }).field_2309 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_2310: number }).field_2310 = var30;
                }
                (var29 as typeof var29 & { field_2344: boolean }).field_2344 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_1967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_1967((var29 as typeof var29 & { field_2345: unknown }).field_2345, var31, var32, var34, var35, var30);
                }
            }
            _mxz: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.field_1856) {
                    const var38 = var37.field_2349;
                    for (let var39 = 0; var39 < this.field_2630.length; var39++) {
                        if (this.field_2630[var39].field_2631.field_2307.method_1154() === var38) {
                            var37.field_2307 = this.field_2630[var39].field_2631.field_2307;
                            continue _mxz;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_2629.method_1337().method_1444(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_159,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_2633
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
                this.field_159,
                var40,
                this.field_2629,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_2168: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_2168(var12),
                this.field_2629.method_2118(var40.method_1432()),
                var27
            );
            var40.method_1440(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.method_171());

        const var2: {
            // 783 obf: bootstrap.ja._ijl
            field_2627: CombinedLocation[];
            // 783 obf: bootstrap.ja._myb
            field_2628: Location[];
        } = {
            field_2627: var5,
            field_2628: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.method_189();
            let var44: number | undefined = arg0!.method_189();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.method_171();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.method_171();
            const var53 = arg0!.method_171();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.method_171();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_159,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_2633
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_2629,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.field_1597 - this.field_2629.method_2164(),
                var53 - this.squareZ * MapConstants.field_1597 - this.field_2629.method_2165(),
                var44,
                (var3 as typeof var3 & { method_2168: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_2168(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1637(LODLevel.field_1183);
            var59.method_2088(var54);
            var58.method_1440(var59);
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
