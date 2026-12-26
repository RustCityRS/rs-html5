import type { Packet } from '../../../bytepacking/Packet';
import { ClientLayer } from './ClientLayer';
import { ColourChooser } from './ColourChooser';

// 855 obf: bootstrap.boj
export class ClientComponentColourChooserSaturationValue extends ClientLayer {
    // 855 obf: bootstrap.boj.<init>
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

    // 855 obf: bootstrap.boj._dxt
    override drawComponent(
        this: ClientComponentColourChooserSaturationValue,
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._bi
            field_129: { field_1107: unknown };
        },
        arg2: number,
        arg3: unknown
    ): void {
        (
            ColourChooser.method_3237 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: ClientComponentColourChooserSaturationValue,
                arg3_2: number,
                arg4: unknown
            ) => void) &
                typeof ColourChooser.method_3237
        )(arg2, arg3, this, this.method_597() % ColourChooser.method_3235(), arg1.field_129.field_1107);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
