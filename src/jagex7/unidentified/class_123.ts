import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 789 obf: bootstrap.df.b

// 789 obf: bootstrap.df
export class class_123 extends ClientOption {
    // 789 obf: bootstrap.df.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.df._pi
    override method_210(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._kiz
            method_643: (arg0: number) => { method_605: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.method_643(EffectId.field_542);
        var1.method_605(this.value);
    }

    // 789 obf: bootstrap.df._pj
    override method_212(): number {
        return class_123.field_740;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.df._pl
    static readonly LOW = 0;
    // 789 obf: bootstrap.df._egh
    static readonly field_740 = 1;
    // 789 obf: bootstrap.df._po
    static readonly HIGH = 2;
    // 789 obf: bootstrap.df._cay
    static readonly field_741 = 3;
}
