import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { ArrayBufferRecycler_ } from '../../../core/memory/ArrayBufferRecycler';
import { RenderResource } from '../../../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../../../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../../../graphics/runetek7/materials/textures/TextureUnits';

// 780 obf: bootstrap.bcx
export class Texture2D {
    // 780 obf: bootstrap.bcx._bk
    field_266: {
        method_608: () => unknown;
        gl: WebGLRenderingContext;
        method_609: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;
        bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;
        method_610: () => unknown;
        method_134: () => unknown;
        method_611: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };
        method_612: () => unknown;
        method_613: () => number;
    };
    // 780 obf: bootstrap.bcx._bpj
    materialRgba: ArrayBuffer | null;
    // 780 obf: bootstrap.bcx.width
    width: number;
    // 780 obf: bootstrap.bcx.height
    height: number;
    // 780 obf: bootstrap.bcx._esx
    field_857: unknown;
    // 780 obf: bootstrap.bcx._esl
    field_858: number;
    // 780 obf: bootstrap.bcx._esm
    field_859: number;
    // 780 obf: bootstrap.bcx._esn
    field_860: boolean;
    // 780 obf: bootstrap.bcx._eso
    mipmap: boolean;
    // 780 obf: bootstrap.bcx.filter
    filter: boolean;
    // 780 obf: bootstrap.bcx._efz
    floatTexels: boolean;
    // 780 obf: bootstrap.bcx._esp
    mipmapsDirty: boolean;
    // 780 obf: bootstrap.bcx._esr
    field_861: boolean;
    // 780 obf: bootstrap.bzj._fql
    method_604!: typeof RenderResource.prototype.method_604;
    // 780 obf: bootstrap.bzj._juh
    method_574!: typeof RenderResource.prototype.method_574;
    // 780 obf: bootstrap.bzj._juj
    method_582!: typeof RenderResource.prototype.method_582;
    // 780 obf: bootstrap.bzj._juk
    method_606!: typeof RenderResource.prototype.method_606;
    // 780 obf: bootstrap.bzj._bof
    method_602!: typeof RenderResource.prototype.method_602;
    // 780 obf: bootstrap.bzj._egq
    method_603!: typeof RenderResource.prototype.method_603;
    // 780 obf: bootstrap.bzj._jub
    field_853: number | undefined;
    // 780 obf: bootstrap.bzj._jud
    field_854!: number;
    // 780 obf: bootstrap.bzj._fpm
    field_855!: number;
    // 780 obf: bootstrap.bzj._juf
    field_856!: boolean;

    // 780 obf: bootstrap.bcx.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap._lqt
            method_608: () => unknown;
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap._nba
            method_609: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 780 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 780 obf: bootstrap._lrh
            method_610: () => unknown;

            // 780 obf: bootstrap._lqy
            method_134: () => unknown;

            // 780 obf: bootstrap._lrl
            method_611: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 780 obf: bootstrap._lra
            method_612: () => unknown;

            // 780 obf: bootstrap._lre
            method_613: () => number;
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
    // 780 obf: bootstrap.bcx.<init>
    constructor(
        arg0?: {
            // 780 obf: bootstrap._lqt
            method_608: () => unknown;
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap._nba
            method_609: (arg0: number, arg1: number, arg2: ArrayBuffer | null) => unknown;

            // 780 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: unknown) => void;

            // 780 obf: bootstrap._lrh
            method_610: () => unknown;

            // 780 obf: bootstrap._lqy
            method_134: () => unknown;

            // 780 obf: bootstrap._lrl
            method_611: () => { TEXTURE_MAX_ANISOTROPY_EXT: unknown };

            // 780 obf: bootstrap._lra
            method_612: () => unknown;

            // 780 obf: bootstrap._lre
            method_613: () => number;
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
            throw new Error('765 ');
        }
        this.field_266 = arg0;
        this.materialRgba = arg3;
        this.width = arg1;
        this.height = arg2;

        this.field_858 = -1;
        this.field_859 = 0;
        this.field_860 = true;
        if (arg6 !== undefined) {
            this.field_860 = arg6;
        }
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.width !== this.height && this.mipmap) {
            throw new Error('766 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.floatTexels = false;
        if (arg7 !== undefined) {
            this.floatTexels = arg7;
        }
        if (this.floatTexels && !this.field_266.method_608()) {
            throw new Error('767 ');
        }
        this.mipmapsDirty = false;
        if (arg8 === undefined) {
            arg8 = false;
        }
        this.field_861 = arg8;
        if (this.materialRgba === undefined) {
            this.mipmap = false;
            this.field_860 = false;
        }
        (BrowserRuntime.method_16 as (arg0: Texture2D, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_835
        );
    }

    // 780 obf: bootstrap.bcx._iq
    method_607(): void {
        if (this.field_858 !== -1) {
            this.field_266.gl.deleteTexture(this.field_858);
            this.field_858 = -1;
        } else {
            ArrayBufferRecycler_.method_443(this.materialRgba!);
            this.materialRgba = null;
        }
    }

    // 780 obf: bootstrap.bcx._ess
    method_601(): number {
        return this.field_859;
    }

    // 780 obf: bootstrap.bcx.getData
    getData(): ArrayBuffer | null {
        return this.materialRgba;
    }

    // 780 obf: bootstrap.bcx._ege
    getWidth(): number {
        return this.width;
    }

    // 780 obf: bootstrap.bcx._egg
    getHeight(): number {
        return this.height;
    }

    // 780 obf: bootstrap.bcx._esu
    method_573(): number {
        if (this.field_858 === -1) {
            throw new Error('768 ');
        }
        return this.field_858;
    }

    // 780 obf: bootstrap.bcx._egc
    method_614(): boolean {
        return this.floatTexels;
    }

    // 780 obf: bootstrap.bcx._esv
    method_615(): boolean {
        return this.mipmapsDirty;
    }

    // 780 obf: bootstrap.bcx._esw
    method_616(): unknown {
        if (this.field_857 === undefined) {
            this.field_857 = this.field_266.method_609(this.width, this.height, this.materialRgba);
        }
        return this.field_857;
    }

    // 780 obf: bootstrap.bcx._bqa
    method_617(arg0?: unknown): undefined;
    method_617(this: Texture2D, arg0?: number): undefined {
        if (this.field_266.gl === undefined) {
            return;
        }
        const var1 = this.field_266.gl;
        this.field_858 = var1.createTexture() as number;
        this.field_266.bindTexture(TextureUnits.field_802, this.field_858, var1.TEXTURE_2D);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_860);
        if (!this.field_861) {
            let var2: Float32Array | Uint8Array | null = null;
            if (this.materialRgba !== null) {
                this.field_859 = this.materialRgba.byteLength;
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

            if (this.field_266.method_610() && this.field_266.method_134()) {
                (var1.texParameterf as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof var1.texParameterf)(
                    var1.TEXTURE_2D,
                    this.field_266.method_611().TEXTURE_MAX_ANISOTROPY_EXT as number,
                    this.field_266.method_612()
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
        this.method_620(false);
        if (arg0 !== undefined) {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, arg0);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, arg0);
        } else {
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
            var1.texParameteri(var1.TEXTURE_2D, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        }
        this.materialRgba = null;
    }

    // 780 obf: bootstrap.bcx._esz
    method_618(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void;
    method_618(
        this: Texture2D,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 780 obf: bootstrap.buffer
            buffer: unknown;
        }
    ): void {
        if (this.field_266.gl !== undefined) {
            if (this.field_858 === -1) {
                throw new Error('769 ');
            }
            const var1 = this.field_266.gl;
            let var2: number;
            if (this.floatTexels) {
                var2 = var1.FLOAT;
            } else {
                var2 = var1.UNSIGNED_BYTE;
            }
            this.field_266.bindTexture(TextureUnits.field_802, this.field_858, var1.TEXTURE_2D);
            var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_860);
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
                if (!!this.method_619) {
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
                if (this.field_860) {
                    var6 = arg3 - var5 - 1;
                }
                for (let var7 = 0; var7 < arg2; var7++) {
                    var3[arg0 + var7 + (arg1 + var5) * this.width] = var4[var7 + var6 * arg2];
                }
            }
            this.field_857 = undefined;
        }
    }

    // 780 obf: bootstrap.bcx._etb
    method_619(): void {
        if (this.mipmapsDirty && this.mipmap) {
            const var1 = this.field_266.gl;
            this.field_266.bindTexture(TextureUnits.field_802, this.field_858, var1.TEXTURE_2D);
            var1.hint(var1.GENERATE_MIPMAP_HINT, var1.NICEST);
            var1.generateMipmap(var1.TEXTURE_2D);
            this.mipmapsDirty = false;
        }
    }

    // 780 obf: bootstrap.bcx._etc
    method_620(arg0: boolean): undefined {
        if (!this.field_266.method_134()) {
            return;
        }
        if (arg0) {
            this.field_266.bindTexture(TextureUnits.field_802, this.method_573(), this.field_266.gl.TEXTURE_2D);
        }
        const var1 = this.field_266.method_610() ? this.field_266.method_613() : 1;
        this.field_266.gl.texParameterf(
            this.field_266.gl.TEXTURE_2D,
            this.field_266.method_611().TEXTURE_MAX_ANISOTROPY_EXT as number,
            var1
        );
    }
    static {
        Object.setPrototypeOf(this.prototype, RenderResource.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
