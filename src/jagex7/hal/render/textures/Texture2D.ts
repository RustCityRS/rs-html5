import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 858 obf: bootstrap.vr
export class Texture2D {
    // 858 obf: bootstrap.vr._bg
    field_33: {
        isTextureFloatSupported: () => unknown;
        gl: WebGLRenderingContext;
        method_158: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_159: () => unknown;
        getTextureAnistropicFilter: () => unknown;
        method_160: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_161: () => unknown;
        getMaxAnisotropy: () => number;
    };
    // 858 obf: bootstrap.vr._bqf
    materialRgba: ArrayBuffer | null;
    // 858 obf: bootstrap.vr.width
    width: number;
    // 858 obf: bootstrap.vr.height
    height: number;
    // 858 obf: bootstrap.vr._eun
    field_329: unknown;
    // 858 obf: bootstrap.vr._eub
    glTextureId: number;
    // 858 obf: bootstrap.vr._euc
    textureMemoryUsage: number;
    // 858 obf: bootstrap.vr._eue
    flipY: boolean;
    // 858 obf: bootstrap.vr._euf
    mipmap: boolean;
    // 858 obf: bootstrap.vr.filter
    filter: boolean;
    // 858 obf: bootstrap.vr._ehz
    floatTexels: boolean;
    // 858 obf: bootstrap.vr._eug
    mipmapsDirty: boolean;
    // 858 obf: bootstrap.vr._euh
    depthTexture: boolean;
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

    // 858 obf: bootstrap.vr.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._mfm
            isTextureFloatSupported: () => unknown;
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap._nuf
            method_158: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 858 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 858 obf: bootstrap._mfz
            method_159: () => unknown;

            // 858 obf: bootstrap._mfr
            getTextureAnistropicFilter: () => unknown;

            // 858 obf: bootstrap._mgc
            method_160: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 858 obf: bootstrap._mft
            method_161: () => unknown;

            // 858 obf: bootstrap._mfx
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
    // 858 obf: bootstrap.vr.<init>
    constructor(
        arg0?: {
            // 858 obf: bootstrap._mfm
            isTextureFloatSupported: () => unknown;
            // 858 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 858 obf: bootstrap._nuf
            method_158: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 858 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 858 obf: bootstrap._mfz
            method_159: () => unknown;

            // 858 obf: bootstrap._mfr
            getTextureAnistropicFilter: () => unknown;

            // 858 obf: bootstrap._mgc
            method_160: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 858 obf: bootstrap._mft
            method_161: () => unknown;

            // 858 obf: bootstrap._mfx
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
            throw new Error('1010 ');
        }
        this.field_33 = arg0;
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
            throw new Error('1011 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_33.isTextureFloatSupported()) {
            throw new Error('1012 ');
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
        (BrowserRuntime.method_15 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_253
        );
    }

    // 858 obf: bootstrap.vr._iv
    destroy(): void {
        if (this.glTextureId !== -1) {
            this.field_33.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_131(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 858 obf: bootstrap.vr._eui
    getTexMemoryUsage(): number {
        return this.textureMemoryUsage;
    }

    // 858 obf: bootstrap.vr.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 858 obf: bootstrap.vr._eie
    getWidth(): number {
        return this.width;
    }

    // 858 obf: bootstrap.vr._eig
    getHeight(): number {
        return this.height;
    }

    // 858 obf: bootstrap.vr._euj
    getTextureId(): number {
        if (this.glTextureId === -1) {
            throw new Error('1013 ');
        }
        return this.glTextureId;
    }

    // 858 obf: bootstrap.vr._eid
    isFloatTexture(): boolean {
        return this.floatTexels;
    }

    // 858 obf: bootstrap.vr._eul
    isMipmapsDirty(): boolean {
        return this.mipmapsDirty;
    }

    // 858 obf: bootstrap.vr._eum
    method_162(): unknown {
        if (this.field_329 === undefined) {
            this.field_329 = this.field_33.method_158(this.width, this.height, this.materialRgba);
        }
        return this.field_329;
    }

    // 858 obf: bootstrap.vr._bra
    uploadState(arg0?: unknown): undefined;
    uploadState(this: Texture2D, arg0?: number): undefined {
        if (this.field_33.gl === undefined) {
            return;
        }
        const var1 = this.field_33.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_33.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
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

            if (this.field_33.method_159() && this.field_33.getTextureAnistropicFilter()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_33.method_160().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_33.method_161()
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

    // 858 obf: bootstrap.vr._eup
    updateRegion(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 858 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    updateRegion(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 858 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_33.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('1014 ');
            }
            const var1 = this.field_33.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_33.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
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
            this.field_329 = undefined;
        }
    }

    // 858 obf: bootstrap.vr._euq
    generateMipmaps(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_33.gl;
            this.field_33.bindTexture(TextureUnits.TEXTURE_OPS, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 858 obf: bootstrap.vr._eur
    setFilterAnistropic(arg0: boolean): undefined {
        if (!this.field_33.getTextureAnistropicFilter()) {
            return;
        }
        if (arg0) {
            this.field_33.bindTexture(TextureUnits.TEXTURE_OPS, this.getTextureId(), this.field_33.gl.TEXTURE_2D);
        }
        const var1 = this.field_33.method_159() ? this.field_33.getMaxAnisotropy() : 1;
        this.field_33.gl.texParameterf(this.field_33.gl.TEXTURE_2D, this.field_33.method_160().TEXTURE_MAX_ANISOTROPY_EXT as number, var1);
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
