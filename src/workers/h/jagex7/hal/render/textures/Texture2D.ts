import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 855 obf: h.erp
export class Texture2D {
    // 855 obf: h.erp._bi
    field_8698: {
        isTextureFloatSupported: () => unknown;
        gl: WebGLRenderingContext;
        method_6457: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_6458: () => unknown;
        getTextureAnistropicFilter: () => unknown;
        method_6459: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_6460: () => unknown;
        getMaxAnisotropy: () => number;
    };
    // 855 obf: h.erp._wu
    rgba: ArrayBuffer | null;
    // 855 obf: h.erp.width
    width: number;
    // 855 obf: h.erp.height
    height: number;
    // 855 obf: h.erp._gxi
    field_8699: unknown;
    // 855 obf: h.erp._gwx
    glTextureId: number;
    // 855 obf: h.erp._gwy
    textureMemoryUsage: number;
    // 855 obf: h.erp._gwz
    flipY: boolean;
    // 855 obf: h.erp._gxa
    mipmap: boolean;
    // 855 obf: h.erp.filter
    filter: boolean;
    // 855 obf: h.erp._jq
    floatTexels: boolean;
    // 855 obf: h.erp._gxb
    mipmapsDirty: boolean;
    // 855 obf: h.erp._jz
    depthTexture: boolean;
    // 855 obf: h.fnv._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 855 obf: h.fnv._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 855 obf: h.fnv._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 855 obf: h.fnv._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 855 obf: h.fnv._cak
    getVboMemoryUsage!: typeof RenderResource.prototype.getVboMemoryUsage;
    // 855 obf: h.fnv._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 855 obf: h.fnv._qco
    trackerResourceID: number | undefined;
    // 855 obf: h.fnv._qcp
    referenceCount!: number;
    // 855 obf: h.fnv._hqj
    entityType!: number;
    // 855 obf: h.fnv._llj
    destroyed!: boolean;

