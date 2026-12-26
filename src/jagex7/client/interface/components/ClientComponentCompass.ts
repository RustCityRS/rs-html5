import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MainLogicManager } from '../../logic/MainLogicManager';
import { ClientSprite } from './ClientSprite';

const ClientComponentCompassBase: new (...args: ConstructorParameters<typeof ClientSprite>) => Omit<ClientSprite, 'drawComponent'> =
    ClientSprite;

// 855 obf: bootstrap.bxp
export class ClientComponentCompass extends ClientComponentCompassBase {
    // 855 obf: bootstrap.bxp._myf
    field_2494: Texture2D | undefined;

    // 855 obf: bootstrap.bxp.<init>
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
        this.field_2494 = undefined;
    }

    // 855 obf: bootstrap.bxp._myg
    method_2414(
        this: ClientComponentCompass,
        arg0: {
            // 855 obf: bootstrap._bj
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            // 855 obf: bootstrap._bi
            field_129: {
                field_1107: {
                    method_480: (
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
        if (this.field_2494 === undefined) {
            const var1 = arg0.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                HardCodedSprites.field_1324.field_1328.field_330,
                0,
                Js5FetchPriority.COPY
            );
            if (var1 === null) {
                return;
            }
            const var2 = RAWDecoder.method_143(var1 as Packet);
            const var3 = var2[0].getRGBA();
            this.field_2494 = new (
                Texture2D as (new (
                    arg0: {
                        field_1107: {
                            method_480: (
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
            )(arg0.field_129, var2[0].getWidth(), var2[0].getHeight(), var3, false);
            this.field_2494.method_105();
        }
        const var4 = arg1 - (this.field_2494.getWidth() - this.getDataWidth()) / 2;
        const var5 = arg2 - (this.field_2494.getHeight() - this.getDataHeight()) / 2;
        const var6 = var4 + this.field_2494.getWidth();
        const var7 = var5 + this.field_2494.getHeight();
        const var8 = MainLogicManager.method_2218();
        arg0.field_129.field_1107.method_480(var4, var5, var6, var7, 0xffffffff, 0, 0, 1, 1, this.field_2494, false, var8);
    }

    // 855 obf: bootstrap.bxp._dxt
    drawComponent(
        this: ClientComponentCompass,
        arg0: typeof InterfaceManager,
        arg1: {
            // 855 obf: bootstrap._bi
            field_129: {
                field_1107: {
                    method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_485: () => void;
                    method_480: (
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
                method_183: () => void;
                method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                enableScissorTest: () => void;
                method_186: () => void;
                method_184: () => void;
            };
            // 855 obf: bootstrap._bj
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg0.method_2415()) {
            arg1.field_129.field_1107.method_469(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_129.field_1107.method_485();
        arg1.field_129.method_183();
        arg1.field_129.method_185(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        arg1.field_129.enableScissorTest();
        this.method_2414(arg1, arg2, arg3);
        arg1.field_129.field_1107.method_485();
        arg1.field_129.method_186();
        arg1.field_129.method_184();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
