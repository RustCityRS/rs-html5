import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 858 obf: bootstrap.bf
export class ClientText extends Text {
    // 858 obf: bootstrap.bf.<init>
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

    // 858 obf: bootstrap.bf._xuc
    method_2418(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText._THOUSANDS_SUFFIX2[
                    (globalThis as typeof globalThis & { field_1686: { clientParameters: { LANG: { value: { id: number } } } } }).field_1686
                        .clientParameters.LANG.value.id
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
                LocalisedText._MILLION_SUFFIX[
                    (globalThis as typeof globalThis & { field_1686: { clientParameters: { LANG: { value: { id: number } } } } }).field_1686
                        .clientParameters.LANG.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 858 obf: bootstrap.bf._dyi
    override drawComponent(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 858 obf: bootstrap._cmh
            field_1582: unknown;
            // 858 obf: bootstrap._ib
            configProvider: { getConfigType: (arg0: number, arg1: number) => { getName: () => string; getStackable: () => number } };
            // 858 obf: bootstrap._cof
            miniMenu: typeof MiniMenu;
            // 858 obf: bootstrap.clientParameters
            clientParameters: { LANG: { value: { id: number } } };
        },
        arg2: number,
        arg3: unknown
    ): undefined {
        const var1 = (this.method_904 as ((arg0: unknown) => unknown) & typeof this.method_904)(arg1.field_1582);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1442 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string;
        if (this.method_1550() !== -1) {
            const var4 = arg1.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, this.method_1550());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_1573();
            if ((var4.getStackable() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_2418(var5);
            }
        } else if (this.getClientCode() === ComponentClientCode.CLIENTCODE_MOUSE_OVER_TEXT) {
            var3 = arg1.miniMenu.method_2416();
            if (var2 !== null && arg1.miniMenu.method_2417() !== null) {
                var2 = arg1.miniMenu.method_2417() as { field_923: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_1683()) {
            var3 = LocalisedText.field_909[arg1.clientParameters.LANG.value.id];
        } else {
            var3 = this.method_1549();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_894 as ((
                arg0: string,
                arg1: number,
                arg2: typeof arg3,
                arg3_2: typeof var1,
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
                typeof FontRenderer.method_894
        )(
            var3,
            arg2,
            arg3,
            var1,
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_1772(),
            this.method_1774(),
            this.method_1770(),
            this.method_1778(),
            this.getRGBA(),
            this.method_1776() ? 255 : undefined,
            var2,
            undefined
        );
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
