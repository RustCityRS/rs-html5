import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 855 obf: bootstrap.cco.b

// 855 obf: bootstrap.cco
export class class_67 extends ClientOption {
    // 855 obf: bootstrap.cco.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.cco._po
    override method_130(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._krv
            method_557: (arg0: number) => { method_509: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.method_557(EffectId.field_742);
        var1.method_509(this.value);
    }

    // 855 obf: bootstrap.cco._pq
    override method_132(): number {
        return class_67.field_820;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.cco._ps
    static readonly LOW = 0;
    // 855 obf: bootstrap.cco._efo
    static readonly field_820 = 1;
    // 855 obf: bootstrap.cco._pw
    static readonly HIGH = 2;
    // 855 obf: bootstrap.cco._caj
    static readonly field_821 = 3;
}
