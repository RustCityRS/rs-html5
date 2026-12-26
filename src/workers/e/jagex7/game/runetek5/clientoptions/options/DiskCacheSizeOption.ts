import { ClientOption } from '../ClientOption';
// 789 obf: e.eaf.a

// 789 obf: e.eaf
export class DiskCacheSizeOption extends ClientOption {
    // 789 obf: e.eaf.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: e.eaf._qh
    override method_5439(): number {
        return DiskCacheSizeOption.field_7298;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6946', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: e.eaf._rdl
    static readonly field_7297 = -3;
    // 789 obf: e.eaf._rdm
    static readonly field_7298 = -2;
    // 789 obf: e.eaf._rdo
    static readonly field_7299 = -1;
    // 789 obf: e.eaf._rdq
    static minDiskCacheSize = 512;
    // 789 obf: e.eaf._rds
    static recommendedDiskCacheSize = 2048;
    // 789 obf: e.eaf._rdt
    static maxDiskCacheSize = 4096;
}
