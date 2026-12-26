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

// 831 obf: bootstrap.tp.d
const field_6121 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 831 obf: bootstrap.tp.h
const field_6122 = vec3.create();
// 831 obf: bootstrap.tp.b
const field_6123 = new ViewCamera();
// 831 obf: bootstrap.tp.a
const field_6124 = mat3_.method_168();
// 831 obf: bootstrap.tp.i
const field_6125 = mat4.create();
// 831 obf: bootstrap.tp.e
const field_6126 = mat4.method_168();
// 831 obf: bootstrap.tp.c
let field_6127: EffectState | undefined = undefined;
// 831 obf: bootstrap.tp
export class ClientModel extends IfModel {
    // 831 obf: bootstrap.tp.<init>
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

    // 831 obf: bootstrap.tp._eba
    method_2933(
        arg0: {
            // 831 obf: bootstrap._bh
            field_936: unknown;
            // 831 obf: bootstrap._bi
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
            if (field_6127 === undefined) {
                field_6127 = (
                    EffectState as ((arg0: {
                        // 831 obf: bootstrap._bh
                        field_936: unknown;
                        // 831 obf: bootstrap._bi
                        js5ResourceProvider: unknown;
                    }) => EffectState) &
                        typeof EffectState
                )({
                    field_936: arg0.field_936,
                    js5ResourceProvider: arg0.js5ResourceProvider
                });
                (field_6127.method_585 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_585)([0, 0, 0, 0], 0);
            }
            (field_6127.method_586 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_586)(
                [arg1 * arg4[0], arg1 * arg4[1], arg1 * arg4[2]],
                0
            );
            (field_6127.method_587 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_587)(
                [arg2 * arg4[0], arg2 * arg4[1], arg2 * arg4[2]],
                0
            );
            (field_6127.method_588 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_588)(
                [arg3 * arg4[0], arg3 * arg4[1], arg3 * arg4[2]],
                0
            );
            (field_6127.method_589 as ((arg0: typeof arg5, arg1: number) => void) & typeof field_6127.method_589)(arg5, 0);
        }
    }

    // 831 obf: bootstrap.tp._ebb
    method_2934(): void {
        field_6127 = undefined;
    }

