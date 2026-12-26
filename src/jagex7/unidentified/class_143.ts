import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 783 obf: bootstrap.rr.b

// 783 obf: bootstrap.rr
export class class_143 extends ClientOption {
    // 783 obf: bootstrap.rr.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.rr._pg
    override method_637(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._kez
            method_642: (arg0: number) => { method_990: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.method_642(EffectId.field_370);
        var1.method_990(this.value);
    }

    // 783 obf: bootstrap.rr._ph
    override method_639(): number {
        return class_143.field_1182;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.rr._pi
    static readonly LOW = 0;
    // 783 obf: bootstrap.rr._edk
    static readonly field_1182 = 1;
    // 783 obf: bootstrap.rr._pk
    static readonly HIGH = 2;
    // 783 obf: bootstrap.rr._cai
    static readonly field_1183 = 3;
}
