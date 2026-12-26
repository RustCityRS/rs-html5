import { ClientOption } from '../ClientOption';
// 789 obf: f.fpa.a

// 789 obf: f.fpa
export class DiskCacheSizeOption extends ClientOption {
    // 789 obf: f.fpa.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: f.fpa._qh
    override method_6375(): number {
        return DiskCacheSizeOption.field_8617;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8278', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: f.fpa._rdl
    static readonly field_8616 = -3;
    // 789 obf: f.fpa._rdm
    static readonly field_8617 = -2;
    // 789 obf: f.fpa._rdo
    static readonly field_8618 = -1;
    // 789 obf: f.fpa._rdq
    static minDiskCacheSize = 512;
    // 789 obf: f.fpa._rds
    static recommendedDiskCacheSize = 2048;
    // 789 obf: f.fpa._rdt
    static maxDiskCacheSize = 4096;
}
