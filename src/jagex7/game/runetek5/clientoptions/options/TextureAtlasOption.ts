import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { ClientOptions } from '../ClientOptions';

import { TextureAtlasSettings } from '../../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bsy.a

// 858 obf: bootstrap.bsy
export class TextureAtlasOption {
    // 858 obf: bootstrap.uf.getValue
    getValue!: typeof ClientOption.prototype.getValue;
    // 858 obf: bootstrap.uf.setValue
    setValue!: typeof ClientOption.prototype.setValue;
    // 858 obf: bootstrap.uf._bjs
    method_308!: typeof ClientOption.prototype.method_308;
    // 858 obf: bootstrap.uf.options
    options: unknown;
    // 858 obf: bootstrap.uf.value
    value!: number;

    // 858 obf: bootstrap.bsy.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        if (arg1 === undefined || arg1 < TextureAtlasOption.LOW || arg1 > TextureAtlasOption.HIGH) {
            arg1 = this.method_309();
        }
        BrowserRuntime.method_15(this, ClientOption, arg0, arg1);
    }

    // 858 obf: bootstrap.bsy._pl
    method_307(
        arg0: {
            // 858 obf: bootstrap._mgg
            getMaxTextureSize: () => number;
        },
        arg1?: unknown
    ): void {
        if (!TextureAtlasSettings.isConfigured()) {
            TextureAtlasSettings.configureOptions(this.value, arg0.getMaxTextureSize());
        }
    }

    // 858 obf: bootstrap.bsy._pn
    method_309(): number {
        return TextureAtlasOption.MEDIUM;
    }

    // 858 obf: bootstrap.bsy._jkx
    method_967(): number | undefined {
        if (!TextureAtlasSettings.isConfigured()) {
            throw new Error('1184 ');
        }
        return TextureAtlasSettings.getConfiguredMode();
    }
    static {
        Object.setPrototypeOf(this.prototype, ClientOption.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bsy._pq
    static readonly LOW: number = TextureAtlasSettings.LOW;
    // 858 obf: bootstrap.bsy._ps
    static readonly MEDIUM: number = TextureAtlasSettings.MEDIUM;
    // 858 obf: bootstrap.bsy._pu
    static readonly HIGH: number = TextureAtlasSettings.HIGH;
}
