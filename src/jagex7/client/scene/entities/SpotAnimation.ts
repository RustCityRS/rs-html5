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

// 855 obf: bootstrap.bks.a
// 855 obf: bootstrap.bks
export const SpotAnimation = (arg0: {
    // 855 obf: bootstrap.node
    node: GraphNode;
    // 855 obf: bootstrap.parent
    parent: unknown;
    // 855 obf: bootstrap._ckf
    world: unknown;
    // 855 obf: bootstrap.level
    level: number;
    // 855 obf: bootstrap._hn
    field_3189: {
        method_1149: () => { method_1150: () => unknown };
        field_1634: { method_1317: (arg0: number, arg1: unknown) => unknown };
        field_129: unknown;
        field_2016: unknown;
    };
    // 855 obf: bootstrap._hp
    field_3338: number;
    // 855 obf: bootstrap._hq
    field_3345: number;
    // 855 obf: bootstrap._hr
    field_3350: unknown;
    // 855 obf: bootstrap._hs
    field_3346: number;
    // 855 obf: bootstrap._hyj
    field_3351: unknown;
    // 855 obf: bootstrap._ht
    field_1002: number;
    // 855 obf: bootstrap._hv
    field_1811: unknown;
    // 855 obf: bootstrap._ezx
    entity: unknown;
    // 855 obf: bootstrap._hx
    field_1958: unknown;
}) => {
    let var1 = {};
    let var2: {
        // 855 obf: bootstrap._cka
        method_1149: () => { method_1150: () => unknown };
        // 855 obf: bootstrap._il
        field_1634: { method_1317: (arg0: number, arg1: unknown) => unknown };
        // 855 obf: bootstrap._bi
        field_129: unknown;
        // 855 obf: bootstrap._ckr
        field_2016: unknown;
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
        // 855 obf: bootstrap._kfo
        method_90: () => void;

        // 855 obf: bootstrap._ueu
        method_979: () => unknown;

        // 855 obf: bootstrap._it
        method_561: (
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

        // 855 obf: bootstrap._bro
        method_485: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 855 obf: bootstrap._fve
        method_976: () => unknown;

        // 855 obf: bootstrap._ufp
        method_1003: (
            arg0: ParticleSystem | null,
            arg1: unknown,
            arg2: AnimationBlender | null,
            arg3: number | undefined,
            arg4: boolean
        ) => void;

        // 855 obf: bootstrap._ufi
        method_991: () => unknown;

        // 855 obf: bootstrap._ufk
        method_992: () => unknown;

        // 855 obf: bootstrap._kfp
        method_91: () => void;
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
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_3189 !== undefined && arg0.field_3338 !== undefined && arg0.field_3345 !== undefined && arg0.field_3350 !== undefined && arg0.field_3346 !== undefined && arg0.field_3351 !== undefined && arg0.field_1002 !== undefined && arg0.field_1811 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1622, arg0.level);
        var2 = arg0.field_3189;
        var3 = arg0.field_3338;
        var4 = arg0.field_3345;
        var5 = arg0.field_3350;
        var6 = arg0.field_3346;
        var7 = arg0.level;
        var8 = arg0.field_1002;
        var10 = arg0.field_1811;
        if (arg0.field_3351) {
            var9 = AnimationConstants.field_677;
        }
        if (arg0.entity !== null) {
            if (arg0.entity === var2.method_1149().method_1150()) {
                var19 = true;
            }
            var18 = false;
        }
        if (arg0.field_1958 !== undefined) {
            var17 = arg0.field_1958;
        }
    } else {
        throw new Error('792 ');
    }
    (var1 as typeof var1 & { method_3961: () => unknown }).method_3961 = () => var3;

    (var1 as typeof var1 & { method_3962: () => boolean }).method_3962 = (): boolean => var18;

    (var1 as typeof var1 & { method_1053: () => boolean }).method_1053 = (): boolean => {
        if (var16 && (var14 === null || var14.method_1053())) {
            var20 = true;
        }
        const var1 = var16 && var14 !== null && var14.method_1053() && (var13 === null || var13.method_895() === 0);
        return var20 && var1;
    };

    (var1 as typeof var1 & { method_1712: (arg0: unknown, arg1: number) => boolean }).method_1712 = (
        arg0: unknown,
        arg1: number
    ): boolean => {
        if (var11 === null) {
            var11 = var2.field_1634.method_1317(Js5ConfigGroup_.field_343.field_330, var3) as EffectAnimType | null;
            if (var11 === null) {
                return false;
            }
            if (var9 === undefined) {
                if (var11.method_3883()) {
                    var9 = AnimationConstants.field_676;
                } else {
                    var9 = AnimationConstants.field_678;
                }
            }
        }
        if (var12 === null) {
            var12 = var11.method_2270(
                var2.field_129,
                (var1 as typeof var1 & { method_1840: (arg0: number, arg1: number, arg2: unknown) => number }).method_1840,
                (var1 as typeof var1 & { method_1843: (arg0: number, arg1: number) => number }).method_1843
            ) as {
                // 855 obf: bootstrap._kfo
                method_90: () => void;

                // 855 obf: bootstrap._ueu
                method_979: () => unknown;

                // 855 obf: bootstrap._it
                method_561: (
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

                // 855 obf: bootstrap._bro
                method_485: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 855 obf: bootstrap._fve
                method_976: () => unknown;

                // 855 obf: bootstrap._ufp
                method_1003: (
                    arg0: ParticleSystem | null,
                    arg1: unknown,
                    arg2: AnimationBlender | null,
                    arg3: number | undefined,
                    arg4: boolean
                ) => void;

                // 855 obf: bootstrap._ufi
                method_991: () => unknown;

                // 855 obf: bootstrap._ufk
                method_992: () => unknown;

                // 855 obf: bootstrap._kfp
                method_91: () => void;
            } | null;
            if (var12 === null) {
                return false;
            }
            var12.method_90();
        }
        if (var13 === null && var12.method_979() !== undefined) {
            var13 = new ParticleSystem({ field_129: var2.field_129 });
        }
        if (var14 === null) {
            const var1_2 = var11.method_2608();
            if (var1_2 === -1) {
                var16 = true;
                return true;
            }
            var14 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1634: { method_1317: (arg0: number, arg1: unknown) => unknown };
                    field_1810: number;
                    field_1957: unknown;
                    method_1688: unknown;
                    field_1958: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                field_1634: var2.field_1634,
                field_1810: var9,
                field_1957: var10,
                method_1688: (var1 as typeof var1 & { method_3963: unknown }).method_3963,
                field_1958: var17
            });
        }
        if (!var14.method_233()) {
            const var2_2 = var11.method_751();
            if (var2_2 === null) {
                return false;
            }
            var14.method_1712(var2.field_1634, var2.field_2016, AssetPriority.field_636, var3, var2_2, arg0);
        }
        if (var14.method_233()) {
            var14.method_1711();
            var16 = true;
        }
        let var3_2 = arg1;
        if (!var11.method_3883()) {
            var3_2 = 0;
        }
        var14.method_356(arg0, var3_2);
        return var16;
    };
    const var22 = (var1 as typeof var1 & { method_1712: unknown }).method_1712;
    (
        var1 as typeof var1 & {
            method_561: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_561 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        if (!var20) {
            mat4.method_338(arg2, var21);
            var12!.method_561(arg0, arg3, arg1, arg2, var21, var15, false, arg4, undefined);
        }
        if (var13 !== null) {
            const var1 = EffectManager.method_753();
            arg0.setDrawGathering(RenderPassType.field_628, false);
            if (!var1!.method_379(EffectId.field_742)) {
                var13.method_561(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_628);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_338(arg1, var21);
        var12!.method_485(arg2, arg0, arg1, var21, var15, false, arg3, undefined);
        if (var13 !== null) {
            const var1 = EffectManager.method_753();
            if (!var1!.method_379(EffectId.field_742) && !var1!.method_379(EffectId.field_628)) {
                (var13.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var13.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_1736: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_1736 = function method_5326(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) {
        if ((var1 as typeof var1 & { method_1831: (arg0: unknown) => unknown }).method_1831(arg0)) {
            if (!var16 || (var14 !== null && (var14.method_1573() as number) > 0)) {
                (var1 as typeof var1 & { method_1833: (arg0: boolean) => void }).method_1833(false);
                return;
            }
            if (var14 !== null && var14.method_233()) {
                var14.method_1058(var15, false);
            } else {
                var15 = null;
            }
            if (var11 !== null && var11.method_3884()) {
                (
                    this as typeof this & {
                        method_1814: () => {
                            method_1330: () => { method_3929: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => void };
                        };
                    }
                )
                    .method_1814()
                    .method_1330()
                    .method_3929(var7, var12!.method_976(), arg1, true);
            }
            (var1 as typeof var1 & { method_1830: () => void }).method_1830();
            if (var13 !== null) {
                var12!.method_1003(var13, arg1, var15, undefined, var20);
            }
            (var1 as typeof var1 & { method_1833: (arg0: boolean) => void }).method_1833(true);
            const var1_2 = EffectManager.method_753();
            const var2 = var1_2!.method_379(EffectId.field_742);
            if (var2 && var11 !== null && !var11.method_1878()) {
                (var1 as typeof var1 & { method_1835: (arg0: boolean) => void }).method_1835(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1832: () => unknown }).method_1832()) {
            return;
        }

        (var1 as typeof var1 & { method_1835: (arg0: boolean) => void }).method_1835(true);
    };

    (var1 as typeof var1 & { method_1830: () => void }).method_1830 = () => {
        if (var14 !== null && var14.method_948()) {
            (var1 as typeof var1 & { method_1829: (arg0: number) => void }).method_1829(DrawableSortFlags.field_1999);
            return;
        }
        let var1_2 = 0;
        if (var13 !== null) {
            var1_2 |= DrawableSortFlags.field_1998;
        }
        if (var12 !== null) {
            if (var12.method_991()) {
                var1_2 |= DrawableSortFlags.field_1998;
            }
            if (var12.method_992()) {
                var1_2 |= DrawableSortFlags.field_1996;
            }
        }
        (var1 as typeof var1 & { method_1829: (arg0: number) => void }).method_1829(var1_2);
    };

    (var1 as typeof var1 & { method_93: () => void }).method_93 = (): void => {
        if (var12 !== null) {
            var12.method_91();
            var12 = null;
        }
        var14 = null;
        var15 = null;
        var11 = null;
        if (var13 !== null) {
            var13.method_93();
        }
        (var1 as typeof var1 & { method_1336: () => { method_2192: () => void } }).method_1336().method_2192();
        (var1 as typeof var1 & { method_1847: () => void }).method_1847();
    };

    const method_8022 = (): void => {
        (var1 as typeof var1 & { method_1336: () => { method_2194: (arg0: unknown[]) => void } })
            .method_1336()
            .method_2194([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.method_781([0, 1, 0], var8, var1_2);
        (var1 as typeof var1 & { method_1336: () => { method_2197: (arg0: Float32Array<ArrayBuffer>) => void } })
            .method_1336()
            .method_2197(var1_2);
    };

    (var1 as typeof var1 & { method_3964: () => unknown }).method_3964 = () => {
        if (var14 === null) {
            return null;
        }
        return var14.method_1707();
    };

    (var1 as typeof var1 & { method_3052: () => number }).method_3052 = (): number => {
        if (var14 === null || var14.method_1707() === null) {
            return AnimationConstants.field_679;
        }
        return (var14.method_1707() as { method_3052: () => number }).method_3052();
    };

    (var1 as typeof var1 & { method_1719: () => boolean }).method_1719 = (): boolean => {
        if (var11 === null || var14 === null) {
            return false;
        }
        if (var11.method_3883()) {
            return var14.method_1719();
        }
        return false;
    };

    (var1 as typeof var1 & { method_1718: (arg0: number) => boolean }).method_1718 = (arg0: number): boolean => {
        if (var11 === null || var14 === null) {
            return true;
        }
        if (var11.method_3883()) {
            return var14.method_1718(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1846: () => void }).method_1846 = (): void => {
        (var1 as typeof var1 & { method_1848: () => void }).method_1848();
    };

    (
        var1 as typeof var1 & {
            method_3963: (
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
    ).method_3963 = (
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
            var2 = SoundShape.field_1700;
        } else {
            var2 = SoundShape.field_1696;
        }
        const var3 = (
            SoundSystem.method_1684 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1941: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1471: () => number } | undefined) &
                typeof SoundSystem.method_1684
        )(
            SoundType.field_1682,
            arg0,
            arg1,
            var1_2,
            SubBussType.field_1717,
            var1,
            var2,
            {
                field_1941: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { method_1151: () => number }).method_1151(),
            arg8
        );
        if (var3 !== undefined) {
            (var3 as typeof var3 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1850: (arg0: unknown) => void }).method_1850(var3);
        }
    };
    method_8022();
    return var1;
};
