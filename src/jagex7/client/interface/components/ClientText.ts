import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 780 obf: bootstrap.bpp
export class ClientText extends Text {
    // 780 obf: bootstrap.bpp.<init>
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

    // 780 obf: bootstrap.bpp._vzl
    method_2590(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText.field_2499[
                    (globalThis as typeof globalThis & { field_1457: { clientParameters: { field_2010: { value: { id: number } } } } })
                        .field_1457.clientParameters.field_2010.value.id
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
                LocalisedText.field_2497[
                    (globalThis as typeof globalThis & { field_1457: { clientParameters: { field_2010: { value: { id: number } } } } })
                        .field_1457.clientParameters.field_2010.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 780 obf: bootstrap.bpp._dxf
    override method_1761(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 780 obf: bootstrap._cki
            field_3046: unknown;
            // 780 obf: bootstrap._ib
            field_1427: { method_1446: (arg0: number, arg1: number) => { getName: () => string; method_2006: () => number } };
            // 780 obf: bootstrap._ckq
            field_3047: typeof MiniMenu;
            // 780 obf: bootstrap.clientParameters
            clientParameters: { field_2010: { value: { id: number } } };
        },
        arg2: number,
        arg3: unknown
    ): undefined {
        const var1 = (this.method_765 as ((arg0: unknown) => unknown) & typeof this.method_765)(arg1.field_3046);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.field_3039 as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string | undefined;
        if (this.method_1757() !== -1) {
            const var4 = arg1.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, this.method_1757());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_2460();
            if ((var4.method_2006() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_2590(var5);
            }
        } else if (this.method_2559() !== -1) {
        } else if (this.method_1689() === ComponentClientCode.field_2174) {
            var3 = arg1.field_3047.method_2588();
            if (var2 !== null && arg1.field_3047.method_2589() !== null) {
                var2 = arg1.field_3047.method_2589() as { field_465: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_2591()) {
            var3 = LocalisedText.field_696[arg1.clientParameters.field_2010.value.id];
        } else {
            var3 = this.method_1756();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_244 as ((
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
                typeof FontRenderer.method_244
        )(
            var3,
            arg2,
            arg3,
            var1,
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_2576(),
            this.method_2578(),
            this.method_2574(),
            this.method_2582(),
            this.getRGBA(),
            this.method_2580() ? 255 : undefined,
            var2,
            undefined
        );
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
