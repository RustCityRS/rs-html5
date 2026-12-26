import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 831 obf: bootstrap.bvj
export class DepthRenderbuffer {
    // 831 obf: bootstrap.bvj._bom
    field_1128: unknown;
    // 831 obf: bootstrap.bvj._bh
    field_936!: { gl: WebGLRenderingContext; method_521: () => boolean };
    // 831 obf: bootstrap.bvj.gl
    gl!: WebGLRenderingContext;
    // 831 obf: bootstrap.bvj._ekw
    floatTexels: unknown;
    // 831 obf: bootstrap.bvj.width
    width!: number;
    // 831 obf: bootstrap.bvj.height
    height!: number;
    // 831 obf: bootstrap.bvj._mkk
    field_1129: unknown;
    // 831 obf: bootstrap.bvj._mkm
    field_1130: unknown;
    // 831 obf: bootstrap.bvj._moo
    field_1131!: number;
    // 831 obf: bootstrap.bvj._moq
    field_1132!: number;
    // 831 obf: bootstrap.bvj._mos
    field_1133: WebGLRenderbuffer | null | undefined;
    // 831 obf: bootstrap.bvj._eyc
    field_1049: Texture2D | undefined;
    // 831 obf: bootstrap.cad._eyf
    method_178!: typeof RenderResource.prototype.method_178;
    // 831 obf: bootstrap.cad._fxa
    method_181!: typeof RenderResource.prototype.method_181;
    // 831 obf: bootstrap.cad._khq
    method_417!: typeof RenderResource.prototype.method_417;
    // 831 obf: bootstrap.cad._khr
    method_418!: typeof RenderResource.prototype.method_418;
    // 831 obf: bootstrap.cad._khs
    method_419!: typeof RenderResource.prototype.method_419;
    // 831 obf: bootstrap.cad._bpa
    method_179!: typeof RenderResource.prototype.method_179;
    // 831 obf: bootstrap.cad._khl
    field_1018: number | undefined;
    // 831 obf: bootstrap.cad._khm
    field_1019!: number;
    // 831 obf: bootstrap.cad._fwc
    field_1020!: number;
    // 831 obf: bootstrap.cad._kho
    field_1021!: boolean;

    // 831 obf: bootstrap.bvj.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: { gl: WebGLRenderingContext; method_521: () => boolean };
        // 831 obf: bootstrap._ekw
        floatTexels: boolean | null;
        // 831 obf: bootstrap._mkk
        field_1129: boolean;
        // 831 obf: bootstrap._mkm
        field_1130: boolean;
        // 831 obf: bootstrap.width
        width: number;
        // 831 obf: bootstrap.height
        height: number;
    }) {
        this.method_21(arg0);
        (BrowserRuntime.method_36 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_863
        );
    }

    // 831 obf: bootstrap.bvj._bg
    method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: { gl: WebGLRenderingContext; method_521: () => boolean };
        // 831 obf: bootstrap._ekw
        floatTexels: boolean | null;
        // 831 obf: bootstrap._mkk
        field_1129: boolean;
        // 831 obf: bootstrap._mkm
        field_1130: boolean;
        // 831 obf: bootstrap.width
        width: number;
        // 831 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_936 !== undefined && arg0.floatTexels !== undefined && arg0.field_1129 !== undefined && arg0.field_1130 != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_936 = arg0.field_936;
            this.gl = this.field_936.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.field_1129 = arg0.field_1129;
            this.field_1130 = arg0.field_1130;
            if (this.field_1129 && this.field_1130) {
                this.field_1131 = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.field_1132 = this.gl.DEPTH_STENCIL;
            } else if (this.field_1129) {
                this.field_1131 = this.gl.DEPTH_ATTACHMENT;
                this.field_1132 = this.gl.DEPTH_COMPONENT16;
            } else if (this.field_1130) {
                this.field_1131 = this.gl.STENCIL_ATTACHMENT;
                this.field_1132 = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('479 ');
            }

            if (this.field_936.method_521() && !this.field_1130) {
                this.field_1049 = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; method_521: () => boolean },
                        arg1: number,
                        arg2: number,
                        arg3: null,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: boolean,
                        arg7: unknown,
                        arg8: boolean
                    ) => Texture2D) &
                        typeof Texture2D
                )(this.field_936, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.field_1049.method_446();
                this.field_1049.method_417();
            } else {
                this.field_1133 = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.field_1133);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.field_1132, this.width, this.height);
            }
        } else {
            throw new Error('480 ');
        }
    }

    // 831 obf: bootstrap.bvj._je
    method_420(): void {
        if (this.field_1133 !== undefined) {
            this.gl.deleteRenderbuffer(this.field_1133);
            this.field_1133 = undefined;
        }
        if (this.field_1049 !== undefined) {
            this.field_1049.method_418();
            this.field_1049 = undefined;
        }
    }

    // 831 obf: bootstrap.bvj._elb
    method_443(): unknown {
        return this.floatTexels;
    }

    // 831 obf: bootstrap.bvj._eld
    getWidth(): number {
        return this.width;
    }

    // 831 obf: bootstrap.bvj._ele
    getHeight(): number {
        return this.height;
    }

    // 831 obf: bootstrap.bvj._mot
    method_617(): WebGLRenderbuffer | null | undefined {
        return this.field_1133;
    }

    // 831 obf: bootstrap.bvj._mov
    method_520(): Texture2D | undefined {
        return this.field_1049;
    }

    // 831 obf: bootstrap.bvj._eli
    method_612(): void {
        this.method_417();
        if (this.field_1049 !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.DEPTH_ATTACHMENT,
                this.gl.TEXTURE_2D,
                this.field_1049.method_442(),
                0
            );
        } else if (this.field_1133 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1131, this.gl.RENDERBUFFER, this.field_1133);
        }
    }

    // 831 obf: bootstrap.bvj._elk
    method_613(): void {
        if (this.field_1049 !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.field_1133 !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.field_1131, this.gl.RENDERBUFFER, null);
        }

        this.method_418();
    }

    // 831 obf: bootstrap.bvj._elq
    method_180(): number {
        if (this.field_1049 !== undefined) {
            return this.field_1049.method_178();
        } else if (this.field_1129 && this.field_1130) {
            return this.width * this.height * 3;
        } else if (this.field_1129) {
            return this.width * this.height * 2;
        } else if (this.field_1130) {
            return this.width * this.height;
        }

        return 0;
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
