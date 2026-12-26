import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 783 obf: g.erp
export class Texture2D {
    // 783 obf: g.erp._bi
    field_8390: {
        isTextureFloatSupported: () => unknown;
        gl: WebGLRenderingContext;
        method_6229: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_6230: () => unknown;
        getTextureAnistropicFilter: () => unknown;
        method_6231: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_6232: () => unknown;
        getMaxAnisotropy: () => number;
    };
    // 783 obf: g.erp._wu
    rgba: ArrayBuffer | null;
    // 783 obf: g.erp.width
    width: number;
    // 783 obf: g.erp.height
    height: number;
    // 783 obf: g.erp._gxi
    field_8391: unknown;
    // 783 obf: g.erp._gwx
    glTextureId: number;
    // 783 obf: g.erp._gwy
    textureMemoryUsage: number;
    // 783 obf: g.erp._gwz
    flipY: boolean;
    // 783 obf: g.erp._gxa
    mipmap: boolean;
    // 783 obf: g.erp.filter
    filter: boolean;
    // 783 obf: g.erp._jq
    floatTexels: boolean;
    // 783 obf: g.erp._gxb
    mipmapsDirty: boolean;
    // 783 obf: g.erp._jz
    depthTexture: boolean;
    // 783 obf: g.fnv._hre
    getEntityType!: typeof RenderResource.prototype.getEntityType;
    // 783 obf: g.fnv._qcr
    incRefCount!: typeof RenderResource.prototype.incRefCount;
    // 783 obf: g.fnv._qcs
    decRefCount!: typeof RenderResource.prototype.decRefCount;
    // 783 obf: g.fnv._qct
    getRefCount!: typeof RenderResource.prototype.getRefCount;
    // 783 obf: g.fnv._cak
    getVboMemoryUsage!: typeof RenderResource.prototype.getVboMemoryUsage;
    // 783 obf: g.fnv._kp
    getFboMemoryUsage!: typeof RenderResource.prototype.getFboMemoryUsage;
    // 783 obf: g.fnv._qco
    trackerResourceID: number | undefined;
    // 783 obf: g.fnv._qcp
    referenceCount!: number;
    // 783 obf: g.fnv._hqj
    entityType!: number;
    // 783 obf: g.fnv._llj
    destroyed!: boolean;

    // 783 obf: g.erp.<init>
    constructor(
        arg0: {
            // 783 obf: g._djc
            isTextureFloatSupported: () => unknown;
            // 783 obf: g.gl
            gl: WebGLRenderingContext;

            // 783 obf: g._die
            method_6229: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 783 obf: g.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 783 obf: g._djn
            method_6230: () => unknown;

            // 783 obf: g._djg
            getTextureAnistropicFilter: () => unknown;

            // 783 obf: g._djq
            method_6231: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 783 obf: g._djh
            method_6232: () => unknown;

            // 783 obf: g._djk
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
    // 783 obf: g.erp.<init>
    constructor(
        arg0?: {
            // 783 obf: g._djc
            isTextureFloatSupported: () => unknown;
            // 783 obf: g.gl
            gl: WebGLRenderingContext;

            // 783 obf: g._die
            method_6229: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 783 obf: g.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 783 obf: g._djn
            method_6230: () => unknown;

            // 783 obf: g._djg
            getTextureAnistropicFilter: () => unknown;

            // 783 obf: g._djq
            method_6231: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 783 obf: g._djh
            method_6232: () => unknown;

            // 783 obf: g._djk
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
        this.field_8390 = arg0;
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
        if (this.floatTexels && !this.field_8390.isTextureFloatSupported()) {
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
        (BrowserRuntime.method_6178 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_8370
        );
    }

    // 783 obf: g.erp._kb
    destroy(): void {
        if (this.glTextureId !== -1) {
            this.field_8390.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_6228(this.rgba!);
            this.rgba = null;
        }
    }

    // 783 obf: g.erp._gxd
    getTexMemoryUsage(): number {
        return this.textureMemoryUsage;
    }

    // 783 obf: g.erp.getData
    getData(): ArrayBuffer | null {
        return this.rgba;
    }

    // 783 obf: g.erp._ke
    getWidth(): number {
        return this.width;
    }

    // 783 obf: g.erp._kg
    getHeight(): number {
        return this.height;
    }

    // 783 obf: g.erp._gbs
    getTextureId(): number {
        if (this.glTextureId === -1) {
            throw new Error('2536 ');
        }
        return this.glTextureId;
    }

    // 783 obf: g.erp._kd
    isFloatTexture(): boolean {
        return this.floatTexels;
    }

    // 783 obf: g.erp._gxe
    isMipmapsDirty(): boolean {
        return this.mipmapsDirty;
    }

    // 783 obf: g.erp._gxg
    method_6233(): unknown {
        if (this.field_8391 === undefined) {
            this.field_8391 = this.field_8390.method_6229(this.width, this.height, this.rgba);
        }
        return this.field_8391;
    }

    // 783 obf: g.erp._ccj
    uploadState(arg0?: number): undefined {
        if (this.field_8390.gl === undefined) {
            return;
        }
        const var1 = this.field_8390.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_8390.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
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

            if (this.field_8390.method_6230() && this.field_8390.getTextureAnistropicFilter()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_8390.method_6231().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_8390.method_6232()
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

    // 783 obf: g.erp._gxk
    updateRegion(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 783 obf: g.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_8390.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('2537 ');
            }
            const var1 = this.field_8390.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_8390.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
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
            this.field_8391 = undefined;
        }
    }

    // 783 obf: g.erp._gxm
    generateMipmaps(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_8390.gl;
            this.field_8390.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 783 obf: g.erp._gxo
    setFilterAnistropic(arg0: boolean): undefined {
        if (!this.field_8390.getTextureAnistropicFilter()) {
            return;
        }
        if (arg0) {
            this.field_8390.bindTexture(TextureUnits.TEXTURE_OPS, this.getTextureId(), this.field_8390.gl.TEXTURE_2D);
        }
        const var1 = this.field_8390.method_6230() ? this.field_8390.getMaxAnisotropy() : 1;
        this.field_8390.gl.texParameterf(
            this.field_8390.gl.TEXTURE_2D,
            this.field_8390.method_6231().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8169', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
