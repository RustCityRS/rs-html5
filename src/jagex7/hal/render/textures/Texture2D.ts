import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 831 obf: bootstrap.baz
export class Texture2D {
    // 831 obf: bootstrap.baz._bh
    field_936: {
        method_435: () => unknown;
        gl: WebGLRenderingContext;
        method_436: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_437: () => unknown;
        method_438: () => unknown;
        method_439: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_440: () => unknown;
        method_441: () => number;
    };
    // 831 obf: bootstrap.baz._bqn
    materialRgba: ArrayBuffer | null;
    // 831 obf: bootstrap.baz.width
    width: number;
    // 831 obf: bootstrap.baz.height
    height: number;
    // 831 obf: bootstrap.baz._eyl
    field_1046: unknown;
    // 831 obf: bootstrap.baz._exw
    glTextureId: number;
    // 831 obf: bootstrap.baz._exy
    field_1047: number;
    // 831 obf: bootstrap.baz._exz
    field_1048: boolean;
    // 831 obf: bootstrap.baz._eya
    mipmap: boolean;
    // 831 obf: bootstrap.baz.filter
    filter: boolean;
    // 831 obf: bootstrap.baz._ekw
    floatTexels: boolean;
    // 831 obf: bootstrap.baz._eyb
    mipmapsDirty: boolean;
    // 831 obf: bootstrap.baz._eyc
    field_1049: boolean;
    // 831 obf: bootstrap.cad._fxa
    method_181!: typeof RenderResource.prototype.method_181;
    // 831 obf: bootstrap.cad._khq
    method_417!: typeof RenderResource.prototype.method_417;
    // 831 obf: bootstrap.cad._khr
    method_418!: typeof RenderResource.prototype.method_418;
    // 831 obf: bootstrap.cad._khs
    method_419!: typeof RenderResource.prototype.method_419;
    // 831 obf: bootstrap.cad._bpa
    method_179!: typeof RenderResource.prototype.method_179;
    // 831 obf: bootstrap.cad._elq
    method_180!: typeof RenderResource.prototype.method_180;
    // 831 obf: bootstrap.cad._khl
    field_1018: number | undefined;
    // 831 obf: bootstrap.cad._khm
    field_1019!: number;
    // 831 obf: bootstrap.cad._fwc
    field_1020!: number;
    // 831 obf: bootstrap.cad._kho
    field_1021!: boolean;

    // 831 obf: bootstrap.baz.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._mgu
            method_435: () => unknown;
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap._nve
            method_436: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 831 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 831 obf: bootstrap._mhh
            method_437: () => unknown;

            // 831 obf: bootstrap._mgy
            method_438: () => unknown;

            // 831 obf: bootstrap._mhj
            method_439: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 831 obf: bootstrap._mha
            method_440: () => unknown;

            // 831 obf: bootstrap._mhd
            method_441: () => number;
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
    // 831 obf: bootstrap.baz.<init>
    constructor(
        arg0?: {
            // 831 obf: bootstrap._mgu
            method_435: () => unknown;
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap._nve
            method_436: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 831 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 831 obf: bootstrap._mhh
            method_437: () => unknown;

            // 831 obf: bootstrap._mgy
            method_438: () => unknown;

            // 831 obf: bootstrap._mhj
            method_439: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 831 obf: bootstrap._mha
            method_440: () => unknown;

            // 831 obf: bootstrap._mhd
            method_441: () => number;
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
            throw new Error('146 ');
        }
        this.field_936 = arg0;
        this.materialRgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.glTextureId = -1;
        this.field_1047 = 0;
        this.field_1048 = true;
        if (arg6 !== undefined) {
            this.field_1048 = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('147 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_936.method_435()) {
            throw new Error('148 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.field_1049 = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.field_1048 = false;
        }
        (BrowserRuntime.method_36 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_861
        );
    }

    // 831 obf: bootstrap.baz._je
    method_420(): void {
        if (this.glTextureId !== -1) {
            this.field_936.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_59(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 831 obf: bootstrap.baz._eyf
    method_178(): number {
        return this.field_1047;
    }

    // 831 obf: bootstrap.baz.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 831 obf: bootstrap.baz._eld
    getWidth(): number {
        return this.width;
    }

    // 831 obf: bootstrap.baz._ele
    getHeight(): number {
        return this.height;
    }

    // 831 obf: bootstrap.baz._eyh
    method_442(): number {
        if (this.glTextureId === -1) {
            throw new Error('149 ');
        }
        return this.glTextureId;
    }

    // 831 obf: bootstrap.baz._elb
    method_443(): boolean {
        return this.floatTexels;
    }

    // 831 obf: bootstrap.baz._eyi
    method_444(): boolean {
        return this.mipmapsDirty;
    }

    // 831 obf: bootstrap.baz._eyk
    method_445(): unknown {
        if (this.field_1046 === undefined) {
            this.field_1046 = this.field_936.method_436(this.width, this.height, this.materialRgba);
        }
        return this.field_1046;
    }

    // 831 obf: bootstrap.baz._bre
    method_446(arg0?: unknown): undefined;
    method_446(this: Texture2D, arg0?: number): undefined {
        if (this.field_936.gl === undefined) {
            return;
        }
        const var1 = this.field_936.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_936.bindTexture(TextureUnits.field_1033, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_1048);
        if (!this.field_1049) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.field_1047 = this.materialRgba.byteLength;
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

            if (this.field_936.method_437() && this.field_936.method_438()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_936.method_439().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_936.method_440()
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
        this.method_449(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.materialRgba = null;
    }

    // 831 obf: bootstrap.baz._eym
    method_447(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    method_447(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 831 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_936.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('150 ');
            }
            const var1 = this.field_936.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_936.bindTexture(TextureUnits.field_1033, this.glTextureId, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_1048);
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
                if (!!this.method_448) {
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
                if (this.field_1048) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_1046 = undefined;
        }
    }

    // 831 obf: bootstrap.baz._eyn
    method_448(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_936.gl;
            this.field_936.bindTexture(TextureUnits.field_1033, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 831 obf: bootstrap.baz._eyp
    method_449(arg0: boolean): undefined {
        if (!this.field_936.method_438()) {
            return;
        }
        if (arg0) {
            this.field_936.bindTexture(TextureUnits.field_1033, this.method_442(), this.field_936.gl.TEXTURE_2D);
        }
        const var1 = this.field_936.method_437() ? this.field_936.method_441() : 1;
        this.field_936.gl.texParameterf(
            this.field_936.gl.TEXTURE_2D,
            this.field_936.method_439().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
