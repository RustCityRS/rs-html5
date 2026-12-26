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

// 822 obf: bootstrap.btb.h
const field_5918 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 822 obf: bootstrap.btb.e
const field_5919 = vec3.create();
// 822 obf: bootstrap.btb.a
const field_5920 = new ViewCamera();
// 822 obf: bootstrap.btb.d
const field_5921 = mat3_.method_225();
// 822 obf: bootstrap.btb.i
const field_5922 = mat4.create();
// 822 obf: bootstrap.btb.g
const field_5923 = mat4.method_225();
// 822 obf: bootstrap.btb.b
let field_5924: EffectState | undefined = undefined;
// 822 obf: bootstrap.btb
export class ClientModel extends IfModel {
    // 822 obf: bootstrap.btb.<init>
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

    // 822 obf: bootstrap.btb._eav
    method_2923(
        arg0: {
            // 822 obf: bootstrap._bi
            field_236: unknown;
            // 822 obf: bootstrap._bj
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
            if (field_5924 === undefined) {
                field_5924 = (
                    EffectState as ((arg0: {
                        // 822 obf: bootstrap._bi
                        field_236: unknown;
                        // 822 obf: bootstrap._bj
                        js5ResourceProvider: unknown;
                    }) => EffectState) &
                        typeof EffectState
                )({
                    field_236: arg0.field_236,
                    js5ResourceProvider: arg0.js5ResourceProvider
                });
                (field_5924.method_526 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_526)([0, 0, 0, 0], 0);
            }
            (field_5924.method_527 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_527)(
                [arg1 * arg4[0], arg1 * arg4[1], arg1 * arg4[2]],
                0
            );
            (field_5924.method_528 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_528)(
                [arg2 * arg4[0], arg2 * arg4[1], arg2 * arg4[2]],
                0
            );
            (field_5924.method_529 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_529)(
                [arg3 * arg4[0], arg3 * arg4[1], arg3 * arg4[2]],
                0
            );
            (field_5924.method_530 as ((arg0: typeof arg5, arg1: number) => void) & typeof field_5924.method_530)(arg5, 0);
        }
    }

    // 822 obf: bootstrap.btb._eax
    method_2924(): void {
        field_5924 = undefined;
    }

