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

// 855 obf: bootstrap.dm.e
const field_6954 = new Float32Array(3);
// 855 obf: bootstrap.dm.g
const field_6955 = new (mat4.method_316 as typeof mat4.method_316 & (new () => unknown))();
// 855 obf: bootstrap.dm.d
const field_6956 = mat3_.create();
// 855 obf: bootstrap.dm.h
const field_6957 = AABB(new Float32Array(3), new Float32Array(3));
// 855 obf: bootstrap.dm.c
const field_6958 = AABB(new Float32Array(3), new Float32Array(3));
// 855 obf: bootstrap.dm.b
const field_6959 = CoordFine();

// 855 obf: bootstrap.dm.a
// 855 obf: bootstrap.dm
export const ObjStackEntity = (arg0: {
    // 855 obf: bootstrap.node
    node: GraphNode;
    // 855 obf: bootstrap.parent
    parent: unknown;
    // 855 obf: bootstrap._ckf
    world: unknown;
    // 855 obf: bootstrap._hn
    field_3189: { field_1634: typeof ConfigProvider; field_129: unknown };
    // 855 obf: bootstrap._iar
    field_4171: { level: number; field_1638: unknown; toString: () => string };
}) => {
    let method_8037: (
        arg0:
            | { renderModel: ModelRT7 | null; field_1637: number; field_1029: unknown; field_2879: Float32Array; field_4172: unknown }
            | null
            | undefined,
        arg1: number
    ) => void;
    let method_8038: () => void;
    let method_8039: () => void;

    let var4: Entity | null = null;
    let var5: {
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._bi
        field_129: unknown;
    };
    let var6: {
        // 855 obf: bootstrap._gxm
        field_1638: unknown;

        // 855 obf: bootstrap.toString
        toString: () => string;
    };
    let var7 = false;
    const var8 = new Array<{ field_1637: number; field_1029: unknown; renderModel: null; field_2879: null }>();
    const var9 = new Array<
        | {
              renderModel: {
                  method_90: () => void;
                  method_976: () => unknown;
                  method_991: () => unknown;
                  method_992: () => unknown;
                  method_91: () => void;
              } | null;
              field_1637: number;
              field_1029: unknown;
              field_2879: Float32Array;
              field_4172: unknown;
          }
        | null
        | undefined
    >(3);
    let var10: PointLightList | undefined = undefined;
    const var11 = false;
    const method_8033 = (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            for (let var2 = arg2 - 1; var2 < arg2 + 1; var2++) {
                for (let var3 = arg3 - 1; var3 < arg3 + 1; var3++) {
                    if (arg0.method_1998(var1, var2, var3)) {
                        return var1;
                    }
                }
            }
        }
        return undefined;
    };

    const method_8034 = (): void => {
        const var1 = var4!.method_1336();
        const var2 = var4!.method_1841(0, 0, true);
        (var1 as { method_2195: (arg0: number) => void }).method_2195(var2);
        if (var2 !== -1) {
            (var1 as { method_343: (arg0: Float32Array<ArrayBuffer>) => void }).method_343(field_6954);
            var4!.method_1813(
                method_8033(
                    (var4!.method_1814() as { method_1328: () => LinkMap }).method_1328(),
                    var4!.method_1151(),
                    Math.floor(field_6954[0] / MapConstants.field_1418),
                    Math.floor(field_6954[2] / MapConstants.field_1418)
                )
            );
        }
    };
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_3189 !== undefined && arg0.field_4171 !== undefined) {
        var4 = new Entity(arg0.node, arg0.parent, arg0.world, EntityType.field_1108, arg0.field_4171.level);
        var5 = arg0.field_3189;
        var6 = arg0.field_4171;
        arg0.node.method_2194(var6.field_1638);
        method_8034();
        var4.method_1825(new Capsule({ empty: true }));
    } else {
        throw new Error('1056 ');
    }
    (
        var4 as typeof var4 & {
            method_1356: () => {
                // 855 obf: bootstrap._gxm
                field_1638: unknown;

                // 855 obf: bootstrap.toString
                toString: () => string;
            };
        }
    ).method_1356 = () => var6;

    (var4 as typeof var4 & { method_449: () => number }).method_449 = (): number => var8.length;

    (
        var4 as typeof var4 & {
            method_1355: (arg0: number) => { field_1637: number; field_1029: unknown; renderModel: null; field_2879: null };
        }
    ).method_1355 = (arg0: number) => var8[arg0];
    (var4 as typeof var4 & { method_1873: (arg0: LinkMap, arg1: number, arg2: number, arg3: number) => number | undefined }).method_1873 =
        method_8033;
    (var4 as typeof var4 & { method_3979: (arg0: number, arg1: unknown) => void }).method_3979 = (arg0: number, arg1: unknown): void => {
        var8.push({
            field_1637: arg0,
            field_1029: arg1,
            renderModel: null,
            field_2879: null
        });
        var7 = false;
        method_8039();
    };

    (var4 as typeof var4 & { method_3980: (arg0: number) => void }).method_3980 = (arg0: number): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2_2 = var8[var1];
            if (var2_2.field_1637 === arg0) {
                var8.splice(var1, 1);
                method_8038();
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_3636: (arg0: number, arg1: unknown, arg2: string) => void }).method_3636 = (
        arg0: number,
        arg1: unknown,
        arg2: string
    ): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2.field_1637 === arg0 && var2.field_1029 === arg1) {
                var2.field_1029 = arg2;
                var7 = false;
                break;
            }
        }
    };

    (var4 as typeof var4 & { method_1712: () => void }).method_1712 = () => {
        method_8039();
        const var1 = var4.method_1336();
        if (!(var1 as { method_1901: () => unknown }).method_1901()) {
            const var2 = (var4.method_1814() as { method_2376: () => unknown }).method_2376();
            (var2 as { method_1022: (arg0: unknown) => void }).method_1022(var1);
            var4.method_1810(var2);
        }
        if ((var1 as { method_2196: () => number }).method_2196() === -1) {
            method_8034();
        }
        for (let var3_2 = 0; var3_2 < var9.length; var3_2++) {
            if (var9[var3_2] === undefined) {
                continue;
            }
            if (var9[var3_2]!.renderModel === null) {
                const var4_2 = var5.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, var9[var3_2]!.field_1637);
                if (var4_2 === null) {
                    continue;
                }
                var9[var3_2]!.renderModel = (
                    var4_2 as typeof var4_2 & {
                        method_3447: (
                            arg0: unknown,
                            arg1: unknown
                        ) => {
                            method_90: () => void;
                            method_976: () => unknown;
                            method_991: () => unknown;
                            method_992: () => unknown;
                            method_91: () => void;
                        } | null;
                    }
                ).method_3447(var5.field_129, var9[var3_2]!.field_1029);
                if (var9[var3_2]!.renderModel !== null) {
                    var9[var3_2]!.renderModel!.method_90();
                }
            }
        }
        if (var10 === undefined) {
            const var5_2 = var4.method_1814();
            field_6959.level = var4.method_1151();
            vec3.set(var4.getWorldPosition() as unknown[], field_6959.field_1638);
            const var6 = new Array<unknown>(PointLightConstants.field_658);
            const var7 = (var4.method_1814() as { method_1900: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1900(
                field_6959,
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

    (var4 as typeof var4 & { method_561: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_561 =
        (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            if (var11) {
                (
                    globalThis as typeof globalThis & { field_889: { method_600: (arg0: PointLightList | undefined) => void } }
                ).field_889.method_600(var10);
            }
            for (let var1 = var9.length - 1; var1 >= 0; var1--) {
                const var2 = var9[var1];
                if (var2 === undefined || var2!.renderModel === null) {
                    continue;
                }
                (
                    var2!.renderModel as {
                        method_90: () => void;
                        method_976: () => unknown;
                        method_991: () => unknown;
                        method_992: () => unknown;
                        method_91: () => void;
                    } & {
                        method_561: (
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
                ).method_561(arg0, arg3, arg1, var2!.field_2879, field_6956, undefined, false, arg4, undefined);
            }
            if (var11) {
                (globalThis as typeof globalThis & { field_889: { method_601: () => void } }).field_889.method_601();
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
                globalThis as typeof globalThis & { field_889: { method_600: (arg0: PointLightList | undefined) => void } }
            ).field_889.method_600(var10);
        }
        for (let var1 = var9.length - 1; var1 >= 0; var1--) {
            const var2 = var9[var1];
            if (var2 === undefined || var2!.renderModel === null) {
                continue;
            }
            (
                var2!.renderModel as {
                    method_90: () => void;
                    method_976: () => unknown;
                    method_991: () => unknown;
                    method_992: () => unknown;
                    method_91: () => void;
                } & {
                    method_485: (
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
            ).method_485(arg2, arg0, var2!.field_2879, field_6956, undefined, false, arg3, undefined);
        }
        if (var11) {
            (globalThis as typeof globalThis & { field_889: { method_601: () => void } }).field_889.method_601();
        }
    };

    var4.method_1736 = function method_5383(arg0: unknown, arg1: Float32Array | number[], arg2: unknown, arg3: unknown, arg4: unknown) {
        let var1: number;
        let var2: number;

        const var3 = EffectManager.method_753();
        const var4_2 = var3!.method_379(EffectId.field_742);
        if (var4.method_1831(arg0)) {
            const var5_2 = var4.method_1336();
            if ((var5_2 as { method_2196: () => number }).method_2196() === -1) {
                var4.method_1833(false);
                return;
            }
            if ((var4.method_1814() as { method_1324: () => unknown }).method_1324()) {
                var4.method_1833(false);
                return;
            }
            mat4.method_338(arg1, field_6956);
            let var6 = false;
            let var7 = true;
            for (let var8 = var9.length - 1; var8 >= 0; var8--) {
                const var9_2 = var9[var8];
                if (var9_2 === undefined) {
                    continue;
                }
                if (var9_2!.renderModel !== null) {
                    let var10_2: ObjType | undefined = undefined;
                    if (var9_2!.field_2879 === null) {
                        let var11 = false;
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, var9_2!.field_1637) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var11 = var10_2!.method_3434();
                        }

                        if (var11) {
                            var1 = 0.5 + Math.random();
                            var2 = 0.5 + Math.random();
                        } else {
                            var1 = var2 = 1;
                        }
                        const var12 = mat4.create(arg1);
                        field_6954[0] = Math.floor(var1 * (MapConstants.field_1418 / 2));
                        field_6954[2] = Math.floor(var2 * (MapConstants.field_1418 / 2));
                        field_6954[1] = var4.method_1840(field_6954[0], field_6954[2], true);
                        mat4.translate(var12, field_6954);
                        if (var11) {
                            mat4.method_345(var12, Math.random() * 2 * Math.PI - Math.PI);
                        }
                        if (!(var4.method_1814() as { method_1330: () => { method_3929: (arg0: number, arg1: unknown, arg2: Float32Array<ArrayBuffer>, arg3: boolean) => unknown; }; }).method_1330().method_3929(var4.method_1838(), var9_2!.renderModel.method_976(), var12, true)) {
                            var4.method_1833(false);
                            return;
                        }
                        var9_2!.field_2879 = var12;
                    }
                    var9_2!.field_2879[13] = var4.method_1841(
                        var9_2!.field_2879[12] % MapConstants.field_1418,
                        var9_2!.field_2879[14] % MapConstants.field_1418,
                        true
                    );
                    var6 = true;
                    if (var9_2!.field_4172 === undefined) {
                        if (var10_2 === undefined) {
                            var10_2 = var5.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, var9_2!.field_1637) as
                                ObjType | undefined;
                        }
                        if (var10_2 !== null) {
                            var9_2!.field_4172 = var10_2!.method_1878();
                        }
                    }
                    if (var4_2 && !var9_2!.field_4172) {
                        var7 = false;
                    }
                }
            }
            if (!var6) {
                var4.method_1833(false);
                return;
            }
            const var13 = var4.method_1824();
            if (var13 !== undefined) {
                field_6957.method_380();
                for (let var14 = 0; var14 < var9.length; var14++) {
                    if (var9[var14] !== undefined && var9[var14]!.renderModel !== null) {
                        (field_6958 as { method_926: (arg0: unknown) => void }).method_926(var9[var14]!.renderModel!.method_976());
                        field_6958.transform(var9[var14]!.field_2879);
                        (field_6957 as { method_928: (arg0: unknown) => void }).method_928(field_6958);
                    }
                }
                const var15 = (var4.method_1814() as { method_1905: () => unknown }).method_1905();
                const var16 = (
                    field_6957 as { method_941(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null): unknown }
                ).method_941(arg3, arg2, (var15 as { width: unknown }).width, (var15 as { height: unknown }).height, var13);
                (var4.method_1827 as ((arg0: typeof var16) => void) & typeof var4.method_1827)(var16);
                if (var16) {
                    (var4.method_1814() as { method_1906: (arg0: Entity) => void }).method_1906(var4);
                }
            }
            var4.method_1830();
            var4.method_1833(true);
            var4.method_1835(var7);
            if (!var7) {
                return;
            }
        } else if (!var4.method_1832()) {
            return;
        }

        if (ReflectionManager.method_910() && !this.method_1836()) {
            var4.method_1835(false);
            return;
        }
        const var17 = var3!.method_557(EffectId.field_741);
        const var18 = var10 !== undefined && !var4_2 && var17.isEnabled();
        if (var18) {
            const var19 = var10!.getRecents();
            for (let var20 = 0; var20 < var19.length; var20++) {
                const var21 = var19[var20];
                if (var21 !== undefined) {
                    (var21 as typeof var21 & { method_356: (arg0: unknown, arg1: boolean) => void }).method_356(arg4, false);
                }
            }
        }
    };

    var4.method_1830 = (): void => {
        let var1 = 0;
        for (let var2 = 0; var2 < var9.length; var2++) {
            if (var9[var2] === undefined) {
                continue;
            }
            if (var9[var2]!.renderModel !== null) {
                if (var9[var2]!.renderModel!.method_991()) {
                    var1 |= DrawableSortFlags.field_1998;
                }
                if (var9[var2]!.renderModel!.method_992()) {
                    var1 |= DrawableSortFlags.field_1996;
                }
            }
        }
        var4.method_1829(var1);
    };

    (var4 as typeof var4 & { method_93: () => void }).method_93 = (): void => {
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_8037(undefined, var1_2);
        }
        (var4.method_1336() as { method_2192: () => void }).method_2192();
    };

    (var4 as typeof var4 & { method_4007: () => boolean }).method_4007 = (): boolean => var8.length === 0;

    var4.toString = (): string => {
        let var1 = '{serverLocationFine:' + var6.toString() + ', sorted:' + var7 + ', allObjs:[\n';
        for (let var2 = 0; var2 < var8.length; var2++) {
            var1 += '	{objTypeID:' + var8[var2].field_1637 + ', count:' + var8[var2].field_1029 + '}\n';
        }
        var1 += '], displayObjs:[';
        for (let var3 = 0; var3 < var9.length; var3++) {
            if (var9[var3] === undefined) {
                continue;
            }
            var1 += '	{objTypeID:' + var9[var3]!.field_1637 + '}\n';
        }
        var1 += ']}\n';
        return var1;
    };

    const method_8035 = (arg0: ObjType, arg1: number): number => {
        let var1 = arg0.method_3430();
        if (arg0.method_2285() === 1) {
            var1 *= arg1 + 1;
        }
        return var1;
    };

    const method_8036 = (
        arg0: {
            // 855 obf: bootstrap._te
            field_1637: unknown;
            // 855 obf: bootstrap._hcl
            field_1029: number;
        },
        arg1: {
            // 855 obf: bootstrap._te
            field_1637: unknown;
            // 855 obf: bootstrap._hcl
            field_1029: number;
        }
    ): number => {
        const var1 = var5.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, arg0.field_1637);
        const var2 = var5.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, arg1.field_1637);
        if (var1 === null && var2 !== null) {
            return 1;
        }
        if (var1 !== null && var2 === null) {
            return -1;
        }
        if (var1 === null && var2 === null) {
            return 0;
        }
        return method_8035(var2 as ObjType, arg1.field_1029) - method_8035(var1 as ObjType, arg0.field_1029);
    };

    method_8037 = (
        arg0:
            | {
                  renderModel: ModelRT7 | null;
                  field_1637: number;
                  field_1029: unknown;
                  field_2879: Float32Array;
                  field_4172: unknown;
              }
            | null
            | undefined,
        arg1: number
    ): void => {
        if (var9[arg1] !== undefined && var9[arg1]!.renderModel !== null) {
            var9[arg1]!.renderModel.method_91();
            var9[arg1]!.renderModel = null;
        }
        var9[arg1] = arg0;
    };

    method_8038 = () => {
        if (var4.method_1814() === null) {
            return;
        }
        for (let var1_2 = 0; var1_2 < var9.length; var1_2++) {
            method_8037(undefined, var1_2);
        }
        let var2 = -1;
        let var3 = -1;
        let var4_2: { field_1637: number; field_1029: unknown; renderModel: null; field_2879: null } | null = null;
        for (let var5 = 0; var5 < var8.length; var5++) {
            const var6 = var8[var5];
            const var7 = var6.field_1637;
            if (var2 === -1) {
                var2 = var7;
                (method_8037 as ((arg0: typeof var6, arg1: number) => void) & typeof method_8037)(var6, 0);
                continue;
            }
            if (var3 === -1 && var7 !== var2) {
                var3 = var7;
                (method_8037 as ((arg0: typeof var6, arg1: number) => void) & typeof method_8037)(var6, 1);
                continue;
            }
            if (var7 !== var2 && var7 !== var3) {
                var4_2 = var6;
            }
        }
        if (var4_2 !== null) {
            (method_8037 as ((arg0: typeof var4_2, arg1: number) => void) & typeof method_8037)(var4_2, 2);
        }
    };

    method_8039 = (): void => {
        if (!var7) {
            (
                var8.sort as ((
                    arg0: typeof method_8036
                ) => { field_1637: number; field_1029: unknown; renderModel: null; field_2879: null }[]) &
                    typeof var8.sort
            )(method_8036);
            if (var5.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, var8[var8.length - 1].field_1637) !== null) {
                var7 = true;
            }
            method_8038();
        }
    };

    var4.method_229 = (arg0: Float32Array): void => {
        (var4.method_1336() as { method_343: (arg0: Float32Array) => void }).method_343(arg0);
    };
    const var16 = var4.method_229;
    return var4;
};
