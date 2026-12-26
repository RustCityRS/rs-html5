import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bfg.a

// 783 obf: bootstrap.bfg
export class DrawDistanceOption extends ClientOption {
    // 783 obf: bootstrap.bfg.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bfg._ph
    override method_639(): number {
        return DrawDistanceOption.field_1503;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bfg._caj
    static readonly field_1503 = 0;
    // 783 obf: bootstrap.bfg._pi
    static readonly LOW = 1;
    // 783 obf: bootstrap.bfg._pj
    static readonly field_960 = 2;
    // 783 obf: bootstrap.bfg._pk
    static readonly HIGH = 3;
    // 783 obf: bootstrap.bfg._cai
    static readonly field_1183 = 4;
}
