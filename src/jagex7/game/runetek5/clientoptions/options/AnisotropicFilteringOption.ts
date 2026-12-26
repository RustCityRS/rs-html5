import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bhr.b

// 783 obf: bootstrap.bhr
export class AnisotropicFilteringOption extends ClientOption {
    // 783 obf: bootstrap.bhr.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bhr._ph
    override method_639(): number {
        return AnisotropicFilteringOption.field_663;
    }

    // 783 obf: bootstrap.bhr._pg
    override method_637(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: bootstrap.bhr._bij
    override method_638(arg0: {
        // 783 obf: bootstrap._lqi
        method_176: () => boolean;
    }): boolean {
        return arg0.method_176();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bhr._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.bhr.ON_2X
    static readonly ON_2X = 1;
    // 783 obf: bootstrap.bhr.ON_4X
    static readonly ON_4X = 2;
    // 783 obf: bootstrap.bhr.ON_8X
    static readonly ON_8X = 3;
    // 783 obf: bootstrap.bhr.ON_16X
    static readonly ON_16X = 4;
}
