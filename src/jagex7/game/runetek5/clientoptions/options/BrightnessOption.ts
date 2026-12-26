import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.beq.b

// 783 obf: bootstrap.beq
export class BrightnessOption extends ClientOption {
    // 783 obf: bootstrap.beq.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.beq._ph
    override method_639(): number {
        return BrightnessOption.field_1493;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.beq._gzd
    static readonly field_1490 = 0;
    // 783 obf: bootstrap.beq._gzf
    static readonly field_1491 = 1;
    // 783 obf: bootstrap.beq._gzg
    static readonly field_1492 = 2;
    // 783 obf: bootstrap.beq._gzi
    static readonly field_1493 = 3;
    // 783 obf: bootstrap.beq._gzk
    static readonly field_1494 = 4;
}
