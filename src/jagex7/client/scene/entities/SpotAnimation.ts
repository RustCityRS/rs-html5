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

// 783 obf: bootstrap.byc.a
// 783 obf: bootstrap.byc
export const SpotAnimation = (arg0: {
    // 783 obf: bootstrap.node
    node: GraphNode;
    // 783 obf: bootstrap.parent
    parent: unknown;
    // 783 obf: bootstrap._csr
    world: unknown;
    // 783 obf: bootstrap.level
    level: number;
    // 783 obf: bootstrap._hk
    field_2814: {
        method_1744: () => { method_1748: () => unknown };
        field_2052: { method_2019: (arg0: number, arg1: unknown) => unknown };
        field_159: unknown;
        field_2517: unknown;
    };
    // 783 obf: bootstrap._hm
    field_3235: number;
    // 783 obf: bootstrap._hn
    field_3242: number;
    // 783 obf: bootstrap._ho
    field_3247: unknown;
    // 783 obf: bootstrap._hp
    field_3243: number;
    // 783 obf: bootstrap._hnh
    field_3248: unknown;
    // 783 obf: bootstrap._hq
    field_1387: number;
    // 783 obf: bootstrap._hs
    field_2260: unknown;
    // 783 obf: bootstrap._exp
    entity: unknown;
    // 783 obf: bootstrap._hv
    field_2507: unknown;
}) => {
    let var1 = {};
    let var2: {
        // 783 obf: bootstrap._cjd
        method_1744: () => { method_1748: () => unknown };
        // 783 obf: bootstrap._ie
        field_2052: { method_2019: (arg0: number, arg1: unknown) => unknown };
        // 783 obf: bootstrap._bh
        field_159: unknown;
        // 783 obf: bootstrap._cju
        field_2517: unknown;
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
            arg4: Float32Array,
            arg5: AnimationBlender | null,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 783 obf: bootstrap._bre
        method_1120: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 783 obf: bootstrap._frb
        method_1287: () => unknown;

        // 783 obf: bootstrap._svq
        method_1314: (
            arg0: ParticleSystem | null,
            arg1: unknown,
            arg2: AnimationBlender | null,
            arg3: number | undefined,
            arg4: boolean
        ) => void;

        // 783 obf: bootstrap._svg
        method_1302: () => unknown;

        // 783 obf: bootstrap._svh
        method_1303: () => unknown;

        // 783 obf: bootstrap._jus
        method_66: () => void;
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
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_2814 !== undefined && arg0.field_3235 !== undefined && arg0.field_3242 !== undefined && arg0.field_3247 !== undefined && arg0.field_3243 !== undefined && arg0.field_3248 !== undefined && arg0.field_1387 !== undefined && arg0.field_2260 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, arg0.level, EntityType.field_2295);
        var2 = arg0.field_2814;
        var3 = arg0.field_3235;
        var4 = arg0.field_3242;
        var5 = arg0.field_3247;
        var6 = arg0.field_3243;
        var7 = arg0.level;
        var8 = arg0.field_1387;
        var10 = arg0.field_2260;
        if (arg0.field_3248) {
            var9 = AnimationConstants.field_862;
        }
        if (arg0.entity !== null) {
            if (arg0.entity === var2.method_1744().method_1748()) {
                var19 = true;
            }
            var18 = false;
        }
        if (arg0.field_2507 !== undefined) {
            var17 = arg0.field_2507;
        }
    } else {
        throw new Error('911 ');
    }
    (var1 as typeof var1 & { method_3809: () => unknown }).method_3809 = () => var3;

    (var1 as typeof var1 & { method_3810: () => boolean }).method_3810 = (): boolean => var18;

    (var1 as typeof var1 & { method_1350: () => boolean }).method_1350 = (): boolean => {
        if (var16 && (var14 === null || var14.method_1350())) {
            var20 = true;
        }
        const var1 = var16 && var14 !== null && var14.method_1350() && (var13 === null || var13.method_1273() === 0);
        return var20 && var1;
    };

    (var1 as typeof var1 & { method_2043: (arg0: unknown, arg1: number) => boolean }).method_2043 = (
        arg0: unknown,
        arg1: number
    ): boolean => {
        if (var11 === null) {
            var11 = var2.field_2052.method_2019(Js5ConfigGroup_.field_1129.field_634, var3) as EffectAnimType | null;
            if (var11 === null) {
                return false;
            }
            if (var9 === undefined) {
                if (var11.method_3739()) {
                    var9 = AnimationConstants.field_861;
                } else {
                    var9 = AnimationConstants.field_863;
                }
            }
        }
        if (var12 === null) {
            var12 = var11.method_1891(
                var2.field_159,
                (var1 as typeof var1 & { method_1658: (arg0: number, arg1: number, arg2: unknown) => number }).method_1658,
                (var1 as typeof var1 & { method_1661: (arg0: number, arg1: number) => number }).method_1661
            ) as {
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
                    arg4: Float32Array,
                    arg5: AnimationBlender | null,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 783 obf: bootstrap._bre
                method_1120: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 783 obf: bootstrap._frb
                method_1287: () => unknown;

                // 783 obf: bootstrap._svq
                method_1314: (
                    arg0: ParticleSystem | null,
                    arg1: unknown,
                    arg2: AnimationBlender | null,
                    arg3: number | undefined,
                    arg4: boolean
                ) => void;

                // 783 obf: bootstrap._svg
                method_1302: () => unknown;

                // 783 obf: bootstrap._svh
                method_1303: () => unknown;

                // 783 obf: bootstrap._jus
                method_66: () => void;
            } | null;
            if (var12 === null) {
                return false;
            }
            var12.method_65();
        }
        if (var13 === null && var12.method_1290() !== undefined) {
            var13 = new ParticleSystem({ field_159: var2.field_159 });
        }
        if (var14 === null) {
            const var1_2 = var11.method_2207();
            if (var1_2 === -1) {
                var16 = true;
                return true;
            }
            var14 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_2052: { method_2019: (arg0: number, arg1: unknown) => unknown };
                    field_2259: number;
                    field_2506: unknown;
                    method_2018: unknown;
                    field_2507: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                field_2052: var2.field_2052,
                field_2259: var9,
                field_2506: var10,
                method_2018: (var1 as typeof var1 & { method_3811: unknown }).method_3811,
                field_2507: var17
            });
        }
        if (!var14.method_921()) {
            const var2_2 = var11.method_1138();
            if (var2_2 === null) {
                return false;
            }
            var14.method_2043(var2.field_2052, var2.field_2517, AssetPriority.field_408, var3, var2_2, arg0);
        }
        if (var14.method_921()) {
            var14.method_2042();
            var16 = true;
        }
        let var3_2 = arg1;
        if (!var11.method_3739()) {
            var3_2 = 0;
        }
        var14.method_1497(arg0, var3_2);
        return var16;
    };
    const var22 = (var1 as typeof var1 & { method_2043: unknown }).method_2043;
    (
        var1 as typeof var1 & {
            method_1009: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_1009 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        if (!var20) {
            mat4.method_610(arg2, var21);
            var12!.method_1009(arg0, arg3, arg1, arg2, var21, var15, false, arg4, undefined);
        }
        if (var13 !== null) {
            const var1 = EffectManager.method_1055();
            arg0.setDrawGathering(RenderPassType.field_369, false);
            if (!var1!.method_707(EffectId.field_370)) {
                var13.method_1009(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_369);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_610(arg1, var21);
        var12!.method_1120(arg2, arg0, arg1, var21, var15, false, arg3, undefined);
        if (var13 !== null) {
            const var1 = EffectManager.method_1055();
            if (!var1!.method_707(EffectId.field_370) && !var1!.method_707(EffectId.field_369)) {
                (var13.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var13.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_1648: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_1648 = function method_5073(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) {
        if ((var1 as typeof var1 & { method_1649: (arg0: unknown) => unknown }).method_1649(arg0)) {
            if (!var16 || (var14 !== null && (var14.method_1945() as number) > 0)) {
                (var1 as typeof var1 & { method_1651: (arg0: boolean) => void }).method_1651(false);
                return;
            }
            if (var14 !== null && var14.method_921()) {
                var14.method_1527(var15, false);
            } else {
                var15 = null;
            }
            if (var11 !== null && var11.method_3740()) {
                (
                    this as typeof this & {
                        method_1632: () => {
                            method_1671: () => { method_3641: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => void };
                        };
                    }
                )
                    .method_1632()
                    .method_1671()
                    .method_3641(var7, var12!.method_1287(), arg1, true);
            }
            (var1 as typeof var1 & { method_1647: () => void }).method_1647();
            if (var13 !== null) {
                var12!.method_1314(var13, arg1, var15, undefined, var20);
            }
            (var1 as typeof var1 & { method_1651: (arg0: boolean) => void }).method_1651(true);
            const var1_2 = EffectManager.method_1055();
            const var2 = var1_2!.method_707(EffectId.field_370);
            if (var2 && var11 !== null && !var11.method_1851()) {
                (var1 as typeof var1 & { method_1653: (arg0: boolean) => void }).method_1653(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1650: () => unknown }).method_1650()) {
            return;
        }

        (var1 as typeof var1 & { method_1653: (arg0: boolean) => void }).method_1653(true);
    };

    (var1 as typeof var1 & { method_1647: () => void }).method_1647 = () => {
        if (var14 !== null && var14.method_1094()) {
            (var1 as typeof var1 & { method_1646: (arg0: number) => void }).method_1646(DrawableSortFlags.field_2290);
            return;
        }
        let var1_2 = 0;
        if (var13 !== null) {
            var1_2 |= DrawableSortFlags.field_2289;
        }
        if (var12 !== null) {
            if (var12.method_1302()) {
                var1_2 |= DrawableSortFlags.field_2289;
            }
            if (var12.method_1303()) {
                var1_2 |= DrawableSortFlags.field_2287;
            }
        }
        (var1 as typeof var1 & { method_1646: (arg0: number) => void }).method_1646(var1_2);
    };

    (var1 as typeof var1 & { method_68: () => void }).method_68 = (): void => {
        if (var12 !== null) {
            var12.method_66();
            var12 = null;
        }
        var14 = null;
        var15 = null;
        var11 = null;
        if (var13 !== null) {
            var13.method_68();
        }
        (var1 as typeof var1 & { method_1337: () => { method_1446: () => void } }).method_1337().method_1446();
        (var1 as typeof var1 & { method_1665: () => void }).method_1665();
    };

    const method_7772 = (): void => {
        (var1 as typeof var1 & { method_1337: () => { method_1448: (arg0: unknown[]) => void } })
            .method_1337()
            .method_1448([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.method_626([0, 1, 0], var8, var1_2);
        (var1 as typeof var1 & { method_1337: () => { method_1452: (arg0: Float32Array<ArrayBuffer>) => void } })
            .method_1337()
            .method_1452(var1_2);
    };

    (var1 as typeof var1 & { method_3812: () => unknown }).method_3812 = () => {
        if (var14 === null) {
            return null;
        }
        return var14.method_2038();
    };

    (var1 as typeof var1 & { method_2444: () => number }).method_2444 = (): number => {
        if (var14 === null || var14.method_2038() === null) {
            return AnimationConstants.field_864;
        }
        return (var14.method_2038() as { method_2444: () => number }).method_2444();
    };

    (var1 as typeof var1 & { method_2050: () => boolean }).method_2050 = (): boolean => {
        if (var11 === null || var14 === null) {
            return false;
        }
        if (var11.method_3739()) {
            return var14.method_2050();
        }
        return false;
    };

    (var1 as typeof var1 & { method_2049: (arg0: number) => boolean }).method_2049 = (arg0: number): boolean => {
        if (var11 === null || var14 === null) {
            return true;
        }
        if (var11.method_3739()) {
            return var14.method_2049(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1664: () => void }).method_1664 = (): void => {
        (var1 as typeof var1 & { method_1666: () => void }).method_1666();
    };

    (
        var1 as typeof var1 & {
            method_3811: (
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
    ).method_3811 = (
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
            var2 = SoundShape.field_1564;
        } else {
            var2 = SoundShape.field_1560;
        }
        const var3 = (
            SoundSystem.method_1624 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1489: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1396: () => number } | undefined) &
                typeof SoundSystem.method_1624
        )(
            SoundType.field_1481,
            arg0,
            arg1,
            var1_2,
            SubBussType.field_1460,
            var1,
            var2,
            {
                field_1489: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { method_1628: () => number }).method_1628(),
            arg8
        );
        if (var3 !== undefined) {
            (var3 as typeof var3 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1668: (arg0: unknown) => void }).method_1668(var3);
        }
    };
    method_7772();
    return var1;
};
