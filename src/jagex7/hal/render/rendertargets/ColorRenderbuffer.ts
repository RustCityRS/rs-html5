import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 789 obf: bootstrap.gt
export class ColorRenderbuffer {
    // 789 obf: bootstrap.gt._bne
    field_1086: unknown;
    // 789 obf: bootstrap.gt._bj
    field_259!: { gl: WebGLRenderingContext };
    // 789 obf: bootstrap.gt.gl
    gl!: WebGLRenderingContext;
    // 789 obf: bootstrap.gt._ehz
    floatTexels!: boolean;
    // 789 obf: bootstrap.gt.width
    width!: number;
    // 789 obf: bootstrap.gt.height
    height!: number;
    // 789 obf: bootstrap.gt._eia
    colorTexture: Texture2D | undefined;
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

    // 789 obf: bootstrap.gt.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259?: { gl: WebGLRenderingContext };
        // 789 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 789 obf: bootstrap.width
        width?: number;
        // 789 obf: bootstrap.height
        height?: number;
        // 789 obf: bootstrap._eic
        field_1328?: Texture2D;
    }) {
        this.method_27(arg0);
        (BrowserRuntime.method_36 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_224
        );
    }

    // 789 obf: bootstrap.gt._bi
    method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259?: { gl: WebGLRenderingContext };
        // 789 obf: bootstrap._ehz
        floatTexels?: boolean;
        // 789 obf: bootstrap.width
        width?: number;
        // 789 obf: bootstrap.height
        height?: number;
        // 789 obf: bootstrap._eic
        field_1328?: Texture2D;
    }): void {
        if (arg0.field_259 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_259 = arg0.field_259;
            this.gl = this.field_259.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.method_1307();
        } else if (arg0.field_1328 !== undefined) {
            this.colorTexture = arg0.field_1328;
            this.field_259 = this.colorTexture.field_259;
            this.gl = this.field_259.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('559 ');
        }
    }

    // 789 obf: bootstrap.gt._jc
    method_135(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_167();
            this.colorTexture = undefined;
        }
    }

    // 789 obf: bootstrap.gt._eie
    method_179(): boolean {
        return this.floatTexels;
    }

    // 789 obf: bootstrap.gt._eif
    getWidth(): number {
        return this.width;
    }

    // 789 obf: bootstrap.gt._eih
    getHeight(): number {
        return this.height;
    }

    // 789 obf: bootstrap.gt._eii
    method_518(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 789 obf: bootstrap.gt._eij
    method_1305(): void {
        this.method_166();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_178(),
                0
            );
        }
    }

    // 789 obf: bootstrap.gt._eik
    method_1306(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.method_167();
    }

    // 789 obf: bootstrap.gt._eim
    method_1307(): Texture2D {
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
        )(this.field_259, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.method_182();
        var1.method_166();
        return var1;
    }

    // 789 obf: bootstrap.gt._ein
    method_1308(): void {
        this.method_1309(this.method_1307());
    }

    // 789 obf: bootstrap.gt._eip
    method_1309(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_167();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_166();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_178(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 789 obf: bootstrap.gt._eiq
    method_164(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.method_162();
        }
        return 0;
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
