import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.byf.a

// 783 obf: bootstrap.byf
export class LightDetailOption extends ClientOption {
    // 783 obf: bootstrap.byf.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.byf._pg
    override method_637(arg0: unknown, arg1: EffectState): void {
        if (this.value === LightDetailOption.LOW) {
            arg1.method_640(EffectId.field_368);
        } else {
            arg1.method_641(EffectId.field_368);
        }
    }

    // 783 obf: bootstrap.byf._ph
    override method_639(): number {
        return LightDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.byf._pi
    static readonly LOW = 0;
    // 783 obf: bootstrap.byf._pk
    static readonly HIGH = 1;
}
