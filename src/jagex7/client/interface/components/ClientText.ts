import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// Candidate method: _eaz = drawComponent

// 822 obf: bootstrap.pd
export class ClientText extends Text {
    // 822 obf: bootstrap.pd.<init>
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

    // 822 obf: bootstrap.pd._xfr
    method_3306(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText.field_2503[
                    (globalThis as typeof globalThis & { field_1611: { clientParameters: { field_2564: { value: { id: number } } } } })
                        .field_1611.clientParameters.field_2564.value.id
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
                LocalisedText.field_2501[
                    (globalThis as typeof globalThis & { field_1611: { clientParameters: { field_2564: { value: { id: number } } } } })
                        .field_1611.clientParameters.field_2564.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 822 obf: bootstrap.pd._eaz
    override method_20(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 822 obf: bootstrap._ckz
            field_2579: unknown;
            // 822 obf: bootstrap._ir
            field_1488: { method_1505: (arg0: number, arg1: number) => { getName: () => string; method_3198: () => number } };
            // 822 obf: bootstrap._cng
            field_3362: typeof MiniMenu;
            // 822 obf: bootstrap.clientParameters
            clientParameters: { field_2564: { value: { id: number } } };
        },
        arg2: number,
        arg3: number
    ): undefined {
        const var1 = (this.method_783 as ((arg0: unknown) => unknown) & typeof this.method_783)(arg1.field_2579);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1753 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string;
        if (this.method_2857() !== -1) {
            const var4 = arg1.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, this.method_2857());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_2897();
            if ((var4.method_3198() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_3306(var5);
            }
        } else if (this.method_2789() === ComponentClientCode.field_3112) {
            var3 = arg1.field_3362.method_3304();
            if (var2 !== null && arg1.field_3362.method_3305() !== null) {
                var2 = arg1.field_3362.method_3305() as { field_837: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_3307()) {
            var3 = LocalisedText.field_959[arg1.clientParameters.field_2564.value.id];
        } else {
            var3 = this.method_2856();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_774 as ((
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
                typeof FontRenderer.method_774
        )(
            var3,
            arg2,
            arg3,
            var1 as {
                method_763: () => { method_769: () => unknown; method_764: () => unknown; method_770: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_3205(),
            this.method_3207(),
            this.method_3203(),
            this.method_3211(),
            this.getRGBA(),
            this.method_3209() ? 255 : undefined,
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
