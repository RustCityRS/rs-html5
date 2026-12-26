import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { FontProvider } from '../../draw/FontProvider';
import type { GameStateManager } from '../../GameStateManager';
import type { SpriteAtlasManager } from '../../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../../../Client';
import type { class_68 } from '../../../unidentified/class_68';

import type { Packet } from '../../../bytepacking/Packet';
import type { class_101 } from '../../../unidentified/class_101';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../../../game/runetek5/config/iftype/components/Sprite';
import { HTTPRequest } from '../../../hal/http/HTTPRequest';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { PNG } from '../../../image/PNG';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { ComponentDrag } from '../ComponentDrag';

// 854 obf: bootstrap.bpl
export interface ClientSprite extends Sprite {
    // 854 obf: bootstrap.bpl._uqk
    method_3435(): void;

    // 854 obf: bootstrap.bpl._uql
    method_3436(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            field_1369: class_68;
            enableScissorTest: () => void;
            method_433: () => void;
            method_430: () => void;
            method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_431: () => void;
        };
    }): (arg0: {
        // 854 obf: bootstrap.status
        status: number;
        // 854 obf: bootstrap.response
        response: unknown;
    }) => void;

    // 854 obf: bootstrap.bpl._uqn
    method_3437(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 854 obf: bootstrap.bpl._dyi
    drawComponent(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 854 obf: bootstrap.bpl

// 854 obf: bootstrap.bpl.<init>
// 854 obf: bootstrap.bpl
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
    // 854 obf: bootstrap.bpl.<init>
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

    // 854 obf: bootstrap.bpl.<init>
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
    // 854 obf: bootstrap.bpl.prototype
    prototype: Pick<ClientSprite, 'method_3435' | 'method_3436' | 'method_3437' | 'drawComponent'>;
};
BrowserRuntime.method_15(Sprite, ClientSprite);
// 854 obf: bootstrap.bpl.b
const field_6344 = -0.5;
// 854 obf: bootstrap.bpl
class ClientSpriteMethods {
    // 854 obf: bootstrap.bpl._uqk
    method_3435(): void {}

    // 854 obf: bootstrap.bpl._uql
    method_3436(
        this: ClientSprite,
        arg0: {
            // 854 obf: bootstrap._bi
            field_261: {
                field_1369: class_68;
                enableScissorTest: () => void;
                method_433: () => void;
                method_430: () => void;
                method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_431: () => void;
            };
        }
    ): (arg0: {
        // 854 obf: bootstrap.status
        status: number;
        // 854 obf: bootstrap.response
        response: unknown;
    }) => void {
        const var1 = this;
        return (arg0_2): void => {
            if (arg0_2.status === 200) {
                const var1_2 = new PNG({
                    field_1164: arg0_2.response,
                    field_1165: false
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
                )(arg0.field_261, var1_2.getWidth(), var1_2.getHeight(), var1_2.method_1145(), false);
                var2.method_315();
                var1.method_3053({
                    texture: var2,
                    field_572: 1,
                    field_573: 1,
                    field_689: {
                        left: 0,
                        field_684: 0,
                        top: 0,
                        field_685: 0
                    }
                });
            } else {
                var1.method_3053(undefined);
            }
        };
    }

    // 854 obf: bootstrap.bpl._uqn
    method_3437(
        this: ClientSprite,
        arg0: {
            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2315: () => { method_3098: () => unknown } };
            // 854 obf: bootstrap._clm
            field_2343: typeof FontProvider;
            // 854 obf: bootstrap._bi
            field_261: {
                field_1369: class_68;
                enableScissorTest: () => void;
                method_433: () => void;
                method_430: () => void;
                method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_431: () => void;
            };
            // 854 obf: bootstrap._bj
            js5ResourceProvider: unknown;
            // 854 obf: bootstrap._iv
            field_1662: unknown;
            // 854 obf: bootstrap.clientParameters
            clientParameters: { field_2597: { value: unknown } };
            // 854 obf: bootstrap._bwz
            field_2329: typeof GameStateManager;
            // 854 obf: bootstrap._clx
            field_3697: { method_2885: () => { method_2297: () => string } };
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_689: { left: number; field_684: number; top: number; field_685: number };
                  field_572: number;
                  field_573: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: class_101 | null | undefined = undefined;
        if (this.method_2693() !== -1) {
            {
                let var3: unknown = undefined;
                const var4 = arg0.method_2311();
                if (var4 !== undefined) {
                    const var5 = var4.method_2315();
                    if (var5 !== undefined) {
                        var3 = var5.method_3098();
                    }
                }
                const var6 = arg0.field_2343.method_1336(HardCodedSprites.field_2330.field_2331.field_587);
                var1 = (
                    this.method_3058 as ((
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
                              field_689: { left: number; field_684: number; top: number; field_685: number };
                              field_572: number;
                              field_573: number;
                              texture: unknown;
                          }
                        | null
                        | undefined) &
                        typeof this.method_3058
                )(
                    arg0.field_261,
                    arg0.js5ResourceProvider,
                    arg0.field_1662,
                    var3,
                    arg0.clientParameters.field_2597.value,
                    arg0.field_2329.method_2107(),
                    var6,
                    arg0.field_2329.getGraphicsDefaults()
                ) as
                    | {
                          field_689: { left: number; field_684: number; top: number; field_685: number };
                          field_572: number;
                          field_573: number;
                          texture: unknown;
                      }
                    | null
                    | undefined;
            }
        } else if (this.method_3050() !== -1) {
            var1 = this.method_3052() as
                | {
                      field_689: { left: number; field_684: number; top: number; field_685: number };
                      field_572: number;
                      field_573: number;
                      texture: unknown;
                  }
                | null
                | undefined;
            if (var1 === undefined) {
                var1 = null;
                this.method_3053(var1);
                const var7 = HTTPRequest.get(
                    arg0.field_3697.method_2885().method_2297() + '/img/image_' + this.method_3050() + '.png',
                    undefined,
                    false,
                    5e3,
                    'arraybuffer'
                );
                var7(this.method_3436(arg0));
            }
        } else {
            var2 = (this.method_3054 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_3054)(
                arg0.field_261,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var8 = this.method_2653();
            if (this === ComponentDrag.method_2520() && ComponentDrag.method_2534() && (ComponentDrag.method_2520() as { method_2675: () => number }).method_2675() === DragRenderBehaviour.field_3234) {
                var8 = Math.floor(var8 * field_6344);
            }
            if (var8 === 0) {
                return;
            }
            let var9 = this.method_594();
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
                const var20 = (var2 as { method_586: () => SpriteAtlasManager }).method_586();
                const var21 = (var20 as { method_564: (arg0: unknown) => unknown }).method_564(
                    (var2 as { method_571: () => unknown }).method_571()
                );
                var15 = (var21 as { field_570: number | undefined }).field_570;
                var16 = (var21 as { field_571: number | undefined }).field_571;
                var17 = (var21 as { field_572: number | undefined }).field_572;
                var18 = (var21 as { field_573: number | undefined }).field_573;
                var11 = (var21 as { field_689: { left: number } }).field_689.left;
                var12 = (var21 as { field_689: { field_684: number } }).field_689.field_684;
                var13 = (var21 as { field_689: { top: number } }).field_689.top;
                var14 = (var21 as { field_689: { field_685: number } }).field_689.field_685;
                var19 = var20.method_558();
            } else if (var1 !== undefined && var1 !== null) {
                var11 = var1.field_689.left;
                var12 = var1.field_689.field_684;
                var13 = var1.field_689.top;
                var14 = var1.field_689.field_685;
                var15 = 0;
                var16 = 0;
                var17 = var1.field_572;
                var18 = var1.field_573;
                var19 = var1.texture;
            }

            if (this.method_3027()) {
                let var22 = var15!;
                var15 = var17;
                var17 = var22;
                var22 = var11;
                var11 = var12;
                var12 = var22;
            }
            if (this.method_3025()) {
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
            let var28 = this.method_3017();
            if (var28 !== 0) {
                arg0.field_261.field_1369.method_755();
                arg0.field_261.enableScissorTest();
                var28 = -(var28 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_261.field_1369.method_1255 as ((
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
                        typeof arg0.field_261.field_1369.method_1255
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false, var28);
                arg0.field_261.field_1369.method_755();
                arg0.field_261.method_433();
            } else if (this.method_3019()) {
                arg0.field_261.method_430();
                arg0.field_261.method_1296(var24, var27, this.currentWidth, this.currentHeight);
                (
                    arg0.field_261.field_1369.method_1256 as ((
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
                        typeof arg0.field_261.field_1369.method_1256
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
                arg0.field_261.method_431();
            } else {
                (
                    arg0.field_261.field_1369.method_1253 as ((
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
                        typeof arg0.field_261.field_1369.method_1253
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
            }
        }
    }

    // 854 obf: bootstrap.bpl._dyi
    drawComponent(this: ClientSprite, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_3039() !== -1) {
            this.method_3435();
        } else {
            this.method_3437(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientSprite.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
