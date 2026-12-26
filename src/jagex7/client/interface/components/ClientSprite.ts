import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { FontProvider } from '../../draw/FontProvider';
import type { GameStateManager } from '../../GameStateManager';
import type { SpriteAtlasManager } from '../../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../../../Client';
import type { GUIBase } from '../../../graphics/runetek7/gui/GUIBase';

import type { Packet } from '../../../bytepacking/Packet';
import type { SpriteAtlasReference } from '../../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../../../game/runetek5/config/iftype/components/Sprite';
import { HTTPRequest } from '../../../hal/http/HTTPRequest';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { PNG } from '../../../image/PNG';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { ComponentDrag } from '../ComponentDrag';

// 858 obf: bootstrap.cav
export interface ClientSprite extends Sprite {
    // 858 obf: bootstrap.cav._uoy
    method_1636(): void;

    // 858 obf: bootstrap.cav._uoz
    method_1637(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            field_930: GUIBase;
            enableScissorTest: () => void;
            disableScissorTest: () => void;
            pushClipping: () => void;
            setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            popClipping: () => void;
        };
    }): (arg0: {
        // 858 obf: bootstrap.status
        status: number;
        // 858 obf: bootstrap.response
        response: unknown;
    }) => void;

    // 858 obf: bootstrap.cav._upb
    method_1638(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 858 obf: bootstrap.cav._dyi
    drawComponent(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 858 obf: bootstrap.cav

// 858 obf: bootstrap.cav.<init>
// 858 obf: bootstrap.cav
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
    BrowserRuntime.method_15(this, Sprite, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 858 obf: bootstrap.cav.<init>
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

    // 858 obf: bootstrap.cav.<init>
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
    // 858 obf: bootstrap.cav.prototype
    prototype: Pick<ClientSprite, 'method_1636' | 'method_1637' | 'method_1638' | 'drawComponent'>;
};
BrowserRuntime.method_14(Sprite, ClientSprite);
// 858 obf: bootstrap.cav.b
const field_4036 = -0.5;
// 858 obf: bootstrap.cav
class ClientSpriteMethods {
    // 858 obf: bootstrap.cav._uoy
    method_1636(): void {}

    // 858 obf: bootstrap.cav._uoz
    method_1637(
        this: ClientSprite,
        arg0: {
            // 858 obf: bootstrap._bg
            field_33: {
                field_930: GUIBase;
                enableScissorTest: () => void;
                disableScissorTest: () => void;
                pushClipping: () => void;
                setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                popClipping: () => void;
            };
        }
    ): (arg0: {
        // 858 obf: bootstrap.status
        status: number;
        // 858 obf: bootstrap.response
        response: unknown;
    }) => void {
        const var1 = this;
        return (arg0_2): void => {
            if (arg0_2.status === 200) {
                const var1_2 = (PNG as ((arg0: { field_1041: unknown; field_1042: false }) => PNG) & typeof PNG)({
                    field_1041: arg0_2.response,
                    field_1042: false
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
                )(arg0.field_33, var1_2.getWidth(), var1_2.getHeight(), var1_2.getPixels(), false);
                var2.uploadState();
                var1.method_1593({
                    texture: var2,
                    field_316: 1,
                    field_317: 1,
                    field_402: {
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0
                    }
                });
            } else {
                var1.method_1593(undefined);
            }
        };
    }

    // 858 obf: bootstrap.cav._upb
    method_1638(
        this: ClientSprite,
        arg0: {
            // 858 obf: bootstrap._cll
            getUserDetails: () => { getPlayer: () => { method_1633: () => unknown } };
            // 858 obf: bootstrap._cmh
            field_1582: typeof FontProvider;
            // 858 obf: bootstrap._bg
            field_33: {
                field_930: GUIBase;
                enableScissorTest: () => void;
                disableScissorTest: () => void;
                pushClipping: () => void;
                setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                popClipping: () => void;
            };
            // 858 obf: bootstrap._bi
            js5ResourceProvider: unknown;
            // 858 obf: bootstrap._ib
            configProvider: unknown;
            // 858 obf: bootstrap.clientParameters
            clientParameters: { LANG: { value: unknown } };
            // 858 obf: bootstrap._bxu
            field_1434: typeof GameStateManager;
            // 858 obf: bootstrap._cmp
            worldSwitcher: { method_1635: () => { getHTTPURL: () => string } };
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_402: { left: number; right: number; top: number; bottom: number };
                  field_316: number;
                  field_317: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: SpriteAtlasReference | null | undefined = undefined;
        if (this.method_1550() !== -1) {
            {
                let var3: unknown = undefined;
                const var4 = arg0.getUserDetails();
                if (var4 !== undefined) {
                    const var5 = var4.getPlayer();
                    if (var5 !== undefined) {
                        var3 = var5.method_1633();
                    }
                }
                const var6 = arg0.field_1582.method_904(HardCodedSprites.field_1435.field_1436.groupId);
                var1 = (
                    this.method_1598 as ((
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
                              field_402: { left: number; right: number; top: number; bottom: number };
                              field_316: number;
                              field_317: number;
                              texture: unknown;
                          }
                        | null
                        | undefined) &
                        typeof this.method_1598
                )(
                    arg0.field_33,
                    arg0.js5ResourceProvider,
                    arg0.configProvider,
                    var3,
                    arg0.clientParameters.LANG.value,
                    arg0.field_1434.method_1634(),
                    var6,
                    arg0.field_1434.getGraphicsDefaults()
                ) as
                    | {
                          field_402: { left: number; right: number; top: number; bottom: number };
                          field_316: number;
                          field_317: number;
                          texture: unknown;
                      }
                    | null
                    | undefined;
            }
        } else if (this.method_1590() !== -1) {
            var1 = this.method_1592() as
                | {
                      field_402: { left: number; right: number; top: number; bottom: number };
                      field_316: number;
                      field_317: number;
                      texture: unknown;
                  }
                | null
                | undefined;
            if (var1 === undefined) {
                var1 = null;
                this.method_1593(var1);
                const var7 = HTTPRequest.get(
                    arg0.worldSwitcher.method_1635().getHTTPURL() + '/img/image_' + this.method_1590() + '.png',
                    undefined,
                    false,
                    5e3,
                    'arraybuffer'
                );
                var7(this.method_1637(arg0));
            }
        } else {
            var2 = (this.method_1594 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_1594)(
                arg0.field_33,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var8 = this.getAlpha();
            if (this === ComponentDrag.method_1606() && ComponentDrag.method_1620() && (ComponentDrag.method_1606() as { method_1535: () => number }).method_1535() === DragRenderBehaviour.field_1522) {
                var8 = Math.floor(var8 * field_4036);
            }
            if (var8 === 0) {
                return;
            }
            let var9 = this.getRGB();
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
                const var20 = (var2 as { method_409: () => SpriteAtlasManager }).method_409();
                const var21 = (var20 as { method_321: (arg0: unknown) => unknown }).method_321(
                    (var2 as { method_394: () => unknown }).method_394()
                );
                var15 = (var21 as { field_314: number | undefined }).field_314;
                var16 = (var21 as { field_315: number | undefined }).field_315;
                var17 = (var21 as { field_316: number | undefined }).field_316;
                var18 = (var21 as { field_317: number | undefined }).field_317;
                var11 = (var21 as { field_402: { left: number } }).field_402.left;
                var12 = (var21 as { field_402: { right: number } }).field_402.right;
                var13 = (var21 as { field_402: { top: number } }).field_402.top;
                var14 = (var21 as { field_402: { bottom: number } }).field_402.bottom;
                var19 = var20.method_315();
            } else if (var1 !== undefined && var1 !== null) {
                var11 = var1.field_402.left;
                var12 = var1.field_402.right;
                var13 = var1.field_402.top;
                var14 = var1.field_402.bottom;
                var15 = 0;
                var16 = 0;
                var17 = var1.field_316;
                var18 = var1.field_317;
                var19 = var1.texture;
            }

            if (this.method_1567()) {
                let var22 = var15!;
                var15 = var17;
                var17 = var22;
                var22 = var11;
                var11 = var12;
                var12 = var22;
            }
            if (this.method_1565()) {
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
            let var28 = this.method_1557();
            if (var28 !== 0) {
                arg0.field_33.field_930.method_486();
                arg0.field_33.enableScissorTest();
                var28 = -(var28 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_33.field_930.method_987 as ((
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
                        typeof arg0.field_33.field_930.method_987
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false, var28);
                arg0.field_33.field_930.method_486();
                arg0.field_33.disableScissorTest();
            } else if (this.method_1559()) {
                arg0.field_33.pushClipping();
                arg0.field_33.setSubClipping(var24, var27, this.currentWidth, this.currentHeight);
                (
                    arg0.field_33.field_930.method_905 as ((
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
                        typeof arg0.field_33.field_930.method_905
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
                arg0.field_33.popClipping();
            } else {
                (
                    arg0.field_33.field_930.method_882 as ((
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
                        typeof arg0.field_33.field_930.method_882
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
            }
        }
    }

    // 858 obf: bootstrap.cav._dyi
    drawComponent(this: ClientSprite, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_1579() !== -1) {
            this.method_1636();
        } else {
            this.method_1638(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientSprite.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
