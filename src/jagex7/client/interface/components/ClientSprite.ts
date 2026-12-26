import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { FontProvider } from '../../draw/FontProvider';
import type { GameStateManager } from '../../GameStateManager';
import type { SpriteAtlasManager } from '../../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../../../Client';
import type { class_84 } from '../../../unidentified/class_84';

import type { Packet } from '../../../bytepacking/Packet';
import type { class_62 } from '../../../unidentified/class_62';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { Sprite } from '../../../game/runetek5/config/iftype/components/Sprite';
import { HTTPRequest } from '../../../hal/http/HTTPRequest';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { PNG } from '../../../image/PNG';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { ComponentDrag } from '../ComponentDrag';

// 855 obf: bootstrap.jq
export interface ClientSprite extends Sprite {
    // 855 obf: bootstrap.jq._uqk
    method_2290(): void;

    // 855 obf: bootstrap.jq._uql
    method_2291(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            field_1107: class_84;
            enableScissorTest: () => void;
            method_186: () => void;
            method_183: () => void;
            method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_184: () => void;
        };
    }): (arg0: {
        // 855 obf: bootstrap.status
        status: number;
        // 855 obf: bootstrap.response
        response: unknown;
    }) => void;

    // 855 obf: bootstrap.jq._uqn
    method_2292(arg0: typeof Client, arg1: number, arg2: number): undefined;

    // 855 obf: bootstrap.jq._dxt
    drawComponent(arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void;
}

// 855 obf: bootstrap.jq

// 855 obf: bootstrap.jq.<init>
// 855 obf: bootstrap.jq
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
    // 855 obf: bootstrap.jq.<init>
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

    // 855 obf: bootstrap.jq.<init>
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
    // 855 obf: bootstrap.jq.prototype
    prototype: Pick<ClientSprite, 'method_2290' | 'method_2291' | 'method_2292' | 'drawComponent'>;
};
BrowserRuntime.method_15(Sprite, ClientSprite);
// 855 obf: bootstrap.jq.b
const field_5737 = -0.5;
// 855 obf: bootstrap.jq
class ClientSpriteMethods {
    // 855 obf: bootstrap.jq._uqk
    method_2290(): void {}

