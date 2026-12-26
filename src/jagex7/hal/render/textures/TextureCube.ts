import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 858 obf: bootstrap.fa
export class TextureCube {
    // 858 obf: bootstrap.fa._bg
    field_33: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 858 obf: bootstrap.fa._ibc
    field_483: ArrayBuffer | undefined;
    // 858 obf: bootstrap.fa.width
    width: number;
    // 858 obf: bootstrap.fa.height
    height: number;
    // 858 obf: bootstrap.fa._eub
    glTextureId: number;
    // 858 obf: bootstrap.fa._euc
    textureMemoryUsage: number;
    // 858 obf: bootstrap.fa._euf
    mipmap: boolean;
    // 858 obf: bootstrap.fa.filter
    filter: boolean;
    // 858 obf: bootstrap.fa._eue
    flipY: boolean;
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
    // 858 obf: bootstrap.fh._eiq
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 858 obf: bootstrap.fh._kfp
    trackerResourceID: number | undefined;
    // 858 obf: bootstrap.fh._kfr
    referenceCount!: number;
    // 858 obf: bootstrap.fh._fta
    entityType!: number;
    // 858 obf: bootstrap.fh._kfs
    destroyed!: boolean;

    // 858 obf: bootstrap.fa.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: ArrayBuffer,
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 858 obf: bootstrap.fa.<init>
    constructor(
        arg0?: {
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap.bindTexture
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
            throw new Error('1130 ');
        }
        this.field_33 = arg0;
        if (arg3.byteLength !== arg1 * arg2 * 6 * 4) {
            throw new Error('1131 ');
        }
        this.field_483 = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.textureMemoryUsage = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('1132 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.flipY = false;
        if (arg6 !== undefined) {
            this.flipY = arg6;
        }
        (BrowserRuntime.method_15 as (arg0: TextureCube, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_254
        );
    }

    // 858 obf: bootstrap.fa._iv
    destroy(): void {
        if (this.glTextureId !== -1) {
            this.field_33.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_131(this.field_483!);
            this.field_483 = undefined;
        }
    }

    // 858 obf: bootstrap.fa._eui
    getTexMemoryUsage(): number {
        return this.textureMemoryUsage;
    }

    // 858 obf: bootstrap.fa._bra
    uploadState(): void {
        const var1 = this.field_33.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_33.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.flipY);
        const var2 = this.field_483!.byteLength / 6;
        for (let var3 = 0; var3 < 6; var3++) {
            const var4 = new Uint8Array(this.field_483!, var2 * var3, var2);
            this.textureMemoryUsage += var2;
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
            this.field_33.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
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
        this.field_483 = undefined;
    }

    // 858 obf: bootstrap.fa._euj
    getTextureId(): number {
        if (this.glTextureId === -1) {
            throw new Error('1133 ');
        }
        return this.glTextureId;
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
