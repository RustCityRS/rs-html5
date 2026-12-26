import type { Packet } from '../../../bytepacking/Packet';
import { ClientLayer } from './ClientLayer';
import { ColourChooser } from './ColourChooser';

// 780 obf: bootstrap.bcp
export class ClientComponentColourChooserHue extends ClientLayer {
    // 780 obf: bootstrap.bcp.<init>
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

    // 780 obf: bootstrap.bcp._dxf
    override method_1761(
        this: ClientComponentColourChooserHue,
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._bk
            field_266: { field_927: unknown };
        },
        arg2: unknown,
        arg3: number
    ): void {
        (
            ColourChooser.method_2499 as ((
                arg0: typeof arg2,
                arg1: number,
                arg2_2: ClientComponentColourChooserHue,
                arg3: unknown
            ) => void) &
                typeof ColourChooser.method_2499
        )(arg2, arg3, this, arg1.field_266.field_927);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
