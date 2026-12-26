import { ClientOption } from '../ClientOption';
// 855 obf: f.eaf.a

// 855 obf: f.eaf
export class DiskCacheSizeOption extends ClientOption {
    // 855 obf: f.eaf.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: f.eaf._qh
    override method_5587(): number {
        return DiskCacheSizeOption.field_7488;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7140', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: f.eaf._rdl
    static readonly field_7487 = -3;
    // 855 obf: f.eaf._rdm
    static readonly field_7488 = -2;
    // 855 obf: f.eaf._rdo
    static readonly field_7489 = -1;
    // 855 obf: f.eaf._rdq
    static minDiskCacheSize = 512;
    // 855 obf: f.eaf._rds
    static recommendedDiskCacheSize = 2048;
    // 855 obf: f.eaf._rdt
    static maxDiskCacheSize = 4096;
}
