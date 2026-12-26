import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MainLogicManager } from '../../logic/MainLogicManager';
import { ClientSprite } from './ClientSprite';

const ClientComponentCompassBase: new (...args: ConstructorParameters<typeof ClientSprite>) => Omit<ClientSprite, 'method_2307'> =
    ClientSprite;

// Candidate method: _ebc = drawComponent

// 831 obf: bootstrap.boi
export class ClientComponentCompass extends ClientComponentCompassBase {
    // 831 obf: bootstrap.boi._mzu
    field_3537: Texture2D | undefined;

    // 831 obf: bootstrap.boi.<init>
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
        this.field_3537 = undefined;
    }

    // 831 obf: bootstrap.boi._mzv
    method_3081(
        this: ClientComponentCompass,
        arg0: {
            // 831 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 831 obf: bootstrap._bh
            field_936: {
                field_1543: {
                    method_1074: (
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
        if (this.field_3537 === undefined) {
            const var1 = arg0.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                (HardCodedSprites.field_2179.field_2183 as { field_1267: unknown }).field_1267,
                0,
                Js5FetchPriority.COPY
            );
            if (var1 === null) {
                return;
            }
            const var2 = RAWDecoder.method_477(var1 as Packet);
            const var3 = var2[0].getRGBA();
            this.field_3537 = new (
                Texture2D as (new (
                    arg0: {
                        field_1543: {
                            method_1074: (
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
            )(arg0.field_936, var2[0].getWidth(), var2[0].getHeight(), var3, false);
            this.field_3537.method_446();
        }
        const var4 = arg1 - (this.field_3537.getWidth() - this.getDataWidth()) / 2;
        const var5 = arg2 - (this.field_3537.getHeight() - this.getDataHeight()) / 2;
        const var6 = var4 + this.field_3537.getWidth();
        const var7 = var5 + this.field_3537.getHeight();
        const var8 = MainLogicManager.method_2996();
        arg0.field_936.field_1543.method_1074(var4, var5, var6, var7, 0xffffffff, 0, 0, 1, 1, this.field_3537, false, var8);
    }

    // 831 obf: bootstrap.boi._ebc
    method_2307(
        this: ClientComponentCompass,
        arg0: typeof InterfaceManager,
        arg1: {
            // 831 obf: bootstrap._bh
            field_936: {
                field_1543: {
                    method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_844: () => void;
                    method_1074: (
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
                method_764: () => void;
                method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                enableScissorTest: () => void;
                method_519: () => void;
                method_765: () => void;
            };
            // 831 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg0.method_3082()) {
            arg1.field_936.field_1543.method_1063(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_936.field_1543.method_844();
        arg1.field_936.method_764();
        arg1.field_936.method_766(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        arg1.field_936.enableScissorTest();
        this.method_3081(arg1, arg2, arg3);
        arg1.field_936.field_1543.method_844();
        arg1.field_936.method_519();
        arg1.field_936.method_765();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
