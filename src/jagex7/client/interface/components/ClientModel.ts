import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { IfModel } from '../../../game/runetek5/config/iftype/components/IfModel';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import { ViewCamera } from '../../../graphics/view/ViewCamera';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AABB } from '../../../math/primitives/AABB';

// 854 obf: bootstrap.bzm.c
const field_6376 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 854 obf: bootstrap.bzm.g
const field_6377 = vec3.create();
// 854 obf: bootstrap.bzm.a
const field_6378 = new ViewCamera();
// 854 obf: bootstrap.bzm.d
const field_6379 = mat3_.method_22();
// 854 obf: bootstrap.bzm.i
const field_6380 = mat4.create();
// 854 obf: bootstrap.bzm.h
const field_6381 = mat4.method_22();
// 854 obf: bootstrap.bzm.b
let field_6382: EffectState | undefined = undefined;
// 854 obf: bootstrap.bzm
export class ClientModel extends IfModel {
    // 854 obf: bootstrap.bzm.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) {
        super(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
    }

    // 854 obf: bootstrap.bzm._dyf
    method_3180(
        arg0: {
            // 854 obf: bootstrap._bi
            field_261: unknown;
            // 854 obf: bootstrap._bj
            js5ResourceProvider: unknown;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number[],
        arg5: unknown,
        arg6?: unknown
    ): void {
        {
            if (field_6382 === undefined) {
                field_6382 = (
                    EffectState as ((arg0: {
                        // 854 obf: bootstrap._bi
                        field_261: unknown;
                        // 854 obf: bootstrap._bj
                        js5ResourceProvider: unknown;
                    }) => EffectState) &
                        typeof EffectState
                )({
                    field_261: arg0.field_261,
                    js5ResourceProvider: arg0.js5ResourceProvider
                });
                (field_6382.method_688 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_688)([0, 0, 0, 0], 0);
            }
            (field_6382.method_689 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_689)(
                [arg1 * arg4[0], arg1 * arg4[1], arg1 * arg4[2]],
                0
            );
            (field_6382.method_690 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_690)(
                [arg2 * arg4[0], arg2 * arg4[1], arg2 * arg4[2]],
                0
            );
            (field_6382.method_691 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_691)(
                [arg3 * arg4[0], arg3 * arg4[1], arg3 * arg4[2]],
                0
            );
            (field_6382.method_692 as ((arg0: typeof arg5, arg1: number) => void) & typeof field_6382.method_692)(arg5, 0);
        }
    }

    // 854 obf: bootstrap.bzm._dyh
    method_3181(): void {
        field_6382 = undefined;
    }

    // 854 obf: bootstrap.bzm._dyi
    override drawComponent(
        this: ClientModel,
        arg0: {
            // 854 obf: bootstrap._ovv
            method_3507: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 854 obf: bootstrap._ovw
            method_3508: () => { width: number; height: number; field_573: number; field_572: unknown; texture: unknown };
        },
        arg1: {
            // 854 obf: bootstrap._bi
            field_261: {
                field_1364: number;
                field_1362: number;
                field_1365: number;
                field_1363: number;
                field_1369: {
                    method_755: () => void;
                    method_1248: (
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: unknown,
                        arg8: number,
                        arg9: unknown,
                        arg10: boolean
                    ) => void;
                };
                method_325: () => void;
                method_606: () => void;
                method_324: () => void;
            };
            // 854 obf: bootstrap._bj
            js5ResourceProvider: unknown;

            // 854 obf: bootstrap._ckq
            method_2311: () =>
                { method_2315: () => { method_3098: () => unknown }; method_2312: () => number } | { method_2315: () => unknown };

            // 854 obf: bootstrap._ckt
            method_3509: (arg0: number) => unknown;
            // 854 obf: bootstrap._cns
            field_2342: typeof PlayerList;
            // 854 obf: bootstrap._cli
            field_1679: unknown;
            // 854 obf: bootstrap._cls
            field_3416: unknown;
            // 854 obf: bootstrap._bwz
            field_2329: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1:
            | {
                  // 854 obf: bootstrap._wmw
                  method_2331: () => string;

                  // 854 obf: bootstrap._vnp
                  method_3098: () => unknown;
              }
            | undefined = undefined;

        {
            if (field_6382 === undefined) {
                field_6382 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                    field_261: arg1.field_261,
                    js5ResourceProvider: arg1.js5ResourceProvider
                });
                (field_6382.method_688 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_688)([0, 0, 0, 0], 0);
                (field_6382.method_689 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_689)([1, 1, 1], 0);
                (field_6382.method_690 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_690)([1, 1, 1], 0);
                (field_6382.method_692 as ((arg0: number[], arg1: number) => void) & typeof field_6382.method_692)([-50, 10, -50], 0);
            }
            let var2 = undefined;
            const var3 = arg1.method_2311();
            if (var3 !== undefined) {
                const var4 = var3.method_2315();
                if (var4 !== undefined) {
                    var2 = (var4 as typeof var4 & { method_3098: () => unknown }).method_3098();
                }
            }
            const var5 = this.method_870();
            if (var5 === ComponentModelType.field_1898 || var5 === ComponentModelType.field_1897 || var5 === ComponentModelType.field_1900) {
                if (this.method_3103() === -1) {
                    var1 = arg1.method_2311().method_2315() as
                        | {
                              // 854 obf: bootstrap._wmw
                              method_2331: () => string;

                              // 854 obf: bootstrap._vnp
                              method_3098: () => unknown;
                          }
                        | undefined;
                } else if (this.method_3103() < -1) {
                    var1 = arg1.method_3509(this.method_3103()) as
                        | {
                              // 854 obf: bootstrap._wmw
                              method_2331: () => string;

                              // 854 obf: bootstrap._vnp
                              method_3098: () => unknown;
                          }
                        | undefined;
                } else {
                    var1 = arg1.field_2342.method_2315(this.method_3103()) as
                        | {
                              // 854 obf: bootstrap._wmw
                              method_2331: () => string;

                              // 854 obf: bootstrap._vnp
                              method_3098: () => unknown;
                          }
                        | undefined;
                    if (var3 === undefined || (this.method_3103() !== (var3 as typeof var3 & { method_2312: () => number }).method_2312() && StringTools.method_991(var1!.method_2331()) !== this.method_3105())) {
                        return;
                    }
                }

                if (var1 === undefined || var1 === null) {
                    return;
                }
                var2 = var1.method_3098();
            }
            const var6 = (
                this.method_2067 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                    typeof this.method_2067
            )(arg1.field_261, arg1.field_1679, arg1.field_3416, var1, arg1.field_2329.method_2107());
            if (var6 === null || var6 === undefined) {
                return;
            }
            let var7 = 0;
            if (this.method_2693() !== -1) {
                var7 = +(var6 as typeof var6 & { method_89: () => { method_60: () => number[] } }).method_89().method_60()[1] >> 1;
            }
            let var8 = 512;
            let var9 = 512;
            if (this.method_3112() > 0) {
                var8 = (this.getCurrentWidth() << 9) / this.method_3112();
            }
            if (this.method_3114() > 0) {
                var9 = (this.getCurrentHeight() << 9) / this.method_3114();
            }
            const var10 = arg1.field_261.field_1364 - arg1.field_261.field_1362;
            const var11 = arg1.field_261.field_1365 - arg1.field_261.field_1363;
            let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_261.field_1362;
            let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_261.field_1363;
            const var14 = this.method_3110();
            if (!this.method_3129()) {
                var12 += (var14[0] * var8) >> 9;
                var13 += (var14[1] * var9) >> 9;
            }
            let var15 = this.method_3108();
            if (!this.method_3129()) {
                var15 <<= MapConstants.field_983;
            }
            arg1.field_261.field_1369.method_755();
            arg1.field_261.method_325();
            arg0.method_3507(var10, var11, field_6382);
            if (this.method_3118()) {
                arg1.field_261.method_606();
            }
            const var16 = this.method_3107();
            if (this.method_3129()) {
                mat4.translate(field_6381, var14, field_6380);
                mat4.method_49(field_6380, AngleConversion.method_1848(var16[0]));
                mat4.method_50(field_6380, AngleConversion.method_1848(var16[1]));
                mat4.method_51(field_6380, AngleConversion.method_1848(var16[2]));
            } else {
                const var17 = this.method_3134();
                const var18 = var17[1] << MapConstants.field_983;
                field_6377[0] = var17[0] << MapConstants.field_983;
                field_6377[1] = -(var18 + var7);
                field_6377[2] = var18;
                mat4.method_49(field_6381, -AngleConversion.method_1849(var16[0]), field_6380);
                mat4.translate(field_6380, field_6377);
                mat4.method_50(field_6380, AngleConversion.method_1849(var16[1]));
                mat4.method_51(field_6380, AngleConversion.method_1849(var16[2]));
                field_6380[14] += var15;
            }
            const var19 = AABB((var6 as typeof var6 & { method_89: () => Float32Array<ArrayBufferLike> }).method_89());
            var19.transform(field_6380);
            let var20 = (var19 as { method_59: () => Float32Array }).method_59()[2];
            let var21 = (var19 as { method_60: () => Float32Array }).method_60()[2];
            var21 += this.method_3108();
            var20 -= this.method_3108();
            if (this.method_3116()) {
                mat4.method_58(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_6376.projectionMatrix);
            } else {
                mat4.method_57(var12, var13, var8, var9, var20, var21, var10, var11, field_6376.projectionMatrix);
            }
            field_6378.getViewMatrix(field_6376.viewMatrix);
            field_6378.method_1238(field_6376.field_1396);
            field_6376.method_1347();
            (
                (var6 as typeof var6 & { method_755: unknown }).method_755 as (
                    arg0: unknown,
                    arg1: typeof field_6376,
                    arg2: typeof field_6380,
                    arg3: typeof field_6379,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: undefined
                ) => boolean | undefined
            )(
                arg1.field_2329.method_2107(),
                field_6376,
                field_6380,
                field_6379,
                this.method_1658(arg1.field_2329.method_2107()),
                false,
                undefined
            );
            this.method_1659(field_6380, field_6376);
            arg1.field_261.method_324();
            const var22 = arg0.method_3508();
            arg1.field_261.field_1369.method_1248(
                arg1.field_261.field_1362,
                arg1.field_261.field_1363,
                var22.width,
                var22.height,
                0xffffffff,
                0,
                1 - var22.field_573,
                var22.field_572,
                1,
                var22.texture,
                false
            );
            arg1.field_261.field_1369.method_755();
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
