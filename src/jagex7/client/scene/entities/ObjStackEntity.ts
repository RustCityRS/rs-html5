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

// 858 obf: bootstrap.bxf.e
const field_5074 = new Float32Array(3);
// 858 obf: bootstrap.bxf.g
const field_5075 = new (mat4.identity as typeof mat4.identity & (new () => unknown))();
// 858 obf: bootstrap.bxf.d
const field_5076 = mat3_.create();
// 858 obf: bootstrap.bxf.h
const field_5077 = AABB(new Float32Array(3), new Float32Array(3));
// 858 obf: bootstrap.bxf.c
const field_5078 = AABB(new Float32Array(3), new Float32Array(3));
// 858 obf: bootstrap.bxf.b
const field_5079 = CoordFine();

// 858 obf: bootstrap.bxf.a
// 858 obf: bootstrap.bxf
export const ObjStackEntity = (arg0: {
    // 858 obf: bootstrap.node
    node: GraphNode;
    // 858 obf: bootstrap.parent
    parent: unknown;
    // 858 obf: bootstrap._clq
    world: unknown;
    // 858 obf: bootstrap._hf
    field_1686: { configProvider: typeof ConfigProvider; field_33: unknown };
    // 858 obf: bootstrap._iao
    field_2431: { level: number; field_851: Float32Array | Float64Array | number[]; toString: () => string };
}) => {
    let method_6711: (
        arg0:
            | { renderModel: ModelRT7 | null; objTypeID: number; count: number; field_1363: Float32Array; field_2432: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_6712: () => void;
    let method_6713: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._bg
        field_33: unknown;
    };
    let var6: {
        // 858 obf: bootstrap._gwe
        field_851: Float32Array | Float64Array | number[];

        // 858 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ objTypeID: number; count: number; renderModel: null; field_1363: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  incRefCount: () => void;
                  getAABB: () => unknown;
                  method_546: () => unknown;
                  method_547: () => unknown;
                  decRefCount: () => void;
              } | null;
              objTypeID: number;
              count: number;
              field_1363: Float32Array;
              field_2432: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_6707 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.isRemoveRoofs(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_6708 = (): void => {
        const var1 = var4!.getNode();
        const var2 = var4!.method_1118(0, 0, true);
        (var1 as { setPositionY: (arg0: number) => void }).setPositionY(var2);
        if (var2 !== -1) {
            (var1 as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_5074);
            var4!.method_1095(
                method_6707(
                    (var4!.getWorld() as { method_1125: () => LinkMap }).method_1125(),
                    var4!.getLevel(),
                    Math.floor(field_5074[0] / MapConstants.FINE_PER_TILE),
                    Math.floor(field_5074[2] / MapConstants.FINE_PER_TILE)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_1686 !== undefined && arg0.field_2431 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.OBJECT, arg0.field_2431.level);
        var5 = arg0.field_1686;
        var6 = arg0.field_2431;
        arg0.node.method_1139(var6.field_851);
        method_6708();
        var4.method_1103(new Capsule({ empty: true }));
    } else {
        throw new Error('1129 ');
    }
    (
        var4 as typeof var4 & {
            method_2111: () => {
                // 858 obf: bootstrap._gwe
                field_851: unknown;

                // 858 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_2111 = () => var6;

    (var4 as typeof var4 & { getLength: () => number }).getLength = (): number => var8.length;

    (
        var4 as typeof var4 & { method_2573: (arg0: number) => { objTypeID: number; count: number; renderModel: null; field_1363: null } }
    ).method_2573 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_1267: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_1267 =
        method_6707;
    (var4 as typeof var4 & { method_2114: (arg0: number, arg1: number) => void }).method_2114 = (arg0: number, arg1: number): void => {
        var8.push({
            objTypeID: arg0,
            count: arg1,
            renderModel: null,
            field_1363: null
        });
        var7 = false;
        method_6713();
    };

    (var4 as typeof var4 & { method_2116: (arg0: number) => void }).method_2116 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.objTypeID === arg0) {
                var8.splice(var1, 1);
                method_6712();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_2681: (arg0: number, arg1: number, arg2: number) => void }).method_2681 = (
        arg0: number,
        arg1: number,
        arg2: number
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.objTypeID === arg0 && var2.count === arg1) {
                var2.count = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { build: () => void }).build = () => {
        method_6713();
        const var1 = var4.getNode();
        if (!(var1 as { hasParent: () => unknown }).hasParent()) {
            const var2 = (var4.getWorld() as { getSceneRootNode: () => unknown }).getSceneRootNode();
            (var2 as { addChild: (arg0: unknown) => void }).addChild(var1);
            var4.setParent(var2);
        }
        if ((var1 as { getPositionY: () => number }).getPositionY() === -1) {
            method_6708();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var9[var3_2]!.objTypeID);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        getStackModel: (
                            arg0: unknown,
                            arg1: number
                        ) => {
                            incRefCount: () => void;
                            getAABB: () => unknown;
                            method_546: () => unknown;
                            method_547: () => unknown;
                            decRefCount: () => void;
                        } | null;
                    }
                ).getStackModel(var5.field_33, var9[var3_2]!.count);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.incRefCount();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.getWorld();
            field_5079.level = var4.getLevel();
            vec3.set(var4.getWorldPosition() as number[] | Float32Array<ArrayBufferLike>, field_5079.field_851);
            const var6 = new Array<unknown>(PointLightConstants.MAX_MODEL_POINTLIGHTS);
            const var7 = (var4.getWorld() as { method_1273: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1273(
                field_5079,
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
        var4 as typeof var4 & { gatherDrawCommands: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }
    ).gatherDrawCommands = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        if (var11) {
            (
                EffectManager.getEffectState() as ({ method_436: () => void; method_435: () => void } | null) & {
                    getEffect: (arg0: number) => { method_371: (arg0: PointLightList | undefined) => void };
                }
            )
                .getEffect(EffectId.POINTLIGHT)
                .method_371(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    incRefCount: () => void;
                    getAABB: () => unknown;
                    method_546: () => unknown;
                    method_547: () => unknown;
                    decRefCount: () => void;
                } & {
                    gatherDrawCommands: (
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
            ).gatherDrawCommands(arg0, arg3, arg1, var2!.field_1363, field_5076, undefined, false, arg4, undefined);
        }
        if (var11) {
            EffectManager.getEffectState()!.getEffect(EffectId.POINTLIGHT).method_372();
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
                EffectManager.getEffectState() as ({ method_436: () => void; method_435: () => void } | null) & {
                    getEffect: (arg0: number) => { method_371: (arg0: PointLightList | undefined) => void };
                }
            )
                .getEffect(EffectId.POINTLIGHT)
                .method_371(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    incRefCount: () => void;
                    getAABB: () => unknown;
                    method_546: () => unknown;
                    method_547: () => unknown;
                    decRefCount: () => void;
                } & {
                    method_486: (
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
            ).method_486(arg2, arg0, var2!.field_1363, field_5076, undefined, false, arg3, undefined);
        }
        if (var11) {
            EffectManager.getEffectState()!.getEffect(EffectId.POINTLIGHT).method_372();
        }
    };

    var4.method_806 = function method_4137(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.getEffectState();
        const var4_2 = var3!.method_185(EffectId.SUNLIGHT_SHADOWS);
        if (var4.method_1108(arg0)) {
            const var5_2 = var4.getNode();
            if ((var5_2 as { getPositionY: () => number }).getPositionY() === -1) {
                var4.method_1110(false);
                return;
            }
            if ((var4.getWorld() as { method_1421: () => unknown }).method_1421()) {
                var4.method_1110(false);
                return;
            }
            mat4.method_142(arg1, field_5076);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_1363 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var9_2!.objTypeID) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.shouldRandomisePos();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_5074[0] = Math.floor(var1 * (MapConstants.FINE_PER_TILE / 2));
                        field_5074[2] = Math.floor(var2 * (MapConstants.FINE_PER_TILE / 2));
                        field_5074[1] = var4.method_1117(field_5074[0], field_5074[2], true);
                        mat4.translate(var12, field_5074);
                        if (var11) {
                            mat4.rotateY(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.getWorld() as { getHeightMap: () => { method_2030: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).getHeightMap().method_2030(var4.method_1115(), var9_2!.renderModel.getAABB(), var12, true)) {
                            var4.method_1110(false);
                            return;
                        }
                        var9_2!.field_1363 = var12;
                    }
                    var9_2!.field_1363[13] = var4.method_1118(
                        var9_2!.field_1363[12] % MapConstants.FINE_PER_TILE,
                        var9_2!.field_1363[14] % MapConstants.FINE_PER_TILE,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_2432 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var9_2!.objTypeID) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_2432 = var10_2!.isShadowed();
                        }
                    }
                    if (var4_2 && !var9_2!.field_2432) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1110(false);
                return;
            }
            const var13 = var4.method_1102();
            if (var13 !== undefined) {
                field_5077.reset();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_5078 as { setAabb: (arg0: unknown) => void }).setAabb(var9[var14]!.renderModel!.getAABB());
                        field_5078.transform(var9[var14]!.field_1363);
                        (field_5077 as { addBox: (arg0: unknown) => void }).addBox(field_5078);
                    }
                }
                const var15 = (var4.getWorld() as { method_1137: () => unknown }).method_1137();
                const var16 = (
                    field_5077 as {
                        testVisibility(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown;
                    }
                ).testVisibility(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1105 as ((arg0: typeof var16) => void) & typeof var4.method_1105)(var16);
                if (var16) {
                    (var4.getWorld() as { method_1138: (arg0: Entity) => void }).method_1138(var4);
                }
            }
            var4.method_1107();
            var4.method_1110(true);
            var4.method_1112(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1109()) {
            return;
        }

        if (ReflectionManager.method_276() && !this.method_1113()) {
            var4.method_1112(false);
            return;
        }
        const var17 = var3!.getEffect(EffectId.POINTLIGHT);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { update: (arg0: unknown, arg1: boolean) => void }).update(arg4, false);
                }
            }
        }
    };

    var4.method_1107 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_546()) {
                    var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
                }
                if (var9[var2]!.renderModel!.method_547()) {
                    var1 |= DrawableSortFlags.FLAG_OPAQUE;
                }
            }
        }
        var4.method_1106(var1);
    };

    (var4 as typeof var4 & { destroy: () => void }).destroy = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_6711(undefined, var1_2);
        }
        (var4.getNode() as { removeFromParent: () => void }).removeFromParent();
    };

    (var4 as typeof var4 & { method_2807: () => boolean }).method_2807 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].objTypeID + ', count:' + var8[var2].count + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.objTypeID + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_6709 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.getCost();
        if (arg0.getStackable() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_6710 = (
        arg0: {
            // 858 obf: bootstrap._tg
            objTypeID: unknown;
            // 858 obf: bootstrap._hbc
            count: number;
        },
        arg1: {
            // 858 obf: bootstrap._tg
            objTypeID: unknown;
            // 858 obf: bootstrap._hbc
            count: number;
        }
    ): number => {
        const var1 = var5.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, arg0.objTypeID);
        const var2 = var5.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, arg1.objTypeID);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_6709(var2 as ObjType, arg1.count) - method_6709(var1 as ObjType, arg0.count);
    };

    method_6711 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  objTypeID: number;
                  count: number;
                  field_1363: Float32Array;
                  field_2432: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.decRefCount();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_6712 = () => {
        if (var4.getWorld() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_6711(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { objTypeID: number; count: number; renderModel: null; field_1363: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.objTypeID;
            if (var2 === -1) {
                var2 = var7;
                (method_6711 as ((arg0: typeof var6, arg1: number) => void) & typeof method_6711)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_6711 as ((arg0: typeof var6, arg1: number) => void) & typeof method_6711)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_6711 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_6711)(var4_2, 2);
        }
    };

    method_6713 = (): void => {
        if (!var7) {
            var8.sort(method_6710);
            if (var5.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var8[var8.length - 1].objTypeID) !== null) {
                var7 = true;
            }
            method_6712();
        }
    };

    var4.getPosition = (arg0: Float32Array): void => {
        (var4.getNode() as { getTranslation: (arg0: Float32Array) => void }).getTranslation(arg0);
    };
    const var16 = var4.getPosition;
    return var4;
};
