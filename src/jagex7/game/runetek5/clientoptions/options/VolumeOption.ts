import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.lc.b

// 783 obf: bootstrap.lc
export class VolumeOption extends ClientOption {
    // 783 obf: bootstrap.lc.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.lc._ph
    override method_639(): number {
        return Math.round(VolumeOption.field_1369 / 2);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.lc._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.lc._bln
    static readonly field_1369 = 255;
}
