import { ClientOption } from '../ClientOption';
// 822 obf: e.eaf.a

// 822 obf: e.eaf
export class DiskCacheSizeOption extends ClientOption {
    // 822 obf: e.eaf.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: e.eaf._qh
    override method_5591(): number {
        return DiskCacheSizeOption.field_7517;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: e.eaf._rdl
    static readonly field_7516 = -3;
    // 822 obf: e.eaf._rdm
    static readonly field_7517 = -2;
    // 822 obf: e.eaf._rdo
    static readonly field_7518 = -1;
    // 822 obf: e.eaf._rdq
    static minDiskCacheSize = 512;
    // 822 obf: e.eaf._rds
    static recommendedDiskCacheSize = 2048;
    // 822 obf: e.eaf._rdt
    static maxDiskCacheSize = 4096;
}
