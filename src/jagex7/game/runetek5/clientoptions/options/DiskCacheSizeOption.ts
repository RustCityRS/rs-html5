import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bgc.a

// 858 obf: bootstrap.bgc
export class DiskCacheSizeOption extends ClientOption {
    // 858 obf: bootstrap.bgc.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bgc._pn
    override method_309(): number {
        return DiskCacheSizeOption.field_394;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bgc._kyi
    static readonly field_393 = -3;
    // 858 obf: bootstrap.bgc._kyk
    static readonly field_394 = -2;
    // 858 obf: bootstrap.bgc._kyl
    static readonly field_395 = -1;
    // 858 obf: bootstrap.bgc._jjv
    static minDiskCacheSize = 512;
    // 858 obf: bootstrap.bgc._jjx
    static recommendedDiskCacheSize = 2048;
    // 858 obf: bootstrap.bgc._jjt
    static maxDiskCacheSize = 4096;
}
