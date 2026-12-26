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

// 783 obf: bootstrap.buy.e
const field_6460 = new Float32Array(3);
// 783 obf: bootstrap.buy.f
const field_6461 = new (mat4.method_590 as typeof mat4.method_590 & (new () => unknown))();
// 783 obf: bootstrap.buy.d
const field_6462 = mat3_.create();
// 783 obf: bootstrap.buy.g
const field_6463 = AABB(new Float32Array(3), new Float32Array(3));
// 783 obf: bootstrap.buy.c
const field_6464 = AABB(new Float32Array(3), new Float32Array(3));
// 783 obf: bootstrap.buy.b
const field_6465 = CoordFine();

// 783 obf: bootstrap.buy.a
// 783 obf: bootstrap.buy
export const ObjStackEntity = (arg0: {
    // 783 obf: bootstrap.node
    node: GraphNode;
    // 783 obf: bootstrap.parent
    parent: unknown;
    // 783 obf: bootstrap._csr
    world: unknown;
    // 783 obf: bootstrap._hk
    field_2814: { field_2052: typeof ConfigProvider; field_159: unknown };
    // 783 obf: bootstrap._hpy
    field_3984: { level: number; field_1452: unknown; toString: () => string };
}) => {
    let method_7769: (
        arg0:
            | { renderModel: ModelRT7 | null; field_3925: number; field_1255: unknown; field_3463: Float32Array; field_3985: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_7770: () => void;
    let method_7771: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._bh
        field_159: unknown;
    };
    let var6: {
        // 783 obf: bootstrap._gqk
        field_1452: unknown;

        // 783 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ field_3925: number; field_1255: unknown; renderModel: null; field_3463: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  method_65: () => void;
                  method_1287: () => unknown;
                  method_1302: () => unknown;
                  method_1303: () => unknown;
                  method_66: () => void;
              } | null;
              field_3925: number;
              field_1255: unknown;
              field_3463: Float32Array;
              field_3985: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_7765 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.method_3632(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_7766 = (): void => {
        const var1 = var4!.method_1337();
        const var2 = var4!.method_1659(0, 0, true);
        (var1 as { method_1450: (arg0: number) => void }).method_1450(var2);
        if (var2 !== -1) {
            (var1 as { method_615: (arg0: Float32Array<ArrayBuffer>) => void }).method_615(field_6460);
            var4!.method_1631(
                method_7765(
                    (var4!.method_1632() as { method_1669: () => LinkMap }).method_1669(),
                    var4!.method_1628(),
                    Math.floor(field_6460[0] / MapConstants.field_1586),
                    Math.floor(field_6460[2] / MapConstants.field_1586)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_2814 !== undefined && arg0.field_3984 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_2294, arg0.field_3984.level);
        var5 = arg0.field_2814;
        var6 = arg0.field_3984;
        arg0.node.method_1448(var6.field_1452);
        method_7766();
        var4.method_1642(new Capsule({ empty: true }));
    } else {
        throw new Error('1155 ');
    }
    (
        var4 as typeof var4 & {
            method_3768: () => {
                // 783 obf: bootstrap._gqk
                field_1452: unknown;

                // 783 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_3768 = () => var6;

    (var4 as typeof var4 & { method_429: () => number }).method_429 = (): number => var8.length;

    (
        var4 as typeof var4 & {
            method_2580: (arg0: number) => { field_3925: number; field_1255: unknown; renderModel: null; field_3463: null };
        }
    ).method_2580 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_2096: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_2096 =
        method_7765;
    (var4 as typeof var4 & { method_3806: (arg0: number, arg1: unknown) => void }).method_3806 = (arg0: number, arg1: unknown): void => {
        var8.push({
            field_3925: arg0,
            field_1255: arg1,
            renderModel: null,
            field_3463: null
        });
        var7 = false;
        method_7771();
    };

    (var4 as typeof var4 & { method_3807: (arg0: number) => void }).method_3807 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.field_3925 === arg0) {
                var8.splice(var1, 1);
                method_7770();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_3311: (arg0: number, arg1: unknown, arg2: string) => void }).method_3311 = (
        arg0: number,
        arg1: unknown,
        arg2: string
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.field_3925 === arg0 && var2.field_1255 === arg1) {
                var2.field_1255 = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_2043: () => void }).method_2043 = () => {
        method_7771();
        const var1 = var4.method_1337();
        if (!(var1 as { method_1443: () => unknown }).method_1443()) {
            const var2 = (var4.method_1632() as { method_2437: () => unknown }).method_2437();
            (var2 as { method_1444: (arg0: unknown) => void }).method_1444(var1);
            var4.method_1445(var2);
        }
        if ((var1 as { method_1451: () => number }).method_1451() === -1) {
            method_7766();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, var9[var3_2]!.field_3925);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        method_3285: (
                            arg0: unknown,
                            arg1: unknown
                        ) => {
                            method_65: () => void;
                            method_1287: () => unknown;
                            method_1302: () => unknown;
                            method_1303: () => unknown;
                            method_66: () => void;
                        } | null;
                    }
                ).method_3285(var5.field_159, var9[var3_2]!.field_1255);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.method_65();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.method_1632();
            field_6465.level = var4.method_1628();
            vec3.set(var4.getWorldPosition() as unknown[], field_6465.field_1452);
            const var6 = new Array<unknown>(PointLightConstants.field_848);
            const var7 = (var4.method_1632() as { method_2117: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_2117(
                field_6465,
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

    (
        var4 as typeof var4 & { method_1009: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }
    ).method_1009 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        if (var11) {
            (
                globalThis as typeof globalThis & { field_1244: { method_1036: (arg0: PointLightList | undefined) => void } }
            ).field_1244.method_1036(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_65: () => void;
                    method_1287: () => unknown;
                    method_1302: () => unknown;
                    method_1303: () => unknown;
                    method_66: () => void;
                } & {
                    method_1009: (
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
            ).method_1009(arg0, arg3, arg1, var2!.field_3463, field_6462, undefined, false, arg4, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_1244: { method_1037: () => void } }).field_1244.method_1037();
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
                globalThis as typeof globalThis & { field_1244: { method_1036: (arg0: PointLightList | undefined) => void } }
            ).field_1244.method_1036(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_65: () => void;
                    method_1287: () => unknown;
                    method_1302: () => unknown;
                    method_1303: () => unknown;
                    method_66: () => void;
                } & {
                    method_1120: (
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
            ).method_1120(arg2, arg0, var2!.field_3463, field_6462, undefined, false, arg3, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_1244: { method_1037: () => void } }).field_1244.method_1037();
        }
    };

    var4.method_1648 = function method_5070(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.method_1055();
        const var4_2 = var3!.method_707(EffectId.field_370);
        if (var4.method_1649(arg0)) {
            const var5_2 = var4.method_1337();
            if ((var5_2 as { method_1451: () => number }).method_1451() === -1) {
                var4.method_1651(false);
                return;
            }
            if ((var4.method_1632() as { method_2441: () => unknown }).method_2441()) {
                var4.method_1651(false);
                return;
            }
            mat4.method_610(arg1, field_6462);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_3463 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, var9_2!.field_3925) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.method_3276();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_6460[0] = Math.floor(var1 * (MapConstants.field_1586 / 2));
                        field_6460[2] = Math.floor(var2 * (MapConstants.field_1586 / 2));
                        field_6460[1] = var4.method_1658(field_6460[0], field_6460[2], true);
                        mat4.translate(var12, field_6460);
                        if (var11) {
                            mat4.method_617(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.method_1632() as { method_1671: () => { method_3641: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).method_1671().method_3641(var4.method_1656(), var9_2!.renderModel.method_1287(), var12, true)) {
                            var4.method_1651(false);
                            return;
                        }
                        var9_2!.field_3463 = var12;
                    }
                    var9_2!.field_3463[13] = var4.method_1659(
                        var9_2!.field_3463[12] % MapConstants.field_1586,
                        var9_2!.field_3463[14] % MapConstants.field_1586,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_3985 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, var9_2!.field_3925) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_3985 = var10_2!.method_1851();
                        }
                    }
                    if (var4_2 && !var9_2!.field_3985) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1651(false);
                return;
            }
            const var13 = var4.method_1641();
            if (var13 !== undefined) {
                field_6463.method_388();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_6464 as { method_1245: (arg0: unknown) => void }).method_1245(var9[var14]!.renderModel!.method_1287());
                        field_6464.transform(var9[var14]!.field_3463);
                        (field_6463 as { method_1247: (arg0: unknown) => void }).method_1247(field_6464);
                    }
                }
                const var15 = (var4.method_1632() as { method_1969: () => unknown }).method_1969();
                const var16 = (
                    field_6463 as { method_1260(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown }
                ).method_1260(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1644 as ((arg0: typeof var16) => void) & typeof var4.method_1644)(var16);
                if (var16) {
                    (var4.method_1632() as { method_1970: (arg0: Entity) => void }).method_1970(var4);
                }
            }
            var4.method_1647();
            var4.method_1651(true);
            var4.method_1653(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1650()) {
            return;
        }

        if (ReflectionManager.method_943() && !this.method_1654()) {
            var4.method_1653(false);
            return;
        }
        const var17 = var3!.method_642(EffectId.field_368);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { method_2011: (arg0: unknown, arg1: boolean) => void }).method_2011(arg4, false);
                }
            }
        }
    };

    var4.method_1647 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_1302()) {
                    var1 |= DrawableSortFlags.field_2289;
                }
                if (var9[var2]!.renderModel!.method_1303()) {
                    var1 |= DrawableSortFlags.field_2287;
                }
            }
        }
        var4.method_1646(var1);
    };

    (var4 as typeof var4 & { method_68: () => void }).method_68 = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7769(undefined, var1_2);
        }
        (var4.method_1337() as { method_1446: () => void }).method_1446();
    };

    (var4 as typeof var4 & { method_3808: () => boolean }).method_3808 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].field_3925 + ', count:' + var8[var2].field_1255 + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.field_3925 + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_7767 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.method_2563();
        if (arg0.method_2564() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_7768 = (
        arg0: {
            // 783 obf: bootstrap._sv
            field_3925: unknown;
            // 783 obf: bootstrap._gvn
            field_1255: number;
        },
        arg1: {
            // 783 obf: bootstrap._sv
            field_3925: unknown;
            // 783 obf: bootstrap._gvn
            field_1255: number;
        }
    ): number => {
        const var1 = var5.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, arg0.field_3925);
        const var2 = var5.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, arg1.field_3925);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_7767(var2 as ObjType, arg1.field_1255) - method_7767(var1 as ObjType, arg0.field_1255);
    };

    method_7769 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  field_3925: number;
                  field_1255: unknown;
                  field_3463: Float32Array;
                  field_3985: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.method_66();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_7770 = () => {
        if (var4.method_1632() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7769(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { field_3925: number; field_1255: unknown; renderModel: null; field_3463: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.field_3925;
            if (var2 === -1) {
                var2 = var7;
                (method_7769 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7769)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_7769 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7769)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_7769 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_7769)(var4_2, 2);
        }
    };

    method_7771 = (): void => {
        if (!var7) {
            (
                var8.sort as ((
                    arg0: typeof method_7768
                ) => { field_3925: number; field_1255: unknown; renderModel: null; field_3463: null }[]) &
                    typeof var8.sort
            )(method_7768);
            if (var5.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, var8[var8.length - 1].field_3925) !== null) {
                var7 = true;
            }
            method_7770();
        }
    };

    var4.method_745 = (arg0: Float32Array): void => {
        (var4.method_1337() as { method_615: (arg0: Float32Array) => void }).method_615(arg0);
    };
    const var16 = var4.method_745;
    return var4;
};
