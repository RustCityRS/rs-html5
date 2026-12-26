import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GameStateManager } from '../../GameStateManager';
import type { SpriteAtlasManager } from '../../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../../../Client';
import type { class_105 } from '../../../unidentified/class_105';

import type { Packet } from '../../../bytepacking/Packet';
import type { class_1 } from '../../../unidentified/class_1';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../../../game/runetek5/config/iftype/components/Sprite';
import { HTTPRequest } from '../../../hal/http/HTTPRequest';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { PNG } from '../../../image/PNG';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { ComponentDrag } from '../ComponentDrag';

// 822 obf: bootstrap.bcw
export interface ClientSprite extends Sprite {
    // 822 obf: bootstrap.bcw._udi
    method_3278(): void;

    // 822 obf: bootstrap.bcw._udk
    method_3279(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            field_844: class_105;
            enableScissorTest: () => void;
            method_179: () => void;
            method_176: () => void;
            method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_177: () => void;
        };
    }): (arg0: {
        // 822 obf: bootstrap.status
        status: number;
        // 822 obf: bootstrap.response
        response: unknown;
    }) => void;

    // 822 obf: bootstrap.bcw._udl
    method_3280(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 822 obf: bootstrap.bcw._eaz
    method_20(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 822 obf: bootstrap.bcw

// Candidate method: _eaz = drawComponent

// 822 obf: bootstrap.bcw.<init>
// 822 obf: bootstrap.bcw
export const ClientSprite = function ClientSpriteInitializer(
    this: ClientSprite,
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
    // 822 obf: bootstrap.bcw.<init>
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
    ): ClientSprite;

    // 822 obf: bootstrap.bcw.<init>
    (
        this: ClientSprite,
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
    // 822 obf: bootstrap.bcw.prototype
    prototype: Pick<ClientSprite, 'method_3278' | 'method_3279' | 'method_3280' | 'method_20'>;
};
BrowserRuntime.method_15(Sprite, ClientSprite);
// 822 obf: bootstrap.bcw.b
const field_6138 = -0.5;
// 822 obf: bootstrap.bcw
class ClientSpriteMethods {
    // 822 obf: bootstrap.bcw._udi
    method_3278(): void {}

    // 822 obf: bootstrap.bcw._udk
    method_3279(
        this: ClientSprite,
        arg0: {
            // 822 obf: bootstrap._bi
            field_236: {
                field_844: class_105;
                enableScissorTest: () => void;
                method_179: () => void;
                method_176: () => void;
                method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_177: () => void;
            };
        }
    ): (arg0: {
        // 822 obf: bootstrap.status
        status: number;
        // 822 obf: bootstrap.response
        response: unknown;
    }) => void {
        const var1 = this;
        return (arg0_2): void => {
            if (arg0_2.status === 200) {
                const var1_2 = (PNG as ((arg0: { field_1367: unknown; field_1368: false }) => PNG) & typeof PNG)({
                    field_1367: arg0_2.response,
                    field_1368: false
                });
                const var2 = new (
                    Texture2D as (new (
                        arg0: unknown,
                        arg1: number,
                        arg2: number,
                        arg3: Uint8Array<ArrayBufferLike>,
                        arg4: boolean
                    ) => Texture2D) &
                        typeof Texture2D as (new (
                        arg0: unknown,
                        arg1: number,
                        arg2: number,
                        arg3: Uint8Array<ArrayBufferLike> | undefined,
                        arg4: boolean
                    ) => Texture2D) &
                        (((arg0: unknown, arg1: number, arg2: number, arg3: Uint8Array<ArrayBufferLike>, arg4: boolean) => Texture2D) &
                            typeof Texture2D) as (new (
                        arg0: unknown,
                        arg1: number | undefined,
                        arg2: number | undefined,
                        arg3: Uint8Array<ArrayBufferLike> | undefined,
                        arg4: boolean
                    ) => Texture2D) &
                        (((
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: Uint8Array<ArrayBufferLike> | undefined,
                            arg4: boolean
                        ) => Texture2D) &
                            (((arg0: unknown, arg1: number, arg2: number, arg3: Uint8Array<ArrayBufferLike>, arg4: boolean) => Texture2D) &
                                typeof Texture2D))
                )(arg0.field_236, var1_2.getWidth(), var1_2.getHeight(), var1_2.method_1426(), false);
                var2.method_169();
                var1.method_3180({
                    texture: var2,
                    field_536: 1,
                    field_537: 1,
                    field_541: {
                        left: 0,
                        field_609: 0,
                        top: 0,
                        field_610: 0
                    }
                });
            } else {
                var1.method_3180(undefined);
            }
        };
    }

    // 822 obf: bootstrap.bcw._udl
    method_3280(
        this: ClientSprite,
        arg0: {
            // 822 obf: bootstrap._cke
            method_1809: () => { method_1608: () => { method_1837: () => unknown } };
            // 822 obf: bootstrap._ckz
            field_2579: { method_783: (arg0: unknown) => unknown };
            // 822 obf: bootstrap._bi
            field_236: {
                field_844: class_105;
                enableScissorTest: () => void;
                method_179: () => void;
                method_176: () => void;
                method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_177: () => void;
            };
            // 822 obf: bootstrap._bj
            js5ResourceProvider: unknown;
            // 822 obf: bootstrap._ir
            field_1488: unknown;
            // 822 obf: bootstrap.clientParameters
            clientParameters: { field_2564: { value: unknown } };
            // 822 obf: bootstrap._bwx
            field_1612: typeof GameStateManager;
            // 822 obf: bootstrap._clf
            field_3415: { method_2092: () => { method_2084: () => string } };
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_541: { left: number; field_609: number; top: number; field_610: number };
                  field_536: number;
                  field_537: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: class_1 | null | undefined = undefined;
        if (this.method_2857() !== -1) {
            {
                let var3: unknown = undefined;
                const var4 = arg0.method_1809();
                if (var4 !== undefined) {
                    const var5 = var4.method_1608();
                    if (var5 !== undefined) {
                        var3 = var5.method_1837();
                    }
                }
                const var6 = arg0.field_2579.method_783((HardCodedSprites.field_1746.field_1747 as { field_614: unknown }).field_614);
                var1 = (
                    this.method_3185 as ((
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
                              field_541: { left: number; field_609: number; top: number; field_610: number };
                              field_536: number;
                              field_537: number;
                              texture: unknown;
                          }
                        | null
                        | undefined) &
                        typeof this.method_3185
                )(
                    arg0.field_236,
                    arg0.js5ResourceProvider,
                    arg0.field_1488,
                    var3,
                    arg0.clientParameters.field_2564.value,
                    arg0.field_1612.method_1681(),
                    var6,
                    arg0.field_1612.getGraphicsDefaults()
                ) as
                    | {
                          field_541: { left: number; field_609: number; top: number; field_610: number };
                          field_536: number;
                          field_537: number;
                          texture: unknown;
                      }
                    | null
                    | undefined;
            }
        } else if (this.method_3177() !== -1) {
            var1 = this.method_3179() as
                | {
                      field_541: { left: number; field_609: number; top: number; field_610: number };
                      field_536: number;
                      field_537: number;
                      texture: unknown;
                  }
                | null
                | undefined;
            if (var1 === undefined) {
                var1 = null;
                this.method_3180(var1);
                const var7 = HTTPRequest.get(
                    arg0.field_3415.method_2092().method_2084() + '/img/image_' + this.method_3177() + '.png',
                    undefined,
                    false,
                    5e3,
                    'arraybuffer'
                );
                var7(this.method_3279(arg0));
            }
        } else {
            var2 = (this.method_3181 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_3181)(
                arg0.field_236,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var8 = this.method_2817();
            if (this === ComponentDrag.method_3218() && ComponentDrag.method_3265() && (ComponentDrag.method_3218() as { method_2839: () => number }).method_2839() === DragRenderBehaviour.field_3118) {
                var8 = Math.floor(var8 * field_6138);
            }
            if (var8 === 0) {
                return;
            }
            let var9 = this.method_519();
            if (var9 === 0) {
                var9 = 0xffffff;
            }
            const var10 = (var9 << 8) | var8;
            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15: number | undefined;
            let var16: number | undefined;
            let var17: number | undefined;
            let var18: number | undefined;
            let var19: unknown;
            if (var2 !== undefined && var2 !== null) {
                const var20 = (var2 as { method_569: () => SpriteAtlasManager }).method_569();
                const var21 = (var20 as { method_403: (arg0: unknown) => unknown }).method_403(
                    (var2 as { method_554: () => unknown }).method_554()
                );
                var15 = (var21 as { field_534: number | undefined }).field_534;
                var16 = (var21 as { field_535: number | undefined }).field_535;
                var17 = (var21 as { field_536: number | undefined }).field_536;
                var18 = (var21 as { field_537: number | undefined }).field_537;
                var11 = (var21 as { field_541: { left: number } }).field_541.left;
                var12 = (var21 as { field_541: { field_609: number } }).field_541.field_609;
                var13 = (var21 as { field_541: { top: number } }).field_541.top;
                var14 = (var21 as { field_541: { field_610: number } }).field_541.field_610;
                var19 = var20.method_180();
            } else if (var1 !== undefined && var1 !== null) {
                var11 = var1.field_541.left;
                var12 = var1.field_541.field_609;
                var13 = var1.field_541.top;
                var14 = var1.field_541.field_610;
                var15 = 0;
                var16 = 0;
                var17 = var1.field_536;
                var18 = var1.field_537;
                var19 = var1.texture;
            }

            if (this.method_3159()) {
                let var22 = var15!;
                var15 = var17;
                var17 = var22;
                var22 = var11;
                var11 = var12;
                var12 = var22;
            }
            if (this.method_3157()) {
                let var23 = var16!;
                var16 = var18;
                var18 = var23;
                var23 = var13;
                var13 = var14;
                var14 = var23;
            }
            const var24 = arg1 + var11;
            const var25 = arg1 + this.getCurrentWidth() - var12;
            const var26 = arg2 + this.getCurrentHeight() - var14;
            const var27 = arg2 + var13;
            let var28 = this.method_3149();
            if (var28 !== 0) {
                arg0.field_236.field_844.method_601();
                arg0.field_236.enableScissorTest();
                var28 = -(var28 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_236.field_844.method_1214 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: typeof var15,
                        arg6: typeof var16,
                        arg7: typeof var17,
                        arg8: typeof var18,
                        arg9: typeof var19,
                        arg10: boolean,
                        arg11: number
                    ) => void) &
                        typeof arg0.field_236.field_844.method_1214
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false, var28);
                arg0.field_236.field_844.method_601();
                arg0.field_236.method_179();
            } else if (this.method_3151()) {
                arg0.field_236.method_176();
                arg0.field_236.method_1260(var24, var27, this.currentWidth, this.currentHeight);
                (
                    arg0.field_236.field_844.method_784 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: typeof var15,
                        arg6: typeof var16,
                        arg7: typeof var17,
                        arg8: typeof var18,
                        arg9: typeof var19,
                        arg10: boolean
                    ) => void) &
                        typeof arg0.field_236.field_844.method_784
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
                arg0.field_236.method_177();
            } else {
                (
                    arg0.field_236.field_844.method_762 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: typeof var15,
                        arg6: typeof var16,
                        arg7: typeof var17,
                        arg8: typeof var18,
                        arg9: typeof var19,
                        arg10: boolean
                    ) => void) &
                        typeof arg0.field_236.field_844.method_762
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
            }
        }
    }

    // 822 obf: bootstrap.bcw._eaz
    method_20(this: ClientSprite, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_3166() !== -1) {
            this.method_3278();
        } else {
            this.method_3280(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientSprite.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
