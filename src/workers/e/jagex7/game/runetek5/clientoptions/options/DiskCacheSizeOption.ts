import { ClientOption } from '../ClientOption';
// 783 obf: e.eaf.a

// 783 obf: e.eaf
export class DiskCacheSizeOption extends ClientOption {
    // 783 obf: e.eaf.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: e.eaf._qh
    override method_5355(): number {
        return DiskCacheSizeOption.field_7183;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6831', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: e.eaf._rdl
    static readonly field_7182 = -3;
    // 783 obf: e.eaf._rdm
    static readonly field_7183 = -2;
    // 783 obf: e.eaf._rdo
    static readonly field_7184 = -1;
    // 783 obf: e.eaf._rdq
    static minDiskCacheSize = 512;
    // 783 obf: e.eaf._rds
    static recommendedDiskCacheSize = 2048;
    // 783 obf: e.eaf._rdt
    static maxDiskCacheSize = 4096;
}
