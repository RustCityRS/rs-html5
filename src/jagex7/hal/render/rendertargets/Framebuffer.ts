import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 855 obf: bootstrap.ue
export class Framebuffer {
    // 855 obf: bootstrap.ue._bnk
    field_1042: unknown;
    // 855 obf: bootstrap.ue._bi
    field_129!: { gl: WebGLRenderingContext | null };
    // 855 obf: bootstrap.ue.gl
    gl!: WebGLRenderingContext;
    // 855 obf: bootstrap.ue.width
    width!: number;
    // 855 obf: bootstrap.ue.height
    height!: number;
    // 855 obf: bootstrap.ue.color
    color: ColorRenderbuffer | undefined;
    // 855 obf: bootstrap.ue.depth
    depth: DepthRenderbuffer | undefined;
    // 855 obf: bootstrap.ue._prv
    framebufferID: WebGLFramebuffer | null | undefined;
    // 855 obf: bootstrap.bhq._etz
    method_86!: typeof RenderResource.prototype.method_86;
    // 855 obf: bootstrap.bhq._fuk
    method_89!: typeof RenderResource.prototype.method_89;
    // 855 obf: bootstrap.bhq._kfo
    method_90!: typeof RenderResource.prototype.method_90;
    // 855 obf: bootstrap.bhq._kfp
    method_91!: typeof RenderResource.prototype.method_91;
    // 855 obf: bootstrap.bhq._kfr
    method_92!: typeof RenderResource.prototype.method_92;
    // 855 obf: bootstrap.bhq._boa
    method_87!: typeof RenderResource.prototype.method_87;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126!: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127!: number;
    // 855 obf: bootstrap.bhq._kfn
    field_128!: boolean;

    // 855 obf: bootstrap.ue.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129?: { gl: WebGLRenderingContext | null };
        // 855 obf: bootstrap.color
        color?: unknown;
        // 855 obf: bootstrap.depth
        depth?: unknown;
        // 855 obf: bootstrap.width
        width?: number;
        // 855 obf: bootstrap.height
        height?: number;
        // 855 obf: bootstrap._ehl
        floatTexels?: boolean;
        // 855 obf: bootstrap._ehn
        field_1054?: unknown;
        // 855 obf: bootstrap._mji
        field_1055: boolean;
        // 855 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 855 obf: bootstrap._mjk
        field_1049?: boolean;
        // 855 obf: bootstrap._mjm
        field_1050?: boolean;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_116
        );
    }

    // 855 obf: bootstrap.ue._bg
    method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129?: { gl: WebGLRenderingContext | null };
        // 855 obf: bootstrap.color
        color?: unknown;
        // 855 obf: bootstrap.depth
        depth?: unknown;
        // 855 obf: bootstrap.width
        width?: number;
        // 855 obf: bootstrap.height
        height?: number;
        // 855 obf: bootstrap._ehl
        floatTexels?: boolean;
        // 855 obf: bootstrap._ehn
        field_1054?: unknown;
        // 855 obf: bootstrap._mji
        field_1055: boolean;
        // 855 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 855 obf: bootstrap._mjk
        field_1049?: boolean;
        // 855 obf: bootstrap._mjm
        field_1050?: boolean;
    }): void {
        if (arg0.field_129 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_129 = arg0.field_129;
            this.gl = this.field_129.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('1474 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('1475 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1476 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('1477 ');
                }
            }

            this.method_1011();
        } else if (arg0.field_129 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_129 = arg0.field_129;
            this.gl = this.field_129.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.field_1054 !== undefined) {
                this.color = arg0.field_1054 as ColorRenderbuffer | undefined;
                this.color!.method_90();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1478 ');
                }
            } else if (arg0.field_1055) {
                this.color = new (
                    ColorRenderbuffer as (new (arg0: {
                        field_129: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        width: number;
                        height: number;
                    }) => ColorRenderbuffer) &
                        typeof ColorRenderbuffer
                )({
                    field_129: this.field_129,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.method_90();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.field_1054 as DepthRenderbuffer | undefined;
                this.depth!.method_90();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('1479 ');
                }
            } else if (arg0.field_1049 || arg0.field_1050) {
                let var1 = false;
                if (arg0.field_1049 !== undefined) {
                    var1 = arg0.field_1049;
                }
                let var2 = false;
                if (arg0.field_1050 !== undefined) {
                    var2 = arg0.field_1050;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_129: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        field_1049: boolean;
                        field_1050: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_129: this.field_129,
                    floatTexels: arg0.floatTexels,
                    field_1049: var1,
                    field_1050: var2,
                    width: arg0.width,
                    height: arg0.height
                });
                this.depth.method_90();
            }

            this.method_1011();
            if (this.color !== undefined) {
                this.color.method_91();
            }
            if (this.depth !== undefined) {
                this.depth.method_91();
            }
        } else {
            throw new Error('1480 ');
        }
    }

    // 855 obf: bootstrap.ue._prt
    method_1011(arg0?: unknown): void {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.method_1006();
        }
        if (this.depth !== undefined) {
            this.depth.method_1006();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    // 855 obf: bootstrap.ue._jd
    method_93(): void {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.method_1007();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.method_1007();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    // 855 obf: bootstrap.ue._eib
    method_88(): number {
        return 0;
    }

    // 855 obf: bootstrap.ue._ehq
    getWidth(): number {
        return this.width;
    }

    // 855 obf: bootstrap.ue._ehs
    getHeight(): number {
        return this.height;
    }

    // 855 obf: bootstrap.ue._prx
    method_202(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 855 obf: bootstrap.ue._pry
    method_1012(): boolean {
        if (this.color !== undefined) {
            return this.color.method_102();
        }
        return false;
    }

    // 855 obf: bootstrap.ue._psa
    method_1013(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 855 obf: bootstrap.ue._eht
    method_428(): Texture2D | undefined {
        return this.color?.method_428();
    }

    // 855 obf: bootstrap.ue._psb
    method_181(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.method_1010 as ((arg0_2: typeof arg0) => void) & typeof this.color.method_1010)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ field_1054: arg0 });
            this.color.method_90();
            this.color.method_1006();
            arg0.method_90();
        }
    }

    // 855 obf: bootstrap.ue._psd
    method_1014(): void {
        if (this.color !== undefined) {
            this.color.method_1009();
        }
    }

    // 855 obf: bootstrap.ue._psf
    method_1015(arg0: {
        // 855 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.method_1007();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.method_1006();
            }
        }
    }

    // 855 obf: bootstrap.ue._psh
    method_1016(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 855 obf: bootstrap.ue._mnt
    method_512(): Texture2D | undefined {
        return this.depth?.method_512();
    }

    // 855 obf: bootstrap.ue._psi
    method_1017(arg0: {
        // 855 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.method_1007();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.method_1006();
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
