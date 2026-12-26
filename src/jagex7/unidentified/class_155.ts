import type { GameStateManager } from '../client/GameStateManager';
import type { PlayerList } from '../client/scene/PlayerList';
import type { Packet } from '../bytepacking/Packet';
import { MapConstants } from '../constants/MapConstants';
import { StringTools } from '../core/stringtools/StringTools';
import { ComponentModelType } from '../game/runetek5/config/iftype/ComponentModelType';
import { IfModel } from '../game/runetek5/config/iftype/components/IfModel';
import { mat3_ } from '../glMatrix/mat3';
import { mat4 } from '../glMatrix/mat4';
import { vec3 } from '../glMatrix/vec3';
import { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ViewCamera } from '../graphics/view/ViewCamera';
import { ViewTransforms } from '../graphics/view/ViewTransforms';
import { AngleConversion } from '../math/conversion/AngleConversion';
import { AABB } from '../math/primitives/AABB';

// 789 obf: bootstrap.qg.g
const field_6150 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 789 obf: bootstrap.qg.e
const field_6151 = vec3.create();
// 789 obf: bootstrap.qg.a
const field_6152 = new ViewCamera();
// 789 obf: bootstrap.qg.f
const field_6153 = mat3_.method_369();
// 789 obf: bootstrap.qg.h
const field_6154 = mat4.create();
// 789 obf: bootstrap.qg.c
const field_6155 = mat4.method_369();
// 789 obf: bootstrap.qg.b
let field_6156: EffectState | undefined = undefined;
// 789 obf: bootstrap.qg
export class class_155 extends IfModel {
    // 789 obf: bootstrap.qg.<init>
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

