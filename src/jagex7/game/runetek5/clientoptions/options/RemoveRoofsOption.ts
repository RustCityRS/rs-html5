import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.bsg.a

// 789 obf: bootstrap.bsg
export class RemoveRoofsOption extends ClientOption {
    // 789 obf: bootstrap.bsg.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bsg._pj
    override method_212(): number {
        return RemoveRoofsOption.field_852;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bsg._ocj
    static readonly field_850 = 0;
    // 789 obf: bootstrap.bsg._ocl
    static readonly field_851 = 1;
    // 789 obf: bootstrap.bsg._ocn
    static readonly field_852 = 2;
}
