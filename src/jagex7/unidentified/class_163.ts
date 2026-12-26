import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { GameStateManager } from '../client/GameStateManager';
import type { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../Client';
import type { class_104 } from './class_104';

import type { Packet } from '../bytepacking/Packet';
import type { class_5 } from './class_5';
import { HardCodedSprites } from '../client/draw/HardCodedSprites';
import { ComponentDrag } from '../client/interface/ComponentDrag';
import { DragRenderBehaviour } from '../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../game/runetek5/config/iftype/components/Sprite';

// 780 obf: bootstrap.wu
export interface class_163 extends Sprite {
    // 780 obf: bootstrap.wu._tco
    method_2686(): void;

    // 780 obf: bootstrap.wu._tcp
    method_2687(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 780 obf: bootstrap.wu._dxf
    method_1761(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 780 obf: bootstrap.wu

// 780 obf: bootstrap.wu.<init>
// 780 obf: bootstrap.wu
export const class_163 = function class_163Initializer(
    this: class_163,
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
    // 780 obf: bootstrap.wu.<init>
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
    ): class_163;

    // 780 obf: bootstrap.wu.<init>
    (
        this: class_163,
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
    // 780 obf: bootstrap.wu.prototype
    prototype: Pick<class_163, 'method_2686' | 'method_2687' | 'method_1761'>;
};
BrowserRuntime.method_15(Sprite, class_163);
// 780 obf: bootstrap.wu.b
const field_5609 = -0.5;
// 780 obf: bootstrap.wu
class class_163Methods {
    // 780 obf: bootstrap.wu._tco
    method_2686(): void {}

    // 780 obf: bootstrap.wu._tcp
    method_2687(
        this: class_163,
        arg0: {
            // 780 obf: bootstrap._ckd
            method_2484: () => boolean;

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1481: () => { method_2426: () => unknown } };
            // 780 obf: bootstrap._cki
            field_3046: { method_765: (arg0: unknown) => unknown };
            // 780 obf: bootstrap._bk
            field_266: {
                field_927: class_104;
                enableScissorTest: () => void;
                method_652: () => void;
                method_748: () => void;
                method_1282: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_749: () => void;
            };
            // 780 obf: bootstrap._bo
            js5ResourceProvider: unknown;
            // 780 obf: bootstrap._ib
            field_1427: unknown;
            // 780 obf: bootstrap.clientParameters
            clientParameters: { field_2010: { value: unknown } };
            // 780 obf: bootstrap._bwp
            field_1459: typeof GameStateManager;
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_1053: { left: number; field_830: number; top: number; field_831: number };
                  field_463: number;
                  field_464: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: class_5 | null | undefined = undefined;
        if (this.method_1757() !== -1) {
            if (!arg0.method_2484()) {
                return;
            }
            let var3: unknown = undefined;
            const var4 = arg0.method_1523();
            if (var4 !== undefined) {
                const var5 = var4.method_1481();
                if (var5 !== undefined) {
                    var3 = var5.method_2426();
                }
            }
            const var6 = arg0.field_3046.method_765((HardCodedSprites.field_3032.field_3033 as { field_327: unknown }).field_327);
            var1 = (
                this.method_2565 as ((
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
                          field_1053: { left: number; field_830: number; top: number; field_831: number };
                          field_463: number;
                          field_464: number;
                          texture: unknown;
                      }
                    | null
                    | undefined) &
                    typeof this.method_2565
            )(
                arg0.field_266,
                arg0.js5ResourceProvider,
                arg0.field_1427,
                var3,
                arg0.clientParameters.field_2010.value,
                arg0.field_1459.method_1480(),
                var6,
                arg0.field_1459.getGraphicsDefaults()
            ) as
                | {
                      field_1053: { left: number; field_830: number; top: number; field_831: number };
                      field_463: number;
                      field_464: number;
                      texture: unknown;
                  }
                | null
                | undefined;
        } else if (this.method_2559() !== -1) {
        } else {
            var2 = (this.method_2561 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_2561)(
                arg0.field_266,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var7 = this.method_1718();
            if (this === ComponentDrag.method_2503() && ComponentDrag.method_2517() && (ComponentDrag.method_2503() as { method_1740: () => number }).method_1740() === DragRenderBehaviour.field_2057) {
                var7 = Math.floor(var7 * field_5609);
            }
            if (var7 === 0) {
                return;
            }
            let var8 = this.method_647();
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
                const var19 = (var2 as { method_240: () => SpriteAtlasManager }).method_240();
                const var20 = (var19 as { method_241: (arg0: unknown) => unknown }).method_241(
                    (var2 as { method_243: () => unknown }).method_243()
                );
                var14 = (var20 as { field_461: number | undefined }).field_461;
                var15 = (var20 as { field_462: number | undefined }).field_462;
                var16 = (var20 as { field_463: number | undefined }).field_463;
                var17 = (var20 as { field_464: number | undefined }).field_464;
                var10 = (var20 as { field_1053: { left: number } }).field_1053.left;
                var11 = (var20 as { field_1053: { field_830: number } }).field_1053.field_830;
                var12 = (var20 as { field_1053: { top: number } }).field_1053.top;
                var13 = (var20 as { field_1053: { field_831: number } }).field_1053.field_831;
                var18 = var19.method_242();
            } else if (var1 !== undefined && var1 !== null) {
                var10 = var1.field_1053.left;
                var11 = var1.field_1053.field_830;
                var12 = var1.field_1053.top;
                var13 = var1.field_1053.field_831;
                var14 = 0;
                var15 = 0;
                var16 = var1.field_463;
                var17 = var1.field_464;
                var18 = var1.texture;
            }

            if (this.method_2540()) {
                let var21 = var14!;
                var14 = var16;
                var16 = var21;
                var21 = var10;
                var10 = var11;
                var11 = var21;
            }
            if (this.method_2538()) {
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
            let var27 = this.method_2530();
            if (var27 !== 0) {
                arg0.field_266.field_927.method_768();
                arg0.field_266.enableScissorTest();
                var27 = -(var27 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_266.field_927.method_1225 as ((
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
                        typeof arg0.field_266.field_927.method_1225
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false, var27);
                arg0.field_266.field_927.method_768();
                arg0.field_266.method_652();
            } else if (this.method_2532()) {
                arg0.field_266.method_748();
                arg0.field_266.method_1282(var23, var26, this.field_2143, this.field_2144);
                (
                    arg0.field_266.field_927.method_766 as ((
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
                        typeof arg0.field_266.field_927.method_766
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false);
                arg0.field_266.method_749();
            } else {
                (
                    arg0.field_266.field_927.method_228 as ((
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
                        typeof arg0.field_266.field_927.method_228
                )(var23, var26, var24, var25, var9, var14, var15, var16, var17, var18, false);
            }
        }
    }

    // 780 obf: bootstrap.wu._dxf
    method_1761(this: class_163, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_2547() !== -1) {
            this.method_2686();
        } else {
            this.method_2687(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_163.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
