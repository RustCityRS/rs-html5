import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 831 obf: bootstrap.bfq
export class Framebuffer {
    // 831 obf: bootstrap.bfq._bom
    field_1128: unknown;
    // 831 obf: bootstrap.bfq._bh
    field_936!: { gl: WebGLRenderingContext | null };
    // 831 obf: bootstrap.bfq.gl
    gl!: WebGLRenderingContext;
    // 831 obf: bootstrap.bfq.width
    width!: number;
    // 831 obf: bootstrap.bfq.height
    height!: number;
    // 831 obf: bootstrap.bfq.color
    color: ColorRenderbuffer | undefined;
    // 831 obf: bootstrap.bfq.depth
    depth: DepthRenderbuffer | undefined;
    // 831 obf: bootstrap.bfq._pqp
    framebufferID: WebGLFramebuffer | null | undefined;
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

    // 831 obf: bootstrap.bfq.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936?: { gl: WebGLRenderingContext | null };
        // 831 obf: bootstrap.color
        color?: unknown;
        // 831 obf: bootstrap.depth
        depth?: unknown;
        // 831 obf: bootstrap.width
        width?: number;
        // 831 obf: bootstrap.height
        height?: number;
        // 831 obf: bootstrap._ekw
        floatTexels?: boolean;
        // 831 obf: bootstrap._ela
        field_1127?: unknown;
        // 831 obf: bootstrap._mkj
        field_1134: boolean;
        // 831 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 831 obf: bootstrap._mkk
        field_1129?: boolean;
        // 831 obf: bootstrap._mkm
        field_1130?: boolean;
    }) {
        this.method_21(arg0);
        (BrowserRuntime.method_36 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_863
        );
    }

    // 831 obf: bootstrap.bfq._bg
    method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936?: { gl: WebGLRenderingContext | null };
        // 831 obf: bootstrap.color
        color?: unknown;
        // 831 obf: bootstrap.depth
        depth?: unknown;
        // 831 obf: bootstrap.width
        width?: number;
        // 831 obf: bootstrap.height
        height?: number;
        // 831 obf: bootstrap._ekw
        floatTexels?: boolean;
        // 831 obf: bootstrap._ela
        field_1127?: unknown;
        // 831 obf: bootstrap._mkj
        field_1134: boolean;
        // 831 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 831 obf: bootstrap._mkk
        field_1129?: boolean;
        // 831 obf: bootstrap._mkm
        field_1130?: boolean;
    }): void {
        if (arg0.field_936 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_936 = arg0.field_936;
            this.gl = this.field_936.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('678 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('679 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('680 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('681 ');
                }
            }

            this.method_618();
        } else if (arg0.field_936 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_936 = arg0.field_936;
            this.gl = this.field_936.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.field_1127 !== undefined) {
                this.color = arg0.field_1127 as ColorRenderbuffer | undefined;
                this.color!.method_417();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('682 ');
                }
            } else if (arg0.field_1134) {
                this.color = new ColorRenderbuffer({
                    field_936: this.field_936,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.method_417();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.field_1127 as DepthRenderbuffer | undefined;
                this.depth!.method_417();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('683 ');
                }
            } else if (arg0.field_1129 || arg0.field_1130) {
                let var1 = false;
                if (arg0.field_1129 !== undefined) {
                    var1 = arg0.field_1129;
                }
                let var2 = false;
                if (arg0.field_1130 !== undefined) {
                    var2 = arg0.field_1130;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_936: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        field_1129: boolean;
                        field_1130: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_936: this.field_936,
                    floatTexels: arg0.floatTexels,
                    field_1129: var1,
                    field_1130: var2,
                    width: arg0.width,
                    height: arg0.height
                });
                this.depth.method_417();
            }

            this.method_618();
            if (this.color !== undefined) {
                this.color.method_418();
            }
            if (this.depth !== undefined) {
                this.depth.method_418();
            }
        } else {
            throw new Error('684 ');
        }
    }

    // 831 obf: bootstrap.bfq._pqo
    method_618(arg0?: unknown): void {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.method_612();
        }
        if (this.depth !== undefined) {
            this.depth.method_612();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    // 831 obf: bootstrap.bfq._je
    method_420(): void {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.method_613();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.method_613();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    // 831 obf: bootstrap.bfq._elq
    method_180(): number {
        return 0;
    }

    // 831 obf: bootstrap.bfq._eld
    getWidth(): number {
        return this.width;
    }

    // 831 obf: bootstrap.bfq._ele
    getHeight(): number {
        return this.height;
    }

    // 831 obf: bootstrap.bfq._pqq
    method_619(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 831 obf: bootstrap.bfq._pqr
    method_620(): unknown {
        if (this.color !== undefined) {
            return this.color.method_443();
        }
        return false;
    }

    // 831 obf: bootstrap.bfq._pqt
    method_621(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 831 obf: bootstrap.bfq._elg
    method_451(): Texture2D | undefined {
        return this.color?.method_451();
    }

    // 831 obf: bootstrap.bfq._pqv
    method_622(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.method_616 as ((arg0_2: typeof arg0) => void) & typeof this.color.method_616)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ field_1127: arg0 });
            this.color.method_417();
            this.color.method_612();
            arg0.method_417();
        }
    }

    // 831 obf: bootstrap.bfq._pqw
    method_623(): void {
        if (this.color !== undefined) {
            this.color.method_615();
        }
    }

    // 831 obf: bootstrap.bfq._pqx
    method_624(arg0: {
        // 831 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.method_613();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.method_612();
            }
        }
    }

    // 831 obf: bootstrap.bfq._pqz
    method_625(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 831 obf: bootstrap.bfq._mov
    method_520(): Texture2D | undefined {
        return this.depth?.method_520();
    }

    // 831 obf: bootstrap.bfq._prb
    method_626(arg0: {
        // 831 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.method_613();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.method_612();
            }
        }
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
