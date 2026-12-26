import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GameStateManager } from '../../GameStateManager';
import type { SpriteAtlasManager } from '../../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../../../Client';
import type { class_3 } from '../../../unidentified/class_3';

import type { Packet } from '../../../bytepacking/Packet';
import type { class_11 } from '../../../unidentified/class_11';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../../../game/runetek5/config/iftype/components/Sprite';
import { HTTPRequest } from '../../../hal/http/HTTPRequest';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { PNG } from '../../../image/PNG';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { ComponentDrag } from '../ComponentDrag';

// 831 obf: bootstrap.bnn
export interface ClientSprite extends Sprite {
    // 831 obf: bootstrap.bnn._unm
    method_2569(): void;

    // 831 obf: bootstrap.bnn._unn
    method_2570(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            field_1543: class_3;
            enableScissorTest: () => void;
            method_519: () => void;
            method_764: () => void;
            method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_765: () => void;
        };
    }): (arg0: {
        // 831 obf: bootstrap.status
        status: number;
        // 831 obf: bootstrap.response
        response: unknown;
    }) => void;

    // 831 obf: bootstrap.bnn._uno
    method_2571(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 831 obf: bootstrap.bnn._ebc
    method_2307(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 831 obf: bootstrap.bnn

// Candidate method: _ebc = drawComponent

// 831 obf: bootstrap.bnn.<init>
// 831 obf: bootstrap.bnn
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
    BrowserRuntime.method_36(this, Sprite, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 831 obf: bootstrap.bnn.<init>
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

    // 831 obf: bootstrap.bnn.<init>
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
    // 831 obf: bootstrap.bnn.prototype
    prototype: Pick<ClientSprite, 'method_2569' | 'method_2570' | 'method_2571' | 'method_2307'>;
};
BrowserRuntime.method_35(Sprite, ClientSprite);
// 831 obf: bootstrap.bnn.b
const field_5984 = -0.5;
// 831 obf: bootstrap.bnn
class ClientSpriteMethods {
    // 831 obf: bootstrap.bnn._unm
    method_2569(): void {}

    // 831 obf: bootstrap.bnn._unn
    method_2570(
        this: ClientSprite,
        arg0: {
            // 831 obf: bootstrap._bh
            field_936: {
                field_1543: class_3;
                enableScissorTest: () => void;
                method_519: () => void;
                method_764: () => void;
                method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_765: () => void;
            };
        }
    ): (arg0: {
        // 831 obf: bootstrap.status
        status: number;
        // 831 obf: bootstrap.response
        response: unknown;
    }) => void {
        const var1 = this;
        return (arg0_2): void => {
            if (arg0_2.status === 200) {
                const var1_2 = (PNG as ((arg0: { field_1774: unknown; field_1775: false }) => PNG) & typeof PNG)({
                    field_1774: arg0_2.response,
                    field_1775: false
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
                )(arg0.field_936, var1_2.getWidth(), var1_2.getHeight(), var1_2.method_1345(), false);
                var2.method_446();
                var1.method_2544({
                    texture: var2,
                    field_1096: 1,
                    field_1097: 1,
                    field_1256: {
                        left: 0,
                        field_856: 0,
                        top: 0,
                        field_857: 0
                    }
                });
            } else {
                var1.method_2544(undefined);
            }
        };
    }

    // 831 obf: bootstrap.bnn._uno
    method_2571(
        this: ClientSprite,
        arg0: {
            // 831 obf: bootstrap._clb
            method_1810: () => { method_1690: () => { method_1852: () => unknown } };
            // 831 obf: bootstrap._cls
            field_2884: { method_1406: (arg0: unknown) => unknown };
            // 831 obf: bootstrap._bh
            field_936: {
                field_1543: class_3;
                enableScissorTest: () => void;
                method_519: () => void;
                method_764: () => void;
                method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_765: () => void;
            };
            // 831 obf: bootstrap._bi
            js5ResourceProvider: unknown;
            // 831 obf: bootstrap._il
            field_1946: unknown;
            // 831 obf: bootstrap.clientParameters
            clientParameters: { field_2699: { value: unknown } };
            // 831 obf: bootstrap._bxs
            field_2119: typeof GameStateManager;
            // 831 obf: bootstrap._cmd
            field_2697: { method_2567: () => { method_2568: () => string } };
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_1256: { left: number; field_856: number; top: number; field_857: number };
                  field_1096: number;
                  field_1097: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: class_11 | null | undefined = undefined;
        if (this.method_2303() !== -1) {
            {
                let var3: unknown = undefined;
                const var4 = arg0.method_1810();
                if (var4 !== undefined) {
                    const var5 = var4.method_1690();
                    if (var5 !== undefined) {
                        var3 = var5.method_1852();
                    }
                }
                const var6 = arg0.field_2884.method_1406((HardCodedSprites.field_2179.field_2180 as { field_1267: unknown }).field_1267);
                var1 = (
                    this.method_2549 as ((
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
                              field_1256: { left: number; field_856: number; top: number; field_857: number };
                              field_1096: number;
                              field_1097: number;
                              texture: unknown;
                          }
                        | null
                        | undefined) &
                        typeof this.method_2549
                )(
                    arg0.field_936,
                    arg0.js5ResourceProvider,
                    arg0.field_1946,
                    var3,
                    arg0.clientParameters.field_2699.value,
                    arg0.field_2119.method_1607(),
                    var6,
                    arg0.field_2119.getGraphicsDefaults()
                ) as
                    | {
                          field_1256: { left: number; field_856: number; top: number; field_857: number };
                          field_1096: number;
                          field_1097: number;
                          texture: unknown;
                      }
                    | null
                    | undefined;
            }
        } else if (this.method_2541() !== -1) {
            var1 = this.method_2543() as
                | {
                      field_1256: { left: number; field_856: number; top: number; field_857: number };
                      field_1096: number;
                      field_1097: number;
                      texture: unknown;
                  }
                | null
                | undefined;
            if (var1 === undefined) {
                var1 = null;
                this.method_2544(var1);
                const var7 = HTTPRequest.get(
                    arg0.field_2697.method_2567().method_2568() + '/img/image_' + this.method_2541() + '.png',
                    undefined,
                    false,
                    5e3,
                    'arraybuffer'
                );
                var7(this.method_2570(arg0));
            }
        } else {
            var2 = (this.method_2545 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_2545)(
                arg0.field_936,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var8 = this.method_2263();
            if (this === ComponentDrag.method_1917() && ComponentDrag.method_1931() && (ComponentDrag.method_1917() as { method_2285: () => number }).method_2285() === DragRenderBehaviour.field_2750) {
                var8 = Math.floor(var8 * field_5984);
            }
            if (var8 === 0) {
                return;
            }
            let var9 = this.method_502();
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
                const var20 = (var2 as { method_814: () => SpriteAtlasManager }).method_814();
                const var21 = (var20 as { method_791: (arg0: unknown) => unknown }).method_791(
                    (var2 as { method_798: () => unknown }).method_798()
                );
                var15 = (var21 as { field_1094: number | undefined }).field_1094;
                var16 = (var21 as { field_1095: number | undefined }).field_1095;
                var17 = (var21 as { field_1096: number | undefined }).field_1096;
                var18 = (var21 as { field_1097: number | undefined }).field_1097;
                var11 = (var21 as { field_1256: { left: number } }).field_1256.left;
                var12 = (var21 as { field_1256: { field_856: number } }).field_1256.field_856;
                var13 = (var21 as { field_1256: { top: number } }).field_1256.top;
                var14 = (var21 as { field_1256: { field_857: number } }).field_1256.field_857;
                var19 = var20.method_767();
            } else if (var1 !== undefined && var1 !== null) {
                var11 = var1.field_1256.left;
                var12 = var1.field_1256.field_856;
                var13 = var1.field_1256.top;
                var14 = var1.field_1256.field_857;
                var15 = 0;
                var16 = 0;
                var17 = var1.field_1096;
                var18 = var1.field_1097;
                var19 = var1.texture;
            }

            if (this.method_2517()) {
                let var22 = var15!;
                var15 = var17;
                var17 = var22;
                var22 = var11;
                var11 = var12;
                var12 = var22;
            }
            if (this.method_2515()) {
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
            let var28 = this.method_2507();
            if (var28 !== 0) {
                arg0.field_936.field_1543.method_844();
                arg0.field_936.enableScissorTest();
                var28 = -(var28 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_936.field_1543.method_1074 as ((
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
                        typeof arg0.field_936.field_1543.method_1074
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false, var28);
                arg0.field_936.field_1543.method_844();
                arg0.field_936.method_519();
            } else if (this.method_2509()) {
                arg0.field_936.method_764();
                arg0.field_936.method_1117(var24, var27, this.currentWidth, this.currentHeight);
                (
                    arg0.field_936.field_1543.method_1075 as ((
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
                        typeof arg0.field_936.field_1543.method_1075
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
                arg0.field_936.method_765();
            } else {
                (
                    arg0.field_936.field_1543.method_1072 as ((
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
                        typeof arg0.field_936.field_1543.method_1072
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
            }
        }
    }

    // 831 obf: bootstrap.bnn._ebc
    method_2307(this: ClientSprite, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_2529() !== -1) {
            this.method_2569();
        } else {
            this.method_2571(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientSprite.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
