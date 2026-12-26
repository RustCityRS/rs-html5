import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 783 obf: bootstrap.oz
export class Texture2D {
    // 783 obf: bootstrap.oz._bh
    field_159: {
        method_173: () => unknown;
        gl: WebGLRenderingContext;
        method_174: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_175: () => unknown;
        method_176: () => unknown;
        method_177: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_178: () => unknown;
        method_179: () => number;
    };
    // 783 obf: bootstrap.oz._bpf
    materialRgba: ArrayBuffer | null;
    // 783 obf: bootstrap.oz.width
    width: number;
    // 783 obf: bootstrap.oz.height
    height: number;
    // 783 obf: bootstrap.oz._esk
    field_160: unknown;
    // 783 obf: bootstrap.oz._ert
    glTextureId: number;
    // 783 obf: bootstrap.oz._erv
    field_161: number;
    // 783 obf: bootstrap.oz._erx
    field_162: boolean;
    // 783 obf: bootstrap.oz._erz
    mipmap: boolean;
    // 783 obf: bootstrap.oz.filter
    filter: boolean;
    // 783 obf: bootstrap.oz._efk
    floatTexels: boolean;
    // 783 obf: bootstrap.oz._esa
    mipmapsDirty: boolean;
    // 783 obf: bootstrap.oz._esb
    field_163: boolean;
    // 783 obf: bootstrap.bgw._fqh
    method_53!: typeof RenderResource.prototype.method_53;
    // 783 obf: bootstrap.bgw._juq
    method_65!: typeof RenderResource.prototype.method_65;
    // 783 obf: bootstrap.bgw._jus
    method_66!: typeof RenderResource.prototype.method_66;
    // 783 obf: bootstrap.bgw._juu
    method_67!: typeof RenderResource.prototype.method_67;
    // 783 obf: bootstrap.bgw._bnu
    method_51!: typeof RenderResource.prototype.method_51;
    // 783 obf: bootstrap.bgw._ege
    method_52!: typeof RenderResource.prototype.method_52;
    // 783 obf: bootstrap.bgw._jum
    field_81: number | undefined;
    // 783 obf: bootstrap.bgw._juo
    field_82!: number;
    // 783 obf: bootstrap.bgw._fpn
    field_83!: number;
    // 783 obf: bootstrap.bgw._jup
    field_84!: boolean;

    // 783 obf: bootstrap.oz.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._lqd
            method_173: () => unknown;
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap._nac
            method_174: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 783 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 783 obf: bootstrap._lqq
            method_175: () => unknown;

            // 783 obf: bootstrap._lqi
            method_176: () => unknown;

            // 783 obf: bootstrap._lqt
            method_177: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 783 obf: bootstrap._lqk
            method_178: () => unknown;

            // 783 obf: bootstrap._lqo
            method_179: () => number;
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
    // 783 obf: bootstrap.oz.<init>
    constructor(
        arg0?: {
            // 783 obf: bootstrap._lqd
            method_173: () => unknown;
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap._nac
            method_174: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 783 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 783 obf: bootstrap._lqq
            method_175: () => unknown;

            // 783 obf: bootstrap._lqi
            method_176: () => unknown;

            // 783 obf: bootstrap._lqt
            method_177: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 783 obf: bootstrap._lqk
            method_178: () => unknown;

            // 783 obf: bootstrap._lqo
            method_179: () => number;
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
            throw new Error('1041 ');
        }
        this.field_159 = arg0;
        this.materialRgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.glTextureId = -1;
        this.field_161 = 0;
        this.field_162 = true;
        if (arg6 !== undefined) {
            this.field_162 = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('1042 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_159.method_173()) {
            throw new Error('1043 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.field_163 = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.field_162 = false;
        }
        (BrowserRuntime.method_16 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_61
        );
    }

    // 783 obf: bootstrap.oz._it
    method_68(): void {
        if (this.glTextureId !== -1) {
            this.field_159.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_70(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 783 obf: bootstrap.oz._esd
    method_50(): number {
        return this.field_161;
    }

    // 783 obf: bootstrap.oz.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 783 obf: bootstrap.oz._efr
    getWidth(): number {
        return this.width;
    }

    // 783 obf: bootstrap.oz._eft
    getHeight(): number {
        return this.height;
    }

    // 783 obf: bootstrap.oz._esf
    method_180(): number {
        if (this.glTextureId === -1) {
            throw new Error('1044 ');
        }
        return this.glTextureId;
    }

    // 783 obf: bootstrap.oz._efq
    method_181(): boolean {
        return this.floatTexels;
    }

    // 783 obf: bootstrap.oz._esh
    method_182(): boolean {
        return this.mipmapsDirty;
    }

    // 783 obf: bootstrap.oz._esi
    method_183(): unknown {
        if (this.field_160 === undefined) {
            this.field_160 = this.field_159.method_174(this.width, this.height, this.materialRgba);
        }
        return this.field_160;
    }

    // 783 obf: bootstrap.oz._bpy
    method_184(arg0?: unknown): undefined;
    method_184(this: Texture2D, arg0?: number): undefined {
        if (this.field_159.gl === undefined) {
            return;
        }
        const var1 = this.field_159.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_159.bindTexture(TextureUnits.field_143, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_162);
        if (!this.field_163) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.field_161 = this.materialRgba.byteLength;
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

            if (this.field_159.method_175() && this.field_159.method_176()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_159.method_177().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_159.method_178()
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
        this.method_187(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.materialRgba = null;
    }

    // 783 obf: bootstrap.oz._esl
    method_185(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    method_185(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 783 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_159.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('1045 ');
            }
            const var1 = this.field_159.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_159.bindTexture(TextureUnits.field_143, this.glTextureId, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_162);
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
                if (!!this.method_186) {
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
                if (this.field_162) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_160 = undefined;
        }
    }

    // 783 obf: bootstrap.oz._esm
    method_186(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_159.gl;
            this.field_159.bindTexture(TextureUnits.field_143, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 783 obf: bootstrap.oz._eso
    method_187(arg0: boolean): undefined {
        if (!this.field_159.method_176()) {
            return;
        }
        if (arg0) {
            this.field_159.bindTexture(TextureUnits.field_143, this.method_180(), this.field_159.gl.TEXTURE_2D);
        }
        const var1 = this.field_159.method_175() ? this.field_159.method_179() : 1;
        this.field_159.gl.texParameterf(
            this.field_159.gl.TEXTURE_2D,
            this.field_159.method_177().TEXTURE_MAX_ANISOTROPY_EXT as number,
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
