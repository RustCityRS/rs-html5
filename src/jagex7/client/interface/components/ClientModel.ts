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

// 855 obf: bootstrap.lm.h
const field_5943 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 855 obf: bootstrap.lm.g
const field_5944 = vec3.create();
// 855 obf: bootstrap.lm.a
const field_5945 = new ViewCamera();
// 855 obf: bootstrap.lm.e
const field_5946 = mat3_.method_316();
// 855 obf: bootstrap.lm.i
const field_5947 = mat4.create();
// 855 obf: bootstrap.lm.c
const field_5948 = mat4.method_316();
// 855 obf: bootstrap.lm.b
let field_5949: EffectState | undefined = undefined;
// 855 obf: bootstrap.lm
export class ClientModel extends IfModel {
    // 855 obf: bootstrap.lm.<init>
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

    // 855 obf: bootstrap.lm._dxp
    method_2900(
        arg0: {
            // 855 obf: bootstrap._bi
            field_129: unknown;
            // 855 obf: bootstrap._bj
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
            if (field_5949 === undefined) {
                field_5949 = (
                    EffectState as ((arg0: {
                        // 855 obf: bootstrap._bi
                        field_129: unknown;
                        // 855 obf: bootstrap._bj
                        js5ResourceProvider: unknown;
                    }) => EffectState) &
                        typeof EffectState
                )({
                    field_129: arg0.field_129,
                    js5ResourceProvider: arg0.js5ResourceProvider
                });
                (field_5949.method_604 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_604)([0, 0, 0, 0], 0);
            }
            (field_5949.method_605 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_605)(
                [arg1 * arg4[0], arg1 * arg4[1], arg1 * arg4[2]],
                0
            );
            (field_5949.method_606 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_606)(
                [arg2 * arg4[0], arg2 * arg4[1], arg2 * arg4[2]],
                0
            );
            (field_5949.method_607 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_607)(
                [arg3 * arg4[0], arg3 * arg4[1], arg3 * arg4[2]],
                0
            );
            (field_5949.method_608 as ((arg0: typeof arg5, arg1: number) => void) & typeof field_5949.method_608)(arg5, 0);
        }
    }

    // 855 obf: bootstrap.lm._dxr
    method_2901(): void {
        field_5949 = undefined;
    }

