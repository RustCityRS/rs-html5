import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';

import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { TextureAtlasSettings } from '../graphics/runetek7/materials/textures/TextureAtlasSettings';
// 780 obf: bootstrap.bhy.a

// 780 obf: bootstrap.bhy
export class class_33 {
    // 780 obf: bootstrap.bsz.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 780 obf: bootstrap.bsz.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 780 obf: bootstrap.bsz._biy
    method_132!: typeof ClientOption.prototype.method_132;
    // 780 obf: bootstrap.bsz.options
    options: unknown;
    // 780 obf: bootstrap.bsz.value
    value!: number;

    // 780 obf: bootstrap.bhy.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < class_33.LOW || arg1 > class_33.HIGH) {
            arg1 = this.method_133();
        }
        BrowserRuntime.method_16(this, ClientOption, arg0, arg1);
    }

    // 780 obf: bootstrap.bhy._oz
    method_131(
        arg0: {
            // 780 obf: bootstrap._lrs
            method_1103: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.method_744()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.method_1103());
        }
    }

    // 780 obf: bootstrap.bhy._pg
    method_133(): number {
        return class_33.field_538;
    }

    // 780 obf: bootstrap.bhy._jah
    method_1104(): number | undefined {
        if (!TextureAtlasSettings.method_744()) {
            throw new Error('934 ');
        }
        return TextureAtlasSettings.method_743();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bhy._pi
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 780 obf: bootstrap.bhy._pk
    static readonly field_538: number = TextureAtlasSettings.field_538;
    // 780 obf: bootstrap.bhy._po
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
