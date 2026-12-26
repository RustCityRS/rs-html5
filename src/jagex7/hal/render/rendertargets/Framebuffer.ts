import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 822 obf: bootstrap.kr
export class Framebuffer {
    // 822 obf: bootstrap.kr._bnk
    field_994: unknown;
    // 822 obf: bootstrap.kr._bi
    field_236!: { gl: WebGLRenderingContext | null };
    // 822 obf: bootstrap.kr.gl
    gl!: WebGLRenderingContext;
    // 822 obf: bootstrap.kr.width
    width!: number;
    // 822 obf: bootstrap.kr.height
    height!: number;
    // 822 obf: bootstrap.kr.color
    color: ColorRenderbuffer | undefined;
    // 822 obf: bootstrap.kr.depth
    depth: DepthRenderbuffer | undefined;
    // 822 obf: bootstrap.kr._pjp
    framebufferID: WebGLFramebuffer | null | undefined;
    // 822 obf: bootstrap.bud._exp
    method_126!: typeof RenderResource.prototype.method_126;
    // 822 obf: bootstrap.bud._fwc
    method_129!: typeof RenderResource.prototype.method_129;
    // 822 obf: bootstrap.bud._kbw
    method_155!: typeof RenderResource.prototype.method_155;
    // 822 obf: bootstrap.bud._kby
    method_156!: typeof RenderResource.prototype.method_156;
    // 822 obf: bootstrap.bud._kbz
    method_157!: typeof RenderResource.prototype.method_157;
    // 822 obf: bootstrap.bud._bny
    method_127!: typeof RenderResource.prototype.method_127;
    // 822 obf: bootstrap.bud._kbr
    field_232: number | undefined;
    // 822 obf: bootstrap.bud._kbt
    field_233!: number;
    // 822 obf: bootstrap.bud._fvf
    field_234!: number;
    // 822 obf: bootstrap.bud._kbu
    field_235!: boolean;

    // 822 obf: bootstrap.kr.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236?: { gl: WebGLRenderingContext | null };
        // 822 obf: bootstrap.color
        color?: unknown;
        // 822 obf: bootstrap.depth
        depth?: unknown;
        // 822 obf: bootstrap.width
        width?: number;
        // 822 obf: bootstrap.height
        height?: number;
        // 822 obf: bootstrap._ekm
        floatTexels?: boolean;
        // 822 obf: bootstrap._ekq
        field_1264?: unknown;
        // 822 obf: bootstrap._med
        field_1265: boolean;
        // 822 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 822 obf: bootstrap._mee
        field_1259?: boolean;
        // 822 obf: bootstrap._meg
        field_1260?: boolean;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_162
        );
    }

    // 822 obf: bootstrap.kr._bg
    method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236?: { gl: WebGLRenderingContext | null };
        // 822 obf: bootstrap.color
        color?: unknown;
        // 822 obf: bootstrap.depth
        depth?: unknown;
        // 822 obf: bootstrap.width
        width?: number;
        // 822 obf: bootstrap.height
        height?: number;
        // 822 obf: bootstrap._ekm
        floatTexels?: boolean;
        // 822 obf: bootstrap._ekq
        field_1264?: unknown;
        // 822 obf: bootstrap._med
        field_1265: boolean;
        // 822 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 822 obf: bootstrap._mee
        field_1259?: boolean;
        // 822 obf: bootstrap._meg
        field_1260?: boolean;
    }): void {
        if (arg0.field_236 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_236 = arg0.field_236;
            this.gl = this.field_236.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('1415 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('1416 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1417 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('1418 ');
                }
            }

            this.method_1227();
        } else if (arg0.field_236 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_236 = arg0.field_236;
            this.gl = this.field_236.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.field_1264 !== undefined) {
                this.color = arg0.field_1264 as ColorRenderbuffer | undefined;
                this.color!.method_155();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1419 ');
                }
            } else if (arg0.field_1265) {
                this.color = new (
                    ColorRenderbuffer as (new (arg0: {
                        field_236: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        width: number;
                        height: number;
                    }) => ColorRenderbuffer) &
                        typeof ColorRenderbuffer
                )({
                    field_236: this.field_236,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.method_155();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.field_1264 as DepthRenderbuffer | undefined;
                this.depth!.method_155();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('1420 ');
                }
            } else if (arg0.field_1259 || arg0.field_1260) {
                let var1 = false;
                if (arg0.field_1259 !== undefined) {
                    var1 = arg0.field_1259;
                }
                let var2 = false;
                if (arg0.field_1260 !== undefined) {
                    var2 = arg0.field_1260;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_236: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        field_1259: boolean;
                        field_1260: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_236: this.field_236,
                    floatTexels: arg0.floatTexels,
                    field_1259: var1,
                    field_1260: var2,
                    width: arg0.width,
                    height: arg0.height
                });
                this.depth.method_155();
            }

            this.method_1227();
            if (this.color !== undefined) {
                this.color.method_156();
            }
            if (this.depth !== undefined) {
                this.depth.method_156();
            }
        } else {
            throw new Error('1421 ');
        }
    }

    // 822 obf: bootstrap.kr._pjo
    method_1227(arg0?: unknown): void {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.method_1222();
        }
        if (this.depth !== undefined) {
            this.depth.method_1222();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    // 822 obf: bootstrap.kr._jk
    method_150(): void {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.method_1223();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.method_1223();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    // 822 obf: bootstrap.kr._elj
    method_128(): number {
        return 0;
    }

    // 822 obf: bootstrap.kr._eku
    getWidth(): number {
        return this.width;
    }

    // 822 obf: bootstrap.kr._ekw
    getHeight(): number {
        return this.height;
    }

    // 822 obf: bootstrap.kr._pjq
    method_553(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 822 obf: bootstrap.kr._pjs
    method_1228(): boolean {
        if (this.color !== undefined) {
            return this.color.method_166();
        }
        return false;
    }

    // 822 obf: bootstrap.kr._pjt
    method_1229(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 822 obf: bootstrap.kr._eky
    method_379(): Texture2D | undefined {
        return this.color?.method_379();
    }

    // 822 obf: bootstrap.kr._pjv
    method_174(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.method_1226 as ((arg0_2: typeof arg0) => void) & typeof this.color.method_1226)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ field_1264: arg0 });
            this.color.method_155();
            this.color.method_1222();
            arg0.method_155();
        }
    }

    // 822 obf: bootstrap.kr._pjw
    method_1230(): void {
        if (this.color !== undefined) {
            this.color.method_1225();
        }
    }

    // 822 obf: bootstrap.kr._pjx
    method_1231(arg0: {
        // 822 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.method_1223();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.method_1222();
            }
        }
    }

    // 822 obf: bootstrap.kr._pjy
    method_1232(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 822 obf: bootstrap.kr._miu
    method_413(): Texture2D | undefined {
        return this.depth?.method_413();
    }

    // 822 obf: bootstrap.kr._pjz
    method_1233(arg0: {
        // 822 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.method_1223();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.method_1222();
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