    // 831 obf: bootstrap.tp._ebc
    override method_2307(
        this: ClientModel,
        arg0: {
            // 831 obf: bootstrap._owg
            method_2931: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 831 obf: bootstrap._owi
            method_2932: () => { width: number; height: number; field_1097: number; field_1096: unknown; texture: unknown };
        },
        arg1: {
            // 831 obf: bootstrap._bh
            field_936: {
                field_1538: number;
                field_1536: number;
                field_1539: number;
                field_1537: number;
                field_1543: {
                    method_844: () => void;
                    method_1067: (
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
                method_479: () => void;
                method_564: () => void;
                method_478: () => void;
            };
            // 831 obf: bootstrap._bi
            js5ResourceProvider: unknown;

            // 831 obf: bootstrap._clb
            method_1810: () =>
                { method_1690: () => { method_1852: () => unknown }; method_1734: () => number } | { method_1690: () => unknown };
            // 831 obf: bootstrap._cnv
            field_2178: typeof PlayerList;

            // 831 obf: bootstrap._cld
            method_1895: () => unknown;
            // 831 obf: bootstrap._clp
            field_1973: unknown;
            // 831 obf: bootstrap._cly
            field_3502: unknown;
            // 831 obf: bootstrap._bxs
            field_2119: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1:
            | {
                  // 831 obf: bootstrap._wjc
                  method_1742: () => string;

                  // 831 obf: bootstrap._vky
                  method_1852: () => unknown;
              }
            | undefined = undefined;

        {
            if (field_6127 === undefined) {
                field_6127 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                    field_936: arg1.field_936,
                    js5ResourceProvider: arg1.js5ResourceProvider
                });
                (field_6127.method_585 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_585)([0, 0, 0, 0], 0);
                (field_6127.method_586 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_586)([1, 1, 1], 0);
                (field_6127.method_587 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_587)([1, 1, 1], 0);
                (field_6127.method_589 as ((arg0: number[], arg1: number) => void) & typeof field_6127.method_589)([-50, 10, -50], 0);
            }
            let var2 = undefined;
            const var3 = arg1.method_1810();
            if (var3 !== undefined) {
                const var4 = var3.method_1690();
                if (var4 !== undefined) {
                    var2 = (var4 as typeof var4 & { method_1852: () => unknown }).method_1852();
                }
            }
            const var5 = this.method_323();
            if (var5 === ComponentModelType.field_3470 || var5 === ComponentModelType.field_3469 || var5 === ComponentModelType.field_3472) {
                if (this.method_2884() === -1) {
                    var1 = arg1.method_1810().method_1690() as
                        | {
                              // 831 obf: bootstrap._wjc
                              method_1742: () => string;

                              // 831 obf: bootstrap._vky
                              method_1852: () => unknown;
                          }
                        | undefined;
                } else if (this.method_2884() === arg1.field_2178.field_2330) {
                    var1 = arg1.method_1895() as
                        | {
                              // 831 obf: bootstrap._wjc
                              method_1742: () => string;

                              // 831 obf: bootstrap._vky
                              method_1852: () => unknown;
                          }
                        | undefined;
                } else {
                    var1 = arg1.field_2178.method_1690(this.method_2884()) as
                        | {
                              // 831 obf: bootstrap._wjc
                              method_1742: () => string;

                              // 831 obf: bootstrap._vky
                              method_1852: () => unknown;
                          }
                        | undefined;
                }

                if (var1 === undefined || var1 === null || var3 === undefined || (this.method_2884() !== (var3 as typeof var3 & { method_1734: () => number }).method_1734() && this.method_2884() !== arg1.field_2178.field_2330 && StringTools.method_44(var1.method_1742()) !== this.method_2886())) {
                    return;
                }
                var2 = var1.method_1852();
            }
            const var6 = (
                this.method_2552 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                    typeof this.method_2552
            )(arg1.field_936, arg1.field_1973, arg1.field_3502, var1, arg1.field_2119.method_1607());
            if (var6 === null || var6 === undefined) {
                return;
            }
            let var7 = 0;
            if (this.method_2303() !== -1) {
                var7 = +(var6 as typeof var6 & { method_1024: () => { method_990: () => number[] } }).method_1024().method_990()[1] >> 1;
            }
            let var8 = 512;
            let var9 = 512;
            if (this.method_2893() > 0) {
                var8 = (this.getCurrentWidth() << 9) / this.method_2893();
            }
            if (this.method_2895() > 0) {
                var9 = (this.getCurrentHeight() << 9) / this.method_2895();
            }
            const var10 = arg1.field_936.field_1538 - arg1.field_936.field_1536;
            const var11 = arg1.field_936.field_1539 - arg1.field_936.field_1537;
            let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_936.field_1536;
            let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_936.field_1537;
            const var14 = this.method_2891();
            if (!this.method_2910()) {
                var12 += (var14[0] * var8) >> 9;
                var13 += (var14[1] * var9) >> 9;
            }
            let var15 = this.method_2889();
            if (!this.method_2910()) {
                var15 <<= MapConstants.field_913;
            }
            arg1.field_936.field_1543.method_844();
            arg1.field_936.method_479();
            arg0.method_2931(var10, var11, field_6127);
            if (this.method_2899()) {
                arg1.field_936.method_564();
            }
            const var16 = this.method_2888();
            if (this.method_2910()) {
                mat4.translate(field_6126, var14, field_6125);
                mat4.method_376(field_6125, AngleConversion.method_1630(var16[0]));
                mat4.method_377(field_6125, AngleConversion.method_1630(var16[1]));
                mat4.method_378(field_6125, AngleConversion.method_1630(var16[2]));
            } else {
                const var17 = this.method_2915();
                const var18 = var17[1] << MapConstants.field_913;
                field_6122[0] = var17[0] << MapConstants.field_913;
                field_6122[1] = -(var18 + var7);
                field_6122[2] = var18;
                mat4.method_376(field_6126, -AngleConversion.method_1631(var16[0]), field_6125);
                mat4.translate(field_6125, field_6122);
                mat4.method_377(field_6125, AngleConversion.method_1631(var16[1]));
                mat4.method_378(field_6125, AngleConversion.method_1631(var16[2]));
                field_6125[14] += var15;
            }
            const var19 = AABB((var6 as typeof var6 & { method_1024: () => Float32Array<ArrayBufferLike> }).method_1024());
            var19.transform(field_6125);
            let var20 = (var19 as { method_989: () => Float32Array }).method_989()[2];
            let var21 = (var19 as { method_990: () => Float32Array }).method_990()[2];
            var21 += this.method_2889();
            var20 -= this.method_2889();
            if (this.method_2897()) {
                mat4.method_385(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_6121.projectionMatrix);
            } else {
                mat4.method_384(var12, var13, var8, var9, var20, var21, var10, var11, field_6121.projectionMatrix);
            }
            field_6123.getViewMatrix(field_6121.field_1500);
            field_6123.method_1277(field_6121.field_1857);
            field_6121.method_1415();
            (
                (var6 as typeof var6 & { method_844: unknown }).method_844 as (
                    arg0: unknown,
                    arg1: typeof field_6121,
                    arg2: typeof field_6125,
                    arg3: typeof field_6124,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: undefined
                ) => boolean | undefined
            )(
                arg1.field_2119.method_1607(),
                field_6121,
                field_6125,
                field_6124,
                this.method_1537(arg1.field_2119.method_1607()),
                false,
                undefined
            );
            this.method_1538(field_6125, field_6121);
            arg1.field_936.method_478();
            const var22 = arg0.method_2932();
            arg1.field_936.field_1543.method_1067(
                arg1.field_936.field_1536,
                arg1.field_936.field_1537,
                var22.width,
                var22.height,
                0xffffffff,
                0,
                1 - var22.field_1097,
                var22.field_1096,
                1,
                var22.texture,
                false
            );
            arg1.field_936.field_1543.method_844();
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
