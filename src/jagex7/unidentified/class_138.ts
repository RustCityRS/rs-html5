import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';

import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { TextureAtlasSettings } from '../graphics/runetek7/materials/textures/TextureAtlasSettings';
// 831 obf: bootstrap.zs.a

// 831 obf: bootstrap.zs
export class class_138 {
    // 831 obf: bootstrap.cah.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 831 obf: bootstrap.cah.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 831 obf: bootstrap.cah._bjt
    method_142!: typeof ClientOption.prototype.method_142;
    // 831 obf: bootstrap.cah.options
    options: unknown;
    // 831 obf: bootstrap.cah.value
    value!: number;

    // 831 obf: bootstrap.zs.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < class_138.LOW || arg1 > class_138.HIGH) {
            arg1 = this.method_143();
        }
        BrowserRuntime.method_36(this, ClientOption, arg0, arg1);
    }

    // 831 obf: bootstrap.zs._qb
    method_141(
        arg0: {
            // 831 obf: bootstrap._mhp
            method_334: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.method_333()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.method_334());
        }
    }

    // 831 obf: bootstrap.zs._qd
    method_143(): number {
        return class_138.field_891;
    }

    // 831 obf: bootstrap.zs._jmz
    method_335(): number | undefined {
        if (!TextureAtlasSettings.method_333()) {
            throw new Error('319 ');
        }
        return TextureAtlasSettings.method_332();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.zs._qe
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 831 obf: bootstrap.zs._qf
    static readonly field_891: number = TextureAtlasSettings.field_891;
    // 831 obf: bootstrap.zs._qg
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