    // 822 obf: bootstrap.btb._eaz
    override method_20(
        this: ClientModel,
        arg0: {
            // 822 obf: bootstrap._ooy
            method_2920: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 822 obf: bootstrap._ooz
            method_2921: () => { width: number; height: number; field_537: number; field_536: unknown; texture: unknown };
        },
        arg1: {
            // 822 obf: bootstrap._bi
            field_236: {
                field_1280: number;
                field_1278: number;
                field_1281: number;
                field_1279: number;
                field_844: {
                    method_601: () => void;
                    method_760: (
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
                method_382: () => void;
                method_327: () => void;
                method_381: () => void;
            };
            // 822 obf: bootstrap._bj
            js5ResourceProvider: unknown;

            // 822 obf: bootstrap._cke
            method_1809: () =>
                { method_1608: () => { method_1837: () => unknown }; method_1737: () => number } | { method_1608: () => unknown };
            // 822 obf: bootstrap._cnc
            field_1592: typeof PlayerList;

            // 822 obf: bootstrap._cki
            method_2922: () => unknown;
            // 822 obf: bootstrap._ckv
            field_1503: unknown;
            // 822 obf: bootstrap._clc
            field_3246: unknown;
            // 822 obf: bootstrap._bwx
            field_1612: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1:
            | {
                  // 822 obf: bootstrap._vyx
                  method_1741: () => string;

                  // 822 obf: bootstrap._vas
                  method_1837: () => unknown;
              }
            | undefined = undefined;

        {
            if (field_5924 === undefined) {
                field_5924 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                    field_236: arg1.field_236,
                    js5ResourceProvider: arg1.js5ResourceProvider
                });
                (field_5924.method_526 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_526)([0, 0, 0, 0], 0);
                (field_5924.method_527 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_527)([1, 1, 1], 0);
                (field_5924.method_528 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_528)([1, 1, 1], 0);
                (field_5924.method_530 as ((arg0: number[], arg1: number) => void) & typeof field_5924.method_530)([-50, 10, -50], 0);
            }
            let var2 = undefined;
            const var3 = arg1.method_1809();
            if (var3 !== undefined) {
                const var4 = var3.method_1608();
                if (var4 !== undefined) {
                    var2 = (var4 as typeof var4 & { method_1837: () => unknown }).method_1837();
                }
            }
            const var5 = this.method_912();
            if (var5 === ComponentModelType.field_2924 || var5 === ComponentModelType.field_2923 || var5 === ComponentModelType.field_2926) {
                if (this.method_2867() === -1) {
                    var1 = arg1.method_1809().method_1608() as
                        | {
                              // 822 obf: bootstrap._vyx
                              method_1741: () => string;

                              // 822 obf: bootstrap._vas
                              method_1837: () => unknown;
                          }
                        | undefined;
                } else if (this.method_2867() === arg1.field_1592.field_3245) {
                    var1 = arg1.method_2922() as
                        | {
                              // 822 obf: bootstrap._vyx
                              method_1741: () => string;

                              // 822 obf: bootstrap._vas
                              method_1837: () => unknown;
                          }
                        | undefined;
                } else {
                    var1 = arg1.field_1592.method_1608(this.method_2867()) as
                        | {
                              // 822 obf: bootstrap._vyx
                              method_1741: () => string;

                              // 822 obf: bootstrap._vas
                              method_1837: () => unknown;
                          }
                        | undefined;
                }

                if (var1 === undefined || var1 === null || var3 === undefined || (this.method_2867() !== (var3 as typeof var3 & { method_1737: () => number }).method_1737() && this.method_2867() !== arg1.field_1592.field_3245 && StringTools.method_1428(var1.method_1741()) !== this.method_2869())) {
                    return;
                }
                var2 = var1.method_1837();
            }
            const var6 = (
                this.method_2452 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                    typeof this.method_2452
            )(arg1.field_236, arg1.field_1503, arg1.field_3246, var1, arg1.field_1612.method_1681());
            if (var6 === null || var6 === undefined) {
                return;
            }
            let var7 = 0;
            if (this.method_2857() !== -1) {
                var7 = +(var6 as typeof var6 & { method_939: () => { method_620: () => number[] } }).method_939().method_620()[1] >> 1;
            }
            let var8 = 512;
            let var9 = 512;
            if (this.method_2876() > 0) {
                var8 = (this.getCurrentWidth() << 9) / this.method_2876();
            }
            if (this.method_2878() > 0) {
                var9 = (this.getCurrentHeight() << 9) / this.method_2878();
            }
            const var10 = arg1.field_236.field_1280 - arg1.field_236.field_1278;
            const var11 = arg1.field_236.field_1281 - arg1.field_236.field_1279;
            let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_236.field_1278;
            let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_236.field_1279;
            const var14 = this.method_2874();
            if (!this.method_2893()) {
                var12 += (var14[0] * var8) >> 9;
                var13 += (var14[1] * var9) >> 9;
            }
            let var15 = this.method_2872();
            if (!this.method_2893()) {
                var15 <<= MapConstants.field_1134;
            }
            arg1.field_236.field_844.method_601();
            arg1.field_236.method_382();
            arg0.method_2920(var10, var11, field_5924);
            if (this.method_2882()) {
                arg1.field_236.method_327();
            }
            const var16 = this.method_2871();
            if (this.method_2893()) {
                mat4.translate(field_5923, var14, field_5922);
                mat4.method_252(field_5922, AngleConversion.method_1603(var16[0]));
                mat4.method_253(field_5922, AngleConversion.method_1603(var16[1]));
                mat4.method_254(field_5922, AngleConversion.method_1603(var16[2]));
            } else {
                const var17 = this.method_2903();
                const var18 = var17[1] << MapConstants.field_1134;
                field_5919[0] = var17[0] << MapConstants.field_1134;
                field_5919[1] = -(var18 + var7);
                field_5919[2] = var18;
                mat4.method_252(field_5923, -AngleConversion.method_1604(var16[0]), field_5922);
                mat4.translate(field_5922, field_5919);
                mat4.method_253(field_5922, AngleConversion.method_1604(var16[1]));
                mat4.method_254(field_5922, AngleConversion.method_1604(var16[2]));
                field_5922[14] += var15;
            }
            const var19 = AABB((var6 as typeof var6 & { method_939: () => Float32Array<ArrayBufferLike> }).method_939());
            var19.transform(field_5922);
            let var20 = (var19 as { method_619: () => Float32Array }).method_619()[2];
            let var21 = (var19 as { method_620: () => Float32Array }).method_620()[2];
            var21 += this.method_2872();
            var20 -= this.method_2872();
            if (this.method_2880()) {
                mat4.method_261(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_5918.projectionMatrix);
            } else {
                mat4.method_260(var12, var13, var8, var9, var20, var21, var10, var11, field_5918.projectionMatrix);
            }
            field_5920.getViewMatrix(field_5918.viewMatrix);
            field_5920.method_697(field_5918.field_962);
            field_5918.method_810();
            (
                (var6 as typeof var6 & { method_601: unknown }).method_601 as (
                    arg0: unknown,
                    arg1: typeof field_5918,
                    arg2: typeof field_5922,
                    arg3: typeof field_5921,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: undefined
                ) => boolean | undefined
            )(
                arg1.field_1612.method_1681(),
                field_5918,
                field_5922,
                field_5921,
                this.method_1558(arg1.field_1612.method_1681()),
                false,
                undefined
            );
            this.method_1559(field_5922, field_5918);
            arg1.field_236.method_381();
            const var22 = arg0.method_2921();
            arg1.field_236.field_844.method_760(
                arg1.field_236.field_1278,
                arg1.field_236.field_1279,
                var22.width,
                var22.height,
                0xffffffff,
                0,
                1 - var22.field_537,
                var22.field_536,
                1,
                var22.texture,
                false
            );
            arg1.field_236.field_844.method_601();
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
