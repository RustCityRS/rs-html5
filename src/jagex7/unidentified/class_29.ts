import { BrowserRuntime } from '../core/platform/BrowserRuntime';

import { RenderResource } from '../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../graphics/runetek7/materials/textures/TextureUnits';

// 780 obf: bootstrap.bh
export class class_29 {
    // 780 obf: bootstrap.bh._bk
    field_266: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 780 obf: bootstrap.bh._hrd
    field_1069: ArrayBuffer[] | undefined;
    // 780 obf: bootstrap.bh.width
    width: number;
    // 780 obf: bootstrap.bh.height
    height: number;
    // 780 obf: bootstrap.bh._esl
    field_858: number;
    // 780 obf: bootstrap.bh._esm
    field_859: number;
    // 780 obf: bootstrap.bh._eso
    mipmap: boolean;
    // 780 obf: bootstrap.bh.filter
    filter: boolean;
    // 780 obf: bootstrap.bh._esn
    field_860: boolean;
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

    // 780 obf: bootstrap.bh.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap.length
            length: number;
        },
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 780 obf: bootstrap.bh.<init>
    constructor(
        arg0?: {
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1?: number,
        arg2?: number,
        arg3?: {
            // 780 obf: bootstrap.length
            length: number;
        },
        arg4?: boolean,
        arg5?: boolean,
        arg6?: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('880 ');
        }
        this.field_266 = arg0;
        if (arg3.length !== 6) {
            throw new Error('881 ');
        }
        (this.field_1069 as
            | ArrayBuffer[]
            | {
                  // 780 obf: bootstrap.length
                  length: number;
              }
            | undefined) = arg3;
        this.width = arg1;
        this.height = arg2;
        this.field_858 = -1;
        this.field_859 = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('882 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.field_860 = false;
        if (arg6 !== undefined) {
            this.field_860 = arg6;
        }
        (BrowserRuntime.method_16 as (arg0: class_29, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_836
        );
    }

    // 780 obf: bootstrap.bh._iq
    method_607(): void {
        if (this.field_858 !== -1) {
            this.field_266.gl.deleteTexture(this.field_858);
            this.field_858 = -1;
        } else {
            for (let var1 = 0; var1 < 6; var1++) {
                (
                    globalThis as typeof globalThis & { ArrayBufferRecycler: { method_443: (arg0: ArrayBuffer) => void } }
                ).ArrayBufferRecycler.method_443(this.field_1069![var1]);
            }
            this.field_1069 = undefined;
        }
    }

    // 780 obf: bootstrap.bh._ess
    method_601(): number {
        return this.field_859;
    }

    // 780 obf: bootstrap.bh._bqa
    method_617(): void {
        const var1 = this.field_266.gl;
        this.field_858 = var1.createTexture() as number;
        this.field_266.bindTexture(TextureUnits.field_802, this.field_858, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_860);
        for (let var2 = 0; var2 < 6; var2++) {
            const var3 = new Uint8Array(this.field_1069![var2]);
            this.field_859 += this.field_1069![var2].byteLength;
            var1.texImage2D(
                var1.TEXTURE_CUBE_MAP_POSITIVE_X + var2,
                0,
                var1.RGBA,
                this.width,
                this.height,
                0,
                var1.RGBA,
                var1.UNSIGNED_BYTE,
                var3
            );
        }
        if (this.filter) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.LINEAR);
        } else {
            (
                globalThis as typeof globalThis & {
                    field_266: { gl: { texParameteri: (arg0: number, arg1: number, arg2: number) => void } };
                }
            ).field_266.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
        }
        if (this.mipmap) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.LINEAR_MIPMAP_NEAREST);
            var1.generateMipmap(var1.TEXTURE_CUBE_MAP);
        } else if (this.filter) {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.LINEAR);
        } else {
            var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MIN_FILTER, var1.NEAREST);
        }

        var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_WRAP_S, var1.CLAMP_TO_EDGE);
        var1.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_WRAP_T, var1.CLAMP_TO_EDGE);
        this.field_1069 = undefined;
    }

    // 780 obf: bootstrap.bh._esu
    method_573(): number {
        if (this.field_858 === -1) {
            throw new Error('883 ');
        }
        return this.field_858;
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
