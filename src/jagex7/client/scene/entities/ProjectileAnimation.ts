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

// 855 obf: bootstrap.qk.d
const field_6801 = new (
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
// 855 obf: bootstrap.qk.a
const field_6802 = new (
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
// 855 obf: bootstrap.qk.c
const field_6803 = new (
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

// 855 obf: bootstrap.qk.b
// 855 obf: bootstrap.qk
export const ProjectileAnimation = (arg0: {
    // 855 obf: bootstrap.node
    node: GraphNode;
    // 855 obf: bootstrap.parent
    parent: unknown;
    // 855 obf: bootstrap._ckf
    world: unknown;
    // 855 obf: bootstrap.level
    level: number;
    // 855 obf: bootstrap._hn
    field_3189: typeof Client;
    // 855 obf: bootstrap._hp
    field_3338: unknown;
    // 855 obf: bootstrap._elu
    field_807: number;
    // 855 obf: bootstrap._elx
    field_809: number;
    // 855 obf: bootstrap._hxw
    field_3339: number;
    // 855 obf: bootstrap._hxx
    field_3340: number;
    // 855 obf: bootstrap._hxy
    field_3341: unknown;
    // 855 obf: bootstrap._hxz
    field_3342: number;
    // 855 obf: bootstrap._hya
    field_3343: number;
    // 855 obf: bootstrap._hyc
    field_3344: unknown;
    // 855 obf: bootstrap._hq
    field_3345: number;
    // 855 obf: bootstrap._hs
    field_3346: number;
    // 855 obf: bootstrap._hye
    field_3347: number;
    // 855 obf: bootstrap._hyg
    field_3348: number;
    // 855 obf: bootstrap._hyh
    field_3349: number;
    // 855 obf: bootstrap._ht
    field_1002: number;
}) => {
    let method_8016: (initial?: boolean) => void;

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
            arg4: unknown,
            arg5: AnimationBlender | undefined,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 855 obf: bootstrap._bro
        method_485: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 855 obf: bootstrap._ufp
        method_1003: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 855 obf: bootstrap._ufi
        method_991: () => unknown;

        // 855 obf: bootstrap._ufk
        method_992: () => unknown;

        // 855 obf: bootstrap._kfp
        method_91: () => void;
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
    const var30 = field_6801.get();
    const var31 = field_6801.get();
    const var32 = field_6802.get();
    const var33 = field_6802.get();
    const var34 = field_6803.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_3189 !== undefined && arg0.field_3338 !== undefined && arg0.field_807 !== undefined && arg0.field_809 !== undefined && arg0.field_3339 !== undefined && arg0.field_3340 !== undefined && arg0.field_3341 !== undefined && arg0.field_3342 !== undefined && arg0.field_3343 !== undefined && arg0.field_3344 !== undefined && arg0.field_3345 !== undefined && arg0.field_3346 !== undefined && arg0.field_3347 !== undefined && arg0.field_3348 !== undefined && arg0.field_3349 !== undefined && arg0.field_1002 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1623, arg0.level);
        var3 = arg0.field_3189;
        var4 = arg0.field_3338;
        var5 = arg0.field_807;
        var6 = arg0.field_809;
        var7 = arg0.field_3339;
        var8 = arg0.field_3340;
        var15 = arg0.field_3341;
        var16 = arg0.field_3342;
        var17 = arg0.field_3343;
        const var37: unknown = arg0.field_3344;
        var9 = arg0.field_3345;
        var10 = arg0.field_3346;
        var11 = arg0.field_3347;
        var12 = arg0.field_3348;
        var14 = arg0.field_3349;
        if (arg0.field_1002 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_1002 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('1320 ');
    }
    (var2 as typeof var2 & { method_1053: (arg0: number) => boolean }).method_1053 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { method_1712: (arg0: unknown) => boolean }).method_1712 = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.field_1634.method_1317(Js5ConfigGroup_.field_343.field_330, var4) as EffectAnimType | null;
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_2270(var3.field_129) as {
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
                    arg4: unknown,
                    arg5: AnimationBlender | undefined,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 855 obf: bootstrap._bro
                method_485: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 855 obf: bootstrap._ufp
                method_1003: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 855 obf: bootstrap._ufi
                method_991: () => unknown;

                // 855 obf: bootstrap._ufk
                method_992: () => unknown;

                // 855 obf: bootstrap._kfp
                method_91: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.method_90();
        }
        if (var20 === null && var19.method_979() !== undefined) {
            var20 = new ParticleSystem({ field_129: var3.field_129 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.method_2608();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1634: { method_1317: (arg0: number, arg1: unknown) => unknown };
                    field_1810: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                field_1634: var3.field_1634,
                field_1810: AnimationConstants.field_677
            });
        }
        if (!var21.method_233()) {
            const var2 = var18.method_751();
            if (var2 === null) {
                return true;
            }
            var21.method_1712(var3.field_1634, var3.field_2016, AssetPriority.field_636, var4, var2, arg0);
        }
        var21.method_356(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { method_1712: unknown }).method_1712;
    (
        var2 as typeof var2 & {
            method_561: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_561 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        (
            mat4.method_338 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_338
        )(arg2, var34);
        var19!.method_561(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_753();
            arg0.setDrawGathering(RenderPassType.field_628, false);
            if (!var1!.method_379(EffectId.field_742)) {
                var20.method_561(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_628);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_338 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_338
        )(arg1, var34);
        var19!.method_485(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_753();
            if (!var1!.method_379(EffectId.field_742) && !var1!.method_379(EffectId.field_628)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (
        var2 as typeof var2 & { method_1736: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
    ).method_1736 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
        if ((var2 as typeof var2 & { method_1831: (arg0: unknown) => unknown }).method_1831(arg0)) {
            if (!var24 || arg4 < var5) {
                (var2 as typeof var2 & { method_1833: (arg0: boolean) => void }).method_1833(false);
                return;
            }
            if (var21 !== null && var21.method_233()) {
                var21.method_1058(var22, false);
                var23 = var22;
            } else {
                var23 = undefined;
            }
            (var2 as typeof var2 & { method_1830: () => void }).method_1830();
            if (var20 !== null) {
                var19!.method_1003(var20, arg1, var23);
            }
            (var2 as typeof var2 & { method_1833: (arg0: boolean) => void }).method_1833(true);
        } else if (!(var2 as typeof var2 & { method_1832: () => unknown }).method_1832()) {
            return;
        }

        (var2 as typeof var2 & { method_1835: (arg0: boolean) => void }).method_1835(true);
    };

    (var2 as typeof var2 & { method_1830: () => void }).method_1830 = () => {
        if (var21 !== null && var21.method_948()) {
            (var2 as typeof var2 & { method_1829: (arg0: number) => void }).method_1829(DrawableSortFlags.field_1999);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.field_1998;
        }
        if (var19 !== null) {
            if (var19.method_991()) {
                var1 |= DrawableSortFlags.field_1998;
            }
            if (var19.method_992()) {
                var1 |= DrawableSortFlags.field_1996;
            }
        }
        (var2 as typeof var2 & { method_1829: (arg0: number) => void }).method_1829(var1);
    };

    (var2 as typeof var2 & { method_3952: (arg0: number) => void }).method_3952 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_8016();
            (var2 as typeof var2 & { method_1336: () => { method_343: (arg0: unknown) => void } }).method_1336().method_343(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            method_1814: () => {
                                method_1330: () => { method_1331: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .method_1814()
                        .method_1330()
                        .method_1331(
                            (var2 as typeof var2 & { method_1838: () => unknown }).method_1838(),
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

            (var2 as typeof var2 & { method_1336: () => { method_2194: (arg0: unknown) => void } }).method_1336().method_2194(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.method_781(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_309(var25, var26);
            quat4.method_781(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.method_326 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_326
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { method_1336: () => { method_2197: (arg0: unknown) => void } }).method_1336().method_2197(var33);
        }
    };

    method_8016 = (initial = false) => {
        const var1 = method_8018(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.method_229(var31);
            var2_2 = var1.method_1838();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1838: () => number }).method_1838();
        } else {
            return;
        }

        const var3_2 = var3.field_1322.method_2287();
        (var2 as typeof var2 & { method_1336: () => { method_343: (arg0: unknown) => void } }).method_1336().method_343(var30);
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
                    method_1814: () => {
                        method_1330: () => { method_1331: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1814()
                .method_1330()
                .method_1331(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_8017 = (): void => {
        let var1 = 0;
        const var2_2 = method_8018(var7);
        if (var2_2 !== undefined) {
            var2_2.method_229(var30);
            var1 = var2_2.method_1838();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1838: () => number }).method_1838();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    method_1814: () => {
                        method_1330: () => { method_1331: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1814()
                .method_1330()
                .method_1331(var1, (var30 as unknown[])[0], (var30 as unknown[])[2], true) + var16;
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
        (var2 as typeof var2 & { method_1336: () => { method_2194: (arg0: unknown) => void } }).method_1336().method_2194(var30);
    };

    const method_8018 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.field_1583.method_1150(-arg0 - 1);
            } else {
                return var3.field_2318.method_2010(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { method_93: () => void }).method_93 = (): void => {
        if (var19 !== null) {
            var19.method_91();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.method_93();
        }
        (var2 as typeof var2 & { method_1336: () => { method_2192: () => void } }).method_1336().method_2192();
        field_6801.method_3(var30);
        field_6801.method_3(var31);
        field_6802.method_3(var32);
        field_6802.method_3(var33);
        field_6803.method_3(var34);
    };
    method_8017();
    method_8016(true);
    return var2;
};
