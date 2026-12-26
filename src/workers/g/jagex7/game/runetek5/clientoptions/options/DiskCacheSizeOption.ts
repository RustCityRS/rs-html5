import { ClientOption } from '../ClientOption';
// 858 obf: g.fpa.a

// 858 obf: g.fpa
export class DiskCacheSizeOption extends ClientOption {
    // 858 obf: g.fpa.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: g.fpa._qh
    override method_5331(): number {
        return DiskCacheSizeOption.field_7101;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6761', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: g.fpa._rdl
    static readonly field_7100 = -3;
    // 858 obf: g.fpa._rdm
    static readonly field_7101 = -2;
    // 858 obf: g.fpa._rdo
    static readonly field_7102 = -1;
    // 858 obf: g.fpa._rdq
    static minDiskCacheSize = 512;
    // 858 obf: g.fpa._rds
    static recommendedDiskCacheSize = 2048;
    // 858 obf: g.fpa._rdt
    static maxDiskCacheSize = 4096;
}
