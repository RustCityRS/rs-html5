import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 822 obf: e.dps
export class Texture2D {
    // 822 obf: e.dps._bi
    field_7407: {
        isTextureFloatSupported: () => unknown;
        gl: WebGLRenderingContext;
        method_5523: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_5524: () => unknown;
        getTextureAnistropicFilter: () => unknown;
        method_5525: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_5526: () => unknown;
        getMaxAnisotropy: () => number;
    };
    // 822 obf: e.dps._bpl
    materialRgba: ArrayBuffer | null;
    // 822 obf: e.dps.width
    width: number;
    // 822 obf: e.dps.height
    height: number;
    // 822 obf: e.dps._gxi
    field_7441: unknown;
    // 822 obf: e.dps._gwx
    glTextureId: number;
    // 822 obf: e.dps._gwy
    textureMemoryUsage: number;
    // 822 obf: e.dps._gwz
    flipY: boolean;
    // 822 obf: e.dps._gxa
    mipmap: boolean;
    // 822 obf: e.dps.filter
    filter: boolean;
    // 822 obf: e.dps._ekm
    floatTexels: boolean;
    // 822 obf: e.dps._gxb
    mipmapsDirty: boolean;
    // 822 obf: e.dps._jz
    depthTexture: boolean;
    // 822 obf: e.eam._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 822 obf: e.eam._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 822 obf: e.eam._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 822 obf: e.eam._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 822 obf: e.eam._cak
    getVboMemoryUsage!: typeof RenderResource.prototype.getVboMemoryUsage;
    // 822 obf: e.eam._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 822 obf: e.eam._qco
    trackerResourceID: number | undefined;
    // 822 obf: e.eam._qcp
    referenceCount!: number;
    // 822 obf: e.eam._hqj
    entityType!: number;
    // 822 obf: e.eam._llj
    destroyed!: boolean;

    // 822 obf: e.dps.<init>
    constructor(
        arg0: {
            // 822 obf: e._djc
            isTextureFloatSupported: () => unknown;
            // 822 obf: e.gl
            gl: WebGLRenderingContext;

            // 822 obf: e._die
            method_5523: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 822 obf: e.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 822 obf: e._djn
            method_5524: () => unknown;

            // 822 obf: e._djg
            getTextureAnistropicFilter: () => unknown;

            // 822 obf: e._djq
            method_5525: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 822 obf: e._djh
            method_5526: () => unknown;

            // 822 obf: e._djk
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
    // 822 obf: e.dps.<init>
    constructor(
        arg0?: {
            // 822 obf: e._djc
            isTextureFloatSupported: () => unknown;
            // 822 obf: e.gl
            gl: WebGLRenderingContext;

            // 822 obf: e._die
            method_5523: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 822 obf: e.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 822 obf: e._djn
            method_5524: () => unknown;

            // 822 obf: e._djg
            getTextureAnistropicFilter: () => unknown;

            // 822 obf: e._djq
            method_5525: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 822 obf: e._djh
            method_5526: () => unknown;

            // 822 obf: e._djk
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
        this.field_7407 = arg0;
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
        if (this.floatTexels && !this.field_7407.isTextureFloatSupported()) {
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
        (BrowserRuntime.method_5463 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_7201
        );
    }

    // 822 obf: e.dps._kb
    destroy(): void {
        if (this.glTextureId !== -1) {
            this.field_7407.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_5513(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 822 obf: e.dps._gxd
    getTexMemoryUsage(): number {
        return this.textureMemoryUsage;
    }

    // 822 obf: e.dps.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 822 obf: e.dps._ke
    getWidth(): number {
        return this.width;
    }

    // 822 obf: e.dps._kg
    getHeight(): number {
        return this.height;
    }

    // 822 obf: e.dps._gbs
    getTextureId(): number {
        if (this.glTextureId === -1) {
            throw new Error('1812 ');
        }
        return this.glTextureId;
    }

    // 822 obf: e.dps._kd
    isFloatTexture(): boolean {
        return this.floatTexels;
    }

    // 822 obf: e.dps._gxe
    isMipmapsDirty(): boolean {
        return this.mipmapsDirty;
    }

    // 822 obf: e.dps._gxg
    method_5527(): unknown {
        if (this.field_7441 === undefined) {
            this.field_7441 = this.field_7407.method_5523(this.width, this.height, this.materialRgba);
        }
        return this.field_7441;
    }

    // 822 obf: e.dps._ccj
    uploadState(arg0?: number): undefined {
        if (this.field_7407.gl === undefined) {
            return;
        }
        const var1 = this.field_7407.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_7407.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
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

            if (this.field_7407.method_5524() && this.field_7407.getTextureAnistropicFilter()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_7407.method_5525().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_7407.method_5526()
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

    // 822 obf: e.dps._gxk
    updateRegion(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 822 obf: e.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_7407.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('1813 ');
            }
            const var1 = this.field_7407.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_7407.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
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
            this.field_7441 = undefined;
        }
    }

    // 822 obf: e.dps._gxm
    generateMipmaps(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_7407.gl;
            this.field_7407.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 822 obf: e.dps._gxo
    setFilterAnistropic(arg0: boolean): undefined {
        if (!this.field_7407.getTextureAnistropicFilter()) {
            return;
        }
        if (arg0) {
            this.field_7407.bindTexture(TextureUnits.TEXTURE_OPS, this.getTextureId(), this.field_7407.gl.TEXTURE_2D);
        }
        const var1 = this.field_7407.method_5524() ? this.field_7407.getMaxAnisotropy() : 1;
        this.field_7407.gl.texParameterf(
            this.field_7407.gl.TEXTURE_2D,
            this.field_7407.method_5525().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
