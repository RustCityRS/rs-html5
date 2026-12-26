import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 854 obf: bootstrap.tg.b

// 854 obf: bootstrap.tg
export class class_110 extends ClientOption {
    // 854 obf: bootstrap.tg.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.tg._pv
    override method_528(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._krg
            method_608: (arg0: number) => { method_641: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.method_608(EffectId.field_87);
        var1.method_641(this.value);
    }

    // 854 obf: bootstrap.tg._qa
    override method_530(): number {
        return class_110.field_728;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.tg._qb
    static readonly LOW = 0;
    // 854 obf: bootstrap.tg._egg
    static readonly field_728 = 1;
    // 854 obf: bootstrap.tg._qe
    static readonly HIGH = 2;
    // 854 obf: bootstrap.tg._cax
    static readonly field_729 = 3;
}
