// 858 bootstrap.mf (module 324)
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

interface DepthOptions {
    rt7Core: typeof RT7Core;
    floatTexels: boolean;
    width: number;
    height: number;
    hasDepthAttachment: boolean;
    hasStencilAttachment: boolean;
}

export class DepthRenderbuffer extends RenderResource {
    rt7Core: typeof RT7Core;
    gl: WebGLRenderingContext;
    floatTexels: boolean;
    width: number;
    height: number;
    hasDepthAttachment: boolean;
    hasStencilAttachment: boolean;
    depthAttachment: number;
    depthFormat: number;
    depthTexture: Texture2D | undefined;
    depthBufferID: WebGLRenderbuffer | undefined;

    constructor(params: DepthOptions) {
        super();
        this.init(params);
        this.initRenderResource(RenderResourceTracker.TYPE_FRAMEBUFFER);
    }

    init(params: DepthOptions) {
        this.rt7Core = params.rt7Core;
        this.gl = this.rt7Core.gl;
        this.floatTexels = params.floatTexels;
        this.width = params.width;
        this.height = params.height;
        this.hasDepthAttachment = params.hasDepthAttachment;
        this.hasStencilAttachment = params.hasStencilAttachment;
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
        if (this.rt7Core.isDepthTextureSupported() && !this.hasStencilAttachment) {
            this.depthTexture = new Texture2D(this.rt7Core, this.width, this.height, null, false, true, true, this.floatTexels, true);
            this.depthTexture.uploadState();
            this.depthTexture.incRefCount();
        } else {
            this.depthBufferID = this.gl.createRenderbuffer();
            this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthBufferID);
            this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.depthFormat, this.width, this.height);
        }
    }

    destroy() {
        if (this.depthBufferID !== undefined) {
            this.gl.deleteRenderbuffer(this.depthBufferID);
            this.depthBufferID = undefined;
        }
        if (this.depthTexture !== undefined) {
            this.depthTexture.decRefCount();
            this.depthTexture = undefined;
        }
    }

    isFloatTexture() {
        return this.floatTexels;
    }

    getWidth() {
        return this.width;
    }

    getHeight() {
        return this.height;
    }

    getDepthBufferID() {
        return this.depthBufferID;
    }

    getDepthTexture() {
        return this.depthTexture;
    }

    attachRenderbuffer() {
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

    detachRenderbuffer() {
        if (this.depthTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, null, 0);
        } else if (this.depthBufferID !== undefined) {
            this.gl.framebufferRenderbuffer(this.gl.FRAMEBUFFER, this.depthAttachment, this.gl.RENDERBUFFER, null);
        }
        this.decRefCount();
    }

    getFboMemoryUsage() {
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
}
