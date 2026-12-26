import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// Candidate method: _ebc = drawComponent

// 831 obf: bootstrap.gy
export class ClientText extends Text {
    // 831 obf: bootstrap.gy.<init>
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

    // 831 obf: bootstrap.gy._xpw
    method_3928(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText.field_2646[
                    (globalThis as typeof globalThis & { field_2118: { clientParameters: { field_2699: { value: { id: number } } } } })
                        .field_2118.clientParameters.field_2699.value.id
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
                LocalisedText.field_2644[
                    (globalThis as typeof globalThis & { field_2118: { clientParameters: { field_2699: { value: { id: number } } } } })
                        .field_2118.clientParameters.field_2699.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 831 obf: bootstrap.gy._ebc
    override method_2307(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 831 obf: bootstrap._cls
            field_2884: unknown;
            // 831 obf: bootstrap._il
            field_1946: { method_1483: (arg0: number, arg1: number) => { getName: () => string; method_2487: () => number } };
            // 831 obf: bootstrap._cnx
            field_3685: typeof MiniMenu;
            // 831 obf: bootstrap.clientParameters
            clientParameters: { field_2699: { value: { id: number } } };
        },
        arg2: number,
        arg3: number
    ): undefined {
        const var1 = (this.method_1406 as ((arg0: unknown) => unknown) & typeof this.method_1406)(arg1.field_2884);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2186 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string;
        if (this.method_2303() !== -1) {
            const var4 = arg1.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, this.method_2303());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_2523();
            if ((var4.method_2487() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_3928(var5);
            }
        } else if (this.method_2234() === ComponentClientCode.field_2985) {
            var3 = arg1.field_3685.method_3755();
            if (var2 !== null && arg1.field_3685.method_3746() !== null) {
                var2 = arg1.field_3685.method_3746() as { field_1838: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_2312()) {
            var3 = LocalisedText.field_391[arg1.clientParameters.field_2699.value.id];
        } else {
            var3 = this.method_2302();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_1396 as ((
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
                typeof FontRenderer.method_1396
        )(
            var3,
            arg2,
            arg3,
            var1 as {
                method_1385: () => { method_1391: () => unknown; method_1386: () => unknown; method_1392: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_3238(),
            this.method_3240(),
            this.method_3236(),
            this.method_3244(),
            this.getRGBA(),
            this.method_3242() ? 255 : undefined,
            var2,
            undefined
        );
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
