// 858 bootstrap.bwp (module 325)
import type { Texture2D } from '../textures/Texture2D';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

interface FramebufferOptions {
    rt7Core: typeof RT7Core;
    width?: number;
    height?: number;
    color?: ColorRenderbuffer;
    depth?: DepthRenderbuffer;
    floatTexels?: boolean;
    hasDepthAttachment?: boolean;
    hasStencilAttachment?: boolean;
    reuseColor?: ColorRenderbuffer;
    reuseDepth?: DepthRenderbuffer;
    member3796?: boolean;
}

export class Framebuffer extends RenderResource {
    rt7Core: typeof RT7Core;
    gl: WebGLRenderingContext;
    color: ColorRenderbuffer | undefined;
    depth: DepthRenderbuffer | undefined;
    width: number;
    height: number;
    framebufferID: WebGLFramebuffer | undefined;

    constructor(options: FramebufferOptions) {
        super();
        this.init(options);
        this.initRenderResource(RenderResourceTracker.TYPE_FRAMEBUFFER);
    }

    init(params: FramebufferOptions) {
        if (params.rt7Core !== undefined && (params.color !== undefined || params.depth !== undefined)) {
            this.rt7Core = params.rt7Core;
            this.gl = this.rt7Core.gl;
            this.color = params.color;
            this.depth = params.depth;
            if (params.width !== undefined && params.height !== undefined) {
                this.width = params.width;
                this.height = params.height;
                if (this.color !== undefined) {
                    if (this.color && (this.color.getWidth() !== this.width || this.color.getHeight() !== this.height)) {
                        throw new Error('1547 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth && (this.depth.getWidth() !== this.width || this.depth.getHeight() !== this.height)) {
                        throw new Error('1548 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color && (this.color.getWidth() !== this.width || this.color.getHeight() !== this.height)) {
                    throw new Error('1549 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth && (this.depth.getWidth() !== this.width || this.depth.getHeight() !== this.height)) {
                    throw new Error('1550 ');
                }
            }
            this.initFramebuffer();
        } else if (params.floatTexels !== undefined && params.width !== undefined && params.height !== undefined) {
            this.rt7Core = params.rt7Core;
            this.gl = this.rt7Core.gl;
            this.width = params.width;
            this.height = params.height;
            if (params.reuseColor !== undefined) {
                this.color = params.reuseColor;
                this.color.incRefCount();
                if (this.color && (this.color.getWidth() !== this.width || this.color.getHeight() !== this.height)) {
                    throw new Error('1551 ');
                }
            } else if (params.member3796) {
                this.color = new ColorRenderbuffer({
                    rt7Core: this.rt7Core,
                    floatTexels: params.floatTexels,
                    width: params.width,
                    height: params.height
                });
                this.color.incRefCount();
            }
            if (params.reuseDepth !== undefined) {
                this.depth = params.reuseDepth;
                this.depth.incRefCount();
                if (this.depth && (this.depth.getWidth() !== this.width || this.depth.getHeight() !== this.height)) {
                    throw new Error('1552 ');
                }
            } else if (params.hasDepthAttachment || params.hasStencilAttachment) {
                let hasDepthAttachment = false;
                if (params.hasDepthAttachment !== undefined) {
                    hasDepthAttachment = params.hasDepthAttachment;
                }
                let hasStencilAttachment = false;
                if (params.hasStencilAttachment !== undefined) {
                    hasStencilAttachment = params.hasStencilAttachment;
                }
                this.depth = new DepthRenderbuffer({
                    rt7Core: this.rt7Core,
                    floatTexels: params.floatTexels,
                    hasDepthAttachment,
                    hasStencilAttachment,
                    width: params.width,
                    height: params.height
                });
                this.depth.incRefCount();
            }
            this.initFramebuffer();
            if (this.color !== undefined) {
                this.color.decRefCount();
            }
            if (this.depth !== undefined) {
                this.depth.decRefCount();
            }
        } else {
            throw new Error('1553 ');
        }
    }

    initFramebuffer() {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.attachRenderbuffer();
        }
        if (this.depth !== undefined) {
            this.depth.attachRenderbuffer();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    destroy() {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.detachRenderbuffer();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.detachRenderbuffer();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    getFboMemoryUsage() {
        return 0;
    }

    getWidth() {
        return this.width;
    }

    getHeight() {
        return this.height;
    }

    getFramebufferID() {
        return this.framebufferID;
    }

    isFramebufferFloat() {
        if (this.color !== undefined) {
            return this.color.isFloatTexture();
        }
        return false;
    }

    getColorRenderbuffer() {
        return this.color;
    }

    getColorTexture() {
        if (this.color !== undefined) {
            return this.color.getColorTexture();
        }
        return undefined;
    }

    setColorRenderbufferTexture(colorTexture: Texture2D | undefined) {
        if (this.color !== undefined) {
            this.color.setColorTexture(colorTexture);
        } else if (colorTexture !== undefined) {
            this.color = new ColorRenderbuffer({
                reuseColor: colorTexture
            });
            this.color.incRefCount();
            this.color.attachRenderbuffer();
            colorTexture.incRefCount();
        }
    }

    resetColorRenderbufferTexture() {
        if (this.color !== undefined) {
            this.color.resetColorTexture();
        }
    }

    setColorRenderbuffer(framebuffer: Framebuffer) {
        if (this.color !== framebuffer.color) {
            if (this.color !== undefined) {
                this.color.detachRenderbuffer();
            }
            this.color = framebuffer.color;
            if (this.color !== undefined) {
                this.color.attachRenderbuffer();
            }
        }
    }

    getDepthRenderbuffer() {
        return this.depth;
    }

    getDepthTexture() {
        if (this.depth !== undefined) {
            return this.depth.getDepthTexture();
        }
        return undefined;
    }

    setDepthRenderbuffer(framebuffer: Framebuffer) {
        if (this.depth !== framebuffer.depth) {
            if (this.depth !== undefined) {
                this.depth.detachRenderbuffer();
            }
            this.depth = framebuffer.depth;
            if (this.depth !== undefined) {
                this.depth.attachRenderbuffer();
            }
        }
    }
}
