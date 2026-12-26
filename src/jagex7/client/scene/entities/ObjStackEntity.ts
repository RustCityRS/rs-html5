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

// 822 obf: bootstrap.bog.e
const field_6605 = new Float32Array(3);
// 822 obf: bootstrap.bog.g
const field_6606 = new (mat4.method_225 as typeof mat4.method_225 & (new () => unknown))();
// 822 obf: bootstrap.bog.d
const field_6607 = mat3_.create();
// 822 obf: bootstrap.bog.h
const field_6608 = AABB(new Float32Array(3), new Float32Array(3));
// 822 obf: bootstrap.bog.c
const field_6609 = AABB(new Float32Array(3), new Float32Array(3));
// 822 obf: bootstrap.bog.b
const field_6610 = CoordFine();

// 822 obf: bootstrap.bog.a
// 822 obf: bootstrap.bog
export const ObjStackEntity = (arg0: {
    // 822 obf: bootstrap.node
    node: GraphNode;
    // 822 obf: bootstrap.parent
    parent: unknown;
    // 822 obf: bootstrap._cue
    world: unknown;
    // 822 obf: bootstrap._hn
    field_1611: { field_1488: typeof ConfigProvider; field_236: unknown };
    // 822 obf: bootstrap._hwy
    field_4060: { level: number; field_1460: unknown; toString: () => string };
}) => {
    let method_7975: (
        arg0:
            | { renderModel: ModelRT7 | null; field_3757: number; field_822: unknown; field_3675: Float32Array; field_4061: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_7976: () => void;
    let method_7977: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._bi
        field_236: unknown;
    };
    let var6: {
        // 822 obf: bootstrap._gxd
        field_1460: unknown;

        // 822 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ field_3757: number; field_822: unknown; renderModel: null; field_3675: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  method_155: () => void;
                  method_939: () => unknown;
                  method_954: () => unknown;
                  method_955: () => unknown;
                  method_156: () => void;
              } | null;
              field_3757: number;
              field_822: unknown;
              field_3675: Float32Array;
              field_4061: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_7971 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.method_3488(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_7972 = (): void => {
        const var1 = var4!.method_1355();
        const var2 = var4!.method_1661(0, 0, true);
        (var1 as { method_1826: (arg0: number) => void }).method_1826(var2);
        if (var2 !== -1) {
            (var1 as { method_251: (arg0: Float32Array<ArrayBuffer>) => void }).method_251(field_6605);
            var4!.method_1633(
                method_7971(
                    (var4!.method_1634() as { method_1672: () => LinkMap }).method_1672(),
                    var4!.method_1630(),
                    Math.floor(field_6605[0] / MapConstants.field_1133),
                    Math.floor(field_6605[2] / MapConstants.field_1133)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_1611 !== undefined && arg0.field_4060 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1596, arg0.field_4060.level);
        var5 = arg0.field_1611;
        var6 = arg0.field_4060;
        arg0.node.method_1822(var6.field_1460);
        method_7972();
        var4.method_1645(new Capsule({ empty: true }));
    } else {
        throw new Error('1001 ');
    }
    (
        var4 as typeof var4 & {
            method_2344: () => {
                // 822 obf: bootstrap._gxd
                field_1460: unknown;

                // 822 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_2344 = () => var6;

    (var4 as typeof var4 & { method_481: () => number }).method_481 = (): number => var8.length;

    (
        var4 as typeof var4 & {
            method_3697: (arg0: number) => { field_3757: number; field_822: unknown; renderModel: null; field_3675: null };
        }
    ).method_3697 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_2009: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_2009 =
        method_7971;
    (var4 as typeof var4 & { method_2347: (arg0: number, arg1: unknown) => void }).method_2347 = (arg0: number, arg1: unknown): void => {
        var8.push({
            field_3757: arg0,
            field_822: arg1,
            renderModel: null,
            field_3675: null
        });
        var7 = false;
        method_7977();
    };

    (var4 as typeof var4 & { method_2349: (arg0: number) => void }).method_2349 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.field_3757 === arg0) {
                var8.splice(var1, 1);
                method_7976();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_2497: (arg0: number, arg1: unknown, arg2: string) => void }).method_2497 = (
        arg0: number,
        arg1: unknown,
        arg2: string
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.field_3757 === arg0 && var2.field_822 === arg1) {
                var2.field_822 = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_1529: () => void }).method_1529 = () => {
        method_7977();
        const var1 = var4.method_1355();
        if (!(var1 as { method_1823: () => unknown }).method_1823()) {
            const var2 = (var4.method_1634() as { method_1811: () => unknown }).method_1811();
            (var2 as { method_1237: (arg0: unknown) => void }).method_1237(var1);
            var4.method_1629(var2);
        }
        if ((var1 as { method_1877: () => number }).method_1877() === -1) {
            method_7972();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, var9[var3_2]!.field_3757);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        method_3851: (
                            arg0: unknown,
                            arg1: unknown
                        ) => {
                            method_155: () => void;
                            method_939: () => unknown;
                            method_954: () => unknown;
                            method_955: () => unknown;
                            method_156: () => void;
                        } | null;
                    }
                ).method_3851(var5.field_236, var9[var3_2]!.field_822);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.method_155();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.method_1634();
            field_6610.level = var4.method_1630();
            vec3.set(var4.getWorldPosition() as unknown[], field_6610.field_1460);
            const var6 = new Array<unknown>(PointLightConstants.field_403);
            const var7 = (var4.method_1634() as { method_1827: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1827(
                field_6610,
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

    (var4 as typeof var4 & { method_334: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_334 =
        (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            if (var11) {
                (
                    globalThis as typeof globalThis & { field_698: { method_522: (arg0: PointLightList | undefined) => void } }
                ).field_698.method_522(var10);
            }
            for (let var1 = var9.length - 1; var1 >= 0; var1--) {
                const var2 = var9[var1];
                if (var2 === undefined || var2!.renderModel === null) {
                    continue;
                }
                (
                    var2!.renderModel as {
                        method_155: () => void;
                        method_939: () => unknown;
                        method_954: () => unknown;
                        method_955: () => unknown;
                        method_156: () => void;
                    } & {
                        method_334: (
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
                ).method_334(arg0, arg3, arg1, var2!.field_3675, field_6607, undefined, false, arg4, undefined);
            }
            if (var11) {
                (globalThis as typeof globalThis & { field_698: { method_523: () => void } }).field_698.method_523();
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
                globalThis as typeof globalThis & { field_698: { method_522: (arg0: PointLightList | undefined) => void } }
            ).field_698.method_522(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_155: () => void;
                    method_939: () => unknown;
                    method_954: () => unknown;
                    method_955: () => unknown;
                    method_156: () => void;
                } & {
                    method_601: (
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
            ).method_601(arg2, arg0, var2!.field_3675, field_6607, undefined, false, arg3, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_698: { method_523: () => void } }).field_698.method_523();
        }
    };

    var4.method_1178 = function method_5061(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.getEffectState();
        const var4_2 = var3!.method_285(EffectId.field_384);
        if (var4.method_1651(arg0)) {
            const var5_2 = var4.method_1355();
            if ((var5_2 as { method_1877: () => number }).method_1877() === -1) {
                var4.method_1653(false);
                return;
            }
            if ((var4.method_1634() as { method_1818: () => unknown }).method_1818()) {
                var4.method_1653(false);
                return;
            }
            mat4.method_246(arg1, field_6607);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_3675 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, var9_2!.field_3757) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.method_3852();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_6605[0] = Math.floor(var1 * (MapConstants.field_1133 / 2));
                        field_6605[2] = Math.floor(var2 * (MapConstants.field_1133 / 2));
                        field_6605[1] = var4.method_1660(field_6605[0], field_6605[2], true);
                        mat4.translate(var12, field_6605);
                        if (var11) {
                            mat4.method_253(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.method_1634() as { method_1674: () => { method_2493: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).method_1674().method_2493(var4.method_1658(), var9_2!.renderModel.method_939(), var12, true)) {
                            var4.method_1653(false);
                            return;
                        }
                        var9_2!.field_3675 = var12;
                    }
                    var9_2!.field_3675[13] = var4.method_1661(
                        var9_2!.field_3675[12] % MapConstants.field_1133,
                        var9_2!.field_3675[14] % MapConstants.field_1133,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_4061 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, var9_2!.field_3757) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_4061 = var10_2!.method_2014();
                        }
                    }
                    if (var4_2 && !var9_2!.field_4061) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1653(false);
                return;
            }
            const var13 = var4.method_1644();
            if (var13 !== undefined) {
                field_6608.method_33();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_6609 as { method_623: (arg0: unknown) => void }).method_623(var9[var14]!.renderModel!.method_939());
                        field_6609.transform(var9[var14]!.field_3675);
                        (field_6608 as { method_625: (arg0: unknown) => void }).method_625(field_6609);
                    }
                }
                const var15 = (var4.method_1634() as { method_1819: () => unknown }).method_1819();
                const var16 = (
                    field_6608 as { method_638(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown }
                ).method_638(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1647 as ((arg0: typeof var16) => void) & typeof var4.method_1647)(var16);
                if (var16) {
                    (var4.method_1634() as { method_1821: (arg0: Entity) => void }).method_1821(var4);
                }
            }
            var4.method_1650();
            var4.method_1653(true);
            var4.method_1655(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1652()) {
            return;
        }

        if (ReflectionManager.method_716() && !this.method_1656()) {
            var4.method_1655(false);
            return;
        }
        const var17 = var3!.method_212(EffectId.field_383);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { method_1052: (arg0: unknown, arg1: boolean) => void }).method_1052(arg4, false);
                }
            }
        }
    };

    var4.method_1650 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_954()) {
                    var1 |= DrawableSortFlags.field_1501;
                }
                if (var9[var2]!.renderModel!.method_955()) {
                    var1 |= DrawableSortFlags.field_1499;
                }
            }
        }
        var4.method_1649(var1);
    };

    (var4 as typeof var4 & { method_150: () => void }).method_150 = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7975(undefined, var1_2);
        }
        (var4.method_1355() as { method_1816: () => void }).method_1816();
    };

    (var4 as typeof var4 & { method_3853: () => boolean }).method_3853 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].field_3757 + ', count:' + var8[var2].field_822 + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.field_3757 + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_7973 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.method_3854();
        if (arg0.method_3198() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_7974 = (
        arg0: {
            // 822 obf: bootstrap._sz
            field_3757: unknown;
            // 822 obf: bootstrap._hby
            field_822: number;
        },
        arg1: {
            // 822 obf: bootstrap._sz
            field_3757: unknown;
            // 822 obf: bootstrap._hby
            field_822: number;
        }
    ): number => {
        const var1 = var5.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, arg0.field_3757);
        const var2 = var5.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, arg1.field_3757);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_7973(var2 as ObjType, arg1.field_822) - method_7973(var1 as ObjType, arg0.field_822);
    };

    method_7975 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  field_3757: number;
                  field_822: unknown;
                  field_3675: Float32Array;
                  field_4061: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.method_156();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_7976 = () => {
        if (var4.method_1634() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7975(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { field_3757: number; field_822: unknown; renderModel: null; field_3675: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.field_3757;
            if (var2 === -1) {
                var2 = var7;
                (method_7975 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7975)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_7975 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7975)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_7975 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_7975)(var4_2, 2);
        }
    };

    method_7977 = (): void => {
        if (!var7) {
            (
                var8.sort as ((
                    arg0: typeof method_7974
                ) => { field_3757: number; field_822: unknown; renderModel: null; field_3675: null }[]) &
                    typeof var8.sort
            )(method_7974);
            if (var5.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, var8[var8.length - 1].field_3757) !== null) {
                var7 = true;
            }
            method_7976();
        }
    };

    var4.method_347 = (arg0: Float32Array): void => {
        (var4.method_1355() as { method_251: (arg0: Float32Array) => void }).method_251(arg0);
    };
    const var16 = var4.method_347;
    return var4;
};
