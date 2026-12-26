import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 780 obf: bootstrap.bjh
export class Framebuffer {
    // 780 obf: bootstrap.bjh._bnp
    field_1145: unknown;
    // 780 obf: bootstrap.bjh._bk
    field_266!: { gl: WebGLRenderingContext | null };
    // 780 obf: bootstrap.bjh.gl
    gl!: WebGLRenderingContext;
    // 780 obf: bootstrap.bjh.width
    width!: number;
    // 780 obf: bootstrap.bjh.height
    height!: number;
    // 780 obf: bootstrap.bjh.color
    color: ColorRenderbuffer | undefined;
    // 780 obf: bootstrap.bjh.depth
    depth: DepthRenderbuffer | undefined;
    // 780 obf: bootstrap.bjh._ovh
    framebufferID: WebGLFramebuffer | null | undefined;
    // 780 obf: bootstrap.bzj._ess
    method_601!: typeof RenderResource.prototype.method_601;
    // 780 obf: bootstrap.bzj._fql
    method_604!: typeof RenderResource.prototype.method_604;
    // 780 obf: bootstrap.bzj._juh
    method_574!: typeof RenderResource.prototype.method_574;
    // 780 obf: bootstrap.bzj._juj
    method_582!: typeof RenderResource.prototype.method_582;
    // 780 obf: bootstrap.bzj._juk
    method_606!: typeof RenderResource.prototype.method_606;
    // 780 obf: bootstrap.bzj._bof
    method_602!: typeof RenderResource.prototype.method_602;
    // 780 obf: bootstrap.bzj._jub
    field_853: number | undefined;
    // 780 obf: bootstrap.bzj._jud
    field_854!: number;
    // 780 obf: bootstrap.bzj._fpm
    field_855!: number;
    // 780 obf: bootstrap.bzj._juf
    field_856!: boolean;

    // 780 obf: bootstrap.bjh.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266?: { gl: WebGLRenderingContext | null };
        // 780 obf: bootstrap.color
        color?: unknown;
        // 780 obf: bootstrap.depth
        depth?: unknown;
        // 780 obf: bootstrap.width
        width?: number;
        // 780 obf: bootstrap.height
        height?: number;
        // 780 obf: bootstrap._efz
        floatTexels?: boolean;
        // 780 obf: bootstrap._egb
        field_1210?: unknown;
        // 780 obf: bootstrap._lud
        field_1251: boolean;
        // 780 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 780 obf: bootstrap._lue
        field_1211?: boolean;
        // 780 obf: bootstrap._lug
        field_1212?: boolean;
    }) {
        this.method_7(arg0);
        (BrowserRuntime.method_16 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_837
        );
    }

    // 780 obf: bootstrap.bjh._bi
    method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266?: { gl: WebGLRenderingContext | null };
        // 780 obf: bootstrap.color
        color?: unknown;
        // 780 obf: bootstrap.depth
        depth?: unknown;
        // 780 obf: bootstrap.width
        width?: number;
        // 780 obf: bootstrap.height
        height?: number;
        // 780 obf: bootstrap._efz
        floatTexels?: boolean;
        // 780 obf: bootstrap._egb
        field_1210?: unknown;
        // 780 obf: bootstrap._lud
        field_1251: boolean;
        // 780 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 780 obf: bootstrap._lue
        field_1211?: boolean;
        // 780 obf: bootstrap._lug
        field_1212?: boolean;
    }): void {
        if (arg0.field_266 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_266 = arg0.field_266;
            this.gl = this.field_266.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('1281 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('1282 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1283 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('1284 ');
                }
            }

            this.method_1254();
        } else if (arg0.field_266 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_266 = arg0.field_266;
            this.gl = this.field_266.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.field_1210 !== undefined) {
                this.color = arg0.field_1210 as ColorRenderbuffer | undefined;
                this.color!.method_574();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1285 ');
                }
            } else if (arg0.field_1251) {
                this.color = new (
                    ColorRenderbuffer as (new (arg0: {
                        field_266: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        width: number;
                        height: number;
                    }) => ColorRenderbuffer) &
                        typeof ColorRenderbuffer
                )({
                    field_266: this.field_266,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.method_574();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.field_1210 as DepthRenderbuffer | undefined;
                this.depth!.method_574();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('1286 ');
                }
            } else if (arg0.field_1211 || arg0.field_1212) {
                let var1 = false;
                if (arg0.field_1211 !== undefined) {
                    var1 = arg0.field_1211;
                }
                let var2 = false;
                if (arg0.field_1212 !== undefined) {
                    var2 = arg0.field_1212;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_266: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        field_1211: boolean;
                        field_1212: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_266: this.field_266,
                    floatTexels: arg0.floatTexels,
                    field_1211: var1,
                    field_1212: var2,
                    width: arg0.width,
                    height: arg0.height
                });
                this.depth.method_574();
            }

            this.method_1254();
            if (this.color !== undefined) {
                this.color.method_582();
            }
            if (this.depth !== undefined) {
                this.depth.method_582();
            }
        } else {
            throw new Error('1287 ');
        }
    }

    // 780 obf: bootstrap.bjh._ovg
    method_1254(arg0?: unknown): void {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.method_1209();
        }
        if (this.depth !== undefined) {
            this.depth.method_1209();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    // 780 obf: bootstrap.bjh._iq
    method_607(): void {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.method_1210();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.method_1210();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    // 780 obf: bootstrap.bjh._egq
    method_603(): number {
        return 0;
    }

    // 780 obf: bootstrap.bjh._ege
    getWidth(): number {
        return this.width;
    }

    // 780 obf: bootstrap.bjh._egg
    getHeight(): number {
        return this.height;
    }

    // 780 obf: bootstrap.bjh._ovi
    method_916(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 780 obf: bootstrap.bjh._ovj
    method_1255(): boolean {
        if (this.color !== undefined) {
            return this.color.method_614();
        }
        return false;
    }

    // 780 obf: bootstrap.bjh._ovk
    method_1256(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 780 obf: bootstrap.bjh._egh
    method_575(): Texture2D | undefined {
        return this.color?.method_575();
    }

    // 780 obf: bootstrap.bjh._ovl
    method_746(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.method_1213 as ((arg0_2: typeof arg0) => void) & typeof this.color.method_1213)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ field_1210: arg0 });
            this.color.method_574();
            this.color.method_1209();
            arg0.method_574();
        }
    }

    // 780 obf: bootstrap.bjh._ovn
    method_1257(): void {
        if (this.color !== undefined) {
            this.color.method_1212();
        }
    }

    // 780 obf: bootstrap.bjh._ovp
    method_1258(arg0: {
        // 780 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.method_1210();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.method_1209();
            }
        }
    }

    // 780 obf: bootstrap.bjh._ovr
    method_1259(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 780 obf: bootstrap.bjh._lzk
    method_629(): Texture2D | undefined {
        return this.depth?.method_629();
    }

    // 780 obf: bootstrap.bjh._ovs
    method_1260(arg0: {
        // 780 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.method_1210();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.method_1209();
            }
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
