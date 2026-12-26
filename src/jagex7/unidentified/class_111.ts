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

// 783 obf: bootstrap.gw.g
const field_6072 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 783 obf: bootstrap.gw.e
const field_6073 = vec3.create();
// 783 obf: bootstrap.gw.a
const field_6074 = new ViewCamera();
// 783 obf: bootstrap.gw.d
const field_6075 = mat3_.method_590();
// 783 obf: bootstrap.gw.h
const field_6076 = mat4.create();
// 783 obf: bootstrap.gw.f
const field_6077 = mat4.method_590();
// 783 obf: bootstrap.gw.b
let field_6078: EffectState | undefined = undefined;
// 783 obf: bootstrap.gw
export class class_111 extends IfModel {
    // 783 obf: bootstrap.gw.<init>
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

    // 783 obf: bootstrap.gw._dwm
    override method_274(
        this: class_111,
        arg0: {
            // 783 obf: bootstrap._obf
            method_3545: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 783 obf: bootstrap._obh
            method_3546: () => { width: number; height: number; field_910: number; field_909: unknown; texture: unknown };
        },
        arg1: {
            // 783 obf: bootstrap._cjq
            method_3023: () => boolean;
            // 783 obf: bootstrap._bh
            field_159: {
                field_1579: number;
                field_1577: number;
                field_1580: number;
                field_1578: number;
                field_215: {
                    method_1120: () => void;
                    method_769: (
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
                method_712: () => void;
                method_1004: () => void;
                method_711: () => void;
            };
            // 783 obf: bootstrap._bi
            js5ResourceProvider: unknown;

            // 783 obf: bootstrap._cjd
            method_1744: () =>
                { method_1748: () => { method_2478: () => unknown }; method_2373: () => number } | { method_1748: () => unknown };
            // 783 obf: bootstrap._clx
            field_2702: typeof PlayerList;
            // 783 obf: bootstrap._cju
            field_2517: unknown;
            // 783 obf: bootstrap._ckb
            field_3046: unknown;
            // 783 obf: bootstrap._bwm
            field_1693: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1:
            | {
                  // 783 obf: bootstrap._uxj
                  method_2377: () => string;

                  // 783 obf: bootstrap._uab
                  method_2478: () => unknown;
              }
            | undefined = undefined;

        if (!arg1.method_3023()) {
            return;
        }
        if (field_6078 === undefined) {
            field_6078 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                field_159: arg1.field_159,
                js5ResourceProvider: arg1.js5ResourceProvider
            });
            (field_6078.method_1042 as ((arg0: number[], arg1: number) => void) & typeof field_6078.method_1042)([0, 0, 0, 0], 0);
            (field_6078.method_1043 as ((arg0: number[], arg1: number) => void) & typeof field_6078.method_1043)([1, 1, 1], 0);
            (field_6078.method_1044 as ((arg0: number[], arg1: number) => void) & typeof field_6078.method_1044)([1, 1, 1], 0);
            (field_6078.method_1046 as ((arg0: number[], arg1: number) => void) & typeof field_6078.method_1046)([-50, 10, -50], 0);
        }
        let var2 = undefined;
        const var3 = arg1.method_1744();
        if (var3 !== undefined) {
            const var4 = var3.method_1748();
            if (var4 !== undefined) {
                var2 = (var4 as typeof var4 & { method_2478: () => unknown }).method_2478();
            }
        }
        const var5 = this.method_1135();
        if (var5 === ComponentModelType.field_3474 || var5 === ComponentModelType.field_3473 || var5 === ComponentModelType.field_3476) {
            var1 = (this.method_3202() === -1 ? arg1.method_1744().method_1748() : arg1.field_2702.method_1748(this.method_3202())) as
                | {
                      // 783 obf: bootstrap._uxj
                      method_2377: () => string;

                      // 783 obf: bootstrap._uab
                      method_2478: () => unknown;
                  }
                | undefined;
            if (var1 === undefined || var1 === null || var3 === undefined || (this.method_3202() !== (var3 as typeof var3 & { method_2373: () => number }).method_2373() && StringTools.method_411(var1.method_2377()) !== this.method_3203())) {
                return;
            }
            var2 = var1.method_2478();
        }
        const var6 = (
            this.method_1891 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                typeof this.method_1891
        )(arg1.field_159, arg1.field_2517, arg1.field_3046, var1, arg1.field_1693.method_1746());
        if (var6 === null || var6 === undefined) {
            return;
        }
        let var7 = 0;
        if (this.method_270() !== -1) {
            var7 = +(var6 as typeof var6 & { method_1287: () => { method_1243: () => number[] } }).method_1287().method_1243()[1] >> 1;
        }
        let var8 = 512;
        let var9 = 512;
        if (this.method_2830() > 0) {
            var8 = (this.getCurrentWidth() << 9) / this.method_2830();
        }
        if (this.method_3208() > 0) {
            var9 = (this.getCurrentHeight() << 9) / this.method_3208();
        }
        const var10 = arg1.field_159.field_1579 - arg1.field_159.field_1577;
        const var11 = arg1.field_159.field_1580 - arg1.field_159.field_1578;
        let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_159.field_1577;
        let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_159.field_1578;
        const var14 = this.method_3205();
        if (!this.method_3221()) {
            var12 += (var14[0] * var8) >> 9;
            var13 += (var14[1] * var9) >> 9;
        }
        let var15 = this.method_2831();
        if (!this.method_3221()) {
            var15 <<= MapConstants.field_1587;
        }
        arg1.field_159.field_215.method_1120();
        arg1.field_159.method_712();
        arg0.method_3545(var10, var11, field_6078);
        if (this.method_3212()) {
            arg1.field_159.method_1004();
        }
        const var16 = this.method_2828();
        if (this.method_3221()) {
            mat4.translate(field_6077, var14, field_6076);
            mat4.method_616(field_6076, AngleConversion.method_1326(var16[0]));
            mat4.method_617(field_6076, AngleConversion.method_1326(var16[1]));
            mat4.method_618(field_6076, AngleConversion.method_1326(var16[2]));
        } else {
            const var17 = this.method_2832();
            const var18 = var17[1] << MapConstants.field_1587;
            field_6073[0] = var17[0] << MapConstants.field_1587;
            field_6073[1] = -(var18 + var7);
            field_6073[2] = var18;
            mat4.method_616(field_6077, -AngleConversion.method_1327(var16[0]), field_6076);
            mat4.translate(field_6076, field_6073);
            mat4.method_617(field_6076, AngleConversion.method_1327(var16[1]));
            mat4.method_618(field_6076, AngleConversion.method_1327(var16[2]));
            field_6076[14] += var15;
        }
        const var19 = AABB((var6 as typeof var6 & { method_1287: () => Float32Array<ArrayBufferLike> }).method_1287());
        var19.transform(field_6076);
        let var20 = (var19 as { method_1242: () => Float32Array }).method_1242()[2];
        let var21 = (var19 as { method_1243: () => Float32Array }).method_1243()[2];
        var21 += this.method_2831();
        var20 -= this.method_2831();
        if (this.method_3210()) {
            mat4.method_625(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_6072.projectionMatrix);
        } else {
            mat4.method_624(var12, var13, var8, var9, var20, var21, var10, var11, field_6072.projectionMatrix);
        }
        field_6074.getViewMatrix(field_6072.field_1357);
        field_6074.method_741(field_6072.field_1358);
        field_6072.method_1220();
        (
            (var6 as typeof var6 & { method_1120: unknown }).method_1120 as (
                arg0: unknown,
                arg1: typeof field_6072,
                arg2: typeof field_6076,
                arg3: typeof field_6075,
                arg4: unknown,
                arg5: boolean,
                arg6: undefined
            ) => boolean | undefined
        )(
            arg1.field_1693.method_1746(),
            field_6072,
            field_6076,
            field_6075,
            this.method_2073(arg1.field_1693.method_1746()),
            false,
            undefined
        );
        this.method_2074(field_6076, field_6072);
        arg1.field_159.method_711();
        const var22 = arg0.method_3546();
        arg1.field_159.field_215.method_769(
            arg1.field_159.field_1577,
            arg1.field_159.field_1578,
            var22.width,
            var22.height,
            0xffffffff,
            0,
            1 - var22.field_910,
            var22.field_909,
            1,
            var22.texture,
            false
        );
        arg1.field_159.field_215.method_1120();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
