import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.di.b

// 789 obf: bootstrap.di
export class AntialiasingQualityOption extends ClientOption {
    // 789 obf: bootstrap.di.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.di._pi
    override method_210(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._kiz
            method_643: (arg0: number) => { method_605: (arg0: number) => void };
        }
    ): void {
        arg1.method_643(EffectId.FXAA).method_605(this.value);
    }

    // 789 obf: bootstrap.di._pj
    override method_212(): number {
        return AntialiasingQualityOption.field_213;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.di._pl
    static readonly LOW = 0;
    // 789 obf: bootstrap.di._pn
    static readonly field_213 = 1;
    // 789 obf: bootstrap.di._po
    static readonly HIGH = 2;
    // 789 obf: bootstrap.di._pq
    static readonly field_731 = 3;
}
