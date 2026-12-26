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

// 789 obf: bootstrap.bds.d
const field_6118 = new Float32Array(3);
// 789 obf: bootstrap.bds.f
const field_6119 = new (mat4.method_369 as typeof mat4.method_369 & (new () => unknown))();
// 789 obf: bootstrap.bds.e
const field_6120 = mat3_.create();
// 789 obf: bootstrap.bds.g
const field_6121 = AABB(new Float32Array(3), new Float32Array(3));
// 789 obf: bootstrap.bds.c
const field_6122 = AABB(new Float32Array(3), new Float32Array(3));
// 789 obf: bootstrap.bds.b
const field_6123 = CoordFine();

// 789 obf: bootstrap.bds.a
// 789 obf: bootstrap.bds
export const ObjStackEntity = (arg0: {
    // 789 obf: bootstrap.node
    node: GraphNode;
    // 789 obf: bootstrap.parent
    parent: unknown;
    // 789 obf: bootstrap._ctl
    world: unknown;
    // 789 obf: bootstrap._hk
    field_1481: { field_1523: typeof ConfigProvider; field_259: unknown };
    // 789 obf: bootstrap._hsn
    field_3711: { level: number; field_117: unknown; toString: () => string };
}) => {
    let method_7781: (
        arg0:
            | { renderModel: ModelRT7 | null; field_3712: number; field_1073: unknown; field_3550: Float32Array; field_3713: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_7782: () => void;
    let method_7783: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._bj
        field_259: unknown;
    };
    let var6: {
        // 789 obf: bootstrap._gsz
        field_117: unknown;

        // 789 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ field_3712: number; field_1073: unknown; renderModel: null; field_3550: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  method_166: () => void;
                  method_1005: () => unknown;
                  method_1020: () => unknown;
                  method_1021: () => unknown;
                  method_167: () => void;
              } | null;
              field_3712: number;
              field_1073: unknown;
              field_3550: Float32Array;
              field_3713: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_7777 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.method_2738(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_7778 = (): void => {
        const var1 = var4!.method_1266();
        const var2 = var4!.method_1425(0, 0, true);
        (var1 as { method_1801: (arg0: number) => void }).method_1801(var2);
        if (var2 !== -1) {
            (var1 as { method_422: (arg0: Float32Array<ArrayBuffer>) => void }).method_422(field_6118);
            var4!.method_1396(
                method_7777(
                    (var4!.method_1397() as { method_1436: () => LinkMap }).method_1436(),
                    var4!.method_1393(),
                    Math.floor(field_6118[0] / MapConstants.field_101),
                    Math.floor(field_6118[2] / MapConstants.field_101)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_1481 !== undefined && arg0.field_3711 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1666, arg0.field_3711.level);
        var5 = arg0.field_1481;
        var6 = arg0.field_3711;
        arg0.node.method_1797(var6.field_117);
        method_7778();
        var4.method_1408(new Capsule({ empty: true }));
    } else {
        throw new Error('693 ');
    }
    (
        var4 as typeof var4 & {
            method_3369: () => {
                // 789 obf: bootstrap._gsz
                field_117: unknown;

                // 789 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_3369 = () => var6;

    (var4 as typeof var4 & { method_527: () => number }).method_527 = (): number => var8.length;

    (
        var4 as typeof var4 & {
            method_2398: (arg0: number) => { field_3712: number; field_1073: unknown; renderModel: null; field_3550: null };
        }
    ).method_2398 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_2737: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_2737 =
        method_7777;
    (var4 as typeof var4 & { method_3370: (arg0: number, arg1: unknown) => void }).method_3370 = (arg0: number, arg1: unknown): void => {
        var8.push({
            field_3712: arg0,
            field_1073: arg1,
            renderModel: null,
            field_3550: null
        });
        var7 = false;
        method_7783();
    };

    (var4 as typeof var4 & { method_3371: (arg0: number) => void }).method_3371 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.field_3712 === arg0) {
                var8.splice(var1, 1);
                method_7782();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_2304: (arg0: number, arg1: unknown, arg2: string) => void }).method_2304 = (
        arg0: number,
        arg1: unknown,
        arg2: string
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.field_3712 === arg0 && var2.field_1073 === arg1) {
                var2.field_1073 = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_1537: () => void }).method_1537 = () => {
        method_7783();
        const var1 = var4.method_1266();
        if (!(var1 as { method_1798: () => unknown }).method_1798()) {
            const var2 = (var4.method_1397() as { method_1786: () => unknown }).method_1786();
            (var2 as { method_437: (arg0: unknown) => void }).method_437(var1);
            var4.method_1392(var2);
        }
        if ((var1 as { method_1955: () => number }).method_1955() === -1) {
            method_7778();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, var9[var3_2]!.field_3712);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        method_3372: (
                            arg0: unknown,
                            arg1: unknown
                        ) => {
                            method_166: () => void;
                            method_1005: () => unknown;
                            method_1020: () => unknown;
                            method_1021: () => unknown;
                            method_167: () => void;
                        } | null;
                    }
                ).method_3372(var5.field_259, var9[var3_2]!.field_1073);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.method_166();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.method_1397();
            field_6123.level = var4.method_1393();
            vec3.set(var4.getWorldPosition() as unknown[], field_6123.field_117);
            const var6 = new Array<unknown>(PointLightConstants.field_631);
            const var7 = (var4.method_1397() as { method_1802: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1802(
                field_6123,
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

    (var4 as typeof var4 & { method_647: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_647 =
        (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            if (var11) {
                (
                    globalThis as typeof globalThis & { field_886: { method_631: (arg0: PointLightList | undefined) => void } }
                ).field_886.method_631(var10);
            }
            for (let var1 = var9.length - 1; var1 >= 0; var1--) {
                const var2 = var9[var1];
                if (var2 === undefined || var2!.renderModel === null) {
                    continue;
                }
                (
                    var2!.renderModel as {
                        method_166: () => void;
                        method_1005: () => unknown;
                        method_1020: () => unknown;
                        method_1021: () => unknown;
                        method_167: () => void;
                    } & {
                        method_647: (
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
                ).method_647(arg0, arg3, arg1, var2!.field_3550, field_6120, undefined, false, arg4, undefined);
            }
            if (var11) {
                (globalThis as typeof globalThis & { field_886: { method_632: () => void } }).field_886.method_632();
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
                globalThis as typeof globalThis & { field_886: { method_631: (arg0: PointLightList | undefined) => void } }
            ).field_886.method_631(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_166: () => void;
                    method_1005: () => unknown;
                    method_1020: () => unknown;
                    method_1021: () => unknown;
                    method_167: () => void;
                } & {
                    method_870: (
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
            ).method_870(arg2, arg0, var2!.field_3550, field_6120, undefined, false, arg3, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_886: { method_632: () => void } }).field_886.method_632();
        }
    };

    var4.method_1414 = function method_4773(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.method_715();
        const var4_2 = var3!.method_459(EffectId.field_542);
        if (var4.method_1415(arg0)) {
            const var5_2 = var4.method_1266();
            if ((var5_2 as { method_1955: () => number }).method_1955() === -1) {
                var4.method_1417(false);
                return;
            }
            if ((var4.method_1397() as { method_1793: () => unknown }).method_1793()) {
                var4.method_1417(false);
                return;
            }
            mat4.method_417(arg1, field_6120);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_3550 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, var9_2!.field_3712) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.method_3373();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_6118[0] = Math.floor(var1 * (MapConstants.field_101 / 2));
                        field_6118[2] = Math.floor(var2 * (MapConstants.field_101 / 2));
                        field_6118[1] = var4.method_1424(field_6118[0], field_6118[2], true);
                        mat4.translate(var12, field_6118);
                        if (var11) {
                            mat4.method_424(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.method_1397() as { method_1438: () => { method_3374: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).method_1438().method_3374(var4.method_1422(), var9_2!.renderModel.method_1005(), var12, true)) {
                            var4.method_1417(false);
                            return;
                        }
                        var9_2!.field_3550 = var12;
                    }
                    var9_2!.field_3550[13] = var4.method_1425(
                        var9_2!.field_3550[12] % MapConstants.field_101,
                        var9_2!.field_3550[14] % MapConstants.field_101,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_3713 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, var9_2!.field_3712) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_3713 = var10_2!.method_2705();
                        }
                    }
                    if (var4_2 && !var9_2!.field_3713) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1417(false);
                return;
            }
            const var13 = var4.method_1407();
            if (var13 !== undefined) {
                field_6121.method_444();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_6122 as { method_524: (arg0: unknown) => void }).method_524(var9[var14]!.renderModel!.method_1005());
                        field_6122.transform(var9[var14]!.field_3550);
                        (field_6121 as { method_526: (arg0: unknown) => void }).method_526(field_6122);
                    }
                }
                const var15 = (var4.method_1397() as { method_1794: () => unknown }).method_1794();
                const var16 = (
                    field_6121 as { method_540(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown }
                ).method_540(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1410 as ((arg0: typeof var16) => void) & typeof var4.method_1410)(var16);
                if (var16) {
                    (var4.method_1397() as { method_1796: (arg0: Entity) => void }).method_1796(var4);
                }
            }
            var4.method_1413();
            var4.method_1417(true);
            var4.method_1419(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1416()) {
            return;
        }

        if (ReflectionManager.method_802() && !this.method_1420()) {
            var4.method_1419(false);
            return;
        }
        const var17 = var3!.method_643(EffectId.field_540);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { method_1803: (arg0: unknown, arg1: boolean) => void }).method_1803(arg4, false);
                }
            }
        }
    };

    var4.method_1413 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_1020()) {
                    var1 |= DrawableSortFlags.field_1557;
                }
                if (var9[var2]!.renderModel!.method_1021()) {
                    var1 |= DrawableSortFlags.field_1555;
                }
            }
        }
        var4.method_1412(var1);
    };

    (var4 as typeof var4 & { method_135: () => void }).method_135 = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7781(undefined, var1_2);
        }
        (var4.method_1266() as { method_1791: () => void }).method_1791();
    };

    (var4 as typeof var4 & { method_3375: () => boolean }).method_3375 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].field_3712 + ', count:' + var8[var2].field_1073 + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.field_3712 + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_7779 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.method_2375();
        if (arg0.method_2376() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_7780 = (
        arg0: {
            // 789 obf: bootstrap._sp
            field_3712: unknown;
            // 789 obf: bootstrap._gxr
            field_1073: number;
        },
        arg1: {
            // 789 obf: bootstrap._sp
            field_3712: unknown;
            // 789 obf: bootstrap._gxr
            field_1073: number;
        }
    ): number => {
        const var1 = var5.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, arg0.field_3712);
        const var2 = var5.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, arg1.field_3712);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_7779(var2 as ObjType, arg1.field_1073) - method_7779(var1 as ObjType, arg0.field_1073);
    };

    method_7781 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  field_3712: number;
                  field_1073: unknown;
                  field_3550: Float32Array;
                  field_3713: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.method_167();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_7782 = () => {
        if (var4.method_1397() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_7781(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { field_3712: number; field_1073: unknown; renderModel: null; field_3550: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.field_3712;
            if (var2 === -1) {
                var2 = var7;
                (method_7781 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7781)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_7781 as ((arg0: typeof var6, arg1: number) => void) & typeof method_7781)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_7781 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_7781)(var4_2, 2);
        }
    };

    method_7783 = (): void => {
        if (!var7) {
            (
                var8.sort as ((
                    arg0: typeof method_7780
                ) => { field_3712: number; field_1073: unknown; renderModel: null; field_3550: null }[]) &
                    typeof var8.sort
            )(method_7780);
            if (var5.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, var8[var8.length - 1].field_3712) !== null) {
                var7 = true;
            }
            method_7782();
        }
    };

    var4.method_573 = (arg0: Float32Array): void => {
        (var4.method_1266() as { method_422: (arg0: Float32Array) => void }).method_422(arg0);
    };
    const var16 = var4.method_573;
    return var4;
};
