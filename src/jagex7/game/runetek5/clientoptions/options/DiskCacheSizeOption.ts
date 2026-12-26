import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.boo.a

// 855 obf: bootstrap.boo
export class DiskCacheSizeOption extends ClientOption {
    // 855 obf: bootstrap.boo.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.boo._pq
    override method_132(): number {
        return DiskCacheSizeOption.field_153;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.boo._kyw
    static readonly field_152 = -3;
    // 855 obf: bootstrap.boo._kyy
    static readonly field_153 = -2;
    // 855 obf: bootstrap.boo._kyz
    static readonly field_154 = -1;
    // 855 obf: bootstrap.boo._jjp
    static minDiskCacheSize = 512;
    // 855 obf: bootstrap.boo._jjq
    static recommendedDiskCacheSize = 2048;
    // 855 obf: bootstrap.boo._jjo
    static maxDiskCacheSize = 4096;
}
