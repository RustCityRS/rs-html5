import { BrowserRuntime } from '../core/platform/BrowserRuntime';

import { RenderResource } from '../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../graphics/runetek7/materials/textures/TextureUnits';

// 831 obf: bootstrap.mk
export class class_102 {
    // 831 obf: bootstrap.mk._bh
    field_936: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 831 obf: bootstrap.mk._icy
    field_1251: ArrayBuffer[] | undefined;
    // 831 obf: bootstrap.mk.width
    width: number;
    // 831 obf: bootstrap.mk.height
    height: number;
    // 831 obf: bootstrap.mk._exw
    glTextureId: number;
    // 831 obf: bootstrap.mk._exy
    field_1047: number;
    // 831 obf: bootstrap.mk._eya
    mipmap: boolean;
    // 831 obf: bootstrap.mk.filter
    filter: boolean;
    // 831 obf: bootstrap.mk._exz
    field_1048: boolean;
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

    // 831 obf: bootstrap.mk.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap.length
            length: number;
        },
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 831 obf: bootstrap.mk.<init>
    constructor(
        arg0?: {
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1?: number,
        arg2?: number,
        arg3?: {
            // 831 obf: bootstrap.length
            length: number;
        },
        arg4?: boolean,
        arg5?: boolean,
        arg6?: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('265 ');
        }
        this.field_936 = arg0;
        if (arg3.length !== 6) {
            throw new Error('266 ');
        }
        (this.field_1251 as
            | ArrayBuffer[]
            | {
                  // 831 obf: bootstrap.length
                  length: number;
              }
            | undefined) = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.field_1047 = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('267 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.field_1048 = false;
        if (arg6 !== undefined) {
            this.field_1048 = arg6;
        }
        (BrowserRuntime.method_36 as (arg0: class_102, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_862
        );
    }

    // 831 obf: bootstrap.mk._je
    method_420(): void {
        if (this.glTextureId !== -1) {
            this.field_936.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            for (let var1 = 0; var1 < 6; var1++) {
                (
                    globalThis as typeof globalThis & { ArrayBufferRecycler: { method_59: (arg0: ArrayBuffer) => void } }
                ).ArrayBufferRecycler.method_59(this.field_1251![var1]);
            }
            this.field_1251 = undefined;
        }
    }

    // 831 obf: bootstrap.mk._eyf
    method_178(): number {
        return this.field_1047;
    }

    // 831 obf: bootstrap.mk._bre
    method_446(): void {
        const var1 = this.field_936.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_936.bindTexture(TextureUnits.field_1033, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_1048);
        for (let var2 = 0; var2 < 6; var2++) {
            const var3 = new Uint8Array(this.field_1251![var2]);
            this.field_1047 += this.field_1251![var2].byteLength;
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
                    field_936: { gl: { texParameteri: (arg0: number, arg1: number, arg2: number) => void } };
                }
            ).field_936.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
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
        this.field_1251 = undefined;
    }

    // 831 obf: bootstrap.mk._eyh
    method_442(): number {
        if (this.glTextureId === -1) {
            throw new Error('268 ');
        }
        return this.glTextureId;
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