    // 855 obf: h.erp.<init>
    constructor(
        arg0: {
            // 855 obf: h._djc
            isTextureFloatSupported: () => unknown;
            // 855 obf: h.gl
            gl: WebGLRenderingContext;

            // 855 obf: h._die
            method_6457: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 855 obf: h.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 855 obf: h._djn
            method_6458: () => unknown;

            // 855 obf: h._djg
            getTextureAnistropicFilter: () => unknown;

            // 855 obf: h._djq
            method_6459: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 855 obf: h._djh
            method_6460: () => unknown;

            // 855 obf: h._djk
            getMaxAnisotropy: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: ArrayBuffer,
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean,
        arg7?: boolean,
        arg8?: boolean
    );
    // 855 obf: h.erp.<init>
    constructor(
        arg0?: {
            // 855 obf: h._djc
            isTextureFloatSupported: () => unknown;
            // 855 obf: h.gl
            gl: WebGLRenderingContext;

            // 855 obf: h._die
            method_6457: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 855 obf: h.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 855 obf: h._djn
            method_6458: () => unknown;

            // 855 obf: h._djg
            getTextureAnistropicFilter: () => unknown;

            // 855 obf: h._djq
            method_6459: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 855 obf: h._djh
            method_6460: () => unknown;

            // 855 obf: h._djk
            getMaxAnisotropy: () => number;
        },
        arg1?: number,
        arg2?: number,
        arg3?: ArrayBuffer,
        arg4?: boolean,
        arg5?: boolean,
        arg6?: boolean,
        arg7?: boolean,
        arg8?: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('2533 ');
        }
        this.field_8698 = arg0;
        this.rgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.glTextureId = -1;
        this.textureMemoryUsage = 0;
        this.flipY = true;
        if (arg6 !== undefined) {
            this.flipY = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('2534 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_8698.isTextureFloatSupported()) {
            throw new Error('2535 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.depthTexture = arg8;
        if (this.rgba === undefined) {
            this.mipmap = false;
            this.flipY = false;
        }
        (BrowserRuntime.method_6406 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_8678
        );
    }

    // 855 obf: h.erp._kb
    destroy(): void {
        if (this.glTextureId !== -1) {
            this.field_8698.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_6456(this.rgba!);
            this.rgba = null;
        }
    }

    // 855 obf: h.erp._gxd
    getTexMemoryUsage(): number {
        return this.textureMemoryUsage;
    }

    // 855 obf: h.erp.getData
    getData(): ArrayBuffer | null {
        return this.rgba;
    }

    // 855 obf: h.erp._ke
    getWidth(): number {
        return this.width;
    }

    // 855 obf: h.erp._kg
    getHeight(): number {
        return this.height;
    }

    // 855 obf: h.erp._gbs
    getTextureId(): number {
        if (this.glTextureId === -1) {
            throw new Error('2536 ');
        }
        return this.glTextureId;
    }

    // 855 obf: h.erp._kd
    isFloatTexture(): boolean {
        return this.floatTexels;
    }

    // 855 obf: h.erp._gxe
    isMipmapsDirty(): boolean {
        return this.mipmapsDirty;
    }

    // 855 obf: h.erp._gxg
    method_6461(): unknown {
        if (this.field_8699 === undefined) {
            this.field_8699 = this.field_8698.method_6457(this.width, this.height, this.rgba);
        }
        return this.field_8699;
    }

    // 855 obf: h.erp._ccj
    uploadState(arg0?: number): undefined {
        if (this.field_8698.gl === undefined) {
            return;
        }
        const var1 = this.field_8698.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_8698.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.flipY);
        if (!this.depthTexture) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.rgba !== null) {
                this.textureMemoryUsage = this.rgba.byteLength;
                if (this.floatTexels) {
                    var2 = new Float32Array(this.rgba);
                } else {
                    var2 = new Uint8Array(this.rgba);
                }
            }
            let var3: number;
            if (this.floatTexels) {
                var3 = var1.FLOAT;
            } else {
                var3 = var1.UNSIGNED_BYTE;
            }
            var1.texImage2D(var1.TEXTURE_2D, 0, var1.RGBA, this.width, this.height, 0, var1.RGBA, var3, var2);
            if (this.filter) {
                var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_MAG_FILTER, var1.LINEAR);
            } else {
                var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
            }
            if (this.mipmap) {
                var1.texParameteri(
                    var1.TEXTURE_2D,
                    var1.TEXTURE_MIN_FILTER,
                    this.filter ? var1.LINEAR_MIPMAP_LINEAR : var1.NEAREST_MIPMAP_NEAREST
                );
                var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
                var1.generateMipmap(var1.TEXTURE_2D);
            } else if (this.filter) {
                var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_MIN_FILTER, var1.LINEAR);
            } else {
                var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_MIN_FILTER, var1.NEAREST);
            }

            if (this.field_8698.method_6458() && this.field_8698.getTextureAnistropicFilter()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_8698.method_6459().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_8698.method_6460()
                );
            }
        } else {
            var1.texImage2D(
                var1.TEXTURE_2D,
                0,
                var1.DEPTH_COMPONENT,
                this.width,
                this.height,
                0,
                var1.DEPTH_COMPONENT,
                var1.UNSIGNED_INT,
                null
            );
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_MAG_FILTER, var1.LINEAR);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_MIN_FILTER, var1.LINEAR);
        }
        this.setFilterAnistropic(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.rgba = null;
    }

    // 855 obf: h.erp._gxk
    updateRegion(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 855 obf: h.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_8698.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('2537 ');
            }
            const var1 = this.field_8698.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_8698.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.flipY);
            (
                var1.texSubImage2D as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5_2: number,
                    arg6: number,
                    arg7: number,
                    arg8: typeof arg5
                ) => void) &
                    typeof var1.texSubImage2D
            )(var1.TEXTURE_2D, 0, arg0, arg1, arg2, arg3, var1.RGBA, var2, arg5);
            if (this.mipmap) {
                if (!!this.generateMipmaps) {
                    var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
                    var1.generateMipmap(var1.TEXTURE_2D);
                } else {
                    this.mipmapsDirty = true;
                }
            }
        } else {
            const buffer2 = this.rgba;
            const var3 = buffer2 ? new Uint32Array(buffer2) : new Uint32Array();
            const var4 = new Uint32Array(arg5.buffer as Iterable<number>);
            for (let var5 = 0; var5 < arg3; var5++) {
                let var6 = var5;
                if (this.flipY) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_8699 = undefined;
        }
    }

    // 855 obf: h.erp._gxm
    generateMipmaps(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_8698.gl;
            this.field_8698.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 855 obf: h.erp._gxo
    setFilterAnistropic(arg0: boolean): undefined {
        if (!this.field_8698.getTextureAnistropicFilter()) {
            return;
        }
        if (arg0) {
            this.field_8698.bindTexture(TextureUnits.TEXTURE_OPS, this.getTextureId(), this.field_8698.gl.TEXTURE_2D);
        }
        const var1 = this.field_8698.method_6458() ? this.field_8698.getMaxAnisotropy() : 1;
        this.field_8698.gl.texParameterf(
            this.field_8698.gl.TEXTURE_2D,
            this.field_8698.method_6459().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8477', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