    // 855 obf: bootstrap.lm._dxt
    override drawComponent(
        this: ClientModel,
        arg0: {
            // 855 obf: bootstrap._owy
            method_2897: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 855 obf: bootstrap._oxa
            method_2898: () => { width: number; height: number; field_147: number; field_145: unknown; texture: unknown };
        },
        arg1: {
            // 855 obf: bootstrap._bi
            field_129: {
                field_1102: number;
                field_1100: number;
                field_1103: number;
                field_1101: number;
                field_1107: {
                    method_485: () => void;
                    method_473: (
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
                method_430: () => void;
                method_555: () => void;
                method_429: () => void;
            };
            // 855 obf: bootstrap._bj
            js5ResourceProvider: unknown;

            // 855 obf: bootstrap._cka
            method_1149: () =>
                { method_1150: () => { method_2286: () => unknown }; method_1153: () => number } | { method_1150: () => unknown };

            // 855 obf: bootstrap._cke
            method_2899: (arg0: number) => unknown;
            // 855 obf: bootstrap._cmw
            field_1583: typeof PlayerList;
            // 855 obf: bootstrap._ckr
            field_2016: unknown;
            // 855 obf: bootstrap._ckz
            field_3125: unknown;
            // 855 obf: bootstrap._bwq
            field_1322: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1:
            | {
                  // 855 obf: bootstrap._wmj
                  method_1166: () => string;

                  // 855 obf: bootstrap._vnc
                  method_2286: () => unknown;
              }
            | undefined = undefined;

        {
            if (field_5949 === undefined) {
                field_5949 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                    field_129: arg1.field_129,
                    js5ResourceProvider: arg1.js5ResourceProvider
                });
                (field_5949.method_604 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_604)([0, 0, 0, 0], 0);
                (field_5949.method_605 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_605)([1, 1, 1], 0);
                (field_5949.method_606 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_606)([1, 1, 1], 0);
                (field_5949.method_608 as ((arg0: number[], arg1: number) => void) & typeof field_5949.method_608)([-50, 10, -50], 0);
            }
            let var2 = undefined;
            const var3 = arg1.method_1149();
            if (var3 !== undefined) {
                const var4 = var3.method_1150();
                if (var4 !== undefined) {
                    var2 = (var4 as typeof var4 & { method_2286: () => unknown }).method_2286();
                }
            }
            const var5 = this.method_743();
            if (var5 === ComponentModelType.field_3093 || var5 === ComponentModelType.field_3092 || var5 === ComponentModelType.field_3095) {
                if (this.method_2850() === -1) {
                    var1 = arg1.method_1149().method_1150() as
                        | {
                              // 855 obf: bootstrap._wmj
                              method_1166: () => string;

                              // 855 obf: bootstrap._vnc
                              method_2286: () => unknown;
                          }
                        | undefined;
                } else if (this.method_2850() < -1) {
                    var1 = arg1.method_2899(this.method_2850()) as
                        | {
                              // 855 obf: bootstrap._wmj
                              method_1166: () => string;

                              // 855 obf: bootstrap._vnc
                              method_2286: () => unknown;
                          }
                        | undefined;
                } else {
                    var1 = arg1.field_1583.method_1150(this.method_2850()) as
                        | {
                              // 855 obf: bootstrap._wmj
                              method_1166: () => string;

                              // 855 obf: bootstrap._vnc
                              method_2286: () => unknown;
                          }
                        | undefined;
                    if (var3 === undefined || (this.method_2850() !== (var3 as typeof var3 & { method_1153: () => number }).method_1153() && StringTools.method_1514(var1!.method_1166()) !== this.method_2852())) {
                        return;
                    }
                }

                if (var1 === undefined || var1 === null) {
                    return;
                }
                var2 = var1.method_2286();
            }
            const var6 = (
                this.method_2270 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                    typeof this.method_2270
            )(arg1.field_129, arg1.field_2016, arg1.field_3125, var1, arg1.field_1322.method_2287());
            if (var6 === null || var6 === undefined) {
                return;
            }
            let var7 = 0;
            if (this.method_1259() !== -1) {
                var7 = +(var6 as typeof var6 & { method_976: () => { method_924: () => number[] } }).method_976().method_924()[1] >> 1;
            }
            let var8 = 512;
            let var9 = 512;
            if (this.method_2859() > 0) {
                var8 = (this.getCurrentWidth() << 9) / this.method_2859();
            }
            if (this.method_2861() > 0) {
                var9 = (this.getCurrentHeight() << 9) / this.method_2861();
            }
            const var10 = arg1.field_129.field_1102 - arg1.field_129.field_1100;
            const var11 = arg1.field_129.field_1103 - arg1.field_129.field_1101;
            let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_129.field_1100;
            let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_129.field_1101;
            const var14 = this.method_2857();
            if (!this.method_2876()) {
                var12 += (var14[0] * var8) >> 9;
                var13 += (var14[1] * var9) >> 9;
            }
            let var15 = this.method_2855();
            if (!this.method_2876()) {
                var15 <<= MapConstants.field_1419;
            }
            arg1.field_129.field_1107.method_485();
            arg1.field_129.method_430();
            arg0.method_2897(var10, var11, field_5949);
            if (this.method_2865()) {
                arg1.field_129.method_555();
            }
            const var16 = this.method_2854();
            if (this.method_2876()) {
                mat4.translate(field_5948, var14, field_5947);
                mat4.method_344(field_5947, AngleConversion.method_311(var16[0]));
                mat4.method_345(field_5947, AngleConversion.method_311(var16[1]));
                mat4.method_346(field_5947, AngleConversion.method_311(var16[2]));
            } else {
                const var17 = this.method_2881();
                const var18 = var17[1] << MapConstants.field_1419;
                field_5944[0] = var17[0] << MapConstants.field_1419;
                field_5944[1] = -(var18 + var7);
                field_5944[2] = var18;
                mat4.method_344(field_5948, -AngleConversion.method_312(var16[0]), field_5947);
                mat4.translate(field_5947, field_5944);
                mat4.method_345(field_5947, AngleConversion.method_312(var16[1]));
                mat4.method_346(field_5947, AngleConversion.method_312(var16[2]));
                field_5947[14] += var15;
            }
            const var19 = AABB((var6 as typeof var6 & { method_976: () => Float32Array<ArrayBufferLike> }).method_976());
            var19.transform(field_5947);
            let var20 = (var19 as { method_923: () => Float32Array }).method_923()[2];
            let var21 = (var19 as { method_924: () => Float32Array }).method_924()[2];
            var21 += this.method_2855();
            var20 -= this.method_2855();
            if (this.method_2863()) {
                mat4.method_353(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_5943.projectionMatrix);
            } else {
                mat4.method_352(var12, var13, var8, var9, var20, var21, var10, var11, field_5943.projectionMatrix);
            }
            field_5945.getViewMatrix(field_5943.viewMatrix);
            field_5945.method_1512(field_5943.field_1886);
            field_5943.method_1626();
            (
                (var6 as typeof var6 & { method_485: unknown }).method_485 as (
                    arg0: unknown,
                    arg1: typeof field_5943,
                    arg2: typeof field_5947,
                    arg3: typeof field_5946,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: undefined
                ) => boolean | undefined
            )(
                arg1.field_1322.method_2287(),
                field_5943,
                field_5947,
                field_5946,
                this.method_1770(arg1.field_1322.method_2287()),
                false,
                undefined
            );
            this.method_1771(field_5947, field_5943);
            arg1.field_129.method_429();
            const var22 = arg0.method_2898();
            arg1.field_129.field_1107.method_473(
                arg1.field_129.field_1100,
                arg1.field_129.field_1101,
                var22.width,
                var22.height,
                0xffffffff,
                0,
                1 - var22.field_147,
                var22.field_145,
                1,
                var22.texture,
                false
            );
            arg1.field_129.field_1107.method_485();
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
