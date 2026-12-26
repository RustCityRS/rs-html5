import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { EffectAnimType } from '../../../game/runetek5/config/effectanimtype/EffectAnimType';
import { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import { AssetPriority } from '../../../game/runetek5/assetbuilder/AssetPriority';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';

// 789 obf: bootstrap.bfu.a
// 789 obf: bootstrap.bfu
export const SpotAnimation = (arg0: {
    // 789 obf: bootstrap.node
    node: GraphNode;
    // 789 obf: bootstrap.parent
    parent: unknown;
    // 789 obf: bootstrap._ctl
    world: unknown;
    // 789 obf: bootstrap.level
    level: number;
    // 789 obf: bootstrap._hk
    field_1481: {
        method_1784: () => { method_1629: () => unknown };
        field_1523: { method_1493: (arg0: number, arg1: unknown) => unknown };
        field_259: unknown;
        field_1585: unknown;
    };
    // 789 obf: bootstrap._hl
    field_2694: number;
    // 789 obf: bootstrap._hn
    field_2701: number;
    // 789 obf: bootstrap._ho
    field_2706: unknown;
    // 789 obf: bootstrap._hq
    field_2702: number;
    // 789 obf: bootstrap._hpz
    field_2707: unknown;
    // 789 obf: bootstrap._hr
    field_717: number;
    // 789 obf: bootstrap._hs
    field_1528: unknown;
    // 789 obf: bootstrap._ezs
    entity: unknown;
    // 789 obf: bootstrap._hw
    field_1545: unknown;
}) => {
    let var1 = {};
    let var2: {
        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1629: () => unknown };
        // 789 obf: bootstrap._ih
        field_1523: { method_1493: (arg0: number, arg1: unknown) => unknown };
        // 789 obf: bootstrap._bj
        field_259: unknown;
        // 789 obf: bootstrap._ckn
        field_1585: unknown;
    };
    let var3: number;
    let var4: number;
    let var5: unknown;
    let var6: number;
    let var7: number;
    let var8: number;
    let var9: number;
    let var10: unknown;
    let var11: EffectAnimType | null = null;
    let var12: {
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
            arg4: Float32Array,
            arg5: AnimationBlender | null,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 789 obf: bootstrap._brn
        method_870: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 789 obf: bootstrap._ftq
        method_1005: () => unknown;

        // 789 obf: bootstrap._tfi
        method_1032: (
            arg0: ParticleSystem | null,
            arg1: unknown,
            arg2: AnimationBlender | null,
            arg3: number | undefined,
            arg4: boolean
        ) => void;

        // 789 obf: bootstrap._tfa
        method_1020: () => unknown;

        // 789 obf: bootstrap._tfb
        method_1021: () => unknown;

        // 789 obf: bootstrap._jxf
        method_167: () => void;
    } | null = null;
    let var13: ParticleSystem | null = null;
    let var14: AnimationWrapper | null = null;
    let var15: AnimationBlender | null = new AnimationBlender();
    let var16 = false;
    let var17 = undefined;
    let var18 = true;
    let var19 = false;
    let var20 = false;
    const var21 = mat3_.create();
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1481 !== undefined && arg0.field_2694 !== undefined && arg0.field_2701 !== undefined && arg0.field_2706 !== undefined && arg0.field_2702 !== undefined && arg0.field_2707 !== undefined && arg0.field_717 !== undefined && arg0.field_1528 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1667, arg0.level);
        var2 = arg0.field_1481;
        var3 = arg0.field_2694;
        var4 = arg0.field_2701;
        var5 = arg0.field_2706;
        var6 = arg0.field_2702;
        var7 = arg0.level;
        var8 = arg0.field_717;
        var10 = arg0.field_1528;
        if (arg0.field_2707) {
            var9 = AnimationConstants.field_645;
        }
        if (arg0.entity !== null) {
            if (arg0.entity === var2.method_1784().method_1629()) {
                var19 = true;
            }
            var18 = false;
        }
        if (arg0.field_1545 !== undefined) {
            var17 = arg0.field_1545;
        }
    } else {
        throw new Error('449 ');
    }
    (var1 as typeof var1 & { method_3567: () => unknown }).method_3567 = () => var3;

    (var1 as typeof var1 & { method_3568: () => boolean }).method_3568 = (): boolean => var18;

    (var1 as typeof var1 & { method_1237: () => boolean }).method_1237 = (): boolean => {
        if (var16 && (var14 === null || var14.method_1237())) {
            var20 = true;
        }
        const var1 = var16 && var14 !== null && var14.method_1237() && (var13 === null || var13.method_972() === 0);
        return var20 && var1;
    };

    (var1 as typeof var1 & { method_1537: (arg0: unknown, arg1: number) => boolean }).method_1537 = (
        arg0: unknown,
        arg1: number
    ): boolean => {
        if (var11 === null) {
            var11 = var2.field_1523.method_1493(Js5ConfigGroup_.field_493.field_480, var3) as EffectAnimType | null;
            if (var11 === null) {
                return false;
            }
            if (var9 === undefined) {
                if (var11.method_2845()) {
                    var9 = AnimationConstants.field_644;
                } else {
                    var9 = AnimationConstants.field_646;
                }
            }
        }
        if (var12 === null) {
            var12 = var11.method_2847(
                var2.field_259,
                (var1 as typeof var1 & { method_1424: (arg0: number, arg1: number, arg2: unknown) => number }).method_1424,
                (var1 as typeof var1 & { method_1427: (arg0: number, arg1: number) => number }).method_1427
            ) as {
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
                    arg4: Float32Array,
                    arg5: AnimationBlender | null,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 789 obf: bootstrap._brn
                method_870: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 789 obf: bootstrap._ftq
                method_1005: () => unknown;

                // 789 obf: bootstrap._tfi
                method_1032: (
                    arg0: ParticleSystem | null,
                    arg1: unknown,
                    arg2: AnimationBlender | null,
                    arg3: number | undefined,
                    arg4: boolean
                ) => void;

                // 789 obf: bootstrap._tfa
                method_1020: () => unknown;

                // 789 obf: bootstrap._tfb
                method_1021: () => unknown;

                // 789 obf: bootstrap._jxf
                method_167: () => void;
            } | null;
            if (var12 === null) {
                return false;
            }
            var12.method_166();
        }
        if (var13 === null && var12.method_1008() !== undefined) {
            var13 = new ParticleSystem({ field_259: var2.field_259 });
        }
        if (var14 === null) {
            const var1_2 = var11.method_2291();
            if (var1_2 === -1) {
                var16 = true;
                return true;
            }
            var14 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1523: { method_1493: (arg0: number, arg1: unknown) => unknown };
                    field_1527: number;
                    field_1544: unknown;
                    method_1513: unknown;
                    field_1545: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                field_1523: var2.field_1523,
                field_1527: var9,
                field_1544: var10,
                method_1513: (var1 as typeof var1 & { method_3569: unknown }).method_3569,
                field_1545: var17
            });
        }
        if (!var14.method_856()) {
            const var2_2 = var11.method_411();
            if (var2_2 === null) {
                return false;
            }
            var14.method_1537(var2.field_1523, var2.field_1585, AssetPriority.field_605, var3, var2_2, arg0);
        }
        if (var14.method_856()) {
            var14.method_1536();
            var16 = true;
        }
        let var3_2 = arg1;
        if (!var11.method_2845()) {
            var3_2 = 0;
        }
        var14.method_1512(arg0, var3_2);
        return var16;
    };
    const var22 = (var1 as typeof var1 & { method_1537: unknown }).method_1537;
    (
        var1 as typeof var1 & {
            method_647: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_647 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        if (!var20) {
            mat4.method_417(arg2, var21);
            var12!.method_647(arg0, arg3, arg1, arg2, var21, var15, false, arg4, undefined);
        }
        if (var13 !== null) {
            const var1 = EffectManager.method_715();
            arg0.setDrawGathering(RenderPassType.field_541, false);
            if (!var1!.method_459(EffectId.field_542)) {
                var13.method_647(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_541);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_417(arg1, var21);
        var12!.method_870(arg2, arg0, arg1, var21, var15, false, arg3, undefined);
        if (var13 !== null) {
            const var1 = EffectManager.method_715();
            if (!var1!.method_459(EffectId.field_542) && !var1!.method_459(EffectId.field_541)) {
                (var13.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var13.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_1414: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_1414 = function method_4844(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) {
        if ((var1 as typeof var1 & { method_1415: (arg0: unknown) => unknown }).method_1415(arg0)) {
            if (!var16 || (var14 !== null && (var14.method_1508() as number) > 0)) {
                (var1 as typeof var1 & { method_1417: (arg0: boolean) => void }).method_1417(false);
                return;
            }
            if (var14 !== null && var14.method_856()) {
                var14.method_1254(var15, false);
            } else {
                var15 = null;
            }
            if (var11 !== null && var11.method_2846()) {
                (
                    this as typeof this & {
                        method_1397: () => {
                            method_1438: () => { method_3374: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => void };
                        };
                    }
                )
                    .method_1397()
                    .method_1438()
                    .method_3374(var7, var12!.method_1005(), arg1, true);
            }
            (var1 as typeof var1 & { method_1413: () => void }).method_1413();
            if (var13 !== null) {
                var12!.method_1032(var13, arg1, var15, undefined, var20);
            }
            (var1 as typeof var1 & { method_1417: (arg0: boolean) => void }).method_1417(true);
            const var1_2 = EffectManager.method_715();
            const var2 = var1_2!.method_459(EffectId.field_542);
            if (var2 && var11 !== null && !var11.method_2705()) {
                (var1 as typeof var1 & { method_1419: (arg0: boolean) => void }).method_1419(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1416: () => unknown }).method_1416()) {
            return;
        }

        (var1 as typeof var1 & { method_1419: (arg0: boolean) => void }).method_1419(true);
    };

    (var1 as typeof var1 & { method_1413: () => void }).method_1413 = () => {
        if (var14 !== null && var14.method_977()) {
            (var1 as typeof var1 & { method_1412: (arg0: number) => void }).method_1412(DrawableSortFlags.field_1558);
            return;
        }
        let var1_2 = 0;
        if (var13 !== null) {
            var1_2 |= DrawableSortFlags.field_1557;
        }
        if (var12 !== null) {
            if (var12.method_1020()) {
                var1_2 |= DrawableSortFlags.field_1557;
            }
            if (var12.method_1021()) {
                var1_2 |= DrawableSortFlags.field_1555;
            }
        }
        (var1 as typeof var1 & { method_1412: (arg0: number) => void }).method_1412(var1_2);
    };

    (var1 as typeof var1 & { method_135: () => void }).method_135 = (): void => {
        if (var12 !== null) {
            var12.method_167();
            var12 = null;
        }
        var14 = null;
        var15 = null;
        var11 = null;
        if (var13 !== null) {
            var13.method_135();
        }
        (var1 as typeof var1 & { method_1266: () => { method_1791: () => void } }).method_1266().method_1791();
        (var1 as typeof var1 & { method_1431: () => void }).method_1431();
    };

    const method_7785 = (): void => {
        (var1 as typeof var1 & { method_1266: () => { method_1797: (arg0: unknown[]) => void } })
            .method_1266()
            .method_1797([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.method_567([0, 1, 0], var8, var1_2);
        (var1 as typeof var1 & { method_1266: () => { method_1804: (arg0: Float32Array<ArrayBuffer>) => void } })
            .method_1266()
            .method_1804(var1_2);
    };

    (var1 as typeof var1 & { method_3570: () => unknown }).method_3570 = () => {
        if (var14 === null) {
            return null;
        }
        return var14.method_1532();
    };

    (var1 as typeof var1 & { method_1805: () => number }).method_1805 = (): number => {
        if (var14 === null || var14.method_1532() === null) {
            return AnimationConstants.field_647;
        }
        return (var14.method_1532() as { method_1805: () => number }).method_1805();
    };

    (var1 as typeof var1 & { method_1544: () => boolean }).method_1544 = (): boolean => {
        if (var11 === null || var14 === null) {
            return false;
        }
        if (var11.method_2845()) {
            return var14.method_1544();
        }
        return false;
    };

    (var1 as typeof var1 & { method_1543: (arg0: number) => boolean }).method_1543 = (arg0: number): boolean => {
        if (var11 === null || var14 === null) {
            return true;
        }
        if (var11.method_2845()) {
            return var14.method_1543(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1430: () => void }).method_1430 = (): void => {
        (var1 as typeof var1 & { method_1432: () => void }).method_1432();
    };

    (
        var1 as typeof var1 & {
            method_3569: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: number
            ) => void;
        }
    ).method_3569 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ) => {
        const var1_2 = arg3 != -1 ? (arg2 * arg3) / 100 : arg2;
        let var2: number;
        if (arg4 === 0 && !var19) {
            return;
        }
        if (var19) {
            var2 = SoundShape.field_1166;
        } else {
            var2 = SoundShape.field_1162;
        }
        const var3 = (
            SoundSystem.method_1384 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1342: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1206: () => number } | undefined) &
                typeof SoundSystem.method_1384
        )(
            SoundType.field_1369,
            arg0,
            arg1,
            var1_2,
            SubBussType.field_1335,
            var1,
            var2,
            {
                field_1342: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { method_1393: () => number }).method_1393(),
            arg8
        );
        if (var3 !== undefined) {
            (var3 as typeof var3 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1434: (arg0: unknown) => void }).method_1434(var3);
        }
    };
    method_7785();
    return var1;
};
