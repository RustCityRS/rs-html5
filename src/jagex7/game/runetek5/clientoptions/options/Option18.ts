import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.pg.b

// 783 obf: bootstrap.pg
export class Option18 extends ClientOption {
    // 783 obf: bootstrap.pg.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.pg._ph
    override method_639(): number {
        return Option18.field_663;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.pg._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.pg._cqe
    static readonly field_918 = 1;
}
