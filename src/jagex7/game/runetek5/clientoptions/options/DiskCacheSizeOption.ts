import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.um.b

// 854 obf: bootstrap.um
export class DiskCacheSizeOption extends ClientOption {
    // 854 obf: bootstrap.um.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.um._qa
    override method_530(): number {
        return DiskCacheSizeOption.field_646;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.um._kyk
    static readonly field_645 = -3;
    // 854 obf: bootstrap.um._kym
    static readonly field_646 = -2;
    // 854 obf: bootstrap.um._kyn
    static readonly field_647 = -1;
    // 854 obf: bootstrap.um._jjm
    static minDiskCacheSize = 512;
    // 854 obf: bootstrap.um._jjn
    static recommendedDiskCacheSize = 2048;
    // 854 obf: bootstrap.um._jjk
    static maxDiskCacheSize = 4096;
}
