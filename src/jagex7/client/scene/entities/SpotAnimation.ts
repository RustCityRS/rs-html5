import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { Client } from '../../../../Client';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { EffectAnimType } from '../../../game/runetek5/config/effectanimtype/EffectAnimType';
import type { ConfigProvider } from '../../config/ConfigProvider';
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

// 780 obf: bootstrap.bmj.a
// 780 obf: bootstrap.bmj
export const SpotAnimation = (arg0: {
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
    field_1462: number;
    // 780 obf: bootstrap._hf
    field_1469: number;
    // 780 obf: bootstrap._hh
    field_1695: unknown;
    // 780 obf: bootstrap._hj
    field_1470: number;
    // 780 obf: bootstrap._hoc
    field_1696: unknown;
    // 780 obf: bootstrap._hk
    field_1127: number;
    // 780 obf: bootstrap._hm
    field_1420: unknown;
    // 780 obf: bootstrap._eyc
    entity: unknown;
    // 780 obf: bootstrap._hq
    field_1428: unknown;
}) => {
    let var1 = {};
    let var2: typeof Client;
    let var3: number;
    let var4: number;
    let var5: unknown;
    let var6: number;

    let var7: number;
    let var8: number;
    let var9: unknown;
    let var10: EffectAnimType | null = null;
    let var11: {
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
            arg4: Float32Array,
            arg5: AnimationBlender | null,
            arg6: boolean,
            arg7: unknown,
            arg8: number | undefined
        ) => void;

        // 780 obf: bootstrap._brk
        method_768: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: AnimationBlender | null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined
        ) => void;

        // 780 obf: bootstrap._sui
        method_1084: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | null) => void;

        // 780 obf: bootstrap._stv
        method_1072: () => unknown;

        // 780 obf: bootstrap._stx
        method_1073: () => unknown;

        // 780 obf: bootstrap._juj
        method_582: () => void;
    } | null = null;
    let var12: ParticleSystem | null = null;
    let var13: AnimationWrapper | null = null;
    let var14: AnimationBlender | null = new AnimationBlender();
    let var15 = false;
    let var16 = undefined;
    let var17 = true;
    const var18 = mat3_.create();
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.level !== undefined && arg0.field_1457 !== undefined && arg0.field_1462 !== undefined && arg0.field_1469 !== undefined && arg0.field_1695 !== undefined && arg0.field_1470 !== undefined && arg0.field_1696 !== undefined && arg0.field_1127 !== undefined && arg0.field_1420 !== undefined) {
        var1 = new Entity(arg0.node, arg0.parent, arg0.world, arg0.level, EntityType.field_1442);
        var2 = arg0.field_1457;
        var3 = arg0.field_1462;
        var4 = arg0.field_1469;
        var5 = arg0.field_1695;
        var6 = arg0.field_1470;
        const var19 = arg0.level;
        var7 = arg0.field_1127;
        var9 = arg0.field_1420;
        if (arg0.field_1696) {
            var8 = AnimationConstants.field_486;
        }
        if (arg0.entity !== null) {
            var17 = false;
        }
        if (arg0.field_1428 !== undefined) {
            var16 = arg0.field_1428;
        }
    } else {
        throw new Error('635 ');
    }
    (var1 as typeof var1 & { method_3201: () => unknown }).method_3201 = () => var3;

    (var1 as typeof var1 & { method_3202: () => boolean }).method_3202 = (): boolean => var17;

    (var1 as typeof var1 & { method_1139: () => boolean }).method_1139 = (): boolean => {
        return var15 && (var13 === null || var13.method_1139()) && (var12 === null || var12.method_858() === 0);
    };

    (var1 as typeof var1 & { method_1470: (arg0: unknown, arg1: number) => boolean }).method_1470 = (
        arg0: unknown,
        arg1: number
    ): boolean => {
        if (var10 === null) {
            var10 = var2.field_1427.method_1446(Js5ConfigGroup_.field_340.field_327, var3) as EffectAnimType | null;
            if (var10 === null) {
                return false;
            }
            if (var8 === undefined) {
                if (var10.method_2076()) {
                    var8 = AnimationConstants.field_485;
                } else {
                    var8 = AnimationConstants.field_487;
                }
            }
        }
        if (var11 === null) {
            var11 = var10.method_1483(
                var2.field_266,
                (var1 as typeof var1 & { method_1424: (arg0: number, arg1: number, arg2: unknown) => number }).method_1424,
                (var1 as typeof var1 & { method_1427: (arg0: number, arg1: number) => number }).method_1427
            ) as {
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
                    arg4: Float32Array,
                    arg5: AnimationBlender | null,
                    arg6: boolean,
                    arg7: unknown,
                    arg8: number | undefined
                ) => void;

                // 780 obf: bootstrap._brk
                method_768: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array,
                    arg4: AnimationBlender | null,
                    arg5: boolean,
                    arg6: unknown,
                    arg7: number | undefined
                ) => void;

                // 780 obf: bootstrap._sui
                method_1084: (arg0: ParticleSystem | null, arg1: unknown, arg2: AnimationBlender | null) => void;

                // 780 obf: bootstrap._stv
                method_1072: () => unknown;

                // 780 obf: bootstrap._stx
                method_1073: () => unknown;

                // 780 obf: bootstrap._juj
                method_582: () => void;
            } | null;
            if (var11 === null) {
                return false;
            }
            var11.method_574();
        }
        if (var12 === null && var11.method_1061() !== undefined) {
            var12 = new ParticleSystem({ field_266: var2.field_266 });
        }
        if (var13 === null) {
            const var1_2 = var10.method_1484();
            if (var1_2 === -1) {
                var15 = true;
                return true;
            }
            var13 = new (
                AnimationWrapper as (new (arg0: {
                    id: number;
                    field_1427: typeof ConfigProvider;
                    field_1419: number;
                    field_1426: unknown;
                    method_1445: unknown;
                    field_1428: unknown;
                }) => AnimationWrapper) &
                    typeof AnimationWrapper
            )({
                id: var1_2,
                field_1427: var2.field_1427,
                field_1419: var8,
                field_1426: var9,
                method_1445: (var1 as typeof var1 & { method_3203: unknown }).method_3203,
                field_1428: var16
            });
        }
        if (!var13.method_932()) {
            const var2_2 = var10.method_887();
            if (var2_2 === null) {
                return false;
            }
            var13.method_1470(var2.field_1427, var2.field_1458, AssetPriority.field_299, var3, var2_2, arg0);
        }
        if (var13.method_932()) {
            var13.method_1469();
            var15 = true;
        }
        let var3_2 = arg1;
        if (!var10.method_2076()) {
            var3_2 = 0;
        }
        var13.method_60(arg0, var3_2);
        return var15;
    };
    const var20 = (var1 as typeof var1 & { method_1470: unknown }).method_1470;
    (
        var1 as typeof var1 & {
            method_707: (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown) => void;
        }
    ).method_707 = (arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array | number[], arg3: unknown, arg4: unknown): void => {
        mat4.method_41(arg2, var18);
        var11!.method_707(arg0, arg3, arg1, arg2, var18, var14, false, arg4, undefined);
        if (var12 !== null) {
            const var1 = EffectManager.method_889();
            arg0.setDrawGathering(RenderPassType.field_291, false);
            if (!var1!.method_178(EffectId.field_385)) {
                var12.method_707(arg0, arg1);
            }
            arg0.decreaseDrawCount(RenderPassType.field_291);
        }
    };

    (var1 as typeof var1 & { mainDraw: (arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: Float32Array | number[],
        arg2: unknown,
        arg3: unknown
    ): void => {
        mat4.method_41(arg1, var18);
        var11!.method_768(arg2, arg0, arg1, var18, var14, false, arg3, undefined);
        if (var12 !== null) {
            const var1 = EffectManager.method_889();
            if (!var1!.method_178(EffectId.field_385) && !var1!.method_178(EffectId.field_291)) {
                (var12.mainDraw as ((arg0_2: typeof arg0) => undefined) & typeof var12.mainDraw)(arg0);
            }
        }
    };

    (
        var1 as typeof var1 & { method_1348: (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => void }
    ).method_1348 = (arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown) => {
        if ((var1 as typeof var1 & { method_1415: (arg0: unknown) => unknown }).method_1415(arg0)) {
            if (!var15 || (var13 !== null && (var13.method_1441() as number) > 0)) {
                (var1 as typeof var1 & { method_1417: (arg0: boolean) => void }).method_1417(false);
                return;
            }
            if (var13 !== null && var13.method_932()) {
                var13.method_1252(var14, false);
            } else {
                var14 = null;
            }
            (var1 as typeof var1 & { method_1414: () => void }).method_1414();
            if (var12 !== null) {
                var11!.method_1084(var12, arg1, var14);
            }
            (var1 as typeof var1 & { method_1417: (arg0: boolean) => void }).method_1417(true);
            const var1_2 = EffectManager.method_889();
            const var2 = var1_2!.method_178(EffectId.field_385);
            if (var2 && var10 !== null && !var10.method_1932()) {
                (var1 as typeof var1 & { method_1419: (arg0: boolean) => void }).method_1419(false);
                return;
            }
        } else if (!(var1 as typeof var1 & { method_1416: () => unknown }).method_1416()) {
            return;
        }

        (var1 as typeof var1 & { method_1419: (arg0: boolean) => void }).method_1419(true);
    };

    (var1 as typeof var1 & { method_1414: () => void }).method_1414 = () => {
        if (var13 !== null && var13.method_263()) {
            (var1 as typeof var1 & { method_1413: (arg0: number) => void }).method_1413(DrawableSortFlags.field_1281);
            return;
        }
        let var1_2 = 0;
        if (var12 !== null) {
            var1_2 |= DrawableSortFlags.field_1280;
        }
        if (var11 !== null) {
            if (var11.method_1072()) {
                var1_2 |= DrawableSortFlags.field_1280;
            }
            if (var11.method_1073()) {
                var1_2 |= DrawableSortFlags.field_1278;
            }
        }
        (var1 as typeof var1 & { method_1413: (arg0: number) => void }).method_1413(var1_2);
    };

    (var1 as typeof var1 & { method_607: () => void }).method_607 = (): void => {
        if (var11 !== null) {
            var11.method_582();
            var11 = null;
        }
        var13 = null;
        var14 = null;
        var10 = null;
        if (var12 !== null) {
            var12.method_607();
        }
        (var1 as typeof var1 & { method_1100: () => { method_1488: () => void } }).method_1100().method_1488();
        (var1 as typeof var1 & { method_1431: () => void }).method_1431();
    };

    const method_7658 = (): void => {
        (var1 as typeof var1 & { method_1100: () => { method_1486: (arg0: unknown[]) => void } })
            .method_1100()
            .method_1486([var4, var5, var6]);
        const var1_2 = quat4.create();
        quat4.method_957([0, 1, 0], var7, var1_2);
        (var1 as typeof var1 & { method_1100: () => { method_1487: (arg0: Float32Array<ArrayBuffer>) => void } })
            .method_1100()
            .method_1487(var1_2);
    };

    (var1 as typeof var1 & { method_3204: () => unknown }).method_3204 = () => {
        if (var13 === null) {
            return null;
        }
        return var13.method_1465();
    };

    (var1 as typeof var1 & { method_1801: () => number }).method_1801 = (): number => {
        if (var13 === null || var13.method_1465() === null) {
            return AnimationConstants.field_488;
        }
        return (var13.method_1465() as { method_1801: () => number }).method_1801();
    };

    (var1 as typeof var1 & { method_1477: () => boolean }).method_1477 = (): boolean => {
        if (var10 === null || var13 === null) {
            return false;
        }
        if (var10.method_2076()) {
            return var13.method_1477();
        }
        return false;
    };

    (var1 as typeof var1 & { method_1476: (arg0: number) => boolean }).method_1476 = (arg0: number): boolean => {
        if (var10 === null || var13 === null) {
            return true;
        }
        if (var10.method_2076()) {
            return var13.method_1476(arg0);
        }
        return true;
    };

    (var1 as typeof var1 & { method_1430: () => void }).method_1430 = (): void => {
        (var1 as typeof var1 & { method_1432: () => void }).method_1432();
    };

    (
        var1 as typeof var1 & {
            method_3203: (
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
    ).method_3203 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): void => {
        const var1_2 = arg3 != -1 ? (arg2 * arg3) / 100 : arg2;
        const var2 = (
            SoundSystem.method_1389 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: typeof var1,
                arg6: number,
                arg7: { field_1368: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1183: () => number } | undefined) &
                typeof SoundSystem.method_1389
        )(
            SoundType.field_1177,
            arg0,
            arg1,
            var1_2,
            SubBussType.field_1274,
            var1,
            arg4 > 0 ? SoundShape.field_1369 : SoundShape.field_1373,
            {
                field_1368: 0,
                maxDistance: arg4
            },
            (var1 as typeof var1 & { getWorldPosition: () => number[] }).getWorldPosition(),
            (var1 as typeof var1 & { method_1394: () => number }).method_1394(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (var1 as typeof var1 & { method_1434: (arg0: unknown) => void }).method_1434(var2);
        }
    };
    method_7658();
    return var1;
};
