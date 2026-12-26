import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 783 obf: bootstrap.uw
export class DepthRenderbuffer {
    // 783 obf: bootstrap.uw._bne
    field_1402: unknown;
    // 783 obf: bootstrap.uw._bh
    field_159!: { gl: WebGLRenderingContext; method_956: () => boolean };
    // 783 obf: bootstrap.uw.gl
    gl!: WebGLRenderingContext;
    // 783 obf: bootstrap.uw._efk
    floatTexels!: boolean;
    // 783 obf: bootstrap.uw.width
    width!: number;
    // 783 obf: bootstrap.uw.height
    height!: number;
    // 783 obf: bootstrap.uw._ltt
    field_1468: unknown;
    // 783 obf: bootstrap.uw._ltu
    field_1469: unknown;
    // 783 obf: bootstrap.uw._lyl
    field_1470!: number;
    // 783 obf: bootstrap.uw._lyn
    field_1471!: number;
    // 783 obf: bootstrap.uw._lyo
    field_1472: WebGLRenderbuffer | null | undefined;
    // 783 obf: bootstrap.uw._esb
    field_163: Texture2D | undefined;
    // 783 obf: bootstrap.bgw._esd
    method_50!: typeof RenderResource.prototype.method_50;
    // 783 obf: bootstrap.bgw._fqh
    method_53!: typeof RenderResource.prototype.method_53;
    // 783 obf: bootstrap.bgw._juq
    method_65!: typeof RenderResource.prototype.method_65;
    // 783 obf: bootstrap.bgw._jus
    method_66!: typeof RenderResource.prototype.method_66;
    // 783 obf: bootstrap.bgw._juu
    method_67!: typeof RenderResource.prototype.method_67;
    // 783 obf: bootstrap.bgw._bnu
    method_51!: typeof RenderResource.prototype.method_51;
    // 783 obf: bootstrap.bgw._jum
    field_81: number | undefined;
    // 783 obf: bootstrap.bgw._juo
    field_82!: number;
    // 783 obf: bootstrap.bgw._fpn
    field_83!: number;
    // 783 obf: bootstrap.bgw._jup
    field_84!: boolean;

    // 783 obf: bootstrap.uw.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: { gl: WebGLRenderingContext; method_956: () => boolean };
        // 783 obf: bootstrap._efk
        floatTexels: boolean;
        // 783 obf: bootstrap._ltt
        field_1468: boolean;
        // 783 obf: bootstrap._ltu
        field_1469: boolean;
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap.height
        height: number;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_63
        );
    }

    // 783 obf: bootstrap.uw._bg
    method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: { gl: WebGLRenderingContext; method_956: () => boolean };
        // 783 obf: bootstrap._efk
        floatTexels: boolean;
        // 783 obf: bootstrap._ltt
        field_1468: boolean;
        // 783 obf: bootstrap._ltu
        field_1469: boolean;
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_159 !== undefined && arg0.floatTexels !== undefined && arg0.field_1468 !== undefined && arg0.field_1469 != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_159 = arg0.field_159;
            this.gl = this.field_159.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.field_1468 = arg0.field_1468;
            this.field_1469 = arg0.field_1469;
            if (this.field_1468 && this.field_1469) {
                this.field_1470 = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.field_1471 = this.gl.DEPTH_STENCIL;
            } else if (this.field_1468) {
                this.field_1470 = this.gl.DEPTH_ATTACHMENT;
                this.field_1471 = this.gl.DEPTH_COMPONENT16;
            } else if (this.field_1469) {
                this.field_1470 = this.gl.STENCIL_ATTACHMENT;
                this.field_1471 = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('1373 ');
            }

            if (this.field_159.method_956() && !this.field_1469) {
                this.field_163 = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; method_956: () => boolean },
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
                )(this.field_159, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.field_163.method_184();
                this.field_163.method_65();
            } else {
                this.field_1472 = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.field_1472);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.field_1471, this.width, this.height);
            }
        } else {
            throw new Error('1374 ');
        }
    }

    // 783 obf: bootstrap.uw._it
    method_68(): void {
        if (this.field_1472 !== undefined) {
            this.gl.deleteRenderbuffer(this.field_1472);
            this.field_1472 = undefined;
        }
        if (this.field_163 !== undefined) {
            this.field_163.method_66();
            this.field_163 = undefined;
        }
    }

    // 783 obf: bootstrap.uw._efq
    method_181(): boolean {
        return this.floatTexels;
    }

    // 783 obf: bootstrap.uw._efr
    getWidth(): number {
        return this.width;
    }

    // 783 obf: bootstrap.uw._eft
    getHeight(): number {
        return this.height;
    }

    // 783 obf: bootstrap.uw._lyp
    method_1473(): WebGLRenderbuffer | null | undefined {
        return this.field_1472;
    }

    // 783 obf: bootstrap.uw._lyq
    method_957(): Texture2D | undefined {
        return this.field_163;
    }

    // 783 obf: bootstrap.uw._efw
    method_1474(): void {
        this.method_65();
        if (this.field_163 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.field_163.method_180(), 0);
        } else if (this.field_1472 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1470, this.gl.RENDERBUFFER, this.field_1472);
        }
    }

    // 783 obf: bootstrap.uw._efy
    method_1475(): void {
        if (this.field_163 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.field_1472 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1470, this.gl.RENDERBUFFER, null);
        }

        this.method_66();
    }

    // 783 obf: bootstrap.uw._ege
    method_52(): number {
        if (this.field_163 !== undefined) {
            return this.field_163.method_50();
        } else if (this.field_1468 && this.field_1469) {
            return this.width * this.height * 3;
        } else if (this.field_1468) {
            return this.width * this.height * 2;
        } else if (this.field_1469) {
            return this.width * this.height;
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
