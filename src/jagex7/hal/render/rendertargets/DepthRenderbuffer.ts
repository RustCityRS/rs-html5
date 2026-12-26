import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 855 obf: bootstrap.bhi
export class DepthRenderbuffer {
    // 855 obf: bootstrap.bhi._bnk
    field_1042: unknown;
    // 855 obf: bootstrap.bhi._bi
    field_129!: { gl: WebGLRenderingContext; method_513: () => boolean };
    // 855 obf: bootstrap.bhi.gl
    gl!: WebGLRenderingContext;
    // 855 obf: bootstrap.bhi._ehl
    floatTexels!: boolean;
    // 855 obf: bootstrap.bhi.width
    width!: number;
    // 855 obf: bootstrap.bhi.height
    height!: number;
    // 855 obf: bootstrap.bhi._mjk
    field_1049: unknown;
    // 855 obf: bootstrap.bhi._mjm
    field_1050: unknown;
    // 855 obf: bootstrap.bhi._mnn
    field_1051!: number;
    // 855 obf: bootstrap.bhi._mno
    field_1052!: number;
    // 855 obf: bootstrap.bhi._mnq
    field_1053: WebGLRenderbuffer | null | undefined;
    // 855 obf: bootstrap.bhi._etx
    field_133: Texture2D | undefined;
    // 855 obf: bootstrap.bhq._etz
    method_86!: typeof RenderResource.prototype.method_86;
    // 855 obf: bootstrap.bhq._fuk
    method_89!: typeof RenderResource.prototype.method_89;
    // 855 obf: bootstrap.bhq._kfo
    method_90!: typeof RenderResource.prototype.method_90;
    // 855 obf: bootstrap.bhq._kfp
    method_91!: typeof RenderResource.prototype.method_91;
    // 855 obf: bootstrap.bhq._kfr
    method_92!: typeof RenderResource.prototype.method_92;
    // 855 obf: bootstrap.bhq._boa
    method_87!: typeof RenderResource.prototype.method_87;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126!: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127!: number;
    // 855 obf: bootstrap.bhq._kfn
    field_128!: boolean;

    // 855 obf: bootstrap.bhi.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: { gl: WebGLRenderingContext; method_513: () => boolean };
        // 855 obf: bootstrap._ehl
        floatTexels: boolean;
        // 855 obf: bootstrap._mjk
        field_1049: boolean;
        // 855 obf: bootstrap._mjm
        field_1050: boolean;
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap.height
        height: number;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_116
        );
    }

    // 855 obf: bootstrap.bhi._bg
    method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: { gl: WebGLRenderingContext; method_513: () => boolean };
        // 855 obf: bootstrap._ehl
        floatTexels: boolean;
        // 855 obf: bootstrap._mjk
        field_1049: boolean;
        // 855 obf: bootstrap._mjm
        field_1050: boolean;
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_129 !== undefined && arg0.floatTexels !== undefined && arg0.field_1049 !== undefined && arg0.field_1050 != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_129 = arg0.field_129;
            this.gl = this.field_129.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.field_1049 = arg0.field_1049;
            this.field_1050 = arg0.field_1050;
            if (this.field_1049 && this.field_1050) {
                this.field_1051 = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.field_1052 = this.gl.DEPTH_STENCIL;
            } else if (this.field_1049) {
                this.field_1051 = this.gl.DEPTH_ATTACHMENT;
                this.field_1052 = this.gl.DEPTH_COMPONENT16;
            } else if (this.field_1050) {
                this.field_1051 = this.gl.STENCIL_ATTACHMENT;
                this.field_1052 = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('1271 ');
            }

            if (this.field_129.method_513() && !this.field_1050) {
                this.field_133 = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; method_513: () => boolean },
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
                )(this.field_129, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.field_133.method_105();
                this.field_133.method_90();
            } else {
                this.field_1053 = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.field_1053);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.field_1052, this.width, this.height);
            }
        } else {
            throw new Error('1272 ');
        }
    }

    // 855 obf: bootstrap.bhi._jd
    method_93(): void {
        if (this.field_1053 !== undefined) {
            this.gl.deleteRenderbuffer(this.field_1053);
            this.field_1053 = undefined;
        }
        if (this.field_133 !== undefined) {
            this.field_133.method_91();
            this.field_133 = undefined;
        }
    }

    // 855 obf: bootstrap.bhi._eho
    method_102(): boolean {
        return this.floatTexels;
    }

    // 855 obf: bootstrap.bhi._ehq
    getWidth(): number {
        return this.width;
    }

    // 855 obf: bootstrap.bhi._ehs
    getHeight(): number {
        return this.height;
    }

    // 855 obf: bootstrap.bhi._mns
    method_1005(): WebGLRenderbuffer | null | undefined {
        return this.field_1053;
    }

    // 855 obf: bootstrap.bhi._mnt
    method_512(): Texture2D | undefined {
        return this.field_133;
    }

    // 855 obf: bootstrap.bhi._ehv
    method_1006(): void {
        this.method_90();
        if (this.field_133 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.field_133.method_101(), 0);
        } else if (this.field_1053 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1051, this.gl.RENDERBUFFER, this.field_1053);
        }
    }

    // 855 obf: bootstrap.bhi._ehw
    method_1007(): void {
        if (this.field_133 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.field_1053 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1051, this.gl.RENDERBUFFER, null);
        }

        this.method_91();
    }

    // 855 obf: bootstrap.bhi._eib
    method_88(): number {
        if (this.field_133 !== undefined) {
            return this.field_133.method_86();
        } else if (this.field_1049 && this.field_1050) {
            return this.width * this.height * 3;
        } else if (this.field_1049) {
            return this.width * this.height * 2;
        } else if (this.field_1050) {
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
