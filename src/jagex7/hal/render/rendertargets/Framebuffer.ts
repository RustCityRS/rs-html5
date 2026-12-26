import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 783 obf: bootstrap.bd
export class Framebuffer {
    // 783 obf: bootstrap.bd._bne
    field_1402: unknown;
    // 783 obf: bootstrap.bd._bh
    field_159!: { gl: WebGLRenderingContext | null };
    // 783 obf: bootstrap.bd.gl
    gl!: WebGLRenderingContext;
    // 783 obf: bootstrap.bd.width
    width!: number;
    // 783 obf: bootstrap.bd.height
    height!: number;
    // 783 obf: bootstrap.bd.color
    color: ColorRenderbuffer | undefined;
    // 783 obf: bootstrap.bd.depth
    depth: DepthRenderbuffer | undefined;
    // 783 obf: bootstrap.bd._ouq
    framebufferID: WebGLFramebuffer | null | undefined;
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

    // 783 obf: bootstrap.bd.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159?: { gl: WebGLRenderingContext | null };
        // 783 obf: bootstrap.color
        color?: unknown;
        // 783 obf: bootstrap.depth
        depth?: unknown;
        // 783 obf: bootstrap.width
        width?: number;
        // 783 obf: bootstrap.height
        height?: number;
        // 783 obf: bootstrap._efk
        floatTexels?: boolean;
        // 783 obf: bootstrap._efo
        field_1473?: unknown;
        // 783 obf: bootstrap._lts
        field_1474: boolean;
        // 783 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 783 obf: bootstrap._ltt
        field_1468?: boolean;
        // 783 obf: bootstrap._ltu
        field_1469?: boolean;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_63
        );
    }

    // 783 obf: bootstrap.bd._bg
    method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159?: { gl: WebGLRenderingContext | null };
        // 783 obf: bootstrap.color
        color?: unknown;
        // 783 obf: bootstrap.depth
        depth?: unknown;
        // 783 obf: bootstrap.width
        width?: number;
        // 783 obf: bootstrap.height
        height?: number;
        // 783 obf: bootstrap._efk
        floatTexels?: boolean;
        // 783 obf: bootstrap._efo
        field_1473?: unknown;
        // 783 obf: bootstrap._lts
        field_1474: boolean;
        // 783 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 783 obf: bootstrap._ltt
        field_1468?: boolean;
        // 783 obf: bootstrap._ltu
        field_1469?: boolean;
    }): void {
        if (arg0.field_159 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_159 = arg0.field_159;
            this.gl = this.field_159.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('1565 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('1566 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1567 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('1568 ');
                }
            }

            this.method_1479();
        } else if (arg0.field_159 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_159 = arg0.field_159;
            this.gl = this.field_159.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.field_1473 !== undefined) {
                this.color = arg0.field_1473 as ColorRenderbuffer | undefined;
                this.color!.method_65();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1569 ');
                }
            } else if (arg0.field_1474) {
                this.color = new (
                    ColorRenderbuffer as (new (arg0: {
                        field_159: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        width: number;
                        height: number;
                    }) => ColorRenderbuffer) &
                        typeof ColorRenderbuffer
                )({
                    field_159: this.field_159,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.method_65();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.field_1473 as DepthRenderbuffer | undefined;
                this.depth!.method_65();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('1570 ');
                }
            } else if (arg0.field_1468 || arg0.field_1469) {
                let var1 = false;
                if (arg0.field_1468 !== undefined) {
                    var1 = arg0.field_1468;
                }
                let var2 = false;
                if (arg0.field_1469 !== undefined) {
                    var2 = arg0.field_1469;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_159: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        field_1468: boolean;
                        field_1469: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_159: this.field_159,
                    floatTexels: arg0.floatTexels,
                    field_1468: var1,
                    field_1469: var2,
                    width: arg0.width,
                    height: arg0.height
                });
                this.depth.method_65();
            }

            this.method_1479();
            if (this.color !== undefined) {
                this.color.method_66();
            }
            if (this.depth !== undefined) {
                this.depth.method_66();
            }
        } else {
            throw new Error('1571 ');
        }
    }

    // 783 obf: bootstrap.bd._oup
    method_1479(arg0?: unknown): void {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.method_1474();
        }
        if (this.depth !== undefined) {
            this.depth.method_1474();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    // 783 obf: bootstrap.bd._it
    method_68(): void {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.method_1475();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.method_1475();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    // 783 obf: bootstrap.bd._ege
    method_52(): number {
        return 0;
    }

    // 783 obf: bootstrap.bd._efr
    getWidth(): number {
        return this.width;
    }

    // 783 obf: bootstrap.bd._eft
    getHeight(): number {
        return this.height;
    }

    // 783 obf: bootstrap.bd._ous
    method_905(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 783 obf: bootstrap.bd._ouu
    method_1480(): boolean {
        if (this.color !== undefined) {
            return this.color.method_181();
        }
        return false;
    }

    // 783 obf: bootstrap.bd._ouv
    method_1481(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 783 obf: bootstrap.bd._efv
    method_718(): Texture2D | undefined {
        return this.color?.method_718();
    }

    // 783 obf: bootstrap.bd._ouw
    method_804(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.method_1478 as ((arg0_2: typeof arg0) => void) & typeof this.color.method_1478)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ field_1473: arg0 });
            this.color.method_65();
            this.color.method_1474();
            arg0.method_65();
        }
    }

    // 783 obf: bootstrap.bd._ouy
    method_1482(): void {
        if (this.color !== undefined) {
            this.color.method_1477();
        }
    }

    // 783 obf: bootstrap.bd._ouz
    method_1483(arg0: {
        // 783 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.method_1475();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.method_1474();
            }
        }
    }

    // 783 obf: bootstrap.bd._ova
    method_1484(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 783 obf: bootstrap.bd._lyq
    method_957(): Texture2D | undefined {
        return this.depth?.method_957();
    }

    // 783 obf: bootstrap.bd._ovb
    method_1485(arg0: {
        // 783 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.method_1475();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.method_1474();
            }
        }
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
