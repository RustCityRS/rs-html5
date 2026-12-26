import { ClientOption } from '../ClientOption';
// 855 obf: h.fpa.a

// 855 obf: h.fpa
export class DiskCacheSizeOption extends ClientOption {
    // 855 obf: h.fpa.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: h.fpa._qh
    override method_6519(): number {
        return DiskCacheSizeOption.field_8817;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8477', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: h.fpa._rdl
    static readonly field_8816 = -3;
    // 855 obf: h.fpa._rdm
    static readonly field_8817 = -2;
    // 855 obf: h.fpa._rdo
    static readonly field_8818 = -1;
    // 855 obf: h.fpa._rdq
    static minDiskCacheSize = 512;
    // 855 obf: h.fpa._rds
    static recommendedDiskCacheSize = 2048;
    // 855 obf: h.fpa._rdt
    static maxDiskCacheSize = 4096;
}
