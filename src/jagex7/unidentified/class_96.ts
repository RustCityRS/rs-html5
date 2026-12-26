import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';

import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { TextureAtlasSettings } from '../graphics/runetek7/materials/textures/TextureAtlasSettings';
// 783 obf: bootstrap.bzv.a

// 783 obf: bootstrap.bzv
export class class_96 {
    // 783 obf: bootstrap.bfy.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 783 obf: bootstrap.bfy.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 783 obf: bootstrap.bfy._bij
    method_638!: typeof ClientOption.prototype.method_638;
    // 783 obf: bootstrap.bfy.options
    options: unknown;
    // 783 obf: bootstrap.bfy.value
    value!: number;

    // 783 obf: bootstrap.bzv.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < class_96.LOW || arg1 > class_96.HIGH) {
            arg1 = this.method_639();
        }
        BrowserRuntime.method_16(this, ClientOption, arg0, arg1);
    }

    // 783 obf: bootstrap.bzv._pg
    method_637(
        arg0: {
            // 783 obf: bootstrap._lra
            method_1317: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.method_803()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.method_1317());
        }
    }

    // 783 obf: bootstrap.bzv._ph
    method_639(): number {
        return class_96.field_960;
    }

    // 783 obf: bootstrap.bzv._izt
    method_1490(): number | undefined {
        if (!TextureAtlasSettings.method_803()) {
            throw new Error('1210 ');
        }
        return TextureAtlasSettings.method_802();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bzv._pi
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 783 obf: bootstrap.bzv._pj
    static readonly field_960: number = TextureAtlasSettings.field_960;
    // 783 obf: bootstrap.bzv._pk
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
