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

// 822 obf: bootstrap.ea.d
const field_7028 = new (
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
// 822 obf: bootstrap.ea.a
const field_7029 = new (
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
// 822 obf: bootstrap.ea.c
const field_7030 = new (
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

// 822 obf: bootstrap.ea.b
// 822 obf: bootstrap.ea
export const ProjectileAnimation = (arg0: {
    // 822 obf: bootstrap.node
    node: GraphNode;
    // 822 obf: bootstrap.parent
    parent: unknown;
    // 822 obf: bootstrap._cue
    world: unknown;
    // 822 obf: bootstrap.level
    level: number;
    // 822 obf: bootstrap._hn
    field_1611: typeof Client;
    // 822 obf: bootstrap._hp
    field_2992: unknown;
    // 822 obf: bootstrap._epc
    field_509: number;
    // 822 obf: bootstrap._epe
    field_510: number;
    // 822 obf: bootstrap._htq
    field_3000: number;
    // 822 obf: bootstrap._htr
    field_3001: number;
    // 822 obf: bootstrap._htt
    field_3002: unknown;
    // 822 obf: bootstrap._htv
    field_3003: number;
    // 822 obf: bootstrap._htx
    field_3004: number;
    // 822 obf: bootstrap._hty
    field_3005: unknown;
    // 822 obf: bootstrap._hq
    field_2993: number;
    // 822 obf: bootstrap._hs
    field_2995: number;
    // 822 obf: bootstrap._htz
    field_3006: number;
    // 822 obf: bootstrap._hub
    field_3007: number;
    // 822 obf: bootstrap._hud
    field_3008: number;
    // 822 obf: bootstrap._ht
    field_711: number;
}) => {
    let method_8050: (initial?: boolean) => void;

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
            arg4: unknown,
            arg5: AnimationBlender | undefined,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 822 obf: bootstrap._brp
        method_601: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 822 obf: bootstrap._ttj
        method_966: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 822 obf: bootstrap._ttb
        method_954: () => unknown;

        // 822 obf: bootstrap._ttd
        method_955: () => unknown;

        // 822 obf: bootstrap._kby
        method_156: () => void;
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
    const var30 = field_7028.get();
    const var31 = field_7028.get();
    const var32 = field_7029.get();
    const var33 = field_7029.get();
    const var34 = field_7030.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1611 !== undefined && arg0.field_2992 !== undefined && arg0.field_509 !== undefined && arg0.field_510 !== undefined && arg0.field_3000 !== undefined && arg0.field_3001 !== undefined && arg0.field_3002 !== undefined && arg0.field_3003 !== undefined && arg0.field_3004 !== undefined && arg0.field_3005 !== undefined && arg0.field_2993 !== undefined && arg0.field_2995 !== undefined && arg0.field_3006 !== undefined && arg0.field_3007 !== undefined && arg0.field_3008 !== undefined && arg0.field_711 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1598, arg0.level);
        var3 = arg0.field_1611;
        var4 = arg0.field_2992;
        var5 = arg0.field_509;
        var6 = arg0.field_510;
        var7 = arg0.field_3000;
        var8 = arg0.field_3001;
        var15 = arg0.field_3002;
        var16 = arg0.field_3003;
        var17 = arg0.field_3004;
        const var37: unknown = arg0.field_3005;
        var9 = arg0.field_2993;
        var10 = arg0.field_2995;
        var11 = arg0.field_3006;
        var12 = arg0.field_3007;
        var14 = arg0.field_3008;
        if (arg0.field_711 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_711 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('1264 ');
    }
    (var2 as typeof var2 & { method_1044: (arg0: number) => boolean }).method_1044 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { method_1529: (arg0: unknown) => boolean }).method_1529 = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.field_1488.method_1505(Js5ConfigGroup_.field_627.field_614, var4) as EffectAnimType | null;
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_2452(var3.field_236) as {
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
                    arg4: unknown,
                    arg5: AnimationBlender | undefined,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 822 obf: bootstrap._brp
                method_601: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 822 obf: bootstrap._ttj
                method_966: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 822 obf: bootstrap._ttb
                method_954: () => unknown;

                // 822 obf: bootstrap._ttd
                method_955: () => unknown;

                // 822 obf: bootstrap._kby
                method_156: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.method_155();
        }
        if (var20 === null && var19.method_942() !== undefined) {
            var20 = new ParticleSystem({ field_236: var3.field_236 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.method_2121();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1488: { method_1505: (arg0: number, arg1: unknown) => unknown };
                    field_1061: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                field_1488: var3.field_1488,
                field_1061: AnimationConstants.field_424
            });
        }
        if (!var21.method_570()) {
            const var2 = var18.method_916();
            if (var2 === null) {
                return true;
            }
            var21.method_1529(var3.field_1488, var3.field_1503, AssetPriority.field_135, var4, var2, arg0);
        }
        var21.method_1052(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { method_1529: unknown }).method_1529;
    (
        var2 as typeof var2 & {
            method_334: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_334 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        (
            mat4.method_246 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_246
        )(arg2, var34);
        var19!.method_334(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.getEffectState();
            arg0.setDrawGathering(RenderPassType.field_127, false);
            if (!var1!.method_285(EffectId.field_384)) {
                var20.method_334(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_127);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_246 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_246
        )(arg1, var34);
        var19!.method_601(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.getEffectState();
            if (!var1!.method_285(EffectId.field_384) && !var1!.method_285(EffectId.field_127)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (
        var2 as typeof var2 & { method_1178: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
    ).method_1178 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
        if ((var2 as typeof var2 & { method_1651: (arg0: unknown) => unknown }).method_1651(arg0)) {
            if (!var24 || arg4 < var5) {
                (var2 as typeof var2 & { method_1653: (arg0: boolean) => void }).method_1653(false);
                return;
            }
            if (var21 !== null && var21.method_570()) {
                var21.method_1203(var22, false);
                var23 = var22;
            } else {
                var23 = undefined;
            }
            (var2 as typeof var2 & { method_1650: () => void }).method_1650();
            if (var20 !== null) {
                var19!.method_966(var20, arg1, var23);
            }
            (var2 as typeof var2 & { method_1653: (arg0: boolean) => void }).method_1653(true);
        } else if (!(var2 as typeof var2 & { method_1652: () => unknown }).method_1652()) {
            return;
        }

        (var2 as typeof var2 & { method_1655: (arg0: boolean) => void }).method_1655(true);
    };

    (var2 as typeof var2 & { method_1650: () => void }).method_1650 = () => {
        if (var21 !== null && var21.method_739()) {
            (var2 as typeof var2 & { method_1649: (arg0: number) => void }).method_1649(DrawableSortFlags.field_1502);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.field_1501;
        }
        if (var19 !== null) {
            if (var19.method_954()) {
                var1 |= DrawableSortFlags.field_1501;
            }
            if (var19.method_955()) {
                var1 |= DrawableSortFlags.field_1499;
            }
        }
        (var2 as typeof var2 & { method_1649: (arg0: number) => void }).method_1649(var1);
    };

    (var2 as typeof var2 & { method_2647: (arg0: number) => void }).method_2647 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_8050();
            (var2 as typeof var2 & { method_1355: () => { method_251: (arg0: unknown) => void } }).method_1355().method_251(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            method_1634: () => {
                                method_1674: () => { method_1675: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .method_1634()
                        .method_1674()
                        .method_1675(
                            (var2 as typeof var2 & { method_1658: () => unknown }).method_1658(),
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

            (var2 as typeof var2 & { method_1355: () => { method_1822: (arg0: unknown) => void } }).method_1355().method_1822(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.method_546(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_1592(var25, var26);
            quat4.method_546(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.method_227 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_227
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { method_1355: () => { method_1828: (arg0: unknown) => void } }).method_1355().method_1828(var33);
        }
    };

    method_8050 = (initial = false) => {
        const var1 = method_8052(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.method_347(var31);
            var2_2 = var1.method_1658();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1658: () => number }).method_1658();
        } else {
            return;
        }

        const var3_2 = var3.field_1612.method_1681();
        (var2 as typeof var2 & { method_1355: () => { method_251: (arg0: unknown) => void } }).method_1355().method_251(var30);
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
                    method_1634: () => {
                        method_1674: () => { method_1675: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1634()
                .method_1674()
                .method_1675(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_8051 = (): void => {
        let var1 = 0;
        const var2_2 = method_8052(var7);
        if (var2_2 !== undefined) {
            var2_2.method_347(var30);
            var1 = var2_2.method_1658();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1658: () => number }).method_1658();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    method_1634: () => {
                        method_1674: () => { method_1675: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1634()
                .method_1674()
                .method_1675(var1, (var30 as unknown[])[0], (var30 as unknown[])[2], true) + var16;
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
        (var2 as typeof var2 & { method_1355: () => { method_1822: (arg0: unknown) => void } }).method_1355().method_1822(var30);
    };

    const method_8052 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.field_1592.method_1608(-arg0 - 1);
            } else {
                return var3.field_1591.method_1617(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { method_150: () => void }).method_150 = (): void => {
        if (var19 !== null) {
            var19.method_156();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.method_150();
        }
        (var2 as typeof var2 & { method_1355: () => { method_1816: () => void } }).method_1355().method_1816();
        field_7028.method_3(var30);
        field_7028.method_3(var31);
        field_7029.method_3(var32);
        field_7029.method_3(var33);
        field_7030.method_3(var34);
    };
    method_8051();
    method_8050(true);
    return var2;
};
