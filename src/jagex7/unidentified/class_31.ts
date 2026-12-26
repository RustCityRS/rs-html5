import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 831 obf: bootstrap.bki.b

// 831 obf: bootstrap.bki
export class class_31 extends ClientOption {
    // 831 obf: bootstrap.bki.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bki._qb
    override method_141(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._kte
            method_144: (arg0: number) => { method_145: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.method_144(EffectId.field_645);
        var1.method_145(this.value);
    }

    // 831 obf: bootstrap.bki._qd
    override method_143(): number {
        return class_31.field_659;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bki._qe
    static readonly LOW = 0;
    // 831 obf: bootstrap.bki._ejc
    static readonly field_659 = 1;
    // 831 obf: bootstrap.bki._qg
    static readonly HIGH = 2;
    // 831 obf: bootstrap.bki._cbu
    static readonly field_660 = 3;
}
