import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { class_104 } from '../../../unidentified/class_104';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MainLogicManager } from '../../logic/MainLogicManager';

const ClientComponentCompassBase: new (...args: ConstructorParameters<typeof class_104>) => Omit<class_104, 'method_274'> = class_104;

// Candidate method: _dwm = drawComponent

// 783 obf: bootstrap.ej
export class ClientComponentCompass extends ClientComponentCompassBase {
    // 783 obf: bootstrap.ej._mjf
    field_3732: Texture2D | undefined;

    // 783 obf: bootstrap.ej.<init>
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
        this.field_3732 = undefined;
    }

    // 783 obf: bootstrap.ej._mjg
    method_3561(
        this: ClientComponentCompass,
        arg0: {
            // 783 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 783 obf: bootstrap._bh
            field_159: {
                field_215: {
                    method_1469: (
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
        if (this.field_3732 === undefined) {
            const var1 = arg0.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                (HardCodedSprites.field_2635.field_2639 as { field_634: unknown }).field_634,
                0,
                Js5FetchPriority.COPY
            );
            if (var1 === null) {
                return;
            }
            const var2 = RAWDecoder.method_172(var1 as Packet);
            const var3 = var2[0].getRGBA();
            this.field_3732 = new (
                Texture2D as (new (
                    arg0: {
                        field_215: {
                            method_1469: (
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
            )(arg0.field_159, var2[0].getWidth(), var2[0].getHeight(), var3, false);
            this.field_3732.method_184();
        }
        const var4 = arg1 - (this.field_3732.getWidth() - this.getDataWidth()) / 2;
        const var5 = arg2 - (this.field_3732.getHeight() - this.getDataHeight()) / 2;
        const var6 = var4 + this.field_3732.getWidth();
        const var7 = var5 + this.field_3732.getHeight();
        const var8 = MainLogicManager.method_3525();
        arg0.field_159.field_215.method_1469(var4, var5, var6, var7, 0xffffffff, 0, 0, 1, 1, this.field_3732, false, var8);
    }

    // 783 obf: bootstrap.ej._dwm
    method_274(
        this: ClientComponentCompass,
        arg0: typeof InterfaceManager,
        arg1: {
            // 783 obf: bootstrap._bh
            field_159: {
                field_215: {
                    method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_1120: () => void;
                    method_1469: (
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
                method_806: () => void;
                method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                enableScissorTest: () => void;
                method_809: () => void;
                method_807: () => void;
            };
            // 783 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg0.method_3562()) {
            arg1.field_159.field_215.method_35(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_159.field_215.method_1120();
        arg1.field_159.method_806();
        arg1.field_159.method_808(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        arg1.field_159.enableScissorTest();
        this.method_3561(arg1, arg2, arg3);
        arg1.field_159.field_215.method_1120();
        arg1.field_159.method_809();
        arg1.field_159.method_807();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
