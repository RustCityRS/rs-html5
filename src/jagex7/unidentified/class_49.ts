import type { GameStateManager } from '../client/GameStateManager';
import type { PlayerList } from '../client/scene/PlayerList';
import type { PlayerEntity } from '../client/scene/entities/PlayerEntity';
import type { Packet } from '../bytepacking/Packet';
import { MapConstants } from '../constants/MapConstants';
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

// 780 obf: bootstrap.bla.f
const field_5502 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
// 780 obf: bootstrap.bla.e
const field_5503 = vec3.create();
// 780 obf: bootstrap.bla.a
const field_5504 = new ViewCamera();
// 780 obf: bootstrap.bla.c
const field_5505 = mat3_.method_22();
// 780 obf: bootstrap.bla.h
const field_5506 = mat4.create();
// 780 obf: bootstrap.bla.g
const field_5507 = mat4.method_22();
// 780 obf: bootstrap.bla.b
let field_5508: EffectState | undefined = undefined;
// 780 obf: bootstrap.bla
export class class_49 extends IfModel {
    // 780 obf: bootstrap.bla.<init>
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

    // 780 obf: bootstrap.bla._dxf
    override method_1761(
        this: class_49,
        arg0: {
            // 780 obf: bootstrap._obw
            method_2482: (arg0: number, arg1: number, arg2: EffectState | undefined) => void;

            // 780 obf: bootstrap._oby
            method_2483: () => { width: number; height: number; field_464: number; field_463: unknown; texture: unknown };
        },
        arg1: {
            // 780 obf: bootstrap._ckd
            method_2484: () => boolean;
            // 780 obf: bootstrap._bk
            field_266: {
                field_1263: number;
                field_1261: number;
                field_1264: number;
                field_1262: number;
                field_927: {
                    method_768: () => void;
                    method_226: (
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
                method_570: () => void;
                method_701: () => void;
                method_569: () => void;
            };
            // 780 obf: bootstrap._bo
            js5ResourceProvider: unknown;

            // 780 obf: bootstrap._cjq
            method_1523: () =>
                { method_1481: () => { method_2426: () => unknown }; method_1524: () => number } | { method_1481: () => unknown };
            // 780 obf: bootstrap._cmm
            field_1460: typeof PlayerList;
            // 780 obf: bootstrap._ckf
            field_1458: unknown;
            // 780 obf: bootstrap._cko
            field_2980: unknown;
            // 780 obf: bootstrap._bwp
            field_1459: typeof GameStateManager;
        },
        arg2: number,
        arg3: number
    ): undefined {
        let var1: PlayerEntity | undefined = undefined;

        if (!arg1.method_2484()) {
            return;
        }
        if (field_5508 === undefined) {
            field_5508 = (EffectState as ((arg0: unknown) => EffectState) & typeof EffectState)({
                field_266: arg1.field_266,
                js5ResourceProvider: arg1.js5ResourceProvider
            });
            (field_5508.method_723 as ((arg0: number[], arg1: number) => void) & typeof field_5508.method_723)([0, 0, 0, 0], 0);
            (field_5508.method_724 as ((arg0: number[], arg1: number) => void) & typeof field_5508.method_724)([1, 1, 1], 0);
            (field_5508.method_725 as ((arg0: number[], arg1: number) => void) & typeof field_5508.method_725)([1, 1, 1], 0);
            (field_5508.method_727 as ((arg0: number[], arg1: number) => void) & typeof field_5508.method_727)([-50, 10, -50], 0);
        }
        let var2 = undefined;
        const var3 = arg1.method_1523();
        if (var3 !== undefined) {
            const var4 = var3.method_1481();
            if (var4 !== undefined) {
                var2 = (var4 as typeof var4 & { method_2426: () => unknown }).method_2426();
            }
        }
        const var5 = this.method_878();
        if (var5 === ComponentModelType.field_2945 || var5 === ComponentModelType.field_2944 || var5 === ComponentModelType.field_2947) {
            var1 = (this.method_2430() === -1 ? arg1.method_1523().method_1481() : arg1.field_1460.method_1481(this.method_2430())) as
                PlayerEntity | undefined;
            if (var1 === undefined || var1 === null || var3 === undefined || (this.method_2430() !== (var3 as typeof var3 & { method_1524: () => number }).method_1524() && (globalThis as typeof globalThis & { StringTools: { method_475: (arg0: unknown) => number } }).StringTools.method_475(var1.method_2485()) !== this.method_2432())) {
                return;
            }
            var2 = var1.method_2426();
        }
        const var6 = (
            this.method_1483 as ((arg0: unknown, arg1: unknown, arg2: unknown, arg3: typeof var1, arg4: unknown) => unknown) &
                typeof this.method_1483
        )(arg1.field_266, arg1.field_1458, arg1.field_2980, var1, arg1.field_1459.method_1480());
        if (var6 === null || var6 === undefined) {
            return;
        }
        let var7 = 0;
        if (this.method_1757() !== -1) {
            var7 = +(var6 as typeof var6 & { method_1058: () => { method_1020: () => number[] } }).method_1058().method_1020()[1] >> 1;
        }
        let var8 = 512;
        let var9 = 512;
        if (this.method_2439() > 0) {
            var8 = (this.getCurrentWidth() << 9) / this.method_2439();
        }
        if (this.method_2441() > 0) {
            var9 = (this.getCurrentHeight() << 9) / this.method_2441();
        }
        const var10 = arg1.field_266.field_1263 - arg1.field_266.field_1261;
        const var11 = arg1.field_266.field_1264 - arg1.field_266.field_1262;
        let var12 = arg2 + Math.floor(this.getCurrentWidth() / 2) - arg1.field_266.field_1261;
        let var13 = arg3 + Math.floor(this.getCurrentHeight() / 2) - arg1.field_266.field_1262;
        const var14 = this.method_2437();
        if (!this.method_2456()) {
            var12 += (var14[0] * var8) >> 9;
            var13 += (var14[1] * var9) >> 9;
        }
        let var15 = this.method_2435();
        if (!this.method_2456()) {
            var15 <<= MapConstants.field_938;
        }
        arg1.field_266.field_927.method_768();
        arg1.field_266.method_570();
        arg0.method_2482(var10, var11, field_5508);
        if (this.method_2445()) {
            arg1.field_266.method_701();
        }
        const var16 = this.method_2434();
        if (this.method_2456()) {
            mat4.translate(field_5507, var14, field_5506);
            mat4.method_47(field_5506, AngleConversion.method_1821(var16[0]));
            mat4.method_48(field_5506, AngleConversion.method_1821(var16[1]));
            mat4.method_49(field_5506, AngleConversion.method_1821(var16[2]));
        } else {
            const var17 = this.method_2466();
            const var18 = var17[1] << MapConstants.field_938;
            field_5503[0] = var17[0] << MapConstants.field_938;
            field_5503[1] = -(var18 + var7);
            field_5503[2] = var18;
            mat4.method_47(field_5507, -AngleConversion.method_1822(var16[0]), field_5506);
            mat4.translate(field_5506, field_5503);
            mat4.method_48(field_5506, AngleConversion.method_1822(var16[1]));
            mat4.method_49(field_5506, AngleConversion.method_1822(var16[2]));
            field_5506[14] += var15;
        }
        const var19 = AABB((var6 as typeof var6 & { method_1058: () => Float32Array<ArrayBufferLike> }).method_1058());
        var19.transform(field_5506);
        let var20 = (var19 as { method_1019: () => Float32Array }).method_1019()[2];
        let var21 = (var19 as { method_1020: () => Float32Array }).method_1020()[2];
        var21 += this.method_2435();
        var20 -= this.method_2435();
        if (this.method_2443()) {
            mat4.method_56(var12, var13, var8, var9, var20, var21, var10, var11, var15, field_5502.projectionMatrix);
        } else {
            mat4.method_55(var12, var13, var8, var9, var20, var21, var10, var11, field_5502.projectionMatrix);
        }
        field_5504.getViewMatrix(field_5502.field_1135);
        field_5504.method_1307(field_5502.field_1289);
        field_5502.method_1306();
        (
            (var6 as typeof var6 & { method_768: unknown }).method_768 as (
                arg0: unknown,
                arg1: typeof field_5502,
                arg2: typeof field_5506,
                arg3: typeof field_5505,
                arg4: unknown,
                arg5: boolean,
                arg6: undefined
            ) => boolean | undefined
        )(
            arg1.field_1459.method_1480(),
            field_5502,
            field_5506,
            field_5505,
            this.method_2479(arg1.field_1459.method_1480()),
            false,
            undefined
        );
        this.method_2480(field_5506, field_5502);
        arg1.field_266.method_569();
        const var22 = arg0.method_2483();
        arg1.field_266.field_927.method_226(
            arg1.field_266.field_1261,
            arg1.field_266.field_1262,
            var22.width,
            var22.height,
            0xffffffff,
            0,
            1 - var22.field_464,
            var22.field_463,
            1,
            var22.texture,
            false
        );
        arg1.field_266.field_927.method_768();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
