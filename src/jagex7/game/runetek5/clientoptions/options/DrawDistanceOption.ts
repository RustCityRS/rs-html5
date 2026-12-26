import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bnh.b

// 854 obf: bootstrap.bnh
export class DrawDistanceOption extends ClientOption {
    // 854 obf: bootstrap.bnh.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bnh._qa
    override method_530(): number {
        return DrawDistanceOption.field_975;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bnh._cay
    static readonly field_975 = 0;
    // 854 obf: bootstrap.bnh._qb
    static readonly LOW = 1;
    // 854 obf: bootstrap.bnh._qd
    static readonly field_458 = 2;
    // 854 obf: bootstrap.bnh._qe
    static readonly HIGH = 3;
    // 854 obf: bootstrap.bnh._cax
    static readonly field_729 = 4;
}
