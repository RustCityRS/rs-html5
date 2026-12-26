import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 789 obf: bootstrap.bgk
export class Texture2D {
    // 789 obf: bootstrap.bgk._bj
    field_259: {
        method_171: () => unknown;
        gl: WebGLRenderingContext;
        method_172: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_173: () => unknown;
        method_174: () => unknown;
        method_175: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_176: () => unknown;
        method_177: () => number;
    };
    // 789 obf: bootstrap.bgk._bpl
    materialRgba: ArrayBuffer | null;
    // 789 obf: bootstrap.bgk.width
    width: number;
    // 789 obf: bootstrap.bgk.height
    height: number;
    // 789 obf: bootstrap.bgk._eus
    field_260: unknown;
    // 789 obf: bootstrap.bgk._eug
    glTextureId: number;
    // 789 obf: bootstrap.bgk._euh
    field_261: number;
    // 789 obf: bootstrap.bgk._euj
    field_262: boolean;
    // 789 obf: bootstrap.bgk._euk
    mipmap: boolean;
    // 789 obf: bootstrap.bgk.filter
    filter: boolean;
    // 789 obf: bootstrap.bgk._ehz
    floatTexels: boolean;
    // 789 obf: bootstrap.bgk._eul
    mipmapsDirty: boolean;
    // 789 obf: bootstrap.bgk._eum
    field_263: boolean;
    // 789 obf: bootstrap.bim._fsu
    method_165!: typeof RenderResource.prototype.method_165;
    // 789 obf: bootstrap.bim._jxe
    method_166!: typeof RenderResource.prototype.method_166;
    // 789 obf: bootstrap.bim._jxf
    method_167!: typeof RenderResource.prototype.method_167;
    // 789 obf: bootstrap.bim._jxh
    method_168!: typeof RenderResource.prototype.method_168;
    // 789 obf: bootstrap.bim._bnu
    method_163!: typeof RenderResource.prototype.method_163;
    // 789 obf: bootstrap.bim._eiq
    method_164!: typeof RenderResource.prototype.method_164;
    // 789 obf: bootstrap.bim._jwz
    field_233: number | undefined;
    // 789 obf: bootstrap.bim._jxb
    field_234!: number;
    // 789 obf: bootstrap.bim._frx
    field_235!: number;
    // 789 obf: bootstrap.bim._jxc
    field_236!: boolean;

    // 789 obf: bootstrap.bgk.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._lvd
            method_171: () => unknown;
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap._nhu
            method_172: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 789 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 789 obf: bootstrap._lvs
            method_173: () => unknown;

            // 789 obf: bootstrap._lvj
            method_174: () => unknown;

            // 789 obf: bootstrap._lvv
            method_175: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 789 obf: bootstrap._lvl
            method_176: () => unknown;

            // 789 obf: bootstrap._lvp
            method_177: () => number;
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
    // 789 obf: bootstrap.bgk.<init>
    constructor(
        arg0?: {
            // 789 obf: bootstrap._lvd
            method_171: () => unknown;
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap._nhu
            method_172: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 789 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 789 obf: bootstrap._lvs
            method_173: () => unknown;

            // 789 obf: bootstrap._lvj
            method_174: () => unknown;

            // 789 obf: bootstrap._lvv
            method_175: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 789 obf: bootstrap._lvl
            method_176: () => unknown;

            // 789 obf: bootstrap._lvp
            method_177: () => number;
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
            throw new Error('579 ');
        }
        this.field_259 = arg0;
        this.materialRgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.glTextureId = -1;
        this.field_261 = 0;
        this.field_262 = true;
        if (arg6 !== undefined) {
            this.field_262 = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('580 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_259.method_171()) {
            throw new Error('581 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.field_263 = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.field_262 = false;
        }
        (BrowserRuntime.method_36 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_222
        );
    }

    // 789 obf: bootstrap.bgk._jc
    method_135(): void {
        if (this.glTextureId !== -1) {
            this.field_259.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_170(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 789 obf: bootstrap.bgk._eun
    method_162(): number {
        return this.field_261;
    }

    // 789 obf: bootstrap.bgk.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 789 obf: bootstrap.bgk._eif
    getWidth(): number {
        return this.width;
    }

    // 789 obf: bootstrap.bgk._eih
    getHeight(): number {
        return this.height;
    }

    // 789 obf: bootstrap.bgk._eup
    method_178(): number {
        if (this.glTextureId === -1) {
            throw new Error('582 ');
        }
        return this.glTextureId;
    }

    // 789 obf: bootstrap.bgk._eie
    method_179(): boolean {
        return this.floatTexels;
    }

    // 789 obf: bootstrap.bgk._euq
    method_180(): boolean {
        return this.mipmapsDirty;
    }

    // 789 obf: bootstrap.bgk._eur
    method_181(): unknown {
        if (this.field_260 === undefined) {
            this.field_260 = this.field_259.method_172(this.width, this.height, this.materialRgba);
        }
        return this.field_260;
    }

    // 789 obf: bootstrap.bgk._bqg
    method_182(arg0?: unknown): undefined;
    method_182(this: Texture2D, arg0?: number): undefined {
        if (this.field_259.gl === undefined) {
            return;
        }
        const var1 = this.field_259.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_259.bindTexture(TextureUnits.field_243, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_262);
        if (!this.field_263) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.field_261 = this.materialRgba.byteLength;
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

            if (this.field_259.method_173() && this.field_259.method_174()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_259.method_175().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_259.method_176()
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
        this.method_185(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.materialRgba = null;
    }

    // 789 obf: bootstrap.bgk._eut
    method_183(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    method_183(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 789 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_259.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('583 ');
            }
            const var1 = this.field_259.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_259.bindTexture(TextureUnits.field_243, this.glTextureId, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_262);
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
                if (!!this.method_184) {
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
                if (this.field_262) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_260 = undefined;
        }
    }

    // 789 obf: bootstrap.bgk._euv
    method_184(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_259.gl;
            this.field_259.bindTexture(TextureUnits.field_243, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 789 obf: bootstrap.bgk._euw
    method_185(arg0: boolean): undefined {
        if (!this.field_259.method_174()) {
            return;
        }
        if (arg0) {
            this.field_259.bindTexture(TextureUnits.field_243, this.method_178(), this.field_259.gl.TEXTURE_2D);
        }
        const var1 = this.field_259.method_173() ? this.field_259.method_177() : 1;
        this.field_259.gl.texParameterf(
            this.field_259.gl.TEXTURE_2D,
            this.field_259.method_175().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
