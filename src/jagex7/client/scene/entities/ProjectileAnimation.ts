import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../../GameStateManager';
import type { NPCList } from '../NPCList';
import type { PlayerList } from '../PlayerList';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { Client } from '../../../../Client';
import type { EffectAnimType } from '../../../game/runetek5/config/effectanimtype/EffectAnimType';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import { FastPool } from '../../../datastructure/FastPool';
import { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AngleUtils_ } from '../../../math/AngleUtils';

// 783 obf: bootstrap.bcm.d
const field_6024 = new (
    FastPool as (new (
        arg0: () => Float32Array<ArrayBufferLike>,
        arg1: (this: { fill: (arg0: number) => void }) => void,
        arg2: undefined,
        arg3: number
    ) => FastPool) &
        typeof FastPool
)(
    () => {
        return vec3.create();
    },
    function release(this: { fill: (arg0: number) => void }): void {
        this.fill(0);
    },
    undefined,
    50
);
// 783 obf: bootstrap.bcm.a
const field_6025 = new (
    FastPool as (new (
        arg0: () => Float32Array<ArrayBuffer>,
        arg1: (this: { fill: (arg0: number) => void }) => void,
        arg2: undefined,
        arg3: number
    ) => FastPool) &
        typeof FastPool
)(
    () => {
        return quat4.create();
    },
    function release(this: { fill: (arg0: number) => void }): void {
        this.fill(0);
    },
    undefined,
    50
);
// 783 obf: bootstrap.bcm.c
const field_6026 = new (
    FastPool as (new (
        arg0: () => Float32Array<ArrayBuffer>,
        arg1: (this: { fill: (arg0: number) => void }) => void,
        arg2: undefined,
        arg3: number
    ) => FastPool) &
        typeof FastPool
)(
    () => {
        return mat3_.create();
    },
    function release(this: { fill: (arg0: number) => void }): void {
        this.fill(0);
    },
    undefined,
    25
);

