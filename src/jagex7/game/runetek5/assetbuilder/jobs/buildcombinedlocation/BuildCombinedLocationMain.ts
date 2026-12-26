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

// Candidate method: _dpz = serializeForTransfer

// 854 obf: bootstrap.bqe.b
const field_5447 = CoordFine();
// 854 obf: bootstrap.bqe.c
const field_5448 = new Array<{ method_1789: () => unknown }>(PointLightConstants.field_340);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_985' | 'method_1534' | 'method_1535' | 'method_1536'> = AssetJob2;
// 854 obf: bootstrap.bqe
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 854 obf: bootstrap.bqe._ftt
    field_1509: unknown;
    // 854 obf: bootstrap.bqe._bi
    field_261: unknown;
    // 854 obf: bootstrap.bqe._nqv
    field_1802: {
        method_1450: () => {
            method_1491: () => unknown;
            method_1489: () => { method_1490: (arg0: number, arg1: number) => unknown };
            method_1707: (arg0: CoordFine, arg1: { method_1789: unknown }[], arg2: boolean) => number;
        };
        method_1790: () => number;
        method_1791: () => number;
        method_1079: () => { method_854: (arg0: GraphNode) => void };
        method_1709: (arg0: Float32Array) => unknown;
    };
    // 854 obf: bootstrap.bqe._nqw
    field_1803: {
        field_1804: {
            field_1579: {
                method_798: () => number;
                method_1555: (arg0?: unknown) => unknown;
                method_1556: (arg0?: unknown) => unknown;
                method_1554: (arg0: number, arg1: boolean) => unknown;
                method_1686: (arg0: number) => number;
                getOffset: () => unknown[];
                method_1679: (arg0: { method_1490: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                method_1557: () => unknown;
                method_1793: () => unknown;
                method_1794: () => unknown;
                method_1684: (arg0: number) => unknown;
                method_1685: () => unknown;
                method_1581: () => unknown;
                method_1582: () => unknown;
                method_1687: () => unknown;
                method_1688: () => unknown;
                method_1689: () => unknown;
                method_1690: () => unknown;
                method_1691: () => unknown;
                method_1692: () => unknown;
                method_1693: () => unknown;
                method_1694: () => unknown;
                method_1695: () => unknown;
                method_1696: () => unknown[];
                method_1702: () => unknown;
                method_1703: () => unknown;
                method_1697: () => unknown;
                method_1698: () => unknown;
                method_1699: () => unknown;
                method_1700: () => unknown;
                method_1701: () => unknown;
            };
            angle: unknown;
            x: number;
            field_948: number;
            level: number;
            field_1580: number;
            field_1798: unknown;
            field_1695: number;
            field_1698: unknown;
            field_1716: unknown;
            field_1703: unknown;
            field_1704: unknown;
        };
        field_1805: {
            renderModel: {
                method_918: () => unknown;
                method_89: () => { method_60: unknown };
                method_63: (arg0: {
                    method_149: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    method_153: unknown;
                    method_151: unknown;
                    method_152: unknown;
                    method_61: unknown;
                }) => void;
            };
        };
        height: number;
        field_1699: unknown;
        contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
    }[];
    // 854 obf: bootstrap.bqe._cut
    squareX: number;
    // 854 obf: bootstrap.bqe._cuv
    squareZ: number;
    // 854 obf: bootstrap.bqe._nqx
    field_1806: boolean;
    // 854 obf: bootstrap.bqe._nqy
    field_1807: Packet | undefined;

    // 854 obf: bootstrap.bqe.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._fuo
            method_1450: () => {
                method_1491: () => unknown;
                method_1489: () => { method_1490: (arg0: unknown, arg1: unknown) => unknown };
                method_1707: (arg0: CoordFine, arg1: { method_1789: unknown }[], arg2: boolean) => number;
            };

            // 854 obf: bootstrap._iuf
            method_1790: () => number;

            // 854 obf: bootstrap._iug
            method_1791: () => number;

            // 854 obf: bootstrap._fue
            method_1079: () => { method_854: (arg0: GraphNode) => void };

            // 854 obf: bootstrap._iwf
            method_1709: (arg0: unknown) => unknown;
        },
        arg4: {
            field_1804: {
                field_1579: {
                    method_798: () => number;
                    method_1555: (arg0?: unknown) => unknown;
                    method_1556: (arg0?: unknown) => unknown;
                    method_1554: (arg0: number, arg1: boolean) => unknown;
                    method_1686: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_1679: (arg0: { method_1490: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                    method_1557: () => unknown;
                    method_1793: () => unknown;
                    method_1794: () => unknown;
                    method_1684: (arg0: number) => unknown;
                    method_1685: () => unknown;
                    method_1581: () => unknown;
                    method_1582: () => unknown;
                    method_1687: () => unknown;
                    method_1688: () => unknown;
                    method_1689: () => unknown;
                    method_1690: () => unknown;
                    method_1691: () => unknown;
                    method_1692: () => unknown;
                    method_1693: () => unknown;
                    method_1694: () => unknown;
                    method_1695: () => unknown;
                    method_1696: () => unknown[];
                    method_1702: () => unknown;
                    method_1703: () => unknown;
                    method_1697: () => unknown;
                    method_1698: () => unknown;
                    method_1699: () => unknown;
                    method_1700: () => unknown;
                    method_1701: () => unknown;
                };
                angle: unknown;
                x: number;
                field_948: number;
                level: number;
                field_1580: number;
                field_1798: unknown;
                field_1695: number;
                field_1698: unknown;
                field_1716: unknown;
                field_1703: unknown;
                field_1704: unknown;
            };
            field_1805: {
                renderModel: {
                    method_918: () => unknown;
                    method_89: () => { method_60: unknown };
                    method_63: (arg0: {
                        method_149: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        method_153: unknown;
                        method_151: unknown;
                        method_152: unknown;
                        method_61: unknown;
                    }) => void;
                };
            };
            height: number;
            field_1699: unknown;
            contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1560 ');
        }
        super(class_106.field_1026, AssetWorkerMessage2.field_1026, arg0);
        this.field_1509 = arg1;
        this.field_261 = arg2;
        this.field_1802 = arg3;
        this.field_1803 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_1806 = arg7;
        this.field_1807 = undefined;
    }

    // 854 obf: bootstrap.bqe._nqz
    method_1792(): Packet | undefined {
        return this.field_1807;
    }

    // 854 obf: bootstrap.bqe._dpx
    method_985(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 854 obf: bootstrap.bqe._dpz
    method_1534(arg0: {
        // 854 obf: bootstrap._ghz
        method_149: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdc
        getPos: () => number;

        // 854 obf: bootstrap._jda
        setPos: (arg0: number) => void;

        // 854 obf: bootstrap._jdn
        method_153: (arg0: number) => void;

        // 854 obf: bootstrap._gib
        method_151: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdl
        method_152: (arg0: unknown) => void;

        // 854 obf: bootstrap._jdv
        method_61: (arg0: unknown) => void;
    }): void {
        arg0.method_149(this.field_1509);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_1802.method_1450();
        const var6 = var5.method_1491();
        const var7 = var5.method_1489();
        for (let var8 = 0; var8 < this.field_1803.length; var8++) {
            const var9 = this.field_1803[var8];
            const var10 = var9.field_1804;
            if (var9.field_1805 === undefined || var9.field_1805.renderModel === undefined) {
                continue;
            }
            if (var9.field_1805.renderModel.method_918()) {
                continue;
            }
            const var11 = (var10.field_1579.method_1555(var10.angle) as number) * MapConstants.field_982;
            const var12 = (var10.field_1579.method_1556(var10.angle) as number) * MapConstants.field_982;
            const var13 = this.squareX * MapConstants.field_994 + var10.x * MapConstants.field_982 + var11 / 2;
            const var14 = this.squareZ * MapConstants.field_994 + var10.field_948 * MapConstants.field_982 + var12 / 2;
            const var15 = this.squareX * MapConstants.field_993 + var10.x;
            const var16 = this.squareZ * MapConstants.field_993 + var10.field_948;
            let var17 = var10.level;
            if (var7.method_1490(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.field_1579.method_1554(var10.field_1580, !var10.field_1798)) {
                const var19 = var10.field_1579.method_1686(var10.field_1580);
                var18 = var19 === 0 ? (var9.field_1805.renderModel.method_89().method_60 as () => number[])()[1] : var19;
            }
            arg0.method_153(var10.field_1695);
            arg0.method_149(var10.level);
            arg0.method_149(var17);
            arg0.method_149(var10.x - this.field_1802.method_1790());
            arg0.method_149(var10.field_948 - this.field_1802.method_1791());
            const var20 = var10.field_1579.getOffset();
            arg0.method_151(
                (var10.x - this.field_1802.method_1790()) * MapConstants.field_982 + var11 / 2 + ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.method_151(var9.height);
            arg0.method_151(var20 === null ? 0 : var20[1]);
            arg0.method_151(
                (var10.field_948 - this.field_1802.method_1791()) * MapConstants.field_982 +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.method_151(var15);
            arg0.method_151(var16);
            arg0.method_152(var13);
            arg0.method_152(var14);
            arg0.method_151(var11);
            arg0.method_151(var12);
            arg0.method_151(var18);
            arg0.method_149(var10.field_1580);
            arg0.method_149(var10.angle);
            arg0.method_149(var10.field_1798 ? 1 : 0);
            const var21 = var10.field_1579.method_1679(var7, var10.level, var15, var16, var10.angle);
            arg0.method_149(var21 ?? -1);
            arg0.method_149(var10.field_1579.method_1557() || var10.field_1579.method_1793() ? 1 : 0);
            arg0.method_149(var10.field_1579.method_1794() ? 1 : 0);
            arg0.method_149(var10.field_1579.method_1684(var10.field_1580) ? 1 : 0);
            arg0.method_149(var10.field_1698 ? 1 : 0);
            arg0.method_149(var10.field_1579.method_1685() ? 1 : 0);
            arg0.method_149(var10.field_1716);
            arg0.method_149(var10.field_1579.method_1581());
            arg0.method_151(var10.field_1579.method_1582());
            arg0.method_149(var9.field_1699 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.method_149(1);
                    arg0.method_149(var22.floorHeights.length);
                    arg0.method_149(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.method_151(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.method_149(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.method_149(1);
                    arg0.method_149(var22.ceilingHeights.length);
                    arg0.method_149(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.method_151(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.method_149(0);
                }
            } else {
                arg0.method_151(0);
            }
            arg0.method_151(var10.field_1703);
            arg0.method_149(var10.field_1704 ? 1 : 0);
            field_5447.level = var10.level;
            field_5447.field_1468[0] = var13;
            field_5447.field_1468[1] = var9.height;
            field_5447.field_1468[2] = var14;
            let var27 = var5.method_1707(field_5447, field_5448, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.method_149(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.method_151(field_5448[var28].method_1789());
            }
            arg0.method_151(var10.field_1579.method_1555());
            arg0.method_151(var10.field_1579.method_1556());
            arg0.method_151(var10.field_1579.method_1687());
            arg0.method_149(var10.field_1579.method_1688());
            arg0.method_151(var10.field_1579.method_1689());
            arg0.method_151(var10.field_1579.method_1690());
            arg0.method_151(var10.field_1579.method_1691());
            arg0.method_149(var10.field_1579.method_1692());
            arg0.method_151(var10.field_1579.method_1693());
            arg0.method_151(var10.field_1579.method_1694());
            arg0.method_61(var10.field_1579.method_1695());
            const var29 = var10.field_1579.method_1696();
            if (var29 !== undefined) {
                arg0.method_149(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.method_151(var29[var30]);
                }
                arg0.method_152(var10.field_1579.method_1702());
                arg0.method_152(var10.field_1579.method_1703());
                arg0.method_149(var10.field_1579.method_1697());
                arg0.method_149(var10.field_1579.method_1698());
                arg0.method_151(var10.field_1579.method_1699());
                arg0.method_151(var10.field_1579.method_1700());
                arg0.method_61(var10.field_1579.method_1701());
            } else {
                arg0.method_149(0);
            }
            const var31 = var10.field_1580 | ((var10.field_1698 ? 1 : 0) << 8) | (var10.field_1695 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_918: () => unknown;
                            method_89: () => { method_60: unknown };
                            method_63: (arg0: {
                                method_149: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                method_153: unknown;
                                method_151: unknown;
                                method_152: unknown;
                                method_61: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_1805.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.method_151(var1);
        arg0.setPos(var32);
        arg0.method_151(var3);
        for (const var33 in var2) {
            (arg0.method_153 as ((arg0: string) => void) & typeof arg0.method_153)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            method_63: (arg0: {
                                // 854 obf: bootstrap._ghz
                                method_149: (arg0: unknown) => void;

                                // 854 obf: bootstrap._jdc
                                getPos: () => number;

                                // 854 obf: bootstrap._jda
                                setPos: (arg0: number) => void;

                                // 854 obf: bootstrap._jdn
                                method_153: (arg0: number) => void;

                                // 854 obf: bootstrap._gib
                                method_151: (arg0: unknown) => void;

                                // 854 obf: bootstrap._jdl
                                method_152: (arg0: unknown) => void;

                                // 854 obf: bootstrap._jdv
                                method_61: (arg0: unknown) => void;
                            }) => void;
                        }
                    >
            )[var33].method_63(arg0);
        }
    }

    // 854 obf: bootstrap.bqe._dqb
    method_1535(arg0: Packet): BuildCombinedLocationWorker {
        this.method_1534(
            arg0 as {
                // 854 obf: bootstrap._ghz
                method_149: (arg0: unknown) => void;

                // 854 obf: bootstrap._jdc
                getPos: () => number;

                // 854 obf: bootstrap._jda
                setPos: (arg0: number) => void;

                // 854 obf: bootstrap._jdn
                method_153: (arg0: number) => void;

                // 854 obf: bootstrap._gib
                method_151: (arg0: unknown) => void;

                // 854 obf: bootstrap._jdl
                method_152: (arg0: unknown) => void;

                // 854 obf: bootstrap._jdv
                method_61: (arg0: unknown) => void;
            }
        );
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 854 obf: bootstrap.bqe._dqc
    method_1536(arg0: Packet | undefined, arg1: number): { field_1800: CombinedLocation[]; field_1801: Location[] } {
        let var1: ModelRT7;

        if (this.field_1806) {
            this.field_1807 = Packet(arg1);
            arg0!.method_177(this.field_1807.getData(), 0, arg1);
            arg0 = this.field_1807;
            arg0.setPos(0);
        }

        const var3 = this.field_1802.method_1450();
        const var4 = var3.method_1491();
        const var5 = new Array<CombinedLocation>(arg0!.method_112());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.method_112();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.method_112();
            }
            const var14 = arg0!.method_112();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_1755: number }).field_1755 = arg0!.method_112();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_1760: Float32Array<ArrayBufferLike> }).field_1760 = var18;
                (var17 as typeof var17 & { field_1771: number }).field_1771 = arg0!.method_112();
                (var17 as typeof var17 & { field_1772: number }).field_1772 = arg0!.method_112();
                (var17 as typeof var17 & { field_1756: number }).field_1756 = arg0!.method_112();
                (var17 as typeof var17 & { field_1758: number }).field_1758 = arg0!.method_112();
                (var17 as typeof var17 & { field_1759: number }).field_1759 = arg0!.method_112();
                (var17 as typeof var17 & { field_1757: number }).field_1757 = arg0!.g1();
                (var17 as typeof var17 & { field_1761: number }).field_1761 = arg0!.g1();
                (var17 as typeof var17 & { field_1762: number }).field_1762 = arg0!.method_112();
                (var17 as typeof var17 & { field_1763: number }).field_1763 = arg0!.method_112();
                (var17 as typeof var17 & { field_1764: number }).field_1764 = arg0!.method_20();
            }
            const var19 = arg0!.method_112();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.method_112();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_1760: Float32Array<ArrayBufferLike> }).field_1760 = var25;
                (var22 as typeof var22 & { field_1771: number }).field_1771 = arg0!.method_112();
                (var22 as typeof var22 & { field_1772: number }).field_1772 = arg0!.method_112();
                (var22 as typeof var22 & { field_1756: number }).field_1756 = arg0!.method_112();
                (var22 as typeof var22 & { field_1758: number }).field_1758 = arg0!.method_112();
                (var22 as typeof var22 & { field_1759: number }).field_1759 = arg0!.method_112();
                (var22 as typeof var22 & { field_1757: number }).field_1757 = arg0!.g1();
                (var22 as typeof var22 & { field_1761: number }).field_1761 = arg0!.g1();
                (var22 as typeof var22 & { field_1762: number }).field_1762 = arg0!.method_112();
                (var22 as typeof var22 & { field_1763: number }).field_1763 = arg0!.method_112();
                (var22 as typeof var22 & { field_1764: number }).field_1764 = arg0!.method_20();
            }
            const var26 = arg0!.method_112();
            const var27 = new Array<{ field_1746: unknown; field_1695: number; field_1579: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { field_1746: boolean; field_1695: number; field_1579: unknown });
                (var29 as typeof var29 & { field_918: number }).field_918 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.method_113();
                (var29 as typeof var29 & { field_1745: number }).field_1745 = arg0!.g1();
                (var29 as typeof var29 & { field_1507: number }).field_1507 = arg0!.method_113();
                if ((var29 as typeof var29 & { field_1507: number }).field_1507 === -1) {
                    (var29 as typeof var29 & { field_1507: unknown }).field_1507 = undefined;
                }
                const var30 = arg0!.method_112();
                const var31 = arg0!.method_112();
                const var32 = arg0!.method_112();
                (var29 as typeof var29 & { field_48: unknown }).field_48 = AABB({ field_49: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.method_112();
                var33[1] = arg0!.method_112();
                var33[2] = arg0!.method_112();
                (var29 as typeof var29 & { field_1747: Float32Array<ArrayBuffer> }).field_1747 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.field_1746 = arg0!.g1() === 1;
                if (var29.field_1746) {
                    var29.field_1695 = arg0!.g4();
                    (var29 as typeof var29 & { field_1748: number }).field_1748 = var31;
                    (var29 as typeof var29 & { field_1749: number }).field_1749 = var32;
                    (var29 as typeof var29 & { field_1580: number }).field_1580 = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_1581: boolean }).field_1581 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_1582: number }).field_1582 = var30;
                }
                (var29 as typeof var29 & { field_1744: boolean }).field_1744 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_1558: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_1558((var29 as typeof var29 & { field_1745: unknown }).field_1745, var31, var32, var34, var35, var30);
                }
            }
            _nsc: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.field_1746) {
                    const var38 = var37.field_1695;
                    for (let var39 = 0; var39 < this.field_1803.length; var39++) {
                        if (this.field_1803[var39].field_1804.field_1579.method_798() === var38) {
                            var37.field_1579 = this.field_1803[var39].field_1804.field_1579;
                            continue _nsc;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_1802.method_1079().method_854(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_261,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_1806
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
                this.field_261,
                var40,
                this.field_1802,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_1795: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_1795(var12),
                this.field_1802.method_1709(var40.method_1488()),
                var27
            );
            var40.method_1761(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.method_112());

        const var2: {
            // 854 obf: bootstrap.bqe._iud
            field_1800: CombinedLocation[];
            // 854 obf: bootstrap.bqe._nse
            field_1801: Location[];
        } = {
            field_1800: var5,
            field_1801: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.method_113();
            let var44: number | undefined = arg0!.method_113();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.method_112();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.method_112();
            const var53 = arg0!.method_112();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.method_112();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_261,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_1806
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_1802,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.field_993 - this.field_1802.method_1790(),
                var53 - this.squareZ * MapConstants.field_993 - this.field_1802.method_1791(),
                var44,
                (var3 as typeof var3 & { method_1795: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_1795(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1455(LODLevel.field_729);
            var59.method_1668(var54);
            var58.method_1761(var59);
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
