import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 858 obf: bootstrap.mf
export class DepthRenderbuffer {
    // 858 obf: bootstrap.mf._boe
    field_563: unknown;
    // 858 obf: bootstrap.mf._bg
    field_33!: { gl: WebGLRenderingContext; isDepthTextureSupported: () => boolean };
    // 858 obf: bootstrap.mf.gl
    gl!: WebGLRenderingContext;
    // 858 obf: bootstrap.mf._ehz
    floatTexels!: boolean;
    // 858 obf: bootstrap.mf.width
    width!: number;
    // 858 obf: bootstrap.mf.height
    height!: number;
    // 858 obf: bootstrap.mf._mja
    hasDepthAttachment: unknown;
    // 858 obf: bootstrap.mf._mjb
    hasStencilAttachment: unknown;
    // 858 obf: bootstrap.mf._mnc
    depthAttachment!: number;
    // 858 obf: bootstrap.mf._mne
    depthFormat!: number;
    // 858 obf: bootstrap.mf._mnf
    depthBufferID: WebGLRenderbuffer | null | undefined;
    // 858 obf: bootstrap.mf._euh
    depthTexture: Texture2D | undefined;
    // 858 obf: bootstrap.fh._eui
    getTexMemoryUsage!: typeof RenderResource.prototype.getTexMemoryUsage;
    // 858 obf: bootstrap.fh._ftx
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 858 obf: bootstrap.fh._kfu
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 858 obf: bootstrap.fh._kfv
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 858 obf: bootstrap.fh._kfx
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 858 obf: bootstrap.fh._bot
    getVboMemoryUsage!: typeof RenderResource.prototype.getVboMemoryUsage;
    // 858 obf: bootstrap.fh._kfp
    trackerResourceID: number | undefined;
    // 858 obf: bootstrap.fh._kfr
    referenceCount!: number;
    // 858 obf: bootstrap.fh._fta
    entityType!: number;
    // 858 obf: bootstrap.fh._kfs
    destroyed!: boolean;

    // 858 obf: bootstrap.mf.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33: { gl: WebGLRenderingContext; isDepthTextureSupported: () => boolean };
        // 858 obf: bootstrap._ehz
        floatTexels: boolean;
        // 858 obf: bootstrap._mja
        hasDepthAttachment: boolean;
        // 858 obf: bootstrap._mjb
        hasStencilAttachment: boolean;
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap.height
        height: number;
    }) {
        this.method_7(arg0);
        (BrowserRuntime.method_15 as (arg0: DepthRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.TYPE_FRAMEBUFFER
        );
    }

    // 858 obf: bootstrap.mf._bf
    method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: { gl: WebGLRenderingContext; isDepthTextureSupported: () => boolean };
        // 858 obf: bootstrap._ehz
        floatTexels: boolean;
        // 858 obf: bootstrap._mja
        hasDepthAttachment: boolean;
        // 858 obf: bootstrap._mjb
        hasStencilAttachment: boolean;
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap.height
        height: number;
    }): void {
        if (arg0.field_33 !== undefined && arg0.floatTexels !== undefined && arg0.hasDepthAttachment !== undefined && arg0.hasStencilAttachment != undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_33 = arg0.field_33;
            this.gl = this.field_33.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.hasDepthAttachment = arg0.hasDepthAttachment;
            this.hasStencilAttachment = arg0.hasStencilAttachment;
            if (this.hasDepthAttachment && this.hasStencilAttachment) {
                this.depthAttachment = this.gl.DEPTH_STENCIL_ATTACHMENT;
                this.depthFormat = this.gl.DEPTH_STENCIL;
            } else if (this.hasDepthAttachment) {
                this.depthAttachment = this.gl.DEPTH_ATTACHMENT;
                this.depthFormat = this.gl.DEPTH_COMPONENT16;
            } else if (this.hasStencilAttachment) {
                this.depthAttachment = this.gl.STENCIL_ATTACHMENT;
                this.depthFormat = this.gl.STENCIL_INDEX8;
            } else {
                throw new Error('1344 ');
            }

            if (this.field_33.isDepthTextureSupported() && !this.hasStencilAttachment) {
                this.depthTexture = new (
                    Texture2D as (new (
                        arg0: { gl: WebGLRenderingContext; isDepthTextureSupported: () => boolean },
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
                )(this.field_33, this.width, this.height, null, false, true, true, this.floatTexels, true);
                this.depthTexture.uploadState();
                this.depthTexture.incRefCount();
            } else {
                this.depthBufferID = this.gl.createRenderbuffer();
                this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthBufferID);
                this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.depthFormat, this.width, this.height);
            }
        } else {
            throw new Error('1345 ');
        }
    }

    // 858 obf: bootstrap.mf._iv
    destroy(): void {
        if (this.depthBufferID !== undefined) {
            this.gl.deleteRenderbuffer(this.depthBufferID);
            this.depthBufferID = undefined;
        }
        if (this.depthTexture !== undefined) {
            this.depthTexture.decRefCount();
            this.depthTexture = undefined;
        }
    }

    // 858 obf: bootstrap.mf._eid
    isFloatTexture(): boolean {
        return this.floatTexels;
    }

    // 858 obf: bootstrap.mf._eie
    getWidth(): number {
        return this.width;
    }

    // 858 obf: bootstrap.mf._eig
    getHeight(): number {
        return this.height;
    }

    // 858 obf: bootstrap.mf._mnh
    getDepthBufferID(): WebGLRenderbuffer | null | undefined {
        return this.depthBufferID;
    }

    // 858 obf: bootstrap.mf._mni
    getDepthTexture(): Texture2D | undefined {
        return this.depthTexture;
    }

    // 858 obf: bootstrap.mf._eij
    attachRenderbuffer(): void {
        this.incRefCount();
        if (this.depthTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.DEPTH_ATTACHMENT,
                this.gl.TEXTURE_2D,
                this.depthTexture.getTextureId(),
                0
            );
        } else if (this.depthBufferID !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.depthAttachment, this.gl.RENDERBUFFER, this.depthBufferID);
        }
    }

    // 858 obf: bootstrap.mf._eil
    detachRenderbuffer(): void {
        if (this.depthTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.depthBufferID !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.depthAttachment, this.gl.RENDERBUFFER, null);
        }

        this.decRefCount();
    }

    // 858 obf: bootstrap.mf._eiq
    getFboMemoryUsage(): number {
        if (this.depthTexture !== undefined) {
            return this.depthTexture.getTexMemoryUsage();
        } else if (this.hasDepthAttachment && this.hasStencilAttachment) {
            return this.width * this.height * 3;
        } else if (this.hasDepthAttachment) {
            return this.width * this.height * 2;
        } else if (this.hasStencilAttachment) {
            return this.width * this.height;
        }

        return 0;
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
