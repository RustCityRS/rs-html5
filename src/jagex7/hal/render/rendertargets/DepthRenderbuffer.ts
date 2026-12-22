// 858 bootstrap.mf (module 324)
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';
export class DepthRenderbuffer extends RenderResource {
    declare rt7Core: any;
    declare gl: any;
    declare floatTexels: any;
    declare width: any;
    declare height: any;
    declare hasDepthAttachment: any;
    declare hasStencilAttachment: any;
    declare depthAttachment: any;
    declare depthFormat: any;
    declare depthTexture: Texture2D;
    declare depthBufferID: any;
    constructor(params) {
        super();
        this.init(params);
        this.initRenderResource(RenderResourceTracker.TYPE_FRAMEBUFFER);
    }
    init(params) {
        if (
            params.rt7Core !== undefined &&
            params.floatTexels !== undefined &&
            params.hasDepthAttachment !== undefined &&
            params.hasStencilAttachment != undefined &&
            params.width !== undefined &&
            params.height !== undefined
        ) {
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
        } else {
            throw new Error('1345 ');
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
