import { BrowserRuntime } from '../core/platform/BrowserRuntime';

import { RenderResource } from '../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../graphics/runetek7/materials/textures/TextureUnits';

// 822 obf: bootstrap.kf
export class class_111 {
    // 822 obf: bootstrap.kf._bi
    field_236: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 822 obf: bootstrap.kf._hxo
    field_672: ArrayBuffer[] | undefined;
    // 822 obf: bootstrap.kf.width
    width: number;
    // 822 obf: bootstrap.kf.height
    height: number;
    // 822 obf: bootstrap.kf._exh
    glTextureId: number;
    // 822 obf: bootstrap.kf._exi
    field_238: number;
    // 822 obf: bootstrap.kf._exl
    mipmap: boolean;
    // 822 obf: bootstrap.kf.filter
    filter: boolean;
    // 822 obf: bootstrap.kf._exk
    field_239: boolean;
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

    // 822 obf: bootstrap.kf.<init>
    constructor(
        arg0: {
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap.length
            length: number;
        },
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 822 obf: bootstrap.kf.<init>
    constructor(
        arg0?: {
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1?: number,
        arg2?: number,
        arg3?: {
            // 822 obf: bootstrap.length
            length: number;
        },
        arg4?: boolean,
        arg5?: boolean,
        arg6?: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1002 ');
        }
        this.field_236 = arg0;
        if (arg3.length !== 6) {
            throw new Error('1003 ');
        }
        (this.field_672 as
            | ArrayBuffer[]
            | {
                  // 822 obf: bootstrap.length
                  length: number;
              }
            | undefined) = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.field_238 = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('1004 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.field_239 = false;
        if (arg6 !== undefined) {
            this.field_239 = arg6;
        }
        (BrowserRuntime.method_16 as (arg0: class_111, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_161
        );
    }

    // 822 obf: bootstrap.kf._jk
    method_150(): void {
        if (this.glTextureId !== -1) {
            this.field_236.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            for (let var1 = 0; var1 < 6; var1++) {
                (
                    globalThis as typeof globalThis & { ArrayBufferRecycler: { method_143: (arg0: ArrayBuffer) => void } }
                ).ArrayBufferRecycler.method_143(this.field_672![var1]);
            }
            this.field_672 = undefined;
        }
    }

    // 822 obf: bootstrap.kf._exp
    method_126(): number {
        return this.field_238;
    }

    // 822 obf: bootstrap.kf._bqh
    method_169(): void {
        const var1 = this.field_236.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_236.bindTexture(TextureUnits.field_217, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_239);
        for (let var2 = 0; var2 < 6; var2++) {
            const var3 = new Uint8Array(this.field_672![var2]);
            this.field_238 += this.field_672![var2].byteLength;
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
                    field_236: { gl: { texParameteri: (arg0: number, arg1: number, arg2: number) => void } };
                }
            ).field_236.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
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
        this.field_672 = undefined;
    }

    // 822 obf: bootstrap.kf._exr
    method_165(): number {
        if (this.glTextureId === -1) {
            throw new Error('1005 ');
        }
        return this.glTextureId;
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
