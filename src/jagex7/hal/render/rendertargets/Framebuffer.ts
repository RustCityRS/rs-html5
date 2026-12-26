import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 854 obf: bootstrap.bqn
export class Framebuffer {
    // 854 obf: bootstrap.bqn._bns
    field_924: unknown;
    // 854 obf: bootstrap.bqn._bi
    field_261!: { gl: WebGLRenderingContext | null };
    // 854 obf: bootstrap.bqn.gl
    gl!: WebGLRenderingContext;
    // 854 obf: bootstrap.bqn.width
    width!: number;
    // 854 obf: bootstrap.bqn.height
    height!: number;
    // 854 obf: bootstrap.bqn.color
    color: ColorRenderbuffer | undefined;
    // 854 obf: bootstrap.bqn.depth
    depth: DepthRenderbuffer | undefined;
    // 854 obf: bootstrap.bqn._pqz
    framebufferID: WebGLFramebuffer | null | undefined;
    // 854 obf: bootstrap.fw._evd
    method_297!: typeof RenderResource.prototype.method_297;
    // 854 obf: bootstrap.fw._fui
    method_300!: typeof RenderResource.prototype.method_300;
    // 854 obf: bootstrap.fw._kfe
    method_129!: typeof RenderResource.prototype.method_129;
    // 854 obf: bootstrap.fw._kfg
    method_128!: typeof RenderResource.prototype.method_128;
    // 854 obf: bootstrap.fw._kfh
    method_301!: typeof RenderResource.prototype.method_301;
    // 854 obf: bootstrap.fw._boi
    method_298!: typeof RenderResource.prototype.method_298;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434!: number;
    // 854 obf: bootstrap.fw._ftn
    field_435!: number;
    // 854 obf: bootstrap.fw._kfd
    field_436!: boolean;

    // 854 obf: bootstrap.bqn.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261?: { gl: WebGLRenderingContext | null };
        // 854 obf: bootstrap.color
        color?: unknown;
        // 854 obf: bootstrap.depth
        depth?: unknown;
        // 854 obf: bootstrap.width
        width?: number;
        // 854 obf: bootstrap.height
        height?: number;
        // 854 obf: bootstrap._eih
        floatTexels?: boolean;
        // 854 obf: bootstrap._eij
        field_1345?: unknown;
        // 854 obf: bootstrap._mjc
        field_1354: boolean;
        // 854 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 854 obf: bootstrap._mjd
        field_1349?: boolean;
        // 854 obf: bootstrap._mjf
        field_1350?: boolean;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_424
        );
    }

    // 854 obf: bootstrap.bqn._bg
    method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261?: { gl: WebGLRenderingContext | null };
        // 854 obf: bootstrap.color
        color?: unknown;
        // 854 obf: bootstrap.depth
        depth?: unknown;
        // 854 obf: bootstrap.width
        width?: number;
        // 854 obf: bootstrap.height
        height?: number;
        // 854 obf: bootstrap._eih
        floatTexels?: boolean;
        // 854 obf: bootstrap._eij
        field_1345?: unknown;
        // 854 obf: bootstrap._mjc
        field_1354: boolean;
        // 854 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 854 obf: bootstrap._mjd
        field_1349?: boolean;
        // 854 obf: bootstrap._mjf
        field_1350?: boolean;
    }): void {
        if (arg0.field_261 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_261 = arg0.field_261;
            this.gl = this.field_261.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('1683 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('1684 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1685 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('1686 ');
                }
            }

            this.method_1271();
        } else if (arg0.field_261 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_261 = arg0.field_261;
            this.gl = this.field_261.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.field_1345 !== undefined) {
                this.color = arg0.field_1345 as ColorRenderbuffer | undefined;
                this.color!.method_129();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1687 ');
                }
            } else if (arg0.field_1354) {
                this.color = new (
                    ColorRenderbuffer as (new (arg0: {
                        field_261: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        width: number;
                        height: number;
                    }) => ColorRenderbuffer) &
                        typeof ColorRenderbuffer
                )({
                    field_261: this.field_261,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.method_129();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.field_1345 as DepthRenderbuffer | undefined;
                this.depth!.method_129();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('1688 ');
                }
            } else if (arg0.field_1349 || arg0.field_1350) {
                let var1 = false;
                if (arg0.field_1349 !== undefined) {
                    var1 = arg0.field_1349;
                }
                let var2 = false;
                if (arg0.field_1350 !== undefined) {
                    var2 = arg0.field_1350;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_261: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        field_1349: boolean;
                        field_1350: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_261: this.field_261,
                    floatTexels: arg0.floatTexels,
                    field_1349: var1,
                    field_1350: var2,
                    width: arg0.width,
                    height: arg0.height
                });
                this.depth.method_129();
            }

            this.method_1271();
            if (this.color !== undefined) {
                this.color.method_128();
            }
            if (this.depth !== undefined) {
                this.depth.method_128();
            }
        } else {
            throw new Error('1689 ');
        }
    }

    // 854 obf: bootstrap.bqn._pqy
    method_1271(arg0?: unknown): void {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.method_1261();
        }
        if (this.depth !== undefined) {
            this.depth.method_1261();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    // 854 obf: bootstrap.bqn._jl
    method_302(): void {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.method_1262();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.method_1262();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    // 854 obf: bootstrap.bqn._eiz
    method_299(): number {
        return 0;
    }

    // 854 obf: bootstrap.bqn._eil
    getWidth(): number {
        return this.width;
    }

    // 854 obf: bootstrap.bqn._eim
    getHeight(): number {
        return this.height;
    }

    // 854 obf: bootstrap.bqn._pra
    method_570(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 854 obf: bootstrap.bqn._prc
    method_1272(): boolean {
        if (this.color !== undefined) {
            return this.color.method_312();
        }
        return false;
    }

    // 854 obf: bootstrap.bqn._pre
    method_1273(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 854 obf: bootstrap.bqn._eio
    method_322(): Texture2D | undefined {
        return this.color?.method_322();
    }

    // 854 obf: bootstrap.bqn._prg
    method_428(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.method_1265 as ((arg0_2: typeof arg0) => void) & typeof this.color.method_1265)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ field_1345: arg0 });
            this.color.method_129();
            this.color.method_1261();
            arg0.method_129();
        }
    }

    // 854 obf: bootstrap.bqn._prk
    method_1274(): void {
        if (this.color !== undefined) {
            this.color.method_1264();
        }
    }

    // 854 obf: bootstrap.bqn._prm
    method_1275(arg0: {
        // 854 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.method_1262();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.method_1261();
            }
        }
    }

    // 854 obf: bootstrap.bqn._pro
    method_1276(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 854 obf: bootstrap.bqn._mni
    method_625(): Texture2D | undefined {
        return this.depth?.method_625();
    }

    // 854 obf: bootstrap.bqn._prp
    method_1277(arg0: {
        // 854 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.method_1262();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.method_1261();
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