// 783 obf: bootstrap.bcm.b
// 783 obf: bootstrap.bcm
export const ProjectileAnimation = (arg0: {
    // 783 obf: bootstrap.node
    node: GraphNode;
    // 783 obf: bootstrap.parent
    parent: unknown;
    // 783 obf: bootstrap._csr
    world: unknown;
    // 783 obf: bootstrap.level
    level: number;
    // 783 obf: bootstrap._hk
    field_2814: typeof Client;
    // 783 obf: bootstrap._hm
    field_3235: unknown;
    // 783 obf: bootstrap._ejv
    field_963: number;
    // 783 obf: bootstrap._ejx
    field_962: number;
    // 783 obf: bootstrap._hmu
    field_3236: number;
    // 783 obf: bootstrap._hmv
    field_3237: number;
    // 783 obf: bootstrap._hmx
    field_3238: unknown;
    // 783 obf: bootstrap._hmy
    field_3239: number;
    // 783 obf: bootstrap._hmz
    field_3240: number;
    // 783 obf: bootstrap._hna
    field_3241: unknown;
    // 783 obf: bootstrap._hn
    field_3242: number;
    // 783 obf: bootstrap._hp
    field_3243: number;
    // 783 obf: bootstrap._hnc
    field_3244: number;
    // 783 obf: bootstrap._hnd
    field_3245: number;
    // 783 obf: bootstrap._hnf
    field_3246: number;
    // 783 obf: bootstrap._hq
    field_1387: number;
}) => {
    let method_7665: (initial?: boolean) => void;

    let var2 = {};
    let var3: typeof Client;
    let var4: unknown;
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;
    let var9: number;
    let var10: number;
    let var11: number;
    let var12: number;
    let var13: number;
    let var14: number;
    let var15: unknown;
    let var16: number;
    let var17: number;

    let var18: EffectAnimType | null = null;
    let var19: {
        // 783 obf: bootstrap._juq
        method_65: () => void;

        // 783 obf: bootstrap._sun
        method_1290: () => unknown;

        // 783 obf: bootstrap._il
        method_1009: (
            arg0: DrawableQueueManager,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown,
            arg5: AnimationBlender | undefined,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 783 obf: bootstrap._bre
        method_1120: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 783 obf: bootstrap._svq
        method_1314: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 783 obf: bootstrap._svg
        method_1302: () => unknown;

        // 783 obf: bootstrap._svh
        method_1303: () => unknown;

        // 783 obf: bootstrap._jus
        method_66: () => void;
    } | null = null;
    let var20: ParticleSystem | null = null;
    let var21: AnimationWrapper | null = null;
    let var22: AnimationBlender | undefined = new AnimationBlender();
    let var23: AnimationBlender | undefined = undefined;
    let var24 = false;
    let var25 = 0;
    let var26 = 0;
    let var27 = 0;
    let var28 = 0;
    let var29 = 0;
    const var30 = field_6024.get();
    const var31 = field_6024.get();
    const var32 = field_6025.get();
    const var33 = field_6025.get();
    const var34 = field_6026.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_2814 !== undefined && arg0.field_3235 !== undefined && arg0.field_963 !== undefined && arg0.field_962 !== undefined && arg0.field_3236 !== undefined && arg0.field_3237 !== undefined && arg0.field_3238 !== undefined && arg0.field_3239 !== undefined && arg0.field_3240 !== undefined && arg0.field_3241 !== undefined && arg0.field_3242 !== undefined && arg0.field_3243 !== undefined && arg0.field_3244 !== undefined && arg0.field_3245 !== undefined && arg0.field_3246 !== undefined && arg0.field_1387 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_2296, arg0.level);
        var3 = arg0.field_2814;
        var4 = arg0.field_3235;
        var5 = arg0.field_963;
        var6 = arg0.field_962;
        var7 = arg0.field_3236;
        var8 = arg0.field_3237;
        var15 = arg0.field_3238;
        var16 = arg0.field_3239;
        var17 = arg0.field_3240;
        const var37: unknown = arg0.field_3241;
        var9 = arg0.field_3242;
        var10 = arg0.field_3243;
        var11 = arg0.field_3244;
        var12 = arg0.field_3245;
        var14 = arg0.field_3246;
        if (arg0.field_1387 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_1387 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('1417 ');
    }
    (var2 as typeof var2 & { method_1350: (arg0: number) => boolean }).method_1350 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { method_2043: (arg0: unknown) => boolean }).method_2043 = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.field_2052.method_2019(Js5ConfigGroup_.field_1129.field_634, var4) as EffectAnimType | null;
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_1891(var3.field_159) as {
                // 783 obf: bootstrap._juq
                method_65: () => void;

                // 783 obf: bootstrap._sun
                method_1290: () => unknown;

                // 783 obf: bootstrap._il
                method_1009: (
                    arg0: { setDrawGathering: (arg0: number, arg1: boolean) => void; decreaseDrawCount: (arg0: number) => void },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: AnimationBlender | undefined,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 783 obf: bootstrap._bre
                method_1120: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 783 obf: bootstrap._svq
                method_1314: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 783 obf: bootstrap._svg
                method_1302: () => unknown;

                // 783 obf: bootstrap._svh
                method_1303: () => unknown;

                // 783 obf: bootstrap._jus
                method_66: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.method_65();
        }
        if (var20 === null && var19.method_1290() !== undefined) {
            var20 = new ParticleSystem({ field_159: var3.field_159 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.method_2207();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_2052: { method_2019: (arg0: number, arg1: unknown) => unknown };
                    field_2259: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                field_2052: var3.field_2052,
                field_2259: AnimationConstants.field_862
            });
        }
        if (!var21.method_921()) {
            const var2 = var18.method_1138();
            if (var2 === null) {
                return true;
            }
            var21.method_2043(var3.field_2052, var3.field_2517, AssetPriority.field_408, var4, var2, arg0);
        }
        var21.method_1497(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { method_2043: unknown }).method_2043;
    (
        var2 as typeof var2 & {
            method_1009: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_1009 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        (
            mat4.method_610 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_610
        )(arg2, var34);
        var19!.method_1009(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_1055();
            arg0.setDrawGathering(RenderPassType.field_369, false);
            if (!var1!.method_707(EffectId.field_370)) {
                var20.method_1009(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_369);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_610 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_610
        )(arg1, var34);
        var19!.method_1120(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_1055();
            if (!var1!.method_707(EffectId.field_370) && !var1!.method_707(EffectId.field_369)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (
        var2 as typeof var2 & { method_1648: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
    ).method_1648 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
        if ((var2 as typeof var2 & { method_1649: (arg0: unknown) => unknown }).method_1649(arg0)) {
            if (!var24 || arg4 < var5) {
                (var2 as typeof var2 & { method_1651: (arg0: boolean) => void }).method_1651(false);
                return;
            }
            if (var21 !== null && var21.method_921()) {
                var21.method_1527(var22, false);
                var23 = var22;
            } else {
                var23 = undefined;
            }
            (var2 as typeof var2 & { method_1647: () => void }).method_1647();
            if (var20 !== null) {
                var19!.method_1314(var20, arg1, var23);
            }
            (var2 as typeof var2 & { method_1651: (arg0: boolean) => void }).method_1651(true);
        } else if (!(var2 as typeof var2 & { method_1650: () => unknown }).method_1650()) {
            return;
        }

        (var2 as typeof var2 & { method_1653: (arg0: boolean) => void }).method_1653(true);
    };

    (var2 as typeof var2 & { method_1647: () => void }).method_1647 = () => {
        if (var21 !== null && var21.method_1094()) {
            (var2 as typeof var2 & { method_1646: (arg0: number) => void }).method_1646(DrawableSortFlags.field_2290);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.field_2289;
        }
        if (var19 !== null) {
            if (var19.method_1302()) {
                var1 |= DrawableSortFlags.field_2289;
            }
            if (var19.method_1303()) {
                var1 |= DrawableSortFlags.field_2287;
            }
        }
        (var2 as typeof var2 & { method_1646: (arg0: number) => void }).method_1646(var1);
    };

    (var2 as typeof var2 & { method_3446: (arg0: number) => void }).method_3446 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_7665();
            (var2 as typeof var2 & { method_1337: () => { method_615: (arg0: unknown) => void } }).method_1337().method_615(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            method_1632: () => {
                                method_1671: () => { method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .method_1632()
                        .method_1671()
                        .method_1672(
                            (var2 as typeof var2 & { method_1656: () => unknown }).method_1656(),
                            (var31 as unknown[])[0],
                            (var31 as unknown[])[2],
                            true
                        ) + var16;
            } else if (var13 !== -1) {
                (var30 as number[])[1] += var28 + 0.5 * var29;
                var28 += var29;
            } else {
                (var30 as number[])[1] += var28;
            }

            (var2 as typeof var2 & { method_1337: () => { method_1448: (arg0: unknown) => void } }).method_1337().method_1448(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.method_626(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_1324(var25, var26);
            quat4.method_626(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.method_598 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_598
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { method_1337: () => { method_1452: (arg0: unknown) => void } }).method_1337().method_1452(var33);
        }
    };

    method_7665 = (initial = false) => {
        const var1 = method_7667(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.method_745(var31);
            var2_2 = var1.method_1656();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1656: () => number }).method_1656();
        } else {
            return;
        }

        const var3_2 = var3.field_1693.method_1746();
        (var2 as typeof var2 & { method_1337: () => { method_615: (arg0: unknown) => void } }).method_1337().method_615(var30);
        const var4 = var6 + 1 - var3_2;
        var25 = ((var31 as number[])[0] - (var30 as number[])[0]) / var4;
        var26 = ((var31 as number[])[2] - (var30 as number[])[2]) / var4;
        var27 = Math.sqrt(var25 * var25 + var26 * var26);
        if (initial && var13 !== -1) {
            var28 = var27 * Math.tan(var13);
            return;
        }
        const var5 =
            (
                var2 as typeof var2 & {
                    method_1632: () => {
                        method_1671: () => { method_1672: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1632()
                .method_1671()
                .method_1672(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_7666 = (): void => {
        let var1 = 0;
        const var2_2 = method_7667(var7);
        if (var2_2 !== undefined) {
            var2_2.method_745(var30);
            var1 = var2_2.method_1656();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1656: () => number }).method_1656();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    method_1632: () => {
                        method_1671: () => { method_1672: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1632()
                .method_1671()
                .method_1672(var1, (var30 as unknown[])[0], (var30 as unknown[])[2], true) + var16;
        const var3 = var11 - var9;
        const var4 = var12 - var10;
        if (var3 !== 0 || var4 !== 0) {
            const var5 = Math.sqrt(var3 * var3 + var4 * var4);
            (var30 as number[])[0] += (var3 * var14) / var5;
            (var30 as number[])[2] += (var4 * var14) / var5;
        }
        if (var15) {
            (var30 as number[])[1] += var16;
        }
        (var2 as typeof var2 & { method_1337: () => { method_1448: (arg0: unknown) => void } }).method_1337().method_1448(var30);
    };

    const method_7667 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.field_2702.method_1748(-arg0 - 1);
            } else {
                return var3.field_2701.method_2343(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { method_68: () => void }).method_68 = (): void => {
        if (var19 !== null) {
            var19.method_66();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.method_68();
        }
        (var2 as typeof var2 & { method_1337: () => { method_1446: () => void } }).method_1337().method_1446();
        field_6024.method_3(var30);
        field_6024.method_3(var31);
        field_6025.method_3(var32);
        field_6025.method_3(var33);
        field_6026.method_3(var34);
    };
    method_7666();
    method_7665(true);
    return var2;
};
