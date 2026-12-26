import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bxz.b

// 831 obf: bootstrap.bxz
export class DiskCacheSizeOption extends ClientOption {
    // 831 obf: bootstrap.bxz.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bxz._qd
    override method_143(): number {
        return DiskCacheSizeOption.field_897;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bxz._kzz
    static readonly field_896 = -3;
    // 831 obf: bootstrap.bxz._lab
    static readonly field_897 = -2;
    // 831 obf: bootstrap.bxz._lad
    static readonly field_898 = -1;
    // 831 obf: bootstrap.bxz._jly
    static minDiskCacheSize = 512;
    // 831 obf: bootstrap.bxz._jlz
    static recommendedDiskCacheSize = 2048;
    // 831 obf: bootstrap.bxz._jlx
    static maxDiskCacheSize = 4096;
}
