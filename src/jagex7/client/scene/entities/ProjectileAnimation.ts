import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { GameStateManager } from '../../GameStateManager';
import type { NPCList } from '../NPCList';
import type { PlayerList } from '../PlayerList';
import type { Client } from '../../../../Client';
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

// 780 obf: bootstrap.he.d
const field_5085 = new (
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
// 780 obf: bootstrap.he.b
const field_5086 = new (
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
// 780 obf: bootstrap.he.c
const field_5087 = new (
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

// 780 obf: bootstrap.he.a
// 780 obf: bootstrap.he
export const ProjectileAnimation = (arg0: {
    // 780 obf: bootstrap.node
    node: GraphNode;
    // 780 obf: bootstrap.parent
    parent: unknown;
    // 780 obf: bootstrap._csx
    world: unknown;
    // 780 obf: bootstrap.level
    level: number;
    // 780 obf: bootstrap._hd
    field_1457: typeof Client;
    // 780 obf: bootstrap._he
    field_1462: unknown;
    // 780 obf: bootstrap._ekn
    field_821: number;
    // 780 obf: bootstrap._ekq
    field_823: number;
    // 780 obf: bootstrap._hnn
    field_1463: number;
    // 780 obf: bootstrap._hno
    field_1464: number;
    // 780 obf: bootstrap._hnq
    field_1465: unknown;
    // 780 obf: bootstrap._hnr
    field_1466: number;
    // 780 obf: bootstrap._hnt
    field_1467: number;
    // 780 obf: bootstrap._hnv
    field_1468: unknown;
    // 780 obf: bootstrap._hf
    field_1469: number;
    // 780 obf: bootstrap._hj
    field_1470: number;
    // 780 obf: bootstrap._hnx
    field_1471: number;
    // 780 obf: bootstrap._hnz
    field_1472: number;
    // 780 obf: bootstrap._hob
    field_1473: number;
    // 780 obf: bootstrap._hk
    field_1127: number;
}) => {
    let method_7543: (initial?: boolean) => void;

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

    let var18: {
        // 780 obf: bootstrap._krl
        method_1483: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._nah
        method_1484: () => number;

        // 780 obf: bootstrap._ccz
        method_887: () => unknown;
    } | null = null;
    let var19: {
        // 780 obf: bootstrap._juh
        method_574: () => void;

        // 780 obf: bootstrap._stf
        method_1061: () => unknown;

        // 780 obf: bootstrap._ih
        method_707: (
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

        // 780 obf: bootstrap._brk
        method_768: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 780 obf: bootstrap._sui
        method_1084: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 780 obf: bootstrap._stv
        method_1072: () => unknown;

        // 780 obf: bootstrap._stx
        method_1073: () => unknown;

        // 780 obf: bootstrap._juj
        method_582: () => void;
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
    const var30 = field_5085.get();
    const var31 = field_5085.get();
    const var32 = field_5086.get();
    const var33 = field_5086.get();
    const var34 = field_5087.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1457 !== undefined && arg0.field_1462 !== undefined && arg0.field_821 !== undefined && arg0.field_823 !== undefined && arg0.field_1463 !== undefined && arg0.field_1464 !== undefined && arg0.field_1465 !== undefined && arg0.field_1466 !== undefined && arg0.field_1467 !== undefined && arg0.field_1468 !== undefined && arg0.field_1469 !== undefined && arg0.field_1470 !== undefined && arg0.field_1471 !== undefined && arg0.field_1472 !== undefined && arg0.field_1473 !== undefined && arg0.field_1127 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1443, arg0.level);
        var3 = arg0.field_1457;
        var4 = arg0.field_1462;
        var5 = arg0.field_821;
        var6 = arg0.field_823;
        var7 = arg0.field_1463;
        var8 = arg0.field_1464;
        var15 = arg0.field_1465;
        var16 = arg0.field_1466;
        var17 = arg0.field_1467;
        const var37: unknown = arg0.field_1468;
        var9 = arg0.field_1469;
        var10 = arg0.field_1470;
        var11 = arg0.field_1471;
        var12 = arg0.field_1472;
        var14 = arg0.field_1473;
        if (arg0.field_1127 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_1127 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('1140 ');
    }
    (var2 as typeof var2 & { method_1139: (arg0: number) => boolean }).method_1139 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { method_1470: (arg0: unknown) => boolean }).method_1470 = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.field_1427.method_1446(Js5ConfigGroup_.field_340.field_327, var4) as {
                // 780 obf: bootstrap._krl
                method_1483: (arg0: unknown) => unknown;

                // 780 obf: bootstrap._nah
                method_1484: () => number;

                // 780 obf: bootstrap._ccz
                method_887: () => unknown;
            } | null;
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_1483(var3.field_266) as {
                // 780 obf: bootstrap._juh
                method_574: () => void;

                // 780 obf: bootstrap._stf
                method_1061: () => unknown;

                // 780 obf: bootstrap._ih
                method_707: (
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

                // 780 obf: bootstrap._brk
                method_768: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 780 obf: bootstrap._sui
                method_1084: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 780 obf: bootstrap._stv
                method_1072: () => unknown;

                // 780 obf: bootstrap._stx
                method_1073: () => unknown;

                // 780 obf: bootstrap._juj
                method_582: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.method_574();
        }
        if (var20 === null && var19.method_1061() !== undefined) {
            var20 = new ParticleSystem({ field_266: var3.field_266 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.method_1484();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1427: { method_1446: (arg0: number, arg1: unknown) => unknown };
                    field_1419: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                field_1427: var3.field_1427,
                field_1419: AnimationConstants.field_486
            });
        }
        if (!var21.method_932()) {
            const var2 = var18.method_887();
            if (var2 === null) {
                return true;
            }
            var21.method_1470(var3.field_1427, var3.field_1458, AssetPriority.field_299, var4, var2, arg0);
        }
        var21.method_60(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { method_1470: unknown }).method_1470;
    (
        var2 as typeof var2 & {
            method_707: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_707 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        (
            mat4.method_41 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_41
        )(arg2, var34);
        var19!.method_707(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_889();
            arg0.setDrawGathering(RenderPassType.field_291, false);
            if (!var1!.method_178(EffectId.field_385)) {
                var20.method_707(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_291);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_41 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_41
        )(arg1, var34);
        var19!.method_768(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_889();
            if (!var1!.method_178(EffectId.field_385) && !var1!.method_178(EffectId.field_291)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (
        var2 as typeof var2 & { method_1348: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
    ).method_1348 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
        if ((var2 as typeof var2 & { method_1415: (arg0: unknown) => unknown }).method_1415(arg0)) {
            if (!var24 || arg4 < var5) {
                (var2 as typeof var2 & { method_1417: (arg0: boolean) => void }).method_1417(false);
                return;
            }
            if (var21 !== null && var21.method_932()) {
                var21.method_1252(var22, false);
                var23 = var22;
            } else {
                var23 = undefined;
            }
            (var2 as typeof var2 & { method_1414: () => void }).method_1414();
            if (var20 !== null) {
                var19!.method_1084(var20, arg1, var23);
            }
            (var2 as typeof var2 & { method_1417: (arg0: boolean) => void }).method_1417(true);
        } else if (!(var2 as typeof var2 & { method_1416: () => unknown }).method_1416()) {
            return;
        }

        (var2 as typeof var2 & { method_1419: (arg0: boolean) => void }).method_1419(true);
    };

    (var2 as typeof var2 & { method_1414: () => void }).method_1414 = () => {
        if (var21 !== null && var21.method_263()) {
            (var2 as typeof var2 & { method_1413: (arg0: number) => void }).method_1413(DrawableSortFlags.field_1281);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.field_1280;
        }
        if (var19 !== null) {
            if (var19.method_1072()) {
                var1 |= DrawableSortFlags.field_1280;
            }
            if (var19.method_1073()) {
                var1 |= DrawableSortFlags.field_1278;
            }
        }
        (var2 as typeof var2 & { method_1413: (arg0: number) => void }).method_1413(var1);
    };

    (var2 as typeof var2 & { method_1485: (arg0: number) => void }).method_1485 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_7543();
            (var2 as typeof var2 & { method_1100: () => { method_46: (arg0: unknown) => void } }).method_1100().method_46(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            method_1398: () => {
                                method_1438: () => { method_1439: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .method_1398()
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

            (var2 as typeof var2 & { method_1100: () => { method_1486: (arg0: unknown) => void } }).method_1100().method_1486(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.method_957(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_1478(var25, var26);
            quat4.method_957(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.method_24 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_24
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { method_1100: () => { method_1487: (arg0: unknown) => void } }).method_1100().method_1487(var33);
        }
    };

    method_7543 = (initial = false) => {
        const var1 = method_7545(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.method_842(var31);
            var2_2 = var1.method_1422();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1422: () => number }).method_1422();
        } else {
            return;
        }

        const var3_2 = var3.field_1459.method_1480();
        (var2 as typeof var2 & { method_1100: () => { method_46: (arg0: unknown) => void } }).method_1100().method_46(var30);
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
                    method_1398: () => {
                        method_1438: () => { method_1439: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1398()
                .method_1438()
                .method_1439(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_7544 = (): void => {
        let var1 = 0;
        const var2_2 = method_7545(var7);
        if (var2_2 !== undefined) {
            var2_2.method_842(var30);
            var1 = var2_2.method_1422();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1422: () => number }).method_1422();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    method_1398: () => {
                        method_1438: () => { method_1439: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1398()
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
        (var2 as typeof var2 & { method_1100: () => { method_1486: (arg0: unknown) => void } }).method_1100().method_1486(var30);
    };

    const method_7545 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.field_1460.method_1481(-arg0 - 1);
            } else {
                return var3.field_1461.method_1482(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { method_607: () => void }).method_607 = (): void => {
        if (var19 !== null) {
            var19.method_582();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.method_607();
        }
        (var2 as typeof var2 & { method_1100: () => { method_1488: () => void } }).method_1100().method_1488();
        field_5085.method_9(var30);
        field_5085.method_9(var31);
        field_5086.method_9(var32);
        field_5086.method_9(var33);
        field_5087.method_9(var34);
    };
    method_7544();
    method_7543(true);
    return var2;
};
