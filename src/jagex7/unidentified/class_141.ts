import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { GameStateManager } from '../client/GameStateManager';
import type { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../Client';
import type { class_131 } from './class_131';

import type { Packet } from '../bytepacking/Packet';
import type { class_73 } from './class_73';
import { HardCodedSprites } from '../client/draw/HardCodedSprites';
import { ComponentDrag } from '../client/interface/ComponentDrag';
import { DragRenderBehaviour } from '../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../game/runetek5/config/iftype/components/Sprite';

// 789 obf: bootstrap.jc
export interface class_141 extends Sprite {
    // 789 obf: bootstrap.jc._too
    method_3107(): void;

    // 789 obf: bootstrap.jc._toq
    method_3108(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 789 obf: bootstrap.jc._dyp
    method_2626(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 789 obf: bootstrap.jc

// 789 obf: bootstrap.jc.<init>
// 789 obf: bootstrap.jc
export const class_141 = function class_141Initializer(
    this: class_141,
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
    BrowserRuntime.method_36(this, Sprite, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 789 obf: bootstrap.jc.<init>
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
    ): class_141;

    // 789 obf: bootstrap.jc.<init>
    (
        this: class_141,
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
    // 789 obf: bootstrap.jc.prototype
    prototype: Pick<class_141, 'method_3107' | 'method_3108' | 'method_2626'>;
};
BrowserRuntime.method_35(Sprite, class_141);
// 789 obf: bootstrap.jc.b
const field_5989 = -0.5;
// 789 obf: bootstrap.jc
class class_141Methods {
    // 789 obf: bootstrap.jc._too
    method_3107(): void {}

    // 789 obf: bootstrap.jc._toq
    method_3108(
        this: class_141,
        arg0: {
            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1629: () => { method_1808: () => unknown } };
            // 789 obf: bootstrap._ckp
            field_1964: { method_924: (arg0: unknown) => unknown };
            // 789 obf: bootstrap._bj
            field_259: {
                field_928: class_131;
                enableScissorTest: () => void;
                method_194: () => void;
                method_191: () => void;
                method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_192: () => void;
            };
            // 789 obf: bootstrap._bk
            js5ResourceProvider: unknown;
            // 789 obf: bootstrap._ih
            field_1523: unknown;
            // 789 obf: bootstrap.clientParameters
            clientParameters: { field_2498: { value: unknown } };
            // 789 obf: bootstrap._bxb
            field_1482: typeof GameStateManager;
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_313: { left: number; field_308: number; top: number; field_309: number };
                  field_320: number;
                  field_322: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: class_73 | null | undefined = undefined;
        if (this.method_2123() !== -1) {
            {
                let var3: unknown = undefined;
                const var4 = arg0.method_1784();
                if (var4 !== undefined) {
                    const var5 = var4.method_1629();
                    if (var5 !== undefined) {
                        var3 = var5.method_1808();
                    }
                }
                const var6 = arg0.field_1964.method_924((HardCodedSprites.field_1498.field_1499 as { field_480: unknown }).field_480);
                var1 = (
                    this.method_3097 as ((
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
                              field_313: { left: number; field_308: number; top: number; field_309: number };
                              field_320: number;
                              field_322: number;
                              texture: unknown;
                          }
                        | null
                        | undefined) &
                        typeof this.method_3097
                )(
                    arg0.field_259,
                    arg0.js5ResourceProvider,
                    arg0.field_1523,
                    var3,
                    arg0.clientParameters.field_2498.value,
                    arg0.field_1482.method_1492(),
                    var6,
                    arg0.field_1482.getGraphicsDefaults()
                ) as
                    | {
                          field_313: { left: number; field_308: number; top: number; field_309: number };
                          field_320: number;
                          field_322: number;
                          texture: unknown;
                      }
                    | null
                    | undefined;
            }
        } else if (this.method_3092() !== -1) {
        } else {
            var2 = (this.method_3093 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_3093)(
                arg0.field_259,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var7 = this.method_2587();
            if (this === ComponentDrag.method_2902() && ComponentDrag.method_2916() && (ComponentDrag.method_2902() as { method_2609: () => number }).method_2609() === DragRenderBehaviour.field_3008) {
                var7 = Math.floor(var7 * field_5989);
            }
            if (var7 === 0) {
                return;
            }
            let var8 = this.method_628();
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
                const var19 = (var2 as { method_824: () => SpriteAtlasManager }).method_824();
                const var20 = (var19 as { method_237: (arg0: unknown) => unknown }).method_237(
                    (var2 as { method_249: () => unknown }).method_249()
                );
                var14 = (var20 as { field_319: number | undefined }).field_319;
                var15 = (var20 as { field_321: number | undefined }).field_321;
                var16 = (var20 as { field_320: number | undefined }).field_320;
                var17 = (var20 as { field_322: number | undefined }).field_322;
                var10 = (var20 as { field_313: { left: number } }).field_313.left;
                var11 = (var20 as { field_313: { field_308: number } }).field_313.field_308;
                var12 = (var20 as { field_313: { top: number } }).field_313.top;
                var13 = (var20 as { field_313: { field_309: number } }).field_313.field_309;
                var18 = var19.method_195();
            } else if (var1 !== undefined && var1 !== null) {
                var10 = var1.field_313.left;
                var11 = var1.field_313.field_308;
                var12 = var1.field_313.top;
                var13 = var1.field_313.field_309;
                var14 = 0;
                var15 = 0;
                var16 = var1.field_320;
                var17 = var1.field_322;
                var18 = var1.texture;
            }

            if (this.method_3071()) {
                let var21 = var14!;
                var14 = var16;
                var16 = var21;
                var21 = var10;
                var10 = var11;
                var11 = var21;
            }
            if (this.method_3069()) {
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
            let var27 = this.method_3061();
            if (var27 !== 0) {
                arg0.field_259.field_928.method_870();
                arg0.field_259.enableScissorTest();
                var27 = -(var27 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_259.field_928.method_1199 as ((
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
                        typeof arg0.field_259.field_928.method_1199
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false, var27);
                arg0.field_259.field_928.method_870();
                arg0.field_259.method_194();
            } else if (this.method_3063()) {
                arg0.field_259.method_191();
                arg0.field_259.method_1333(var23, var26, this.field_3029, this.field_3030);
                (
                    arg0.field_259.field_928.method_925 as ((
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
                        typeof arg0.field_259.field_928.method_925
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false);
                arg0.field_259.method_192();
            } else {
                (
                    arg0.field_259.field_928.method_812 as ((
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
                        typeof arg0.field_259.field_928.method_812
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false);
            }
        }
    }

    // 789 obf: bootstrap.jc._dyp
    method_2626(this: class_141, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_3080() !== -1) {
            this.method_3107();
        } else {
            this.method_3108(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_141.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
