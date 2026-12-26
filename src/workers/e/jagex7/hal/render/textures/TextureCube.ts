import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 780 obf: e.dxw
export class TextureCube {
    // 780 obf: e.dxw._bi
    field_7040: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 780 obf: e.dxw._nng
    field_7248: ArrayBuffer | undefined;
    // 780 obf: e.dxw.width
    width: number;
    // 780 obf: e.dxw.height
    height: number;
    // 780 obf: e.dxw._gwx
    glTextureId: number;
    // 780 obf: e.dxw._gwy
    textureMemoryUsage: number;
    // 780 obf: e.dxw._gxa
    mipmap: boolean;
    // 780 obf: e.dxw.filter
    filter: boolean;
    // 780 obf: e.dxw._gwz
    flipY: boolean;
    // 780 obf: e.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 780 obf: e.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 780 obf: e.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 780 obf: e.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 780 obf: e.eam._cak
    getVboMemoryUsage!: typeof RenderResource.prototype.getVboMemoryUsage;
    // 780 obf: e.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 780 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 780 obf: e.eam._qcp
    referenceCount!: number;
    // 780 obf: e.eam._hqj
    entityType!: number;
    // 780 obf: e.eam._llj
    destroyed!: boolean;

    // 780 obf: e.dxw.<init>
    constructor(
        arg0: {
            // 780 obf: e.gl
            gl: WebGLRenderingContext;

            // 780 obf: e.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: ArrayBuffer,
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 780 obf: e.dxw.<init>
    constructor(
        arg0?: {
            // 780 obf: e.gl
            gl: WebGLRenderingContext;

            // 780 obf: e.bindTexture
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
            throw new Error('1967 ');
        }
        this.field_7040 = arg0;
        if (arg3.byteLength !== arg1 * arg2 * 6 * 4) {
            throw new Error('1968 ');
        }
        this.field_7248 = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.textureMemoryUsage = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('1969 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.flipY = false;
        if (arg6 !== undefined) {
            this.flipY = arg6;
        }
        (BrowserRuntime.method_5198 as (arg0: TextureCube, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_6837
        );
    }

    // 780 obf: e.dxw._kb
    destroy(): void {
        if (this.glTextureId !== -1) {
            this.field_7040.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_5248(this.field_7248!);
            this.field_7248 = undefined;
        }
    }

    // 780 obf: e.dxw._gxd
    getTexMemoryUsage(): number {
        return this.textureMemoryUsage;
    }

    // 780 obf: e.dxw._ccj
    uploadState(): void {
        const var1 = this.field_7040.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_7040.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.flipY);
        const var2 = this.field_7248!.byteLength / 6;
        for (let var3 = 0; var3 < 6; var3++) {
            const var4 = new Uint8Array(this.field_7248!, var2 * var3, var2);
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
            this.field_7040.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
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
        this.field_7248 = undefined;
    }

    // 780 obf: e.dxw._gbs
    getTextureId(): number {
        if (this.glTextureId === -1) {
            throw new Error('1970 ');
        }
        return this.glTextureId;
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6804', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
