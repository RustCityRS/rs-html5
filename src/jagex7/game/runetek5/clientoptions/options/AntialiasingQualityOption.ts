import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.ec.a

// 780 obf: bootstrap.ec
export class AntialiasingQualityOption extends ClientOption {
    // 780 obf: bootstrap.ec.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.ec._oz
    override method_131(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._kff
            method_703: (arg0: number) => { method_665: (arg0: number) => void };
        }
    ): void {
        arg1.method_703(EffectId.FXAA).method_665(this.value);
    }

    // 780 obf: bootstrap.ec._pg
    override method_133(): number {
        return AntialiasingQualityOption.field_538;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.ec._pi
    static readonly LOW = 0;
    // 780 obf: bootstrap.ec._pk
    static readonly field_538 = 1;
    // 780 obf: bootstrap.ec._po
    static readonly HIGH = 2;
    // 780 obf: bootstrap.ec._pr
    static readonly field_862 = 3;
}
