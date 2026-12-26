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

// 822 obf: bootstrap.qo.a
// 822 obf: bootstrap.qo
export const SpotAnimation = (arg0: {
    // 822 obf: bootstrap.node
    node: GraphNode;
    // 822 obf: bootstrap.parent
    parent: unknown;
    // 822 obf: bootstrap._cue
    world: unknown;
    // 822 obf: bootstrap.level
    level: number;
    // 822 obf: bootstrap._hn
    field_1611: {
        method_1809: () => { method_1608: () => unknown };
        field_1488: { method_1505: (arg0: number, arg1: unknown) => unknown };
        field_236: unknown;
        field_1503: unknown;
    };
    // 822 obf: bootstrap._hp
    field_2992: number;
    // 822 obf: bootstrap._hq
    field_2993: number;
    // 822 obf: bootstrap._hr
    field_2994: unknown;
    // 822 obf: bootstrap._hs
    field_2995: number;
    // 822 obf: bootstrap._hug
    field_2996: unknown;
    // 822 obf: bootstrap._ht
    field_711: number;
    // 822 obf: bootstrap._hv
    field_1062: unknown;
    // 822 obf: bootstrap._fdl
    entity: unknown;
    // 822 obf: bootstrap._hx
    field_1489: unknown;
}) => {
    let var1 = {};
    let var2: {
        // 822 obf: bootstrap._cke
        method_1809: () => { method_1608: () => unknown };
        // 822 obf: bootstrap._ir
        field_1488: { method_1505: (arg0: number, arg1: unknown) => unknown };
        // 822 obf: bootstrap._bi
        field_236: unknown;
        // 822 obf: bootstrap._ckv
        field_1503: unknown;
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
        // 822 obf: bootstrap._kbw
        method_155: () => void;

        // 822 obf: bootstrap._tsl
        method_942: () => unknown;

        // 822 obf: bootstrap._jd
        method_334: (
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

        // 822 obf: bootstrap._brp
        method_601: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 822 obf: bootstrap._fwx
        method_939: () => unknown;

        // 822 obf: bootstrap._ttj
        method_966: (
            arg0: ParticleSystem | null,
            arg1: unknown,
            arg2: AnimationBlender | null,
            arg3: number | undefined,
            arg4: boolean
        ) => void;

        // 822 obf: bootstrap._ttb
        method_954: () => unknown;

        // 822 obf: bootstrap._ttd
        method_955: () => unknown;

        // 822 obf: bootstrap._kby
        method_156: () => void;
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
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1611 !== undefined && arg0.field_2992 !== undefined && arg0.field_2993 !== undefined && arg0.field_2994 !== undefined && arg0.field_2995 !== undefined && arg0.field_2996 !== undefined && arg0.field_711 !== undefined && arg0.field_1062 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1597, arg0.level);
        var2 = arg0.field_1611;
        var3 = arg0.field_2992;
        var4 = arg0.field_2993;
        var5 = arg0.field_2994;
        var6 = arg0.field_2995;
        var7 = arg0.level;
        var8 = arg0.field_711;
        var10 = arg0.field_1062;
        if (arg0.field_2996) {
            var9 = AnimationConstants.field_424;
        }
        if (arg0.entity !== null) {
            if (arg0.entity === var2.method_1809().method_1608()) {
                var19 = true;
            }
            var18 = false;
        }
        if (arg0.field_1489 !== undefined) {
            var17 = arg0.field_1489;
        }
    } else {
        throw new Error('744 ');
    }
    (var1 as typeof var1 & { method_2488: () => unknown }).method_2488 = () => var3;

    (var1 as typeof var1 & { method_2489: () => boolean }).method_2489 = (): boolean => var18;

    (var1 as typeof var1 & { method_1044: () => boolean }).method_1044 = (): boolean => {
        if (var16 && (var14 === null || var14.method_1044())) {
            var20 = true;
        }
        const var1 = var16 && var14 !== null && var14.method_1044() && (var13 === null || var13.method_925() === 0);
        return var20 && var1;
    };

    (var1 as typeof var1 & { method_1529: (arg0: unknown, arg1: number) => boolean }).method_1529 = (
        arg0: unknown,
        arg1: number
    ): boolean => {
        if (var11 === null) {
            var11 = var2.field_1488.method_1505(Js5ConfigGroup_.field_627.field_614, var3) as EffectAnimType | null;
            if (var11 === null) {
                return false;
            }
            if (var9 === undefined) {
                if (var11.method_2490()) {
                    var9 = AnimationConstants.field_423;
                } else {
                    var9 = AnimationConstants.field_425;
                }
            }
        }
        if (var12 === null) {
            var12 = var11.method_2452(
                var2.field_236,
                (var1 as typeof var1 & { method_1660: (arg0: number, arg1: number, arg2: unknown) => number }).method_1660,
                (var1 as typeof var1 & { method_1663: (arg0: number, arg1: number) => number }).method_1663
            ) as {
                // 822 obf: bootstrap._kbw
                method_155: () => void;

                // 822 obf: bootstrap._tsl
                method_942: () => unknown;

                // 822 obf: bootstrap._jd
                method_334: (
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

                // 822 obf: bootstrap._brp
                method_601: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 822 obf: bootstrap._fwx
                method_939: () => unknown;

                // 822 obf: bootstrap._ttj
                method_966: (
                    arg0: ParticleSystem | null,
                    arg1: unknown,
                    arg2: AnimationBlender | null,
                    arg3: number | undefined,
                    arg4: boolean
                ) => void;

                // 822 obf: bootstrap._ttb
                method_954: () => unknown;

                // 822 obf: bootstrap._ttd
                method_955: () => unknown;

                // 822 obf: bootstrap._kby
                method_156: () => void;
            } | null;
            if (var12 === null) {
                return false;
            }
            var12.method_155();
        }
        if (var13 === null && var12.method_942() !== undefined) {
            var13 = new ParticleSystem({ field_236: var2.field_236 });
        }
        if (var14 === null) {
            const var1_2 = var11.method_2121();
            if (var1_2 === -1) {
                var16 = true;
                return true;
            }
            var14 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1488: { method_1505: (arg0: number, arg1: unknown) => unknown };
                    field_1061: number;
                    field_1487: unknown;
                    method_1504: unknown;
                    field_1489: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                field_1488: var2.field_1488,
                field_1061: var9,
                field_1487: var10,
                method_1504: (var1 as typeof var1 & { method_2491: unknown }).method_2491,
                field_1489: var17
            });
        }
        if (!var14.method_570()) {
            const var2_2 = var11.method_916();
            if (var2_2 === null) {
                return false;
            }
            var14.method_1529(var2.field_1488, var2.field_1503, AssetPriority.field_135, var3, var2_2, arg0);
        }
        if (var14.method_570()) {
            var14.method_1528();
            var16 = true;
        }
        let var3_2 = arg1;
        if (!var11.method_2490()) {
            var3_2 = 0;
        }
        var14.method_1052(arg0, var3_2);
        return var16;
    };
    const var22 = (var1 as typeof var1 & { method_1529: unknown }).method_1529;
    (
        var1 as typeof var1 & {
            method_334: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_334 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        if (!var20) {
            mat4.method_246(arg2, var21);
            var12!.method_334(arg0, arg3, arg1, arg2, var21, var15, false, arg4, undefined);
        }
        if (var13 !== null) {
            const var1 = EffectManager.getEffectState();
            arg0.setDrawGathering(RenderPassType.field_127, false);
            if (!var1!.method_285(EffectId.field_384)) {
                var13.method_334(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_127);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_246(arg1, var21);
        var12!.method_601(arg2, arg0, arg1, var21, var15, false, arg3, undefined);
        if (var13 !== null) {
            const var1 = EffectManager.getEffectState();
            if (!var1!.method_285(EffectId.field_384) && !var1!.method_285(EffectId.field_127)) {
                (var13.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var13.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_1178: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_1178 = function method_4761(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) {
        if ((var1 as typeof var1 & { method_1651: (arg0: unknown) => unknown }).method_1651(arg0)) {
            if (!var16 || (var14 !== null && (var14.method_1045() as number) > 0)) {
                (var1 as typeof var1 & { method_1653: (arg0: boolean) => void }).method_1653(false);
                return;
            }
            if (var14 !== null && var14.method_570()) {
                var14.method_1203(var15, false);
            } else {
                var15 = null;
            }
            if (var11 !== null && var11.method_2492()) {
                (
                    this as typeof this & {
                        method_1634: () => {
                            method_1674: () => { method_2493: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => void };
                        };
                    }
                )
                    .method_1634()
                    .method_1674()
                    .method_2493(var7, var12!.method_939(), arg1, true);
            }
            (var1 as typeof var1 & { method_1650: () => void }).method_1650();
            if (var13 !== null) {
                var12!.method_966(var13, arg1, var15, undefined, var20);
            }
            (var1 as typeof var1 & { method_1653: (arg0: boolean) => void }).method_1653(true);
            const var1_2 = EffectManager.getEffectState();
            const var2 = var1_2!.method_285(EffectId.field_384);
            if (var2 && var11 !== null && !var11.method_2014()) {
                (var1 as typeof var1 & { method_1655: (arg0: boolean) => void }).method_1655(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1652: () => unknown }).method_1652()) {
            return;
        }

        (var1 as typeof var1 & { method_1655: (arg0: boolean) => void }).method_1655(true);
    };

    (var1 as typeof var1 & { method_1650: () => void }).method_1650 = () => {
        if (var14 !== null && var14.method_739()) {
            (var1 as typeof var1 & { method_1649: (arg0: number) => void }).method_1649(DrawableSortFlags.field_1502);
            return;
        }
        let var1_2 = 0;
        if (var13 !== null) {
            var1_2 |= DrawableSortFlags.field_1501;
        }
        if (var12 !== null) {
            if (var12.method_954()) {
                var1_2 |= DrawableSortFlags.field_1501;
            }
            if (var12.method_955()) {
                var1_2 |= DrawableSortFlags.field_1499;
            }
        }
        (var1 as typeof var1 & { method_1649: (arg0: number) => void }).method_1649(var1_2);
    };

    (var1 as typeof var1 & { method_150: () => void }).method_150 = (): void => {
        if (var12 !== null) {
            var12.method_156();
            var12 = null;
        }
        var14 = null;
        var15 = null;
        var11 = null;
        if (var13 !== null) {
            var13.method_150();
        }
        (var1 as typeof var1 & { method_1355: () => { method_1816: () => void } }).method_1355().method_1816();
        (var1 as typeof var1 & { method_1667: () => void }).method_1667();
    };

    const method_7873 = (): void => {
        (var1 as typeof var1 & { method_1355: () => { method_1822: (arg0: unknown[]) => void } })
            .method_1355()
            .method_1822([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.method_546([0, 1, 0], var8, var1_2);
        (var1 as typeof var1 & { method_1355: () => { method_1828: (arg0: Float32Array<ArrayBuffer>) => void } })
            .method_1355()
            .method_1828(var1_2);
    };

    (var1 as typeof var1 & { method_2494: () => unknown }).method_2494 = () => {
        if (var14 === null) {
            return null;
        }
        return var14.method_1524();
    };

    (var1 as typeof var1 & { method_1829: () => number }).method_1829 = (): number => {
        if (var14 === null || var14.method_1524() === null) {
            return AnimationConstants.field_426;
        }
        return (var14.method_1524() as { method_1829: () => number }).method_1829();
    };

    (var1 as typeof var1 & { method_1536: () => boolean }).method_1536 = (): boolean => {
        if (var11 === null || var14 === null) {
            return false;
        }
        if (var11.method_2490()) {
            return var14.method_1536();
        }
        return false;
    };

    (var1 as typeof var1 & { method_1535: (arg0: number) => boolean }).method_1535 = (arg0: number): boolean => {
        if (var11 === null || var14 === null) {
            return true;
        }
        if (var11.method_2490()) {
            return var14.method_1535(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1666: () => void }).method_1666 = (): void => {
        (var1 as typeof var1 & { method_1668: () => void }).method_1668();
    };

    (
        var1 as typeof var1 & {
            method_2491: (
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
    ).method_2491 = (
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
            var2 = SoundShape.field_1431;
        } else {
            var2 = SoundShape.field_1427;
        }
        const var3 = (
            SoundSystem.method_1498 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1413: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1294: () => number } | undefined) &
                typeof SoundSystem.method_1498
        )(
            SoundType.field_1454,
            arg0,
            arg1,
            var1_2,
            SubBussType.field_1444,
            var1,
            var2,
            {
                field_1413: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { method_1630: () => number }).method_1630(),
            arg8
        );
        if (var3 !== undefined) {
            (var3 as typeof var3 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1670: (arg0: unknown) => void }).method_1670(var3);
        }
    };
    method_7873();
    return var1;
};
