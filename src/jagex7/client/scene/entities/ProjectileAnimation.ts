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

// 858 obf: bootstrap.bst.d
const field_4810 = new (
    FastPool as (new (
        arg0: () => Float32Array<ArrayBuffer>,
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
// 858 obf: bootstrap.bst.a
const field_4811 = new (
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
// 858 obf: bootstrap.bst.c
const field_4812 = new (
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

// 858 obf: bootstrap.bst.b
// 858 obf: bootstrap.bst
export const ProjectileAnimation = (arg0: {
    // 858 obf: bootstrap.node
    node: GraphNode;
    // 858 obf: bootstrap.parent
    parent: unknown;
    // 858 obf: bootstrap._clq
    world: unknown;
    // 858 obf: bootstrap.level
    level: number;
    // 858 obf: bootstrap._hf
    field_1686: typeof Client;
    // 858 obf: bootstrap._hg
    field_1495: unknown;
    // 858 obf: bootstrap._emi
    field_358: number;
    // 858 obf: bootstrap._eml
    field_74: number;
    // 858 obf: bootstrap._hxq
    field_1496: number;
    // 858 obf: bootstrap._hxr
    field_1497: number;
    // 858 obf: bootstrap._hxs
    field_1498: unknown;
    // 858 obf: bootstrap._hxt
    field_1499: number;
    // 858 obf: bootstrap._hxu
    field_1500: number;
    // 858 obf: bootstrap._hxw
    field_1501: unknown;
    // 858 obf: bootstrap._hh
    field_1502: number;
    // 858 obf: bootstrap._hk
    field_1503: number;
    // 858 obf: bootstrap._hxx
    field_1504: number;
    // 858 obf: bootstrap._hxz
    field_1505: number;
    // 858 obf: bootstrap._hyb
    field_1506: number;
    // 858 obf: bootstrap._hl
    field_548: number;
}) => {
    let method_6673: (initial?: boolean) => void;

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
            arg4: unknown,
            arg5: AnimationBlender | undefined,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 858 obf: bootstrap._bsi
        method_486: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 858 obf: bootstrap._ueb
        method_558: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 858 obf: bootstrap._uds
        method_546: () => unknown;

        // 858 obf: bootstrap._udu
        method_547: () => unknown;

        // 858 obf: bootstrap._kfv
        decRefCount: () => void;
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
    const var30 = field_4810.get();
    const var31 = field_4810.get();
    const var32 = field_4811.get();
    const var33 = field_4811.get();
    const var34 = field_4812.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1686 !== undefined && arg0.field_1495 !== undefined && arg0.field_358 !== undefined && arg0.field_74 !== undefined && arg0.field_1496 !== undefined && arg0.field_1497 !== undefined && arg0.field_1498 !== undefined && arg0.field_1499 !== undefined && arg0.field_1500 !== undefined && arg0.field_1501 !== undefined && arg0.field_1502 !== undefined && arg0.field_1503 !== undefined && arg0.field_1504 !== undefined && arg0.field_1505 !== undefined && arg0.field_1506 !== undefined && arg0.field_548 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.PROJANIM, arg0.level);
        var3 = arg0.field_1686;
        var4 = arg0.field_1495;
        var5 = arg0.field_358;
        var6 = arg0.field_74;
        var7 = arg0.field_1496;
        var8 = arg0.field_1497;
        var15 = arg0.field_1498;
        var16 = arg0.field_1499;
        var17 = arg0.field_1500;
        const var37: unknown = arg0.field_1501;
        var9 = arg0.field_1502;
        var10 = arg0.field_1503;
        var11 = arg0.field_1504;
        var12 = arg0.field_1505;
        var14 = arg0.field_1506;
        if (arg0.field_548 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_548 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('1393 ');
    }
    (var2 as typeof var2 & { method_587: (arg0: number) => boolean }).method_587 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { build: (arg0: unknown) => boolean }).build = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.configProvider.getConfigType(Js5ConfigGroup_.SPOTTYPE.groupId, var4);
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_1600(var3.field_33) as {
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
                    arg4: unknown,
                    arg5: AnimationBlender | undefined,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 858 obf: bootstrap._bsi
                method_486: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 858 obf: bootstrap._ueb
                method_558: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 858 obf: bootstrap._uds
                method_546: () => unknown;

                // 858 obf: bootstrap._udu
                method_547: () => unknown;

                // 858 obf: bootstrap._kfv
                decRefCount: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.incRefCount();
        }
        if (var20 === null && var19.method_536() !== undefined) {
            var20 = new ParticleSystem({ field_33: var3.field_33 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.getSeq();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    configProvider: { getConfigType: (arg0: number, arg1: unknown) => unknown };
                    field_1158: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                configProvider: var3.configProvider,
                field_1158: AnimationConstants.field_276
            });
        }
        if (!var21.isLoaded()) {
            const var2 = var18.method_567();
            if (var2 === null) {
                return true;
            }
            var21.build(var3.configProvider, var3.field_1194, AssetPriority.field_212, var4, var2, arg0);
        }
        var21.update(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { build: unknown }).build;
    (
        var2 as typeof var2 & {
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
        (
            mat4.method_142 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_142
        )(arg2, var34);
        var19!.gatherDrawCommands(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.getEffectState();
            arg0.setDrawGathering(RenderPassType.field_209, false);
            if (!var1!.method_185(EffectId.SUNLIGHT_SHADOWS)) {
                var20.gatherDrawCommands(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_209);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_142 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_142
        )(arg1, var34);
        var19!.method_486(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.getEffectState();
            if (!var1!.method_185(EffectId.SUNLIGHT_SHADOWS) && !var1!.method_185(EffectId.field_209)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (var2 as typeof var2 & { method_806: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }).method_806 =
        (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
            if ((var2 as typeof var2 & { method_1108: (arg0: unknown) => unknown }).method_1108(arg0)) {
                if (!var24 || arg4 < var5) {
                    (var2 as typeof var2 & { method_1110: (arg0: boolean) => void }).method_1110(false);
                    return;
                }
                if (var21 !== null && var21.isLoaded()) {
                    var21.method_592(var22, false);
                    var23 = var22;
                } else {
                    var23 = undefined;
                }
                (var2 as typeof var2 & { method_1107: () => void }).method_1107();
                if (var20 !== null) {
                    var19!.method_558(var20, arg1, var23);
                }
                (var2 as typeof var2 & { method_1110: (arg0: boolean) => void }).method_1110(true);
            } else if (!(var2 as typeof var2 & { method_1109: () => unknown }).method_1109()) {
                return;
            }

            (var2 as typeof var2 & { method_1112: (arg0: boolean) => void }).method_1112(true);
        };

    (var2 as typeof var2 & { method_1107: () => void }).method_1107 = () => {
        if (var21 !== null && var21.isModifiesAlpha()) {
            (var2 as typeof var2 & { method_1106: (arg0: number) => void }).method_1106(DrawableSortFlags.field_1117);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (var19 !== null) {
            if (var19.method_546()) {
                var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (var19.method_547()) {
                var1 |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        (var2 as typeof var2 & { method_1106: (arg0: number) => void }).method_1106(var1);
    };

    (var2 as typeof var2 & { method_2683: (arg0: number) => void }).method_2683 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_6673();
            (var2 as typeof var2 & { getNode: () => { getTranslation: (arg0: unknown) => void } }).getNode().getTranslation(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            getWorld: () => {
                                getHeightMap: () => { method_1126: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .getWorld()
                        .getHeightMap()
                        .method_1126(
                            (var2 as typeof var2 & { method_1115: () => unknown }).method_1115(),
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

            (var2 as typeof var2 & { getNode: () => { method_1139: (arg0: unknown) => void } }).getNode().method_1139(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.fromAngleAxis(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_1308(var25, var26);
            quat4.fromAngleAxis(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.multiply as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.multiply
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { getNode: () => { setRotationQuat: (arg0: unknown) => void } }).getNode().setRotationQuat(var33);
        }
    };

    method_6673 = (initial = false) => {
        const var1 = method_6675(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.getPosition(var31);
            var2_2 = var1.method_1115();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1115: () => number }).method_1115();
        } else {
            return;
        }

        const var3_2 = var3.field_1434.method_1634();
        (var2 as typeof var2 & { getNode: () => { getTranslation: (arg0: unknown) => void } }).getNode().getTranslation(var30);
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
                    getWorld: () => {
                        getHeightMap: () => { method_1126: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .getWorld()
                .getHeightMap()
                .method_1126(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_6674 = (): void => {
        let var1 = 0;
        const var2_2 = method_6675(var7);
        if (var2_2 !== undefined) {
            var2_2.getPosition(var30);
            var1 = var2_2.method_1115();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1115: () => number }).method_1115();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    getWorld: () => {
                        getHeightMap: () => { method_1126: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .getWorld()
                .getHeightMap()
                .method_1126(var1, (var30 as unknown[])[0], (var30 as unknown[])[2], true) + var16;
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
        (var2 as typeof var2 & { getNode: () => { method_1139: (arg0: unknown) => void } }).getNode().method_1139(var30);
    };

    const method_6675 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.playerList.getPlayer(-arg0 - 1);
            } else {
                return var3.npcList.getNPC(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { destroy: () => void }).destroy = (): void => {
        if (var19 !== null) {
            var19.decRefCount();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.destroy();
        }
        (var2 as typeof var2 & { getNode: () => { removeFromParent: () => void } }).getNode().removeFromParent();
        field_4810.destruct(var30);
        field_4810.destruct(var31);
        field_4811.destruct(var32);
        field_4811.destruct(var33);
        field_4812.destruct(var34);
    };
    method_6674();
    method_6673(true);
    return var2;
};
