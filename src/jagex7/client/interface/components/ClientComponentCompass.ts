import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { class_141 } from '../../../unidentified/class_141';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MainLogicManager } from '../../logic/MainLogicManager';

const ClientComponentCompassBase: new (...args: ConstructorParameters<typeof class_141>) => Omit<class_141, 'method_2626'> = class_141;

// Candidate method: _dyp = drawComponent

// 789 obf: bootstrap.bxr
export class ClientComponentCompass extends ClientComponentCompassBase {
    // 789 obf: bootstrap.bxr._mog
    field_3382: Texture2D | undefined;

    // 789 obf: bootstrap.bxr.<init>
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
        this.field_3382 = undefined;
    }

    // 789 obf: bootstrap.bxr._moh
    method_3109(
        this: ClientComponentCompass,
        arg0: {
            // 789 obf: bootstrap._bk
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 789 obf: bootstrap._bj
            field_259: {
                field_928: {
                    method_1199: (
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
        if (this.field_3382 === undefined) {
            const var1 = arg0.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                (HardCodedSprites.field_1498.field_1502 as { field_480: unknown }).field_480,
                0,
                Js5FetchPriority.COPY
            );
            if (var1 === null) {
                return;
            }
            const var2 = RAWDecoder.method_231(var1 as Packet);
            const var3 = var2[0].getRGBA();
            this.field_3382 = new (
                Texture2D as (new (
                    arg0: {
                        field_928: {
                            method_1199: (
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
            )(arg0.field_259, var2[0].getWidth(), var2[0].getHeight(), var3, false);
            this.field_3382.method_182();
        }
        const var4 = arg1 - (this.field_3382.getWidth() - this.getDataWidth()) / 2;
        const var5 = arg2 - (this.field_3382.getHeight() - this.getDataHeight()) / 2;
        const var6 = var4 + this.field_3382.getWidth();
        const var7 = var5 + this.field_3382.getHeight();
        const var8 = MainLogicManager.method_2018();
        arg0.field_259.field_928.method_1199(var4, var5, var6, var7, 0xffffffff, 0, 0, 1, 1, this.field_3382, false, var8);
    }

    // 789 obf: bootstrap.bxr._dyp
    method_2626(
        this: ClientComponentCompass,
        arg0: typeof InterfaceManager,
        arg1: {
            // 789 obf: bootstrap._bj
            field_259: {
                field_928: {
                    method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_870: () => void;
                    method_1199: (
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
                method_191: () => void;
                method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                enableScissorTest: () => void;
                method_194: () => void;
                method_192: () => void;
            };
            // 789 obf: bootstrap._bk
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg0.method_3110()) {
            arg1.field_259.field_928.method_1191(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_259.field_928.method_870();
        arg1.field_259.method_191();
        arg1.field_259.method_193(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        arg1.field_259.enableScissorTest();
        this.method_3109(arg1, arg2, arg3);
        arg1.field_259.field_928.method_870();
        arg1.field_259.method_194();
        arg1.field_259.method_192();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
