import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 858 obf: bootstrap.bwp
export class Framebuffer {
    // 858 obf: bootstrap.bwp._boe
    field_563: unknown;
    // 858 obf: bootstrap.bwp._bg
    field_33!: { gl: WebGLRenderingContext | null };
    // 858 obf: bootstrap.bwp.gl
    gl!: WebGLRenderingContext;
    // 858 obf: bootstrap.bwp.width
    width!: number;
    // 858 obf: bootstrap.bwp.height
    height!: number;
    // 858 obf: bootstrap.bwp.color
    color: ColorRenderbuffer | undefined;
    // 858 obf: bootstrap.bwp.depth
    depth: DepthRenderbuffer | undefined;
    // 858 obf: bootstrap.bwp._pqm
    framebufferID: WebGLFramebuffer | null | undefined;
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

    // 858 obf: bootstrap.bwp.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33?: { gl: WebGLRenderingContext | null };
        // 858 obf: bootstrap.color
        color?: unknown;
        // 858 obf: bootstrap.depth
        depth?: unknown;
        // 858 obf: bootstrap.width
        width?: number;
        // 858 obf: bootstrap.height
        height?: number;
        // 858 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 858 obf: bootstrap._eic
        reuseColor?: unknown;
        // 858 obf: bootstrap._miy
        field_1018: boolean;
        // 858 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 858 obf: bootstrap._mja
        hasDepthAttachment?: boolean;
        // 858 obf: bootstrap._mjb
        hasStencilAttachment?: boolean;
    }) {
        this.method_7(arg0);
        (BrowserRuntime.method_15 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.TYPE_FRAMEBUFFER
        );
    }

    // 858 obf: bootstrap.bwp._bf
    method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33?: { gl: WebGLRenderingContext | null };
        // 858 obf: bootstrap.color
        color?: unknown;
        // 858 obf: bootstrap.depth
        depth?: unknown;
        // 858 obf: bootstrap.width
        width?: number;
        // 858 obf: bootstrap.height
        height?: number;
        // 858 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 858 obf: bootstrap._eic
        reuseColor?: unknown;
        // 858 obf: bootstrap._miy
        field_1018: boolean;
        // 858 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 858 obf: bootstrap._mja
        hasDepthAttachment?: boolean;
        // 858 obf: bootstrap._mjb
        hasStencilAttachment?: boolean;
    }): void {
        if (arg0.field_33 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_33 = arg0.field_33;
            this.gl = this.field_33.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('1547 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('1548 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1549 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('1550 ');
                }
            }

            this.initFramebuffer();
        } else if (arg0.field_33 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_33 = arg0.field_33;
            this.gl = this.field_33.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.reuseColor !== undefined) {
                this.color = arg0.reuseColor as ColorRenderbuffer | undefined;
                this.color!.incRefCount();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1551 ');
                }
            } else if (arg0.field_1018) {
                this.color = new (
                    ColorRenderbuffer as (new (arg0: {
                        field_33: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        width: number;
                        height: number;
                    }) => ColorRenderbuffer) &
                        typeof ColorRenderbuffer
                )({
                    field_33: this.field_33,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.incRefCount();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.reuseColor as DepthRenderbuffer | undefined;
                this.depth!.incRefCount();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('1552 ');
                }
            } else if (arg0.hasDepthAttachment || arg0.hasStencilAttachment) {
                let var1 = false;
                if (arg0.hasDepthAttachment !== undefined) {
                    var1 = arg0.hasDepthAttachment;
                }
                let var2 = false;
                if (arg0.hasStencilAttachment !== undefined) {
                    var2 = arg0.hasStencilAttachment;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_33: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        hasDepthAttachment: boolean;
                        hasStencilAttachment: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_33: this.field_33,
                    floatTexels: arg0.floatTexels,
                    hasDepthAttachment: var1,
                    hasStencilAttachment: var2,
                    width: arg0.width,
                    height: arg0.height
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

    // 858 obf: bootstrap.bwp._pqk
    initFramebuffer(arg0?: unknown): void {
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

    // 858 obf: bootstrap.bwp._iv
    destroy(): void {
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

    // 858 obf: bootstrap.bwp._eiq
    getFboMemoryUsage(): number {
        return 0;
    }

    // 858 obf: bootstrap.bwp._eie
    getWidth(): number {
        return this.width;
    }

    // 858 obf: bootstrap.bwp._eig
    getHeight(): number {
        return this.height;
    }

    // 858 obf: bootstrap.bwp._pqo
    getFramebufferID(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 858 obf: bootstrap.bwp._pqp
    isFramebufferFloat(): boolean {
        if (this.color !== undefined) {
            return this.color.isFloatTexture();
        }
        return false;
    }

    // 858 obf: bootstrap.bwp._pqq
    getColorRenderbuffer(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 858 obf: bootstrap.bwp._eii
    getColorTexture(): Texture2D | undefined {
        return this.color?.getColorTexture();
    }

    // 858 obf: bootstrap.bwp._pqs
    setColorRenderbufferTexture(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.setColorTexture as ((arg0_2: typeof arg0) => void) & typeof this.color.setColorTexture)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ reuseColor: arg0 });
            this.color.incRefCount();
            this.color.attachRenderbuffer();
            arg0.incRefCount();
        }
    }

    // 858 obf: bootstrap.bwp._pqu
    resetColorRenderbufferTexture(): void {
        if (this.color !== undefined) {
            this.color.resetColorTexture();
        }
    }

    // 858 obf: bootstrap.bwp._pqv
    setColorRenderbuffer(arg0: {
        // 858 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.detachRenderbuffer();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.attachRenderbuffer();
            }
        }
    }

    // 858 obf: bootstrap.bwp._pqw
    getDepthRenderbuffer(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 858 obf: bootstrap.bwp._mni
    getDepthTexture(): Texture2D | undefined {
        return this.depth?.getDepthTexture();
    }

    // 858 obf: bootstrap.bwp._pqx
    setDepthRenderbuffer(arg0: {
        // 858 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.detachRenderbuffer();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.attachRenderbuffer();
            }
        }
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
