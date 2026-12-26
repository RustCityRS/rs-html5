import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 855 obf: bootstrap.bnw
export class ClientText extends Text {
    // 855 obf: bootstrap.bnw.<init>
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

    // 855 obf: bootstrap.bnw._xuo
    method_3230(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText.field_1278[
                    (globalThis as typeof globalThis & { field_3189: { clientParameters: { field_1633: { value: { id: number } } } } })
                        .field_3189.clientParameters.field_1633.value.id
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
                LocalisedText.field_1276[
                    (globalThis as typeof globalThis & { field_3189: { clientParameters: { field_1633: { value: { id: number } } } } })
                        .field_3189.clientParameters.field_1633.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 855 obf: bootstrap.bnw._dxt
    override drawComponent(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 855 obf: bootstrap._cku
            field_1601: unknown;
            // 855 obf: bootstrap._il
            field_1634: { method_1317: (arg0: number, arg1: number) => { getName: () => string; method_2285: () => number } };
            // 855 obf: bootstrap._cmy
            field_1582: typeof MiniMenu;
            // 855 obf: bootstrap.clientParameters
            clientParameters: { field_1633: { value: { id: number } } };
        },
        arg2: number,
        arg3: unknown
    ): undefined {
        const var1 = (this.method_1200 as ((arg0: unknown) => unknown) & typeof this.method_1200)(arg1.field_1601);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1331 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string;
        if (this.method_1259() !== -1) {
            const var4 = arg1.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, this.method_1259());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_2241();
            if ((var4.method_2285() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_3230(var5);
            }
        } else if (this.method_2110() === ComponentClientCode.field_2416) {
            var3 = arg1.field_1582.method_1373();
            if (var2 !== null && arg1.field_1582.method_1363() !== null) {
                var2 = arg1.field_1582.method_1363() as { field_1323: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_1251()) {
            var3 = LocalisedText.field_449[arg1.clientParameters.field_1633.value.id];
        } else {
            var3 = this.method_2171();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_1188 as ((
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
                typeof FontRenderer.method_1188
        )(
            var3,
            arg2,
            arg3,
            var1,
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_3220(),
            this.method_3222(),
            this.method_3218(),
            this.method_3226(),
            this.getRGBA(),
            this.method_3224() ? 255 : undefined,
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
