import type { Packet } from '../../../bytepacking/Packet';
import { ClientLayer } from './ClientLayer';
import { ColourChooser } from './ColourChooser';

// Candidate method: _eaz = drawComponent

// 822 obf: bootstrap.xm
export class ClientComponentColourChooserSaturationValue extends ClientLayer {
    // 822 obf: bootstrap.xm.<init>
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

    // 822 obf: bootstrap.xm._eaz
    override method_20(
        this: ClientComponentColourChooserSaturationValue,
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._bi
            field_236: { field_844: unknown };
        },
        arg2: number,
        arg3: unknown
    ): void {
        (
            ColourChooser.method_3082 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: ClientComponentColourChooserSaturationValue,
                arg3_2: number,
                arg4: unknown
            ) => void) &
                typeof ColourChooser.method_3082
        )(arg2, arg3, this, this.method_519() % ColourChooser.method_3080(), arg1.field_236.field_844);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
