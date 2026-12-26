import { ClientOption } from '../ClientOption';
// 831 obf: d.eaf.a

// 831 obf: d.eaf
export class DiskCacheSizeOption extends ClientOption {
    // 831 obf: d.eaf.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: d.eaf._qh
    override method_5569(): number {
        return DiskCacheSizeOption.field_7563;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7213', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: d.eaf._rdl
    static readonly field_7562 = -3;
    // 831 obf: d.eaf._rdm
    static readonly field_7563 = -2;
    // 831 obf: d.eaf._rdo
    static readonly field_7564 = -1;
    // 831 obf: d.eaf._rdq
    static minDiskCacheSize = 512;
    // 831 obf: d.eaf._rds
    static recommendedDiskCacheSize = 2048;
    // 831 obf: d.eaf._rdt
    static maxDiskCacheSize = 4096;
}
