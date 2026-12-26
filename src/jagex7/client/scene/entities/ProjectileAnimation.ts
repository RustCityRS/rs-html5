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

// 831 obf: bootstrap.bog.c
const field_6380 = new (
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
// 831 obf: bootstrap.bog.a
const field_6381 = new (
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
// 831 obf: bootstrap.bog.b
const field_6382 = new (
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

// 831 obf: bootstrap.bog.d
// 831 obf: bootstrap.bog
export const ProjectileAnimation = (arg0: {
    // 831 obf: bootstrap.node
    node: GraphNode;
    // 831 obf: bootstrap.parent
    parent: unknown;
    // 831 obf: bootstrap._cut
    world: unknown;
    // 831 obf: bootstrap.level
    level: number;
    // 831 obf: bootstrap._hn
    field_2118: typeof Client;
    // 831 obf: bootstrap._ho
    field_2413: unknown;
    // 831 obf: bootstrap._epm
    field_1099: number;
    // 831 obf: bootstrap._epp
    field_1101: number;
    // 831 obf: bootstrap._hzi
    field_2414: number;
    // 831 obf: bootstrap._hzj
    field_2415: number;
    // 831 obf: bootstrap._hzk
    field_2416: unknown;
    // 831 obf: bootstrap._hzm
    field_2417: number;
    // 831 obf: bootstrap._hzo
    field_2418: number;
    // 831 obf: bootstrap._hzp
    field_2419: unknown;
    // 831 obf: bootstrap._hp
    field_2420: number;
    // 831 obf: bootstrap._hs
    field_2421: number;
    // 831 obf: bootstrap._hzr
    field_2422: number;
    // 831 obf: bootstrap._hzt
    field_2423: number;
    // 831 obf: bootstrap._hzv
    field_2424: number;
    // 831 obf: bootstrap._hu
    field_1499: number;
}) => {
    let method_7968: (initial?: boolean) => void;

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
        // 831 obf: bootstrap._khq
        method_417: () => void;

        // 831 obf: bootstrap._ucy
        method_1027: () => unknown;

        // 831 obf: bootstrap._it
        method_569: (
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

        // 831 obf: bootstrap._bsm
        method_844: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 831 obf: bootstrap._udy
        method_1051: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 831 obf: bootstrap._udp
        method_1039: () => unknown;

        // 831 obf: bootstrap._udq
        method_1040: () => unknown;

        // 831 obf: bootstrap._khr
        method_418: () => void;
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
    const var30 = field_6380.get();
    const var31 = field_6380.get();
    const var32 = field_6381.get();
    const var33 = field_6381.get();
    const var34 = field_6382.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_2118 !== undefined && arg0.field_2413 !== undefined && arg0.field_1099 !== undefined && arg0.field_1101 !== undefined && arg0.field_2414 !== undefined && arg0.field_2415 !== undefined && arg0.field_2416 !== undefined && arg0.field_2417 !== undefined && arg0.field_2418 !== undefined && arg0.field_2419 !== undefined && arg0.field_2420 !== undefined && arg0.field_2421 !== undefined && arg0.field_2422 !== undefined && arg0.field_2423 !== undefined && arg0.field_2424 !== undefined && arg0.field_1499 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_2082, arg0.level);
        var3 = arg0.field_2118;
        var4 = arg0.field_2413;
        var5 = arg0.field_1099;
        var6 = arg0.field_1101;
        var7 = arg0.field_2414;
        var8 = arg0.field_2415;
        var15 = arg0.field_2416;
        var16 = arg0.field_2417;
        var17 = arg0.field_2418;
        const var37: unknown = arg0.field_2419;
        var9 = arg0.field_2420;
        var10 = arg0.field_2421;
        var11 = arg0.field_2422;
        var12 = arg0.field_2423;
        var14 = arg0.field_2424;
        if (arg0.field_1499 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_1499 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('527 ');
    }
    (var2 as typeof var2 & { method_1083: (arg0: number) => boolean }).method_1083 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { method_1507: (arg0: unknown) => boolean }).method_1507 = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.field_1946.method_1483(Js5ConfigGroup_.field_1280.field_1267, var4) as EffectAnimType | null;
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_2552(var3.field_936) as {
                // 831 obf: bootstrap._khq
                method_417: () => void;

                // 831 obf: bootstrap._ucy
                method_1027: () => unknown;

                // 831 obf: bootstrap._it
                method_569: (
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

                // 831 obf: bootstrap._bsm
                method_844: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 831 obf: bootstrap._udy
                method_1051: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 831 obf: bootstrap._udp
                method_1039: () => unknown;

                // 831 obf: bootstrap._udq
                method_1040: () => unknown;

                // 831 obf: bootstrap._khr
                method_418: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.method_417();
        }
        if (var20 === null && var19.method_1027() !== undefined) {
            var20 = new ParticleSystem({ field_936: var3.field_936 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.method_1950();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1946: { method_1483: (arg0: number, arg1: unknown) => unknown };
                    field_1814: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                field_1946: var3.field_1946,
                field_1814: AnimationConstants.field_954
            });
        }
        if (!var21.method_815()) {
            const var2 = var18.method_1056();
            if (var2 === null) {
                return true;
            }
            var21.method_1507(var3.field_1946, var3.field_1973, AssetPriority.field_675, var4, var2, arg0);
        }
        var21.method_1367(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { method_1507: unknown }).method_1507;
    (
        var2 as typeof var2 & {
            method_569: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_569 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        (
            mat4.method_370 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_370
        )(arg2, var34);
        var19!.method_569(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_758();
            arg0.setDrawGathering(RenderPassType.field_644, false);
            if (!var1!.method_356(EffectId.field_645)) {
                var20.method_569(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_644);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_370 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_370
        )(arg1, var34);
        var19!.method_844(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_758();
            if (!var1!.method_356(EffectId.field_645) && !var1!.method_356(EffectId.field_644)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (
        var2 as typeof var2 & { method_1369: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
    ).method_1369 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
        if ((var2 as typeof var2 & { method_1658: (arg0: unknown) => unknown }).method_1658(arg0)) {
            if (!var24 || arg4 < var5) {
                (var2 as typeof var2 & { method_1660: (arg0: boolean) => void }).method_1660(false);
                return;
            }
            if (var21 !== null && var21.method_815()) {
                var21.method_1088(var22, false);
                var23 = var22;
            } else {
                var23 = undefined;
            }
            (var2 as typeof var2 & { method_1657: () => void }).method_1657();
            if (var20 !== null) {
                var19!.method_1051(var20, arg1, var23);
            }
            (var2 as typeof var2 & { method_1660: (arg0: boolean) => void }).method_1660(true);
        } else if (!(var2 as typeof var2 & { method_1659: () => unknown }).method_1659()) {
            return;
        }

        (var2 as typeof var2 & { method_1662: (arg0: boolean) => void }).method_1662(true);
    };

    (var2 as typeof var2 & { method_1657: () => void }).method_1657 = () => {
        if (var21 !== null && var21.method_651()) {
            (var2 as typeof var2 & { method_1656: (arg0: number) => void }).method_1656(DrawableSortFlags.field_1834);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.field_1833;
        }
        if (var19 !== null) {
            if (var19.method_1039()) {
                var1 |= DrawableSortFlags.field_1833;
            }
            if (var19.method_1040()) {
                var1 |= DrawableSortFlags.field_1831;
            }
        }
        (var2 as typeof var2 & { method_1656: (arg0: number) => void }).method_1656(var1);
    };

    (var2 as typeof var2 & { method_3560: (arg0: number) => void }).method_3560 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_7968();
            (var2 as typeof var2 & { method_1290: () => { method_375: (arg0: unknown) => void } }).method_1290().method_375(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            method_1641: () => {
                                method_1681: () => { method_1682: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .method_1641()
                        .method_1681()
                        .method_1682(
                            (var2 as typeof var2 & { method_1665: () => unknown }).method_1665(),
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

            (var2 as typeof var2 & { method_1290: () => { method_1823: (arg0: unknown) => void } }).method_1290().method_1823(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.method_605(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_1628(var25, var26);
            quat4.method_605(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.method_185 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_185
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { method_1290: () => { method_1829: (arg0: unknown) => void } }).method_1290().method_1829(var33);
        }
    };

    method_7968 = (initial = false) => {
        const var1 = method_7970(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.method_942(var31);
            var2_2 = var1.method_1665();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1665: () => number }).method_1665();
        } else {
            return;
        }

        const var3_2 = var3.field_2119.method_1607();
        (var2 as typeof var2 & { method_1290: () => { method_375: (arg0: unknown) => void } }).method_1290().method_375(var30);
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
                    method_1641: () => {
                        method_1681: () => { method_1682: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1641()
                .method_1681()
                .method_1682(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_7969 = (): void => {
        let var1 = 0;
        const var2_2 = method_7970(var7);
        if (var2_2 !== undefined) {
            var2_2.method_942(var30);
            var1 = var2_2.method_1665();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1665: () => number }).method_1665();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    method_1641: () => {
                        method_1681: () => { method_1682: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1641()
                .method_1681()
                .method_1682(var1, (var30 as unknown[])[0], (var30 as unknown[])[2], true) + var16;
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
        (var2 as typeof var2 & { method_1290: () => { method_1823: (arg0: unknown) => void } }).method_1290().method_1823(var30);
    };

    const method_7970 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.field_2178.method_1690(-arg0 - 1);
            } else {
                return var3.field_2177.method_1699(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { method_420: () => void }).method_420 = (): void => {
        if (var19 !== null) {
            var19.method_418();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.method_420();
        }
        (var2 as typeof var2 & { method_1290: () => { method_1817: () => void } }).method_1290().method_1817();
        field_6380.method_23(var30);
        field_6380.method_23(var31);
        field_6381.method_23(var32);
        field_6381.method_23(var33);
        field_6382.method_23(var34);
    };
    method_7969();
    method_7968(true);
    return var2;
};
