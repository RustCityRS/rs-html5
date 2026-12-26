import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';

import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { TextureAtlasSettings } from '../graphics/runetek7/materials/textures/TextureAtlasSettings';
// 854 obf: bootstrap.bv.a

// 854 obf: bootstrap.bv
export class class_63 {
    // 854 obf: bootstrap.bfk.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 854 obf: bootstrap.bfk.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 854 obf: bootstrap.bfk._bix
    method_529!: typeof ClientOption.prototype.method_529;
    // 854 obf: bootstrap.bfk.options
    options: unknown;
    // 854 obf: bootstrap.bfk.value
    value!: number;

    // 854 obf: bootstrap.bv.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < class_63.LOW || arg1 > class_63.HIGH) {
            arg1 = this.method_530();
        }
        BrowserRuntime.method_16(this, ClientOption, arg0, arg1);
    }

    // 854 obf: bootstrap.bv._pv
    method_528(
        arg0: {
            // 854 obf: bootstrap._mgi
            method_1286: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.method_356()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.method_1286());
        }
    }

    // 854 obf: bootstrap.bv._qa
    method_530(): number {
        return class_63.field_458;
    }

    // 854 obf: bootstrap.bv._jkk
    method_1346(): number | undefined {
        if (!TextureAtlasSettings.method_356()) {
            throw new Error('1320 ');
        }
        return TextureAtlasSettings.method_355();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bv._qb
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 854 obf: bootstrap.bv._qd
    static readonly field_458: number = TextureAtlasSettings.field_458;
    // 854 obf: bootstrap.bv._qe
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
