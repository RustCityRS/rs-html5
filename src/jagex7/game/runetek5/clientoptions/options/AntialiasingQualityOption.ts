import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.fu.b

// 855 obf: bootstrap.fu
export class AntialiasingQualityOption extends ClientOption {
    // 855 obf: bootstrap.fu.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.fu._po
    override method_130(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._krv
            method_557: (arg0: number) => { method_509: (arg0: number) => void };
        }
    ): void {
        arg1.method_557(EffectId.FXAA).method_509(this.value);
    }

    // 855 obf: bootstrap.fu._pq
    override method_132(): number {
        return AntialiasingQualityOption.field_84;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.fu._ps
    static readonly LOW = 0;
    // 855 obf: bootstrap.fu._pu
    static readonly field_84 = 1;
    // 855 obf: bootstrap.fu._pw
    static readonly HIGH = 2;
    // 855 obf: bootstrap.fu._pz
    static readonly field_810 = 3;
}
