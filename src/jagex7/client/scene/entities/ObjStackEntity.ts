import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { LinkMap } from '../../../game/runetek5/scene/LinkMap';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { PointLightConstants } from '../../../graphics/runetek7/lighting/PointLightConstants';
import { PointLightList } from '../../../graphics/runetek7/lighting/PointLightList';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AABB } from '../../../math/primitives/AABB';
import { Capsule } from '../../../math/primitives/Capsule';

// 854 obf: bootstrap.bra.e
const field_6858 = new Float32Array(3);
// 854 obf: bootstrap.bra.g
const field_6859 = new (mat4.method_22 as typeof mat4.method_22 & (new () => unknown))();
// 854 obf: bootstrap.bra.c
const field_6860 = mat3_.create();
// 854 obf: bootstrap.bra.h
const field_6861 = AABB(new Float32Array(3), new Float32Array(3));
// 854 obf: bootstrap.bra.d
const field_6862 = AABB(new Float32Array(3), new Float32Array(3));
// 854 obf: bootstrap.bra.b
const field_6863 = CoordFine();

// 854 obf: bootstrap.bra.a
// 854 obf: bootstrap.bra
export const ObjStackEntity = (arg0: {
    // 854 obf: bootstrap.node
    node: GraphNode;
    // 854 obf: bootstrap.parent
    parent: unknown;
    // 854 obf: bootstrap._cku
    world: unknown;
    // 854 obf: bootstrap._hq
    field_2833: { field_1662: typeof ConfigProvider; field_261: unknown };
    // 854 obf: bootstrap._ian
    field_4143: { level: number; field_1468: unknown; toString: () => string };
}) => {
    let method_8023: (
        arg0:
            | { renderModel: ModelRT7 | null; field_3845: number; field_776: unknown; field_1525: Float32Array; field_4144: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_8024: () => void;
    let method_8025: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._bi
        field_261: unknown;
    };
    let var6: {
        // 854 obf: bootstrap._gxi
        field_1468: unknown;

        // 854 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ field_3845: number; field_776: unknown; renderModel: null; field_1525: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  method_129: () => void;
                  method_89: () => unknown;
                  method_922: () => unknown;
                  method_923: () => unknown;
                  method_128: () => void;
              } | null;
              field_3845: number;
              field_776: unknown;
              field_1525: Float32Array;
              field_4144: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_8019 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.method_2187(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_8020 = (): void => {
        const var1 = var4!.method_1079();
        const var2 = var4!.method_1478(0, 0, true);
        (var1 as { method_1767: (arg0: number) => void }).method_1767(var2);
        if (var2 !== -1) {
            (var1 as { method_48: (arg0: Float32Array<ArrayBuffer>) => void }).method_48(field_6858);
            var4!.method_1449(
                method_8019(
                    (var4!.method_1450() as { method_1489: () => LinkMap }).method_1489(),
                    var4!.method_1446(),
                    Math.floor(field_6858[0] / MapConstants.field_982),
                    Math.floor(field_6858[2] / MapConstants.field_982)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_2833 !== undefined && arg0.field_4143 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1044, arg0.field_4143.level);
        var5 = arg0.field_2833;
        var6 = arg0.field_4143;
        arg0.node.method_1766(var6.field_1468);
        method_8020();
        var4.method_1461(new Capsule({ empty: true }));
    } else {
        throw new Error('1265 ');
    }
    (
        var4 as typeof var4 & {
            method_3440: () => {
                // 854 obf: bootstrap._gxi
                field_1468: unknown;

                // 854 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_3440 = () => var6;

    (var4 as typeof var4 & { method_68: () => number }).method_68 = (): number => var8.length;

    (
        var4 as typeof var4 & {
            method_3624: (arg0: number) => { field_3845: number; field_776: unknown; renderModel: null; field_1525: null };
        }
    ).method_3624 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_1679: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_1679 =
        method_8019;
    (var4 as typeof var4 & { method_3441: (arg0: number, arg1: unknown) => void }).method_3441 = (arg0: number, arg1: unknown): void => {
        var8.push({
            field_3845: arg0,
            field_776: arg1,
            renderModel: null,
            field_1525: null
        });
        var7 = false;
        method_8025();
    };

    (var4 as typeof var4 & { method_3442: (arg0: number) => void }).method_3442 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.field_3845 === arg0) {
                var8.splice(var1, 1);
                method_8024();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_2307: (arg0: number, arg1: unknown, arg2: string) => void }).method_2307 = (
        arg0: number,
        arg1: unknown,
        arg2: string
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.field_3845 === arg0 && var2.field_776 === arg1) {
                var2.field_776 = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_1616: () => void }).method_1616 = () => {
        method_8025();
        const var1 = var4.method_1079();
        if (!(var1 as { method_1708: () => unknown }).method_1708()) {
            const var2 = (var4.method_1450() as { method_2193: () => unknown }).method_2193();
            (var2 as { method_854: (arg0: unknown) => void }).method_854(var1);
            var4.method_1445(var2);
        }
        if ((var1 as { method_1768: () => number }).method_1768() === -1) {
            method_8020();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, var9[var3_2]!.field_3845);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        method_3734: (
                            arg0: unknown,
                            arg1: unknown
                        ) => {
                            method_129: () => void;
                            method_89: () => unknown;
                            method_922: () => unknown;
                            method_923: () => unknown;
                            method_128: () => void;
                        } | null;
                    }
                ).method_3734(var5.field_261, var9[var3_2]!.field_776);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.method_129();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.method_1450();
            field_6863.level = var4.method_1446();
            vec3.set(var4.getWorldPosition() as unknown[], field_6863.field_1468);
            const var6 = new Array<unknown>(PointLightConstants.field_340);
            const var7 = (var4.method_1450() as { method_1707: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1707(
                field_6863,
                var6,
                false
            );
            if (var7 === -1) {
                return;
            }
            var6.length = var7;
            var10 = new PointLightList(var6);
        }
    };

    (var4 as typeof var4 & { method_612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_612 =
        (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            if (var11) {
                (
                    globalThis as typeof globalThis & { field_765: { method_597: (arg0: PointLightList | undefined) => void } }
                ).field_765.method_597(var10);
            }
            for (let var1 = var9.length - 1; var1 >= 0; var1--) {
                const var2 = var9[var1];
                if (var2 === undefined || var2!.renderModel === null) {
                    continue;
                }
                (
                    var2!.renderModel as {
                        method_129: () => void;
                        method_89: () => unknown;
                        method_922: () => unknown;
                        method_923: () => unknown;
                        method_128: () => void;
                    } & {
                        method_612: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: Float32Array<ArrayBufferLike>,
                            arg4: Float32Array<ArrayBuffer>,
                            arg5: unknown,
                            arg6: boolean,
                            arg7: unknown,
                            arg8: unknown
                        ) => void;
                    }
                ).method_612(arg0, arg3, arg1, var2!.field_1525, field_6860, undefined, false, arg4, undefined);
            }
            if (var11) {
                (globalThis as typeof globalThis & { field_765: { method_598: () => void } }).field_765.method_598();
            }
        };

    (var4 as typeof var4 & { mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).mainDraw = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        if (var11) {
            (
                globalThis as typeof globalThis & { field_765: { method_597: (arg0: PointLightList | undefined) => void } }
            ).field_765.method_597(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_129: () => void;
                    method_89: () => unknown;
                    method_922: () => unknown;
                    method_923: () => unknown;
                    method_128: () => void;
                } & {
                    method_755: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: Float32Array<ArrayBufferLike>,
                        arg3: Float32Array<ArrayBuffer>,
                        arg4: unknown,
                        arg5: boolean,
                        arg6: unknown,
                        arg7: unknown
                    ) => void;
                }
            ).method_755(arg2, arg0, var2!.field_1525, field_6860, undefined, false, arg3, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_765: { method_598: () => void } }).field_765.method_598();
        }
    };

    var4.method_1467 = function method_5299(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.method_703();
        const var4_2 = var3!.method_126(EffectId.field_87);
        if (var4.method_1468(arg0)) {
            const var5_2 = var4.method_1079();
            if ((var5_2 as { method_1768: () => number }).method_1768() === -1) {
                var4.method_1470(false);
                return;
            }
            if ((var4.method_1450() as { method_1987: () => unknown }).method_1987()) {
                var4.method_1470(false);
                return;
            }
            mat4.method_43(arg1, field_6860);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_1525 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, var9_2!.field_3845) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.method_3724();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_6858[0] = Math.floor(var1 * (MapConstants.field_982 / 2));
                        field_6858[2] = Math.floor(var2 * (MapConstants.field_982 / 2));
                        field_6858[1] = var4.method_1477(field_6858[0], field_6858[2], true);
                        mat4.translate(var12, field_6858);
                        if (var11) {
                            mat4.method_50(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.method_1450() as { method_1491: () => { method_2186: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).method_1491().method_2186(var4.method_1475(), var9_2!.renderModel.method_89(), var12, true)) {
                            var4.method_1470(false);
                            return;
                        }
                        var9_2!.field_1525 = var12;
                    }
                    var9_2!.field_1525[13] = var4.method_1478(
                        var9_2!.field_1525[12] % MapConstants.field_982,
                        var9_2!.field_1525[14] % MapConstants.field_982,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_4144 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, var9_2!.field_3845) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_4144 = var10_2!.method_1684();
                        }
                    }
                    if (var4_2 && !var9_2!.field_4144) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1470(false);
                return;
            }
            const var13 = var4.method_1460();
            if (var13 !== undefined) {
                field_6861.method_64();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_6862 as { method_65: (arg0: unknown) => void }).method_65(var9[var14]!.renderModel!.method_89());
                        field_6862.transform(var9[var14]!.field_1525);
                        (field_6861 as { method_67: (arg0: unknown) => void }).method_67(field_6862);
                    }
                }
                const var15 = (var4.method_1450() as { method_1560: () => unknown }).method_1560();
                const var16 = (
                    field_6861 as { method_81(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown }
                ).method_81(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1463 as ((arg0: typeof var16) => void) & typeof var4.method_1463)(var16);
                if (var16) {
                    (var4.method_1450() as { method_1562: (arg0: Entity) => void }).method_1562(var4);
                }
            }
            var4.method_1466();
            var4.method_1470(true);
            var4.method_1472(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1469()) {
            return;
        }

        if (ReflectionManager.method_344() && !this.method_1473()) {
            var4.method_1472(false);
            return;
        }
        const var17 = var3!.method_608(EffectId.field_85);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { method_87: (arg0: unknown, arg1: boolean) => void }).method_87(arg4, false);
                }
            }
        }
    };

    var4.method_1466 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_922()) {
                    var1 |= DrawableSortFlags.field_1501;
                }
                if (var9[var2]!.renderModel!.method_923()) {
                    var1 |= DrawableSortFlags.field_1499;
                }
            }
        }
        var4.method_1465(var1);
    };

    (var4 as typeof var4 & { method_302: () => void }).method_302 = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_8023(undefined, var1_2);
        }
        (var4.method_1079() as { method_1764: () => void }).method_1764();
    };

    (var4 as typeof var4 & { method_3982: () => boolean }).method_3982 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].field_3845 + ', count:' + var8[var2].field_776 + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.field_3845 + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_8021 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.method_3610();
        if (arg0.method_3072() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_8022 = (
        arg0: {
            // 854 obf: bootstrap._tc
            field_3845: unknown;
            // 854 obf: bootstrap._hby
            field_776: number;
        },
        arg1: {
            // 854 obf: bootstrap._tc
            field_3845: unknown;
            // 854 obf: bootstrap._hby
            field_776: number;
        }
    ): number => {
        const var1 = var5.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, arg0.field_3845);
        const var2 = var5.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, arg1.field_3845);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_8021(var2 as ObjType, arg1.field_776) - method_8021(var1 as ObjType, arg0.field_776);
    };

    method_8023 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  field_3845: number;
                  field_776: unknown;
                  field_1525: Float32Array;
                  field_4144: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.method_128();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_8024 = () => {
        if (var4.method_1450() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_8023(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { field_3845: number; field_776: unknown; renderModel: null; field_1525: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.field_3845;
            if (var2 === -1) {
                var2 = var7;
                (method_8023 as ((arg0: typeof var6, arg1: number) => void) & typeof method_8023)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_8023 as ((arg0: typeof var6, arg1: number) => void) & typeof method_8023)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_8023 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_8023)(var4_2, 2);
        }
    };

    method_8025 = (): void => {
        if (!var7) {
            (
                var8.sort as ((
                    arg0: typeof method_8022
                ) => { field_3845: number; field_776: unknown; renderModel: null; field_1525: null }[]) &
                    typeof var8.sort
            )(method_8022);
            if (var5.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, var8[var8.length - 1].field_3845) !== null) {
                var7 = true;
            }
            method_8024();
        }
    };

    var4.method_828 = (arg0: Float32Array): void => {
        (var4.method_1079() as { method_48: (arg0: Float32Array) => void }).method_48(arg0);
    };
    const var16 = var4.method_828;
    return var4;
};
