import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 822 obf: bootstrap.cr
export class ColorRenderbuffer {
    // 822 obf: bootstrap.cr._bnk
    field_994: unknown;
    // 822 obf: bootstrap.cr._bi
    field_236!: { gl: WebGLRenderingContext };
    // 822 obf: bootstrap.cr.gl
    gl!: WebGLRenderingContext;
    // 822 obf: bootstrap.cr._ekm
    floatTexels!: boolean;
    // 822 obf: bootstrap.cr.width
    width!: number;
    // 822 obf: bootstrap.cr.height
    height!: number;
    // 822 obf: bootstrap.cr._eko
    colorTexture: Texture2D | undefined;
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

    // 822 obf: bootstrap.cr.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236?: { gl: WebGLRenderingContext };
        // 822 obf: bootstrap._ekm
        floatTexels?: boolean;
        // 822 obf: bootstrap.width
        width?: number;
        // 822 obf: bootstrap.height
        height?: number;
        // 822 obf: bootstrap._ekq
        field_1264?: Texture2D;
    }) {
        this.method_1(arg0);
        (BrowserRuntime.method_16 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_162
        );
    }

    // 822 obf: bootstrap.cr._bg
    method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236?: { gl: WebGLRenderingContext };
        // 822 obf: bootstrap._ekm
        floatTexels?: boolean;
        // 822 obf: bootstrap.width
        width?: number;
        // 822 obf: bootstrap.height
        height?: number;
        // 822 obf: bootstrap._ekq
        field_1264?: Texture2D;
    }): void {
        if (arg0.field_236 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_236 = arg0.field_236;
            this.gl = this.field_236.gl;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.method_1224();
        } else if (arg0.field_1264 !== undefined) {
            this.colorTexture = arg0.field_1264;
            this.field_236 = this.colorTexture.field_236;
            this.gl = this.field_236.gl;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('863 ');
        }
    }

    // 822 obf: bootstrap.cr._jk
    method_150(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_156();
            this.colorTexture = undefined;
        }
    }

    // 822 obf: bootstrap.cr._eks
    method_166(): boolean {
        return this.floatTexels;
    }

    // 822 obf: bootstrap.cr._eku
    getWidth(): number {
        return this.width;
    }

    // 822 obf: bootstrap.cr._ekw
    getHeight(): number {
        return this.height;
    }

    // 822 obf: bootstrap.cr._eky
    method_379(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 822 obf: bootstrap.cr._ekz
    method_1222(): void {
        this.method_155();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_165(),
                0
            );
        }
    }

    // 822 obf: bootstrap.cr._elb
    method_1223(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.method_156();
    }

    // 822 obf: bootstrap.cr._eld
    method_1224(): Texture2D {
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
        )(this.field_236, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.method_169();
        var1.method_155();
        return var1;
    }

    // 822 obf: bootstrap.cr._elf
    method_1225(): void {
        this.method_1226(this.method_1224());
    }

    // 822 obf: bootstrap.cr._elh
    method_1226(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_156();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_155();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_165(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 822 obf: bootstrap.cr._elj
    method_128(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.method_126();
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
