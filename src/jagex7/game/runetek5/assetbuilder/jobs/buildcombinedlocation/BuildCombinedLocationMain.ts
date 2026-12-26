import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../../math/primitives/AABB';
import { class_100 } from '../../../../../unidentified/class_100';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { LODLevel } from '../../../lod/LODLevel';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';

// 780 obf: bootstrap.bq.b
const field_6160 = CoordFine();
// 780 obf: bootstrap.bq.c
const field_6161 = new Array<{ method_3484: () => unknown }>(PointLightConstants.field_545);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1773' | 'method_1866' | 'method_1867' | 'method_1868'> = AssetJob2;
// 780 obf: bootstrap.bq
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 780 obf: bootstrap.bq._fpv
    field_1399: unknown;
    // 780 obf: bootstrap.bq._bk
    field_266: unknown;
    // 780 obf: bootstrap.bq._mxi
    field_3797: {
        method_1398: () => {
            method_1438: () => unknown;
            method_1436: () => { method_1437: (arg0: number, arg1: number) => unknown };
            method_3053: (arg0: CoordFine, arg1: { method_3484: unknown }[], arg2: boolean) => number;
        };
        method_3485: () => number;
        method_3486: () => number;
        method_1100: () => { method_1092: (arg0: GraphNode) => void };
        method_3107: (arg0: Float32Array) => unknown;
    };
    // 780 obf: bootstrap.bq._mxj
    field_3798: {
        field_3799: {
            field_2585: {
                method_181: () => number;
                method_1916: (arg0?: unknown) => unknown;
                method_1917: (arg0?: unknown) => unknown;
                method_1939: (arg0: number, arg1: boolean) => unknown;
                method_1938: (arg0: number) => number;
                getOffset: () => unknown[];
                method_1970: (arg0: { method_1437: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                method_1936: () => unknown;
                method_1934: () => unknown;
                method_1932: (arg0: number) => unknown;
                method_1925: () => unknown;
                method_1928: () => unknown;
                method_1929: () => unknown;
                method_1946: () => unknown;
                method_1954: () => unknown;
                method_1949: () => unknown;
                method_1947: () => unknown;
                method_1948: () => unknown;
                method_1955: () => unknown;
                method_1956: () => unknown;
                method_1957: () => unknown;
                method_1958: () => unknown;
                method_1961: () => unknown[];
                method_1959: () => unknown;
                method_1960: () => unknown;
                method_1962: () => unknown;
                method_1963: () => unknown;
                method_1964: () => unknown;
                method_1965: () => unknown;
                method_1966: () => unknown;
            };
            angle: unknown;
            x: number;
            field_954: number;
            level: number;
            field_1498: number;
            field_3721: unknown;
            field_1495: number;
            field_2586: unknown;
            field_3444: unknown;
            field_3433: unknown;
            field_3434: unknown;
        };
        field_3800: {
            renderModel: {
                method_1068: () => unknown;
                method_1058: () => { method_1020: unknown };
                method_764: (arg0: {
                    method_286: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    method_290: unknown;
                    method_288: unknown;
                    method_289: unknown;
                    method_295: unknown;
                }) => void;
            };
        };
        height: number;
        field_3429: unknown;
        contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
    }[];
    // 780 obf: bootstrap.bq._csz
    squareX: number;
    // 780 obf: bootstrap.bq._ctb
    squareZ: number;
    // 780 obf: bootstrap.bq._mxk
    field_3801: boolean;
    // 780 obf: bootstrap.bq._mxm
    field_3802: Packet | undefined;

    // 780 obf: bootstrap.bq.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._fqu
            method_1398: () => {
                method_1438: () => unknown;
                method_1436: () => { method_1437: (arg0: unknown, arg1: unknown) => unknown };
                method_3053: (arg0: CoordFine, arg1: { method_3484: unknown }[], arg2: boolean) => number;
            };

            // 780 obf: bootstrap._ikb
            method_3485: () => number;

            // 780 obf: bootstrap._ikc
            method_3486: () => number;

            // 780 obf: bootstrap._fqg
            method_1100: () => { method_1092: (arg0: GraphNode) => void };

            // 780 obf: bootstrap._ily
            method_3107: (arg0: unknown) => unknown;
        },
        arg4: {
            field_3799: {
                field_2585: {
                    method_181: () => number;
                    method_1916: (arg0?: unknown) => unknown;
                    method_1917: (arg0?: unknown) => unknown;
                    method_1939: (arg0: number, arg1: boolean) => unknown;
                    method_1938: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_1970: (arg0: { method_1437: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                    method_1936: () => unknown;
                    method_1934: () => unknown;
                    method_1932: (arg0: number) => unknown;
                    method_1925: () => unknown;
                    method_1928: () => unknown;
                    method_1929: () => unknown;
                    method_1946: () => unknown;
                    method_1954: () => unknown;
                    method_1949: () => unknown;
                    method_1947: () => unknown;
                    method_1948: () => unknown;
                    method_1955: () => unknown;
                    method_1956: () => unknown;
                    method_1957: () => unknown;
                    method_1958: () => unknown;
                    method_1961: () => unknown[];
                    method_1959: () => unknown;
                    method_1960: () => unknown;
                    method_1962: () => unknown;
                    method_1963: () => unknown;
                    method_1964: () => unknown;
                    method_1965: () => unknown;
                    method_1966: () => unknown;
                };
                angle: unknown;
                x: number;
                field_954: number;
                level: number;
                field_1498: number;
                field_3721: unknown;
                field_1495: number;
                field_2586: unknown;
                field_3444: unknown;
                field_3433: unknown;
                field_3434: unknown;
            };
            field_3800: {
                renderModel: {
                    method_1068: () => unknown;
                    method_1058: () => { method_1020: unknown };
                    method_764: (arg0: {
                        method_286: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        method_290: unknown;
                        method_288: unknown;
                        method_289: unknown;
                        method_295: unknown;
                    }) => void;
                };
            };
            height: number;
            field_3429: unknown;
            contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1162 ');
        }
        super(class_100.field_2287, AssetWorkerMessage2.field_2287, arg0);
        this.field_1399 = arg1;
        this.field_266 = arg2;
        this.field_3797 = arg3;
        this.field_3798 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_3801 = arg7;
        this.field_3802 = undefined;
    }

    // 780 obf: bootstrap.bq._mxo
    method_3487(): Packet | undefined {
        return this.field_3802;
    }

    // 780 obf: bootstrap.bq._dpz
    method_1773(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 780 obf: bootstrap.bq._dqb
    method_1866(arg0: {
        // 780 obf: bootstrap._gcd
        method_286: (arg0: unknown) => void;

        // 780 obf: bootstrap._isj
        getPos: () => number;

        // 780 obf: bootstrap._isi
        setPos: (arg0: number) => void;

        // 780 obf: bootstrap._isr
        method_290: (arg0: number) => void;

        // 780 obf: bootstrap._gcf
        method_288: (arg0: unknown) => void;

        // 780 obf: bootstrap._isq
        method_289: (arg0: unknown) => void;

        // 780 obf: bootstrap._isz
        method_295: (arg0: unknown) => void;
    }): void {
        arg0.method_286(this.field_1399);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_3797.method_1398();
        const var6 = var5.method_1438();
        const var7 = var5.method_1436();
        for (let var8 = 0; var8 < this.field_3798.length; var8++) {
            const var9 = this.field_3798[var8];
            const var10 = var9.field_3799;
            if (var9.field_3800 === undefined || var9.field_3800.renderModel === undefined) {
                continue;
            }
            if (var9.field_3800.renderModel.method_1068()) {
                continue;
            }
            const var11 = (var10.field_2585.method_1916(var10.angle) as number) * MapConstants.field_937;
            const var12 = (var10.field_2585.method_1917(var10.angle) as number) * MapConstants.field_937;
            const var13 = this.squareX * MapConstants.field_949 + var10.x * MapConstants.field_937 + var11 / 2;
            const var14 = this.squareZ * MapConstants.field_949 + var10.field_954 * MapConstants.field_937 + var12 / 2;
            const var15 = this.squareX * MapConstants.field_948 + var10.x;
            const var16 = this.squareZ * MapConstants.field_948 + var10.field_954;
            let var17 = var10.level;
            if (var7.method_1437(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.field_2585.method_1939(var10.field_1498, !var10.field_3721)) {
                const var19 = var10.field_2585.method_1938(var10.field_1498);
                var18 = var19 === 0 ? (var9.field_3800.renderModel.method_1058().method_1020 as () => number[])()[1] : var19;
            }
            arg0.method_290(var10.field_1495);
            arg0.method_286(var10.level);
            arg0.method_286(var17);
            arg0.method_286(var10.x - this.field_3797.method_3485());
            arg0.method_286(var10.field_954 - this.field_3797.method_3486());
            const var20 = var10.field_2585.getOffset();
            arg0.method_288(
                (var10.x - this.field_3797.method_3485()) * MapConstants.field_937 + var11 / 2 + ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.method_288(var9.height);
            arg0.method_288(var20 === null ? 0 : var20[1]);
            arg0.method_288(
                (var10.field_954 - this.field_3797.method_3486()) * MapConstants.field_937 +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.method_288(var15);
            arg0.method_288(var16);
            arg0.method_289(var13);
            arg0.method_289(var14);
            arg0.method_288(var11);
            arg0.method_288(var12);
            arg0.method_288(var18);
            arg0.method_286(var10.field_1498);
            arg0.method_286(var10.angle);
            arg0.method_286(var10.field_3721 ? 1 : 0);
            const var21 = var10.field_2585.method_1970(var7, var10.level, var15, var16, var10.angle);
            arg0.method_286(var21 ?? -1);
            arg0.method_286(var10.field_2585.method_1936() ? 1 : 0);
            arg0.method_286(var10.field_2585.method_1934() ? 1 : 0);
            arg0.method_286(var10.field_2585.method_1932(var10.field_1498) ? 1 : 0);
            arg0.method_286(var10.field_2586 ? 1 : 0);
            arg0.method_286(var10.field_2585.method_1925() ? 1 : 0);
            arg0.method_286(var10.field_3444);
            arg0.method_286(var10.field_2585.method_1928());
            arg0.method_288(var10.field_2585.method_1929());
            arg0.method_286(var9.field_3429 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.method_286(1);
                    arg0.method_286(var22.floorHeights.length);
                    arg0.method_286(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.method_288(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.method_286(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.method_286(1);
                    arg0.method_286(var22.ceilingHeights.length);
                    arg0.method_286(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.method_288(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.method_286(0);
                }
            } else {
                arg0.method_288(0);
            }
            arg0.method_288(var10.field_3433);
            arg0.method_286(var10.field_3434 ? 1 : 0);
            field_6160.level = var10.level;
            field_6160.field_953[0] = var13;
            field_6160.field_953[1] = var9.height;
            field_6160.field_953[2] = var14;
            let var27 = var5.method_3053(field_6160, field_6161, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.method_286(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.method_288(field_6161[var28].method_3484());
            }
            arg0.method_288(var10.field_2585.method_1916());
            arg0.method_288(var10.field_2585.method_1917());
            arg0.method_288(var10.field_2585.method_1946());
            arg0.method_286(var10.field_2585.method_1954());
            arg0.method_288(var10.field_2585.method_1949());
            arg0.method_288(var10.field_2585.method_1947());
            arg0.method_288(var10.field_2585.method_1948());
            arg0.method_286(var10.field_2585.method_1955());
            arg0.method_288(var10.field_2585.method_1956());
            arg0.method_288(var10.field_2585.method_1957());
            arg0.method_295(var10.field_2585.method_1958());
            const var29 = var10.field_2585.method_1961();
            if (var29 !== undefined) {
                arg0.method_286(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.method_288(var29[var30]);
                }
                arg0.method_289(var10.field_2585.method_1959());
                arg0.method_289(var10.field_2585.method_1960());
                arg0.method_286(var10.field_2585.method_1962());
                arg0.method_286(var10.field_2585.method_1963());
                arg0.method_288(var10.field_2585.method_1964());
                arg0.method_288(var10.field_2585.method_1965());
                arg0.method_295(var10.field_2585.method_1966());
            } else {
                arg0.method_286(0);
            }
            const var31 = var10.field_1498 | ((var10.field_2586 ? 1 : 0) << 8) | (var10.field_1495 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_1068: () => unknown;
                            method_1058: () => { method_1020: unknown };
                            method_764: (arg0: {
                                method_286: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                method_290: unknown;
                                method_288: unknown;
                                method_289: unknown;
                                method_295: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_3800.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.method_288(var1);
        arg0.setPos(var32);
        arg0.method_288(var3);
        for (const var33 in var2) {
            (arg0.method_290 as ((arg0: string) => void) & typeof arg0.method_290)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            method_764: (arg0: {
                                // 780 obf: bootstrap._gcd
                                method_286: (arg0: unknown) => void;

                                // 780 obf: bootstrap._isj
                                getPos: () => number;

                                // 780 obf: bootstrap._isi
                                setPos: (arg0: number) => void;

                                // 780 obf: bootstrap._isr
                                method_290: (arg0: number) => void;

                                // 780 obf: bootstrap._gcf
                                method_288: (arg0: unknown) => void;

                                // 780 obf: bootstrap._isq
                                method_289: (arg0: unknown) => void;

                                // 780 obf: bootstrap._isz
                                method_295: (arg0: unknown) => void;
                            }) => void;
                        }
                    >
            )[var33].method_764(arg0);
        }
    }

    // 780 obf: bootstrap.bq._dqd
    method_1867(arg0: Packet): BuildCombinedLocationWorker {
        this.method_1866(
            arg0 as {
                // 780 obf: bootstrap._gcd
                method_286: (arg0: unknown) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._isr
                method_290: (arg0: number) => void;

                // 780 obf: bootstrap._gcf
                method_288: (arg0: unknown) => void;

                // 780 obf: bootstrap._isq
                method_289: (arg0: unknown) => void;

                // 780 obf: bootstrap._isz
                method_295: (arg0: unknown) => void;
            }
        );
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 780 obf: bootstrap.bq._dqf
    method_1868(arg0: Packet | undefined, arg1: number): { field_3795: CombinedLocation[]; field_3796: Location[] } {
        let var1: ModelRT7;

        if (this.field_3801) {
            this.field_3802 = new Packet(arg1);
            arg0!.method_318(this.field_3802.getData(), 0, arg1);
            arg0 = this.field_3802;
            arg0.setPos(0);
        }

        const var3 = this.field_3797.method_1398();
        const var4 = var3.method_1438();
        const var5 = new Array<CombinedLocation>(arg0!.method_69());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.method_69();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.method_69();
            }
            const var14 = arg0!.method_69();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_3692: number }).field_3692 = arg0!.method_69();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_3693: Float32Array<ArrayBufferLike> }).field_3693 = var18;
                (var17 as typeof var17 & { field_3687: number }).field_3687 = arg0!.method_69();
                (var17 as typeof var17 & { field_3688: number }).field_3688 = arg0!.method_69();
                (var17 as typeof var17 & { field_3689: number }).field_3689 = arg0!.method_69();
                (var17 as typeof var17 & { field_3690: number }).field_3690 = arg0!.method_69();
                (var17 as typeof var17 & { field_3691: number }).field_3691 = arg0!.method_69();
                (var17 as typeof var17 & { field_3694: number }).field_3694 = arg0!.g1();
                (var17 as typeof var17 & { field_3695: number }).field_3695 = arg0!.g1();
                (var17 as typeof var17 & { field_3696: number }).field_3696 = arg0!.method_69();
                (var17 as typeof var17 & { field_3697: number }).field_3697 = arg0!.method_69();
                (var17 as typeof var17 & { field_3698: number }).field_3698 = arg0!.method_20();
            }
            const var19 = arg0!.method_69();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.method_69();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_3693: Float32Array<ArrayBufferLike> }).field_3693 = var25;
                (var22 as typeof var22 & { field_3687: number }).field_3687 = arg0!.method_69();
                (var22 as typeof var22 & { field_3688: number }).field_3688 = arg0!.method_69();
                (var22 as typeof var22 & { field_3689: number }).field_3689 = arg0!.method_69();
                (var22 as typeof var22 & { field_3690: number }).field_3690 = arg0!.method_69();
                (var22 as typeof var22 & { field_3691: number }).field_3691 = arg0!.method_69();
                (var22 as typeof var22 & { field_3694: number }).field_3694 = arg0!.g1();
                (var22 as typeof var22 & { field_3695: number }).field_3695 = arg0!.g1();
                (var22 as typeof var22 & { field_3696: number }).field_3696 = arg0!.method_69();
                (var22 as typeof var22 & { field_3697: number }).field_3697 = arg0!.method_69();
                (var22 as typeof var22 & { field_3698: number }).field_3698 = arg0!.method_20();
            }
            const var26 = arg0!.method_69();
            const var27 = new Array<{ field_2207: unknown; field_1495: number; field_2585: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { field_2207: boolean; field_1495: number; field_2585: unknown });
                (var29 as typeof var29 & { field_1139: number }).field_1139 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.method_70();
                (var29 as typeof var29 & { field_3702: number }).field_3702 = arg0!.g1();
                (var29 as typeof var29 & { field_1397: number }).field_1397 = arg0!.method_70();
                if ((var29 as typeof var29 & { field_1397: number }).field_1397 === -1) {
                    (var29 as typeof var29 & { field_1397: unknown }).field_1397 = undefined;
                }
                const var30 = arg0!.method_69();
                const var31 = arg0!.method_69();
                const var32 = arg0!.method_69();
                (var29 as typeof var29 & { field_1125: unknown }).field_1125 = AABB({ field_1071: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.method_69();
                var33[1] = arg0!.method_69();
                var33[2] = arg0!.method_69();
                (var29 as typeof var29 & { field_3718: Float32Array<ArrayBuffer> }).field_3718 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.field_2207 = arg0!.g1() === 1;
                if (var29.field_2207) {
                    var29.field_1495 = arg0!.g4();
                    (var29 as typeof var29 & { field_1496: number }).field_1496 = var31;
                    (var29 as typeof var29 & { field_1497: number }).field_1497 = var32;
                    (var29 as typeof var29 & { field_1498: number }).field_1498 = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_3428: boolean }).field_3428 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_3712: number }).field_3712 = var30;
                }
                (var29 as typeof var29 & { field_3717: boolean }).field_3717 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_3109: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_3109((var29 as typeof var29 & { field_3702: unknown }).field_3702, var31, var32, var34, var35, var30);
                }
            }
            _myw: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.field_2207) {
                    const var38 = var37.field_1495;
                    for (let var39 = 0; var39 < this.field_3798.length; var39++) {
                        if (this.field_3798[var39].field_3799.field_2585.method_181() === var38) {
                            var37.field_2585 = this.field_3798[var39].field_3799.field_2585;
                            continue _myw;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_3797.method_1100().method_1092(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_266,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_3801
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
                this.field_266,
                var40,
                this.field_3797,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_3488: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_3488(var12),
                this.field_3797.method_3107(var40.method_1435()),
                var27
            );
            var40.method_1537(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.method_69());

        const var2: {
            // 780 obf: bootstrap.bq._ijy
            field_3795: CombinedLocation[];
            // 780 obf: bootstrap.bq._myy
            field_3796: Location[];
        } = {
            field_3795: var5,
            field_3796: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.method_70();
            let var44: number | undefined = arg0!.method_70();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.method_69();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.method_69();
            const var53 = arg0!.method_69();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.method_69();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_266,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_3801
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_3797,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.field_948 - this.field_3797.method_3485(),
                var53 - this.squareZ * MapConstants.field_948 - this.field_3797.method_3486(),
                var44,
                (var3 as typeof var3 & { method_3488: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_3488(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1403(LODLevel.field_537);
            var59.method_3098(var54);
            var58.method_1537(var59);
        }
        return var2;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
