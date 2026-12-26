import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 858 obf: bootstrap.bet
export class ColorRenderbuffer {
    // 858 obf: bootstrap.bet._boe
    field_563: unknown;
    // 858 obf: bootstrap.bet._bg
    field_33!: { gl: WebGLRenderingContext };
    // 858 obf: bootstrap.bet.gl
    gl!: WebGLRenderingContext;
    // 858 obf: bootstrap.bet._ehz
    floatTexels!: boolean;
    // 858 obf: bootstrap.bet.width
    width!: number;
    // 858 obf: bootstrap.bet.height
    height!: number;
    // 858 obf: bootstrap.bet._eia
    colorTexture: Texture2D | undefined;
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

    // 858 obf: bootstrap.bet.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bg
        field_33?: { gl: WebGLRenderingContext };
        // 858 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 858 obf: bootstrap.width
        width?: number;
        // 858 obf: bootstrap.height
        height?: number;
        // 858 obf: bootstrap._eic
        reuseColor?: Texture2D;
    }) {
        this.method_7(arg0);
        (BrowserRuntime.method_15 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.TYPE_FRAMEBUFFER
        );
    }

    // 858 obf: bootstrap.bet._bf
    method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33?: { gl: WebGLRenderingContext };
        // 858 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 858 obf: bootstrap.width
        width?: number;
        // 858 obf: bootstrap.height
        height?: number;
        // 858 obf: bootstrap._eic
        reuseColor?: Texture2D;
    }): void {
        if (arg0.field_33 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_33 = arg0.field_33;
            this.gl = this.field_33.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.createColorTexture();
        } else if (arg0.reuseColor !== undefined) {
            this.colorTexture = arg0.reuseColor;
            this.field_33 = this.colorTexture.field_33;
            this.gl = this.field_33.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('990 ');
        }
    }

    // 858 obf: bootstrap.bet._iv
    destroy(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.decRefCount();
            this.colorTexture = undefined;
        }
    }

    // 858 obf: bootstrap.bet._eid
    isFloatTexture(): boolean {
        return this.floatTexels;
    }

    // 858 obf: bootstrap.bet._eie
    getWidth(): number {
        return this.width;
    }

    // 858 obf: bootstrap.bet._eig
    getHeight(): number {
        return this.height;
    }

    // 858 obf: bootstrap.bet._eii
    getColorTexture(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 858 obf: bootstrap.bet._eij
    attachRenderbuffer(): void {
        this.incRefCount();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.getTextureId(),
                0
            );
        }
    }

    // 858 obf: bootstrap.bet._eil
    detachRenderbuffer(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.decRefCount();
    }

    // 858 obf: bootstrap.bet._eim
    createColorTexture(): Texture2D {
        const var1 = new (
            Texture2D as (new (
                arg0: { gl: WebGLRenderingContext },
                arg1: number,
                arg2: number,
                arg3: null,
                arg4: boolean,
                arg5: boolean,
                arg6: boolean,
                arg7: boolean,
                arg8: boolean
            ) => Texture2D) &
                typeof Texture2D
        )(this.field_33, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.uploadState();
        var1.incRefCount();
        return var1;
    }

    // 858 obf: bootstrap.bet._ein
    resetColorTexture(): void {
        this.setColorTexture(this.createColorTexture());
    }

    // 858 obf: bootstrap.bet._eio
    setColorTexture(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.decRefCount();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.incRefCount();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.getTextureId(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 858 obf: bootstrap.bet._eiq
    getFboMemoryUsage(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.getTexMemoryUsage();
        }
        return 0;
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
