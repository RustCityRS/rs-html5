import { BrowserRuntime } from '../core/platform/BrowserRuntime';

import { RenderResource } from '../graphics/runetek7/RenderResource';
import { RenderResourceTracker } from '../graphics/runetek7/RenderResourceTracker';
import { TextureUnits } from '../graphics/runetek7/materials/textures/TextureUnits';

// 783 obf: bootstrap.bej
export class class_12 {
    // 783 obf: bootstrap.bej._bh
    field_159: { gl: WebGLRenderingContext; bindTexture: (arg0: unknown, arg1: number, arg2: number) => void };
    // 783 obf: bootstrap.bej._hql
    field_1027: ArrayBuffer[] | undefined;
    // 783 obf: bootstrap.bej.width
    width: number;
    // 783 obf: bootstrap.bej.height
    height: number;
    // 783 obf: bootstrap.bej._ert
    glTextureId: number;
    // 783 obf: bootstrap.bej._erv
    field_161: number;
    // 783 obf: bootstrap.bej._erz
    mipmap: boolean;
    // 783 obf: bootstrap.bej.filter
    filter: boolean;
    // 783 obf: bootstrap.bej._erx
    field_162: boolean;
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

    // 783 obf: bootstrap.bej.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap.length
            length: number;
        },
        arg4: boolean,
        arg5?: boolean,
        arg6?: boolean
    );
    // 783 obf: bootstrap.bej.<init>
    constructor(
        arg0?: {
            // 783 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 783 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: number, arg2: number) => void;
        },
        arg1?: number,
        arg2?: number,
        arg3?: {
            // 783 obf: bootstrap.length
            length: number;
        },
        arg4?: boolean,
        arg5?: boolean,
        arg6?: boolean
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1156 ');
        }
        this.field_159 = arg0;
        if (arg3.length !== 6) {
            throw new Error('1157 ');
        }
        (this.field_1027 as
            | ArrayBuffer[]
            | {
                  // 783 obf: bootstrap.length
                  length: number;
              }
            | undefined) = arg3;
        this.width = arg1;
        this.height = arg2;
        this.glTextureId = -1;
        this.field_161 = 0;
        this.mipmap = true;
        if (arg4 !== undefined) {
            this.mipmap = arg4;
        }
        if (this.mipmap && this.width !== this.height) {
            throw new Error('1158 ');
        }
        this.filter = true;
        if (arg5 !== undefined) {
            this.filter = arg5;
        }
        this.field_162 = false;
        if (arg6 !== undefined) {
            this.field_162 = arg6;
        }
        (BrowserRuntime.method_16 as (arg0: class_12, arg1: typeof RenderResource, arg2: number) => void)(
            this,
            RenderResource,
            RenderResourceTracker.field_62
        );
    }

    // 783 obf: bootstrap.bej._it
    method_68(): void {
        if (this.glTextureId !== -1) {
            this.field_159.gl.deleteTexture(this.glTextureId);
            this.glTextureId = -1;
        } else {
            for (let var1 = 0; var1 < 6; var1++) {
                (
                    globalThis as typeof globalThis & { ArrayBufferRecycler: { method_70: (arg0: ArrayBuffer) => void } }
                ).ArrayBufferRecycler.method_70(this.field_1027![var1]);
            }
            this.field_1027 = undefined;
        }
    }

    // 783 obf: bootstrap.bej._esd
    method_50(): number {
        return this.field_161;
    }

    // 783 obf: bootstrap.bej._bpy
    method_184(): void {
        const var1 = this.field_159.gl;
        this.glTextureId = var1.createTexture() as number;
        this.field_159.bindTexture(TextureUnits.field_143, this.glTextureId, var1.TEXTURE_CUBE_MAP);
        var1.pixelStorei(var1.UNPACK_FLIP_Y_WEBGL, this.field_162);
        for (let var2 = 0; var2 < 6; var2++) {
            const var3 = new Uint8Array(this.field_1027![var2]);
            this.field_161 += this.field_1027![var2].byteLength;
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
                    field_159: { gl: { texParameteri: (arg0: number, arg1: number, arg2: number) => void } };
                }
            ).field_159.gl.texParameteri(var1.TEXTURE_CUBE_MAP, var1.TEXTURE_MAG_FILTER, var1.NEAREST);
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
        this.field_1027 = undefined;
    }

    // 783 obf: bootstrap.bej._esf
    method_180(): number {
        if (this.glTextureId === -1) {
            throw new Error('1159 ');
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
