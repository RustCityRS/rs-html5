import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 789 obf: bootstrap.bhu.a

// 789 obf: bootstrap.bhu
export class class_42 extends ClientOption {
    // 789 obf: bootstrap.bhu.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bhu._pj
    override method_212(): number {
        return class_42.field_718;
    }

    // 789 obf: bootstrap.bhu._pi
    override method_210(arg0?: unknown, arg1?: unknown): void {}

    // 789 obf: bootstrap.bhu._bid
    override method_211(arg0: {
        // 789 obf: bootstrap._lvj
        method_174: () => boolean;
    }): boolean {
        return arg0.method_174();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bhu._bie
    static readonly field_718 = 0;
    // 789 obf: bootstrap.bhu.ON_2X
    static readonly ON_2X = 1;
    // 789 obf: bootstrap.bhu.ON_4X
    static readonly ON_4X = 2;
    // 789 obf: bootstrap.bhu.ON_8X
    static readonly ON_8X = 3;
    // 789 obf: bootstrap.bhu.ON_16X
    static readonly ON_16X = 4;
}
