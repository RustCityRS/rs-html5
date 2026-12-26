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

// 858 obf: bootstrap.beg
export class ClientComponentCompass extends ClientComponentCompassBase {
    // 858 obf: bootstrap.beg._myc
    field_2004: Texture2D | undefined;

    // 858 obf: bootstrap.beg.<init>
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
        this.field_2004 = undefined;
    }

    // 858 obf: bootstrap.beg._mye
    method_2414(
        this: ClientComponentCompass,
        arg0: {
            // 858 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            // 858 obf: bootstrap._bg
            field_33: {
                field_930: {
                    method_987: (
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
        if (this.field_2004 === undefined) {
            const var1 = arg0.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                HardCodedSprites.field_1435.field_1439.groupId,
                0,
                Js5FetchPriority.COPY
            );
            if (var1 === null) {
                return;
            }
            const var2 = RAWDecoder.loadSpriteGroup(var1 as Packet);
            const var3 = var2[0].getRGBA();
            this.field_2004 = new (
                Texture2D as (new (
                    arg0: {
                        field_930: {
                            method_987: (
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
            )(arg0.field_33, var2[0].getWidth(), var2[0].getHeight(), var3, false);
            this.field_2004.uploadState();
        }
        const var4 = arg1 - (this.field_2004.getWidth() - this.getDataWidth()) / 2;
        const var5 = arg2 - (this.field_2004.getHeight() - this.getDataHeight()) / 2;
        const var6 = var4 + this.field_2004.getWidth();
        const var7 = var5 + this.field_2004.getHeight();
        const var8 = MainLogicManager.method_2257();
        arg0.field_33.field_930.method_987(var4, var5, var6, var7, 0xffffffff, 0, 0, 1, 1, this.field_2004, false, var8);
    }

    // 858 obf: bootstrap.beg._dyi
    drawComponent(
        this: ClientComponentCompass,
        arg0: typeof InterfaceManager,
        arg1: {
            // 858 obf: bootstrap._bg
            field_33: {
                field_930: {
                    method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_486: () => void;
                    method_987: (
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
                pushClipping: () => void;
                setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                enableScissorTest: () => void;
                disableScissorTest: () => void;
                popClipping: () => void;
            };
            // 858 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        if (!arg0.method_2415()) {
            arg1.field_33.field_930.method_979(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        arg1.field_33.field_930.method_486();
        arg1.field_33.pushClipping();
        arg1.field_33.setClipping(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight());
        arg1.field_33.enableScissorTest();
        this.method_2414(arg1, arg2, arg3);
        arg1.field_33.field_930.method_486();
        arg1.field_33.disableScissorTest();
        arg1.field_33.popClipping();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
