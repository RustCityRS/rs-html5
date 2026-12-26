import { ClientOption } from '../ClientOption';
// 780 obf: g.fpa.a

// 780 obf: g.fpa
export class DiskCacheSizeOption extends ClientOption {
    // 780 obf: g.fpa.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: g.fpa._qh
    override method_6264(): number {
        return DiskCacheSizeOption.field_8481;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8141', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: g.fpa._rdl
    static readonly field_8480 = -3;
    // 780 obf: g.fpa._rdm
    static readonly field_8481 = -2;
    // 780 obf: g.fpa._rdo
    static readonly field_8482 = -1;
    // 780 obf: g.fpa._rdq
    static minDiskCacheSize = 512;
    // 780 obf: g.fpa._rds
    static recommendedDiskCacheSize = 2048;
    // 780 obf: g.fpa._rdt
    static maxDiskCacheSize = 4096;
}
