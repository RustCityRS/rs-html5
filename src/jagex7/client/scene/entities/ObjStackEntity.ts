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

// 831 obf: bootstrap.bvs.e
const field_5953 = new Float32Array(3);
// 831 obf: bootstrap.bvs.g
const field_5954 = new (mat4.method_168 as typeof mat4.method_168 & (new () => unknown))();
// 831 obf: bootstrap.bvs.a
const field_5955 = mat3_.create();
// 831 obf: bootstrap.bvs.h
const field_5956 = AABB(new Float32Array(3), new Float32Array(3));
// 831 obf: bootstrap.bvs.d
const field_5957 = AABB(new Float32Array(3), new Float32Array(3));
// 831 obf: bootstrap.bvs.c
const field_5958 = CoordFine();

// 831 obf: bootstrap.bvs.b
// 831 obf: bootstrap.bvs
export const ObjStackEntity = (arg0: {
    // 831 obf: bootstrap.node
    node: GraphNode;
    // 831 obf: bootstrap.parent
    parent: unknown;
    // 831 obf: bootstrap._cut
    world: unknown;
    // 831 obf: bootstrap._hn
    field_2118: { field_1946: typeof ConfigProvider; field_936: unknown };
    // 831 obf: bootstrap._icl
    field_2939: { level: number; field_1920: unknown; toString: () => string };
}) => {
    let method_7863: (
        arg0:
            | { renderModel: ModelRT7 | null; field_2940: number; field_1436: unknown; field_2941: Float32Array; field_2942: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_7864: () => void;
    let method_7865: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._bh
        field_936: unknown;
    };
    let var6: {
        // 831 obf: bootstrap._gzb
        field_1920: unknown;

        // 831 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ field_2940: number; field_1436: unknown; renderModel: null; field_2941: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  method_417: () => void;
                  method_1024: () => unknown;
                  method_1039: () => unknown;
                  method_1040: () => unknown;
                  method_418: () => void;
              } | null;
              field_2940: number;
              field_1436: unknown;
              field_2941: Float32Array;
              field_2942: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_7859 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.method_2474(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_7860 = (): void => {
        const var1 = var4!.method_1290();
        const var2 = var4!.method_1668(0, 0, true);
        (var1 as { method_1827: (arg0: number) => void }).method_1827(var2);
        if (var2 !== -1) {
            (var1 as { method_375: (arg0: Float32Array<ArrayBuffer>) => void }).method_375(field_5953);
            var4!.method_1640(
                method_7859(
                    (var4!.method_1641() as { method_1679: () => LinkMap }).method_1679(),
                    var4!.method_1637(),
                    Math.floor(field_5953[0] / MapConstants.field_912),
                    Math.floor(field_5953[2] / MapConstants.field_912)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_2118 !== undefined && arg0.field_2939 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_2081, arg0.field_2939.level);
        var5 = arg0.field_2118;
        var6 = arg0.field_2939;
        arg0.node.method_1823(var6.field_1920);
        method_7860();
        var4.method_1652(new Capsule({ empty: true }));
    } else {
        throw new Error('264 ');
    }
    (
        var4 as typeof var4 & {
            method_2475: () => {
                // 831 obf: bootstrap._gzb
                field_1920: unknown;

                // 831 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_2475 = () => var6;

    (var4 as typeof var4 & { method_155: () => number }).method_155 = (): number => var8.length;

    (
        var4 as typeof var4 & {
            method_2476: (arg0: number) => { field_2940: number; field_1436: unknown; renderModel: null; field_2941: null };
        }
    ).method_2476 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_2477: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_2477 =
        method_7859;
    (var4 as typeof var4 & { method_2478: (arg0: number, arg1: unknown) => void }).method_2478 = (arg0: number, arg1: unknown): void => {
        var8.push({
            field_2940: arg0,
            field_1436: arg1,
            renderModel: null,
            field_2941: null
        });
        var7 = false;
        method_7865();
    };

    (var4 as typeof var4 & { method_2479: (arg0: number) => void }).method_2479 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.field_2940 === arg0) {
                var8.splice(var1, 1);
                method_7864();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_2480: (arg0: number, arg1: unknown, arg2: string) => void }).method_2480 = (
        arg0: number,
        arg1: unknown,
        arg2: string
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.field_2940 === arg0 && var2.field_1436 === arg1) {
                var2.field_1436 = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_1507: () => void }).method_1507 = () => {
        method_7865();
        const var1 = var4.method_1290();
        if (!(var1 as { method_1824: () => unknown }).method_1824()) {
            const var2 = (var4.method_1641() as { method_1812: () => unknown }).method_1812();
            (var2 as { method_1059: (arg0: unknown) => void }).method_1059(var1);
            var4.method_1636(var2);
        }
        if ((var1 as { method_1891: () => number }).method_1891() === -1) {
            method_7860();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, var9[var3_2]!.field_2940);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        method_2481: (
                            arg0: unknown,
                            arg1: unknown
                        ) => {
                            method_417: () => void;
                            method_1024: () => unknown;
                            method_1039: () => unknown;
                            method_1040: () => unknown;
                            method_418: () => void;
                        } | null;
                    }
                ).method_2481(var5.field_936, var9[var3_2]!.field_1436);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.method_417();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.method_1641();
            field_5958.level = var4.method_1637();
            vec3.set(var4.getWorldPosition() as unknown[], field_5958.field_1920);
            const var6 = new Array<unknown>(PointLightConstants.field_931);
            const var7 = (var4.method_1641() as { method_1828: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1828(
                field_5958,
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

    (var4 as typeof var4 & { method_569: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_569 =
        (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            if (var11) {
                (
                    globalThis as typeof globalThis & { field_1350: { method_505: (arg0: PointLightList | undefined) => void } }
                ).field_1350.method_505(var10);
            }
            for (let var1 = var9.length - 1; var1 >= 0; var1--) {
                const var2 = var9[var1];
                if (var2 === undefined || var2!.renderModel === null) {
                    continue;
                }
                (
                    var2!.renderModel as {
                        method_417: () => void;
                        method_1024: () => unknown;
                        method_1039: () => unknown;
                        method_1040: () => unknown;
                        method_418: () => void;
                    } & {
                        method_569: (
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
                ).method_569(arg0, arg3, arg1, var2!.field_2941, field_5955, undefined, false, arg4, undefined);
            }
            if (var11) {
                (globalThis as typeof globalThis & { field_1350: { method_506: () => void } }).field_1350.method_506();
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
                globalThis as typeof globalThis & { field_1350: { method_505: (arg0: PointLightList | undefined) => void } }
            ).field_1350.method_505(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_417: () => void;
                    method_1024: () => unknown;
                    method_1039: () => unknown;
                    method_1040: () => unknown;
                    method_418: () => void;
                } & {
                    method_844: (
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
            ).method_844(arg2, arg0, var2!.field_2941, field_5955, undefined, false, arg3, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_1350: { method_506: () => void } }).field_1350.method_506();
        }
    };

    var4.method_1369 = function method_4761(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.method_758();
        const var4_2 = var3!.method_356(EffectId.field_645);
        if (var4.method_1658(arg0)) {
            const var5_2 = var4.method_1290();
            if ((var5_2 as { method_1891: () => number }).method_1891() === -1) {
                var4.method_1660(false);
                return;
            }
            if ((var4.method_1641() as { method_1819: () => unknown }).method_1819()) {
                var4.method_1660(false);
                return;
            }
            mat4.method_370(arg1, field_5955);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_2941 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, var9_2!.field_2940) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.method_2482();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_5953[0] = Math.floor(var1 * (MapConstants.field_912 / 2));
                        field_5953[2] = Math.floor(var2 * (MapConstants.field_912 / 2));
                        field_5953[1] = var4.method_1667(field_5953[0], field_5953[2], true);
                        mat4.translate(var12, field_5953);
                        if (var11) {
                            mat4.method_377(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.method_1641() as { method_1681: () => { method_2483: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).method_1681().method_2483(var4.method_1665(), var9_2!.renderModel.method_1024(), var12, true)) {
                            var4.method_1660(false);
                            return;
                        }
                        var9_2!.field_2941 = var12;
                    }
                    var9_2!.field_2941[13] = var4.method_1668(
                        var9_2!.field_2941[12] % MapConstants.field_912,
                        var9_2!.field_2941[14] % MapConstants.field_912,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_2942 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, var9_2!.field_2940) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_2942 = var10_2!.method_2484();
                        }
                    }
                    if (var4_2 && !var9_2!.field_2942) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1660(false);
                return;
            }
            const var13 = var4.method_1651();
            if (var13 !== undefined) {
                field_5956.method_154();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_5957 as { method_992: (arg0: unknown) => void }).method_992(var9[var14]!.renderModel!.method_1024());
                        field_5957.transform(var9[var14]!.field_2941);
                        (field_5956 as { method_994: (arg0: unknown) => void }).method_994(field_5957);
                    }
                }
                const var15 = (var4.method_1641() as { method_1820: () => unknown }).method_1820();
                const var16 = (
                    field_5956 as { method_1006(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown }
                ).method_1006(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1654 as ((arg0: typeof var16) => void) & typeof var4.method_1654)(var16);
                if (var16) {
                    (var4.method_1641() as { method_1822: (arg0: Entity) => void }).method_1822(var4);
                }
            }
            var4.method_1657();
            var4.method_1660(true);
            var4.method_1662(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1659()) {
            return;
        }

        if (ReflectionManager.method_914() && !this.method_1663()) {
            var4.method_1662(false);
            return;
        }
        const var17 = var3!.method_144(EffectId.field_643);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { method_1367: (arg0: unknown, arg1: boolean) => void }).method_1367(arg4, false);
                }
            }
        }
    };

    var4.method_1657 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_1039()) {
                    var1 |= DrawableSortFlags.field_1833;
                }
                if (var9[var2]!.renderModel!.method_1040()) {
                    var1 |= DrawableSortFlags.field_1831;
                }
            }
        }
        var4.method_1656(var1);
    };

    (var4 as typeof var4 & { method_420: () => void }).method_420 = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7863(undefined, var1_2);
        }
        (var4.method_1290() as { method_1817: () => void }).method_1817();
    };

    (var4 as typeof var4 & { method_2485: () => boolean }).method_2485 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].field_2940 + ', count:' + var8[var2].field_1436 + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.field_2940 + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_7861 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.method_2486();
        if (arg0.method_2487() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_7862 = (
        arg0: {
            // 831 obf: bootstrap._tn
            field_2940: unknown;
            // 831 obf: bootstrap._hed
            field_1436: number;
        },
        arg1: {
            // 831 obf: bootstrap._tn
            field_2940: unknown;
            // 831 obf: bootstrap._hed
            field_1436: number;
        }
    ): number => {
        const var1 = var5.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, arg0.field_2940);
        const var2 = var5.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, arg1.field_2940);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_7861(var2 as ObjType, arg1.field_1436) - method_7861(var1 as ObjType, arg0.field_1436);
    };

    method_7863 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  field_2940: number;
                  field_1436: unknown;
                  field_2941: Float32Array;
                  field_2942: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.method_418();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_7864 = () => {
        if (var4.method_1641() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7863(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { field_2940: number; field_1436: unknown; renderModel: null; field_2941: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.field_2940;
            if (var2 === -1) {
                var2 = var7;
                (method_7863 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7863)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_7863 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7863)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_7863 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_7863)(var4_2, 2);
        }
    };

    method_7865 = (): void => {
        if (!var7) {
            (
                var8.sort as ((
                    arg0: typeof method_7862
                ) => { field_2940: number; field_1436: unknown; renderModel: null; field_2941: null }[]) &
                    typeof var8.sort
            )(method_7862);
            if (var5.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, var8[var8.length - 1].field_2940) !== null) {
                var7 = true;
            }
            method_7864();
        }
    };

    var4.method_942 = (arg0: Float32Array): void => {
        (var4.method_1290() as { method_375: (arg0: Float32Array) => void }).method_375(arg0);
    };
    const var16 = var4.method_942;
    return var4;
};
