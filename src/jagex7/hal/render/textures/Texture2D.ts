import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 822 obf: bootstrap.ek
export class Texture2D {
    // 822 obf: bootstrap.ek._bi
    field_236: {
        method_158: () => unknown;
        gl: WebGLRenderingContext;
        method_159: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_160: () => unknown;
        method_161: () => unknown;
        method_162: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_163: () => unknown;
        method_164: () => number;
    };
    // 822 obf: bootstrap.ek._bpl
    materialRgba: ArrayBuffer | null;
    // 822 obf: bootstrap.ek.width
    width: number;
    // 822 obf: bootstrap.ek.height
    height: number;
    // 822 obf: bootstrap.ek._exv
    field_237: unknown;
    // 822 obf: bootstrap.ek._exh
    glTextureId: number;
    // 822 obf: bootstrap.ek._exi
    field_238: number;
    // 822 obf: bootstrap.ek._exk
    field_239: boolean;
    // 822 obf: bootstrap.ek._exl
    mipmap: boolean;
    // 822 obf: bootstrap.ek.filter
    filter: boolean;
    // 822 obf: bootstrap.ek._ekm
    floatTexels: boolean;
    // 822 obf: bootstrap.ek._exm
    mipmapsDirty: boolean;
    // 822 obf: bootstrap.ek._exn
    field_240: boolean;
    // 822 obf: bootstrap.bud._fwc
    method_129!: typeof RenderResource.prototype.method_129;
    // 822 obf: bootstrap.bud._kbw
    method_155!: typeof RenderResource.prototype.method_155;
    // 822 obf: bootstrap.bud._kby
    method_156!: typeof RenderResource.prototype.method_156;
    // 822 obf: bootstrap.bud._kbz
    method_157!: typeof RenderResource.prototype.method_157;
    // 822 obf: bootstrap.bud._bny
    method_127!: typeof RenderResource.prototype.method_127;
    // 822 obf: bootstrap.bud._elj
    method_128!: typeof RenderResource.prototype.method_128;
    // 822 obf: bootstrap.bud._kbr
    field_232: number | undefined;
    // 822 obf: bootstrap.bud._kbt
    field_233!: number;
    // 822 obf: bootstrap.bud._fvf
    field_234!: number;
    // 822 obf: bootstrap.bud._kbu
    field_235!: boolean;

    // 822 obf: bootstrap.ek.<init>
    constructor(
        arg0: {
            // 822 obf: bootstrap._mao
            method_158: () => unknown;
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap._npo
            method_159: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 822 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 822 obf: bootstrap._mbf
            method_160: () => unknown;

            // 822 obf: bootstrap._maw
            method_161: () => unknown;

            // 822 obf: bootstrap._mbi
            method_162: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 822 obf: bootstrap._maz
            method_163: () => unknown;

            // 822 obf: bootstrap._mbc
            method_164: () => number;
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
    // 822 obf: bootstrap.ek.<init>
    constructor(
        arg0?: {
            // 822 obf: bootstrap._mao
            method_158: () => unknown;
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap._npo
            method_159: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 822 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 822 obf: bootstrap._mbf
            method_160: () => unknown;

            // 822 obf: bootstrap._maw
            method_161: () => unknown;

            // 822 obf: bootstrap._mbi
            method_162: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 822 obf: bootstrap._maz
            method_163: () => unknown;

            // 822 obf: bootstrap._mbc
            method_164: () => number;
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
            throw new Error('883 ');
        }
        this.field_236 = arg0;
        this.materialRgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.glTextureId = -1;
        this.field_238 = 0;
        this.field_239 = true;
        if (arg6 !== undefined) {
            this.field_239 = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('884 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_236.method_158()) {
            throw new Error('885 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.field_240 = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.field_239 = false;
        }
        (BrowserRuntime.method_16 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_160
        );
    }

    // 822 obf: bootstrap.ek._jk
    method_150(): void {
        if (this.glTextureId !== -1) {
            this.field_236.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_143(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 822 obf: bootstrap.ek._exp
    method_126(): number {
        return this.field_238;
    }

    // 822 obf: bootstrap.ek.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 822 obf: bootstrap.ek._eku
    getWidth(): number {
        return this.width;
    }

    // 822 obf: bootstrap.ek._ekw
    getHeight(): number {
        return this.height;
    }

    // 822 obf: bootstrap.ek._exr
    method_165(): number {
        if (this.glTextureId === -1) {
            throw new Error('886 ');
        }
        return this.glTextureId;
    }

    // 822 obf: bootstrap.ek._eks
    method_166(): boolean {
        return this.floatTexels;
    }

    // 822 obf: bootstrap.ek._exs
    method_167(): boolean {
        return this.mipmapsDirty;
    }

    // 822 obf: bootstrap.ek._exu
    method_168(): unknown {
        if (this.field_237 === undefined) {
            this.field_237 = this.field_236.method_159(this.width, this.height, this.materialRgba);
        }
        return this.field_237;
    }

    // 822 obf: bootstrap.ek._bqh
    method_169(arg0?: unknown): undefined;
    method_169(this: Texture2D, arg0?: number): undefined {
        if (this.field_236.gl === undefined) {
            return;
        }
        const var1 = this.field_236.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_236.bindTexture(TextureUnits.field_217, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_239);
        if (!this.field_240) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.field_238 = this.materialRgba.byteLength;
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

            if (this.field_236.method_160() && this.field_236.method_161()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_236.method_162().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_236.method_163()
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
        this.method_172(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.materialRgba = null;
    }

    // 822 obf: bootstrap.ek._exw
    method_170(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    method_170(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 822 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_236.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('887 ');
            }
            const var1 = this.field_236.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_236.bindTexture(TextureUnits.field_217, this.glTextureId, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_239);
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
                if (!!this.method_171) {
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
                if (this.field_239) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_237 = undefined;
        }
    }

    // 822 obf: bootstrap.ek._exy
    method_171(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_236.gl;
            this.field_236.bindTexture(TextureUnits.field_217, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 822 obf: bootstrap.ek._eya
    method_172(arg0: boolean): undefined {
        if (!this.field_236.method_161()) {
            return;
        }
        if (arg0) {
            this.field_236.bindTexture(TextureUnits.field_217, this.method_165(), this.field_236.gl.TEXTURE_2D);
        }
        const var1 = this.field_236.method_160() ? this.field_236.method_164() : 1;
        this.field_236.gl.texParameterf(
            this.field_236.gl.TEXTURE_2D,
            this.field_236.method_162().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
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
