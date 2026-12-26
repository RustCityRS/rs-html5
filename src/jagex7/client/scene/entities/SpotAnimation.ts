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

// 854 obf: bootstrap.kh.a
// 854 obf: bootstrap.kh
export const SpotAnimation = (arg0: {
    // 854 obf: bootstrap.node
    node: GraphNode;
    // 854 obf: bootstrap.parent
    parent: unknown;
    // 854 obf: bootstrap._cku
    world: unknown;
    // 854 obf: bootstrap.level
    level: number;
    // 854 obf: bootstrap._hq
    field_2833: {
        method_2311: () => { method_2315: () => unknown };
        field_1662: { method_1522: (arg0: number, arg1: unknown) => unknown };
        field_261: unknown;
        field_1679: unknown;
    };
    // 854 obf: bootstrap._hr
    field_2814: number;
    // 854 obf: bootstrap._ht
    field_2821: number;
    // 854 obf: bootstrap._hv
    field_2827: unknown;
    // 854 obf: bootstrap._hw
    field_2822: number;
    // 854 obf: bootstrap._hyc
    field_2828: unknown;
    // 854 obf: bootstrap._hy
    field_51: number;
    // 854 obf: bootstrap._ia
    field_1655: unknown;
    // 854 obf: bootstrap._fau
    entity: unknown;
    // 854 obf: bootstrap._ie
    field_1663: unknown;
}) => {
    let var1 = {};
    let var2: {
        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2315: () => unknown };
        // 854 obf: bootstrap._iv
        field_1662: { method_1522: (arg0: number, arg1: unknown) => unknown };
        // 854 obf: bootstrap._bi
        field_261: unknown;
        // 854 obf: bootstrap._cli
        field_1679: unknown;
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
        // 854 obf: bootstrap._kfe
        method_129: () => void;

        // 854 obf: bootstrap._ueu
        method_910: () => unknown;

        // 854 obf: bootstrap._jf
        method_612: (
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

        // 854 obf: bootstrap._bry
        method_755: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 854 obf: bootstrap._fvc
        method_89: () => unknown;

        // 854 obf: bootstrap._ufv
        method_934: (
            arg0: ParticleSystem | null,
            arg1: unknown,
            arg2: AnimationBlender | null,
            arg3: number | undefined,
            arg4: boolean
        ) => void;

        // 854 obf: bootstrap._ufn
        method_922: () => unknown;

        // 854 obf: bootstrap._ufp
        method_923: () => unknown;

        // 854 obf: bootstrap._kfg
        method_128: () => void;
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
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_2833 !== undefined && arg0.field_2814 !== undefined && arg0.field_2821 !== undefined && arg0.field_2827 !== undefined && arg0.field_2822 !== undefined && arg0.field_2828 !== undefined && arg0.field_51 !== undefined && arg0.field_1655 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1045, arg0.level);
        var2 = arg0.field_2833;
        var3 = arg0.field_2814;
        var4 = arg0.field_2821;
        var5 = arg0.field_2827;
        var6 = arg0.field_2822;
        var7 = arg0.level;
        var8 = arg0.field_51;
        var10 = arg0.field_1655;
        if (arg0.field_2828) {
            var9 = AnimationConstants.field_354;
        }
        if (arg0.entity !== null) {
            if (arg0.entity === var2.method_2311().method_2315()) {
                var19 = true;
            }
            var18 = false;
        }
        if (arg0.field_1663 !== undefined) {
            var17 = arg0.field_1663;
        }
    } else {
        throw new Error('1001 ');
    }
    (var1 as typeof var1 & { method_3220: () => unknown }).method_3220 = () => var3;

    (var1 as typeof var1 & { method_3221: () => boolean }).method_3221 = (): boolean => var18;

    (var1 as typeof var1 & { method_789: () => boolean }).method_789 = (): boolean => {
        if (var16 && (var14 === null || var14.method_789())) {
            var20 = true;
        }
        const var1 = var16 && var14 !== null && var14.method_789() && (var13 === null || var13.method_851() === 0);
        return var20 && var1;
    };

    (var1 as typeof var1 & { method_1616: (arg0: unknown, arg1: number) => boolean }).method_1616 = (
        arg0: unknown,
        arg1: number
    ): boolean => {
        if (var11 === null) {
            var11 = var2.field_1662.method_1522(Js5ConfigGroup_.field_600.field_587, var3) as EffectAnimType | null;
            if (var11 === null) {
                return false;
            }
            if (var9 === undefined) {
                if (var11.method_2433()) {
                    var9 = AnimationConstants.field_353;
                } else {
                    var9 = AnimationConstants.field_355;
                }
            }
        }
        if (var12 === null) {
            var12 = var11.method_2067(
                var2.field_261,
                (var1 as typeof var1 & { method_1477: (arg0: number, arg1: number, arg2: unknown) => number }).method_1477,
                (var1 as typeof var1 & { method_1480: (arg0: number, arg1: number) => number }).method_1480
            ) as {
                // 854 obf: bootstrap._kfe
                method_129: () => void;

                // 854 obf: bootstrap._ueu
                method_910: () => unknown;

                // 854 obf: bootstrap._jf
                method_612: (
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

                // 854 obf: bootstrap._bry
                method_755: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 854 obf: bootstrap._fvc
                method_89: () => unknown;

                // 854 obf: bootstrap._ufv
                method_934: (
                    arg0: ParticleSystem | null,
                    arg1: unknown,
                    arg2: AnimationBlender | null,
                    arg3: number | undefined,
                    arg4: boolean
                ) => void;

                // 854 obf: bootstrap._ufn
                method_922: () => unknown;

                // 854 obf: bootstrap._ufp
                method_923: () => unknown;

                // 854 obf: bootstrap._kfg
                method_128: () => void;
            } | null;
            if (var12 === null) {
                return false;
            }
            var12.method_129();
        }
        if (var13 === null && var12.method_910() !== undefined) {
            var13 = new ParticleSystem({ field_261: var2.field_261 });
        }
        if (var14 === null) {
            const var1_2 = var11.method_1805();
            if (var1_2 === -1) {
                var16 = true;
                return true;
            }
            var14 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1662: { method_1522: (arg0: number, arg1: unknown) => unknown };
                    field_1654: number;
                    field_1661: unknown;
                    method_1592: unknown;
                    field_1663: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                field_1662: var2.field_1662,
                field_1654: var9,
                field_1661: var10,
                method_1592: (var1 as typeof var1 & { method_3222: unknown }).method_3222,
                field_1663: var17
            });
        }
        if (!var14.method_587()) {
            const var2_2 = var11.method_875();
            if (var2_2 === null) {
                return false;
            }
            var14.method_1616(var2.field_1662, var2.field_1679, AssetPriority.field_317, var3, var2_2, arg0);
        }
        if (var14.method_587()) {
            var14.method_1615();
            var16 = true;
        }
        let var3_2 = arg1;
        if (!var11.method_2433()) {
            var3_2 = 0;
        }
        var14.method_87(arg0, var3_2);
        return var16;
    };
    const var22 = (var1 as typeof var1 & { method_1616: unknown }).method_1616;
    (
        var1 as typeof var1 & {
            method_612: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_612 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        if (!var20) {
            mat4.method_43(arg2, var21);
            var12!.method_612(arg0, arg3, arg1, arg2, var21, var15, false, arg4, undefined);
        }
        if (var13 !== null) {
            const var1 = EffectManager.method_703();
            arg0.setDrawGathering(RenderPassType.field_86, false);
            if (!var1!.method_126(EffectId.field_87)) {
                var13.method_612(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_86);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_43(arg1, var21);
        var12!.method_755(arg2, arg0, arg1, var21, var15, false, arg3, undefined);
        if (var13 !== null) {
            const var1 = EffectManager.method_703();
            if (!var1!.method_126(EffectId.field_87) && !var1!.method_126(EffectId.field_86)) {
                (var13.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var13.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_1467: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_1467 = function method_4997(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) {
        if ((var1 as typeof var1 & { method_1468: (arg0: unknown) => unknown }).method_1468(arg0)) {
            if (!var16 || (var14 !== null && (var14.method_1588() as number) > 0)) {
                (var1 as typeof var1 & { method_1470: (arg0: boolean) => void }).method_1470(false);
                return;
            }
            if (var14 !== null && var14.method_587()) {
                var14.method_794(var15, false);
            } else {
                var15 = null;
            }
            if (var11 !== null && var11.method_2434()) {
                (
                    this as typeof this & {
                        method_1450: () => {
                            method_1491: () => { method_2186: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => void };
                        };
                    }
                )
                    .method_1450()
                    .method_1491()
                    .method_2186(var7, var12!.method_89(), arg1, true);
            }
            (var1 as typeof var1 & { method_1466: () => void }).method_1466();
            if (var13 !== null) {
                var12!.method_934(var13, arg1, var15, undefined, var20);
            }
            (var1 as typeof var1 & { method_1470: (arg0: boolean) => void }).method_1470(true);
            const var1_2 = EffectManager.method_703();
            const var2 = var1_2!.method_126(EffectId.field_87);
            if (var2 && var11 !== null && !var11.method_1684()) {
                (var1 as typeof var1 & { method_1472: (arg0: boolean) => void }).method_1472(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1469: () => unknown }).method_1469()) {
            return;
        }

        (var1 as typeof var1 & { method_1472: (arg0: boolean) => void }).method_1472(true);
    };

    (var1 as typeof var1 & { method_1466: () => void }).method_1466 = () => {
        if (var14 !== null && var14.method_729()) {
            (var1 as typeof var1 & { method_1465: (arg0: number) => void }).method_1465(DrawableSortFlags.field_1502);
            return;
        }
        let var1_2 = 0;
        if (var13 !== null) {
            var1_2 |= DrawableSortFlags.field_1501;
        }
        if (var12 !== null) {
            if (var12.method_922()) {
                var1_2 |= DrawableSortFlags.field_1501;
            }
            if (var12.method_923()) {
                var1_2 |= DrawableSortFlags.field_1499;
            }
        }
        (var1 as typeof var1 & { method_1465: (arg0: number) => void }).method_1465(var1_2);
    };

    (var1 as typeof var1 & { method_302: () => void }).method_302 = (): void => {
        if (var12 !== null) {
            var12.method_128();
            var12 = null;
        }
        var14 = null;
        var15 = null;
        var11 = null;
        if (var13 !== null) {
            var13.method_302();
        }
        (var1 as typeof var1 & { method_1079: () => { method_1764: () => void } }).method_1079().method_1764();
        (var1 as typeof var1 & { method_1484: () => void }).method_1484();
    };

    const method_7893 = (): void => {
        (var1 as typeof var1 & { method_1079: () => { method_1766: (arg0: unknown[]) => void } })
            .method_1079()
            .method_1766([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.method_705([0, 1, 0], var8, var1_2);
        (var1 as typeof var1 & { method_1079: () => { method_1769: (arg0: Float32Array<ArrayBuffer>) => void } })
            .method_1079()
            .method_1769(var1_2);
    };

    (var1 as typeof var1 & { method_3223: () => unknown }).method_3223 = () => {
        if (var14 === null) {
            return null;
        }
        return var14.method_1611();
    };

    (var1 as typeof var1 & { method_3224: () => number }).method_3224 = (): number => {
        if (var14 === null || var14.method_1611() === null) {
            return AnimationConstants.field_356;
        }
        return (var14.method_1611() as { method_3224: () => number }).method_3224();
    };

    (var1 as typeof var1 & { method_1623: () => boolean }).method_1623 = (): boolean => {
        if (var11 === null || var14 === null) {
            return false;
        }
        if (var11.method_2433()) {
            return var14.method_1623();
        }
        return false;
    };

    (var1 as typeof var1 & { method_1622: (arg0: number) => boolean }).method_1622 = (arg0: number): boolean => {
        if (var11 === null || var14 === null) {
            return true;
        }
        if (var11.method_2433()) {
            return var14.method_1622(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1483: () => void }).method_1483 = (): void => {
        (var1 as typeof var1 & { method_1485: () => void }).method_1485();
    };

    (
        var1 as typeof var1 & {
            method_3222: (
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
    ).method_3222 = (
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
            var2 = SoundShape.field_1444;
        } else {
            var2 = SoundShape.field_1440;
        }
        const var3 = (
            SoundSystem.method_1438 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1377: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1025: () => number } | undefined) &
                typeof SoundSystem.method_1438
        )(
            SoundType.field_1456,
            arg0,
            arg1,
            var1_2,
            SubBussType.field_1139,
            var1,
            var2,
            {
                field_1377: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { method_1446: () => number }).method_1446(),
            arg8
        );
        if (var3 !== undefined) {
            (var3 as typeof var3 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1487: (arg0: unknown) => void }).method_1487(var3);
        }
    };
    method_7893();
    return var1;
};