    // 855 obf: bootstrap.jq._uql
    method_2291(
        this: ClientSprite,
        arg0: {
            // 855 obf: bootstrap._bi
            field_129: {
                field_1107: class_84;
                enableScissorTest: () => void;
                method_186: () => void;
                method_183: () => void;
                method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_184: () => void;
            };
        }
    ): (arg0: {
        // 855 obf: bootstrap.status
        status: number;
        // 855 obf: bootstrap.response
        response: unknown;
    }) => void {
        const var1 = this;
        return (arg0_2): void => {
            if (arg0_2.status === 200) {
                const var1_2 = new PNG({
                    field_1731: arg0_2.response,
                    field_1732: false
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
                )(arg0.field_129, var1_2.getWidth(), var1_2.getHeight(), var1_2.method_1546(), false);
                var2.method_105();
                var1.method_2262({
                    texture: var2,
                    field_145: 1,
                    field_147: 1,
                    field_138: {
                        left: 0,
                        field_156: 0,
                        top: 0,
                        field_157: 0
                    }
                });
            } else {
                var1.method_2262(undefined);
            }
        };
    }

    // 855 obf: bootstrap.jq._uqn
    method_2292(
        this: ClientSprite,
        arg0: {
            // 855 obf: bootstrap._cka
            method_1149: () => { method_1150: () => { method_2286: () => unknown } };
            // 855 obf: bootstrap._cku
            field_1601: typeof FontProvider;
            // 855 obf: bootstrap._bi
            field_129: {
                field_1107: class_84;
                enableScissorTest: () => void;
                method_186: () => void;
                method_183: () => void;
                method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_184: () => void;
            };
            // 855 obf: bootstrap._bj
            js5ResourceProvider: unknown;
            // 855 obf: bootstrap._il
            field_1634: unknown;
            // 855 obf: bootstrap.clientParameters
            clientParameters: { field_1633: { value: unknown } };
            // 855 obf: bootstrap._bwq
            field_1322: typeof GameStateManager;
            // 855 obf: bootstrap._cle
            field_2463: { method_2288: () => { method_2289: () => string } };
        },
        arg1: number,
        arg2: number
    ): undefined {
        let var1:
            | {
                  field_138: { left: number; field_156: number; top: number; field_157: number };
                  field_145: number;
                  field_147: number;
                  texture: unknown;
              }
            | null
            | undefined = undefined;
        let var2: class_62 | null | undefined = undefined;
        if (this.method_1259() !== -1) {
            {
                let var3: unknown = undefined;
                const var4 = arg0.method_1149();
                if (var4 !== undefined) {
                    const var5 = var4.method_1150();
                    if (var5 !== undefined) {
                        var3 = var5.method_2286();
                    }
                }
                const var6 = arg0.field_1601.method_1200(HardCodedSprites.field_1324.field_1325.field_330);
                var1 = (
                    this.method_2267 as ((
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
                              field_138: { left: number; field_156: number; top: number; field_157: number };
                              field_145: number;
                              field_147: number;
                              texture: unknown;
                          }
                        | null
                        | undefined) &
                        typeof this.method_2267
                )(
                    arg0.field_129,
                    arg0.js5ResourceProvider,
                    arg0.field_1634,
                    var3,
                    arg0.clientParameters.field_1633.value,
                    arg0.field_1322.method_2287(),
                    var6,
                    arg0.field_1322.getGraphicsDefaults()
                ) as
                    | {
                          field_138: { left: number; field_156: number; top: number; field_157: number };
                          field_145: number;
                          field_147: number;
                          texture: unknown;
                      }
                    | null
                    | undefined;
            }
        } else if (this.method_2259() !== -1) {
            var1 = this.method_2261() as
                | {
                      field_138: { left: number; field_156: number; top: number; field_157: number };
                      field_145: number;
                      field_147: number;
                      texture: unknown;
                  }
                | null
                | undefined;
            if (var1 === undefined) {
                var1 = null;
                this.method_2262(var1);
                const var7 = HTTPRequest.get(
                    arg0.field_2463.method_2288().method_2289() + '/img/image_' + this.method_2259() + '.png',
                    undefined,
                    false,
                    5e3,
                    'arraybuffer'
                );
                var7(this.method_2291(arg0));
            }
        } else {
            var2 = (this.method_2263 as ((arg0: unknown, arg1: unknown) => null | undefined) & typeof this.method_2263)(
                arg0.field_129,
                arg0.js5ResourceProvider
            );
        }

        if ((var2 !== undefined && var2 !== null) || (var1 !== undefined && var1 !== null)) {
            let var8 = this.method_2138();
            if (this === ComponentDrag.method_1247() && ComponentDrag.method_1273() && (ComponentDrag.method_1247() as { method_2155: () => number }).method_2155() === DragRenderBehaviour.field_2365) {
                var8 = Math.floor(var8 * field_5737);
            }
            if (var8 === 0) {
                return;
            }
            let var9 = this.method_597();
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
                const var20 = (var2 as { method_491: () => SpriteAtlasManager }).method_491();
                const var21 = (var20 as { method_120: (arg0: unknown) => unknown }).method_120(
                    (var2 as { method_204: () => unknown }).method_204()
                );
                var15 = (var21 as { field_144: number | undefined }).field_144;
                var16 = (var21 as { field_146: number | undefined }).field_146;
                var17 = (var21 as { field_145: number | undefined }).field_145;
                var18 = (var21 as { field_147: number | undefined }).field_147;
                var11 = (var21 as { field_138: { left: number } }).field_138.left;
                var12 = (var21 as { field_138: { field_156: number } }).field_138.field_156;
                var13 = (var21 as { field_138: { top: number } }).field_138.top;
                var14 = (var21 as { field_138: { field_157: number } }).field_138.field_157;
                var19 = var20.method_114();
            } else if (var1 !== undefined && var1 !== null) {
                var11 = var1.field_138.left;
                var12 = var1.field_138.field_156;
                var13 = var1.field_138.top;
                var14 = var1.field_138.field_157;
                var15 = 0;
                var16 = 0;
                var17 = var1.field_145;
                var18 = var1.field_147;
                var19 = var1.texture;
            }

            if (this.method_2235()) {
                let var22 = var15!;
                var15 = var17;
                var17 = var22;
                var22 = var11;
                var11 = var12;
                var12 = var22;
            }
            if (this.method_2233()) {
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
            let var28 = this.method_2225();
            if (var28 !== 0) {
                arg0.field_129.field_1107.method_485();
                arg0.field_129.enableScissorTest();
                var28 = -(var28 & 65535) * (Math.PI / 32768);
                (
                    arg0.field_129.field_1107.method_480 as ((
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
                        typeof arg0.field_129.field_1107.method_480
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false, var28);
                arg0.field_129.field_1107.method_485();
                arg0.field_129.method_186();
            } else if (this.method_2227()) {
                arg0.field_129.method_183();
                arg0.field_129.method_1088(var24, var27, this.currentWidth, this.currentHeight);
                (
                    arg0.field_129.field_1107.method_481 as ((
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
                        typeof arg0.field_129.field_1107.method_481
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
                arg0.field_129.method_184();
            } else {
                (
                    arg0.field_129.field_1107.method_478 as ((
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
                        typeof arg0.field_129.field_1107.method_478
                )(var24, var27, var25, var26, var10, var15, var16, var17, var18, var19, false);
            }
        }
    }

    // 855 obf: bootstrap.jq._dxt
    drawComponent(this: ClientSprite, arg0: unknown, arg1: typeof Client, arg2: number, arg3: number): void {
        if (this.method_2247() !== -1) {
            this.method_2290();
        } else {
            this.method_2292(arg1, arg2, arg3);
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientSprite.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
