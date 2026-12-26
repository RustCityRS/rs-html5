import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 855 obf: bootstrap.zw
export class Texture2D {
    // 855 obf: bootstrap.zw._bi
    field_129: {
        method_94: () => unknown;
        gl: WebGLRenderingContext;
        method_95: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_96: () => unknown;
        method_97: () => unknown;
        method_98: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_99: () => unknown;
        method_100: () => number;
    };
    // 855 obf: bootstrap.zw._bpn
    materialRgba: ArrayBuffer | null;
    // 855 obf: bootstrap.zw.width
    width: number;
    // 855 obf: bootstrap.zw.height
    height: number;
    // 855 obf: bootstrap.zw._euh
    field_130: unknown;
    // 855 obf: bootstrap.zw._etp
    glTextureId: number;
    // 855 obf: bootstrap.zw._etq
    field_131: number;
    // 855 obf: bootstrap.zw._etr
    field_132: boolean;
    // 855 obf: bootstrap.zw._ett
    mipmap: boolean;
    // 855 obf: bootstrap.zw.filter
    filter: boolean;
    // 855 obf: bootstrap.zw._ehl
    floatTexels: boolean;
    // 855 obf: bootstrap.zw._etv
    mipmapsDirty: boolean;
    // 855 obf: bootstrap.zw._etx
    field_133: boolean;
    // 855 obf: bootstrap.bhq._fuk
    method_89!: typeof RenderResource.prototype.method_89;
    // 855 obf: bootstrap.bhq._kfo
    method_90!: typeof RenderResource.prototype.method_90;
    // 855 obf: bootstrap.bhq._kfp
    method_91!: typeof RenderResource.prototype.method_91;
    // 855 obf: bootstrap.bhq._kfr
    method_92!: typeof RenderResource.prototype.method_92;
    // 855 obf: bootstrap.bhq._boa
    method_87!: typeof RenderResource.prototype.method_87;
    // 855 obf: bootstrap.bhq._eib
    method_88!: typeof RenderResource.prototype.method_88;
    // 855 obf: bootstrap.bhq._kfk
    field_125: number | undefined;
    // 855 obf: bootstrap.bhq._kfl
    field_126!: number;
    // 855 obf: bootstrap.bhq._ftj
    field_127!: number;
    // 855 obf: bootstrap.bhq._kfn
    field_128!: boolean;

    // 855 obf: bootstrap.zw.<init>
    constructor(
        arg0: {
            // 855 obf: bootstrap._mfy
            method_94: () => unknown;
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap._nuk
            method_95: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 855 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 855 obf: bootstrap._mgl
            method_96: () => unknown;

            // 855 obf: bootstrap._mgd
            method_97: () => unknown;

            // 855 obf: bootstrap._mgn
            method_98: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 855 obf: bootstrap._mgf
            method_99: () => unknown;

            // 855 obf: bootstrap._mgi
            method_100: () => number;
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
    // 855 obf: bootstrap.zw.<init>
    constructor(
        arg0?: {
            // 855 obf: bootstrap._mfy
            method_94: () => unknown;
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap._nuk
            method_95: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 855 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 855 obf: bootstrap._mgl
            method_96: () => unknown;

            // 855 obf: bootstrap._mgd
            method_97: () => unknown;

            // 855 obf: bootstrap._mgn
            method_98: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 855 obf: bootstrap._mgf
            method_99: () => unknown;

            // 855 obf: bootstrap._mgi
            method_100: () => number;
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
            throw new Error('937 ');
        }
        this.field_129 = arg0;
        this.materialRgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.glTextureId = -1;
        this.field_131 = 0;
        this.field_132 = true;
        if (arg6 !== undefined) {
            this.field_132 = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('938 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_129.method_94()) {
            throw new Error('939 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.field_133 = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.field_132 = false;
        }
        (BrowserRuntime.method_16 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_114
        );
    }

    // 855 obf: bootstrap.zw._jd
    method_93(): void {
        if (this.glTextureId !== -1) {
            this.field_129.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            ArrayBufferRecycler_.method_80(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 855 obf: bootstrap.zw._etz
    method_86(): number {
        return this.field_131;
    }

    // 855 obf: bootstrap.zw.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 855 obf: bootstrap.zw._ehq
    getWidth(): number {
        return this.width;
    }

    // 855 obf: bootstrap.zw._ehs
    getHeight(): number {
        return this.height;
    }

    // 855 obf: bootstrap.zw._eub
    method_101(): number {
        if (this.glTextureId === -1) {
            throw new Error('940 ');
        }
        return this.glTextureId;
    }

    // 855 obf: bootstrap.zw._eho
    method_102(): boolean {
        return this.floatTexels;
    }

    // 855 obf: bootstrap.zw._eud
    method_103(): boolean {
        return this.mipmapsDirty;
    }

    // 855 obf: bootstrap.zw._euf
    method_104(): unknown {
        if (this.field_130 === undefined) {
            this.field_130 = this.field_129.method_95(this.width, this.height, this.materialRgba);
        }
        return this.field_130;
    }

    // 855 obf: bootstrap.zw._bqg
    method_105(arg0?: unknown): undefined;
    method_105(this: Texture2D, arg0?: number): undefined {
        if (this.field_129.gl === undefined) {
            return;
        }
        const var1 = this.field_129.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_129.bindTexture(TextureUnits.field_95, this.glTextureId, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_132);
        if (!this.field_133) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.field_131 = this.materialRgba.byteLength;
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

            if (this.field_129.method_96() && this.field_129.method_97()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_129.method_98().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_129.method_99()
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
        this.method_108(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.materialRgba = null;
    }

    // 855 obf: bootstrap.zw._eui
    method_106(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    method_106(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 855 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_129.gl !== undefined) {
            if (this.glTextureId === -1) {
                throw new Error('941 ');
            }
            const var1 = this.field_129.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_129.bindTexture(TextureUnits.field_95, this.glTextureId, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_132);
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
                if (!!this.method_107) {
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
                if (this.field_132) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_130 = undefined;
        }
    }

    // 855 obf: bootstrap.zw._euk
    method_107(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_129.gl;
            this.field_129.bindTexture(TextureUnits.field_95, this.glTextureId, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 855 obf: bootstrap.zw._eum
    method_108(arg0: boolean): undefined {
        if (!this.field_129.method_97()) {
            return;
        }
        if (arg0) {
            this.field_129.bindTexture(TextureUnits.field_95, this.method_101(), this.field_129.gl.TEXTURE_2D);
        }
        const var1 = this.field_129.method_96() ? this.field_129.method_100() : 1;
        this.field_129.gl.texParameterf(
            this.field_129.gl.TEXTURE_2D,
            this.field_129.method_98().TEXTURE_MAX_ANISOTROPY_EXT as number,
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
