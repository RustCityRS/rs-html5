import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 854 obf: bootstrap.byx
export class ColorRenderbuffer {
    // 854 obf: bootstrap.byx._bns
    field_924: unknown;
    // 854 obf: bootstrap.byx._bi
    field_261!: { gl: WebGLRenderingContext };
    // 854 obf: bootstrap.byx.gl
    gl!: WebGLRenderingContext;
    // 854 obf: bootstrap.byx._eih
    floatTexels!: boolean;
    // 854 obf: bootstrap.byx.width
    width!: number;
    // 854 obf: bootstrap.byx.height
    height!: number;
    // 854 obf: bootstrap.byx._eii
    colorTexture: Texture2D | undefined;
    // 854 obf: bootstrap.fw._evd
    method_297!: typeof RenderResource.prototype.method_297;
    // 854 obf: bootstrap.fw._fui
    method_300!: typeof RenderResource.prototype.method_300;
    // 854 obf: bootstrap.fw._kfe
    method_129!: typeof RenderResource.prototype.method_129;
    // 854 obf: bootstrap.fw._kfg
    method_128!: typeof RenderResource.prototype.method_128;
    // 854 obf: bootstrap.fw._kfh
    method_301!: typeof RenderResource.prototype.method_301;
    // 854 obf: bootstrap.fw._boi
    method_298!: typeof RenderResource.prototype.method_298;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434!: number;
    // 854 obf: bootstrap.fw._ftn
    field_435!: number;
    // 854 obf: bootstrap.fw._kfd
    field_436!: boolean;

    // 854 obf: bootstrap.byx.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261?: { gl: WebGLRenderingContext };
        // 854 obf: bootstrap._eih
        floatTexels?: boolean;
        // 854 obf: bootstrap.width
        width?: number;
        // 854 obf: bootstrap.height
        height?: number;
        // 854 obf: bootstrap._eij
        field_1345?: Texture2D;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_424
        );
    }

    // 854 obf: bootstrap.byx._bg
    method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261?: { gl: WebGLRenderingContext };
        // 854 obf: bootstrap._eih
        floatTexels?: boolean;
        // 854 obf: bootstrap.width
        width?: number;
        // 854 obf: bootstrap.height
        height?: number;
        // 854 obf: bootstrap._eij
        field_1345?: Texture2D;
    }): void {
        if (arg0.field_261 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_261 = arg0.field_261;
            this.gl = this.field_261.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.method_1263();
        } else if (arg0.field_1345 !== undefined) {
            this.colorTexture = arg0.field_1345;
            this.field_261 = this.colorTexture.field_261;
            this.gl = this.field_261.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('1126 ');
        }
    }

    // 854 obf: bootstrap.byx._jl
    method_302(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_128();
            this.colorTexture = undefined;
        }
    }

    // 854 obf: bootstrap.byx._eik
    method_312(): boolean {
        return this.floatTexels;
    }

    // 854 obf: bootstrap.byx._eil
    getWidth(): number {
        return this.width;
    }

    // 854 obf: bootstrap.byx._eim
    getHeight(): number {
        return this.height;
    }

    // 854 obf: bootstrap.byx._eio
    method_322(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 854 obf: bootstrap.byx._eiq
    method_1261(): void {
        this.method_129();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_130(),
                0
            );
        }
    }

    // 854 obf: bootstrap.byx._eis
    method_1262(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.method_128();
    }

    // 854 obf: bootstrap.byx._eiu
    method_1263(): Texture2D {
        const var1 = new (
            Texture2D as (new (
                arg0: { gl: WebGLRenderingContext },
                arg1: number,
                arg2: number,
                arg3: null,
                arg4: boolean,
                arg5: boolean,
                arg6: boolean,
                arg7: boolean,
                arg8: boolean
            ) => Texture2D) &
                typeof Texture2D
        )(this.field_261, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.method_315();
        var1.method_129();
        return var1;
    }

    // 854 obf: bootstrap.byx._eiv
    method_1264(): void {
        this.method_1265(this.method_1263());
    }

    // 854 obf: bootstrap.byx._eix
    method_1265(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_128();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_129();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_130(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 854 obf: bootstrap.byx._eiz
    method_299(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.method_297();
        }
        return 0;
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
