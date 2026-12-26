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

// 854 obf: bootstrap.bza.d
const field_6964 = new (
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
// 854 obf: bootstrap.bza.a
const field_6965 = new (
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
// 854 obf: bootstrap.bza.c
const field_6966 = new (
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

// 854 obf: bootstrap.bza.b
// 854 obf: bootstrap.bza
export const ProjectileAnimation = (arg0: {
    // 854 obf: bootstrap.node
    node: GraphNode;
    // 854 obf: bootstrap.parent
    parent: unknown;
    // 854 obf: bootstrap._cku
    world: unknown;
    // 854 obf: bootstrap.level
    level: number;
    // 854 obf: bootstrap._hq
    field_2833: typeof Client;
    // 854 obf: bootstrap._hr
    field_2814: unknown;
    // 854 obf: bootstrap._emw
    field_574: number;
    // 854 obf: bootstrap._emz
    field_555: number;
    // 854 obf: bootstrap._hxq
    field_2815: number;
    // 854 obf: bootstrap._hxs
    field_2816: number;
    // 854 obf: bootstrap._hxt
    field_2817: unknown;
    // 854 obf: bootstrap._hxu
    field_2818: number;
    // 854 obf: bootstrap._hxv
    field_2819: number;
    // 854 obf: bootstrap._hxw
    field_2820: unknown;
    // 854 obf: bootstrap._ht
    field_2821: number;
    // 854 obf: bootstrap._hw
    field_2822: number;
    // 854 obf: bootstrap._hxy
    field_2823: number;
    // 854 obf: bootstrap._hya
    field_2824: number;
    // 854 obf: bootstrap._hyb
    field_2825: number;
    // 854 obf: bootstrap._hy
    field_51: number;
}) => {
    let method_8037: (initial?: boolean) => void;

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
            arg4: unknown,
            arg5: AnimationBlender | undefined,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 854 obf: bootstrap._bry
        method_755: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: AnimationBlender | undefined,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 854 obf: bootstrap._ufv
        method_934: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

        // 854 obf: bootstrap._ufn
        method_922: () => unknown;

        // 854 obf: bootstrap._ufp
        method_923: () => unknown;

        // 854 obf: bootstrap._kfg
        method_128: () => void;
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
    const var30 = field_6964.get();
    const var31 = field_6964.get();
    const var32 = field_6965.get();
    const var33 = field_6965.get();
    const var34 = field_6966.get();
    const var35 = [1, 0, 0];
    const var36 = [0, 1, 0];
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_2833 !== undefined && arg0.field_2814 !== undefined && arg0.field_574 !== undefined && arg0.field_555 !== undefined && arg0.field_2815 !== undefined && arg0.field_2816 !== undefined && arg0.field_2817 !== undefined && arg0.field_2818 !== undefined && arg0.field_2819 !== undefined && arg0.field_2820 !== undefined && arg0.field_2821 !== undefined && arg0.field_2822 !== undefined && arg0.field_2823 !== undefined && arg0.field_2824 !== undefined && arg0.field_2825 !== undefined && arg0.field_51 !== undefined) {
        var2 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1046, arg0.level);
        var3 = arg0.field_2833;
        var4 = arg0.field_2814;
        var5 = arg0.field_574;
        var6 = arg0.field_555;
        var7 = arg0.field_2815;
        var8 = arg0.field_2816;
        var15 = arg0.field_2817;
        var16 = arg0.field_2818;
        var17 = arg0.field_2819;
        const var37: unknown = arg0.field_2820;
        var9 = arg0.field_2821;
        var10 = arg0.field_2822;
        var11 = arg0.field_2823;
        var12 = arg0.field_2824;
        var14 = arg0.field_2825;
        if (arg0.field_51 === 255) {
            var13 = -1;
        } else {
            var13 = arg0.field_51 * ((2 * Math.PI) / 255);
        }
    } else {
        throw new Error('1529 ');
    }
    (var2 as typeof var2 & { method_789: (arg0: number) => boolean }).method_789 = (arg0: number): boolean => {
        return arg0 > var6;
    };

    (var2 as typeof var2 & { method_1616: (arg0: unknown) => boolean }).method_1616 = (arg0: unknown): boolean => {
        if (var18 === null) {
            var18 = var3.field_1662.method_1522(Js5ConfigGroup_.field_600.field_587, var4) as EffectAnimType | null;
            if (var18 === null) {
                return false;
            }
        }
        if (var19 === null) {
            var19 = var18.method_2067(var3.field_261) as {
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
                    arg4: unknown,
                    arg5: AnimationBlender | undefined,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 854 obf: bootstrap._bry
                method_755: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: AnimationBlender | undefined,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 854 obf: bootstrap._ufv
                method_934: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | undefined) => void;

                // 854 obf: bootstrap._ufn
                method_922: () => unknown;

                // 854 obf: bootstrap._ufp
                method_923: () => unknown;

                // 854 obf: bootstrap._kfg
                method_128: () => void;
            } | null;
            if (var19 === null) {
                return false;
            }
            var19.method_129();
        }
        if (var20 === null && var19.method_910() !== undefined) {
            var20 = new ParticleSystem({ field_261: var3.field_261 });
        }
        var24 = true;
        if (var21 === null) {
            const var1 = var18.method_1805();
            if (var1 === -1) {
                return true;
            }
            var21 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1662: { method_1522: (arg0: number, arg1: unknown) => unknown };
                    field_1654: number;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1,
                field_1662: var3.field_1662,
                field_1654: AnimationConstants.field_354
            });
        }
        if (!var21.method_587()) {
            const var2 = var18.method_875();
            if (var2 === null) {
                return true;
            }
            var21.method_1616(var3.field_1662, var3.field_1679, AssetPriority.field_317, var4, var2, arg0);
        }
        var21.method_87(arg0, 0);
        return true;
    };
    const var38 = (var2 as typeof var2 & { method_1616: unknown }).method_1616;
    (
        var2 as typeof var2 & {
            method_612: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_612 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        (
            mat4.method_43 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_43
        )(arg2, var34);
        var19!.method_612(arg0, arg3, arg1, arg2, var34, var23, false, arg4, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_703();
            arg0.setDrawGathering(RenderPassType.field_86, false);
            if (!var1!.method_126(EffectId.field_87)) {
                var20.method_612(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_86);
        }
    };

    (var2 as typeof var2 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            mat4.method_43 as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: typeof var34
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof mat4.method_43
        )(arg1, var34);
        var19!.method_755(arg2, arg0, arg1, var34, var23, false, arg3, undefined);
        if (var20 !== null) {
            const var1 = EffectManager.method_703();
            if (!var1!.method_126(EffectId.field_87) && !var1!.method_126(EffectId.field_86)) {
                (var20.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var20.mainDraw)(arg0);
            }
        }
    };

    (
        var2 as typeof var2 & { method_1467: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
    ).method_1467 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => {
        if ((var2 as typeof var2 & { method_1468: (arg0: unknown) => unknown }).method_1468(arg0)) {
            if (!var24 || arg4 < var5) {
                (var2 as typeof var2 & { method_1470: (arg0: boolean) => void }).method_1470(false);
                return;
            }
            if (var21 !== null && var21.method_587()) {
                var21.method_794(var22, false);
                var23 = var22;
            } else {
                var23 = undefined;
            }
            (var2 as typeof var2 & { method_1466: () => void }).method_1466();
            if (var20 !== null) {
                var19!.method_934(var20, arg1, var23);
            }
            (var2 as typeof var2 & { method_1470: (arg0: boolean) => void }).method_1470(true);
        } else if (!(var2 as typeof var2 & { method_1469: () => unknown }).method_1469()) {
            return;
        }

        (var2 as typeof var2 & { method_1472: (arg0: boolean) => void }).method_1472(true);
    };

    (var2 as typeof var2 & { method_1466: () => void }).method_1466 = () => {
        if (var21 !== null && var21.method_729()) {
            (var2 as typeof var2 & { method_1465: (arg0: number) => void }).method_1465(DrawableSortFlags.field_1502);
            return;
        }
        let var1 = 0;
        if (var20 !== null) {
            var1 |= DrawableSortFlags.field_1501;
        }
        if (var19 !== null) {
            if (var19.method_922()) {
                var1 |= DrawableSortFlags.field_1501;
            }
            if (var19.method_923()) {
                var1 |= DrawableSortFlags.field_1499;
            }
        }
        (var2 as typeof var2 & { method_1465: (arg0: number) => void }).method_1465(var1);
    };

    (var2 as typeof var2 & { method_2317: (arg0: number) => void }).method_2317 = (arg0: number): void => {
        if (arg0 >= var5) {
            method_8037();
            (var2 as typeof var2 & { method_1079: () => { method_48: (arg0: unknown) => void } }).method_1079().method_48(var30);
            (var30 as number[])[0] += var25;
            (var30 as number[])[2] += var26;
            if (var15) {
                (var30 as unknown[])[1] =
                    (
                        var2 as typeof var2 & {
                            method_1450: () => {
                                method_1491: () => { method_1492: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                            };
                        }
                    )
                        .method_1450()
                        .method_1491()
                        .method_1492(
                            (var2 as typeof var2 & { method_1475: () => unknown }).method_1475(),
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

            (var2 as typeof var2 & { method_1079: () => { method_1766: (arg0: unknown) => void } }).method_1079().method_1766(var30);
            const var1_2 = Math.atan2(var28, var27);
            quat4.method_705(var35, var1_2, var32 as number[] | Float32Array<ArrayBufferLike>);
            const var2_2 = AngleUtils_.method_1846(var25, var26);
            quat4.method_705(var36, var2_2, var33 as number[] | Float32Array<ArrayBufferLike>);
            (
                quat4.method_24 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var32
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_24
            )(var33 as number[] | Float32Array<ArrayBufferLike>, var32);
            (var2 as typeof var2 & { method_1079: () => { method_1769: (arg0: unknown) => void } }).method_1079().method_1769(var33);
        }
    };

    method_8037 = (initial = false) => {
        const var1 = method_8039(var8);
        let var2_2 = 0;
        if (var1 !== undefined) {
            var1.method_828(var31);
            var2_2 = var1.method_1475();
        } else if (var11 !== undefined && var12 !== undefined) {
            (var31 as number[])[0] = var11;
            (var31 as number[])[2] = var12;
            var2_2 = (var2 as typeof var2 & { method_1475: () => number }).method_1475();
        } else {
            return;
        }

        const var3_2 = var3.field_2329.method_2107();
        (var2 as typeof var2 & { method_1079: () => { method_48: (arg0: unknown) => void } }).method_1079().method_48(var30);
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
                    method_1450: () => {
                        method_1491: () => { method_1492: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1450()
                .method_1491()
                .method_1492(var2_2, (var31 as unknown[])[0], (var31 as unknown[])[2], true) + var17;
        if (var13 !== -1) {
            var29 = (2 * (var5 - (var30 as number[])[1] - var28 * var4)) / (var4 * var4);
        } else {
            var28 = (var5 - (var30 as number[])[1]) / var4;
        }
    };

    const method_8038 = (): void => {
        let var1 = 0;
        const var2_2 = method_8039(var7);
        if (var2_2 !== undefined) {
            var2_2.method_828(var30);
            var1 = var2_2.method_1475();
        } else {
            (var30 as number[])[0] = var9;
            (var30 as number[])[2] = var10;
            var1 = (var2 as typeof var2 & { method_1475: () => number }).method_1475();
        }
        (var30 as unknown[])[1] =
            (
                var2 as typeof var2 & {
                    method_1450: () => {
                        method_1491: () => { method_1492: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    };
                }
            )
                .method_1450()
                .method_1491()
                .method_1492(var1, (var30 as unknown[])[0], (var30 as unknown[])[2], true) + var16;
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
        (var2 as typeof var2 & { method_1079: () => { method_1766: (arg0: unknown) => void } }).method_1079().method_1766(var30);
    };

    const method_8039 = (arg0: number) => {
        if (arg0 !== 0) {
            if (arg0 < 0) {
                return var3.field_2342.method_2315(-arg0 - 1);
            } else {
                return var3.field_2341.method_2314(arg0 - 1);
            }
        }
        return undefined;
    };

    (var2 as typeof var2 & { method_302: () => void }).method_302 = (): void => {
        if (var19 !== null) {
            var19.method_128();
            var19 = null;
        }
        var21 = null;
        var22 = undefined;
        var23 = undefined;
        var18 = null;
        if (var20 !== null) {
            var20.method_302();
        }
        (var2 as typeof var2 & { method_1079: () => { method_1764: () => void } }).method_1079().method_1764();
        field_6964.method_3(var30);
        field_6964.method_3(var31);
        field_6965.method_3(var32);
        field_6965.method_3(var33);
        field_6966.method_3(var34);
    };
    method_8038();
    method_8037(true);
    return var2;
};
