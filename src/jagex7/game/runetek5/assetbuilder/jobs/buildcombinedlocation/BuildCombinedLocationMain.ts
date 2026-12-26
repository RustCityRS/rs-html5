import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../../math/primitives/AABB';
import { class_67 } from '../../../../../unidentified/class_67';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { LODLevel } from '../../../lod/LODLevel';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';

// 789 obf: bootstrap.fq.b
const field_6101 = CoordFine();
// 789 obf: bootstrap.fq.c
const field_6102 = new Array<{ method_3305: () => unknown }>(PointLightConstants.field_631);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_2677' | 'method_2678' | 'method_2679' | 'method_2680'> = AssetJob2;
// 789 obf: bootstrap.fq
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 789 obf: bootstrap.fq._fsb
    field_1413: unknown;
    // 789 obf: bootstrap.fq._bj
    field_259: unknown;
    // 789 obf: bootstrap.fq._nej
    field_3677: {
        method_1397: () => {
            method_1438: () => unknown;
            method_1436: () => { method_1437: (arg0: number, arg1: number) => unknown };
            method_1802: (arg0: CoordFine, arg1: { method_3305: unknown }[], arg2: boolean) => number;
        };
        method_3306: () => number;
        method_3307: () => number;
        method_1266: () => { method_437: (arg0: GraphNode) => void };
        method_3304: (arg0: Float32Array) => unknown;
    };
    // 789 obf: bootstrap.fq._nel
    field_3678: {
        field_3679: {
            field_2010: {
                method_741: () => number;
                method_1940: (arg0?: unknown) => unknown;
                method_1941: (arg0?: unknown) => unknown;
                method_2711: (arg0: number, arg1: boolean) => unknown;
                method_2710: (arg0: number) => number;
                getOffset: () => unknown[];
                method_2737: (arg0: { method_1437: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                method_1942: () => unknown;
                method_2707: () => unknown;
                method_2705: (arg0: number) => unknown;
                method_2698: () => unknown;
                method_2701: () => unknown;
                method_2702: () => unknown;
                method_2713: () => unknown;
                method_2721: () => unknown;
                method_2716: () => unknown;
                method_2714: () => unknown;
                method_2715: () => unknown;
                method_2722: () => unknown;
                method_2723: () => unknown;
                method_2724: () => unknown;
                method_2725: () => unknown;
                method_2728: () => unknown[];
                method_2726: () => unknown;
                method_2727: () => unknown;
                method_2729: () => unknown;
                method_2730: () => unknown;
                method_2731: () => unknown;
                method_2732: () => unknown;
                method_2733: () => unknown;
            };
            angle: unknown;
            x: number;
            field_118: number;
            level: number;
            field_2011: number;
            field_3561: unknown;
            field_2516: number;
            field_3115: unknown;
            field_3661: unknown;
            field_3563: unknown;
            field_3562: unknown;
        };
        field_3680: {
            renderModel: {
                method_1016: () => unknown;
                method_1005: () => { method_522: unknown };
                method_209: (arg0: {
                    method_187: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    method_196: unknown;
                    method_186: unknown;
                    method_280: unknown;
                    method_285: unknown;
                }) => void;
            };
        };
        height: number;
        field_3655: unknown;
        contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
    }[];
    // 789 obf: bootstrap.fq._ctn
    squareX: number;
    // 789 obf: bootstrap.fq._ctp
    squareZ: number;
    // 789 obf: bootstrap.fq._nem
    field_3681: boolean;
    // 789 obf: bootstrap.fq._nen
    field_3682: Packet | undefined;

    // 789 obf: bootstrap.fq.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._ftb
            method_1397: () => {
                method_1438: () => unknown;
                method_1436: () => { method_1437: (arg0: unknown, arg1: unknown) => unknown };
                method_1802: (arg0: CoordFine, arg1: { method_3305: unknown }[], arg2: boolean) => number;
            };

            // 789 obf: bootstrap._ilk
            method_3306: () => number;

            // 789 obf: bootstrap._ilm
            method_3307: () => number;

            // 789 obf: bootstrap._fsp
            method_1266: () => { method_437: (arg0: GraphNode) => void };

            // 789 obf: bootstrap._ins
            method_3304: (arg0: unknown) => unknown;
        },
        arg4: {
            field_3679: {
                field_2010: {
                    method_741: () => number;
                    method_1940: (arg0?: unknown) => unknown;
                    method_1941: (arg0?: unknown) => unknown;
                    method_2711: (arg0: number, arg1: boolean) => unknown;
                    method_2710: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_2737: (arg0: { method_1437: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                    method_1942: () => unknown;
                    method_2707: () => unknown;
                    method_2705: (arg0: number) => unknown;
                    method_2698: () => unknown;
                    method_2701: () => unknown;
                    method_2702: () => unknown;
                    method_2713: () => unknown;
                    method_2721: () => unknown;
                    method_2716: () => unknown;
                    method_2714: () => unknown;
                    method_2715: () => unknown;
                    method_2722: () => unknown;
                    method_2723: () => unknown;
                    method_2724: () => unknown;
                    method_2725: () => unknown;
                    method_2728: () => unknown[];
                    method_2726: () => unknown;
                    method_2727: () => unknown;
                    method_2729: () => unknown;
                    method_2730: () => unknown;
                    method_2731: () => unknown;
                    method_2732: () => unknown;
                    method_2733: () => unknown;
                };
                angle: unknown;
                x: number;
                field_118: number;
                level: number;
                field_2011: number;
                field_3561: unknown;
                field_2516: number;
                field_3115: unknown;
                field_3661: unknown;
                field_3563: unknown;
                field_3562: unknown;
            };
            field_3680: {
                renderModel: {
                    method_1016: () => unknown;
                    method_1005: () => { method_522: unknown };
                    method_209: (arg0: {
                        method_187: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        method_196: unknown;
                        method_186: unknown;
                        method_280: unknown;
                        method_285: unknown;
                    }) => void;
                };
            };
            height: number;
            field_3655: unknown;
            contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('986 ');
        }
        super(class_67.field_3091, AssetWorkerMessage2.field_3091, arg0);
        this.field_1413 = arg1;
        this.field_259 = arg2;
        this.field_3677 = arg3;
        this.field_3678 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_3681 = arg7;
        this.field_3682 = undefined;
    }

    // 789 obf: bootstrap.fq._neo
    method_3308(): Packet | undefined {
        return this.field_3682;
    }

    // 789 obf: bootstrap.fq._dqi
    method_2677(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 789 obf: bootstrap.fq._dqk
    method_2678(arg0: {
        // 789 obf: bootstrap._gfd
        method_187: (arg0: unknown) => void;

        // 789 obf: bootstrap._iuo
        getPos: () => number;

        // 789 obf: bootstrap._iun
        setPos: (arg0: number) => void;

        // 789 obf: bootstrap._iuv
        method_196: (arg0: number) => void;

        // 789 obf: bootstrap._gfe
        method_186: (arg0: unknown) => void;

        // 789 obf: bootstrap._iuu
        method_280: (arg0: unknown) => void;

        // 789 obf: bootstrap._ivb
        method_285: (arg0: unknown) => void;
    }): void {
        arg0.method_187(this.field_1413);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_3677.method_1397();
        const var6 = var5.method_1438();
        const var7 = var5.method_1436();
        for (let var8 = 0; var8 < this.field_3678.length; var8++) {
            const var9 = this.field_3678[var8];
            const var10 = var9.field_3679;
            if (var9.field_3680 === undefined || var9.field_3680.renderModel === undefined) {
                continue;
            }
            if (var9.field_3680.renderModel.method_1016()) {
                continue;
            }
            const var11 = (var10.field_2010.method_1940(var10.angle) as number) * MapConstants.field_101;
            const var12 = (var10.field_2010.method_1941(var10.angle) as number) * MapConstants.field_101;
            const var13 = this.squareX * MapConstants.field_113 + var10.x * MapConstants.field_101 + var11 / 2;
            const var14 = this.squareZ * MapConstants.field_113 + var10.field_118 * MapConstants.field_101 + var12 / 2;
            const var15 = this.squareX * MapConstants.field_112 + var10.x;
            const var16 = this.squareZ * MapConstants.field_112 + var10.field_118;
            let var17 = var10.level;
            if (var7.method_1437(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.field_2010.method_2711(var10.field_2011, !var10.field_3561)) {
                const var19 = var10.field_2010.method_2710(var10.field_2011);
                var18 = var19 === 0 ? (var9.field_3680.renderModel.method_1005().method_522 as () => number[])()[1] : var19;
            }
            arg0.method_196(var10.field_2516);
            arg0.method_187(var10.level);
            arg0.method_187(var17);
            arg0.method_187(var10.x - this.field_3677.method_3306());
            arg0.method_187(var10.field_118 - this.field_3677.method_3307());
            const var20 = var10.field_2010.getOffset();
            arg0.method_186(
                (var10.x - this.field_3677.method_3306()) * MapConstants.field_101 + var11 / 2 + ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.method_186(var9.height);
            arg0.method_186(var20 === null ? 0 : var20[1]);
            arg0.method_186(
                (var10.field_118 - this.field_3677.method_3307()) * MapConstants.field_101 +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.method_186(var15);
            arg0.method_186(var16);
            arg0.method_280(var13);
            arg0.method_280(var14);
            arg0.method_186(var11);
            arg0.method_186(var12);
            arg0.method_186(var18);
            arg0.method_187(var10.field_2011);
            arg0.method_187(var10.angle);
            arg0.method_187(var10.field_3561 ? 1 : 0);
            const var21 = var10.field_2010.method_2737(var7, var10.level, var15, var16, var10.angle);
            arg0.method_187(var21 ?? -1);
            arg0.method_187(var10.field_2010.method_1942() ? 1 : 0);
            arg0.method_187(var10.field_2010.method_2707() ? 1 : 0);
            arg0.method_187(var10.field_2010.method_2705(var10.field_2011) ? 1 : 0);
            arg0.method_187(var10.field_3115 ? 1 : 0);
            arg0.method_187(var10.field_2010.method_2698() ? 1 : 0);
            arg0.method_187(var10.field_3661);
            arg0.method_187(var10.field_2010.method_2701());
            arg0.method_186(var10.field_2010.method_2702());
            arg0.method_187(var9.field_3655 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.method_187(1);
                    arg0.method_187(var22.floorHeights.length);
                    arg0.method_187(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.method_186(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.method_187(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.method_187(1);
                    arg0.method_187(var22.ceilingHeights.length);
                    arg0.method_187(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.method_186(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.method_187(0);
                }
            } else {
                arg0.method_186(0);
            }
            arg0.method_186(var10.field_3563);
            arg0.method_187(var10.field_3562 ? 1 : 0);
            field_6101.level = var10.level;
            field_6101.field_117[0] = var13;
            field_6101.field_117[1] = var9.height;
            field_6101.field_117[2] = var14;
            let var27 = var5.method_1802(field_6101, field_6102, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.method_187(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.method_186(field_6102[var28].method_3305());
            }
            arg0.method_186(var10.field_2010.method_1940());
            arg0.method_186(var10.field_2010.method_1941());
            arg0.method_186(var10.field_2010.method_2713());
            arg0.method_187(var10.field_2010.method_2721());
            arg0.method_186(var10.field_2010.method_2716());
            arg0.method_186(var10.field_2010.method_2714());
            arg0.method_186(var10.field_2010.method_2715());
            arg0.method_187(var10.field_2010.method_2722());
            arg0.method_186(var10.field_2010.method_2723());
            arg0.method_186(var10.field_2010.method_2724());
            arg0.method_285(var10.field_2010.method_2725());
            const var29 = var10.field_2010.method_2728();
            if (var29 !== undefined) {
                arg0.method_187(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.method_186(var29[var30]);
                }
                arg0.method_280(var10.field_2010.method_2726());
                arg0.method_280(var10.field_2010.method_2727());
                arg0.method_187(var10.field_2010.method_2729());
                arg0.method_187(var10.field_2010.method_2730());
                arg0.method_186(var10.field_2010.method_2731());
                arg0.method_186(var10.field_2010.method_2732());
                arg0.method_285(var10.field_2010.method_2733());
            } else {
                arg0.method_187(0);
            }
            const var31 = var10.field_2011 | ((var10.field_3115 ? 1 : 0) << 8) | (var10.field_2516 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_1016: () => unknown;
                            method_1005: () => { method_522: unknown };
                            method_209: (arg0: {
                                method_187: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                method_196: unknown;
                                method_186: unknown;
                                method_280: unknown;
                                method_285: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_3680.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.method_186(var1);
        arg0.setPos(var32);
        arg0.method_186(var3);
        for (const var33 in var2) {
            (arg0.method_196 as ((arg0: string) => void) & typeof arg0.method_196)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            method_209: (arg0: {
                                // 789 obf: bootstrap._gfd
                                method_187: (arg0: unknown) => void;

                                // 789 obf: bootstrap._iuo
                                getPos: () => number;

                                // 789 obf: bootstrap._iun
                                setPos: (arg0: number) => void;

                                // 789 obf: bootstrap._iuv
                                method_196: (arg0: number) => void;

                                // 789 obf: bootstrap._gfe
                                method_186: (arg0: unknown) => void;

                                // 789 obf: bootstrap._iuu
                                method_280: (arg0: unknown) => void;

                                // 789 obf: bootstrap._ivb
                                method_285: (arg0: unknown) => void;
                            }) => void;
                        }
                    >
            )[var33].method_209(arg0);
        }
    }

    // 789 obf: bootstrap.fq._dql
    method_2679(arg0: Packet): BuildCombinedLocationWorker {
        this.method_2678(
            arg0 as {
                // 789 obf: bootstrap._gfd
                method_187: (arg0: unknown) => void;

                // 789 obf: bootstrap._iuo
                getPos: () => number;

                // 789 obf: bootstrap._iun
                setPos: (arg0: number) => void;

                // 789 obf: bootstrap._iuv
                method_196: (arg0: number) => void;

                // 789 obf: bootstrap._gfe
                method_186: (arg0: unknown) => void;

                // 789 obf: bootstrap._iuu
                method_280: (arg0: unknown) => void;

                // 789 obf: bootstrap._ivb
                method_285: (arg0: unknown) => void;
            }
        );
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 789 obf: bootstrap.fq._dqn
    method_2680(arg0: Packet | undefined, arg1: number): { field_3675: CombinedLocation[]; field_3676: Location[] } {
        let var1: ModelRT7;

        if (this.field_3681) {
            this.field_3682 = new Packet(arg1);
            arg0!.method_308(this.field_3682.getData(), 0, arg1);
            arg0 = this.field_3682;
            arg0.setPos(0);
        }

        const var3 = this.field_3677.method_1397();
        const var4 = var3.method_1438();
        const var5 = new Array<CombinedLocation>(arg0!.method_46());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.method_46();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.method_46();
            }
            const var14 = arg0!.method_46();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_3583: number }).field_3583 = arg0!.method_46();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_3588: Float32Array<ArrayBufferLike> }).field_3588 = var18;
                (var17 as typeof var17 & { field_3647: number }).field_3647 = arg0!.method_46();
                (var17 as typeof var17 & { field_3648: number }).field_3648 = arg0!.method_46();
                (var17 as typeof var17 & { field_3584: number }).field_3584 = arg0!.method_46();
                (var17 as typeof var17 & { field_3586: number }).field_3586 = arg0!.method_46();
                (var17 as typeof var17 & { field_3587: number }).field_3587 = arg0!.method_46();
                (var17 as typeof var17 & { field_3585: number }).field_3585 = arg0!.g1();
                (var17 as typeof var17 & { field_3589: number }).field_3589 = arg0!.g1();
                (var17 as typeof var17 & { field_3590: number }).field_3590 = arg0!.method_46();
                (var17 as typeof var17 & { field_3591: number }).field_3591 = arg0!.method_46();
                (var17 as typeof var17 & { field_3592: number }).field_3592 = arg0!.method_47();
            }
            const var19 = arg0!.method_46();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.method_46();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_3588: Float32Array<ArrayBufferLike> }).field_3588 = var25;
                (var22 as typeof var22 & { field_3647: number }).field_3647 = arg0!.method_46();
                (var22 as typeof var22 & { field_3648: number }).field_3648 = arg0!.method_46();
                (var22 as typeof var22 & { field_3584: number }).field_3584 = arg0!.method_46();
                (var22 as typeof var22 & { field_3586: number }).field_3586 = arg0!.method_46();
                (var22 as typeof var22 & { field_3587: number }).field_3587 = arg0!.method_46();
                (var22 as typeof var22 & { field_3585: number }).field_3585 = arg0!.g1();
                (var22 as typeof var22 & { field_3589: number }).field_3589 = arg0!.g1();
                (var22 as typeof var22 & { field_3590: number }).field_3590 = arg0!.method_46();
                (var22 as typeof var22 & { field_3591: number }).field_3591 = arg0!.method_46();
                (var22 as typeof var22 & { field_3592: number }).field_3592 = arg0!.method_47();
            }
            const var26 = arg0!.method_46();
            const var27 = new Array<{ field_3145: unknown; field_2516: number; field_2010: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { field_3145: boolean; field_2516: number; field_2010: unknown });
                (var29 as typeof var29 & { field_1080: number }).field_1080 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.method_48();
                (var29 as typeof var29 & { field_3576: number }).field_3576 = arg0!.g1();
                (var29 as typeof var29 & { field_1411: number }).field_1411 = arg0!.method_48();
                if ((var29 as typeof var29 & { field_1411: number }).field_1411 === -1) {
                    (var29 as typeof var29 & { field_1411: unknown }).field_1411 = undefined;
                }
                const var30 = arg0!.method_46();
                const var31 = arg0!.method_46();
                const var32 = arg0!.method_46();
                (var29 as typeof var29 & { field_714: unknown }).field_714 = AABB({ field_715: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.method_46();
                var33[1] = arg0!.method_46();
                var33[2] = arg0!.method_46();
                (var29 as typeof var29 & { field_3577: Float32Array<ArrayBuffer> }).field_3577 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.field_3145 = arg0!.g1() === 1;
                if (var29.field_3145) {
                    var29.field_2516 = arg0!.g4();
                    (var29 as typeof var29 & { field_2517: number }).field_2517 = var31;
                    (var29 as typeof var29 & { field_2518: number }).field_2518 = var32;
                    (var29 as typeof var29 & { field_2011: number }).field_2011 = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_3268: boolean }).field_3268 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_3269: number }).field_3269 = var30;
                }
                (var29 as typeof var29 & { field_3575: boolean }).field_3575 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_2886: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_2886((var29 as typeof var29 & { field_3576: unknown }).field_3576, var31, var32, var34, var35, var30);
                }
            }
            _nga: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.field_3145) {
                    const var38 = var37.field_2516;
                    for (let var39 = 0; var39 < this.field_3678.length; var39++) {
                        if (this.field_3678[var39].field_3679.field_2010.method_741() === var38) {
                            var37.field_2010 = this.field_3678[var39].field_3679.field_2010;
                            continue _nga;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_3677.method_1266().method_437(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_259,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_3681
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
                this.field_259,
                var40,
                this.field_3677,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_3309: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_3309(var12),
                this.field_3677.method_3304(var40.method_1435()),
                var27
            );
            var40.method_1951(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.method_46());

        const var2: {
            // 789 obf: bootstrap.fq._ilh
            field_3675: CombinedLocation[];
            // 789 obf: bootstrap.fq._ngc
            field_3676: Location[];
        } = {
            field_3675: var5,
            field_3676: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.method_48();
            let var44: number | undefined = arg0!.method_48();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.method_46();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.method_46();
            const var53 = arg0!.method_46();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.method_46();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_259,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_3681
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_3677,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.field_112 - this.field_3677.method_3306(),
                var53 - this.squareZ * MapConstants.field_112 - this.field_3677.method_3307(),
                var44,
                (var3 as typeof var3 & { method_3309: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_3309(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1402(LODLevel.field_741);
            var59.method_3299(var54);
            var58.method_1951(var59);
        }
        return var2;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
