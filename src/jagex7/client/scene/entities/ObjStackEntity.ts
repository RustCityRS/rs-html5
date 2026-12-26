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

// 780 obf: bootstrap.bkp.e
const field_6059 = new Float32Array(3);
// 780 obf: bootstrap.bkp.f
const field_6060 = new (mat4.method_22 as typeof mat4.method_22 & (new () => unknown))();
// 780 obf: bootstrap.bkp.b
const field_6061 = mat3_.create();
// 780 obf: bootstrap.bkp.g
const field_6062 = AABB(new Float32Array(3), new Float32Array(3));
// 780 obf: bootstrap.bkp.d
const field_6063 = AABB(new Float32Array(3), new Float32Array(3));
// 780 obf: bootstrap.bkp.c
const field_6064 = CoordFine();

// 780 obf: bootstrap.bkp.a
// 780 obf: bootstrap.bkp
export const ObjStackEntity = (arg0: {
    // 780 obf: bootstrap.node
    node: GraphNode;
    // 780 obf: bootstrap.parent
    parent: unknown;
    // 780 obf: bootstrap._csx
    world: unknown;
    // 780 obf: bootstrap._hd
    field_1457: { field_1427: typeof ConfigProvider; field_266: unknown };
    // 780 obf: bootstrap._hqq
    field_3740: { level: number; field_953: unknown; toString: () => string };
}) => {
    let method_7667: (
        arg0:
            | { renderModel: ModelRT7 | null; field_3741: number; field_1116: unknown; field_3742: Float32Array; field_3743: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_7668: () => void;
    let method_7669: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._bk
        field_266: unknown;
    };
    let var6: {
        // 780 obf: bootstrap._gqs
        field_953: unknown;

        // 780 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ field_3741: number; field_1116: unknown; renderModel: null; field_3742: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  method_574: () => void;
                  method_1058: () => unknown;
                  method_1072: () => unknown;
                  method_1073: () => unknown;
                  method_582: () => void;
              } | null;
              field_3741: number;
              field_1116: unknown;
              field_3742: Float32Array;
              field_3743: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_7663 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.method_1971(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_7664 = (): void => {
        const var1 = var4!.method_1100();
        const var2 = var4!.method_1425(0, 0, true);
        (var1 as { method_1543: (arg0: number) => void }).method_1543(var2);
        if (var2 !== -1) {
            (var1 as { method_46: (arg0: Float32Array<ArrayBuffer>) => void }).method_46(field_6059);
            var4!.method_1397(
                method_7663(
                    (var4!.method_1398() as { method_1436: () => LinkMap }).method_1436(),
                    var4!.method_1394(),
                    Math.floor(field_6059[0] / MapConstants.field_937),
                    Math.floor(field_6059[2] / MapConstants.field_937)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_1457 !== undefined && arg0.field_3740 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1441, arg0.field_3740.level);
        var5 = arg0.field_1457;
        var6 = arg0.field_3740;
        arg0.node.method_1486(var6.field_953);
        method_7664();
        var4.method_1409(new Capsule({ empty: true }));
    } else {
        throw new Error('879 ');
    }
    (
        var4 as typeof var4 & {
            method_3396: () => {
                // 780 obf: bootstrap._gqs
                field_953: unknown;

                // 780 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_3396 = () => var6;

    (var4 as typeof var4 & { method_515: () => number }).method_515 = (): number => var8.length;

    (
        var4 as typeof var4 & {
            method_2073: (arg0: number) => { field_3741: number; field_1116: unknown; renderModel: null; field_3742: null };
        }
    ).method_2073 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_1970: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_1970 =
        method_7663;
    (var4 as typeof var4 & { method_3397: (arg0: number, arg1: unknown) => void }).method_3397 = (arg0: number, arg1: unknown): void => {
        var8.push({
            field_3741: arg0,
            field_1116: arg1,
            renderModel: null,
            field_3742: null
        });
        var7 = false;
        method_7669();
    };

    (var4 as typeof var4 & { method_3398: (arg0: number) => void }).method_3398 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.field_3741 === arg0) {
                var8.splice(var1, 1);
                method_7668();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_1517: (arg0: number, arg1: unknown, arg2: string) => void }).method_1517 = (
        arg0: number,
        arg1: unknown,
        arg2: string
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.field_3741 === arg0 && var2.field_1116 === arg1) {
                var2.field_1116 = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_1470: () => void }).method_1470 = () => {
        method_7669();
        const var1 = var4.method_1100();
        if (!(var1 as { method_1540: () => unknown }).method_1540()) {
            const var2 = (var4.method_1398() as { method_1548: () => unknown }).method_1548();
            (var2 as { method_1092: (arg0: unknown) => void }).method_1092(var1);
            var4.method_1393(var2);
        }
        if ((var1 as { method_1544: () => number }).method_1544() === -1) {
            method_7664();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, var9[var3_2]!.field_3741);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        method_2048: (
                            arg0: unknown,
                            arg1: unknown
                        ) => {
                            method_574: () => void;
                            method_1058: () => unknown;
                            method_1072: () => unknown;
                            method_1073: () => unknown;
                            method_582: () => void;
                        } | null;
                    }
                ).method_2048(var5.field_266, var9[var3_2]!.field_1116);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.method_574();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.method_1398();
            field_6064.level = var4.method_1394();
            vec3.set(var4.getWorldPosition() as unknown[], field_6064.field_953);
            const var6 = new Array<unknown>(PointLightConstants.field_545);
            const var7 = (var4.method_1398() as { method_3053: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_3053(
                field_6064,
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

    (var4 as typeof var4 & { method_707: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_707 =
        (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            if (var11) {
                (
                    globalThis as typeof globalThis & { field_1105: { method_650: (arg0: PointLightList | undefined) => void } }
                ).field_1105.method_650(var10);
            }
            for (let var1 = var9.length - 1; var1 >= 0; var1--) {
                const var2 = var9[var1];
                if (var2 === undefined || var2!.renderModel === null) {
                    continue;
                }
                (
                    var2!.renderModel as {
                        method_574: () => void;
                        method_1058: () => unknown;
                        method_1072: () => unknown;
                        method_1073: () => unknown;
                        method_582: () => void;
                    } & {
                        method_707: (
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
                ).method_707(arg0, arg3, arg1, var2!.field_3742, field_6061, undefined, false, arg4, undefined);
            }
            if (var11) {
                (globalThis as typeof globalThis & { field_1105: { method_651: () => void } }).field_1105.method_651();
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
                globalThis as typeof globalThis & { field_1105: { method_650: (arg0: PointLightList | undefined) => void } }
            ).field_1105.method_650(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_574: () => void;
                    method_1058: () => unknown;
                    method_1072: () => unknown;
                    method_1073: () => unknown;
                    method_582: () => void;
                } & {
                    method_768: (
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
            ).method_768(arg2, arg0, var2!.field_3742, field_6061, undefined, false, arg3, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_1105: { method_651: () => void } }).field_1105.method_651();
        }
    };

    var4.method_1348 = function method_4725(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.method_889();
        const var4_2 = var3!.method_178(EffectId.field_385);
        if (var4.method_1415(arg0)) {
            const var5_2 = var4.method_1100();
            if ((var5_2 as { method_1544: () => number }).method_1544() === -1) {
                var4.method_1417(false);
                return;
            }
            if ((var4.method_1398() as { method_2677: () => unknown }).method_2677()) {
                var4.method_1417(false);
                return;
            }
            mat4.method_41(arg1, field_6061);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_3742 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, var9_2!.field_3741) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.method_2016();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_6059[0] = Math.floor(var1 * (MapConstants.field_937 / 2));
                        field_6059[2] = Math.floor(var2 * (MapConstants.field_937 / 2));
                        field_6059[1] = var4.method_1424(field_6059[0], field_6059[2], true);
                        mat4.translate(var12, field_6059);
                        if (var11) {
                            mat4.method_48(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.method_1398() as { method_1438: () => { method_3372: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).method_1438().method_3372(var4.method_1422(), var9_2!.renderModel.method_1058(), var12, true)) {
                            var4.method_1417(false);
                            return;
                        }
                        var9_2!.field_3742 = var12;
                    }
                    var9_2!.field_3742[13] = var4.method_1425(
                        var9_2!.field_3742[12] % MapConstants.field_937,
                        var9_2!.field_3742[14] % MapConstants.field_937,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_3743 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, var9_2!.field_3741) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_3743 = var10_2!.method_1932();
                        }
                    }
                    if (var4_2 && !var9_2!.field_3743) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1417(false);
                return;
            }
            const var13 = var4.method_1408();
            if (var13 !== undefined) {
                field_6062.method_179();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_6063 as { method_1022: (arg0: unknown) => void }).method_1022(var9[var14]!.renderModel!.method_1058());
                        field_6063.transform(var9[var14]!.field_3742);
                        (field_6062 as { method_1024: (arg0: unknown) => void }).method_1024(field_6063);
                    }
                }
                const var15 = (var4.method_1398() as { method_3049: () => unknown }).method_3049();
                const var16 = (
                    field_6062 as { method_1037(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown }
                ).method_1037(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1411 as ((arg0: typeof var16) => void) & typeof var4.method_1411)(var16);
                if (var16) {
                    (var4.method_1398() as { method_3050: (arg0: Entity) => void }).method_3050(var4);
                }
            }
            var4.method_1414();
            var4.method_1417(true);
            var4.method_1419(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1416()) {
            return;
        }

        if (ReflectionManager.method_949() && !this.method_1420()) {
            var4.method_1419(false);
            return;
        }
        const var17 = var3!.method_703(EffectId.field_384);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { method_3054: (arg0: unknown, arg1: boolean) => void }).method_3054(arg4, false);
                }
            }
        }
    };

    var4.method_1414 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_1072()) {
                    var1 |= DrawableSortFlags.field_1280;
                }
                if (var9[var2]!.renderModel!.method_1073()) {
                    var1 |= DrawableSortFlags.field_1278;
                }
            }
        }
        var4.method_1413(var1);
    };

    (var4 as typeof var4 & { method_607: () => void }).method_607 = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7667(undefined, var1_2);
        }
        (var4.method_1100() as { method_1488: () => void }).method_1488();
    };

    (var4 as typeof var4 & { method_3399: () => boolean }).method_3399 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].field_3741 + ', count:' + var8[var2].field_1116 + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.field_3741 + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_7665 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.method_2008();
        if (arg0.method_2006() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_7666 = (
        arg0: {
            // 780 obf: bootstrap._sr
            field_3741: unknown;
            // 780 obf: bootstrap._gvx
            field_1116: number;
        },
        arg1: {
            // 780 obf: bootstrap._sr
            field_3741: unknown;
            // 780 obf: bootstrap._gvx
            field_1116: number;
        }
    ): number => {
        const var1 = var5.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, arg0.field_3741);
        const var2 = var5.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, arg1.field_3741);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_7665(var2 as ObjType, arg1.field_1116) - method_7665(var1 as ObjType, arg0.field_1116);
    };

    method_7667 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  field_3741: number;
                  field_1116: unknown;
                  field_3742: Float32Array;
                  field_3743: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.method_582();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_7668 = () => {
        if (var4.method_1398() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7667(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { field_3741: number; field_1116: unknown; renderModel: null; field_3742: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.field_3741;
            if (var2 === -1) {
                var2 = var7;
                (method_7667 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7667)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_7667 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7667)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_7667 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_7667)(var4_2, 2);
        }
    };

    method_7669 = (): void => {
        if (!var7) {
            (
                var8.sort as ((
                    arg0: typeof method_7666
                ) => { field_3741: number; field_1116: unknown; renderModel: null; field_3742: null }[]) &
                    typeof var8.sort
            )(method_7666);
            if (var5.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, var8[var8.length - 1].field_3741) !== null) {
                var7 = true;
            }
            method_7668();
        }
    };

    var4.method_842 = (arg0: Float32Array): void => {
        (var4.method_1100() as { method_46: (arg0: Float32Array) => void }).method_46(arg0);
    };
    const var16 = var4.method_842;
    return var4;
};
