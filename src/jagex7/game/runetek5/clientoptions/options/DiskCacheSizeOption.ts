import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.bii.b

// 822 obf: bootstrap.bii
export class DiskCacheSizeOption extends ClientOption {
    // 822 obf: bootstrap.bii.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.bii._pl
    override method_211(): number {
        return DiskCacheSizeOption.field_561;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.bii._ktx
    static readonly field_560 = -3;
    // 822 obf: bootstrap.bii._kty
    static readonly field_561 = -2;
    // 822 obf: bootstrap.bii._kua
    static readonly field_562 = -1;
    // 822 obf: bootstrap.bii._jfy
    static minDiskCacheSize = 512;
    // 822 obf: bootstrap.bii._jfz
    static recommendedDiskCacheSize = 2048;
    // 822 obf: bootstrap.bii._jfw
    static maxDiskCacheSize = 4096;
}
