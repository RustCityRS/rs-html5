import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { GameStateManager } from '../client/GameStateManager';
import type { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../Client';
import type { class_130 } from './class_130';

import type { Packet } from '../bytepacking/Packet';
import type { class_3 } from './class_3';
import { HardCodedSprites } from '../client/draw/HardCodedSprites';
import { ComponentDrag } from '../client/interface/ComponentDrag';
import { DragRenderBehaviour } from '../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../game/runetek5/config/iftype/components/Sprite';

// 783 obf: bootstrap.eb
export interface class_104 extends Sprite {
    // 783 obf: bootstrap.eb._tdx
    method_3024(): void;

    // 783 obf: bootstrap.eb._tdz
    method_3025(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 783 obf: bootstrap.eb._dwm
    method_274(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 783 obf: bootstrap.eb

// 783 obf: bootstrap.eb.<init>
// 783 obf: bootstrap.eb
export const class_104 = function class_104Initializer(
    this: class_104,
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
): void {
    BrowserRuntime.method_16(this, Sprite, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 783 obf: bootstrap.eb.<init>
    new (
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
    ): class_104;

    // 783 obf: bootstrap.eb.<init>
    (
        this: class_104,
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
    ): void;
    // 783 obf: bootstrap.eb.prototype
    prototype: Pick<class_104, 'method_3024' | 'method_3025' | 'method_274'>;
};
BrowserRuntime.method_15(Sprite, class_104);
// 783 obf: bootstrap.eb.b
const field_5896 = -0.5;
// 783 obf: bootstrap.eb
class class_104Methods {
    // 783 obf: bootstrap.eb._tdx
    method_3024(): void {}

    // 783 obf: bootstrap.eb._tdz
    method_3025(
        this: class_104,
        arg0: {
            // 783 obf: bootstrap._cjq
            method_3023: () => boolean;

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_1748: () => { method_2478: () => unknown } };
            // 783 obf: bootstrap._cjx
            field_2677: { method_1144: (arg0: unknown) => unknown };
            // 783 obf: bootstrap._bh
            field_159: {
                field_215: class_130;
                enableScissorTest: () => void;
                method_809: () => void;
                method_806: () => void;
                method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_807: () => void;
            };
            // 783 obf: bootstrap._bi
            js5ResourceProvider: unknown;
            // 783 obf: bootstrap._ie
            field_2052: unknown;
            // 783 obf: bootstrap.clientParameters
            clientParameters: { field_2271: { value: unknown } };
            // 783 obf: bootstrap._bwm
            field_1693: typeof GameStateManager;
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_941: { left: number; field_56: number; top: number; field_57: number };
                  field_909: number;
                  field_910: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: class_3 | null | undefined = undefined;
        if (this.method_270() !== -1) {
            if (!arg0.method_3023()) {
                return;
            }
            let var3: unknown = undefined;
            const var4 = arg0.method_1744();
            if (var4 !== undefined) {
                const var5 = var4.method_1748();
                if (var5 !== undefined) {
                    var3 = var5.method_2478();
                }
            }
            const var6 = arg0.field_2677.method_1144((HardCodedSprites.field_2635.field_2636 as { field_634: unknown }).field_634);
            var1 = (
                this.method_3013 as ((
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: typeof var3,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: typeof var6,
                    arg7: unknown
                ) =>
                    | {
                          field_941: { left: number; field_56: number; top: number; field_57: number };
                          field_909: number;
                          field_910: number;
                          texture: unknown;
                      }
                    | null
                    | undefined) &
                    typeof this.method_3013
            )(
                arg0.field_159,
                arg0.js5ResourceProvider,
                arg0.field_2052,
                var3,
                arg0.clientParameters.field_2271.value,
                arg0.field_1693.method_1746(),
                var6,
                arg0.field_1693.getGraphicsDefaults()
            ) as
                | {
                      field_941: { left: number; field_56: number; top: number; field_57: number };
                      field_909: number;
                      field_910: number;
                      texture: unknown;
                  }
                | null
                | undefined;
        } else if (this.method_3008() !== -1) {
        } else {
            var2 = (this.method_3009 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_3009)(
                arg0.field_159,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var7 = this.method_231();
            if (this === ComponentDrag.method_2523() && ComponentDrag.method_2962() && (ComponentDrag.method_2523() as { method_253: () => number }).method_253() === DragRenderBehaviour.field_164) {
                var7 = Math.floor(var7 * field_5896);
            }
            if (var7 === 0) {
                return;
            }
            let var8 = this.method_229();
            if (var8 === 0) {
                var8 = 0xffffff;
            }
            const var9 = (var8 << 8) | var7;
            let var10 = 0;
            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14: number | undefined;
            let var15: number | undefined;
            let var16: number | undefined;
            let var17: number | undefined;
            let var18: unknown;
            if (var2 !== undefined && var2 !== null) {
                const var19 = (var2 as { method_783: () => SpriteAtlasManager }).method_783();
                const var20 = (var19 as { method_755: (arg0: unknown) => unknown }).method_755(
                    (var2 as { method_784: () => unknown }).method_784()
                );
                var14 = (var20 as { field_907: number | undefined }).field_907;
                var15 = (var20 as { field_908: number | undefined }).field_908;
                var16 = (var20 as { field_909: number | undefined }).field_909;
                var17 = (var20 as { field_910: number | undefined }).field_910;
                var10 = (var20 as { field_941: { left: number } }).field_941.left;
                var11 = (var20 as { field_941: { field_56: number } }).field_941.field_56;
                var12 = (var20 as { field_941: { top: number } }).field_941.top;
                var13 = (var20 as { field_941: { field_57: number } }).field_941.field_57;
                var18 = var19.method_749();
            } else if (var1 !== undefined && var1 !== null) {
                var10 = var1.field_941.left;
                var11 = var1.field_941.field_56;
                var12 = var1.field_941.top;
                var13 = var1.field_941.field_57;
                var14 = 0;
                var15 = 0;
                var16 = var1.field_909;
                var17 = var1.field_910;
                var18 = var1.texture;
            }

            if (this.method_2988()) {
                let var21 = var14!;
                var14 = var16;
                var16 = var21;
                var21 = var10;
                var10 = var11;
                var11 = var21;
            }
            if (this.method_2986()) {
                let var22 = var15!;
                var15 = var17;
                var17 = var22;
                var22 = var12;
                var12 = var13;
                var13 = var22;
            }
            const var23 = arg1 + var10;
            const var24 = arg1 + this.getCurrentWidth() - var11;
            const var25 = arg2 + this.getCurrentHeight() - var13;
            const var26 = arg2 + var12;
            let var27 = this.method_2978();
            if (var27 !== 0) {
                arg0.field_159.field_215.method_1120();
                arg0.field_159.enableScissorTest();
                var27 = -(var27 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_159.field_215.method_1469 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: typeof var14,
                        arg6: typeof var15,
                        arg7: typeof var16,
                        arg8: typeof var17,
                        arg9: typeof var18,
                        arg10: boolean,
                        arg11: number
                    ) => void) &
                        typeof arg0.field_159.field_215.method_1469
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false, var27);
                arg0.field_159.field_215.method_1120();
                arg0.field_159.method_809();
            } else if (this.method_2980()) {
                arg0.field_159.method_806();
                arg0.field_159.method_1557(var23, var26, this.field_186, this.field_187);
                (
                    arg0.field_159.field_215.method_1145 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: typeof var14,
                        arg6: typeof var15,
                        arg7: typeof var16,
                        arg8: typeof var17,
                        arg9: typeof var18,
                        arg10: boolean
                    ) => void) &
                        typeof arg0.field_159.field_215.method_1145
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false);
                arg0.field_159.method_807();
            } else {
                (
                    arg0.field_159.field_215.method_771 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: typeof var14,
                        arg6: typeof var15,
                        arg7: typeof var16,
                        arg8: typeof var17,
                        arg9: typeof var18,
                        arg10: boolean
                    ) => void) &
                        typeof arg0.field_159.field_215.method_771
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false);
            }
        }
    }

    // 783 obf: bootstrap.eb._dwm
    method_274(this: class_104, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_2996() !== -1) {
            this.method_3024();
        } else {
            this.method_3025(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_104.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
