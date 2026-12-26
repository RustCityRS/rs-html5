import { ClientOption } from '../ClientOption';
// 858 obf: f.eaf.a

// 858 obf: f.eaf
export class DiskCacheSizeOption extends ClientOption {
    // 858 obf: f.eaf.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: f.eaf._qh
    override method_4387(): number {
        return DiskCacheSizeOption.field_5770;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5417', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: f.eaf._rdl
    static readonly field_5769 = -3;
    // 858 obf: f.eaf._rdm
    static readonly field_5770 = -2;
    // 858 obf: f.eaf._rdo
    static readonly field_5771 = -1;
    // 858 obf: f.eaf._rdq
    static minDiskCacheSize = 512;
    // 858 obf: f.eaf._rds
    static recommendedDiskCacheSize = 2048;
    // 858 obf: f.eaf._rdt
    static maxDiskCacheSize = 4096;
}
