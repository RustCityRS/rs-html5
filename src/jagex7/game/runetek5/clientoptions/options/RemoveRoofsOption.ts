import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bhq.b

// 854 obf: bootstrap.bhq
export class RemoveRoofsOption extends ClientOption {
    // 854 obf: bootstrap.bhq.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bhq._qa
    override method_530(): number {
        return RemoveRoofsOption.field_1407;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bhq._opk
    static readonly field_1405 = 0;
    // 854 obf: bootstrap.bhq._opm
    static readonly field_1406 = 1;
    // 854 obf: bootstrap.bhq._opo
    static readonly field_1407 = 2;
}
