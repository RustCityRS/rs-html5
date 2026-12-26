import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 822 obf: bootstrap.bkj
export class DepthRenderbuffer {
    // 822 obf: bootstrap.bkj._bnk
    field_994: unknown;
    // 822 obf: bootstrap.bkj._bi
    field_236!: { gl: WebGLRenderingContext; method_414: () => boolean };
    // 822 obf: bootstrap.bkj.gl
    gl!: WebGLRenderingContext;
    // 822 obf: bootstrap.bkj._ekm
    floatTexels!: boolean;
    // 822 obf: bootstrap.bkj.width
    width!: number;
    // 822 obf: bootstrap.bkj.height
    height!: number;
    // 822 obf: bootstrap.bkj._mee
    field_1259: unknown;
    // 822 obf: bootstrap.bkj._meg
    field_1260: unknown;
    // 822 obf: bootstrap.bkj._mip
    field_1261!: number;
    // 822 obf: bootstrap.bkj._miq
    field_1262!: number;
    // 822 obf: bootstrap.bkj._mir
    field_1263: WebGLRenderbuffer | null | undefined;
    // 822 obf: bootstrap.bkj._exn
    field_240: Texture2D | undefined;
    // 822 obf: bootstrap.bud._exp
    method_126!: typeof RenderResource.prototype.method_126;
    // 822 obf: bootstrap.bud._fwc
    method_129!: typeof RenderResource.prototype.method_129;
    // 822 obf: bootstrap.bud._kbw
    method_155!: typeof RenderResource.prototype.method_155;
    // 822 obf: bootstrap.bud._kby
    method_156!: typeof RenderResource.prototype.method_156;
    // 822 obf: bootstrap.bud._kbz
    method_157!: typeof RenderResource.prototype.method_157;
    // 822 obf: bootstrap.bud._bny
    method_127!: typeof RenderResource.prototype.method_127;
    // 822 obf: bootstrap.bud._kbr
    field_232: number | undefined;
    // 822 obf: bootstrap.bud._kbt
    field_233!: number;
    // 822 obf: bootstrap.bud._fvf
    field_234!: number;
    // 822 obf: bootstrap.bud._kbu
    field_235!: boolean;

    // 822 obf: bootstrap.bkj.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: { gl: WebGLRenderingContext; method_414: () => boolean };
        // 822 obf: bootstrap._ekm
        floatTexels: boolean;
        // 822 obf: bootstrap._mee
        field_1259: boolean;
        // 822 obf: bootstrap._meg
        field_1260: boolean;
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap.height
        height: number;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_162
        );
    }

    // 822 obf: bootstrap.bkj._bg
    method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: { gl: WebGLRenderingContext; method_414: () => boolean };
        // 822 obf: bootstrap._ekm
        floatTexels: boolean;
        // 822 obf: bootstrap._mee
        field_1259: boolean;
        // 822 obf: bootstrap._meg
        field_1260: boolean;
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_236 !== undefined && arg0.floatTexels !== undefined && arg0.field_1259 !== undefined && arg0.field_1260 != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_236 = arg0.field_236;
            this.gl = this.field_236.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.field_1259 = arg0.field_1259;
            this.field_1260 = arg0.field_1260;
            if (this.field_1259 && this.field_1260) {
                this.field_1261 = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.field_1262 = this.gl.DEPTH_STENCIL;
            } else if (this.field_1259) {
                this.field_1261 = this.gl.DEPTH_ATTACHMENT;
                this.field_1262 = this.gl.DEPTH_COMPONENT16;
            } else if (this.field_1260) {
                this.field_1261 = this.gl.STENCIL_ATTACHMENT;
                this.field_1262 = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('1216 ');
            }

            if (this.field_236.method_414() && !this.field_1260) {
                this.field_240 = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; method_414: () => boolean },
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
                )(this.field_236, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.field_240.method_169();
                this.field_240.method_155();
            } else {
                this.field_1263 = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.field_1263);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.field_1262, this.width, this.height);
            }
        } else {
            throw new Error('1217 ');
        }
    }

    // 822 obf: bootstrap.bkj._jk
    method_150(): void {
        if (this.field_1263 !== undefined) {
            this.gl.deleteRenderbuffer(this.field_1263);
            this.field_1263 = undefined;
        }
        if (this.field_240 !== undefined) {
            this.field_240.method_156();
            this.field_240 = undefined;
        }
    }

    // 822 obf: bootstrap.bkj._eks
    method_166(): boolean {
        return this.floatTexels;
    }

    // 822 obf: bootstrap.bkj._eku
    getWidth(): number {
        return this.width;
    }

    // 822 obf: bootstrap.bkj._ekw
    getHeight(): number {
        return this.height;
    }

    // 822 obf: bootstrap.bkj._mit
    method_1221(): WebGLRenderbuffer | null | undefined {
        return this.field_1263;
    }

    // 822 obf: bootstrap.bkj._miu
    method_413(): Texture2D | undefined {
        return this.field_240;
    }

    // 822 obf: bootstrap.bkj._ekz
    method_1222(): void {
        this.method_155();
        if (this.field_240 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.field_240.method_165(), 0);
        } else if (this.field_1263 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1261, this.gl.RENDERBUFFER, this.field_1263);
        }
    }

    // 822 obf: bootstrap.bkj._elb
    method_1223(): void {
        if (this.field_240 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.field_1263 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1261, this.gl.RENDERBUFFER, null);
        }

        this.method_156();
    }

    // 822 obf: bootstrap.bkj._elj
    method_128(): number {
        if (this.field_240 !== undefined) {
            return this.field_240.method_126();
        } else if (this.field_1259 && this.field_1260) {
            return this.width * this.height * 3;
        } else if (this.field_1259) {
            return this.width * this.height * 2;
        } else if (this.field_1260) {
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
