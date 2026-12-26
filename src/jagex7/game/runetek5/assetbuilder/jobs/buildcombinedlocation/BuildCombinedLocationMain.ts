import { Packet } from '../../../../../bytepacking/Packet';
import { MapConstants } from '../../../../../constants/MapConstants';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../../math/primitives/AABB';
import { class_62 } from '../../../../../unidentified/class_62';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { LODLevel } from '../../../lod/LODLevel';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { AssetJob2 } from '../../AssetJob2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';

// 831 obf: bootstrap.bnc.b
const field_6310 = CoordFine();
// 831 obf: bootstrap.bnc.c
const field_6311 = new Array<{ method_3391: () => unknown }>(PointLightConstants.field_931);
const BuildCombinedLocationMainBase: new (
    ...args: ConstructorParameters<typeof AssetJob2>
) => Omit<AssetJob2, 'method_1963' | 'method_2698' | 'method_2781' | 'method_2699'> = AssetJob2;
// 831 obf: bootstrap.bnc
export class BuildCombinedLocationMain extends BuildCombinedLocationMainBase {
    // 831 obf: bootstrap.bnc._fwi
    field_2162: unknown;
    // 831 obf: bootstrap.bnc._bh
    field_936: unknown;
    // 831 obf: bootstrap.bnc._nrw
    field_3795: {
        method_1641: () => {
            method_1681: () => unknown;
            method_1679: () => { method_1680: (arg0: number, arg1: number) => unknown };
            method_1828: (arg0: CoordFine, arg1: { method_3391: unknown }[], arg2: boolean) => number;
        };
        method_3392: () => number;
        method_3393: () => number;
        method_1290: () => { method_1059: (arg0: GraphNode) => void };
        method_3122: (arg0: Float32Array) => unknown;
    };
    // 831 obf: bootstrap.bnc._nrx
    field_3796: {
        field_3797: {
            field_2934: {
                method_658: () => number;
                method_2470: (arg0?: unknown) => unknown;
                method_2471: (arg0?: unknown) => unknown;
                method_3102: (arg0: number, arg1: boolean) => unknown;
                method_3107: (arg0: number) => number;
                getOffset: () => unknown[];
                method_2477: (arg0: { method_1680: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                method_2472: () => unknown;
                method_3395: () => unknown;
                method_2484: (arg0: number) => unknown;
                method_3106: () => unknown;
                method_3084: () => unknown;
                method_3085: () => unknown;
                method_3108: () => unknown;
                method_3109: () => unknown;
                method_2652: () => unknown;
                method_2650: () => unknown;
                method_2651: () => unknown;
                method_3110: () => unknown;
                method_3111: () => unknown;
                method_3112: () => unknown;
                method_3113: () => unknown;
                method_3114: () => unknown[];
                method_3120: () => unknown;
                method_3121: () => unknown;
                method_3115: () => unknown;
                method_3116: () => unknown;
                method_3117: () => unknown;
                method_3118: () => unknown;
                method_3119: () => unknown;
            };
            angle: unknown;
            x: number;
            field_1989: number;
            level: number;
            field_2381: number;
            field_3788: unknown;
            field_2378: number;
            field_3544: unknown;
            field_3556: unknown;
            field_3546: unknown;
            field_3547: unknown;
        };
        field_3798: {
            renderModel: {
                method_1035: () => unknown;
                method_1024: () => { method_990: unknown };
                method_780: (arg0: {
                    method_210: unknown;
                    getPos: unknown;
                    setPos: unknown;
                    method_214: unknown;
                    method_212: unknown;
                    method_213: unknown;
                    method_219: unknown;
                }) => void;
            };
        };
        height: number;
        field_3545: unknown;
        contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
    }[];
    // 831 obf: bootstrap.bnc._cux
    squareX: number;
    // 831 obf: bootstrap.bnc._cuy
    squareZ: number;
    // 831 obf: bootstrap.bnc._nry
    field_3799: boolean;
    // 831 obf: bootstrap.bnc._nsa
    field_3800: Packet | undefined;

    // 831 obf: bootstrap.bnc.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._fxh
            method_1641: () => {
                method_1681: () => unknown;
                method_1679: () => { method_1680: (arg0: unknown, arg1: unknown) => unknown };
                method_1828: (arg0: CoordFine, arg1: { method_3391: unknown }[], arg2: boolean) => number;
            };

            // 831 obf: bootstrap._iwj
            method_3392: () => number;

            // 831 obf: bootstrap._iwl
            method_3393: () => number;

            // 831 obf: bootstrap._fwu
            method_1290: () => { method_1059: (arg0: GraphNode) => void };

            // 831 obf: bootstrap._iyl
            method_3122: (arg0: unknown) => unknown;
        },
        arg4: {
            field_3797: {
                field_2934: {
                    method_658: () => number;
                    method_2470: (arg0?: unknown) => unknown;
                    method_2471: (arg0?: unknown) => unknown;
                    method_3102: (arg0: number, arg1: boolean) => unknown;
                    method_3107: (arg0: number) => number;
                    getOffset: () => unknown[];
                    method_2477: (arg0: { method_1680: unknown }, arg1: number, arg2: number, arg3: number, arg4: unknown) => number;
                    method_2472: () => unknown;
                    method_3395: () => unknown;
                    method_2484: (arg0: number) => unknown;
                    method_3106: () => unknown;
                    method_3084: () => unknown;
                    method_3085: () => unknown;
                    method_3108: () => unknown;
                    method_3109: () => unknown;
                    method_2652: () => unknown;
                    method_2650: () => unknown;
                    method_2651: () => unknown;
                    method_3110: () => unknown;
                    method_3111: () => unknown;
                    method_3112: () => unknown;
                    method_3113: () => unknown;
                    method_3114: () => unknown[];
                    method_3120: () => unknown;
                    method_3121: () => unknown;
                    method_3115: () => unknown;
                    method_3116: () => unknown;
                    method_3117: () => unknown;
                    method_3118: () => unknown;
                    method_3119: () => unknown;
                };
                angle: unknown;
                x: number;
                field_1989: number;
                level: number;
                field_2381: number;
                field_3788: unknown;
                field_2378: number;
                field_3544: unknown;
                field_3556: unknown;
                field_3546: unknown;
                field_3547: unknown;
            };
            field_3798: {
                renderModel: {
                    method_1035: () => unknown;
                    method_1024: () => { method_990: unknown };
                    method_780: (arg0: {
                        method_210: unknown;
                        getPos: unknown;
                        setPos: unknown;
                        method_214: unknown;
                        method_212: unknown;
                        method_213: unknown;
                        method_219: unknown;
                    }) => void;
                };
            };
            height: number;
            field_3545: unknown;
            contourHeights: { floorHeights: unknown[][]; ceilingHeights: unknown[][] };
        }[],
        arg5: number,
        arg6: number,
        arg7: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('558 ');
        }
        super(class_62.field_2463, AssetWorkerMessage2.field_2463, arg0);
        this.field_2162 = arg1;
        this.field_936 = arg2;
        this.field_3795 = arg3;
        this.field_3796 = arg4;
        this.squareX = arg5;
        this.squareZ = arg6;
        this.field_3799 = arg7;
        this.field_3800 = undefined;
    }

    // 831 obf: bootstrap.bnc._nsc
    method_3394(): Packet | undefined {
        return this.field_3800;
    }

    // 831 obf: bootstrap.bnc._drz
    method_1963(arg0?: unknown, arg1?: unknown): boolean {
        return true;
    }

    // 831 obf: bootstrap.bnc._dsb
    method_2698(arg0: {
        // 831 obf: bootstrap._gjx
        method_210: (arg0: unknown) => void;

        // 831 obf: bootstrap._jfm
        getPos: () => number;

        // 831 obf: bootstrap._jfk
        setPos: (arg0: number) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap._gjz
        method_212: (arg0: unknown) => void;

        // 831 obf: bootstrap._jfv
        method_213: (arg0: unknown) => void;

        // 831 obf: bootstrap._jge
        method_219: (arg0: unknown) => void;
    }): void {
        arg0.method_210(this.field_2162);
        let var1 = 0;
        const var2 = {};
        let var3 = 0;
        const var4 = arg0.getPos();
        arg0.setPos(var4 + 2);
        const var5 = this.field_3795.method_1641();
        const var6 = var5.method_1681();
        const var7 = var5.method_1679();
        for (let var8 = 0; var8 < this.field_3796.length; var8++) {
            const var9 = this.field_3796[var8];
            const var10 = var9.field_3797;
            if (var9.field_3798 === undefined || var9.field_3798.renderModel === undefined) {
                continue;
            }
            if (var9.field_3798.renderModel.method_1035()) {
                continue;
            }
            const var11 = (var10.field_2934.method_2470(var10.angle) as number) * MapConstants.field_912;
            const var12 = (var10.field_2934.method_2471(var10.angle) as number) * MapConstants.field_912;
            const var13 = this.squareX * MapConstants.field_924 + var10.x * MapConstants.field_912 + var11 / 2;
            const var14 = this.squareZ * MapConstants.field_924 + var10.field_1989 * MapConstants.field_912 + var12 / 2;
            const var15 = this.squareX * MapConstants.field_923 + var10.x;
            const var16 = this.squareZ * MapConstants.field_923 + var10.field_1989;
            let var17 = var10.level;
            if (var7.method_1680(var15, var16)) {
                var17++;
            }
            let var18 = 0;
            if (var10.field_2934.method_3102(var10.field_2381, !var10.field_3788)) {
                const var19 = var10.field_2934.method_3107(var10.field_2381);
                var18 = var19 === 0 ? (var9.field_3798.renderModel.method_1024().method_990 as () => number[])()[1] : var19;
            }
            arg0.method_214(var10.field_2378);
            arg0.method_210(var10.level);
            arg0.method_210(var17);
            arg0.method_210(var10.x - this.field_3795.method_3392());
            arg0.method_210(var10.field_1989 - this.field_3795.method_3393());
            const var20 = var10.field_2934.getOffset();
            arg0.method_212(
                (var10.x - this.field_3795.method_3392()) * MapConstants.field_912 + var11 / 2 + ((var20 === null ? 0 : var20[0]) as number)
            );
            arg0.method_212(var9.height);
            arg0.method_212(var20 === null ? 0 : var20[1]);
            arg0.method_212(
                (var10.field_1989 - this.field_3795.method_3393()) * MapConstants.field_912 +
                    var12 / 2 +
                    ((var20 === null ? 0 : var20[2]) as number)
            );
            arg0.method_212(var15);
            arg0.method_212(var16);
            arg0.method_213(var13);
            arg0.method_213(var14);
            arg0.method_212(var11);
            arg0.method_212(var12);
            arg0.method_212(var18);
            arg0.method_210(var10.field_2381);
            arg0.method_210(var10.angle);
            arg0.method_210(var10.field_3788 ? 1 : 0);
            const var21 = var10.field_2934.method_2477(var7, var10.level, var15, var16, var10.angle);
            arg0.method_210(var21 ?? -1);
            arg0.method_210(var10.field_2934.method_2472() ? 1 : 0);
            arg0.method_210(var10.field_2934.method_3395() ? 1 : 0);
            arg0.method_210(var10.field_2934.method_2484(var10.field_2381) ? 1 : 0);
            arg0.method_210(var10.field_3544 ? 1 : 0);
            arg0.method_210(var10.field_2934.method_3106() ? 1 : 0);
            arg0.method_210(var10.field_3556);
            arg0.method_210(var10.field_2934.method_3084());
            arg0.method_212(var10.field_2934.method_3085());
            arg0.method_210(var9.field_3545 ? 1 : 0);
            if (var9.contourHeights !== undefined) {
                const var22 = var9.contourHeights;
                if (var22.floorHeights !== undefined) {
                    arg0.method_210(1);
                    arg0.method_210(var22.floorHeights.length);
                    arg0.method_210(var22.floorHeights[0].length);
                    for (let var23 = 0; var23 < var22.floorHeights.length; var23++) {
                        for (let var24 = 0; var24 < var22.floorHeights[0].length; var24++) {
                            arg0.method_212(var22.floorHeights[var23][var24]);
                        }
                    }
                } else {
                    arg0.method_210(0);
                }
                if (var22.ceilingHeights !== undefined) {
                    arg0.method_210(1);
                    arg0.method_210(var22.ceilingHeights.length);
                    arg0.method_210(var22.ceilingHeights[0].length);
                    for (let var25 = 0; var25 < var22.ceilingHeights.length; var25++) {
                        for (let var26 = 0; var26 < var22.ceilingHeights[0].length; var26++) {
                            arg0.method_212(var22.ceilingHeights[var25][var26]);
                        }
                    }
                } else {
                    arg0.method_210(0);
                }
            } else {
                arg0.method_212(0);
            }
            arg0.method_212(var10.field_3546);
            arg0.method_210(var10.field_3547 ? 1 : 0);
            field_6310.level = var10.level;
            field_6310.field_1920[0] = var13;
            field_6310.field_1920[1] = var9.height;
            field_6310.field_1920[2] = var14;
            let var27 = var5.method_1828(field_6310, field_6311, false);
            if (var27 === -1) {
                var27 = 0;
            }
            arg0.method_210(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                arg0.method_212(field_6311[var28].method_3391());
            }
            arg0.method_212(var10.field_2934.method_2470());
            arg0.method_212(var10.field_2934.method_2471());
            arg0.method_212(var10.field_2934.method_3108());
            arg0.method_210(var10.field_2934.method_3109());
            arg0.method_212(var10.field_2934.method_2652());
            arg0.method_212(var10.field_2934.method_2650());
            arg0.method_212(var10.field_2934.method_2651());
            arg0.method_210(var10.field_2934.method_3110());
            arg0.method_212(var10.field_2934.method_3111());
            arg0.method_212(var10.field_2934.method_3112());
            arg0.method_219(var10.field_2934.method_3113());
            const var29 = var10.field_2934.method_3114();
            if (var29 !== undefined) {
                arg0.method_210(var29.length);
                for (let var30 = 0; var30 < var29.length; var30++) {
                    arg0.method_212(var29[var30]);
                }
                arg0.method_213(var10.field_2934.method_3120());
                arg0.method_213(var10.field_2934.method_3121());
                arg0.method_210(var10.field_2934.method_3115());
                arg0.method_210(var10.field_2934.method_3116());
                arg0.method_212(var10.field_2934.method_3117());
                arg0.method_212(var10.field_2934.method_3118());
                arg0.method_219(var10.field_2934.method_3119());
            } else {
                arg0.method_210(0);
            }
            const var31 = var10.field_2381 | ((var10.field_3544 ? 1 : 0) << 8) | (var10.field_2378 << 9);
            if ((var2 as typeof var2 & unknown[])[var31] === undefined) {
                (
                    var2 as typeof var2 &
                        {
                            method_1035: () => unknown;
                            method_1024: () => { method_990: unknown };
                            method_780: (arg0: {
                                method_210: unknown;
                                getPos: unknown;
                                setPos: unknown;
                                method_214: unknown;
                                method_212: unknown;
                                method_213: unknown;
                                method_219: unknown;
                            }) => void;
                        }[]
                )[var31] = var9.field_3798.renderModel;
                var3++;
            }
            var1++;
        }
        const var32 = arg0.getPos();
        arg0.setPos(var4);
        arg0.method_212(var1);
        arg0.setPos(var32);
        arg0.method_212(var3);
        for (const var33 in var2) {
            (arg0.method_214 as ((arg0: string) => void) & typeof arg0.method_214)(var33);
            (
                var2 as typeof var2 &
                    Record<
                        string,
                        {
                            method_780: (arg0: {
                                // 831 obf: bootstrap._gjx
                                method_210: (arg0: unknown) => void;

                                // 831 obf: bootstrap._jfm
                                getPos: () => number;

                                // 831 obf: bootstrap._jfk
                                setPos: (arg0: number) => void;

                                // 831 obf: bootstrap._jfw
                                method_214: (arg0: number) => void;

                                // 831 obf: bootstrap._gjz
                                method_212: (arg0: unknown) => void;

                                // 831 obf: bootstrap._jfv
                                method_213: (arg0: unknown) => void;

                                // 831 obf: bootstrap._jge
                                method_219: (arg0: unknown) => void;
                            }) => void;
                        }
                    >
            )[var33].method_780(arg0);
        }
    }

    // 831 obf: bootstrap.bnc._dsc
    method_2781(arg0: Packet): BuildCombinedLocationWorker {
        this.method_2698(
            arg0 as {
                // 831 obf: bootstrap._gjx
                method_210: (arg0: unknown) => void;

                // 831 obf: bootstrap._jfm
                getPos: () => number;

                // 831 obf: bootstrap._jfk
                setPos: (arg0: number) => void;

                // 831 obf: bootstrap._jfw
                method_214: (arg0: number) => void;

                // 831 obf: bootstrap._gjz
                method_212: (arg0: unknown) => void;

                // 831 obf: bootstrap._jfv
                method_213: (arg0: unknown) => void;

                // 831 obf: bootstrap._jge
                method_219: (arg0: unknown) => void;
            }
        );
        arg0.setPos(0);
        return new BuildCombinedLocationWorker(arg0);
    }

    // 831 obf: bootstrap.bnc._dse
    method_2699(arg0: Packet | undefined, arg1: number): { field_3793: CombinedLocation[]; field_3794: Location[] } {
        let var1: ModelRT7;

        if (this.field_3799) {
            this.field_3800 = new Packet(arg1);
            arg0!.method_244(this.field_3800.getData(), 0, arg1);
            arg0 = this.field_3800;
            arg0.setPos(0);
        }

        const var3 = this.field_3795.method_1641();
        const var4 = var3.method_1681();
        const var5 = new Array<CombinedLocation>(arg0!.method_226());
        for (let var6 = 0; var6 < var5.length; var6++) {
            const var7 = arg0!.g1() === 1;
            const var8 = arg0!.g1() === 1;
            const var9 = arg0!.g1() === 1;
            const var10 = arg0!.g1() === 1;
            const var11 = arg0!.method_226();
            const var12: Uint32Array = new Uint32Array(var11);
            for (let var13 = 0; var13 < var11; var13++) {
                var12[var13] = arg0!.method_226();
            }
            const var14 = arg0!.method_226();
            const var15 = new Array<unknown>(var14);
            for (let var16 = 0; var16 < var14; var16++) {
                const var17 = (var15[var16] = {});
                (var17 as typeof var17 & { field_3747: number }).field_3747 = arg0!.method_226();
                const var18: Float32Array = new Float32Array(3);
                var18[0] = arg0!.g3();
                var18[1] = arg0!.g3();
                var18[2] = arg0!.g3();
                (var17 as typeof var17 & { field_3752: Float32Array<ArrayBufferLike> }).field_3752 = var18;
                (var17 as typeof var17 & { field_3763: number }).field_3763 = arg0!.method_226();
                (var17 as typeof var17 & { field_3764: number }).field_3764 = arg0!.method_226();
                (var17 as typeof var17 & { field_3748: number }).field_3748 = arg0!.method_226();
                (var17 as typeof var17 & { field_3750: number }).field_3750 = arg0!.method_226();
                (var17 as typeof var17 & { field_3751: number }).field_3751 = arg0!.method_226();
                (var17 as typeof var17 & { field_3749: number }).field_3749 = arg0!.g1();
                (var17 as typeof var17 & { field_3753: number }).field_3753 = arg0!.g1();
                (var17 as typeof var17 & { field_3754: number }).field_3754 = arg0!.method_226();
                (var17 as typeof var17 & { field_3755: number }).field_3755 = arg0!.method_226();
                (var17 as typeof var17 & { field_3756: number }).field_3756 = arg0!.method_182();
            }
            const var19 = arg0!.method_226();
            const var20 = new Array<unknown>(var19);
            for (let var21 = 0; var21 < var19; var21++) {
                const var22 = (var20[var21] = {});
                const var23 = arg0!.g1();
                (var22 as typeof var22 & { bgsound_random: Uint32Array<ArrayBuffer> }).bgsound_random = new Uint32Array(var23);
                for (let var24 = 0; var24 < var23; var24++) {
                    (var22 as typeof var22 & { bgsound_random: number[] }).bgsound_random[var24] = arg0!.method_226();
                }
                (var22 as typeof var22 & { bgsound_mindelay: number }).bgsound_mindelay = arg0!.g3();
                (var22 as typeof var22 & { bgsound_maxdelay: number }).bgsound_maxdelay = arg0!.g3();
                const var25: Float32Array = new Float32Array(3);
                var25[0] = arg0!.g3();
                var25[1] = arg0!.g3();
                var25[2] = arg0!.g3();
                (var22 as typeof var22 & { field_3752: Float32Array<ArrayBufferLike> }).field_3752 = var25;
                (var22 as typeof var22 & { field_3763: number }).field_3763 = arg0!.method_226();
                (var22 as typeof var22 & { field_3764: number }).field_3764 = arg0!.method_226();
                (var22 as typeof var22 & { field_3748: number }).field_3748 = arg0!.method_226();
                (var22 as typeof var22 & { field_3750: number }).field_3750 = arg0!.method_226();
                (var22 as typeof var22 & { field_3751: number }).field_3751 = arg0!.method_226();
                (var22 as typeof var22 & { field_3749: number }).field_3749 = arg0!.g1();
                (var22 as typeof var22 & { field_3753: number }).field_3753 = arg0!.g1();
                (var22 as typeof var22 & { field_3754: number }).field_3754 = arg0!.method_226();
                (var22 as typeof var22 & { field_3755: number }).field_3755 = arg0!.method_226();
                (var22 as typeof var22 & { field_3756: number }).field_3756 = arg0!.method_182();
            }
            const var26 = arg0!.method_226();
            const var27 = new Array<{ field_2456: unknown; field_2378: number; field_2934: unknown }>(var26);
            for (let var28 = 0; var28 < var26; var28++) {
                const var29 = (var27[var28] = {} as { field_2456: boolean; field_2378: number; field_2934: unknown });
                (var29 as typeof var29 & { field_1504: number }).field_1504 = arg0!.g4();
                (var29 as typeof var29 & { level: number }).level = arg0!.method_225();
                (var29 as typeof var29 & { field_3740: number }).field_3740 = arg0!.g1();
                (var29 as typeof var29 & { field_2160: number }).field_2160 = arg0!.method_225();
                if ((var29 as typeof var29 & { field_2160: number }).field_2160 === -1) {
                    (var29 as typeof var29 & { field_2160: unknown }).field_2160 = undefined;
                }
                const var30 = arg0!.method_226();
                const var31 = arg0!.method_226();
                const var32 = arg0!.method_226();
                (var29 as typeof var29 & { field_1497: unknown }).field_1497 = AABB({ field_1331: arg0 });
                const var33 = new Float32Array(3);
                var33[0] = arg0!.method_226();
                var33[1] = arg0!.method_226();
                var33[2] = arg0!.method_226();
                (var29 as typeof var29 & { field_3741: Float32Array<ArrayBuffer> }).field_3741 = var33;
                const var34 = arg0!.g1();
                const var35 = arg0!.g1();
                var29.field_2456 = arg0!.g1() === 1;
                if (var29.field_2456) {
                    var29.field_2378 = arg0!.g4();
                    (var29 as typeof var29 & { field_2379: number }).field_2379 = var31;
                    (var29 as typeof var29 & { field_2380: number }).field_2380 = var32;
                    (var29 as typeof var29 & { field_2381: number }).field_2381 = arg0!.g1();
                    (var29 as typeof var29 & { angle: number }).angle = arg0!.g1();
                    (var29 as typeof var29 & { field_3543: boolean }).field_3543 = arg0!.g1() === 1;
                    (var29 as typeof var29 & { field_3735: number }).field_3735 = var30;
                }
                (var29 as typeof var29 & { field_3739: boolean }).field_3739 = arg0!.g1() === 1;
                if (var30 !== 0) {
                    (
                        var4 as {
                            method_2830: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number) => void;
                        }
                    ).method_2830((var29 as typeof var29 & { field_3740: unknown }).field_3740, var31, var32, var34, var35, var30);
                }
            }
            _ntm: for (let var36 = 0; var36 < var27.length; var36++) {
                const var37 = var27[var36];
                if (var37.field_2456) {
                    const var38 = var37.field_2378;
                    for (let var39 = 0; var39 < this.field_3796.length; var39++) {
                        if (this.field_3796[var39].field_3797.field_2934.method_658() === var38) {
                            var37.field_2934 = this.field_3796[var39].field_3797.field_2934;
                            continue _ntm;
                        }
                    }
                }
            }
            const var40 = new GraphNode();
            this.field_3795.method_1290().method_1059(var40);
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_936,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_3799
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
                this.field_936,
                var40,
                this.field_3795,
                var3,
                var7,
                var8,
                var9,
                var10,
                var1,
                var15,
                var20,
                (var3 as typeof var3 & { method_3396: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_3396(var12),
                this.field_3795.method_3122(var40.method_1678()),
                var27
            );
            var40.method_1886(var5[var6]);
        }
        const var41 = new Array<Location>(arg0!.method_226());

        const var2: {
            // 831 obf: bootstrap.bnc._iwf
            field_3793: CombinedLocation[];
            // 831 obf: bootstrap.bnc._ntn
            field_3794: Location[];
        } = {
            field_3793: var5,
            field_3794: var41
        };

        for (let var42 = 0; var42 < var41.length; var42++) {
            const var43 = arg0!.method_225();
            let var44: number | undefined = arg0!.method_225();
            if (var44 === -1) {
                var44 = undefined;
            }
            const var45 = arg0!.g4();
            const var46 = arg0!.g1() === 1;
            const var47 = arg0!.g1();
            const var48 = arg0!.g1();
            const var49 = arg0!.g1() === 1;
            const var50 = arg0!.method_226();
            const var51 = arg0!.g1() === 1;
            const var52 = arg0!.method_226();
            const var53 = arg0!.method_226();
            const var54 = arg0!.g1();
            const var55 = arg0!.g1();
            const var56: Uint32Array = new Uint32Array(var55);
            for (let var57 = 0; var57 < var55; var57++) {
                var56[var57] = arg0!.method_226();
            }
            const var58 = new GraphNode();
            var1 = new ModelRT7(
                undefined,
                undefined,
                this.field_936,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg0,
                !this.field_3799
            );
            const var59 = (var41[var42] = new Location(
                var58,
                this.field_3795,
                var3,
                var43,
                var45,
                var47,
                var48,
                var49,
                var46,
                var52,
                var53,
                var52 - this.squareX * MapConstants.field_923 - this.field_3795.method_3392(),
                var53 - this.squareZ * MapConstants.field_923 - this.field_3795.method_3393(),
                var44,
                (var3 as typeof var3 & { method_3396: (arg0: Uint32Array<ArrayBufferLike>) => unknown }).method_3396(var56),
                var50,
                var51,
                var1
            ));
            var59.method_1646(LODLevel.field_660);
            var59.method_3090(var54);
            var58.method_1886(var59);
        }
        return var2;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
