import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MainLogicManager } from '../../logic/MainLogicManager';
import { ClientSprite } from './ClientSprite';

const ClientComponentCompassBase: new (...args: ConstructorParameters<typeof ClientSprite>) => Omit<ClientSprite, 'method_20'> =
    ClientSprite;

// Candidate method: _eaz = drawComponent

// 822 obf: bootstrap.bry
export class ClientComponentCompass extends ClientComponentCompassBase {
    // 822 obf: bootstrap.bry._mtb
    field_3466: Texture2D | undefined;

    // 822 obf: bootstrap.bry.<init>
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
        this.field_3466 = undefined;
    }

    // 822 obf: bootstrap.bry._mtc
    method_3299(
        this: ClientComponentCompass,
        arg0: {
            // 822 obf: bootstrap._bj
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 822 obf: bootstrap._bi
            field_236: {
                field_844: {
                    method_1214: (
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number,
                        arg9: Texture2D | undefined,
                        arg10: boolean,
                        arg11: unknown
                    ) => void;
                };
            };
        },
        arg1: number,
        arg2: number
    ): undefined {
        if (this.field_3466 === undefined) {
            const var1 = arg0.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                (HardCodedSprites.field_1746.field_1750 as { field_614: unknown }).field_614,
                0,
                Js5FetchPriority.COPY
            );
            if (var1 === null) {
                return;
            }
            const var2 = RAWDecoder.method_494(var1 as Packet);
            const var3 = var2[0].getRGBA();
            this.field_3466 = new (
                Texture2D as (new (
                    arg0: {
                        field_844: {
                            method_1214: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9: Texture2D | undefined,
                                arg10: boolean,
                                arg11: unknown
                            ) => void;
                        };
                    },
                    arg1: number,
                    arg2: number,
                    arg3: typeof var3,
                    arg4: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(arg0.field_236, var2[0].getWidth(), var2[0].getHeight(), var3, false);
            this.field_3466.method_169();
        }
        const var4 = arg1 - (this.field_3466.getWidth() - this.getDataWidth()) / 2;
        const var5 = arg2 - (this.field_3466.getHeight() - this.getDataHeight()) / 2;
        const var6 = var4 + this.field_3466.getWidth();
        const var7 = var5 + this.field_3466.getHeight();
        const var8 = MainLogicManager.method_2527();
        arg0.field_236.field_844.method_1214(var4, var5, var6, var7, 0xffffffff, 0, 0, 1, 1, this.field_3466, false, var8);
    }

    // 822 obf: bootstrap.bry._eaz
    method_20(
        this: ClientComponentCompass,
        arg0: typeof InterfaceManager,
        arg1: {
            // 822 obf: bootstrap._bi
            field_236: {
                field_844: {
                    method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_601: () => void;
                    method_1214: (
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number,
                        arg9: Texture2D | undefined,
                        arg10: boolean,
                        arg11: unknown
                    ) => void;
                };
                method_176: () => void;
                method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                enableScissorTest: () => void;
                method_179: () => void;
                method_177: () => void;
            };
            // 822 obf: bootstrap._bj
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg0.method_3300()) {
            arg1.field_236.field_844.method_1206(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_236.field_844.method_601();
        arg1.field_236.method_176();
        arg1.field_236.method_178(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        arg1.field_236.enableScissorTest();
        this.method_3299(arg1, arg2, arg3);
        arg1.field_236.field_844.method_601();
        arg1.field_236.method_179();
        arg1.field_236.method_177();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
