import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';

import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { TextureAtlasSettings } from '../graphics/runetek7/materials/textures/TextureAtlasSettings';
// 822 obf: bootstrap.tn.a

// 822 obf: bootstrap.tn
export class class_138 {
    // 822 obf: bootstrap.bte.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 822 obf: bootstrap.bte.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 822 obf: bootstrap.bte._bix
    method_210!: typeof ClientOption.prototype.method_210;
    // 822 obf: bootstrap.bte.options
    options: unknown;
    // 822 obf: bootstrap.bte.value
    value!: number;

    // 822 obf: bootstrap.tn.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < class_138.LOW || arg1 > class_138.HIGH) {
            arg1 = this.method_211();
        }
        BrowserRuntime.method_16(this, ClientOption, arg0, arg1);
    }

    // 822 obf: bootstrap.tn._pk
    method_209(
        arg0: {
            // 822 obf: bootstrap._mbo
            method_1015: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.method_154()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.method_1015());
        }
    }

    // 822 obf: bootstrap.tn._pl
    method_211(): number {
        return class_138.field_206;
    }

    // 822 obf: bootstrap.tn._jhe
    method_1027(): number | undefined {
        if (!TextureAtlasSettings.method_154()) {
            throw new Error('1056 ');
        }
        return TextureAtlasSettings.method_153();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.tn._pn
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 822 obf: bootstrap.tn._po
    static readonly field_206: number = TextureAtlasSettings.field_206;
    // 822 obf: bootstrap.tn._pq
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
