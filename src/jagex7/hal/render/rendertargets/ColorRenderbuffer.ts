import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 780 obf: bootstrap.buu
export class ColorRenderbuffer {
    // 780 obf: bootstrap.buu._bnp
    field_1145: unknown;
    // 780 obf: bootstrap.buu._bk
    field_266!: { gl: WebGLRenderingContext };
    // 780 obf: bootstrap.buu.gl
    gl!: WebGLRenderingContext;
    // 780 obf: bootstrap.buu._efz
    floatTexels!: boolean;
    // 780 obf: bootstrap.buu.width
    width!: number;
    // 780 obf: bootstrap.buu.height
    height!: number;
    // 780 obf: bootstrap.buu._ega
    colorTexture: Texture2D | undefined;
    // 780 obf: bootstrap.bzj._ess
    method_601!: typeof RenderResource.prototype.method_601;
    // 780 obf: bootstrap.bzj._fql
    method_604!: typeof RenderResource.prototype.method_604;
    // 780 obf: bootstrap.bzj._juh
    method_574!: typeof RenderResource.prototype.method_574;
    // 780 obf: bootstrap.bzj._juj
    method_582!: typeof RenderResource.prototype.method_582;
    // 780 obf: bootstrap.bzj._juk
    method_606!: typeof RenderResource.prototype.method_606;
    // 780 obf: bootstrap.bzj._bof
    method_602!: typeof RenderResource.prototype.method_602;
    // 780 obf: bootstrap.bzj._jub
    field_853: number | undefined;
    // 780 obf: bootstrap.bzj._jud
    field_854!: number;
    // 780 obf: bootstrap.bzj._fpm
    field_855!: number;
    // 780 obf: bootstrap.bzj._juf
    field_856!: boolean;

    // 780 obf: bootstrap.buu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266?: { gl: WebGLRenderingContext };
        // 780 obf: bootstrap._efz
        floatTexels?: boolean;
        // 780 obf: bootstrap.width
        width?: number;
        // 780 obf: bootstrap.height
        height?: number;
        // 780 obf: bootstrap._egb
        field_1210?: Texture2D;
    }) {
        this.method_7(arg0);
        (BrowserRuntime.method_16 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_837
        );
    }

    // 780 obf: bootstrap.buu._bi
    method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266?: { gl: WebGLRenderingContext };
        // 780 obf: bootstrap._efz
        floatTexels?: boolean;
        // 780 obf: bootstrap.width
        width?: number;
        // 780 obf: bootstrap.height
        height?: number;
        // 780 obf: bootstrap._egb
        field_1210?: Texture2D;
    }): void {
        if (arg0.field_266 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_266 = arg0.field_266;
            this.gl = this.field_266.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.method_1211();
        } else if (arg0.field_1210 !== undefined) {
            this.colorTexture = arg0.field_1210;
            this.field_266 = this.colorTexture.field_266;
            this.gl = this.field_266.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('745 ');
        }
    }

    // 780 obf: bootstrap.buu._iq
    method_607(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_582();
            this.colorTexture = undefined;
        }
    }

    // 780 obf: bootstrap.buu._egc
    method_614(): boolean {
        return this.floatTexels;
    }

    // 780 obf: bootstrap.buu._ege
    getWidth(): number {
        return this.width;
    }

    // 780 obf: bootstrap.buu._egg
    getHeight(): number {
        return this.height;
    }

    // 780 obf: bootstrap.buu._egh
    method_575(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 780 obf: bootstrap.buu._egi
    method_1209(): void {
        this.method_574();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_573(),
                0
            );
        }
    }

    // 780 obf: bootstrap.buu._egk
    method_1210(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.method_582();
    }

    // 780 obf: bootstrap.buu._egl
    method_1211(): Texture2D {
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
        )(this.field_266, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.method_617();
        var1.method_574();
        return var1;
    }

    // 780 obf: bootstrap.buu._egm
    method_1212(): void {
        this.method_1213(this.method_1211());
    }

    // 780 obf: bootstrap.buu._ego
    method_1213(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_582();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_574();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_573(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 780 obf: bootstrap.buu._egq
    method_603(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.method_601();
        }
        return 0;
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
