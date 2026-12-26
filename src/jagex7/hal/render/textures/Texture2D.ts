import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 854 obf: bootstrap.yq
export class Texture2D {
    // 854 obf: bootstrap.yq._bi
    field_261: {
        method_305: () => unknown;
        gl: WebGLRenderingContext;
        method_306: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_307: () => unknown;
        method_308: () => unknown;
        method_309: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_310: () => unknown;
        method_311: () => number;
    };
    // 854 obf: bootstrap.yq._bpt
    materialRgba: ArrayBuffer | null;
    // 854 obf: bootstrap.yq.width
    width: number;
    // 854 obf: bootstrap.yq.height
    height: number;
    // 854 obf: bootstrap.yq._evi
    field_437: unknown;
    // 854 obf: bootstrap.yq._euu
    glTextureId: number;
    // 854 obf: bootstrap.yq._euv
    field_438: number;
    // 854 obf: bootstrap.yq._eux
    field_439: boolean;
    // 854 obf: bootstrap.yq._euz
    mipmap: boolean;
    // 854 obf: bootstrap.yq.filter
    filter: boolean;
    // 854 obf: bootstrap.yq._eih
    floatTexels: boolean;
    // 854 obf: bootstrap.yq._evb
    mipmapsDirty: boolean;
    // 854 obf: bootstrap.yq._evc
    field_440: boolean;
    // 854 obf: bootstrap.fw._fui
    method_300!: typeof RenderResource.prototype.method_300;
    // 854 obf: bootstrap.fw._kfe
    method_129!: typeof RenderResource.prototype.method_129;
    // 854 obf: bootstrap.fw._kfg
    method_128!: typeof RenderResource.prototype.method_128;
    // 854 obf: bootstrap.fw._kfh
    method_301!: typeof RenderResource.prototype.method_301;
    // 854 obf: bootstrap.fw._boi
    method_298!: typeof RenderResource.prototype.method_298;
    // 854 obf: bootstrap.fw._eiz
    method_299!: typeof RenderResource.prototype.method_299;
    // 854 obf: bootstrap.fw._kfb
    field_433: number | undefined;
    // 854 obf: bootstrap.fw._kfc
    field_434!: number;
    // 854 obf: bootstrap.fw._ftn
    field_435!: number;
    // 854 obf: bootstrap.fw._kfd
    field_436!: boolean;

    // 854 obf: bootstrap.yq.<init>
    constructor(
        arg0: {
            // 854 obf: bootstrap._mfo
            method_305: () => unknown;
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap._nuf
            method_306: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 854 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 854 obf: bootstrap._mfy
            method_307: () => unknown;

            // 854 obf: bootstrap._mfs
            method_308: () => unknown;

            // 854 obf: bootstrap._mgc
            method_309: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 854 obf: bootstrap._mft
            method_310: () => unknown;

            // 854 obf: bootstrap._mfw
            method_311: () => number;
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
    // 854 obf: bootstrap.yq.<init>
    constructor(
        arg0?: {
            // 854 obf: bootstrap._mfo
            method_305: () => unknown;
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap._nuf
            method_306: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 854 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 854 obf: bootstrap._mfy
            method_307: () => unknown;

            // 854 obf: bootstrap._mfs
            method_308: () => unknown;

            // 854 obf: bootstrap._mgc
            method_309: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 854 obf: bootstrap._mft
            method_310: () => unknown;

            // 854 obf: bootstrap._mfw
            method_311: () => number;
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
            throw new Error('1146 ');
        }
        this.field_261 = arg0;
        this.materialRgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.glTextureId = -1;
        this.field_438 = 0;
        this.field_439 = true;
        if (arg6 !== undefined) {
            this.field_439 = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('1147 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_261.method_305()) {
            throw new Error('1148 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.field_440 = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.field_439 = false;
        }
        (BrowserRuntime.method_16 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_422
        );
    }

    // 854 obf: bootstrap.yq._jl
    method_302(): void {
        if (this.glTextureId !== -1) {
            this.field_261.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_304(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 854 obf: bootstrap.yq._evd
    method_297(): number {
        return this.field_438;
    }

    // 854 obf: bootstrap.yq.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 854 obf: bootstrap.yq._eil
    getWidth(): number {
        return this.width;
    }

    // 854 obf: bootstrap.yq._eim
    getHeight(): number {
        return this.height;
    }

    // 854 obf: bootstrap.yq._eve
    method_130(): number {
        if (this.glTextureId === -1) {
            throw new Error('1149 ');
        }
        return this.glTextureId;
    }

    // 854 obf: bootstrap.yq._eik
    method_312(): boolean {
        return this.floatTexels;
    }

    // 854 obf: bootstrap.yq._evg
    method_313(): boolean {
        return this.mipmapsDirty;
    }

    // 854 obf: bootstrap.yq._evh
    method_314(): unknown {
        if (this.field_437 === undefined) {
            this.field_437 = this.field_261.method_306(this.width, this.height, this.materialRgba);
        }
        return this.field_437;
    }

    // 854 obf: bootstrap.yq._bqo
    method_315(arg0?: unknown): undefined;
    method_315(this: Texture2D, arg0?: number): undefined {
        if (this.field_261.gl === undefined) {
            return;
        }
        const var1 = this.field_261.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_261.bindTexture(TextureUnits.field_246, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_439);
        if (!this.field_440) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.field_438 = this.materialRgba.byteLength;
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

            if (this.field_261.method_307() && this.field_261.method_308()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_261.method_309().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_261.method_310()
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
        this.method_318(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.materialRgba = null;
    }

    // 854 obf: bootstrap.yq._evj
    method_316(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    method_316(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 854 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_261.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('1150 ');
            }
            const var1 = this.field_261.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_261.bindTexture(TextureUnits.field_246, this.glTextureId, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_439);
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
                if (!!this.method_317) {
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
                if (this.field_439) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_437 = undefined;
        }
    }

    // 854 obf: bootstrap.yq._evl
    method_317(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_261.gl;
            this.field_261.bindTexture(TextureUnits.field_246, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 854 obf: bootstrap.yq._evm
    method_318(arg0: boolean): undefined {
        if (!this.field_261.method_308()) {
            return;
        }
        if (arg0) {
            this.field_261.bindTexture(TextureUnits.field_246, this.method_130(), this.field_261.gl.TEXTURE_2D);
        }
        const var1 = this.field_261.method_307() ? this.field_261.method_311() : 1;
        this.field_261.gl.texParameterf(
            this.field_261.gl.TEXTURE_2D,
            this.field_261.method_309().TEXTURE_MAX_ANISOTROPY_EXT as number,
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
