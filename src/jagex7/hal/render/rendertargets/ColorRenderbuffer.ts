import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 783 obf: bootstrap.oc
export class ColorRenderbuffer {
    // 783 obf: bootstrap.oc._bne
    field_1402: unknown;
    // 783 obf: bootstrap.oc._bh
    field_159!: { gl: WebGLRenderingContext };
    // 783 obf: bootstrap.oc.gl
    gl!: WebGLRenderingContext;
    // 783 obf: bootstrap.oc._efk
    floatTexels!: boolean;
    // 783 obf: bootstrap.oc.width
    width!: number;
    // 783 obf: bootstrap.oc.height
    height!: number;
    // 783 obf: bootstrap.oc._efm
    colorTexture: Texture2D | undefined;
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

    // 783 obf: bootstrap.oc.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159?: { gl: WebGLRenderingContext };
        // 783 obf: bootstrap._efk
        floatTexels?: boolean;
        // 783 obf: bootstrap.width
        width?: number;
        // 783 obf: bootstrap.height
        height?: number;
        // 783 obf: bootstrap._efo
        field_1473?: Texture2D;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_63
        );
    }

    // 783 obf: bootstrap.oc._bg
    method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159?: { gl: WebGLRenderingContext };
        // 783 obf: bootstrap._efk
        floatTexels?: boolean;
        // 783 obf: bootstrap.width
        width?: number;
        // 783 obf: bootstrap.height
        height?: number;
        // 783 obf: bootstrap._efo
        field_1473?: Texture2D;
    }): void {
        if (arg0.field_159 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_159 = arg0.field_159;
            this.gl = this.field_159.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.method_1476();
        } else if (arg0.field_1473 !== undefined) {
            this.colorTexture = arg0.field_1473;
            this.field_159 = this.colorTexture.field_159;
            this.gl = this.field_159.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('1021 ');
        }
    }

    // 783 obf: bootstrap.oc._it
    method_68(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_66();
            this.colorTexture = undefined;
        }
    }

    // 783 obf: bootstrap.oc._efq
    method_181(): boolean {
        return this.floatTexels;
    }

    // 783 obf: bootstrap.oc._efr
    getWidth(): number {
        return this.width;
    }

    // 783 obf: bootstrap.oc._eft
    getHeight(): number {
        return this.height;
    }

    // 783 obf: bootstrap.oc._efv
    method_718(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 783 obf: bootstrap.oc._efw
    method_1474(): void {
        this.method_65();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_180(),
                0
            );
        }
    }

    // 783 obf: bootstrap.oc._efy
    method_1475(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.method_66();
    }

    // 783 obf: bootstrap.oc._efz
    method_1476(): Texture2D {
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
        )(this.field_159, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.method_184();
        var1.method_65();
        return var1;
    }

    // 783 obf: bootstrap.oc._egb
    method_1477(): void {
        this.method_1478(this.method_1476());
    }

    // 783 obf: bootstrap.oc._egc
    method_1478(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_66();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_65();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_180(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 783 obf: bootstrap.oc._ege
    method_52(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.method_50();
        }
        return 0;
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
