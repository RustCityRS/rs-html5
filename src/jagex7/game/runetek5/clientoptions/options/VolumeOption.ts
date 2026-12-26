import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bnj.a

// 780 obf: bootstrap.bnj
export class VolumeOption extends ClientOption {
    // 780 obf: bootstrap.bnj.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bnj._pg
    override method_133(): number {
        return Math.round(VolumeOption.field_566 / 2);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bnj._bja
    static readonly field_264 = 0;
    // 780 obf: bootstrap.bnj._blw
    static readonly field_566 = 255;
}
