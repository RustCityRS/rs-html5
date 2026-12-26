import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';

import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { TextureAtlasSettings } from '../graphics/runetek7/materials/textures/TextureAtlasSettings';
// 855 obf: bootstrap.bba.a

// 855 obf: bootstrap.bba
export class class_3 {
    // 855 obf: bootstrap.ua.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 855 obf: bootstrap.ua.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 855 obf: bootstrap.ua._bim
    method_131!: typeof ClientOption.prototype.method_131;
    // 855 obf: bootstrap.ua.options
    options: unknown;
    // 855 obf: bootstrap.ua.value
    value!: number;

    // 855 obf: bootstrap.bba.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < class_3.LOW || arg1 > class_3.HIGH) {
            arg1 = this.method_132();
        }
        BrowserRuntime.method_16(this, ClientOption, arg0, arg1);
    }

    // 855 obf: bootstrap.bba._po
    method_130(
        arg0: {
            // 855 obf: bootstrap._mgt
            method_1078: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.method_78()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.method_1078());
        }
    }

    // 855 obf: bootstrap.bba._pq
    method_132(): number {
        return class_3.field_84;
    }

    // 855 obf: bootstrap.bba._jkm
    method_1625(): number | undefined {
        if (!TextureAtlasSettings.method_78()) {
            throw new Error('1111 ');
        }
        return TextureAtlasSettings.method_77();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bba._ps
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 855 obf: bootstrap.bba._pu
    static readonly field_84: number = TextureAtlasSettings.field_84;
    // 855 obf: bootstrap.bba._pw
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
