import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';

import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { TextureAtlasSettings } from '../graphics/runetek7/materials/textures/TextureAtlasSettings';
// 789 obf: bootstrap.rb.a

// 789 obf: bootstrap.rb
export class class_158 {
    // 789 obf: bootstrap.bhw.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 789 obf: bootstrap.bhw.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 789 obf: bootstrap.bhw._bid
    method_211!: typeof ClientOption.prototype.method_211;
    // 789 obf: bootstrap.bhw.options
    options: unknown;
    // 789 obf: bootstrap.bhw.value
    value!: number;

    // 789 obf: bootstrap.rb.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < class_158.LOW || arg1 > class_158.HIGH) {
            arg1 = this.method_212();
        }
        BrowserRuntime.method_36(this, ClientOption, arg0, arg1);
    }

    // 789 obf: bootstrap.rb._pi
    method_210(
        arg0: {
            // 789 obf: bootstrap._lwc
            method_1035: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.method_144()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.method_1035());
        }
    }

    // 789 obf: bootstrap.rb._pj
    method_212(): number {
        return class_158.field_213;
    }

    // 789 obf: bootstrap.rb._jbz
    method_1047(): number | undefined {
        if (!TextureAtlasSettings.method_144()) {
            throw new Error('748 ');
        }
        return TextureAtlasSettings.method_143();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.rb._pl
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 789 obf: bootstrap.rb._pn
    static readonly field_213: number = TextureAtlasSettings.field_213;
    // 789 obf: bootstrap.rb._po
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
