import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bdw.a

// 780 obf: bootstrap.bdw
export class DiskCacheSizeOption extends ClientOption {
    // 780 obf: bootstrap.bdw.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bdw._pg
    override method_133(): number {
        return DiskCacheSizeOption.field_848;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bdw._kmm
    static readonly field_847 = -3;
    // 780 obf: bootstrap.bdw._kmo
    static readonly field_848 = -2;
    // 780 obf: bootstrap.bdw._kmq
    static readonly field_849 = -1;
    // 780 obf: bootstrap.bdw._iyw
    static field_850 = 512;
    // 780 obf: bootstrap.bdw._iyx
    static field_851 = 2048;
    // 780 obf: bootstrap.bdw._iyu
    static field_852 = 4096;
}
