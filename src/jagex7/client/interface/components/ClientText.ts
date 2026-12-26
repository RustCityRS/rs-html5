import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 783 obf: bootstrap.bhy
export class ClientText extends Text {
    // 783 obf: bootstrap.bhy.<init>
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
    }

    // 783 obf: bootstrap.bhy._wac
    method_3381(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText.field_2019[
                    (globalThis as typeof globalThis & { field_2814: { clientParameters: { field_2271: { value: { id: number } } } } })
                        .field_2814.clientParameters.field_2271.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        if (var1.length > 6) {
            return (
                ' <col=ffffff>' +
                var1.substring(0, var1.length - 4) +
                LocalisedText.field_2017[
                    (globalThis as typeof globalThis & { field_2814: { clientParameters: { field_2271: { value: { id: number } } } } })
                        .field_2814.clientParameters.field_2271.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 783 obf: bootstrap.bhy._dwm
    override method_274(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 783 obf: bootstrap._cjx
            field_2677: unknown;
            // 783 obf: bootstrap._ie
            field_2052: { method_2019: (arg0: number, arg1: number) => { getName: () => string; method_2564: () => number } };
            // 783 obf: bootstrap._ckf
            field_2703: typeof MiniMenu;
            // 783 obf: bootstrap.clientParameters
            clientParameters: { field_2271: { value: { id: number } } };
        },
        arg2: number,
        arg3: number
    ): undefined {
        const var1 = (this.method_1144 as ((arg0: unknown) => unknown) & typeof this.method_1144)(arg1.field_2677);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.field_2642 as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string | undefined;
        if (this.method_270() !== -1) {
            const var4 = arg1.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, this.method_270());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_2552();
            if ((var4.method_2564() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_3381(var5);
            }
        } else if (this.method_3008() !== -1) {
        } else if (this.method_200() === ComponentClientCode.field_52) {
            var3 = arg1.field_2703.method_3379();
            if (var2 !== null && arg1.field_2703.method_3380() !== null) {
                var2 = arg1.field_2703.method_3380() as { field_970: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_2524()) {
            var3 = LocalisedText.field_519[arg1.clientParameters.field_2271.value.id];
        } else {
            var3 = this.method_269();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_785 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: unknown,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: number,
                arg10: number,
                arg11: number | undefined,
                arg12: typeof var2,
                arg13: undefined
            ) => void) &
                typeof FontRenderer.method_785
        )(
            var3,
            arg2,
            arg3,
            var1 as {
                method_772: () => { method_778: () => unknown; method_773: () => unknown; method_779: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_3370(),
            this.method_3372(),
            this.method_3368(),
            this.method_3376(),
            this.getRGBA(),
            this.method_3374() ? 255 : undefined,
            var2,
            undefined
        );
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
