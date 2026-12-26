import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { Texture2D } from '../textures/Texture2D';

// 831 obf: bootstrap.bjy
export class ColorRenderbuffer {
    // 831 obf: bootstrap.bjy._bom
    field_1128: unknown;
    // 831 obf: bootstrap.bjy._bh
    field_936!: { gl: WebGLRenderingContext | null };
    // 831 obf: bootstrap.bjy.gl
    gl!: WebGLRenderingContext;
    // 831 obf: bootstrap.bjy._ekw
    floatTexels: unknown;
    // 831 obf: bootstrap.bjy.width
    width!: number;
    // 831 obf: bootstrap.bjy.height
    height!: number;
    // 831 obf: bootstrap.bjy._eky
    colorTexture: Texture2D | undefined;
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

    // 831 obf: bootstrap.bjy.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936?: { gl: WebGLRenderingContext | null };
        // 831 obf: bootstrap._ekw
        floatTexels?: boolean | null;
        // 831 obf: bootstrap.width
        width?: number;
        // 831 obf: bootstrap.height
        height?: number;
        // 831 obf: bootstrap._ela
        field_1127?: Texture2D;
    }) {
        this.method_21(arg0);
        (BrowserRuntime.method_36 as (arg0: ColorRenderbuffer, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_863
        );
    }

    // 831 obf: bootstrap.bjy._bg
    method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936?: { gl: WebGLRenderingContext | null };
        // 831 obf: bootstrap._ekw
        floatTexels?: boolean | null;
        // 831 obf: bootstrap.width
        width?: number;
        // 831 obf: bootstrap.height
        height?: number;
        // 831 obf: bootstrap._ela
        field_1127?: Texture2D;
    }): void {
        if (arg0.field_936 !== undefined && arg0.floatTexels !== undefined && arg0.width !== undefined && arg0.height !== undefined) {
            this.field_936 = arg0.field_936;
            this.gl = this.field_936.gl!;
            this.floatTexels = arg0.floatTexels;
            this.width = arg0.width;
            this.height = arg0.height;
            this.colorTexture = this.method_614();
        } else if (arg0.field_1127 !== undefined) {
            this.colorTexture = arg0.field_1127;
            this.field_936 = this.colorTexture.field_936;
            this.gl = this.field_936.gl!;
            this.floatTexels = this.colorTexture.floatTexels;
            this.width = this.colorTexture.width;
            this.height = this.colorTexture.height;
        } else {
            throw new Error('126 ');
        }
    }

    // 831 obf: bootstrap.bjy._je
    method_420(): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_418();
            this.colorTexture = undefined;
        }
    }

    // 831 obf: bootstrap.bjy._elb
    method_443(): unknown {
        return this.floatTexels;
    }

    // 831 obf: bootstrap.bjy._eld
    getWidth(): number {
        return this.width;
    }

    // 831 obf: bootstrap.bjy._ele
    getHeight(): number {
        return this.height;
    }

    // 831 obf: bootstrap.bjy._elg
    method_451(): Texture2D | undefined {
        return this.colorTexture;
    }

    // 831 obf: bootstrap.bjy._eli
    method_612(): void {
        this.method_417();
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_442(),
                0
            );
        }
    }

    // 831 obf: bootstrap.bjy._elk
    method_613(): void {
        if (this.colorTexture !== undefined) {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
        this.method_418();
    }

    // 831 obf: bootstrap.bjy._ell
    method_614(): Texture2D {
        const var1 = new (
            Texture2D as (new (
                arg0: { gl: WebGLRenderingContext | null },
                arg1: number,
                arg2: number,
                arg3: null,
                arg4: boolean,
                arg5: boolean,
                arg6: boolean,
                arg7: unknown,
                arg8: boolean
            ) => Texture2D) &
                typeof Texture2D
        )(this.field_936, this.width, this.height, null, false, true, true, this.floatTexels, false);
        var1.method_446();
        var1.method_417();
        return var1;
    }

    // 831 obf: bootstrap.bjy._eln
    method_615(): void {
        this.method_616(this.method_614());
    }

    // 831 obf: bootstrap.bjy._elp
    method_616(arg0: Texture2D): void {
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_418();
        }
        this.colorTexture = arg0;
        if (this.colorTexture !== undefined) {
            this.colorTexture.method_417();
            this.gl.framebufferTexture2D(
                this.gl.FRAMEBUFFER,
                this.gl.COLOR_ATTACHMENT0,
                this.gl.TEXTURE_2D,
                this.colorTexture.method_442(),
                0
            );
        } else {
            this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, null, 0);
        }
    }

    // 831 obf: bootstrap.bjy._elq
    method_180(): number {
        if (this.colorTexture !== undefined) {
            return this.colorTexture.method_178();
        }
        return 0;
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
