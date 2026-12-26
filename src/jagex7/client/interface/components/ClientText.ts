import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { Packet } from '../../../bytepacking/Packet';
import type { InterfaceManager } from '../InterfaceManager';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 789 obf: bootstrap.bwf
export class ClientText extends Text {
    // 789 obf: bootstrap.bwf.<init>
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

    // 789 obf: bootstrap.bwf._wny
    method_3475(arg0: number): string {
        let var1 = '' + arg0;
        for (let var2 = var1.length - 3; var2 > 0; var2 -= 3) {
            var1 = var1.substring(0, var2) + ',' + var1.substring(var2);
        }
        if (var1.length > 9) {
            return (
                ' <col=00ff80>' +
                var1.substring(0, var1.length - 8) +
                LocalisedText.field_2905[
                    (globalThis as typeof globalThis & { field_1481: { clientParameters: { field_2498: { value: { id: number } } } } })
                        .field_1481.clientParameters.field_2498.value.id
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
                LocalisedText.field_2903[
                    (globalThis as typeof globalThis & { field_1481: { clientParameters: { field_2498: { value: { id: number } } } } })
                        .field_1481.clientParameters.field_2498.value.id
                ] +
                ' (' +
                var1 +
                ')</col>'
            );
        }
        return ' <col=ffff00>' + var1 + '</col>';
    }

    // 789 obf: bootstrap.bwf._dyp
    override method_2626(
        this: ClientText,
        arg0: typeof InterfaceManager,
        arg1: {
            // 789 obf: bootstrap._ckp
            field_1964: unknown;
            // 789 obf: bootstrap._ih
            field_1523: { method_1493: (arg0: number, arg1: number) => { getName: () => string; method_2376: () => number } };
            // 789 obf: bootstrap._cmv
            field_3076: typeof MiniMenu;
            // 789 obf: bootstrap.clientParameters
            clientParameters: { field_2498: { value: { id: number } } };
        },
        arg2: number,
        arg3: number
    ): undefined {
        const var1 = (this.method_924 as ((arg0: unknown) => unknown) & typeof this.method_924)(arg1.field_1964);
        if (var1 === null || var1 === undefined) {
            return;
        }
        let var2 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1505 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var2 === null) {
            var2 = null;
        }
        let var3: string | undefined;
        if (this.method_2123() !== -1) {
            const var4 = arg1.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, this.method_2123());
            if (var4 === null) {
                return;
            }
            var3 = var4.getName();
            const var5 = this.method_3075();
            if ((var4.method_2376() === 1 || var5 !== 1) && var5 !== -1) {
                var3 = '<col=ff9040>' + var3 + '</col> x' + this.method_3475(var5);
            }
        } else if (this.method_3092() !== -1) {
        } else if (this.method_2564() === ComponentClientCode.field_3066) {
            var3 = arg1.field_3076.method_3473();
            if (var2 !== null && arg1.field_3076.method_3474() !== null) {
                var2 = arg1.field_3076.method_3474() as { field_855: unknown; width: unknown; height: unknown }[] | null;
            }
        } else if (this === arg0.method_3190()) {
            var3 = LocalisedText.field_939[arg1.clientParameters.field_2498.value.id];
        } else {
            var3 = this.method_2624();
        }

        if (var3 === undefined) {
            return;
        }
        (
            FontRenderer.method_825 as ((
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
                typeof FontRenderer.method_825
        )(
            var3,
            arg2,
            arg3,
            var1 as {
                method_813: () => { method_819: () => unknown; method_814: () => unknown; method_820: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.method_3461(),
            this.method_3463(),
            this.method_3459(),
            this.method_3467(),
            this.getRGBA(),
            this.method_3465() ? 255 : undefined,
            var2,
            undefined
        );
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
