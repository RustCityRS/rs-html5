import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bqq.b

// 783 obf: bootstrap.bqq
export class DiskCacheSizeOption extends ClientOption {
    // 783 obf: bootstrap.bqq.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bqq._ph
    override method_639(): number {
        return DiskCacheSizeOption.field_986;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bqq._klv
    static readonly field_985 = -3;
    // 783 obf: bootstrap.bqq._klx
    static readonly field_986 = -2;
    // 783 obf: bootstrap.bqq._klz
    static readonly field_987 = -1;
    // 783 obf: bootstrap.bqq._iyo
    static field_988 = 512;
    // 783 obf: bootstrap.bqq._iyp
    static field_989 = 2048;
    // 783 obf: bootstrap.bqq._iyn
    static field_990 = 4096;
}
