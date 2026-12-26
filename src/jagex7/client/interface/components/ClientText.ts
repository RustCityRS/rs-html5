import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 854 obf: bootstrap.bvy
export class ClientText extends Text {
    // 854 obf: bootstrap.bvy.<init>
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

    // 854 obf: bootstrap.bvy._xtz
    method_3449(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText.field_2158[
                    (globalThis as typeof globalThis & { field_2833: { clientParameters: { field_2597: { value: { id: number } } } } })
                        .field_2833.clientParameters.field_2597.value.id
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
                LocalisedText.field_2156[
                    (globalThis as typeof globalThis & { field_2833: { clientParameters: { field_2597: { value: { id: number } } } } })
                        .field_2833.clientParameters.field_2597.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 854 obf: bootstrap.bvy._dyi
    override drawComponent(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 854 obf: bootstrap._clm
            field_2343: unknown;
            // 854 obf: bootstrap._iv
            field_1662: { method_1522: (arg0: number, arg1: number) => { getName: () => string; method_3072: () => number } };
            // 854 obf: bootstrap._cnw
            field_2344: typeof MiniMenu;
            // 854 obf: bootstrap.clientParameters
            clientParameters: { field_2597: { value: { id: number } } };
        },
        arg2: number,
        arg3: number
    ): undefined {
        const var1 = (this.method_1336 as ((arg0: unknown) => unknown) & typeof this.method_1336)(arg1.field_2343);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2337 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string;
        if (this.method_2693() !== -1) {
            const var4 = arg1.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, this.method_2693());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_3033();
            if ((var4.method_3072() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_3449(var5);
            }
        } else if (this.method_2626() === ComponentClientCode.field_3290) {
            var3 = arg1.field_2344.method_3447();
            if (var2 !== null && arg1.field_2344.method_3448() !== null) {
                var2 = arg1.field_2344.method_3448() as { field_1378: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_2735()) {
            var3 = LocalisedText.field_944[arg1.clientParameters.field_2597.value.id];
        } else {
            var3 = this.method_2692();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_1326 as ((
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
                typeof FontRenderer.method_1326
        )(
            var3,
            arg2,
            arg3,
            var1 as {
                method_1320: () => { method_98: () => unknown; method_99: () => unknown; method_100: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_3088(),
            this.method_3090(),
            this.method_3086(),
            this.method_3094(),
            this.getRGBA(),
            this.method_3092() ? 255 : undefined,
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
