import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bye.b

// 831 obf: bootstrap.bye
export class VolumeOption extends ClientOption {
    // 831 obf: bootstrap.bye.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bye._qd
    override method_143(): number {
        return Math.round(VolumeOption.field_1126 / 2);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bye._bju
    static readonly field_1103 = 0;
    // 831 obf: bootstrap.bye._bmy
    static readonly field_1126 = 255;
}
