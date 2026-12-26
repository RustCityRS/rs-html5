import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { class_163 } from '../../../unidentified/class_163';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MainLogicManager } from '../../logic/MainLogicManager';

const ClientComponentCompassBase: new (...args: ConstructorParameters<typeof class_163>) => Omit<class_163, 'method_1761'> = class_163;

// Candidate method: _dxf = drawComponent

// 780 obf: bootstrap.bwq
export class ClientComponentCompass extends ClientComponentCompassBase {
    // 780 obf: bootstrap.bwq._mju
    field_3125: Texture2D | undefined;

    // 780 obf: bootstrap.bwq.<init>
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
        this.field_3125 = undefined;
    }

    // 780 obf: bootstrap.bwq._mjv
    method_2688(
        this: ClientComponentCompass,
        arg0: {
            // 780 obf: bootstrap._bo
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 780 obf: bootstrap._bk
            field_266: {
                field_927: {
                    method_1225: (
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
        if (this.field_3125 === undefined) {
            const var1 = arg0.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                (HardCodedSprites.field_3032.field_3036 as { field_327: unknown }).field_327,
                0,
                Js5FetchPriority.COPY
            );
            if (var1 === null) {
                return;
            }
            const var2 = RAWDecoder.method_699(var1 as Packet);
            const var3 = var2[0].getRGBA();
            this.field_3125 = new (
                Texture2D as (new (
                    arg0: {
                        field_927: {
                            method_1225: (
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
            )(arg0.field_266, var2[0].getWidth(), var2[0].getHeight(), var3, false);
            this.field_3125.method_617();
        }
        const var4 = arg1 - (this.field_3125.getWidth() - this.getDataWidth()) / 2;
        const var5 = arg2 - (this.field_3125.getHeight() - this.getDataHeight()) / 2;
        const var6 = var4 + this.field_3125.getWidth();
        const var7 = var5 + this.field_3125.getHeight();
        const var8 = MainLogicManager.method_2337();
        arg0.field_266.field_927.method_1225(var4, var5, var6, var7, 0xffffffff, 0, 0, 1, 1, this.field_3125, false, var8);
    }

    // 780 obf: bootstrap.bwq._dxf
    method_1761(
        this: ClientComponentCompass,
        arg0: typeof InterfaceManager,
        arg1: {
            // 780 obf: bootstrap._bk
            field_266: {
                field_927: {
                    method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_768: () => void;
                    method_1225: (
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
                method_748: () => void;
                method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                enableScissorTest: () => void;
                method_652: () => void;
                method_749: () => void;
            };
            // 780 obf: bootstrap._bo
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg0.method_2689()) {
            arg1.field_266.field_927.method_1217(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_266.field_927.method_768();
        arg1.field_266.method_748();
        arg1.field_266.method_750(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        arg1.field_266.enableScissorTest();
        this.method_2688(arg1, arg2, arg3);
        arg1.field_266.field_927.method_768();
        arg1.field_266.method_652();
        arg1.field_266.method_749();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
