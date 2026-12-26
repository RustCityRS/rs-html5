import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import type { Texture2D } from '../textures/Texture2D';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { ColorRenderbuffer } from './ColorRenderbuffer';
import { DepthRenderbuffer } from './DepthRenderbuffer';

// 789 obf: bootstrap.bsa
export class Framebuffer {
    // 789 obf: bootstrap.bsa._bne
    field_1086: unknown;
    // 789 obf: bootstrap.bsa._bj
    field_259!: { gl: WebGLRenderingContext | null };
    // 789 obf: bootstrap.bsa.gl
    gl!: WebGLRenderingContext;
    // 789 obf: bootstrap.bsa.width
    width!: number;
    // 789 obf: bootstrap.bsa.height
    height!: number;
    // 789 obf: bootstrap.bsa.color
    color: ColorRenderbuffer | undefined;
    // 789 obf: bootstrap.bsa.depth
    depth: DepthRenderbuffer | undefined;
    // 789 obf: bootstrap.bsa._pby
    framebufferID: WebGLFramebuffer | null | undefined;
    // 789 obf: bootstrap.bim._eun
    method_162!: typeof RenderResource.prototype.method_162;
    // 789 obf: bootstrap.bim._fsu
    method_165!: typeof RenderResource.prototype.method_165;
    // 789 obf: bootstrap.bim._jxe
    method_166!: typeof RenderResource.prototype.method_166;
    // 789 obf: bootstrap.bim._jxf
    method_167!: typeof RenderResource.prototype.method_167;
    // 789 obf: bootstrap.bim._jxh
    method_168!: typeof RenderResource.prototype.method_168;
    // 789 obf: bootstrap.bim._bnu
    method_163!: typeof RenderResource.prototype.method_163;
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234!: number;
    // 789 obf: bootstrap.bim._frx
    field_235!: number;
    // 789 obf: bootstrap.bim._jxc
    field_236!: boolean;

