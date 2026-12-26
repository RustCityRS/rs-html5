import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 855 obf: bootstrap.rz
export class ColorRenderbuffer {
    // 855 obf: bootstrap.rz._bnk
    field_1042: unknown;
    // 855 obf: bootstrap.rz._bi
    field_129!: { gl: WebGLRenderingContext };
    // 855 obf: bootstrap.rz.gl
    gl!: WebGLRenderingContext;
    // 855 obf: bootstrap.rz._ehl
    floatTexels!: boolean;
    // 855 obf: bootstrap.rz.width
    width!: number;
    // 855 obf: bootstrap.rz.height
    height!: number;
    // 855 obf: bootstrap.rz._ehm
    colorTexture: Texture2D | undefined;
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

    // 855 obf: bootstrap.rz.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129?: { gl: WebGLRenderingContext };
        // 855 obf: bootstrap._ehl
        floatTexels?: boolean;
        // 855 obf: bootstrap.width
        width?: number;
        // 855 obf: bootstrap.height
        height?: number;
        // 855 obf: bootstrap._ehn
        field_1054?: Texture2D;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_116
        );
    }

    // 855 obf: bootstrap.rz._bg
    method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129?: { gl: WebGLRenderingContext };
        // 855 obf: bootstrap._ehl
        floatTexels?: boolean;
        // 855 obf: bootstrap.width
        width?: number;
        // 855 obf: bootstrap.height
        height?: number;
        // 855 obf: bootstrap._ehn
        field_1054?: Texture2D;
    }): void {
        if (arg0.field_129 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_129 = arg0.field_129;
            this.gl = this.field_129.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.method_1008();
        } else if (arg0.field_1054 !== undefined) {
            this.colorTexture = arg0.field_1054;
            this.field_129 = this.colorTexture.field_129;
            this.gl = this.field_129.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('917 ');
        }
    }

    // 855 obf: bootstrap.rz._jd
    method_93(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_91();
            this.colorTexture = undefined;
        }
    }

    // 855 obf: bootstrap.rz._eho
    method_102(): boolean {
        return this.floatTexels;
    }

    // 855 obf: bootstrap.rz._ehq
    getWidth(): number {
        return this.width;
    }

    // 855 obf: bootstrap.rz._ehs
    getHeight(): number {
        return this.height;
    }

    // 855 obf: bootstrap.rz._eht
    method_428(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 855 obf: bootstrap.rz._ehv
    method_1006(): void {
        this.method_90();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_101(),
                0
            );
        }
    }

    // 855 obf: bootstrap.rz._ehw
    method_1007(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.method_91();
    }

    // 855 obf: bootstrap.rz._ehx
    method_1008(): Texture2D {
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
        )(this.field_129, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.method_105();
        var1.method_90();
        return var1;
    }

    // 855 obf: bootstrap.rz._ehy
    method_1009(): void {
        this.method_1010(this.method_1008());
    }

    // 855 obf: bootstrap.rz._eia
    method_1010(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_91();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_90();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_101(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 855 obf: bootstrap.rz._eib
    method_88(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.method_86();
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
