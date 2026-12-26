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

// 789 obf: bootstrap.ih.d
const field_6065 = new (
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
// 789 obf: bootstrap.ih.a
const field_6066 = new (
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
// 789 obf: bootstrap.ih.c
const field_6067 = new (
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

// 789 obf: bootstrap.ih.b
// 789 obf: bootstrap.ih
export const ProjectileAnimation = (arg0: {
    // 789 obf: bootstrap.node
    node: GraphNode;
    // 789 obf: bootstrap.parent
    parent: unknown;
    // 789 obf: bootstrap._ctl
    world: unknown;
    // 789 obf: bootstrap.level
    level: number;
    // 789 obf: bootstrap._hk
    field_1481: typeof Client;
    // 789 obf: bootstrap._hl
    field_2694: unknown;
    // 789 obf: bootstrap._emg
    field_710: number;
    // 789 obf: bootstrap._emi
    field_712: number;
    // 789 obf: bootstrap._hpm
    field_2695: number;
    // 789 obf: bootstrap._hpn
    field_2696: number;
    // 789 obf: bootstrap._hpo
    field_2697: unknown;
    // 789 obf: bootstrap._hpq
    field_2698: number;
    // 789 obf: bootstrap._hpr
    field_2699: number;
    // 789 obf: bootstrap._hps
    field_2700: unknown;
    // 789 obf: bootstrap._hn
    field_2701: number;
    // 789 obf: bootstrap._hq
    field_2702: number;
    // 789 obf: bootstrap._hpu
    field_2703: number;
    // 789 obf: bootstrap._hpw
    field_2704: number;
    // 789 obf: bootstrap._hpx
    field_2705: number;
    // 789 obf: bootstrap._hr
    field_717: number;
}) => {
    let method_7760: (initial?: boolean) => void;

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
        // 789 obf: bootstrap._jxe
        method_166: () => void;

        // 789 obf: bootstrap._teo
        method_1008: () => unknown;

        // 789 obf: bootstrap._ir
        method_647: (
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

        // 789 obf: bootstrap._brn
        method_870: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 789 obf: bootstrap._tfi
        method_1032: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 789 obf: bootstrap._tfa
        method_1020: () => unknown;

        // 789 obf: bootstrap._tfb
        method_1021: () => unknown;

        // 789 obf: bootstrap._jxf
        method_167: () => void;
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
    const var30 = field_6065.get();
    const var31 = field_6065.get();
    const var32 = field_6066.get();
    const var33 = field_6066.get();
    const var34 = field_6067.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1481 !== undefined && arg0.field_2694 !== undefined && arg0.field_710 !== undefined && arg0.field_712 !== undefined && arg0.field_2695 !== undefined && arg0.field_2696 !== undefined && arg0.field_2697 !== undefined && arg0.field_2698 !== undefined && arg0.field_2699 !== undefined && arg0.field_2700 !== undefined && arg0.field_2701 !== undefined && arg0.field_2702 !== undefined && arg0.field_2703 !== undefined && arg0.field_2704 !== undefined && arg0.field_2705 !== undefined && arg0.field_717 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1668, arg0.level);
        var3 = arg0.field_1481;
        var4 = arg0.field_2694;
        var5 = arg0.field_710;
        var6 = arg0.field_712;
        var7 = arg0.field_2695;
        var8 = arg0.field_2696;
        var15 = arg0.field_2697;
        var16 = arg0.field_2698;
        var17 = arg0.field_2699;
        const var37: unknown = arg0.field_2700;
        var9 = arg0.field_2701;
        var10 = arg0.field_2702;
        var11 = arg0.field_2703;
        var12 = arg0.field_2704;
        var14 = arg0.field_2705;
        if (arg0.field_717 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_717 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('955 ');
    }
    (var2 as typeof var2 & { method_1237: (arg0: number) => boolean }).method_1237 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { method_1537: (arg0: unknown) => boolean }).method_1537 = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.field_1523.method_1493(Js5ConfigGroup_.field_493.field_480, var4) as EffectAnimType | null;
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_2847(var3.field_259) as {
                // 789 obf: bootstrap._jxe
                method_166: () => void;

                // 789 obf: bootstrap._teo
                method_1008: () => unknown;

                // 789 obf: bootstrap._ir
                method_647: (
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

                // 789 obf: bootstrap._brn
                method_870: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 789 obf: bootstrap._tfi
                method_1032: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 789 obf: bootstrap._tfa
                method_1020: () => unknown;

                // 789 obf: bootstrap._tfb
                method_1021: () => unknown;

                // 789 obf: bootstrap._jxf
                method_167: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.method_166();
        }
        if (var20 === null && var19.method_1008() !== undefined) {
            var20 = new ParticleSystem({ field_259: var3.field_259 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.method_2291();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1523: { method_1493: (arg0: number, arg1: unknown) => unknown };
                    field_1527: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                field_1523: var3.field_1523,
                field_1527: AnimationConstants.field_645
            });
        }
        if (!var21.method_856()) {
            const var2 = var18.method_411();
            if (var2 === null) {
                return true;
            }
            var21.method_1537(var3.field_1523, var3.field_1585, AssetPriority.field_605, var4, var2, arg0);
        }
        var21.method_1512(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { method_1537: unknown }).method_1537;
    (
        var2 as typeof var2 & {
            method_647: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_647 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        (
            mat4.method_417 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_417
        )(arg2, var34);
        var19!.method_647(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_715();
            arg0.setDrawGathering(RenderPassType.field_541, false);
            if (!var1!.method_459(EffectId.field_542)) {
                var20.method_647(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_541);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_417 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_417
        )(arg1, var34);
        var19!.method_870(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_715();
            if (!var1!.method_459(EffectId.field_542) && !var1!.method_459(EffectId.field_541)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (
        var2 as typeof var2 & { method_1414: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
    ).method_1414 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
        if ((var2 as typeof var2 & { method_1415: (arg0: unknown) => unknown }).method_1415(arg0)) {
            if (!var24 || arg4 < var5) {
                (var2 as typeof var2 & { method_1417: (arg0: boolean) => void }).method_1417(false);
                return;
            }
            if (var21 !== null && var21.method_856()) {
                var21.method_1254(var22, false);
                var23 = var22;
            } else {
                var23 = undefined;
            }
            (var2 as typeof var2 & { method_1413: () => void }).method_1413();
            if (var20 !== null) {
                var19!.method_1032(var20, arg1, var23);
            }
            (var2 as typeof var2 & { method_1417: (arg0: boolean) => void }).method_1417(true);
        } else if (!(var2 as typeof var2 & { method_1416: () => unknown }).method_1416()) {
            return;
        }

        (var2 as typeof var2 & { method_1419: (arg0: boolean) => void }).method_1419(true);
    };

    (var2 as typeof var2 & { method_1413: () => void }).method_1413 = () => {
        if (var21 !== null && var21.method_977()) {
            (var2 as typeof var2 & { method_1412: (arg0: number) => void }).method_1412(DrawableSortFlags.field_1558);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.field_1557;
        }
        if (var19 !== null) {
            if (var19.method_1020()) {
                var1 |= DrawableSortFlags.field_1557;
            }
            if (var19.method_1021()) {
                var1 |= DrawableSortFlags.field_1555;
            }
        }
        (var2 as typeof var2 & { method_1412: (arg0: number) => void }).method_1412(var1);
    };

    (var2 as typeof var2 & { method_3201: (arg0: number) => void }).method_3201 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_7760();
            (var2 as typeof var2 & { method_1266: () => { method_422: (arg0: unknown) => void } }).method_1266().method_422(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            method_1397: () => {
                                method_1438: () => { method_1439: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .method_1397()
                        .method_1438()
                        .method_1439(
                            (var2 as typeof var2 & { method_1422: () => unknown }).method_1422(),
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

            (var2 as typeof var2 & { method_1266: () => { method_1797: (arg0: unknown) => void } }).method_1266().method_1797(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.method_567(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_1575(var25, var26);
            quat4.method_567(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.method_371 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_371
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { method_1266: () => { method_1804: (arg0: unknown) => void } }).method_1266().method_1804(var33);
        }
    };

    method_7760 = (initial = false) => {
        const var1 = method_7762(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.method_573(var31);
            var2_2 = var1.method_1422();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1422: () => number }).method_1422();
        } else {
            return;
        }

        const var3_2 = var3.field_1482.method_1492();
        (var2 as typeof var2 & { method_1266: () => { method_422: (arg0: unknown) => void } }).method_1266().method_422(var30);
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
                    method_1397: () => {
                        method_1438: () => { method_1439: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1397()
                .method_1438()
                .method_1439(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_7761 = (): void => {
        let var1 = 0;
        const var2_2 = method_7762(var7);
        if (var2_2 !== undefined) {
            var2_2.method_573(var30);
            var1 = var2_2.method_1422();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1422: () => number }).method_1422();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    method_1397: () => {
                        method_1438: () => { method_1439: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1397()
                .method_1438()
                .method_1439(var1, (var30 as unknown[])[0], (var30 as unknown[])[2], true) + var16;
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
        (var2 as typeof var2 & { method_1266: () => { method_1797: (arg0: unknown) => void } }).method_1266().method_1797(var30);
    };

    const method_7762 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.field_1663.method_1629(-arg0 - 1);
            } else {
                return var3.field_1662.method_1638(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { method_135: () => void }).method_135 = (): void => {
        if (var19 !== null) {
            var19.method_167();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.method_135();
        }
        (var2 as typeof var2 & { method_1266: () => { method_1791: () => void } }).method_1266().method_1791();
        field_6065.method_29(var30);
        field_6065.method_29(var31);
        field_6066.method_29(var32);
        field_6066.method_29(var33);
        field_6067.method_29(var34);
    };
    method_7761();
    method_7760(true);
    return var2;
};
