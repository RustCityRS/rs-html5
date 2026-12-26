import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 831 obf: bootstrap.bpm.b

// 831 obf: bootstrap.bpm
export class class_49 extends ClientOption {
    // 831 obf: bootstrap.bpm.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bpm._qb
    override method_141(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_49.field_1103) {
            arg1.method_601(EffectId.field_656);
        } else {
            arg1.method_600(EffectId.field_656);
        }
    }

    // 831 obf: bootstrap.bpm._qd
    override method_143(): number {
        return class_49.field_1103;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bpm._bju
    static readonly field_1103 = 0;
    // 831 obf: bootstrap.bpm._csu
    static readonly field_1625 = 1;
}
