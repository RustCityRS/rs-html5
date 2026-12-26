import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 854 obf: bootstrap.ww
export class TextureCube {
    // 854 obf: bootstrap.ww._bi
    field_261: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 854 obf: bootstrap.ww._ibd
    field_699: ArrayBuffer | undefined;
    // 854 obf: bootstrap.ww.width
    width: number;
    // 854 obf: bootstrap.ww.height
    height: number;
    // 854 obf: bootstrap.ww._euu
    glTextureId: number;
    // 854 obf: bootstrap.ww._euv
    field_438: number;
    // 854 obf: bootstrap.ww._euz
    mipmap: boolean;
    // 854 obf: bootstrap.ww.filter
    filter: boolean;
    // 854 obf: bootstrap.ww._eux
    field_439: boolean;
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
    // 854 obf: bootstrap.fw._eiz
    method_299!: typeof RenderResource.prototype.method_299;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434!: number;
    // 854 obf: bootstrap.fw._ftn
    field_435!: number;
    // 854 obf: bootstrap.fw._kfd
    field_436!: boolean;

    // 854 obf: bootstrap.ww.<init>
    constructor(
        arg0: {
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: ArrayBuffer,
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 854 obf: bootstrap.ww.<init>
    constructor(
        arg0?: {
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap.bindTexture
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
            throw new Error('1266 ');
        }
        this.field_261 = arg0;
        if (arg3.byteLength !== arg1 * arg2 * 6 * 4) {
            throw new Error('1267 ');
        }
        this.field_699 = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.field_438 = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('1268 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.field_439 = false;
        if (arg6 !== undefined) {
            this.field_439 = arg6;
        }
        (BrowserRuntime.method_16 as (arg0: TextureCube, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_423
        );
    }

    // 854 obf: bootstrap.ww._jl
    method_302(): void {
        if (this.glTextureId !== -1) {
            this.field_261.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_304(this.field_699!);
            this.field_699 = undefined;
        }
    }

    // 854 obf: bootstrap.ww._evd
    method_297(): number {
        return this.field_438;
    }

    // 854 obf: bootstrap.ww._bqo
    method_315(): void {
        const var1 = this.field_261.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_261.bindTexture(TextureUnits.field_246, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_439);
        const var2 = this.field_699!.byteLength / 6;
        for (let var3 = 0; var3 < 6; var3++) {
            const var4 = new Uint8Array(this.field_699!, var2 * var3, var2);
            this.field_438 += var2;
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
            this.field_261.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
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
        this.field_699 = undefined;
    }

    // 854 obf: bootstrap.ww._eve
    method_130(): number {
        if (this.glTextureId === -1) {
            throw new Error('1269 ');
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
