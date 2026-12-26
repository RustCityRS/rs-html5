import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 780 obf: bootstrap.xo
export class DepthRenderbuffer {
    // 780 obf: bootstrap.xo._bnp
    field_1145: unknown;
    // 780 obf: bootstrap.xo._bk
    field_266!: { gl: WebGLRenderingContext; method_628: () => boolean };
    // 780 obf: bootstrap.xo.gl
    gl!: WebGLRenderingContext;
    // 780 obf: bootstrap.xo._efz
    floatTexels!: boolean;
    // 780 obf: bootstrap.xo.width
    width!: number;
    // 780 obf: bootstrap.xo.height
    height!: number;
    // 780 obf: bootstrap.xo._lue
    field_1211: unknown;
    // 780 obf: bootstrap.xo._lug
    field_1212: unknown;
    // 780 obf: bootstrap.xo._lzf
    field_1213!: number;
    // 780 obf: bootstrap.xo._lzh
    field_1214!: number;
    // 780 obf: bootstrap.xo._lzi
    field_1215: WebGLRenderbuffer | null | undefined;
    // 780 obf: bootstrap.xo._esr
    field_861: Texture2D | undefined;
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

    // 780 obf: bootstrap.xo.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: { gl: WebGLRenderingContext; method_628: () => boolean };
        // 780 obf: bootstrap._efz
        floatTexels: boolean;
        // 780 obf: bootstrap._lue
        field_1211: boolean;
        // 780 obf: bootstrap._lug
        field_1212: boolean;
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap.height
        height: number;
    }) {
        this.method_7(arg0);
        (BrowserRuntime.method_16 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_837
        );
    }

    // 780 obf: bootstrap.xo._bi
    method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: { gl: WebGLRenderingContext; method_628: () => boolean };
        // 780 obf: bootstrap._efz
        floatTexels: boolean;
        // 780 obf: bootstrap._lue
        field_1211: boolean;
        // 780 obf: bootstrap._lug
        field_1212: boolean;
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_266 !== undefined && arg0.floatTexels !== undefined && arg0.field_1211 !== undefined && arg0.field_1212 != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_266 = arg0.field_266;
            this.gl = this.field_266.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.field_1211 = arg0.field_1211;
            this.field_1212 = arg0.field_1212;
            if (this.field_1211 && this.field_1212) {
                this.field_1213 = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.field_1214 = this.gl.DEPTH_STENCIL;
            } else if (this.field_1211) {
                this.field_1213 = this.gl.DEPTH_ATTACHMENT;
                this.field_1214 = this.gl.DEPTH_COMPONENT16;
            } else if (this.field_1212) {
                this.field_1213 = this.gl.STENCIL_ATTACHMENT;
                this.field_1214 = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('1096 ');
            }

            if (this.field_266.method_628() && !this.field_1212) {
                this.field_861 = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; method_628: () => boolean },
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
                )(this.field_266, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.field_861.method_617();
                this.field_861.method_574();
            } else {
                this.field_1215 = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.field_1215);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.field_1214, this.width, this.height);
            }
        } else {
            throw new Error('1097 ');
        }
    }

    // 780 obf: bootstrap.xo._iq
    method_607(): void {
        if (this.field_1215 !== undefined) {
            this.gl.deleteRenderbuffer(this.field_1215);
            this.field_1215 = undefined;
        }
        if (this.field_861 !== undefined) {
            this.field_861.method_582();
            this.field_861 = undefined;
        }
    }

    // 780 obf: bootstrap.xo._egc
    method_614(): boolean {
        return this.floatTexels;
    }

    // 780 obf: bootstrap.xo._ege
    getWidth(): number {
        return this.width;
    }

    // 780 obf: bootstrap.xo._egg
    getHeight(): number {
        return this.height;
    }

    // 780 obf: bootstrap.xo._lzj
    method_1214(): WebGLRenderbuffer | null | undefined {
        return this.field_1215;
    }

    // 780 obf: bootstrap.xo._lzk
    method_629(): Texture2D | undefined {
        return this.field_861;
    }

    // 780 obf: bootstrap.xo._egi
    method_1209(): void {
        this.method_574();
        if (this.field_861 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.field_861.method_573(), 0);
        } else if (this.field_1215 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1213, this.gl.RENDERBUFFER, this.field_1215);
        }
    }

    // 780 obf: bootstrap.xo._egk
    method_1210(): void {
        if (this.field_861 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.field_1215 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1213, this.gl.RENDERBUFFER, null);
        }

        this.method_582();
    }

    // 780 obf: bootstrap.xo._egq
    method_603(): number {
        if (this.field_861 !== undefined) {
            return this.field_861.method_601();
        } else if (this.field_1211 && this.field_1212) {
            return this.width * this.height * 3;
        } else if (this.field_1211) {
            return this.width * this.height * 2;
        } else if (this.field_1212) {
            return this.width * this.height;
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