    // 789 obf: bootstrap.bsa.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259?: { gl: WebGLRenderingContext | null };
        // 789 obf: bootstrap.color
        color?: unknown;
        // 789 obf: bootstrap.depth
        depth?: unknown;
        // 789 obf: bootstrap.width
        width?: number;
        // 789 obf: bootstrap.height
        height?: number;
        // 789 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 789 obf: bootstrap._eic
        field_1328?: unknown;
        // 789 obf: bootstrap._lym
        field_1348: boolean;
        // 789 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 789 obf: bootstrap._lyn
        field_1343?: boolean;
        // 789 obf: bootstrap._lyo
        field_1344?: boolean;
    }) {
        this.method_27(arg0);
        (BrowserRuntime.method_36 as (arg0: Framebuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_224
        );
    }

    // 789 obf: bootstrap.bsa._bi
    method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259?: { gl: WebGLRenderingContext | null };
        // 789 obf: bootstrap.color
        color?: unknown;
        // 789 obf: bootstrap.depth
        depth?: unknown;
        // 789 obf: bootstrap.width
        width?: number;
        // 789 obf: bootstrap.height
        height?: number;
        // 789 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 789 obf: bootstrap._eic
        field_1328?: unknown;
        // 789 obf: bootstrap._lym
        field_1348: boolean;
        // 789 obf: bootstrap.reuseDepth
        reuseDepth?: unknown;
        // 789 obf: bootstrap._lyn
        field_1343?: boolean;
        // 789 obf: bootstrap._lyo
        field_1344?: boolean;
    }): void {
        if (arg0.field_259 !== undefined && (arg0.color !== undefined || arg0.depth !== undefined)) {
            this.field_259 = arg0.field_259;
            this.gl = this.field_259.gl!;
            this.color = arg0.color as ColorRenderbuffer | undefined;
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (arg0.width !== undefined && arg0.height !== undefined) {
                this.width = arg0.width;
                this.height = arg0.height;
                if (this.color !== undefined) {
                    if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                        throw new Error('1105 ');
                    }
                }
                if (this.depth !== undefined) {
                    if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                        throw new Error('1106 ');
                    }
                }
            } else if (this.depth !== undefined) {
                this.width = this.depth.getWidth();
                this.height = this.depth.getHeight();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1107 ');
                }
            } else if (this.color !== undefined) {
                this.width = this.color.getWidth();
                this.height = this.color.getHeight();
                if (this.depth !== undefined && ((this.depth as { getWidth: () => number }).getWidth() != this.width || (this.depth as { getHeight: () => number }).getHeight() != this.height)) {
                    throw new Error('1108 ');
                }
            }

            this.method_1311();
        } else if (arg0.field_259 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_259 = arg0.field_259;
            this.gl = this.field_259.gl!;
            this.width = arg0.width;
            this.height = arg0.height;
            if (arg0.field_1328 !== undefined) {
                this.color = arg0.field_1328 as ColorRenderbuffer | undefined;
                this.color!.method_166();
                if (this.color !== undefined && (this.color.getWidth() != this.width || this.color.getHeight() != this.height)) {
                    throw new Error('1109 ');
                }
            } else if (arg0.field_1348) {
                this.color = new (
                    ColorRenderbuffer as (new (arg0: {
                        field_259: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        width: number;
                        height: number;
                    }) => ColorRenderbuffer) &
                        typeof ColorRenderbuffer
                )({
                    field_259: this.field_259,
                    floatTexels: arg0.floatTexels,
                    width: arg0.width,
                    height: arg0.height
                });
                this.color.method_166();
            }

            if (arg0.reuseDepth !== undefined) {
                this.depth = arg0.field_1328 as DepthRenderbuffer | undefined;
                this.depth!.method_166();
                if (this.depth !== undefined && (this.depth.getWidth() != this.width || this.depth.getHeight() != this.height)) {
                    throw new Error('1110 ');
                }
            } else if (arg0.field_1343 || arg0.field_1344) {
                let var1 = false;
                if (arg0.field_1343 !== undefined) {
                    var1 = arg0.field_1343;
                }
                let var2 = false;
                if (arg0.field_1344 !== undefined) {
                    var2 = arg0.field_1344;
                }
                this.depth = new (
                    DepthRenderbuffer as (new (arg0: {
                        field_259: { gl: WebGLRenderingContext | null };
                        floatTexels: {} | null;
                        field_1343: boolean;
                        field_1344: boolean;
                        width: number;
                        height: number;
                    }) => DepthRenderbuffer) &
                        typeof DepthRenderbuffer
                )({
                    field_259: this.field_259,
                    floatTexels: arg0.floatTexels,
                    field_1343: var1,
                    field_1344: var2,
                    width: arg0.width,
                    height: arg0.height
                });
                this.depth.method_166();
            }

            this.method_1311();
            if (this.color !== undefined) {
                this.color.method_167();
            }
            if (this.depth !== undefined) {
                this.depth.method_167();
            }
        } else {
            throw new Error('1111 ');
        }
    }

    // 789 obf: bootstrap.bsa._pbw
    method_1311(arg0?: unknown): void {
        this.framebufferID = this.gl.createFramebuffer();
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
        if (this.color !== undefined) {
            this.color.method_1305();
        }
        if (this.depth !== undefined) {
            this.depth.method_1305();
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }

    // 789 obf: bootstrap.bsa._jc
    method_135(): void {
        if (this.framebufferID !== undefined) {
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebufferID);
            if (this.color !== undefined) {
                this.color.method_1306();
                this.color = undefined;
            }
            if (this.depth !== undefined) {
                this.depth.method_1306();
                this.depth = undefined;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.deleteFramebuffer(this.framebufferID);
            this.framebufferID = undefined;
        }
    }

    // 789 obf: bootstrap.bsa._eiq
    method_164(): number {
        return 0;
    }

    // 789 obf: bootstrap.bsa._eif
    getWidth(): number {
        return this.width;
    }

    // 789 obf: bootstrap.bsa._eih
    getHeight(): number {
        return this.height;
    }

    // 789 obf: bootstrap.bsa._pca
    method_247(): WebGLFramebuffer | null | undefined {
        return this.framebufferID;
    }

    // 789 obf: bootstrap.bsa._pcc
    method_1312(): boolean {
        if (this.color !== undefined) {
            return this.color.method_179();
        }
        return false;
    }

    // 789 obf: bootstrap.bsa._pcd
    method_1313(): ColorRenderbuffer | undefined {
        return this.color;
    }

    // 789 obf: bootstrap.bsa._eii
    method_518(): Texture2D | undefined {
        return this.color?.method_518();
    }

    // 789 obf: bootstrap.bsa._pce
    method_189(arg0?: Texture2D): void {
        if (this.color !== undefined) {
            (this.color.method_1309 as ((arg0_2: typeof arg0) => void) & typeof this.color.method_1309)(arg0);
        } else if (arg0 !== undefined) {
            this.color = new ColorRenderbuffer({ field_1328: arg0 });
            this.color.method_166();
            this.color.method_1305();
            arg0.method_166();
        }
    }

    // 789 obf: bootstrap.bsa._pcg
    method_1314(): void {
        if (this.color !== undefined) {
            this.color.method_1308();
        }
    }

    // 789 obf: bootstrap.bsa._pci
    method_1315(arg0: {
        // 789 obf: bootstrap.color
        color: unknown;
    }): void {
        if (this.color !== arg0.color) {
            if (this.color !== undefined) {
                this.color.method_1306();
            }
            this.color = arg0.color as ColorRenderbuffer | undefined;
            if (this.color !== undefined) {
                this.color.method_1305();
            }
        }
    }

    // 789 obf: bootstrap.bsa._pck
    method_1316(): DepthRenderbuffer | undefined {
        return this.depth;
    }

    // 789 obf: bootstrap.bsa._mdr
    method_591(): Texture2D | undefined {
        return this.depth?.method_591();
    }

    // 789 obf: bootstrap.bsa._pcl
    method_1317(arg0: {
        // 789 obf: bootstrap.depth
        depth: unknown;
    }): void {
        if (this.depth !== arg0.depth) {
            if (this.depth !== undefined) {
                this.depth.method_1306();
            }
            this.depth = arg0.depth as DepthRenderbuffer | undefined;
            if (this.depth !== undefined) {
                this.depth.method_1305();
            }
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
