import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.sx.a

// 780 obf: bootstrap.sx
export class ShadowQualityOption extends ClientOption {
    // 780 obf: bootstrap.sx.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.sx._oz
    override method_131(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._kff
            method_703: (arg0: number) => { method_665: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.method_703(EffectId.field_385);
        var1.method_665(this.value);
    }

    // 780 obf: bootstrap.sx._pg
    override method_133(): number {
        return ShadowQualityOption.field_846;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.sx._pi
    static readonly LOW = 0;
    // 780 obf: bootstrap.sx._eea
    static readonly field_846 = 1;
    // 780 obf: bootstrap.sx._po
    static readonly HIGH = 2;
    // 780 obf: bootstrap.sx._car
    static readonly field_537 = 3;
}
