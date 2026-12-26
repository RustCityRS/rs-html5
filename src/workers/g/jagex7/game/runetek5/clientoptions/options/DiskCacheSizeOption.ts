import { ClientOption } from '../ClientOption';
// 783 obf: g.fpa.a

// 783 obf: g.fpa
export class DiskCacheSizeOption extends ClientOption {
    // 783 obf: g.fpa.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: g.fpa._qh
    override method_6291(): number {
        return DiskCacheSizeOption.field_8509;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: g.fpa._rdl
    static readonly field_8508 = -3;
    // 783 obf: g.fpa._rdm
    static readonly field_8509 = -2;
    // 783 obf: g.fpa._rdo
    static readonly field_8510 = -1;
    // 783 obf: g.fpa._rdq
    static minDiskCacheSize = 512;
    // 783 obf: g.fpa._rds
    static recommendedDiskCacheSize = 2048;
    // 783 obf: g.fpa._rdt
    static maxDiskCacheSize = 4096;
}