    // 789 obf: bootstrap.qg._dyp
    override method_2626(
        this: class_155,
        arg0: {
            // 789 obf: bootstrap._ohw
            method_3479: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 789 obf: bootstrap._ohx
            method_3480: () => { width: number; height: number; field_322: number; field_320: unknown; texture: unknown };
        },
        arg1: {
            // 789 obf: bootstrap._bj
            field_259: {
                field_1358: number;
                field_1356: number;
                field_1359: number;
                field_1357: number;
                field_928: {
                    method_870: () => void;
                    method_810: (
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
                method_512: () => void;
                method_641: () => void;
                method_510: () => void;
            };
            // 789 obf: bootstrap._bk
            js5ResourceProvider: unknown;

            // 789 obf: bootstrap._ckb
            method_1784: () =>
                { method_1629: () => { method_1808: () => unknown }; method_1712: () => number } | { method_1629: () => unknown };
            // 789 obf: bootstrap._cms
            field_1663: typeof PlayerList;
            // 789 obf: bootstrap._ckn
            field_1585: unknown;
            // 789 obf: bootstrap._ckv
            field_3253: unknown;
            // 789 obf: bootstrap._bxb
            field_1482: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1:
            | {
                  // 789 obf: bootstrap._vjw
                  method_1716: () => string;

                  // 789 obf: bootstrap._ulb
                  method_1808: () => unknown;
              }
            | undefined = undefined;

        {
            if (field_6156 === undefined) {
                field_6156 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                    field_259: arg1.field_259,
                    js5ResourceProvider: arg1.js5ResourceProvider
                });
                (field_6156.method_699 as ((arg0: number[], arg1: number) => void) & typeof field_6156.method_699)([0, 0, 0, 0], 0);
                (field_6156.method_700 as ((arg0: number[], arg1: number) => void) & typeof field_6156.method_700)([1, 1, 1], 0);
                (field_6156.method_701 as ((arg0: number[], arg1: number) => void) & typeof field_6156.method_701)([1, 1, 1], 0);
                (field_6156.method_703 as ((arg0: number[], arg1: number) => void) & typeof field_6156.method_703)([-50, 10, -50], 0);
            }
            let var2 = undefined;
            const var3 = arg1.method_1784();
            if (var3 !== undefined) {
                const var4 = var3.method_1629();
                if (var4 !== undefined) {
                    var2 = (var4 as typeof var4 & { method_1808: () => unknown }).method_1808();
                }
            }
            const var5 = this.method_402();
            if (var5 === ComponentModelType.field_3555 || var5 === ComponentModelType.field_3554 || var5 === ComponentModelType.field_3557) {
                var1 = (this.method_3418() === -1 ? arg1.method_1784().method_1629() : arg1.field_1663.method_1629(this.method_3418())) as
                    | {
                          // 789 obf: bootstrap._vjw
                          method_1716: () => string;

                          // 789 obf: bootstrap._ulb
                          method_1808: () => unknown;
                      }
                    | undefined;
                if (var1 === undefined || var1 === null || var3 === undefined || (this.method_3418() !== (var3 as typeof var3 & { method_1712: () => number }).method_1712() && StringTools.method_1137(var1.method_1716()) !== this.method_3419())) {
                    return;
                }
                var2 = var1.method_1808();
            }
            const var6 = (
                this.method_2847 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                    typeof this.method_2847
            )(arg1.field_259, arg1.field_1585, arg1.field_3253, var1, arg1.field_1482.method_1492());
            if (var6 === null || var6 === undefined) {
                return;
            }
            let var7 = 0;
            if (this.method_2123() !== -1) {
                var7 = +(var6 as typeof var6 & { method_1005: () => { method_522: () => number[] } }).method_1005().method_522()[1] >> 1;
            }
            let var8 = 512;
            let var9 = 512;
            if (this.method_2124() > 0) {
                var8 = (this.getCurrentWidth() << 9) / this.method_2124();
            }
            if (this.method_3424() > 0) {
                var9 = (this.getCurrentHeight() << 9) / this.method_3424();
            }
            const var10 = arg1.field_259.field_1358 - arg1.field_259.field_1356;
            const var11 = arg1.field_259.field_1359 - arg1.field_259.field_1357;
            let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_259.field_1356;
            let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_259.field_1357;
            const var14 = this.method_3421();
            if (!this.method_3437()) {
                var12 += (var14[0] * var8) >> 9;
                var13 += (var14[1] * var9) >> 9;
            }
            let var15 = this.method_2125();
            if (!this.method_3437()) {
                var15 <<= MapConstants.field_102;
            }
            arg1.field_259.field_928.method_870();
            arg1.field_259.method_512();
            arg0.method_3479(var10, var11, field_6156);
            if (this.method_3428()) {
                arg1.field_259.method_641();
            }
            const var16 = this.method_2121();
            if (this.method_3437()) {
                mat4.translate(field_6155, var14, field_6154);
                mat4.method_423(field_6154, AngleConversion.method_1577(var16[0]));
                mat4.method_424(field_6154, AngleConversion.method_1577(var16[1]));
                mat4.method_425(field_6154, AngleConversion.method_1577(var16[2]));
            } else {
                const var17 = this.method_2126();
                const var18 = var17[1] << MapConstants.field_102;
                field_6151[0] = var17[0] << MapConstants.field_102;
                field_6151[1] = -(var18 + var7);
                field_6151[2] = var18;
                mat4.method_423(field_6155, -AngleConversion.method_1578(var16[0]), field_6154);
                mat4.translate(field_6154, field_6151);
                mat4.method_424(field_6154, AngleConversion.method_1578(var16[1]));
                mat4.method_425(field_6154, AngleConversion.method_1578(var16[2]));
                field_6154[14] += var15;
            }
            const var19 = AABB((var6 as typeof var6 & { method_1005: () => Float32Array<ArrayBufferLike> }).method_1005());
            var19.transform(field_6154);
            let var20 = (var19 as { method_521: () => Float32Array }).method_521()[2];
            let var21 = (var19 as { method_522: () => Float32Array }).method_522()[2];
            var21 += this.method_2125();
            var20 -= this.method_2125();
            if (this.method_3426()) {
                mat4.method_432(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_6150.projectionMatrix);
            } else {
                mat4.method_431(var12, var13, var8, var9, var20, var21, var10, var11, field_6150.projectionMatrix);
            }
            field_6152.getViewMatrix(field_6150.field_943);
            field_6152.method_563(field_6150.field_944);
            field_6150.method_936();
            (
                (var6 as typeof var6 & { method_870: unknown }).method_870 as (
                    arg0: unknown,
                    arg1: typeof field_6150,
                    arg2: typeof field_6154,
                    arg3: typeof field_6153,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: undefined
                ) => boolean | undefined
            )(
                arg1.field_1482.method_1492(),
                field_6150,
                field_6154,
                field_6153,
                this.method_1671(arg1.field_1482.method_1492()),
                false,
                undefined
            );
            this.method_1672(field_6154, field_6150);
            arg1.field_259.method_510();
            const var22 = arg0.method_3480();
            arg1.field_259.field_928.method_810(
                arg1.field_259.field_1356,
                arg1.field_259.field_1357,
                var22.width,
                var22.height,
                0xffffffff,
                0,
                1 - var22.field_322,
                var22.field_320,
                1,
                var22.texture,
                false
            );
            arg1.field_259.field_928.method_870();
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
