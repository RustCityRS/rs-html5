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

// 858 obf: bootstrap.vv.a
// 858 obf: bootstrap.vv
export const SpotAnimation = (arg0: {
    // 858 obf: bootstrap.node
    node: GraphNode;
    // 858 obf: bootstrap.parent
    parent: unknown;
    // 858 obf: bootstrap._clq
    world: unknown;
    // 858 obf: bootstrap.level
    level: number;
    // 858 obf: bootstrap._hf
    field_1686: {
        getUserDetails: () => { getPlayer: () => unknown };
        configProvider: { getConfigType: (arg0: number, arg1: unknown) => unknown };
        field_33: unknown;
        field_1194: unknown;
    };
    // 858 obf: bootstrap._hg
    field_1495: number;
    // 858 obf: bootstrap._hh
    field_1502: number;
    // 858 obf: bootstrap._hj
    field_1507: unknown;
    // 858 obf: bootstrap._hk
    field_1503: number;
    // 858 obf: bootstrap._hyd
    field_1508: unknown;
    // 858 obf: bootstrap._hl
    field_548: number;
    // 858 obf: bootstrap._hm
    field_1159: unknown;
    // 858 obf: bootstrap._ezz
    entity: unknown;
    // 858 obf: bootstrap._hq
    field_1172: unknown;
}) => {
    let var1 = {};
    let var2: {
        // 858 obf: bootstrap._cll
        getUserDetails: () => { getPlayer: () => unknown };
        // 858 obf: bootstrap._ib
        configProvider: { getConfigType: (arg0: number, arg1: unknown) => unknown };
        // 858 obf: bootstrap._bg
        field_33: unknown;
        // 858 obf: bootstrap._cmc
        field_1194: unknown;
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
        // 858 obf: bootstrap._kfu
        incRefCount: () => void;

        // 858 obf: bootstrap._udf
        method_536: () => unknown;

        // 858 obf: bootstrap._ij
        gatherDrawCommands: (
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

        // 858 obf: bootstrap._bsi
        method_486: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 858 obf: bootstrap._fup
        getAABB: () => unknown;

        // 858 obf: bootstrap._ueb
        method_558: (
            arg0: ParticleSystem | null,
            arg1: unknown,
            arg2: AnimationBlender | null,
            arg3: number | undefined,
            arg4: boolean
        ) => void;

        // 858 obf: bootstrap._uds
        method_546: () => unknown;

        // 858 obf: bootstrap._udu
        method_547: () => unknown;

        // 858 obf: bootstrap._kfv
        decRefCount: () => void;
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
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1686 !== undefined && arg0.field_1495 !== undefined && arg0.field_1502 !== undefined && arg0.field_1507 !== undefined && arg0.field_1503 !== undefined && arg0.field_1508 !== undefined && arg0.field_548 !== undefined && arg0.field_1159 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.SPOTANIM, arg0.level);
        var2 = arg0.field_1686;
        var3 = arg0.field_1495;
        var4 = arg0.field_1502;
        var5 = arg0.field_1507;
        var6 = arg0.field_1503;
        var7 = arg0.level;
        var8 = arg0.field_548;
        var10 = arg0.field_1159;
        if (arg0.field_1508) {
            var9 = AnimationConstants.field_276;
        }
        if (arg0.entity !== null) {
            if (arg0.entity === var2.getUserDetails().getPlayer()) {
                var19 = true;
            }
            var18 = false;
        }
        if (arg0.field_1172 !== undefined) {
            var17 = arg0.field_1172;
        }
    } else {
        throw new Error('865 ');
    }
    (var1 as typeof var1 & { method_2104: () => unknown }).method_2104 = () => var3;

    (var1 as typeof var1 & { method_2105: () => boolean }).method_2105 = (): boolean => var18;

    (var1 as typeof var1 & { method_587: () => boolean }).method_587 = (): boolean => {
        if (var16 && (var14 === null || var14.method_587())) {
            var20 = true;
        }
        const var1 = var16 && var14 !== null && var14.method_587() && (var13 === null || var13.method_508() === 0);
        return var20 && var1;
    };

    (var1 as typeof var1 & { build: (arg0: unknown, arg1: number) => boolean }).build = (arg0: unknown, arg1: number): boolean => {
        if (var11 === null) {
            var11 = var2.configProvider.getConfigType(Js5ConfigGroup_.SPOTTYPE.groupId, var3) as EffectAnimType | null;
            if (var11 === null) {
                return false;
            }
            if (var9 === undefined) {
                if (var11.method_2106()) {
                    var9 = AnimationConstants.field_275;
                } else {
                    var9 = AnimationConstants.field_277;
                }
            }
        }
        if (var12 === null) {
            var12 = var11.method_1600(
                var2.field_33,
                (var1 as typeof var1 & { method_1117: (arg0: number, arg1: number, arg2: unknown) => number }).method_1117,
                (var1 as typeof var1 & { method_1120: (arg0: number, arg1: number) => number }).method_1120
            ) as {
                // 858 obf: bootstrap._kfu
                incRefCount: () => void;

                // 858 obf: bootstrap._udf
                method_536: () => unknown;

                // 858 obf: bootstrap._ij
                gatherDrawCommands: (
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

                // 858 obf: bootstrap._bsi
                method_486: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 858 obf: bootstrap._fup
                getAABB: () => unknown;

                // 858 obf: bootstrap._ueb
                method_558: (
                    arg0: ParticleSystem | null,
                    arg1: unknown,
                    arg2: AnimationBlender | null,
                    arg3: number | undefined,
                    arg4: boolean
                ) => void;

                // 858 obf: bootstrap._uds
                method_546: () => unknown;

                // 858 obf: bootstrap._udu
                method_547: () => unknown;

                // 858 obf: bootstrap._kfv
                decRefCount: () => void;
            } | null;
            if (var12 === null) {
                return false;
            }
            var12.incRefCount();
        }
        if (var13 === null && var12.method_536() !== undefined) {
            var13 = new ParticleSystem({ field_33: var2.field_33 });
        }
        if (var14 === null) {
            const var1_2 = var11.getSeq();
            if (var1_2 === -1) {
                var16 = true;
                return true;
            }
            var14 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    configProvider: { getConfigType: (arg0: number, arg1: unknown) => unknown };
                    field_1158: number;
                    field_1171: unknown;
                    method_1209: unknown;
                    field_1172: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                configProvider: var2.configProvider,
                field_1158: var9,
                field_1171: var10,
                method_1209: (var1 as typeof var1 & { method_2107: unknown }).method_2107,
                field_1172: var17
            });
        }
        if (!var14.isLoaded()) {
            const var2_2 = var11.method_567();
            if (var2_2 === null) {
                return false;
            }
            var14.build(var2.configProvider, var2.field_1194, AssetPriority.field_212, var3, var2_2, arg0);
        }
        if (var14.isLoaded()) {
            var14.method_1222();
            var16 = true;
        }
        let var3_2 = arg1;
        if (!var11.method_2106()) {
            var3_2 = 0;
        }
        var14.update(arg0, var3_2);
        return var16;
    };
    const var22 = (var1 as typeof var1 & { build: unknown }).build;
    (
        var1 as typeof var1 & {
            gatherDrawCommands: (
                arg0: DrawableQueueManager,
                arg1: unknown,
                arg2: Float32Array | number[],
                arg3: unknown,
                arg4: unknown
            ) => void;
        }
    ).gatherDrawCommands = (
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: Float32Array | number[],
        arg3: unknown,
        arg4: unknown
    ): void => {
        if (!var20) {
            mat4.method_142(arg2, var21);
            var12!.gatherDrawCommands(arg0, arg3, arg1, arg2, var21, var15, false, arg4, undefined);
        }
        if (var13 !== null) {
            const var1 = EffectManager.getEffectState();
            arg0.setDrawGathering(RenderPassType.field_209, false);
            if (!var1!.method_185(EffectId.SUNLIGHT_SHADOWS)) {
                var13.gatherDrawCommands(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_209);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_142(arg1, var21);
        var12!.method_486(arg2, arg0, arg1, var21, var15, false, arg3, undefined);
        if (var13 !== null) {
            const var1 = EffectManager.getEffectState();
            if (!var1!.method_185(EffectId.SUNLIGHT_SHADOWS) && !var1!.method_185(EffectId.field_209)) {
                (var13.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var13.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_806: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_806 = function method_3719(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) {
        if ((var1 as typeof var1 & { method_1108: (arg0: unknown) => unknown }).method_1108(arg0)) {
            if (!var16 || (var14 !== null && (var14.method_1205() as number) > 0)) {
                (var1 as typeof var1 & { method_1110: (arg0: boolean) => void }).method_1110(false);
                return;
            }
            if (var14 !== null && var14.isLoaded()) {
                var14.method_592(var15, false);
            } else {
                var15 = null;
            }
            if (var11 !== null && var11.method_2108()) {
                (
                    this as typeof this & {
                        getWorld: () => {
                            getHeightMap: () => { method_2030: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => void };
                        };
                    }
                )
                    .getWorld()
                    .getHeightMap()
                    .method_2030(var7, var12!.getAABB(), arg1, true);
            }
            (var1 as typeof var1 & { method_1107: () => void }).method_1107();
            if (var13 !== null) {
                var12!.method_558(var13, arg1, var15, undefined, var20);
            }
            (var1 as typeof var1 & { method_1110: (arg0: boolean) => void }).method_1110(true);
            const var1_2 = EffectManager.getEffectState();
            const var2 = var1_2!.method_185(EffectId.SUNLIGHT_SHADOWS);
            if (var2 && var11 !== null && !var11.isShadowed()) {
                (var1 as typeof var1 & { method_1112: (arg0: boolean) => void }).method_1112(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1109: () => unknown }).method_1109()) {
            return;
        }

        (var1 as typeof var1 & { method_1112: (arg0: boolean) => void }).method_1112(true);
    };

    (var1 as typeof var1 & { method_1107: () => void }).method_1107 = () => {
        if (var14 !== null && var14.isModifiesAlpha()) {
            (var1 as typeof var1 & { method_1106: (arg0: number) => void }).method_1106(DrawableSortFlags.field_1117);
            return;
        }
        let var1_2 = 0;
        if (var13 !== null) {
            var1_2 |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (var12 !== null) {
            if (var12.method_546()) {
                var1_2 |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (var12.method_547()) {
                var1_2 |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        (var1 as typeof var1 & { method_1106: (arg0: number) => void }).method_1106(var1_2);
    };

    (var1 as typeof var1 & { destroy: () => void }).destroy = (): void => {
        if (var12 !== null) {
            var12.decRefCount();
            var12 = null;
        }
        var14 = null;
        var15 = null;
        var11 = null;
        if (var13 !== null) {
            var13.destroy();
        }
        (var1 as typeof var1 & { getNode: () => { removeFromParent: () => void } }).getNode().removeFromParent();
        (var1 as typeof var1 & { method_1123: () => void }).method_1123();
    };

    const method_6617 = (): void => {
        (var1 as typeof var1 & { getNode: () => { method_1139: (arg0: unknown[]) => void } }).getNode().method_1139([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.fromAngleAxis([0, 1, 0], var8, var1_2);
        (var1 as typeof var1 & { getNode: () => { setRotationQuat: (arg0: Float32Array<ArrayBuffer>) => void } })
            .getNode()
            .setRotationQuat(var1_2);
    };

    (var1 as typeof var1 & { method_2109: () => unknown }).method_2109 = () => {
        if (var14 === null) {
            return null;
        }
        return var14.method_1218();
    };

    (var1 as typeof var1 & { method_631: () => number }).method_631 = (): number => {
        if (var14 === null || var14.method_1218() === null) {
            return AnimationConstants.field_278;
        }
        return (var14.method_1218() as { method_631: () => number }).method_631();
    };

    (var1 as typeof var1 & { method_1229: () => boolean }).method_1229 = (): boolean => {
        if (var11 === null || var14 === null) {
            return false;
        }
        if (var11.method_2106()) {
            return var14.method_1229();
        }
        return false;
    };

    (var1 as typeof var1 & { method_1228: (arg0: number) => boolean }).method_1228 = (arg0: number): boolean => {
        if (var11 === null || var14 === null) {
            return true;
        }
        if (var11.method_2106()) {
            return var14.method_1228(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1122: () => void }).method_1122 = (): void => {
        (var1 as typeof var1 & { method_1124: () => void }).method_1124();
    };

    (
        var1 as typeof var1 & {
            method_2107: (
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
    ).method_2107 = (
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
            var2 = SoundShape.field_1040;
        } else {
            var2 = SoundShape.field_1036;
        }
        const var3 = (
            SoundSystem.createSound as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1088: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_921: () => number } | undefined) &
                typeof SoundSystem.createSound
        )(
            SoundType.field_967,
            arg0,
            arg1,
            var1_2,
            SubBussType.GENERAL_ANIMATION_SUB,
            var1,
            var2,
            {
                field_1088: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { getLevel: () => number }).getLevel(),
            arg8
        );
        if (var3 !== undefined) {
            (var3 as typeof var3 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1092: (arg0: unknown) => void }).method_1092(var3);
        }
    };
    method_6617();
    return var1;
};
