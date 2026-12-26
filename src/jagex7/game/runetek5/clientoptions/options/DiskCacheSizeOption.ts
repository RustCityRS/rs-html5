import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.bze.a

// 789 obf: bootstrap.bze
export class DiskCacheSizeOption extends ClientOption {
    // 789 obf: bootstrap.bze.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bze._pj
    override method_212(): number {
        return DiskCacheSizeOption.field_267;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bze._kps
    static readonly field_266 = -3;
    // 789 obf: bootstrap.bze._kpu
    static readonly field_267 = -2;
    // 789 obf: bootstrap.bze._kpv
    static readonly field_268 = -1;
    // 789 obf: bootstrap.bze._jar
    static field_269 = 512;
    // 789 obf: bootstrap.bze._jas
    static field_270 = 2048;
    // 789 obf: bootstrap.bze._jaq
    static field_271 = 4096;
}
