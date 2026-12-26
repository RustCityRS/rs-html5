import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 855 obf: bootstrap.fb
export class TextureCube {
    // 855 obf: bootstrap.fb._bi
    field_129: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 855 obf: bootstrap.fb._ibg
    field_869: ArrayBuffer | undefined;
    // 855 obf: bootstrap.fb.width
    width: number;
    // 855 obf: bootstrap.fb.height
    height: number;
    // 855 obf: bootstrap.fb._etp
    glTextureId: number;
    // 855 obf: bootstrap.fb._etq
    field_131: number;
    // 855 obf: bootstrap.fb._ett
    mipmap: boolean;
    // 855 obf: bootstrap.fb.filter
    filter: boolean;
    // 855 obf: bootstrap.fb._etr
    field_132: boolean;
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
    // 855 obf: bootstrap.bhq._eib
    method_88!: typeof RenderResource.prototype.method_88;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126!: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127!: number;
    // 855 obf: bootstrap.bhq._kfn
    field_128!: boolean;

    // 855 obf: bootstrap.fb.<init>
    constructor(
        arg0: {
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: ArrayBuffer,
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 855 obf: bootstrap.fb.<init>
    constructor(
        arg0?: {
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1?: number,
        arg2?: number,
        arg3?: ArrayBuffer,
        arg4?: boolean,
        arg5?: boolean,
        arg6?: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1057 ');
        }
        this.field_129 = arg0;
        if (arg3.byteLength !== arg1 * arg2 * 6 * 4) {
            throw new Error('1058 ');
        }
        this.field_869 = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.field_131 = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('1059 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.field_132 = false;
        if (arg6 !== undefined) {
            this.field_132 = arg6;
        }
        (BrowserRuntime.method_16 as (arg0: TextureCube, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_115
        );
    }

    // 855 obf: bootstrap.fb._jd
    method_93(): void {
        if (this.glTextureId !== -1) {
            this.field_129.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_80(this.field_869!);
            this.field_869 = undefined;
        }
    }

    // 855 obf: bootstrap.fb._etz
    method_86(): number {
        return this.field_131;
    }

    // 855 obf: bootstrap.fb._bqg
    method_105(): void {
        const var1 = this.field_129.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_129.bindTexture(TextureUnits.field_95, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_132);
        const var2 = this.field_869!.byteLength / 6;
        for (let var3 = 0; var3 < 6; var3++) {
            const var4 = new Uint8Array(this.field_869!, var2 * var3, var2);
            this.field_131 += var2;
            var1.texImage2D(
                var1.TEXTURE_CUBE_MAP_POSITIVE_X + var3,
                0,
                var1.RGBA,
                this.width,
                this.height,
                0,
                var1.RGBA,
                var1.UNSIGNED_BYTE,
                var4
            );
        }
        if (this.filter) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.LINEAR);
        } else {
            this.field_129.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
        }
        if (this.mipmap) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.LINEAR_MIPMAP_NEAREST);
            var1.generateMipmap(var1.TEXTURE_CUBE_MAP);
        } else if (this.filter) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.LINEAR);
        } else {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.NEAREST);
        }

        var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
        var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        this.field_869 = undefined;
    }

    // 855 obf: bootstrap.fb._eub
    method_101(): number {
        if (this.glTextureId === -1) {
            throw new Error('1060 ');
        }
        return this.glTextureId;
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
