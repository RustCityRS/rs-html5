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

// 831 obf: bootstrap.bzc.a
// 831 obf: bootstrap.bzc
export const SpotAnimation = (arg0: {
    // 831 obf: bootstrap.node
    node: GraphNode;
    // 831 obf: bootstrap.parent
    parent: unknown;
    // 831 obf: bootstrap._cut
    world: unknown;
    // 831 obf: bootstrap.level
    level: number;
    // 831 obf: bootstrap._hn
    field_2118: {
        method_1810: () => { method_1690: () => unknown };
        field_1946: { method_1483: (arg0: number, arg1: unknown) => unknown };
        field_936: unknown;
        field_1973: unknown;
    };
    // 831 obf: bootstrap._ho
    field_2413: number;
    // 831 obf: bootstrap._hp
    field_2420: number;
    // 831 obf: bootstrap._hq
    field_2425: unknown;
    // 831 obf: bootstrap._hs
    field_2421: number;
    // 831 obf: bootstrap._hzx
    field_2426: unknown;
    // 831 obf: bootstrap._hu
    field_1499: number;
    // 831 obf: bootstrap._hw
    field_1815: unknown;
    // 831 obf: bootstrap._fdt
    entity: unknown;
    // 831 obf: bootstrap._hz
    field_1947: unknown;
}) => {
    let var1 = {};
    let var2: {
        // 831 obf: bootstrap._clb
        method_1810: () => { method_1690: () => unknown };
        // 831 obf: bootstrap._il
        field_1946: { method_1483: (arg0: number, arg1: unknown) => unknown };
        // 831 obf: bootstrap._bh
        field_936: unknown;
        // 831 obf: bootstrap._clp
        field_1973: unknown;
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
            arg4: Float32Array,
            arg5: AnimationBlender | null,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 831 obf: bootstrap._bsm
        method_844: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 831 obf: bootstrap._fxu
        method_1024: () => unknown;

        // 831 obf: bootstrap._udy
        method_1051: (
            arg0: ParticleSystem | null,
            arg1: unknown,
            arg2: AnimationBlender | null,
            arg3: number | undefined,
            arg4: boolean
        ) => void;

        // 831 obf: bootstrap._udp
        method_1039: () => unknown;

        // 831 obf: bootstrap._udq
        method_1040: () => unknown;

        // 831 obf: bootstrap._khr
        method_418: () => void;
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
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_2118 !== undefined && arg0.field_2413 !== undefined && arg0.field_2420 !== undefined && arg0.field_2425 !== undefined && arg0.field_2421 !== undefined && arg0.field_2426 !== undefined && arg0.field_1499 !== undefined && arg0.field_1815 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_2025, arg0.level);
        var2 = arg0.field_2118;
        var3 = arg0.field_2413;
        var4 = arg0.field_2420;
        var5 = arg0.field_2425;
        var6 = arg0.field_2421;
        var7 = arg0.level;
        var8 = arg0.field_1499;
        var10 = arg0.field_1815;
        if (arg0.field_2426) {
            var9 = AnimationConstants.field_954;
        }
        if (arg0.entity !== null) {
            if (arg0.entity === var2.method_1810().method_1690()) {
                var19 = true;
            }
            var18 = false;
        }
        if (arg0.field_1947 !== undefined) {
            var17 = arg0.field_1947;
        }
    } else {
        throw new Error('6 ');
    }
    (var1 as typeof var1 & { method_3859: () => unknown }).method_3859 = () => var3;

    (var1 as typeof var1 & { method_3860: () => boolean }).method_3860 = (): boolean => var18;

    (var1 as typeof var1 & { method_1083: () => boolean }).method_1083 = (): boolean => {
        if (var16 && (var14 === null || var14.method_1083())) {
            var20 = true;
        }
        const var1 = var16 && var14 !== null && var14.method_1083() && (var13 === null || var13.method_988() === 0);
        return var20 && var1;
    };

    (var1 as typeof var1 & { method_1507: (arg0: unknown, arg1: number) => boolean }).method_1507 = (
        arg0: unknown,
        arg1: number
    ): boolean => {
        if (var11 === null) {
            var11 = var2.field_1946.method_1483(Js5ConfigGroup_.field_1280.field_1267, var3) as EffectAnimType | null;
            if (var11 === null) {
                return false;
            }
            if (var9 === undefined) {
                if (var11.method_3577()) {
                    var9 = AnimationConstants.field_953;
                } else {
                    var9 = AnimationConstants.field_955;
                }
            }
        }
        if (var12 === null) {
            var12 = var11.method_2552(
                var2.field_936,
                (var1 as typeof var1 & { method_1667: (arg0: number, arg1: number, arg2: unknown) => number }).method_1667,
                (var1 as typeof var1 & { method_1670: (arg0: number, arg1: number) => number }).method_1670
            ) as {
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
                    arg4: Float32Array,
                    arg5: AnimationBlender | null,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 831 obf: bootstrap._bsm
                method_844: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 831 obf: bootstrap._fxu
                method_1024: () => unknown;

                // 831 obf: bootstrap._udy
                method_1051: (
                    arg0: ParticleSystem | null,
                    arg1: unknown,
                    arg2: AnimationBlender | null,
                    arg3: number | undefined,
                    arg4: boolean
                ) => void;

                // 831 obf: bootstrap._udp
                method_1039: () => unknown;

                // 831 obf: bootstrap._udq
                method_1040: () => unknown;

                // 831 obf: bootstrap._khr
                method_418: () => void;
            } | null;
            if (var12 === null) {
                return false;
            }
            var12.method_417();
        }
        if (var13 === null && var12.method_1027() !== undefined) {
            var13 = new ParticleSystem({ field_936: var2.field_936 });
        }
        if (var14 === null) {
            const var1_2 = var11.method_1950();
            if (var1_2 === -1) {
                var16 = true;
                return true;
            }
            var14 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1946: { method_1483: (arg0: number, arg1: unknown) => unknown };
                    field_1814: number;
                    field_1945: unknown;
                    method_1482: unknown;
                    field_1947: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                field_1946: var2.field_1946,
                field_1814: var9,
                field_1945: var10,
                method_1482: (var1 as typeof var1 & { method_3861: unknown }).method_3861,
                field_1947: var17
            });
        }
        if (!var14.method_815()) {
            const var2_2 = var11.method_1056();
            if (var2_2 === null) {
                return false;
            }
            var14.method_1507(var2.field_1946, var2.field_1973, AssetPriority.field_675, var3, var2_2, arg0);
        }
        if (var14.method_815()) {
            var14.method_1506();
            var16 = true;
        }
        let var3_2 = arg1;
        if (!var11.method_3577()) {
            var3_2 = 0;
        }
        var14.method_1367(arg0, var3_2);
        return var16;
    };
    const var22 = (var1 as typeof var1 & { method_1507: unknown }).method_1507;
    (
        var1 as typeof var1 & {
            method_569: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_569 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        if (!var20) {
            mat4.method_370(arg2, var21);
            var12!.method_569(arg0, arg3, arg1, arg2, var21, var15, false, arg4, undefined);
        }
        if (var13 !== null) {
            const var1 = EffectManager.method_758();
            arg0.setDrawGathering(RenderPassType.field_644, false);
            if (!var1!.method_356(EffectId.field_645)) {
                var13.method_569(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_644);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_370(arg1, var21);
        var12!.method_844(arg2, arg0, arg1, var21, var15, false, arg3, undefined);
        if (var13 !== null) {
            const var1 = EffectManager.method_758();
            if (!var1!.method_356(EffectId.field_645) && !var1!.method_356(EffectId.field_644)) {
                (var13.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var13.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_1369: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_1369 = function method_5083(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) {
        if ((var1 as typeof var1 & { method_1658: (arg0: unknown) => unknown }).method_1658(arg0)) {
            if (!var16 || (var14 !== null && (var14.method_1363() as number) > 0)) {
                (var1 as typeof var1 & { method_1660: (arg0: boolean) => void }).method_1660(false);
                return;
            }
            if (var14 !== null && var14.method_815()) {
                var14.method_1088(var15, false);
            } else {
                var15 = null;
            }
            if (var11 !== null && var11.method_3578()) {
                (
                    this as typeof this & {
                        method_1641: () => {
                            method_1681: () => { method_2483: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => void };
                        };
                    }
                )
                    .method_1641()
                    .method_1681()
                    .method_2483(var7, var12!.method_1024(), arg1, true);
            }
            (var1 as typeof var1 & { method_1657: () => void }).method_1657();
            if (var13 !== null) {
                var12!.method_1051(var13, arg1, var15, undefined, var20);
            }
            (var1 as typeof var1 & { method_1660: (arg0: boolean) => void }).method_1660(true);
            const var1_2 = EffectManager.method_758();
            const var2 = var1_2!.method_356(EffectId.field_645);
            if (var2 && var11 !== null && !var11.method_2484()) {
                (var1 as typeof var1 & { method_1662: (arg0: boolean) => void }).method_1662(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1659: () => unknown }).method_1659()) {
            return;
        }

        (var1 as typeof var1 & { method_1662: (arg0: boolean) => void }).method_1662(true);
    };

    (var1 as typeof var1 & { method_1657: () => void }).method_1657 = () => {
        if (var14 !== null && var14.method_651()) {
            (var1 as typeof var1 & { method_1656: (arg0: number) => void }).method_1656(DrawableSortFlags.field_1834);
            return;
        }
        let var1_2 = 0;
        if (var13 !== null) {
            var1_2 |= DrawableSortFlags.field_1833;
        }
        if (var12 !== null) {
            if (var12.method_1039()) {
                var1_2 |= DrawableSortFlags.field_1833;
            }
            if (var12.method_1040()) {
                var1_2 |= DrawableSortFlags.field_1831;
            }
        }
        (var1 as typeof var1 & { method_1656: (arg0: number) => void }).method_1656(var1_2);
    };

    (var1 as typeof var1 & { method_420: () => void }).method_420 = (): void => {
        if (var12 !== null) {
            var12.method_418();
            var12 = null;
        }
        var14 = null;
        var15 = null;
        var11 = null;
        if (var13 !== null) {
            var13.method_420();
        }
        (var1 as typeof var1 & { method_1290: () => { method_1817: () => void } }).method_1290().method_1817();
        (var1 as typeof var1 & { method_1674: () => void }).method_1674();
    };

    const method_8002 = (): void => {
        (var1 as typeof var1 & { method_1290: () => { method_1823: (arg0: unknown[]) => void } })
            .method_1290()
            .method_1823([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.method_605([0, 1, 0], var8, var1_2);
        (var1 as typeof var1 & { method_1290: () => { method_1829: (arg0: Float32Array<ArrayBuffer>) => void } })
            .method_1290()
            .method_1829(var1_2);
    };

    (var1 as typeof var1 & { method_3862: () => unknown }).method_3862 = () => {
        if (var14 === null) {
            return null;
        }
        return var14.method_1502();
    };

    (var1 as typeof var1 & { method_1830: () => number }).method_1830 = (): number => {
        if (var14 === null || var14.method_1502() === null) {
            return AnimationConstants.field_956;
        }
        return (var14.method_1502() as { method_1830: () => number }).method_1830();
    };

    (var1 as typeof var1 & { method_1514: () => boolean }).method_1514 = (): boolean => {
        if (var11 === null || var14 === null) {
            return false;
        }
        if (var11.method_3577()) {
            return var14.method_1514();
        }
        return false;
    };

    (var1 as typeof var1 & { method_1513: (arg0: number) => boolean }).method_1513 = (arg0: number): boolean => {
        if (var11 === null || var14 === null) {
            return true;
        }
        if (var11.method_3577()) {
            return var14.method_1513(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1673: () => void }).method_1673 = (): void => {
        (var1 as typeof var1 & { method_1675: () => void }).method_1675();
    };

    (
        var1 as typeof var1 & {
            method_3861: (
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
    ).method_3861 = (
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
            var2 = SoundShape.field_1855;
        } else {
            var2 = SoundShape.field_1851;
        }
        const var3 = (
            SoundSystem.method_1478 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1759: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1210: () => number } | undefined) &
                typeof SoundSystem.method_1478
        )(
            SoundType.field_1699,
            arg0,
            arg1,
            var1_2,
            SubBussType.field_1915,
            var1,
            var2,
            {
                field_1759: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { method_1637: () => number }).method_1637(),
            arg8
        );
        if (var3 !== undefined) {
            (var3 as typeof var3 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1677: (arg0: unknown) => void }).method_1677(var3);
        }
    };
    method_8002();
    return var1;
};
