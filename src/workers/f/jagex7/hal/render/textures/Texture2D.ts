import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 854 obf: f.dps
export class Texture2D {
    // 854 obf: f.dps._bi
    field_7384: {
        isTextureFloatSupported: () => unknown;
        gl: WebGLRenderingContext;
        method_5510: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_5511: () => unknown;
        getTextureAnistropicFilter: () => unknown;
        method_5512: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_5513: () => unknown;
        getMaxAnisotropy: () => number;
    };
    // 854 obf: f.dps._bpt
    materialRgba: ArrayBuffer | null;
    // 854 obf: f.dps.width
    width: number;
    // 854 obf: f.dps.height
    height: number;
    // 854 obf: f.dps._gxi
    field_7417: unknown;
    // 854 obf: f.dps._gwx
    glTextureId: number;
    // 854 obf: f.dps._gwy
    textureMemoryUsage: number;
    // 854 obf: f.dps._gwz
    flipY: boolean;
    // 854 obf: f.dps._gxa
    mipmap: boolean;
    // 854 obf: f.dps.filter
    filter: boolean;
    // 854 obf: f.dps._eih
    floatTexels: boolean;
    // 854 obf: f.dps._gxb
    mipmapsDirty: boolean;
    // 854 obf: f.dps._jz
    depthTexture: boolean;
    // 854 obf: f.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 854 obf: f.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 854 obf: f.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 854 obf: f.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 854 obf: f.eam._cak
    getVboMemoryUsage!: typeof RenderResource.prototype.getVboMemoryUsage;
    // 854 obf: f.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 854 obf: f.eam._qco
    trackerResourceID: number | undefined;
    // 854 obf: f.eam._qcp
    referenceCount!: number;
    // 854 obf: f.eam._hqj
    entityType!: number;
    // 854 obf: f.eam._llj
    destroyed!: boolean;

    // 854 obf: f.dps.<init>
    constructor(
        arg0: {
            // 854 obf: f._djc
            isTextureFloatSupported: () => unknown;
            // 854 obf: f.gl
            gl: WebGLRenderingContext;

            // 854 obf: f._die
            method_5510: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 854 obf: f.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 854 obf: f._djn
            method_5511: () => unknown;

            // 854 obf: f._djg
            getTextureAnistropicFilter: () => unknown;

            // 854 obf: f._djq
            method_5512: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 854 obf: f._djh
            method_5513: () => unknown;

            // 854 obf: f._djk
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
    // 854 obf: f.dps.<init>
    constructor(
        arg0?: {
            // 854 obf: f._djc
            isTextureFloatSupported: () => unknown;
            // 854 obf: f.gl
            gl: WebGLRenderingContext;

            // 854 obf: f._die
            method_5510: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 854 obf: f.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 854 obf: f._djn
            method_5511: () => unknown;

            // 854 obf: f._djg
            getTextureAnistropicFilter: () => unknown;

            // 854 obf: f._djq
            method_5512: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 854 obf: f._djh
            method_5513: () => unknown;

            // 854 obf: f._djk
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
            throw new Error('1809 ');
        }
        this.field_7384 = arg0;
        this.materialRgba = arg3;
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
            throw new Error('1810 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_7384.isTextureFloatSupported()) {
            throw new Error('1811 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.depthTexture = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.flipY = false;
        }
        (BrowserRuntime.method_5451 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_7180
        );
    }

    // 854 obf: f.dps._kb
    destroy(): void {
        if (this.glTextureId !== -1) {
            this.field_7384.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_._internal_hfm(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 854 obf: f.dps._gxd
    getTexMemoryUsage(): number {
        return this.textureMemoryUsage;
    }

    // 854 obf: f.dps.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 854 obf: f.dps._ke
    getWidth(): number {
        return this.width;
    }

    // 854 obf: f.dps._kg
    getHeight(): number {
        return this.height;
    }

    // 854 obf: f.dps._gbs
    getTextureId(): number {
        if (this.glTextureId === -1) {
            throw new Error('1812 ');
        }
        return this.glTextureId;
    }

    // 854 obf: f.dps._kd
    isFloatTexture(): boolean {
        return this.floatTexels;
    }

    // 854 obf: f.dps._gxe
    isMipmapsDirty(): boolean {
        return this.mipmapsDirty;
    }

    // 854 obf: f.dps._gxg
    method_5514(): unknown {
        if (this.field_7417 === undefined) {
            this.field_7417 = this.field_7384.method_5510(this.width, this.height, this.materialRgba);
        }
        return this.field_7417;
    }

    // 854 obf: f.dps._ccj
    uploadState(arg0?: number): undefined {
        if (this.field_7384.gl === undefined) {
            return;
        }
        const var1 = this.field_7384.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_7384.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.flipY);
        if (!this.depthTexture) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.textureMemoryUsage = this.materialRgba.byteLength;
                if (this.floatTexels) {
                    var2 = new Float32Array(this.materialRgba);
                } else {
                    var2 = new Uint8Array(this.materialRgba);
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

            if (this.field_7384.method_5511() && this.field_7384.getTextureAnistropicFilter()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_7384.method_5512().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_7384.method_5513()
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
        this.materialRgba = null;
    }

    // 854 obf: f.dps._gxk
    updateRegion(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 854 obf: f.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_7384.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('1813 ');
            }
            const var1 = this.field_7384.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_7384.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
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
            const buffer2 = this.materialRgba;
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
            this.field_7417 = undefined;
        }
    }

    // 854 obf: f.dps._gxm
    generateMipmaps(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_7384.gl;
            this.field_7384.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 854 obf: f.dps._gxo
    setFilterAnistropic(arg0: boolean): undefined {
        if (!this.field_7384.getTextureAnistropicFilter()) {
            return;
        }
        if (arg0) {
            this.field_7384.bindTexture(TextureUnits.TEXTURE_OPS, this.getTextureId(), this.field_7384.gl.TEXTURE_2D);
        }
        const var1 = this.field_7384.method_5511() ? this.field_7384.getMaxAnisotropy() : 1;
        this.field_7384.gl.texParameterf(
            this.field_7384.gl.TEXTURE_2D,
            this.field_7384.method_5512().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7150', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
